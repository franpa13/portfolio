import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "./motion";

interface Props {
	title: string;
	text: string;
	back?: boolean;
}

// Cierre con foto y una tarjeta que la pisa por abajo.
export const PhotoCta = ({ title, text, back }: Props) => (
	<section className="relative pb-10 pt-24 sm:pt-40">
		<div aria-hidden="true" className="absolute inset-x-0 top-0 bottom-32 overflow-hidden">
			{/* Foto de Unsplash, licencia libre: https://unsplash.com/photos/_Fx34KeqIEw */}
			<Image src="/desarrollo.webp" alt="" fill sizes="(min-width: 1024px) 70vw, 100vw" quality={85} className="object-cover object-[45%_0%] lg:!left-auto lg:!right-0 lg:!w-[72%]" />
			<div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent via-20% to-transparent" />
			<div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
			<div className="absolute inset-y-0 right-0 hidden w-[72%] bg-[linear-gradient(to_right,#010206,transparent_30%,transparent_80%,#010206)] lg:block" />
		</div>
		<div className="wrap relative">
			<Reveal className="max-w-xl rounded-xl border border-white/15 bg-gradient-to-b from-[#241d3a]/95 to-[#0a0714]/95 p-5 sm:p-9">
				<h2 className="text-xl font-bold leading-tight sm:text-3xl">{title}</h2>
				<p className="mt-3 leading-relaxed">{text}</p>
				<div className="mt-5 flex flex-col gap-3 sm:flex-row">
					<Link href="/contacto" className="btn-primary">Contacto</Link>
					{back && <Link href="/casos" className="btn-secondary"><ArrowLeft size={18} aria-hidden="true" /> Volver a proyectos</Link>}
				</div>
			</Reveal>
		</div>
	</section>
);
