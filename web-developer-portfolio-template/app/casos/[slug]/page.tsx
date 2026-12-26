import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, ExternalLink } from "lucide-react";
import { Mockups } from "../../components/Mockups";
import { PhotoCta } from "../../components/PhotoCta";
import { ProjectLogo, StatusTag } from "../../components/ProjectCard";
import { ProjectHero } from "../../components/ProjectHero";
import { cases, getCase } from "../../content/cases";
import { pageMeta } from "../../lib/site";

interface Props {
	params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => cases.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const item = getCase((await params).slug);
	if (!item) return {};
	return pageMeta({
		title: `${item.name}: ${item.headline.toLowerCase()}`,
		description: item.summary,
		path: `/casos/${item.slug}`,
		image: item.images[0]?.src,
	});
}

const Tags = ({ title, items, className = "" }: { title: string; items: string[]; className?: string }) => (
	<div className={className}>
		<h2 className="font-semibold">{title}</h2>
		<ul className="mt-3 space-y-1 text-gray-400">{items.map((x) => <li key={x}>{x}</li>)}</ul>
	</div>
);

export default async function CasePage({ params }: Props) {
	const item = getCase((await params).slug);
	if (!item) notFound();

	return (
		<>
			<article>
				<ProjectHero glow="left-1/3">
					<div className="grid items-center gap-6 md:grid-cols-2 md:gap-8">
						<div className="rise">
							<p className="text-sm font-semibold uppercase tracking-wide text-accent">Desarrollo de software</p>
							<h1 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-[2.75rem] sm:leading-tight">{item.name}</h1>
							<p className="mt-5 flex flex-wrap items-center gap-3">
								<span className="rounded bg-raised px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white">{item.types.join(", ")}</span>
								{item.status && <StatusTag>{item.status}</StatusTag>}
							</p>
						</div>
						<div className="rise h-36 w-full max-w-sm sm:h-48 overflow-hidden rounded-xl border border-white/10 [--delay:0.15s] md:mx-auto">
							<ProjectLogo item={item} />
						</div>
					</div>
				</ProjectHero>

				<div className="wrap grid items-start gap-8 py-9 sm:gap-10 sm:py-14 lg:grid-cols-12 lg:gap-14">
					<div className="lg:col-span-8">
						<h2 className="text-xl font-bold sm:text-2xl">Descripción</h2>
						<div className="mt-4 space-y-4 leading-relaxed">
							<p><strong className="block text-white">{item.name}</strong>{item.summary}</p>
							<div>
								<h3 className="font-bold">Problema</h3>
								<p>{item.problem}</p>
							</div>
							<div>
								<h3 className="font-bold">Solución</h3>
								<ul className="mt-1 list-disc space-y-1.5 pl-5 marker:text-brand-light">
									{item.solution.map((x) => <li key={x.title}><strong className="text-white">{x.title}:</strong> {x.text}</li>)}
								</ul>
							</div>
							<div>
								<h3 className="font-bold">Resultado</h3>
								<p>{item.result}</p>
							</div>
						</div>
						<div className="mt-8 flex justify-between gap-6 border-y border-line py-6">
							<Tags title="Rubro" items={item.rubros} />
							<Tags title="Tipo" items={item.types} className="text-right" />
						</div>
						{item.url && (
							<a href={item.url} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
								<ExternalLink size={18} aria-hidden="true" /> Visitar web
							</a>
						)}
					</div>
					<aside className="rounded-xl border border-line bg-gradient-to-b from-[#1d1730] to-panel p-5 sm:p-6 lg:sticky lg:top-24 lg:col-span-4">
						<h2 className="text-xl font-bold sm:text-2xl">Desarrollo</h2>
						<ul className="mt-4 divide-y divide-line">
							{item.work.map((w) => (
								<li key={w} className="flex items-center gap-3 py-2 sm:py-2.5"><Check size={18} aria-hidden="true" className="shrink-0 text-accent" />{w}</li>
							))}
						</ul>
						<p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-gray-400"><strong className="text-white">Nuestro rol:</strong> {item.role}</p>
						<p className="mt-3 text-sm leading-relaxed text-gray-400"><strong className="text-white">Tecnologías:</strong> {item.stack.join(", ")}</p>
					</aside>
				</div>

				{item.images.length > 0 && <div className="wrap pb-10 sm:pb-16"><Mockups item={item} /></div>}
			</article>
			<PhotoCta back title="¿Tu empresa necesita algo parecido?" text="Contanos cómo trabajan hoy y vemos juntos qué conviene hacer. La primera reunión es sin costo." />
		</>
	);
}
