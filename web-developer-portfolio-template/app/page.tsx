import Image from "next/image";
import Link from "next/link";
import { ContactBlock } from "./components/ContactBlock";
import { FaqList } from "./components/FaqList";
import { Heading } from "./components/Heading";
import { Hero } from "./components/Hero";
import { LogoStrip } from "./components/LogoStrip";
import { Reveal } from "./components/motion";
import { ProjectCard } from "./components/ProjectCard";
import { Problems } from "./components/Problems";
import { RotatingBadge } from "./components/RotatingBadge";
import { ServiceList } from "./components/ServiceList";
import { Stats } from "./components/Stats";
import { Steps } from "./components/Steps";
import { featuredCases } from "./content/cases";
import { faqs } from "./content/general";

export default function Home() {
	return (
		<>
			<Hero />

			<LogoStrip />

			<Problems />

			<Stats />

			<section className="wrap section relative">
				<div aria-hidden="true" className="glow glow-drift left-1/4 top-10 h-72 w-[40rem] max-w-full opacity-50" />
				<Heading muted="por tu empresa.">Qué hacemos</Heading>
				<div className="relative mt-8"><ServiceList /></div>
			</section>

			<section className="border-y border-line bg-panel/60">
				<div className="wrap section">
					<Heading muted="hechos a medida.">Proyectos</Heading>
					<div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
						{featuredCases.map((c) => <ProjectCard key={c.slug} item={c} />)}
					</div>
					<Link href="/casos" className="btn-secondary mt-10">Ver todos los proyectos</Link>
				</div>
			</section>

			<section className="wrap section">
				<Heading muted="sin sorpresas.">Cómo trabajamos,</Heading>
				<div className="mt-8"><Steps /></div>
			</section>

			<section className="border-y border-line bg-panel/60">
				<div className="wrap grid grid-cols-[7rem_1fr] items-center gap-5 pt-7 sm:grid-cols-[12rem_1fr] sm:gap-8 md:grid-cols-[14rem_1fr] md:gap-12 md:py-0">
					<Reveal from="scale" className="relative mx-auto w-28 self-end sm:w-48 md:w-full md:pt-10">
						<div aria-hidden="true" className="glow inset-x-0 bottom-0 h-56" />
						<Image src="/me_black.png" alt="Francisco Paredes" width={1283} height={1226} sizes="288px" className="relative w-full" />
						<RotatingBadge className="absolute -right-4 top-2 hidden sm:flex" />
					</Reveal>
					<Reveal from="right" className="pb-7 md:py-14">
						<h2 className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">Quién está detrás</h2>
						<p className="mt-2 max-w-2xl text-base leading-relaxed sm:mt-5 sm:text-lg sm:leading-relaxed">
							Soy Francisco Paredes, desarrollador full stack. Vas a hablar siempre con quien hace tu proyecto.
						</p>
						<Link href="/nosotros" className="link mt-3 inline-block sm:mt-6">Conocer más</Link>
					</Reveal>
				</div>
			</section>

			<section className="wrap section grid gap-8 lg:grid-cols-12">
				<div className="lg:col-span-4"><Heading>Preguntas frecuentes</Heading></div>
				<Reveal className="lg:col-span-8"><FaqList items={faqs} /></Reveal>
			</section>

			<ContactBlock />
		</>
	);
}
