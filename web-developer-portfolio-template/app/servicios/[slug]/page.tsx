import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseCard } from "../../components/CaseFeature";
import { ClosingCta } from "../../components/ClosingCta";
import { FaqList } from "../../components/FaqList";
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
	return pageMeta({ title: `${service.name} para pymes`, description: service.summary, path: `/servicios/${service.slug}` });
}

export default async function ServicePage({ params }: Props) {
	const service = getService((await params).slug);
	if (!service) notFound();
	const related = cases.filter((c) => service.cases.includes(c.slug));

	return (
		<>
			<section className="relative overflow-hidden">
				<div aria-hidden="true" className="glow glow-drift -top-40 right-0 h-80 w-[40rem] opacity-60" />
				<div className="rise wrap relative pb-20 pt-16 sm:pt-24">
				<p className="text-lg font-medium text-brand-light">{service.name}</p>
				<h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
					{service.headline} <span className="text-gray-400">{service.headlineMuted}</span>
				</h1>
				<p className="mt-7 max-w-2xl text-lg leading-relaxed">{service.problem}</p>
				<WhatsAppLink message={service.whatsapp} className="mt-8">Consultar por WhatsApp</WhatsAppLink>
				</div>
			</section>

			<section className="border-y border-line bg-panel">
				<div className="wrap section">
					<h2 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">Qué puede incluir</h2>
					<dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
						{service.includes.map((i, index) => (
							<Reveal key={i.title} delay={(index % 2) * 0.1} className="border-l-2 border-brand-light pl-5">
								<dt className="text-xl font-bold text-white">{i.title}</dt>
								<dd className="mt-1.5 leading-relaxed">{i.text}</dd>
							</Reveal>
						))}
					</dl>
				</div>
			</section>

			<section className="wrap section grid gap-8 lg:grid-cols-12">
				<h2 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl lg:col-span-4">Te sirve si…</h2>
				<ul className="space-y-5 lg:col-span-8">
					{service.fits.map((f, index) => (
						<Reveal as="li" from="right" key={f} delay={index * 0.1} className="flex gap-4 text-xl leading-relaxed text-white">
							<span aria-hidden="true" className="font-mono text-brand-light">›</span>
							{f}
						</Reveal>
					))}
				</ul>
			</section>

			{related.length > 0 && (
				<section className="wrap pb-20 sm:pb-28">
					<h2 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">Casos relacionados</h2>
					<div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
						{related.map((c) => <CaseCard key={c.slug} item={c} />)}
					</div>
				</section>
			)}

			<section className="wrap pb-20 sm:pb-28">
				<h2 className="mb-8 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">Preguntas frecuentes</h2>
				<FaqList items={service.faqs} />
			</section>

			<ClosingCta message={service.whatsapp} />
		</>
	);
}
