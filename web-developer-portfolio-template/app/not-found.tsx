import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "./components/Heading";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
	return (
		<div className="pb-20">
			<PageHeader text="Puede que la dirección haya cambiado. Desde el inicio encontrás todo.">No encontramos esta página</PageHeader>
			<div className="wrap flex flex-col gap-3 sm:flex-row">
				<Link href="/" className="btn-primary">Ir al inicio</Link>
				<Link href="/casos" className="btn-secondary">Ver proyectos</Link>
			</div>
		</div>
	);
}
