import { Check } from "lucide-react";
import { ClosingCta } from "../components/ClosingCta";
import { FaqList } from "../components/FaqList";
import { PageHeader } from "../components/Heading";
import { PLAN_ICONS } from "../components/icons";
import { IconTile } from "../components/IconTile";
import { Reveal } from "../components/motion";
import { WhatsAppLink } from "../components/WhatsAppLink";
import { faqs, plans } from "../content/general";
import { pageMeta } from "../lib/site";

export const metadata = pageMeta({
	title: "Planes",
	description: "Sitio web, tienda online o sistema a medida. Cada propuesta se cotiza según lo que tu empresa necesita.",
	path: "/planes",
});

export default function PlansPage() {
	return (
		<>
			<PageHeader muted="según lo que necesites." text="Dos empresas del mismo rubro pueden necesitar cosas muy distintas. Por eso cotizamos cada proyecto después de conocerlo.">
				Tres puntos de partida,
			</PageHeader>

			<div className="wrap">
				<ul className="grid gap-3 lg:grid-cols-3 lg:gap-5">
					{plans.map((p, i) => {
						const Icon = PLAN_ICONS[p.name];
						return (
						<Reveal as="li" key={p.name} delay={i * 0.12} className="h-full">
							<div className="frame group h-full"><div className="flex h-full flex-col rounded-xl bg-raised p-5 sm:p-6">
							<IconTile className="mb-3 h-10 w-10 sm:mb-6 sm:h-12 sm:w-12"><Icon size={22} strokeWidth={1.75} /></IconTile>
							<h2 className="text-xl font-bold">{p.name}</h2>
							<p className="mt-1 text-gray-400 sm:mt-2">{p.forWho}</p>
							<ul className="mb-5 mt-3 space-y-1.5 sm:mb-9 sm:mt-5 sm:space-y-3">
								{p.includes.map((i) => (
									<li key={i} className="flex gap-3">
										<Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-light" />
										{i}
									</li>
								))}
							</ul>
							<WhatsAppLink message={p.whatsapp} variant="secondary" className="mt-auto">Pedir cotización</WhatsAppLink>
							</div></div>
						</Reveal>
						);
					})}
				</ul>

				<section className="mt-6 rounded-2xl border border-line p-5 sm:p-6">
					<h2 className="text-xl font-bold">Mantenimiento mensual</h2>
					<p className="mt-3 max-w-3xl leading-relaxed">
						Actualizaciones, copias de seguridad y cambios menores para que lo publicado siga funcionando bien. Se suma a cualquiera de los tres.
					</p>
				</section>
				<p className="mt-6 text-gray-400">El dominio, el hosting y los servicios externos se detallan en cada propuesta.</p>
			</div>

			<section className="wrap section">
				<h2 className="mb-5 text-[1.6rem] sm:mb-8 font-extrabold tracking-[-0.03em] sm:text-3xl">Antes de pedir una cotización</h2>
				<FaqList items={faqs.slice(0, 5)} />
			</section>
			<ClosingCta title="Contanos tu caso y te pasamos una propuesta" message="Hola jujedev, quiero pedir una cotización." />
		</>
	);
}
