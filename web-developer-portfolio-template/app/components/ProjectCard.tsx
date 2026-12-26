import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Case } from "../content/cases";

export const StatusTag = ({ children }: { children: React.ReactNode }) => (
	<span className="rounded border border-brand-light/50 px-2 py-0.5 font-mono text-xs text-brand-light">{children}</span>
);

// En las tarjetas de celular van dos por fila y el logo se achica.
const logoHeight = (wide: boolean, compact: boolean) => (compact ? (wide ? "h-11 sm:h-20" : "h-[4.5rem] sm:h-28") : wide ? "h-16 sm:h-20" : "h-24 sm:h-28");

// Logo en blanco sobre el color de la marca. Sin logo autorizado, se muestra una captura.
export const ProjectLogo = ({ item, compact = false }: { item: Case; compact?: boolean }) => (
	<div className={`relative flex h-full w-full items-center justify-center overflow-hidden ${compact && item.status ? "pt-5 sm:pt-0" : ""}`} style={{ backgroundColor: item.color }}>
		{item.logo ? (
			<span className={`flex items-center transition-transform duration-500 motion-safe:group-hover:scale-105 ${compact ? "gap-2 sm:gap-4" : "gap-4"}`}>
				<Image src={item.logo.src} alt={`Logo de ${item.name}`} width={item.logo.width} height={item.logo.height} sizes="220px" className={`w-auto ${logoHeight(item.logo.width > item.logo.height * 2, compact)}`} />
				{item.logo.caption && <span aria-hidden="true" className={`font-bold tracking-wide text-white ${compact ? "text-sm sm:text-2xl" : "text-2xl"}`}>{item.logo.caption}</span>}
			</span>
		) : (
			<span className="relative block aspect-[16/10] w-[86%] max-w-[17rem] overflow-hidden rounded-lg shadow-xl shadow-black/40 transition-transform duration-500 motion-safe:group-hover:scale-105">
				<Image src={item.images[0].src} alt={item.images[0].alt} fill sizes="272px" className="object-cover object-left-top" />
			</span>
		)}
	</div>
);

export const ProjectCard = ({ item }: { item: Case }) => (
	<article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-panel transition-colors hover:border-brand-light/60">
		<div className="flex min-h-[3.4rem] items-center bg-gradient-to-b from-panel to-[#1d1730] px-3 py-2 sm:min-h-[4.25rem] sm:px-5 sm:py-3">
			<h3 className="text-[0.95rem] font-semibold leading-tight sm:text-lg">{item.name}</h3>
		</div>
		<div className="relative h-28 sm:h-52">
			{item.status && <span className="absolute right-1.5 top-1.5 z-10 rounded bg-ink/80 px-1.5 py-0.5 text-[0.7rem] sm:right-3 sm:top-3 sm:px-2 sm:py-1 sm:text-xs font-medium text-white">{item.status}</span>}
			<ProjectLogo item={item} compact /></div>
		<dl className="grid gap-4 px-3 pt-2.5 text-[0.8rem] sm:grid-cols-2 sm:px-5 sm:pt-4 sm:text-sm">
			<div className="hidden sm:block">
				<dt className="text-accent">Rubro</dt>
				<dd className="mt-0.5 font-medium text-white">{item.rubros.join(", ")}</dd>
			</div>
			<div>
				<dt className="text-accent">Tipo</dt>
				<dd className="mt-0.5 font-medium text-white">{item.types[0]}</dd>
			</div>
		</dl>
		<div className="mt-auto px-3 pb-3 pt-1.5 sm:px-5 sm:pb-5 sm:pt-4">
			<Link href={`/casos/${item.slug}`} aria-label={`Ver proyecto ${item.name}`} className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-brand-light transition-colors after:absolute after:inset-0 sm:min-h-10 sm:gap-2 sm:rounded-lg sm:bg-raised sm:px-4 sm:text-sm sm:text-white sm:group-hover:bg-brand">
				Ver proyecto <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
			</Link>
		</div>
	</article>
);
