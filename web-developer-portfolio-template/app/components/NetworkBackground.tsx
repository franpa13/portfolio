"use client";
import { useEffect, useRef } from "react";

const COLORS = ["80,150,255", "170,130,255", "128,128,128"];
// En celular la red es apenas un detalle: pocos puntos y líneas cortas y tenues
const DESKTOP = { points: 45, link: 125, line: 0.45, dot: 0.55 };
const MOBILE = { points: 8, link: 110, line: 0.25, dot: 0.35 };
const MOUSE_LINK = 160;

// La red de líneas del portfolio original, ahora en todo el sitio y conectada con el mouse.
export const NetworkBackground = () => {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;
		const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const mouse = { x: -1000, y: -1000 };
		let width = (canvas.width = window.innerWidth);
		let height = (canvas.height = window.innerHeight);
		let frame = 0;

		const net = width > 768 ? DESKTOP : MOBILE;
		const points = Array.from({ length: net.points }, () => ({
			x: Math.random() * width,
			y: Math.random() * height,
			vx: Math.random() * 0.5 - 0.25,
			vy: Math.random() * 0.5 - 0.25,
			size: Math.random() * 1.4 + 0.8,
			color: COLORS[Math.floor(Math.random() * COLORS.length)],
		}));

		const line = (x1: number, y1: number, x2: number, y2: number, color: string, reach: number, strength: number) => {
			const distance = Math.hypot(x1 - x2, y1 - y2);
			if (distance > reach) return;
			ctx.strokeStyle = `rgba(${color},${(1 - distance / reach) * strength})`;
			ctx.beginPath();
			ctx.moveTo(x1, y1);
			ctx.lineTo(x2, y2);
			ctx.stroke();
		};

		const draw = () => {
			ctx.clearRect(0, 0, width, height);
			ctx.lineWidth = 0.8;
			points.forEach((p, i) => {
				p.x += p.vx;
				p.y += p.vy;
				if (p.x < 0 || p.x > width) p.vx *= -1;
				if (p.y < 0 || p.y > height) p.vy *= -1;
				ctx.fillStyle = `rgba(${p.color},${net.dot})`;
				ctx.beginPath();
				ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
				ctx.fill();
				for (let j = i + 1; j < points.length; j++) line(p.x, p.y, points[j].x, points[j].y, p.color, net.link, net.line);
				line(p.x, p.y, mouse.x, mouse.y, "120,150,255", MOUSE_LINK, 0.5);
			});
			if (!still) frame = requestAnimationFrame(draw);
		};
		draw();

		const resize = () => {
			width = canvas.width = window.innerWidth;
			height = canvas.height = window.innerHeight;
			// Los puntos que quedaron afuera vuelven a entrar
			for (const p of points) {
				p.x = Math.min(p.x, width);
				p.y = Math.min(p.y, height);
			}
			if (still) draw();
		};
		const move = (e: PointerEvent) => {
			if (e.pointerType === "mouse") Object.assign(mouse, { x: e.clientX, y: e.clientY });
		};
		const leave = () => Object.assign(mouse, { x: -1000, y: -1000 });
		window.addEventListener("resize", resize);
		window.addEventListener("pointermove", move, { passive: true });
		document.documentElement.addEventListener("pointerleave", leave);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("resize", resize);
			window.removeEventListener("pointermove", move);
			document.documentElement.removeEventListener("pointerleave", leave);
		};
	}, []);

	return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
};
