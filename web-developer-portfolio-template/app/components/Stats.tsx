import { CalendarDays, Layers, MapPin, Rocket } from "lucide-react";
import { IconTile } from "./IconTile";
import { Counter } from "./motion";

// Datos respaldados por /casos y /francisco.
const STATS = [
	{ value: 10, prefix: "+", label: "proyectos con participación propia", Icon: Rocket },
	{ value: 9, label: "rubros distintos", Icon: Layers },
	{ value: 3, label: "países: Argentina, Colombia y Estados Unidos", Icon: MapPin },
	{ value: 3, label: "años dedicados al desarrollo", Icon: CalendarDays },
];

export const Stats = () => (
	<section aria-label="jujedev en números" className="gradient-pan bg-gradient-to-r from-brand via-violet-600 to-brand">
		<dl className="wrap grid grid-cols-2 gap-y-5 py-6 sm:gap-y-7 sm:py-9 lg:grid-cols-4 lg:divide-x lg:divide-white/25">
			{STATS.map(({ value, prefix, label, Icon }) => (
				<div key={label} className="group flex flex-col items-center px-3 text-center">
					<dt className="order-last mt-0.5 max-w-[15rem] text-sm leading-snug text-white sm:mt-1 sm:text-base">{label}</dt>
					<dd className="flex flex-col items-center gap-3 text-3xl font-extrabold tabular-nums tracking-tight text-white sm:text-[2.75rem]">
						<IconTile look="glass" className="hidden h-12 w-12 sm:flex"><Icon size={22} strokeWidth={1.75} /></IconTile>
						<span><Counter value={value} prefix={prefix} /></span>
					</dd>
				</div>
			))}
		</dl>
	</section>
);
