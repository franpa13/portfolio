"use client";
import { usePathname } from "next/navigation";
import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import { whatsappLink } from "../lib/contact";

const MESSAGES: Record<string, string> = {
	"/servicios/sistemas-de-gestion": "Hola jujedev, quiero consultar por un sistema de gestión para mi empresa.",
	"/servicios/tiendas-online": "Hola jujedev, quiero consultar por una tienda online para mi empresa.",
	"/servicios/sitios-web": "Hola jujedev, quiero consultar por un sitio web para mi empresa.",
	"/servicios/automatizacion": "Hola jujedev, quiero consultar por automatizar tareas en mi empresa.",
	"/planes": "Hola jujedev, quiero pedir una cotización.",
};

export const WhatsAppButton = () => (
	<a
		href={whatsappLink(MESSAGES[usePathname()])}
		target="_blank"
		rel="noopener noreferrer"
		aria-label="Escribinos por WhatsApp"
		className="wa-pulse fixed bottom-5 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-[#06210f] shadow-lg shadow-black/40 transition-transform hover:scale-105 sm:right-6"
	>
		<SiWhatsapp size={26} aria-hidden="true" />
	</a>
);
