"use client";
import { useRef } from "react";
import { useInView } from "motion/react";

const SHAPES = {
	solid: "bg-gradient-to-br from-brand to-violet-600 text-white shadow-lg shadow-violet-900/30",
	soft: "border border-brand-light/30 bg-brand/15 text-brand-light",
	glass: "bg-white/15 text-white",
};

interface Props {
	children: React.ReactNode;
	look?: keyof typeof SHAPES;
	className?: string;
}

// El ícono se dibuja trazo por trazo cuando entra en pantalla y se sacude al pasar el mouse por su .group.
export const IconTile = ({ children, look = "solid", className = "h-12 w-12" }: Props) => {
	const ref = useRef<HTMLSpanElement>(null);
	const inView = useInView(ref, { once: true, amount: 0.6 });
	return (
		<span ref={ref} aria-hidden="true" className={`icon-tile shrink-0 items-center justify-center rounded-2xl ${SHAPES[look]} ${inView ? "icon-draw" : ""} ${/\bhidden\b/.test(className) ? "" : "flex"} ${className}`}>
			{children}
		</span>
	);
};
