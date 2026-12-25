import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { StatusTag } from "../../components/CaseFeature";
import { ClosingCta } from "../../components/ClosingCta";
import { Reveal } from "../../components/motion";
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
		description: item.problem,
		path: `/casos/${item.slug}`,
		image: item.images[0].src,
	});
}

export default async function CasePage({ params }: Props) {
	const item = getCase((await params).slug);
	if (!item) notFound();
	const [cover, ...rest] = item.images;

	return (
		<>
			<article className="wrap pb-24 pt-10 sm:pt-14">
				<Link href="/casos" className="inline-flex items-center gap-2 py-2 text-gray-400 hover:text-white">
					<ArrowLeft size={18} aria-hidden="true" /> Todos los casos
				</Link>
				<p className="mt-8 flex flex-wrap items-center gap-3 text-lg text-gray-300">
					{item.name} {item.status && <StatusTag>{item.status}</StatusTag>}
				</p>
				<h1 className="rise mt-3 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-6xl">{item.headline}</h1>
				<p className="mt-5 text-gray-400">{item.sector}</p>

				<Image
					src={cover.src}
					alt={cover.alt}
					width={cover.width}
					height={cover.height}
					priority
					sizes="(min-width: 1152px) 1104px, 100vw"
					className="rise mt-10 w-full rounded-xl border border-line shadow-[0_0_90px_rgba(59,130,246,0.25)] [--delay:0.15s]"
				/>

				<div className="mt-14 grid gap-12 lg:grid-cols-12">
					<div className="space-y-12 lg:col-span-7">
						<section>
							<h2 className="text-2xl font-bold">Qué había que resolver</h2>
							<p className="mt-4 text-lg leading-relaxed">{item.problem}</p>
						</section>
						<section>
							<h2 className="text-2xl font-bold">Qué se hizo</h2>
							<ul className="mt-4 space-y-3 text-lg leading-relaxed">
								{item.solution.map((s) => (
									<li key={s} className="flex gap-3">
										<span aria-hidden="true" className="font-mono text-brand-light">›</span>
										{s}
									</li>
								))}
							</ul>
						</section>
					</div>
					<aside className="h-fit space-y-6 rounded-xl border border-line bg-panel p-6 lg:col-span-5">
						<div>
							<h2 className="font-semibold">Nuestro rol</h2>
							<p className="mt-2 leading-relaxed">{item.role}</p>
						</div>
						<div>
							<h2 className="font-semibold">Tecnologías</h2>
							<p className="mt-2 text-gray-400">{item.stack.join(", ")}</p>
						</div>
						{item.url && (
							<a href={item.url} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full">
								Visitar el sitio <ArrowUpRight size={18} aria-hidden="true" />
							</a>
						)}
					</aside>
				</div>

				<div className="mt-16 space-y-8">
					{rest.map((image) => (
						<Reveal key={image.src}><Image
							src={image.src}
							alt={image.alt}
							width={image.width}
							height={image.height}
							sizes="(min-width: 1152px) 1104px, 100vw"
							className="w-full rounded-xl border border-line"
						/></Reveal>
					))}
				</div>
			</article>
			<ClosingCta title="¿Tu empresa necesita algo parecido?" message={`Hola jujedev, vi el caso de ${item.name} y quiero consultar por algo parecido.`} />
		</>
	);
}
