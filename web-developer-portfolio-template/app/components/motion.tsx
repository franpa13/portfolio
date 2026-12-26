"use client";
import { useEffect, useRef } from "react";
import { domAnimation, LazyMotion, MotionConfig, useInView, useScroll } from "motion/react";
import * as m from "motion/react-m";

const COUNT_MS = 1600;
const EASE = [0.22, 1, 0.36, 1] as const;

export const MotionProvider = ({ children }: { children: React.ReactNode }) => (
	<LazyMotion features={domAnimation} strict>
		<MotionConfig reducedMotion="user">{children}</MotionConfig>
	</LazyMotion>
);

const FROM = {
	up: { y: 48 },
	left: { x: -64 },
	right: { x: 64 },
	scale: { scale: 0.9 },
};

interface RevealProps {
	children: React.ReactNode;
	from?: keyof typeof FROM;
	delay?: number;
	as?: "div" | "li";
	className?: string;
}

// data-reveal permite mostrar el contenido si no hay JavaScript (ver layout.tsx).
export const Reveal = ({ children, from = "up", delay = 0, as = "div", className }: RevealProps) => {
	const Tag = m[as];
	return (
		<Tag
			data-reveal
			className={className}
			initial={{ opacity: 0, ...FROM[from] }}
			whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
			viewport={{ once: true, amount: 0.15 }}
			transition={{ duration: 0.8, delay, ease: EASE }}
		>
			{children}
		</Tag>
	);
};

export const DrawLine = ({ delay = 0 }: { delay?: number }) => (
	<m.span
		data-reveal
		aria-hidden="true"
		className="block h-0.5 origin-left bg-gradient-to-r from-brand-light to-accent"
		initial={{ scaleX: 0 }}
		whileInView={{ scaleX: 1 }}
		viewport={{ once: true }}
		transition={{ duration: 0.9, delay, ease: EASE }}
	/>
);

export const Counter = ({ value, prefix = "" }: { value: number; prefix?: string }) => {
	const ref = useRef<HTMLSpanElement>(null);
	const inView = useInView(ref, { once: true, amount: 0.6 });

	useEffect(() => {
		const el = ref.current;
		if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		if (!inView) {
			el.textContent = `${prefix}0`;
			return;
		}
		let frame = 0;
		let start: number | undefined;
		const tick = (now: number) => {
			start ??= now;
			const progress = Math.min((now - start) / COUNT_MS, 1);
			el.textContent = `${prefix}${Math.round(value * (1 - (1 - progress) ** 3))}`;
			if (progress < 1) frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [inView, prefix, value]);

	return (
		<>
			<span className="sr-only">{prefix}{value}</span>
			<span ref={ref} aria-hidden="true">{prefix}{value}</span>
		</>
	);
};

export const ScrollProgress = () => {
	const { scrollYProgress } = useScroll();
	return <m.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-gradient-to-r from-brand-light to-accent" />;
};

// Luz que sigue al mouse sobre las tarjetas.
export const Spotlight = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
	<div
		className={`spotlight ${className}`}
		onPointerMove={(e) => {
			const box = e.currentTarget.getBoundingClientRect();
			e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
			e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
		}}
	>
		{children}
	</div>
);
