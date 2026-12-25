import Image from "next/image";
import Link from "next/link";
import { CaseFeature } from "./components/CaseFeature";
import { ContactBlock } from "./components/ContactBlock";
import { FaqList } from "./components/FaqList";
import { Heading } from "./components/Heading";
import { HeroWave } from "./components/HeroWave";
import { LogoStrip } from "./components/LogoStrip";
import { Reveal, TiltScreen } from "./components/motion";
import { RotatingBadge } from "./components/RotatingBadge";
import { ServiceList } from "./components/ServiceList";
import { Stats } from "./components/Stats";
import { Steps } from "./components/Steps";
import { featuredCases } from "./content/cases";
import { faqs, problems } from "./content/general";

export default function Home() {
	return (
		<>
			<section className="relative overflow-hidden bg-[radial-gradient(50%_60%_at_90%_10%,rgba(168,85,247,0.14),transparent),radial-gradient(60%_60%_at_20%_0%,rgba(37,99,235,0.18),transparent)]">
				<HeroWave />
				<div className="wrap relative pt-16 sm:pt-24">
					<h1 className="rise max-w-5xl text-[2.6rem] font-extrabold leading-[1] tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem]">
						Sistemas y webs a&nbsp;medida{" "}
						<span className="text-gray-400">
							para pymes<span aria-hidden="true" className="cursor-blink text-brand-light">_</span>
						</span>
					</h1>
					<div className="rise mt-8 grid items-end gap-8 [--delay:0.15s] lg:grid-cols-2">
						<p className="max-w-xl text-lg leading-relaxed sm:text-xl">
							Ordená ventas, stock y pedidos en un solo lugar. Diseñamos, desarrollamos y mantenemos el software que tu empresa necesita.
						</p>
						<div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
							<Link href="/contacto" className="btn-primary">Agendar reunión</Link>
							<Link href="/casos" className="btn-secondary">Ver casos</Link>
						</div>
					</div>
					<div className="rise mt-14 [--delay:0.3s]">
						<TiltScreen className="h-48 overflow-hidden rounded-t-2xl border border-b-0 border-brand-light/40 bg-raised shadow-[0_-10px_90px_rgba(59,130,246,0.35)] sm:h-[26rem] lg:h-[32rem]">
						<Image
							src="/arte-creativo/arte1.png"
							alt="Panel de gestión de Arte Creativo B&B: pedidos por etapa, ventas del año y pendientes"
							width={1440}
							height={900}
							priority
							sizes="(min-width: 1152px) 1104px, 100vw"
							className="w-full"
						/>
						</TiltScreen>
					</div>
				</div>
			</section>

			<LogoStrip />

			<section className="wrap section">
				<Heading>¿Te suena?</Heading>
				<ul className="mt-12 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
					{problems.map((p, i) => (
						<Reveal as="li" key={p.title} delay={i * 0.15} className="md:px-8 md:first:pl-0 md:last:pr-0">
							<p className="text-2xl font-bold leading-snug tracking-tight text-white">{p.title}</p>
							<p className="mt-3 text-gray-400">{p.text}</p>
						</Reveal>
					))}
				</ul>
			</section>

			<Stats />

			<section className="wrap section relative">
				<div aria-hidden="true" className="glow glow-drift left-1/4 top-10 h-72 w-[40rem] max-w-full opacity-50" />
				<Heading muted="por tu empresa.">Qué hacemos</Heading>
				<div className="relative mt-12"><ServiceList /></div>
			</section>

			<section className="border-y border-line bg-panel">
				<div className="wrap section">
					<Heading muted="no maquetas.">Trabajo real,</Heading>
					<div className="mt-14 space-y-8 lg:space-y-16">
						{featuredCases.map((c, i) => <CaseFeature key={c.slug} item={c} index={i} />)}
					</div>
					<Link href="/casos" className="btn-secondary mt-16">Ver todos los casos</Link>
				</div>
			</section>

			<section className="wrap section">
				<Heading muted="sin sorpresas.">Cómo trabajamos,</Heading>
				<div className="mt-12"><Steps /></div>
			</section>

			<section className="border-y border-line bg-panel">
				<div className="wrap grid items-center gap-10 py-16 md:grid-cols-[18rem_1fr] md:gap-16 md:py-0">
					<Reveal from="scale" className="relative mx-auto w-60 self-end md:w-full md:pt-10">
						<div aria-hidden="true" className="glow inset-x-0 bottom-0 h-56" />
						<Image src="/me_black.png" alt="Francisco Paredes" width={1283} height={1226} sizes="288px" className="relative w-full" />
						<RotatingBadge className="absolute -right-10 top-2" />
					</Reveal>
					<Reveal from="right" className="md:py-20">
						<h2 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">Quién está detrás</h2>
						<p className="mt-5 max-w-2xl text-xl leading-relaxed">
							Soy Francisco Paredes, desarrollador de Palpalá, Jujuy. Vas a hablar siempre con quien hace tu proyecto.
						</p>
						<Link href="/nosotros" className="link mt-6 inline-block">Conocer más</Link>
					</Reveal>
				</div>
			</section>

			<section className="wrap section grid gap-10 lg:grid-cols-12">
				<div className="lg:col-span-4"><Heading>Preguntas frecuentes</Heading></div>
				<Reveal className="lg:col-span-8"><FaqList items={faqs} /></Reveal>
			</section>

			<ContactBlock />
		</>
	);
}
