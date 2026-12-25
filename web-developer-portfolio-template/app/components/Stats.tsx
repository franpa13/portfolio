import { Counter } from "./motion";

// Datos respaldados por /casos y /francisco.
const STATS = [
	{ value: 10, prefix: "+", label: "proyectos con participación propia" },
	{ value: 8, label: "rubros distintos" },
	{ value: 3, label: "países: Argentina, Colombia y Estados Unidos" },
	{ value: 3, label: "años dedicados al desarrollo" },
];

export const Stats = () => (
	<section aria-label="jujedev en números" className="gradient-pan bg-gradient-to-r from-brand via-violet-600 to-brand">
		<dl className="wrap grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4 lg:divide-x lg:divide-white/25">
			{STATS.map((s) => (
				<div key={s.label} className="flex flex-col-reverse justify-end px-3 text-center">
					<dt className="mx-auto mt-1 max-w-[15rem] text-white">{s.label}</dt>
					<dd className="text-5xl font-extrabold tabular-nums tracking-tight text-white sm:text-6xl"><Counter value={s.value} prefix={s.prefix} /></dd>
				</div>
			))}
		</dl>
	</section>
);
