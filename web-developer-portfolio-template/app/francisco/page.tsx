import { FileText, Linkedin } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { PageHeader } from "../components/Heading";
import { education, experience, skills } from "../content/profile";
import { CONTACT_EMAIL } from "../lib/contact";
import { pageMeta, SOCIALS } from "../lib/site";

export const metadata = pageMeta({
	title: "Francisco Paredes, desarrollador full stack",
	description: "Experiencia, formación y tecnologías de Francisco Javier Paredes, desarrollador full stack de Palpalá, Jujuy.",
	path: "/francisco",
});

const heading = "text-2xl font-bold sm:text-3xl lg:col-span-3";

export default function ProfilePage() {
	return (
		<>
			<PageHeader text="Desarrollador full stack con foco en frontend, de Palpalá, Jujuy. Español nativo e inglés técnico.">
				Francisco Javier Paredes
			</PageHeader>
			<div className="wrap space-y-20 pb-28">
				<div className="flex flex-col gap-3 sm:flex-row">
					<a href={SOCIALS.cv} target="_blank" rel="noopener noreferrer" className="btn-primary"><FileText size={18} aria-hidden="true" /> Ver currículum</a>
					<a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary"><Linkedin size={18} aria-hidden="true" /> LinkedIn</a>
					<a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="btn-secondary"><SiGithub size={18} aria-hidden="true" /> GitHub</a>
				</div>

				<section className="grid gap-8 lg:grid-cols-12">
					<h2 className={heading}>Experiencia</h2>
					<ol className="space-y-12 lg:col-span-9">
						{experience.map((e) => (
							<li key={e.company} className="border-l-2 border-line pl-6">
								<p className="font-mono text-sm text-brand-light">{e.date}</p>
								<h3 className="mt-2 text-xl font-bold">{e.role}, {e.company}</h3>
								<p className="text-gray-400">{e.place}</p>
								<p className="mt-3 leading-relaxed">{e.text}</p>
								<ul className="mt-3 list-disc space-y-1 pl-5 marker:text-brand-light">
									{e.points.map((p) => <li key={p}>{p}</li>)}
								</ul>
								<p className="mt-3 text-sm text-gray-400">{e.stack}</p>
							</li>
						))}
					</ol>
				</section>

				<section className="grid gap-8 lg:grid-cols-12">
					<h2 className={heading}>Formación</h2>
					<ul className="grid gap-6 sm:grid-cols-2 lg:col-span-9">
						{education.map((e) => (
							<li key={e.place}>
								<h3 className="font-bold">{e.title}</h3>
								<p className="mt-1 text-gray-400">{e.place}, {e.period}</p>
							</li>
						))}
					</ul>
				</section>

				<section className="grid gap-8 lg:grid-cols-12">
					<h2 className={heading}>Tecnologías</h2>
					<dl className="space-y-5 lg:col-span-9">
						{skills.map((s) => (
							<div key={s.area}>
								<dt className="font-bold text-white">{s.area}</dt>
								<dd className="mt-1">{s.items}</dd>
							</div>
						))}
					</dl>
				</section>

				<section className="grid gap-8 lg:grid-cols-12">
					<h2 className={heading}>Comunidad y proyectos personales</h2>
					<div className="space-y-4 leading-relaxed lg:col-span-9">
						<p>Miembro y colaborador de <a className="link" href="https://jujuy.dev.ar/" target="_blank" rel="noopener noreferrer">JujuyDev</a>: apoyo espacios de aprendizaje y encuentro para la comunidad tecnológica local.</p>
						<p>Comparto contenido sobre programación como @jujedev en <a className="link" href={SOCIALS.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a> e <a className="link" href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>.</p>
						<p>Entre mis proyectos de práctica está la web de <a className="link" href="https://landing-page-smoky-rho.vercel.app/" target="_blank" rel="noopener noreferrer">Cafetería Rimberio</a>.</p>
						<p>Para propuestas laborales: <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
					</div>
				</section>
			</div>
		</>
	);
}
