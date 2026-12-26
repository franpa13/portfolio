import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { problems } from "../content/general";
import { Heading } from "./Heading";
import { PROBLEM_ICONS } from "./icons";
import { IconTile } from "./IconTile";
import { Reveal } from "./motion";

export const Problems = () => (
	<section className="wrap section grid gap-6 lg:gap-8 lg:grid-cols-12">
		<div className="lg:col-span-5">
			<div className="lg:sticky lg:top-32">
				<Heading muted="con software a medida." text="Si algo de esto pasa en tu empresa, lo solucionamos con una herramienta hecha para tu forma de trabajar.">Problemas que resolvemos</Heading>
			</div>
		</div>
		<ul className="divide-y divide-line border-y border-line lg:col-span-7">
			{problems.map((p, i) => {
				const Icon = PROBLEM_ICONS[i];
				return (
				<Reveal as="li" from="right" key={p.title} className="group relative flex gap-4 py-4 sm:gap-7 sm:py-6">
					<IconTile look="soft" className="h-10 w-10 sm:h-12 sm:w-12"><Icon size={22} strokeWidth={1.75} /></IconTile>
					<div>
					<p className="text-[1.05rem] font-bold leading-snug tracking-tight text-white sm:text-2xl">{p.title}</p>
					<Link href={p.href} className="mt-1.5 inline-flex items-center gap-2 text-[0.95rem] sm:mt-4 sm:gap-3 sm:text-base text-brand-light after:absolute after:inset-0">
						<ArrowRight size={20} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1.5" />
						{p.solution}
					</Link>
					</div>
				</Reveal>
				);
			})}
		</ul>
	</section>
);
