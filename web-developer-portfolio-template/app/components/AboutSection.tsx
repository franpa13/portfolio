"use client";
import React from "react";
import { motion } from "framer-motion";
import { MapPin, GraduationCap, Languages, Code2, Gauge, Handshake, Sprout } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { CommunitySection } from "./CommunitySection";

const PILLARS = [
	{
		icon: Code2,
		title: "Código limpio",
		description: "Buenas prácticas y arquitectura pensada para que el producto sea fácil de mantener y escalar.",
	},
	{
		icon: Gauge,
		title: "Performance",
		description: "Interfaces fluidas: optimizo tiempos de carga, renderizado y llamadas al servidor.",
	},
	{
		icon: Handshake,
		title: "Colaboración",
		description: "Comunicación clara y trabajo organizado para integrarme rápido en equipos multidisciplinarios.",
	},
	{
		icon: Sprout,
		title: "Aprendizaje continuo",
		description: "Cada proyecto es una oportunidad para profundizar en arquitectura y herramientas modernas.",
	},
];

const EDUCATION = [
	{ place: "Universidad Nacional de Jujuy", title: "Analista Programador Universitario", period: "2024 — en curso" },
	{ place: "Digital House", title: "Desarrollador Web Full Stack", period: "2023" },
	{ place: "Alura · Oracle Next Education", title: "Front-end", period: "2023" },
	{ place: "Argentina Programa", title: "Desarrollador web inicial", period: "2023" },
];

export const AboutSection = () => {
	return (
		<section id="about" className="py-10 sm:py-20 px-4 sm:px-6 scroll-mt-20">
			<div className="max-w-6xl mx-auto">
				<SectionHeader
					icon="/gifs/trabajo-en-equipo.gif"
					title=""
					highlightedText="Sobre mí"
					gradientFrom="from-blue-400"
					gradientTo="to-purple-500"
					description="Full Stack Developer con foco en Frontend, de Palpalá, Jujuy."
				/>

				<div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_22rem] gap-8 lg:gap-12">
					{/* Historia */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						viewport={{ once: true }}
						id="about-me"
						className="scroll-mt-24 space-y-5 text-sm sm:text-base text-gray-300 leading-relaxed"
					>
						<p className="text-lg sm:text-xl text-white font-medium leading-snug">
							Transformo diseños e ideas en experiencias web sólidas, rápidas y visualmente atractivas.
						</p>
						<p>
							Soy desarrollador Full Stack especializado en <span className="text-white">React, Next.js, Node.js y TypeScript</span>.
							Me apasiona analizar problemas, optimizar el rendimiento y construir interfaces modernas,
							fluidas y pensadas para escalar.
						</p>
						<p>
							Mi primera formación fue como Técnico Superior en Minas, pero en 2023 decidí dedicarme de lleno a la
							programación. Desde entonces trabajé con empresas de Argentina y Colombia en plataformas de gestión,
							marketplaces y paneles administrativos, y desarrollo proyectos a medida como freelancer.
						</p>
						<p>
							Hoy mi objetivo es seguir creciendo en proyectos cada vez más desafiantes, aportar valor en productos
							digitales de alta exigencia y profundizar en arquitectura, performance y el ecosistema web moderno.
						</p>

						{/* Pilares */}
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
							{PILLARS.map(({ icon: Icon, title, description }) => (
								<div
									key={title}
									className="p-5 rounded-2xl bg-[#161B22] border border-[#2D333B] hover:border-[#364154] transition-colors"
								>
									<div className="flex items-center gap-3">
										<div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#0f141b] border border-[#2D333B] text-blue-400">
											<Icon size={18} />
										</div>
										<h3 className="font-semibold text-white">{title}</h3>
									</div>
									<p className="mt-3 text-sm text-gray-400">{description}</p>
								</div>
							))}
						</div>
					</motion.div>

					{/* Datos rápidos */}
					<motion.aside
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.1 }}
						viewport={{ once: true }}
						id="education"
						className="scroll-mt-24 h-fit p-6 rounded-2xl bg-[#0f141b] border border-[#2D333B] space-y-6"
					>
						<div className="flex items-start gap-3">
							<MapPin size={18} className="mt-0.5 shrink-0 text-blue-400" />
							<div>
								<h3 className="text-xs uppercase tracking-[0.15em] text-gray-500">Ubicación</h3>
								<p className="mt-1 text-sm text-white">Palpalá, Jujuy, Argentina</p>
							</div>
						</div>

						<div className="flex items-start gap-3">
							<Languages size={18} className="mt-0.5 shrink-0 text-blue-400" />
							<div>
								<h3 className="text-xs uppercase tracking-[0.15em] text-gray-500">Idiomas</h3>
								<p className="mt-1 text-sm text-white">Español nativo · Inglés técnico</p>
							</div>
						</div>

						<div className="flex items-start gap-3">
							<GraduationCap size={18} className="mt-0.5 shrink-0 text-blue-400" />
							<div className="w-full">
								<h3 className="text-xs uppercase tracking-[0.15em] text-gray-500">Formación</h3>
								<ul className="mt-3 space-y-4 border-l border-[#2D333B] pl-4">
									{EDUCATION.map((item) => (
										<li key={item.place} className="relative">
											<span className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-blue-400" />
											<p className="text-sm text-white">{item.title}</p>
											<p className="text-xs text-gray-400">{item.place} · {item.period}</p>
										</li>
									))}
								</ul>
							</div>
						</div>
					</motion.aside>
				</div>

				{/* Sub-sección: Comunidades */}
				<div className="mt-16">
					<CommunitySection />
				</div>
			</div>
		</section>
	);
};
