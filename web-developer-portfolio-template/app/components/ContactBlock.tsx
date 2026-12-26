import { CalendarCheck, FileText, MessagesSquare } from "lucide-react";
import { CONTACT_EMAIL } from "../lib/contact";
import { ContactForm } from "./ContactForm";
import { IconTile } from "./IconTile";
import { Reveal } from "./motion";
import { WhatsAppLink } from "./WhatsAppLink";

const PROMISES = [
	{ Icon: CalendarCheck, text: "Primera reunión sin costo" },
	{ Icon: FileText, text: "Propuesta con alcance, plazos y precio" },
	{ Icon: MessagesSquare, text: "Trato directo con quien hace tu proyecto" },
];

export const ContactBlock = ({ as: Tag = "h2" }: { as?: "h1" | "h2" }) => (
	<section id="contact" className="relative overflow-hidden border-t border-line">
		<div aria-hidden="true" className="glow glow-drift -bottom-40 -left-40 h-96 w-[44rem] opacity-70" />
		<div className="wrap section relative grid gap-7 lg:gap-8 lg:grid-cols-12">
			<Reveal from="left" className="lg:col-span-5">
				<Tag className="text-[1.6rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-4xl">Contanos qué querés ordenar en tu empresa</Tag>
				<p className="mt-5 text-base leading-relaxed">Escribinos por WhatsApp o completá el formulario y coordinamos la primera reunión.</p>
				<ul className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-4">
					{PROMISES.map(({ Icon, text }) => (
						<li key={text} className="group flex items-center gap-4 font-medium text-white">
							<IconTile look="soft" className="h-9 w-9 sm:h-11 sm:w-11"><Icon size={22} strokeWidth={1.75} /></IconTile>
							{text}
						</li>
					))}
				</ul>
				<WhatsAppLink message="Hola jujedev, quiero agendar una reunión." className="mt-6">Agendar por WhatsApp</WhatsAppLink>
				<p className="mt-6 text-gray-400">
					También podés escribir a <a href={`mailto:${CONTACT_EMAIL}`} className="link">{CONTACT_EMAIL}</a>
				</p>
			</Reveal>
			<Reveal from="right" delay={0.1} className="frame lg:col-span-7"><div className="rounded-xl bg-raised/60 p-4 sm:p-6"><ContactForm /></div></Reveal>
		</div>
	</section>
);
