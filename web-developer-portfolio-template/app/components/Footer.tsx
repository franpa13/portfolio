import Link from "next/link";
import { SiInstagram, SiTiktok } from "@icons-pack/react-simple-icons";
import { Linkedin } from "lucide-react";
import { services } from "../content/services";
import { CONTACT_EMAIL, whatsappLink } from "../lib/contact";
import { SOCIALS } from "../lib/site";
import { Logo } from "./Logo";

const PAGES = [
	["/casos", "Proyectos"],
	["/planes", "Planes"],
	["/nosotros", "Nosotros"],
	["/blog", "Blog"],
	["/contacto", "Contacto"],
];

const NETWORKS = [
	{ href: SOCIALS.instagram, label: "Instagram", Icon: SiInstagram },
	{ href: SOCIALS.tiktok, label: "TikTok", Icon: SiTiktok },
	{ href: SOCIALS.linkedin, label: "LinkedIn", Icon: Linkedin },
];

const item = "inline-block py-1.5 text-[0.95rem] text-gray-400 sm:text-base transition-colors hover:text-white";

export const Footer = () => (
	<footer className="border-t border-line bg-panel">
		<div className="wrap grid grid-cols-2 gap-x-6 gap-y-7 py-9 sm:gap-10 sm:py-14 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
			<div className="col-span-2 sm:col-span-1">
				<Logo size={30} />
				<p className="mt-4 max-w-xs text-gray-400">Sistemas, tiendas online y páginas web a medida. Trabajamos en remoto con empresas de cualquier lugar.</p>
				<ul className="-ml-3 mt-4 flex">
					{NETWORKS.map(({ href, label, Icon }) => (
						<li key={label}>
							<a
								href={href}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={label}
								className="flex h-11 w-11 items-center justify-center text-gray-400 transition-colors hover:text-white"
							>
								<Icon size={20} aria-hidden="true" />
							</a>
						</li>
					))}
				</ul>
			</div>

			<nav aria-label="Servicios">
				<p className="font-semibold text-white">Servicios</p>
				<ul className="mt-2 sm:mt-3">
					{services.map((s) => (
						<li key={s.slug}>
							<Link href={`/servicios/${s.slug}`} className={item}>{s.name}</Link>
						</li>
					))}
				</ul>
			</nav>

			<nav aria-label="Páginas">
				<p className="font-semibold text-white">jujedev</p>
				<ul className="mt-2 sm:mt-3">
					{PAGES.map(([href, label]) => (
						<li key={href}>
							<Link href={href} className={item}>{label}</Link>
						</li>
					))}
				</ul>
			</nav>

			<div className="col-span-2 sm:col-span-1">
				<p className="font-semibold text-white">Contacto</p>
				<ul className="mt-2 sm:mt-3">
					<li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={item}>WhatsApp</a></li>
					<li><a href={`mailto:${CONTACT_EMAIL}`} className={item}>{CONTACT_EMAIL}</a></li>
				</ul>
			</div>
		</div>

		<div className="border-t border-line">
			<div className="wrap flex flex-col gap-2 py-5 pr-24 text-sm text-gray-400 sm:flex-row sm:justify-between">
				<p>© {new Date().getFullYear()} jujedev</p>
				<Link href="/francisco" className="hover:text-white">CV de Francisco Paredes</Link>
			</div>
		</div>
	</footer>
);
