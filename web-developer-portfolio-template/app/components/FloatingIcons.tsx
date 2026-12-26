"use client";
import { useEffect, useRef } from "react";
import { BarChart3, MessageCircle, Package, Receipt, ShoppingBag, Users } from "lucide-react";

const ITEMS = [
	{ Icon: Package, label: "Stock", place: "left-[3%] top-[13%]", depth: 16, tilt: -6 },
	{ Icon: ShoppingBag, label: "Pedidos", place: "left-[1.5%] top-[37%]", depth: 10, tilt: 5 },
	{ Icon: BarChart3, label: "Reportes", place: "left-[2.5%] top-[56%]", depth: 20, tilt: -4 },
	{ Icon: Receipt, label: "Ventas", place: "right-[3%] top-[11%]", depth: 12, tilt: 6 },
	{ Icon: Users, label: "Clientes", place: "right-[1.5%] top-[35%]", depth: 18, tilt: -5 },
	{ Icon: MessageCircle, label: "Consultas", place: "right-[2.5%] top-[54%]", depth: 14, tilt: 4 },
];

// Flotan a los costados y se corren apenas con el mouse. Solo en pantallas anchas.
export const FloatingIcons = () => {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!window.matchMedia("(min-width: 1280px) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
		const move = (e: PointerEvent) => {
			ref.current?.style.setProperty("--mx", String(e.clientX / window.innerWidth - 0.5));
			ref.current?.style.setProperty("--my", String(e.clientY / window.innerHeight - 0.5));
		};
		window.addEventListener("pointermove", move, { passive: true });
		return () => window.removeEventListener("pointermove", move);
	}, []);

	return (
		<div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
			{ITEMS.map(({ Icon, label, place, depth, tilt }, i) => (
				<div
					key={label}
					className={`absolute transition-transform duration-500 ease-out ${place}`}
					style={{ transform: `translate(calc(var(--mx, 0) * ${-depth * 2}px), calc(var(--my, 0) * ${-depth * 2}px))` }}
				>
					<div className="rise" style={{ "--delay": `${0.5 + i * 0.12}s` } as React.CSSProperties}>
						<div className="float" style={{ "--tilt": `${tilt}deg`, animationDelay: `${i * -1.3}s` } as React.CSSProperties}>
							<div className="flex items-center gap-2.5 rounded-xl border border-brand-light/30 bg-panel/90 py-2 pl-2 pr-4 shadow-xl shadow-black/50">
								<span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand to-violet-600 text-white">
									<Icon size={17} strokeWidth={1.75} />
								</span>
								<span className="text-sm font-semibold text-white">{label}</span>
							</div>
						</div>
					</div>
				</div>
			))}
		</div>
	);
};
