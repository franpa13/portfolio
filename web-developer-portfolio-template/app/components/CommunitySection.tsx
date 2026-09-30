"use client";
import React from "react";
import { motion } from "framer-motion";
import { Users } from "lucide-react";
import { SiTiktok, SiInstagram } from "@icons-pack/react-simple-icons";

const CREATOR_LINKS = [
	{ name: "TikTok", icon: SiTiktok, href: "https://www.tiktok.com/@jujedev" },
	{ name: "Instagram", icon: SiInstagram, href: "https://www.instagram.com/jujedev/" },
];

interface Community {
	name: string;
	role: string;
	description: string;
	href?: string;
}

// Números de la comunidad: se muestran solo si hay alguno cargado.
const STATS: { value: string; label: string }[] = [];

const COMMUNITIES: Community[] = [
	{
		name: "JujuyDev",
		role: "Miembro y colaborador",
		description: "Comunidad de desarrolladores de Jujuy. Participo y apoyo la organización de espacios de aprendizaje, networking y colaboración para la escena tech local.",
		href: "https://jujuy.dev.ar/",
	},
];

// Sub-sección de "Sobre mí"
export const CommunitySection = () => {
	return (
		<div id="community" className="scroll-mt-24">
			<span className="lg:text-2xl w-full text-start border-l-4 border-[#62a3f9] px-2 py-1 font-semibold my-8 block">
				Comunidades
			</span>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				viewport={{ once: true }}
				className="flex flex-col gap-4"
			>
				{/* Banner: mi comunidad como creador de contenido */}
				<div className="flex flex-col md:flex-row items-center justify-between gap-6 px-6 py-6 rounded-2xl bg-[#161B22] border border-[#2D333B]">
					<div className="text-center md:text-left">
						<span className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400">
							@jujedev
						</span>
						<h3 className="mt-2 text-base sm:text-lg font-semibold text-white">
							Únete a mi comunidad 🙌
						</h3>
						<p className="mt-1 text-sm text-gray-400">
							Comparto contenido sobre programación, tips y mi día a día como desarrollador en TikTok e Instagram.
						</p>
					</div>
					<div className="flex flex-col sm:flex-row gap-3 shrink-0">
						{CREATOR_LINKS.map(({ name, icon: Icon, href }) => (
							<a
								key={name}
								href={href}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-gray-500/60 text-sm font-semibold text-white hover:bg-[#21262D] hover:border-gray-400 transition-colors"
							>
								<Icon size={16} />
								{name}
							</a>
						))}
					</div>
				</div>

				{/* Estadísticas */}
				{STATS.length > 0 && (
					<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
						{STATS.map((stat) => (
							<div
								key={stat.label}
								className="flex flex-col items-center justify-center py-5 rounded-2xl bg-[#161B22] border border-[#2D333B]"
							>
								<span className="text-2xl font-bold text-white">{stat.value}</span>
								<span className="text-sm text-gray-400">{stat.label}</span>
							</div>
						))}
					</div>
				)}

				{/* Comunidades */}
				{COMMUNITIES.map((community) => (
					<div
						key={community.name}
						className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5 rounded-2xl bg-[#0f141b] border border-dashed border-[#2D333B] hover:border-[#364154] transition-colors"
					>
						<div>
							<h3 className="text-base sm:text-lg font-semibold text-white">
								{community.name} <span className="text-gray-500">—</span>{" "}
								<span className="text-blue-400">{community.role}</span>
							</h3>
							<p className="mt-1 text-sm text-gray-400">{community.description}</p>
						</div>

						<div className="flex items-center gap-4 shrink-0">
							<div className="flex items-center justify-center w-11 h-11 rounded-full bg-[#161B22] border border-[#2D333B] text-gray-300">
								<Users size={20} />
							</div>
							{community.href && (
								<a
									href={community.href}
									target="_blank"
									rel="noopener noreferrer"
									className="px-5 py-2 rounded-full border border-gray-500/60 text-sm font-semibold text-white hover:bg-[#21262D] hover:border-gray-400 transition-colors"
								>
									Ver más
								</a>
							)}
						</div>
					</div>
				))}
			</motion.div>
		</div>
	);
};
