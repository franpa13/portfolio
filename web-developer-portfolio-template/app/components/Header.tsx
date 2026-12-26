"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

export const NAV = [
	{ href: "/servicios", label: "Servicios" },
	{ href: "/casos", label: "Proyectos" },
	{ href: "/planes", label: "Planes" },
	{ href: "/nosotros", label: "Nosotros" },
	{ href: "/blog", label: "Blog" },
];

export const Header = () => {
	const pathname = usePathname();
	const [open, setOpen] = useState(false);

	useEffect(() => setOpen(false), [pathname]);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	const links = (className: string) =>
		NAV.map(({ href, label }) => {
			const active = pathname === href || pathname.startsWith(`${href}/`);
			return (
				<li key={href}>
					<Link
						href={href}
						aria-current={active ? "page" : undefined}
						onClick={() => setOpen(false)}
						className={`${className} transition-colors hover:text-white ${active ? "text-white" : "text-gray-400"}`}
					>
						{label}
					</Link>
				</li>
			);
		});

	return (
		<header className="sticky top-0 z-50 border-b border-line/70 bg-ink/90 backdrop-blur">
			<div className="wrap flex h-14 sm:h-16 items-center justify-between gap-3">
				<Link href="/" aria-label="jujedev, ir al inicio" className="flex items-center">
					<Logo size={30} />
				</Link>

				<nav aria-label="Principal" className="hidden lg:block">
					<ul className="flex items-center gap-8">{links("nav-link py-2 text-[15px] font-medium")}</ul>
				</nav>

				<div className="flex items-center gap-1">
					<Link href="/contacto" className="btn-primary !min-h-[40px] whitespace-nowrap !px-3.5 !py-2 !text-sm sm:!px-4">
						Agendar reunión
					</Link>
					<button
						type="button"
						onClick={() => setOpen((v) => !v)}
						aria-expanded={open}
						aria-controls="menu-movil"
						aria-label={open ? "Cerrar menú" : "Abrir menú"}
						className="flex h-[44px] w-[44px] items-center justify-center text-white lg:hidden"
					>
						{open ? <X size={24} /> : <Menu size={24} />}
					</button>
				</div>
			</div>

			<nav id="menu-movil" aria-label="Menú" hidden={!open} className="border-t border-line bg-ink lg:hidden">
				<ul className="wrap py-3">{links("block py-2.5 text-base font-medium")}</ul>
			</nav>
		</header>
	);
};
