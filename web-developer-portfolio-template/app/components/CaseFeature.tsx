import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Case } from "../content/cases";
import { Parallax, Reveal } from "./motion";

export const StatusTag = ({ children }: { children: React.ReactNode }) => (
	<span className="rounded border border-brand-light/50 px-2 py-0.5 font-mono text-xs text-brand-light">{children}</span>
);

// En escritorio las tarjetas quedan fijas y se apilan una sobre otra al bajar.
export const CaseFeature = ({ item, index }: { item: Case; index: number }) => (
	<div className="lg:sticky" style={{ top: `${6 + index * 1.25}rem` }}>
		<Reveal>
			<article className="frame group relative shadow-2xl shadow-black/60">
				<div className="grid items-center gap-7 rounded-xl bg-raised p-4 sm:p-7 lg:grid-cols-12 lg:gap-12 lg:p-9">
					<div className="lg:col-span-7">
						<Parallax>
							<Image
								src={item.images[0].src}
								alt={item.images[0].alt}
								width={item.images[0].width}
								height={item.images[0].height}
								sizes="(min-width: 1152px) 640px, 100vw"
								className="h-full w-full object-cover object-left-top"
							/>
						</Parallax>
					</div>
					<div className="px-1 pb-3 lg:col-span-5 lg:p-0">
						<p className="flex flex-wrap items-center gap-3 text-gray-300">
							{item.name} {item.status && <StatusTag>{item.status}</StatusTag>}
						</p>
						<h3 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">{item.headline}</h3>
						<p className="mt-4 leading-relaxed">{item.problem}</p>
						<Link
							href={`/casos/${item.slug}`}
							aria-label={`Ver el caso ${item.name}`}
							className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-light after:absolute after:inset-0"
						>
							Ver el caso <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1.5" />
						</Link>
					</div>
				</div>
			</article>
		</Reveal>
	</div>
);

export const CaseCard = ({ item }: { item: Case }) => (
	<Reveal><article className="group relative">
		<div className="frame overflow-hidden group-hover:border-brand-light/60">
			<Image
				src={item.images[0].src}
				alt={item.images[0].alt}
				width={item.images[0].width}
				height={item.images[0].height}
				sizes="(min-width: 768px) 50vw, 100vw"
				className="aspect-[16/10] w-full rounded-xl object-cover object-left-top transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
			/>
		</div>
		<p className="mt-5 text-sm text-gray-400">{item.sector}</p>
		<h3 className="mt-1 text-2xl font-bold">
			<Link href={`/casos/${item.slug}`} className="after:absolute after:inset-0">{item.name}</Link>
		</h3>
		<p className="mt-2 leading-relaxed">{item.headline}.</p>
		{item.status && <p className="mt-3"><StatusTag>{item.status}</StatusTag></p>}
	</article></Reveal>
);
