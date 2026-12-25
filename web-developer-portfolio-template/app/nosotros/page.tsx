import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "../components/ClosingCta";
import { PageHeader } from "../components/Heading";
import { Reveal } from "../components/motion";
import { Steps } from "../components/Steps";
import { pageMeta } from "../lib/site";

export const metadata = pageMeta({
	title: "Nosotros",
	description: "jujedev es la desarrolladora de Francisco Paredes, de Palpalá, Jujuy. Trato directo con quien hace tu proyecto.",
	path: "/nosotros",
});

const VALUES = [
	{ title: "Hablás con quien lo hace", text: "Sin intermediarios. Quien te escucha en la primera reunión es quien después escribe el código." },
	{ title: "Todo por escrito", text: "Alcance, plazos y precio quedan claros antes de empezar, para que nadie tenga que adivinar." },
	{ title: "Si no hace falta, te lo decimos", text: "A veces alcanza con ordenar lo que ya tenés. Preferimos avisarte antes que venderte de más." },
];

export default function AboutPage() {
	return (
		<>
			<PageHeader muted="con trato directo.">Una desarrolladora de Jujuy,</PageHeader>
			<section className="wrap grid items-start gap-10 pb-20 md:grid-cols-12 md:gap-14">
				<div className="overflow-hidden rounded-2xl border border-line bg-panel md:col-span-5">
					<Image src="/me_black.png" alt="Francisco Paredes, fundador de jujedev" width={1283} height={1226} priority sizes="(min-width: 768px) 440px, 100vw" className="w-full" />
				</div>
				<div className="space-y-5 text-lg leading-relaxed md:col-span-7">
					<p className="text-2xl font-bold leading-snug text-white">Soy Francisco Paredes, desarrollador de Palpalá, y estoy detrás de jujedev.</p>
					<p>Mi primera formación fue como Técnico Superior en Minas. En 2023 me dediqué de lleno a la programación y desde entonces trabajé con empresas de Argentina y Colombia en sistemas de gestión, plataformas de venta y paneles administrativos.</p>
					<p>Con jujedev llevo esa experiencia a pymes que necesitan ordenar su trabajo y no encuentran un programa que les calce.</p>
					<p>También soy miembro y colaborador de <a href="https://jujuy.dev.ar/" target="_blank" rel="noopener noreferrer" className="link">JujuyDev</a>, la comunidad de desarrolladores de la provincia.</p>
					<p><Link href="/francisco" className="link">Ver mi experiencia completa</Link></p>
				</div>
			</section>
			<section className="border-y border-line bg-panel">
				<ul className="wrap section grid gap-10 md:grid-cols-3">
					{VALUES.map((v, i) => (
						<Reveal as="li" key={v.title} delay={i * 0.12}>
							<h2 className="text-xl font-bold">{v.title}</h2>
							<p className="mt-3 leading-relaxed">{v.text}</p>
						</Reveal>
					))}
				</ul>
			</section>
			<section className="wrap section">
				<h2 className="mb-10 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">Cómo trabajamos</h2>
				<Steps />
			</section>
			<ClosingCta />
		</>
	);
}
