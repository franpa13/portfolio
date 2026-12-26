import Link from "next/link";
import { Boxes, FileCheck2, HeartHandshake, LayoutDashboard, MessagesSquare, Store, Users } from "lucide-react";
import { ClosingCta } from "../components/ClosingCta";
import { FounderPhoto } from "../components/FounderPhoto";
import { Heading, PageHeader } from "../components/Heading";
import { IconTile } from "../components/IconTile";
import { Reveal } from "../components/motion";
import { Steps } from "../components/Steps";
import { education, experience } from "../content/profile";
import { pageMeta } from "../lib/site";

export const metadata = pageMeta({
	title: "Nosotros",
	description: "jujedev es la desarrolladora de Francisco Paredes. Trabajo remoto y trato directo con quien hace tu proyecto.",
	path: "/nosotros",
});

const STRENGTHS = [
	{ Icon: LayoutDashboard, title: "Sistemas y paneles", text: "Pantallas de gestión para un corralón y un panel con gráficos y reportes para una empresa avícola." },
	{ Icon: Store, title: "Plataformas online", text: "Un sitio de alquileres con mapas y filtros, un sistema de clientes y una plataforma de criptomonedas." },
	{ Icon: Boxes, title: "Proyectos completos", text: "De forma independiente: análisis, diseño, pantallas, servidor y base de datos." },
	{ Icon: Users, title: "Coordinación", text: "Definí el alcance y las prioridades de una tienda online, como nexo entre el cliente y un equipo de tres personas." },
];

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
				<div className="mx-auto w-full max-w-xs md:col-span-5 md:max-w-none">
					<FounderPhoto alt="Francisco Paredes, fundador de jujedev" priority sizes="(min-width: 768px) 440px, 320px" />
				</div>
				<div className="space-y-5 text-base leading-relaxed md:col-span-7">
					<p className="text-xl font-bold leading-snug text-white">Soy Francisco Paredes, desarrollador full stack y fundador de jujedev.</p>
					<p>Trabajé en equipos de desarrollo para empresas de Argentina, Colombia y Estados Unidos, en sistemas de gestión, plataformas y paneles administrativos. Hoy me dedico a proyectos propios, de la primera reunión a la puesta en marcha.</p>
					<p>Eso me permite ocuparme de todo el recorrido: entender cómo trabaja tu empresa, definir qué conviene hacer, desarrollarlo y acompañarte después de la entrega.</p>
					<p>Soy Desarrollador Web Full Stack por Digital House y curso la carrera de Analista Programador Universitario en la Universidad Nacional de Jujuy.</p>
					<p><Link href="/francisco" className="link">Ver mi experiencia completa</Link></p>
				</div>
			</section>
			<section className="border-y border-line bg-panel/60">
				<div className="wrap section">
					<Heading muted="a tu proyecto.">Experiencia que suma</Heading>
					<ul className="mt-7 grid gap-x-12 gap-y-6 sm:mt-10 sm:grid-cols-2 sm:gap-y-9">
						{STRENGTHS.map((s, i) => (
							<Reveal as="li" key={s.title} delay={(i % 2) * 0.12} className="group flex gap-4 sm:gap-5">
								<IconTile look="soft" className="h-10 w-10 sm:h-12 sm:w-12"><s.Icon size={22} strokeWidth={1.75} /></IconTile>
								<div>
									<h3 className="text-lg font-bold">{s.title}</h3>
									<p className="mt-1 leading-relaxed sm:mt-2">{s.text}</p>
								</div>
							</Reveal>
						))}
					</ul>
				</div>
			</section>
			<section className="wrap section grid gap-10 lg:grid-cols-12 lg:gap-14">
				<div className="lg:col-span-7">
					<h2 className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">Trayectoria</h2>
					<ol className="mt-5 divide-y divide-line border-y border-line sm:mt-7">
						{experience.map((e) => (
							<li key={e.company} className="grid gap-x-6 py-3 sm:grid-cols-[1fr_auto] sm:items-baseline sm:py-4">
								<p><span className="font-bold text-white">{e.company}</span><span className="block text-gray-400">{e.role}</span></p>
								<p className="text-sm text-brand-light">{e.date}</p>
							</li>
						))}
					</ol>
				</div>
				<div className="lg:col-span-5">
					<h2 className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">Formación</h2>
					<ul className="mt-5 divide-y divide-line border-y border-line sm:mt-7">
						{education.map((e) => (
							<li key={e.place} className="py-3 sm:py-4">
								<p className="font-bold text-white">{e.title}</p>
								<p className="text-gray-400">{e.place}, {e.period}</p>
							</li>
						))}
					</ul>
				</div>
			</section>
			<section className="border-y border-line bg-panel/60">
				<ul className="wrap section grid gap-6 md:grid-cols-3 md:gap-8">
					{VALUES.map((v, i) => (
						<Reveal as="li" key={v.title} delay={i * 0.12} className="group flex gap-4 md:block">
							<IconTile className="h-10 w-10 md:mb-6 md:h-12 md:w-12"><v.Icon size={22} strokeWidth={1.75} /></IconTile>
							<div>
								<h2 className="text-lg font-bold">{v.title}</h2>
								<p className="mt-1 leading-relaxed md:mt-3">{v.text}</p>
							</div>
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
