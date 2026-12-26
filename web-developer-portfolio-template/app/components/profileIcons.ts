import type { ComponentType } from "react";
import {
	Bird, BookOpen, Braces, Building2, Code2, Coins, Database, GraduationCap, Laptop, Monitor, RefreshCw, Server, Store, Users, Wrench,
	type LucideIcon,
} from "lucide-react";
import {
	SiBootstrap, SiCss, SiExpress, SiFigma, SiGit, SiHtml5, SiJavascript, SiJira, SiNestjs, SiNextdotjs, SiNodedotjs,
	SiPostgresql, SiReact, SiRedux, SiTailwindcss, SiTypescript,
} from "@icons-pack/react-simple-icons";

export const COMPANY_ICONS: Record<string, LucideIcon> = {
	Freelance: Laptop,
	CILSA: Users,
	"Corralón El Mercado": Store,
	SwaplyAr: Coins,
	"Novadeha Group": Building2,
	Destored: Bird,
};

export const EDUCATION_ICONS: Record<string, LucideIcon> = {
	"Universidad Nacional de Jujuy": GraduationCap,
	"Digital House": Code2,
	"Alura · Oracle Next Education": Braces,
	"Argentina Programa": BookOpen,
};

export const AREA_ICONS: Record<string, LucideIcon> = { Frontend: Monitor, Backend: Server, Herramientas: Wrench };

// Next.js y Express son negros en su marca: acá van en blanco para que se vean sobre el fondo oscuro.
export const TECH_ICONS: Record<string, { Icon: ComponentType<{ size?: number; color?: string }>; color: string }> = {
	React: { Icon: SiReact, color: "#61DAFB" },
	"Next.js": { Icon: SiNextdotjs, color: "#FFFFFF" },
	TypeScript: { Icon: SiTypescript, color: "#4A9BE8" },
	JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
	"Tailwind CSS": { Icon: SiTailwindcss, color: "#38BDF8" },
	Bootstrap: { Icon: SiBootstrap, color: "#A97BF0" },
	Redux: { Icon: SiRedux, color: "#A583DB" },
	HTML: { Icon: SiHtml5, color: "#F0693F" },
	CSS: { Icon: SiCss, color: "#A97BE0" },
	"Node.js": { Icon: SiNodedotjs, color: "#6CC24A" },
	Express: { Icon: SiExpress, color: "#FFFFFF" },
	NestJS: { Icon: SiNestjs, color: "#F0446A" },
	PostgreSQL: { Icon: SiPostgresql, color: "#7BA7E0" },
	MySQL: { Icon: Database, color: "#5FA3C7" },
	Git: { Icon: SiGit, color: "#F2694F" },
	Jira: { Icon: SiJira, color: "#4C9AFF" },
	Figma: { Icon: SiFigma, color: "#F2694F" },
	Scrum: { Icon: RefreshCw, color: "#60A5FA" },
};
