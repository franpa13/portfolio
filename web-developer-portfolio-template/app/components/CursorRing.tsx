"use client";
import { useEffect, useRef } from "react";

// Punto y aro que acompañan al mouse. El cursor normal sigue visible.
export const CursorRing = () => {
	const dot = useRef<HTMLSpanElement>(null);
	const ring = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		const enabled = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
		if (!enabled || !dot.current || !ring.current) return;
		const [d, r] = [dot.current, ring.current];
		let target = { x: 0, y: 0 };
		let position: { x: number; y: number } | null = null;
		let frame = 0;

		const follow = () => {
			if (!position) return;
			position.x += (target.x - position.x) * 0.16;
			position.y += (target.y - position.y) * 0.16;
			r.style.translate = `${position.x}px ${position.y}px`;
			const settled = Math.hypot(target.x - position.x, target.y - position.y) < 0.1;
			frame = settled ? 0 : requestAnimationFrame(follow);
		};
		const move = (e: PointerEvent) => {
			target = { x: e.clientX, y: e.clientY };
			position ??= { ...target };
			d.style.translate = `${target.x}px ${target.y}px`;
			d.style.opacity = r.style.opacity = "1";
			r.dataset.active = String(Boolean((e.target as Element).closest?.("a, button, summary, input, select, textarea")));
			if (!frame) frame = requestAnimationFrame(follow);
		};
		const leave = () => {
			d.style.opacity = r.style.opacity = "0";
		};
		window.addEventListener("pointermove", move);
		document.documentElement.addEventListener("pointerleave", leave);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("pointermove", move);
			document.documentElement.removeEventListener("pointerleave", leave);
		};
	}, []);

	return (
		<>
			<span ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[70] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-accent opacity-0 shadow-[0_0_10px_2px_rgba(59,130,246,0.9)]" />
			<span ref={ring} aria-hidden="true" className="cursor-ring pointer-events-none fixed left-0 top-0 z-[70] -ml-7 -mt-7 h-14 w-14 rounded-full opacity-0" />
		</>
	);
};
