import Link from "next/link";
import { services } from "../content/services";
import { FloatingIcons } from "./FloatingIcons";
import { HeroWave } from "./HeroWave";
import { SERVICE_ICONS } from "./icons";
import { IconTile } from "./IconTile";

export const Hero = () => (
	<section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden">
		{/* El fondo se desvanece abajo para no cortarse contra la sección siguiente */}
		<div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(55%_60%_at_50%_0%,rgba(37,99,235,0.26),transparent),radial-gradient(45%_50%_at_85%_100%,rgba(168,85,247,0.2),transparent)] [mask-image:linear-gradient(to_bottom,#000_75%,transparent)]" />
		<HeroWave />
		<FloatingIcons />
		<div className="wrap relative flex flex-col items-center py-9 text-center sm:py-12">
			<p className="rise rounded-full border border-accent bg-ink/60 px-4 py-1.5 text-sm font-medium text-white">
				Desarrollo de software a medida
			</p>
			<h1 className="rise mt-5 max-w-3xl text-[1.95rem] font-extrabold leading-[1.06] tracking-[-0.035em] [--delay:0.1s] sm:text-[2.75rem] lg:text-[3.35rem]">
				Desarrollamos sistemas, tiendas online y páginas web{" "}
				<span className="bg-gradient-to-r from-brand-light to-[#c084fc] bg-clip-text text-transparent">para tu empresa</span>
			</h1>
			<p className="rise mt-5 max-w-2xl text-base leading-relaxed text-gray-300 [--delay:0.2s] sm:text-lg">
				Te ayudamos a ordenar ventas, stock y pedidos, y a que más clientes te encuentren y te escriban. Trabajamos en remoto, estés donde estés.
			</p>
			<div className="rise mt-7 flex w-full flex-col gap-3 [--delay:0.3s] sm:w-auto sm:flex-row">
				<Link href="/contacto" className="btn-primary sm:px-9">Agendar reunión gratis</Link>
				<Link href="/casos" className="btn-secondary bg-raised/80 sm:px-9">Ver nuestros trabajos</Link>
			</div>
			<ul aria-label="Servicios" className="rise mt-7 grid w-full max-w-4xl grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3 [--delay:0.45s] lg:grid-cols-4">
				{services.map((s) => {
					const Icon = SERVICE_ICONS[s.slug];
					return (
						<li key={s.slug}>
							<Link href={`/servicios/${s.slug}`} className="group flex h-full flex-col items-center gap-2 rounded-xl sm:gap-3 border border-line bg-panel/85 px-2.5 py-3 text-sm sm:px-3 sm:py-4 font-semibold text-white transition-colors hover:border-brand-light sm:text-base">
								<IconTile look="soft" className="h-9 w-9 sm:h-10 sm:w-10"><Icon size={20} strokeWidth={1.75} /></IconTile>
								<span>
									<span className="block">{s.short}</span>
									<span className="mt-1 block text-balance text-[0.8rem] sm:text-sm font-normal leading-snug text-gray-300">{s.hint}</span>
								</span>
							</Link>
						</li>
					);
				})}
			</ul>
		</div>
	</section>
);
