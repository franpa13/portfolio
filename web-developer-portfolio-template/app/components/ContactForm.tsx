"use client";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { buildContactMessage, CONTACT_EMAIL, whatsappLink, type ContactData } from "../lib/contact";

const EMPTY: ContactData = { name: "", email: "", company: "", phone: "", need: "", message: "" };
const NEEDS = ["Sistema de gestión", "Tienda online", "Sitio web", "Automatización de procesos", "Todavía no lo sé"];

export const ContactForm = () => {
	const [data, setData] = useState(EMPTY);
	const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

	const bind = (name: keyof ContactData) => ({
		id: `contacto-${name}`,
		name,
		value: data[name],
		className: "field",
		onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
			setData((prev) => ({ ...prev, [name]: e.target.value })),
	});

	const submit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (status === "sending") return;
		setStatus("sending");
		const name = data.name.trim();
		const email = data.email.trim();
		try {
			await emailjs.send(
				"service_321i4q6",
				"template_3oakbci",
				{
					name,
					email,
					user_name: name,
					user_email: email,
					from_name: name,
					from_email: email,
					reply_to: email,
					to_name: "jujedev",
					to_email: CONTACT_EMAIL,
					message: buildContactMessage(data),
				},
				"AVnu_VMQjQjI8K_U7",
			);
			setData(EMPTY);
			setStatus("sent");
		} catch (error) {
			console.error("No se pudo enviar el formulario", error);
			setStatus("error");
		}
	};

	const label = "block font-medium text-white";
	const fallback = `Hola jujedev, soy ${data.name.trim()}.\n${buildContactMessage(data)}`;

	return (
		<form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
			<label className={label}>Nombre<input {...bind("name")} type="text" required autoComplete="name" /></label>
			<label className={label}>Empresa<input {...bind("company")} type="text" required autoComplete="organization" /></label>
			<label className={label}>Email<input {...bind("email")} type="email" required autoComplete="email" /></label>
			<label className={label}>
				Teléfono <span className="font-normal text-gray-400">(opcional)</span>
				<input {...bind("phone")} type="tel" autoComplete="tel" />
			</label>
			<label className={`${label} sm:col-span-2`}>
				¿Qué necesitás?
				<select {...bind("need")} required>
					<option value="" disabled>Elegí una opción</option>
					{NEEDS.map((n) => <option key={n}>{n}</option>)}
				</select>
			</label>
			<label className={`${label} sm:col-span-2`}>
				Contanos un poco más
				<textarea {...bind("message")} required rows={5} placeholder="Cómo trabajan hoy y qué les gustaría resolver" />
			</label>
			<button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60 sm:col-span-2 sm:justify-self-start">
				{status === "sending" ? "Enviando…" : "Enviar consulta"}
			</button>
			<div role="status" className="sm:col-span-2">
				{status === "sent" && <p className="rounded-lg border border-emerald-500/50 bg-emerald-500/10 p-4 text-emerald-200">Recibimos tu consulta. Te respondemos por email.</p>}
				{status === "error" && (
					<p className="rounded-lg border border-red-400/50 bg-red-500/10 p-4 text-red-200">
						No pudimos enviar la consulta. Tus datos siguen en el formulario: probá de nuevo o{" "}
						<a href={whatsappLink(fallback)} target="_blank" rel="noopener noreferrer" className="font-semibold underline">mandala por WhatsApp</a>.
					</p>
				)}
			</div>
		</form>
	);
};
