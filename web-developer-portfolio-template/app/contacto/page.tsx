import { ContactBlock } from "../components/ContactBlock";
import { pageMeta } from "../lib/site";

export const metadata = pageMeta({
	title: "Contacto",
	description: "Contanos qué necesita tu empresa y coordinamos una primera reunión sin costo, por WhatsApp o formulario.",
	path: "/contacto",
});

export default function ContactPage() {
	return <ContactBlock as="h1" />;
}
