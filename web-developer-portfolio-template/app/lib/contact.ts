export const WHATSAPP_NUMBER = "5493883330889";
export const CONTACT_EMAIL = "franpa619@gmail.com";
export const DEFAULT_MESSAGE = "Hola jujedev, quiero consultar por un proyecto para mi empresa.";

export interface ContactData {
	name: string;
	email: string;
	company: string;
	phone: string;
	need: string;
	message: string;
}

export const whatsappLink = (message: string = DEFAULT_MESSAGE) =>
	`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// La plantilla de EmailJS solo tiene nombre, email y mensaje: el resto viaja en el mensaje.
export const buildContactMessage = ({ company, phone, need, message }: ContactData) => {
	const details = [`Empresa: ${company.trim()}`, `Necesita: ${need}`];
	if (phone.trim()) details.push(`Teléfono: ${phone.trim()}`);
	return `${details.join("\n")}\n\n${message.trim()}`;
};
