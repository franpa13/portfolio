import Link from "next/link";
import { ArrowRight, ClipboardList, Globe, ShoppingCart, Workflow } from "lucide-react";
import { services } from "../content/services";
import { Reveal, Spotlight } from "./motion";

const ICONS: Record<string, typeof Globe> = {
	"sistemas-de-gestion": ClipboardList,
	"tiendas-online": ShoppingCart,
	"sitios-web": Globe,
	automatizacion: Workflow,
};

export const ServiceList = () => (
	<ul className="grid gap-5 md:grid-cols-2">
		{services.map((s, i) => {
			const Icon = ICONS[s.slug];
			return (
				<Reveal as="li" key={s.slug} from={i % 2 ? "right" : "left"} delay={(i % 2) * 0.1} className="h-full">
					<Spotlight className="frame group h-full">
						<Link href={`/servicios/${s.slug}`} className="relative flex h-full flex-col overflow-hidden rounded-xl bg-raised p-7 sm:p-9">
							<span aria-hidden="true" className="absolute right-4 top-2 font-mono text-[7rem] font-bold leading-none text-white/[0.06] transition-colors duration-500 group-hover:text-brand-light/15">
								{i + 1}
							</span>
							<span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-violet-600 text-white transition-transform duration-500 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110">
								<Icon size={30} strokeWidth={1.75} aria-hidden="true" />
							</span>
							<span className="mt-7 block text-2xl font-bold tracking-tight text-white sm:text-3xl">{s.name}</span>
							<span className="mb-7 mt-3 block text-lg leading-relaxed text-gray-300">{s.summary}</span>
							<span className="mt-auto inline-flex items-center gap-2 font-semibold text-brand-light">
								Ver servicio <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1.5" />
							</span>
						</Link>
					</Spotlight>
				</Reveal>
			);
		})}
	</ul>
);
