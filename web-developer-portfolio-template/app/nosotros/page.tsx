import Image from "next/image";
import Link from "next/link";
import { FileCheck2, HeartHandshake, MessagesSquare } from "lucide-react";
import { ClosingCta } from "../components/ClosingCta";
import { PageHeader } from "../components/Heading";
import { IconTile } from "../components/IconTile";
import { Reveal } from "../components/motion";
import { Steps } from "../components/Steps";
import { pageMeta } from "../lib/site";

export const metadata = pageMeta({
	title: "Nosotros",
	description: "jujedev es la desarrolladora de Francisco Paredes. Trabajo remoto y trato directo con quien hace tu proyecto.",
	path: "/nosotros",
});

const VALUES = [
	{ Icon: MessagesSquare, title: "Hablás con quien lo hace", text: "Sin intermediarios. Quien te escucha en la primera reunión es quien después escribe el código." },
	{ Icon: FileCheck2, title: "Todo por escrito", text: "Alcance, plazos y precio quedan claros antes de empezar, para que nadie tenga que adivinar." },
	{ Icon: HeartHandshake, title: "Si no hace falta, te lo decimos", text: "A veces alcanza con ordenar lo que ya tenés. Preferimos avisarte antes que venderte de más." },
];

export default function AboutPage() {
	return (
		<>
			<PageHeader muted="con trato directo.">Una desarrolladora de software,</PageHeader>
			<section className="wrap grid items-start gap-8 pb-14 md:grid-cols-12 md:gap-14">
				<div className="overflow-hidden rounded-2xl border border-line bg-panel md:col-span-5">
					<Image src="/me_black.png" alt="Francisco Paredes, fundador de jujedev" width={1283} height={1226} priority sizes="(min-width: 768px) 440px, 100vw" className="w-full" />
				</div>
				<div className="space-y-5 text-base leading-relaxed md:col-span-7">
					<p className="text-xl font-bold leading-snug text-white">Soy Francisco Paredes, desarrollador full stack y fundador de jujedev.</p>
					<p>Me formé como Desarrollador Web Full Stack en Digital House y curso la carrera de Analista Programador Universitario en la Universidad Nacional de Jujuy.</p>
					<p>Desde 2023 desarrollo sistemas de gestión, tiendas online y paneles administrativos para empresas de Argentina, Colombia y Estados Unidos. Trabajé como parte de equipos de desarrollo y también de forma independiente, a cargo de proyectos completos.</p>
					<p>En jujedev pongo esa experiencia al servicio de tu empresa: analizo cómo trabajan, propongo la solución que conviene y la desarrollo de principio a fin, con soporte después de la entrega.</p>
					<p><Link href="/francisco" className="link">Ver mi experiencia completa</Link></p>
				</div>
			</section>
			<section className="border-y border-line bg-panel/60">
				<ul className="wrap section grid gap-8 md:grid-cols-3">
					{VALUES.map((v, i) => (
						<Reveal as="li" key={v.title} delay={i * 0.12} className="group">
							<IconTile className="mb-6 h-12 w-12"><v.Icon size={22} strokeWidth={1.75} /></IconTile>
							<h2 className="text-lg font-bold">{v.title}</h2>
							<p className="mt-3 leading-relaxed">{v.text}</p>
						</Reveal>
					))}
				</ul>
			</section>
			<section className="wrap section">
				<h2 className="mb-10 text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">Cómo trabajamos</h2>
				<Steps />
			</section>
			<ClosingCta />
		</>
	);
}
