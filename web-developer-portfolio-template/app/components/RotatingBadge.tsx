export const RotatingBadge = ({ className = "" }: { className?: string }) => (
	<div aria-hidden="true" className={`${/\bhidden\b/.test(className) ? "" : "flex"} h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand to-violet-600 shadow-xl shadow-violet-900/40 ${className}`}>
		<svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full">
			<defs><path id="badge-circle" d="M50 50 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0" /></defs>
			<text className="fill-white font-mono text-[10.5px] font-semibold uppercase">
				<textPath href="#badge-circle" textLength="228">Trato directo · 100% remoto · </textPath>
			</text>
		</svg>
		<span className="font-mono text-xl font-bold text-white">›_</span>
	</div>
);
