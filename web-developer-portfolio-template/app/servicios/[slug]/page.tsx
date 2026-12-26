import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCard } from "../../components/ProjectCard";
import { ClosingCta } from "../../components/ClosingCta";
import { FaqList } from "../../components/FaqList";
import { FEATURE_ICONS } from "../../components/icons";
import { IconTile } from "../../components/IconTile";
import { Reveal } from "../../components/motion";
import { WhatsAppLink } from "../../components/WhatsAppLink";
import { cases } from "../../content/cases";
import { getService, services } from "../../content/services";
import { pageMeta } from "../../lib/site";

interface Props {
	params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const service = getService((await params).slug);
	if (!service) return {};
	return pageMeta({ title: `${service.name} para empresas`, description: service.summary, path: `/servicios/${service.slug}` });
}

export default async function ServicePage({ params }: Props) {
	const service = getService((await params).slug);
	if (!service) notFound();
	const related = cases.filter((c) => service.cases.includes(c.slug));

	return (
		<>
			<section className="relative overflow-hidden">
				<div aria-hidden="true" className="glow glow-drift -top-40 right-0 h-80 w-[40rem] opacity-60" />
				<div className="rise wrap relative pb-9 pt-9 sm:pb-14 sm:pt-16">
				<p className="text-base font-medium text-brand-light">{service.name}</p>
				<h1 className="mt-2 max-w-4xl text-[1.75rem] sm:mt-4 font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.75rem]">
					{service.headline} <span className="text-gray-400">{service.headlineMuted}</span>
				</h1>
				<p className="mt-3 max-w-2xl sm:mt-5 text-base leading-relaxed">{service.problem}</p>
				<WhatsAppLink message={service.whatsapp} className="mt-6">Consultar por WhatsApp</WhatsAppLink>
				</div>
			</section>

			<section className="border-y border-line bg-panel/60">
				<div className="wrap section">
					<h2 className="text-[1.6rem] font-extrabold tracking-[-0.03em] sm:text-3xl">Qué puede incluir</h2>
					<dl className="mt-5 grid gap-x-12 gap-y-5 sm:mt-8 sm:gap-y-8 sm:grid-cols-2">
						{service.includes.map((i, index) => {
							const Icon = FEATURE_ICONS[i.title];
							return (
							<Reveal key={i.title} delay={(index % 2) * 0.1} className="group flex gap-4 sm:gap-5">
								<IconTile look="soft" className="h-10 w-10 sm:h-12 sm:w-12"><Icon size={22} strokeWidth={1.75} /></IconTile>
								<div>
								<dt className="text-lg font-bold text-white">{i.title}</dt>
								<dd className="mt-0.5 leading-relaxed sm:mt-1.5 sm:leading-relaxed">{i.text}</dd>
								</div>
							</Reveal>
							);
						})}
					</dl>
				</div>
			</section>

			<section className="wrap section grid gap-4 lg:grid-cols-12 lg:gap-8">
				<h2 className="text-[1.6rem] font-extrabold tracking-[-0.03em] sm:text-3xl lg:col-span-4">Te sirve si…</h2>
				<ul className="space-y-2.5 sm:space-y-5 lg:col-span-8">
					{service.fits.map((f, index) => (
						<Reveal as="li" from="right" key={f} delay={index * 0.1} className="flex gap-3 text-base sm:gap-4 sm:text-lg leading-relaxed text-white">
							<span aria-hidden="true" className="font-mono text-brand-light">›</span>
							{f}
						</Reveal>
					))}
				</ul>
			</section>

			{related.length > 0 && (
				<section className="wrap pb-11 sm:pb-20">
					<h2 className="text-[1.6rem] font-extrabold tracking-[-0.03em] sm:text-3xl">Proyectos relacionados</h2>
					<div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
						{related.map((c) => <ProjectCard key={c.slug} item={c} />)}
					</div>
				</section>
			)}

			<section className="wrap pb-11 sm:pb-20">
				<h2 className="mb-5 sm:mb-8 text-[1.6rem] font-extrabold tracking-[-0.03em] sm:text-3xl">Preguntas frecuentes</h2>
				<FaqList items={service.faqs} />
			</section>

			<ClosingCta message={service.whatsapp} />
		</>
	);
}
