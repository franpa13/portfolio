import { Briefcase, CalendarDays, Check, Cpu, FileText, FolderHeart, GraduationCap, Linkedin, MapPin, type LucideIcon } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { PageHeader } from "../components/Heading";
import { IconTile } from "../components/IconTile";
import { AREA_ICONS, COMPANY_ICONS, EDUCATION_ICONS, TECH_ICONS } from "../components/profileIcons";
import { education, experience, skills } from "../content/profile";
import { CONTACT_EMAIL } from "../lib/contact";
import { pageMeta, SOCIALS } from "../lib/site";

export const metadata = pageMeta({
	title: "Francisco Paredes, desarrollador full stack",
	description: "Experiencia, formación y tecnologías de Francisco Javier Paredes, desarrollador full stack de Palpalá, Jujuy.",
	path: "/francisco",
});

const SectionTitle = ({ Icon, children }: { Icon: LucideIcon; children: React.ReactNode }) => (
	<h2 className="flex items-start gap-3 text-xl font-bold sm:text-2xl lg:col-span-3">
		<Icon size={24} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-light sm:mt-1" />
		<span>{children}</span>
	</h2>
);

export default function ProfilePage() {
	return (
		<>
			<PageHeader text="Desarrollador full stack con foco en frontend, de Palpalá, Jujuy. Español nativo e inglés técnico.">
				Francisco Javier Paredes
			</PageHeader>
			<div className="wrap space-y-20 pb-20">
				<div className="flex flex-col gap-3 sm:flex-row">
					<a href={SOCIALS.cv} target="_blank" rel="noopener noreferrer" className="btn-primary"><FileText size={18} aria-hidden="true" /> Ver currículum</a>
					<a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary"><Linkedin size={18} aria-hidden="true" /> LinkedIn</a>
					<a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="btn-secondary"><SiGithub size={18} aria-hidden="true" /> GitHub</a>
				</div>

				<section className="grid gap-8 lg:grid-cols-12">
					<SectionTitle Icon={Briefcase}>Experiencia</SectionTitle>
					<ol className="space-y-12 lg:col-span-9">
						{experience.map((e) => {
							const Icon = COMPANY_ICONS[e.company] ?? Briefcase;
							return (
								<li key={e.company} className="group flex gap-4 sm:gap-6">
									<IconTile className="h-10 w-10 sm:h-12 sm:w-12"><Icon size={22} strokeWidth={1.75} /></IconTile>
									<div className="min-w-0">
										<h3 className="text-lg font-bold leading-snug">{e.role}, {e.company}</h3>
										<p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-400">
											<span className="inline-flex items-center gap-2 text-brand-light"><CalendarDays size={16} aria-hidden="true" />{e.date}</span>
											<span className="inline-flex items-center gap-2"><MapPin size={16} aria-hidden="true" />{e.place}</span>
										</p>
										<p className="mt-3 leading-relaxed">{e.text}</p>
										<ul className="mt-3 space-y-1.5">
											{e.points.map((p) => (
												<li key={p} className="flex gap-2.5"><Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-light" />{p}</li>
											))}
										</ul>
										<p className="mt-3 text-sm text-gray-400">{e.stack}</p>
									</div>
								</li>
							);
						})}
					</ol>
				</section>

				<section className="grid gap-8 lg:grid-cols-12">
					<SectionTitle Icon={GraduationCap}>Formación</SectionTitle>
					<ul className="grid gap-6 sm:grid-cols-2 lg:col-span-9">
						{education.map((e) => {
							const Icon = EDUCATION_ICONS[e.place] ?? GraduationCap;
							return (
								<li key={e.place} className="group flex gap-4">
									<IconTile look="soft" className="h-10 w-10 sm:h-12 sm:w-12"><Icon size={22} strokeWidth={1.75} /></IconTile>
									<div>
										<h3 className="font-bold">{e.title}</h3>
										<p className="mt-1 text-gray-400">{e.place}, {e.period}</p>
									</div>
								</li>
							);
						})}
					</ul>
				</section>

				<section className="grid gap-8 lg:grid-cols-12">
					<SectionTitle Icon={Cpu}>Tecnologías</SectionTitle>
					<dl className="space-y-7 lg:col-span-9">
						{skills.map((s) => {
							const AreaIcon = AREA_ICONS[s.area] ?? Cpu;
							return (
								<div key={s.area}>
									<dt className="flex items-center gap-2 font-bold text-white"><AreaIcon size={18} aria-hidden="true" className="text-brand-light" />{s.area}</dt>
									<dd className="mt-3 flex flex-wrap gap-2">
										{s.items.split(", ").map((name) => {
											const tech = TECH_ICONS[name];
											return (
												<span key={name} className="inline-flex items-center gap-2 rounded-lg border border-line bg-panel px-3 py-1.5 text-sm text-gray-200">
													{tech && <span aria-hidden="true"><tech.Icon size={16} color={tech.color} /></span>}
													{name}
												</span>
											);
										})}
									</dd>
								</div>
							);
						})}
					</dl>
				</section>

				<section className="grid gap-8 lg:grid-cols-12">
					<SectionTitle Icon={FolderHeart}>Contenido y proyectos personales</SectionTitle>
					<div className="space-y-4 leading-relaxed lg:col-span-9">
						<p>Comparto contenido sobre programación como @jujedev en <a className="link" href={SOCIALS.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a> e <a className="link" href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>.</p>
						<p>Entre mis proyectos de práctica está la web de <a className="link" href="https://landing-page-smoky-rho.vercel.app/" target="_blank" rel="noopener noreferrer">Cafetería Rimberio</a>.</p>
						<p>Para propuestas laborales: <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
					</div>
				</section>
			</div>
		</>
	);
}
