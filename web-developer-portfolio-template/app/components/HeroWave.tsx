"use client";
import { useEffect, useRef } from "react";

// Malla de puntos en perspectiva que ondula. Quieta con movimiento reducido y pausada fuera de pantalla.
export const HeroWave = () => {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;
		const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let width = 0;
		let height = 0;
		let frame = 0;

		const draw = (time: number) => {
			const t = time / 1400;
			const columns = width < 768 ? 40 : 100;
			const rows = width < 768 ? 28 : 34;
			ctx.clearRect(0, 0, width, height);
			for (let r = 0; r < rows; r++) {
				const depth = r / (rows - 1);
				const spread = 0.75 + depth * 0.9;
				const baseY = height * (0.14 + depth ** 1.5 * 0.86);
				for (let c = 0; c < columns; c++) {
					const u = c / (columns - 1);
					const wave = Math.sin(u * 9 + t + depth * 4) + Math.cos(u * 5 - t * 0.7 + depth * 7);
					const x = width / 2 + (u - 0.5) * width * spread;
					const y = baseY + wave * (12 + depth * 26);
					const size = 1.3 + depth * 1.7;
					const alpha = (0.3 + depth * 0.5) * (0.75 + wave * 0.2);
					ctx.fillStyle = `rgba(${96 + u * 72},${165 - u * 80},${250 - u * 3},${alpha})`;
					ctx.fillRect(x, y, size, size);
				}
			}
			if (!still) frame = requestAnimationFrame(draw);
		};

		const resize = () => {
			width = canvas.width = canvas.offsetWidth;
			height = canvas.height = canvas.offsetHeight;
			if (still) draw(0);
		};
		resize();

		const observer = new IntersectionObserver(([entry]) => {
			cancelAnimationFrame(frame);
			if (entry.isIntersecting) frame = requestAnimationFrame(draw);
		});
		observer.observe(canvas);
		window.addEventListener("resize", resize);
		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			window.removeEventListener("resize", resize);
		};
	}, []);

	return <canvas ref={ref} aria-hidden="true" className="wave-mask pointer-events-none absolute inset-0 h-full w-full" />;
};
