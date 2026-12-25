import { CONTACT_EMAIL } from "../lib/contact";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./motion";
import { WhatsAppLink } from "./WhatsAppLink";

export const ContactBlock = ({ as: Tag = "h2" }: { as?: "h1" | "h2" }) => (
	<section id="contact" className="relative overflow-hidden border-t border-line">
		<div aria-hidden="true" className="glow glow-drift -bottom-40 -left-40 h-96 w-[44rem] opacity-70" />
		<div className="wrap section relative grid gap-12 lg:grid-cols-12">
			<Reveal from="left" className="lg:col-span-5">
				<Tag className="text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl">Contanos qué querés ordenar en tu empresa</Tag>
				<p className="mt-5 text-lg leading-relaxed">La primera reunión es sin costo. Escribinos por WhatsApp y la coordinamos.</p>
				<WhatsAppLink message="Hola jujedev, quiero agendar una reunión." className="mt-8">Agendar por WhatsApp</WhatsAppLink>
				<p className="mt-8 text-gray-400">
					También podés escribir a <a href={`mailto:${CONTACT_EMAIL}`} className="link">{CONTACT_EMAIL}</a>
				</p>
			</Reveal>
			<Reveal from="right" delay={0.1} className="frame lg:col-span-7"><div className="rounded-xl bg-raised/60 p-5 sm:p-8"><ContactForm /></div></Reveal>
		</div>
	</section>
);
