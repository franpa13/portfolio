"use client";
import { useEffect, useRef } from "react";
import { domAnimation, LazyMotion, MotionConfig, useInView, useScroll, useTransform } from "motion/react";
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

// La captura arranca inclinada y se endereza a medida que se baja.
export const TiltScreen = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
	const { scrollY } = useScroll();
	const rotateX = useTransform(scrollY, [0, 420], [22, 0]);
	const scale = useTransform(scrollY, [0, 420], [0.94, 1]);
	return (
		<div className="[perspective:1400px]">
			<m.div style={{ rotateX, scale }} className={`origin-top motion-reduce:!transform-none ${className}`}>
				{children}
			</m.div>
		</div>
	);
};

// La imagen se desplaza más lento que la página dentro de su marco.
export const Parallax = ({ children }: { children: React.ReactNode }) => {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
	const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
	return (
		<div ref={ref} className="relative aspect-[16/10] overflow-hidden rounded-xl">
			<m.div style={{ y }} className="absolute inset-x-0 -top-[6%] h-[112%] motion-reduce:!transform-none">{children}</m.div>
		</div>
	);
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
