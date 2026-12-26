import Link from "next/link";
import { Reveal } from "./motion";
import { WhatsAppLink } from "./WhatsAppLink";

interface Props {
	title?: string;
	message?: string;
}

export const ClosingCta = ({ title = "Contanos qué querés ordenar en tu empresa", message }: Props) => (
	<section className="relative overflow-hidden border-t border-line">
		<div aria-hidden="true" className="glow glow-drift -bottom-48 right-[10%] h-96 w-[44rem]" />
		<Reveal className="wrap section relative">
			<h2 className="max-w-3xl text-[1.6rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-4xl">{title}</h2>
			<p className="mt-3 max-w-xl sm:mt-5 text-base">La primera reunión es sin costo. Después recibís una propuesta por escrito.</p>
			<div className="mt-6 flex flex-col gap-3 sm:flex-row">
				<WhatsAppLink message={message}>Escribir por WhatsApp</WhatsAppLink>
				<Link href="/contacto" className="btn-secondary">Completar el formulario</Link>
			</div>
		</Reveal>
	</section>
);
