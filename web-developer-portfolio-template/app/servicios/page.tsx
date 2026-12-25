import { ClosingCta } from "../components/ClosingCta";
import { PageHeader } from "../components/Heading";
import { ServiceList } from "../components/ServiceList";
import { Steps } from "../components/Steps";
import { pageMeta } from "../lib/site";

export const metadata = pageMeta({
	title: "Servicios",
	description: "Sistemas de gestión, tiendas online, sitios web y automatización de procesos para pymes.",
	path: "/servicios",
});

export default function ServicesPage() {
	return (
		<>
			<PageHeader muted="no por la tecnología." text="Primero entendemos cómo trabaja tu empresa. Después definimos si hace falta un sistema, una tienda, una web o automatizar lo que ya tenés.">
				Empezamos por el problema,
			</PageHeader>
			<div className="wrap pb-24"><ServiceList /></div>
			<section className="border-t border-line bg-panel">
				<div className="wrap section">
					<h2 className="mb-10 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">Cómo trabajamos</h2>
					<Steps />
				</div>
			</section>
			<ClosingCta />
		</>
	);
}
