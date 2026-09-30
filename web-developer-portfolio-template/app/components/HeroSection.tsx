"use client"
import React from "react";
import SocialLinks, { SocialLinksType } from "./SocialLinks";
import { CalendarCheck } from "lucide-react";
import { motion } from 'framer-motion';
import Image from "next/image";
import { FileText, Mail, Linkedin } from 'lucide-react';
import { SiGithub, SiTiktok, SiInstagram } from '@icons-pack/react-simple-icons';
import { FaReact, FaNode, FaGitAlt } from "react-icons/fa";
import { BiLogoTypescript, BiLogoJavascript, BiLogoPostgresql } from "react-icons/bi";
import { RiNextjsLine } from "react-icons/ri";
import { SiTailwindcss, SiExpress, SiMysql, SiRedux, SiNestjs } from "react-icons/si";

const TECH = [
	{ icon: FaReact, name: "React", color: "#61DAFB" },
	{ icon: RiNextjsLine, name: "Next.js", color: "#FFFFFF" },
	{ icon: BiLogoTypescript, name: "TypeScript", color: "#3178C6" },
	{ icon: BiLogoJavascript, name: "JavaScript", color: "#F7DF1E" },
	{ icon: SiTailwindcss, name: "Tailwind CSS", color: "#38BDF8" },
	{ icon: SiRedux, name: "Redux", color: "#764ABC" },
	{ icon: FaNode, name: "Node.js", color: "#339933" },
	{ icon: SiExpress, name: "Express", color: "#FFFFFF" },
	{ icon: SiNestjs, name: "NestJS", color: "#E0234E" },
	{ icon: BiLogoPostgresql, name: "PostgreSQL", color: "#4169E1" },
	{ icon: SiMysql, name: "MySQL", color: "#4479A1" },
	{ icon: FaGitAlt, name: "Git", color: "#F05032" },
];

export const HeroSection = () => {
	const socials: SocialLinksType[] = [
		{ name: 'GitHub', icon: SiGithub, href: 'https://github.com/franpa13' },
		{ name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/francisco-paredes-354a2b26b/' },
		{ name: 'CV', icon: FileText, href: 'https://drive.google.com/file/d/1xy7i1yEzV8OM66dRfZ39N_1mlm05Kegk/view?usp=sharing' },
		{ name: 'Email', icon: Mail, href: 'mailto:franpa619@gmail.com' },
		{ name: 'TikTok @jujedev', icon: SiTiktok, href: 'https://www.tiktok.com/@jujedev' },
		{ name: 'Instagram @jujedev', icon: SiInstagram, href: 'https://www.instagram.com/jujedev/' },
	];
	return (
		<div id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6">

			{/* Fondo animado con grilla */}
			<div className="absolute inset-0 grid-background opacity-20">
				<div className="grid-overlay animate-pulse-slow"></div>
			</div>

			{/* Halo de luz superior */}
			<div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[40rem] h-[20rem] rounded-full bg-gradient-to-br from-sky-500/[0.07] via-indigo-500/[0.05] to-transparent blur-3xl" />

			{/* Contenido principal */}
			<div className="relative w-full max-w-6xl grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] items-center justify-items-center gap-y-10 md:gap-x-12 lg:gap-x-16 z-10 mx-auto py-24">

				{/* Foto */}
				<motion.div
					initial={{ opacity: 0, scale: 0.9 }}
					whileInView={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.6, ease: "easeOut" }}
					viewport={{ once: true }}
					// md:mb-16 compensa el alto de la fila de redes para centrarla con el contenido principal
					className="relative shrink-0 md:order-last md:mb-16 w-40 h-40 sm:w-48 sm:h-48 lg:w-64 lg:h-64"
				>
					<div className="absolute -inset-4 sm:-inset-5 lg:-inset-8 bg-gradient-to-br from-gray-400/15 via-gray-500/10 to-gray-400/15 rounded-full blur-3xl opacity-70 animate-pulse-slow" />
					<div className="relative w-full h-full rounded-[2rem] p-[1.5px] bg-gradient-to-br from-gray-400/50 via-gray-600/40 to-gray-500/50 shadow-[0_0_24px_rgba(0,0,0,0.4)]">
						<div className="relative w-full h-full rounded-[calc(2rem-1.5px)] bg-gradient-to-br from-[#0d1117] via-[#161b22] to-[#0d1117] overflow-hidden">
							<Image
								src="/me_black.png"
								alt="Francisco Javier Paredes"
								fill
								priority
								sizes="(min-width: 1024px) 16rem, (min-width: 640px) 12rem, 10rem"
								className="object-contain object-bottom"
							/>
						</div>
					</div>
				</motion.div>

				{/* Texto */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					viewport={{ once: true }}
					className="w-full min-w-0 flex flex-col items-center md:items-start text-center md:text-left"
				>
					<span className="text-xs  font-medium uppercase tracking-[0.2em] text-blue-400">
						Desarrollador Web Fullstack
					</span>

					<h1 className="mt-4 text-4xl  font-extrabold tracking-tight leading-[1.05] text-white">
						Francisco Javier Paredes
					</h1>

					<p className="mt-6 text-base  text-gray-300 max-w-xl">
						Desarrollo aplicaciones web que hacen crecer tu negocio. Convierto tu idea en un producto digital profesional, con diseño moderno y código de calidad.
					</p>

					<p className="mt-3 text-xs sm:text-sm text-gray-500">
						+10 proyectos entregados · Soporte post-lanzamiento · Disponible para nuevos proyectos
					</p>

					{/* Carrusel de tecnologías */}
					<div className="mt-8 w-full overflow-hidden mask-fade-x md:mask-fade-r">
						<div className="flex w-max gap-3 animate-marquee">
							{[...TECH, ...TECH].map((tech, index) => (
								<span
									key={index}
									aria-hidden={index >= TECH.length}
									className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#161B22] border border-[#2D333B] text-sm font-medium text-gray-200 whitespace-nowrap"
								>
									<tech.icon size={16} style={{ color: tech.color }} />
									{tech.name}
								</span>
							))}
						</div>
					</div>

					{/* CTA Buttons */}
					<div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
						<a href="#work" className="group relative inline-flex items-center justify-center">
							<div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur opacity-75 group-hover:opacity-100 transition"></div>
							<span className="relative w-full px-8 py-3 bg-[#161B22] rounded-full inline-flex items-center justify-center font-semibold text-white">
								Ver mis proyectos
								<svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
								</svg>
							</span>
						</a>
						<a
							href="#contact"
							className="px-8 py-3 inline-flex items-center justify-center gap-3 rounded-full border border-gray-500/60 font-semibold text-white hover:bg-[#21262D] hover:border-gray-400 transition-colors"
						>
							Agendar reunión gratuita
							<CalendarCheck size={16} />
						</a>
					</div>

					{/* Redes sociales */}
					<SocialLinks socials={socials} className="mt-5 md:-ml-3" />
				</motion.div>
			</div>

			{/* Indicador scroll */}
			<div className="hidden md:flex absolute bottom-3 lg:bottom-8 inset-x-0 flex-col items-center animate-bounce">
				<span className="text-gray-400 text-sm mb-2 text-center">
					Desplázate para explorar
				</span>
				<svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
				</svg>
			</div>
		</div>
	);
};
