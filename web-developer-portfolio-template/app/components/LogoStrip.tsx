import Image from "next/image";
import Link from "next/link";
import { cases, type Case } from "../content/cases";

const withLogo = cases.filter((c): c is Case & { logo: NonNullable<Case["logo"]> } => Boolean(c.logo) && !c.participation);

// Cada grupo repite los logos para cubrir pantallas anchas; el segundo grupo cierra el bucle.
const Group = ({ hidden = false }: { hidden?: boolean }) => (
	<ul aria-hidden={hidden || undefined} className="marquee-group">
		{[0, 1].flatMap((copy) =>
			withLogo.map(({ slug, name, logo }) => {
				const decorative = hidden || copy > 0;
				return (
					<li key={`${slug}-${copy}`} aria-hidden={decorative || undefined} className={decorative ? "marquee-copy shrink-0" : "shrink-0"}>
						<Link href={`/casos/${slug}`} aria-label={name} tabIndex={decorative ? -1 : undefined} className="flex items-center gap-4 rounded-lg p-2 opacity-85 transition duration-300 hover:scale-105 hover:opacity-100">
							{/* eager: las copias del bucle empiezan fuera de pantalla y se verían vacías al entrar */}
							<Image src={logo.src} alt="" width={logo.width} height={logo.height} loading="eager" sizes="150px" className={`w-auto max-w-none ${logo.width > logo.height * 2 ? "h-9 sm:h-14" : "h-12 sm:h-[4.5rem]"}`} />
							{logo.caption && <span className="text-lg font-bold tracking-wide text-white sm:text-xl">{logo.caption}</span>}
						</Link>
					</li>
				);
			}),
		)}
	</ul>
);

export const LogoStrip = () => (
	<section aria-labelledby="proyectos-logos" className="px-4 py-5 sm:px-6 sm:py-10">
		<div className="relative isolate mx-auto max-w-[75rem] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#241d3a] via-[#120d24] to-[#080512] py-6 sm:py-10">
			<div aria-hidden="true" className="glow-drift absolute left-1/2 top-1/2 -z-10 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/45 blur-3xl" />
			<div aria-hidden="true" className="glow-drift absolute left-[44%] top-[34%] -z-10 h-20 w-20 -translate-x-1/2 rounded-full bg-pink-500/50 blur-2xl [animation-delay:-4s]" />
			<h2 id="proyectos-logos" className="px-5 text-center text-lg font-bold tracking-tight sm:text-2xl">Clientes que confían en nuestro trabajo</h2>
			<div className="marquee mt-4 sm:mt-8">
				<Group />
				<Group hidden />
			</div>
		</div>
	</section>
);
