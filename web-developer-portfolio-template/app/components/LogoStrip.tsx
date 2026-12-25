import Image from "next/image";
import Link from "next/link";
import { cases, type Case } from "../content/cases";

const withLogo = cases.filter((c): c is Case & { logo: NonNullable<Case["logo"]> } => Boolean(c.logo));

// Cada grupo repite los logos para cubrir pantallas anchas; el segundo grupo cierra el bucle.
const Group = ({ hidden = false }: { hidden?: boolean }) => (
	<ul aria-hidden={hidden || undefined} className="marquee-group">
		{[0, 1].flatMap((copy) =>
			withLogo.map((c) => {
				const decorative = hidden || copy > 0;
				return (
					<li key={`${c.slug}-${copy}`} aria-hidden={decorative || undefined} className={copy > 0 || hidden ? "marquee-copy" : undefined}>
						<Link href={`/casos/${c.slug}`} tabIndex={decorative ? -1 : undefined} className="group flex w-64 items-center gap-4 rounded-2xl border border-line bg-raised/70 p-3 transition-colors hover:border-brand-light">
							<span style={{ backgroundColor: c.logo.background }} className="relative block h-20 w-20 shrink-0 overflow-hidden rounded-xl">
								<Image src={c.logo.src} alt="" fill sizes="80px" className={`transition-transform duration-500 group-hover:scale-110 ${c.logo.fit === "cover" ? "object-cover" : "object-contain p-2"}`} />
							</span>
							<span className="font-semibold leading-tight text-white">{c.name}</span>
						</Link>
					</li>
				);
			}),
		)}
	</ul>
);

export const LogoStrip = () => (
	<section aria-labelledby="proyectos-logos" className="relative overflow-hidden border-y border-line bg-panel py-14">
		<div aria-hidden="true" className="glow glow-drift left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2" />
		<h2 id="proyectos-logos" className="wrap relative text-center text-2xl font-bold sm:text-3xl">Proyectos en los que trabajamos</h2>
		<div className="marquee relative mt-9">
			<Group />
			<Group hidden />
		</div>
	</section>
);
