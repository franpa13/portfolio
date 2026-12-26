import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "../content/services";
import { SERVICE_ICONS } from "./icons";
import { IconTile } from "./IconTile";
import { Reveal, Spotlight } from "./motion";

export const ServiceList = () => (
	<ul className="grid gap-3 md:grid-cols-2 md:gap-5">
		{services.map((s, i) => {
			const Icon = SERVICE_ICONS[s.slug];
			return (
				<Reveal as="li" key={s.slug} from={i % 2 ? "right" : "left"} delay={(i % 2) * 0.1} className="h-full">
					<Spotlight className="frame group h-full">
						<Link href={`/servicios/${s.slug}`} className="relative grid h-full grid-cols-[auto_1fr] gap-x-4 overflow-hidden rounded-xl bg-raised p-4 sm:flex sm:flex-col sm:p-6">
							<span aria-hidden="true" className="absolute right-4 top-2 hidden font-mono text-[4.5rem] font-bold leading-none text-white/[0.06] transition-colors duration-500 group-hover:text-brand-light/15 sm:block">
								{i + 1}
							</span>
							<IconTile className="row-span-3 h-10 w-10 sm:h-12 sm:w-12"><Icon size={22} strokeWidth={1.75} aria-hidden="true" /></IconTile>
							<span className="block text-lg sm:mt-5 font-bold tracking-tight text-white sm:text-2xl">{s.name}</span>
							<span className="mb-2 mt-1 block text-[0.95rem] sm:mb-5 sm:mt-3 sm:text-base leading-relaxed text-gray-300">{s.summary}</span>
							<span className="col-start-2 mt-auto inline-flex items-center gap-2 text-[0.95rem] font-semibold sm:text-base text-brand-light">
								Ver servicio <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1.5" />
							</span>
						</Link>
					</Spotlight>
				</Reveal>
			);
		})}
	</ul>
);
