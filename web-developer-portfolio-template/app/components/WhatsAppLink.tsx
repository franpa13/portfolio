import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import { whatsappLink } from "../lib/contact";

interface Props {
	message?: string;
	children: React.ReactNode;
	variant?: "primary" | "secondary";
	className?: string;
}

export const WhatsAppLink = ({ message, children, variant = "primary", className = "" }: Props) => (
	<a
		href={whatsappLink(message)}
		target="_blank"
		rel="noopener noreferrer"
		className={`${variant === "primary" ? "btn-primary" : "btn-secondary"} ${className}`}
	>
		<SiWhatsapp size={18} aria-hidden="true" />
		{children}
	</a>
);
