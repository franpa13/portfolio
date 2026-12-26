import Image from "next/image";
import type { Case, CaseImage } from "../content/cases";
import { Reveal } from "./motion";

const SIZES = "(min-width: 768px) 340px, 100vw";

const Screen = ({ image }: { image: CaseImage }) => (
	<span className="relative block aspect-[16/10] overflow-hidden bg-white">
		<Image src={image.src} alt={image.alt} fill sizes={SIZES} className="object-cover object-left-top" />
	</span>
);

const Browser = ({ image }: { image: CaseImage }) => (
	<span className="block w-[88%] overflow-hidden rounded-lg shadow-2xl shadow-black/60">
		<span className="flex gap-1.5 bg-[#25252d] px-3 py-2">
			{["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="h-2 w-2 rounded-full" style={{ backgroundColor: c }} />)}
		</span>
		<Screen image={image} />
	</span>
);

const Laptop = ({ image }: { image: CaseImage }) => (
	<span className="flex w-[90%] flex-col items-center drop-shadow-2xl">
		<span className="block w-[84%] overflow-hidden rounded-t-xl border-4 border-b-0 md:border-[6px] md:border-b-0 border-[#0b0b10] bg-[#0b0b10]"><Screen image={image} /></span>
		<span className="h-2.5 w-full rounded-b-xl bg-gradient-to-b from-[#a9adb8] to-[#565a66]" />
	</span>
);

const Phones = ({ shots, name }: { shots: string[]; name: string }) => (
	<span className="flex h-full items-center justify-center">
		{shots.map((src, i) => (
			<span key={src} className={`relative block aspect-[390/844] h-[84%] overflow-hidden rounded-xl border-[3px] md:rounded-[1.1rem] md:border-4 border-[#0b0b10] bg-[#0b0b10] shadow-2xl shadow-black/60 ${shots.length === 1 ? "-rotate-6" : i ? "-ml-4 translate-y-3 rotate-[-10deg]" : "z-10 -translate-y-2 rotate-[-10deg]"}`}>
				<Image src={src} alt={i ? "" : `${name} en un celular`} fill sizes="150px" className="object-cover object-top" />
			</span>
		))}
	</span>
);

export const Mockups = ({ item }: { item: Case }) => {
	const [first, second = first, third = second] = item.images;
	const panels = [
		<Browser key="navegador" image={first} />,
		<Laptop key="notebook" image={second} />,
		item.phones ? <Phones key="celular" shots={item.phones} name={item.name} /> : <Browser key="otra" image={third} />,
	];
	return (
		<ul aria-label={`Pantallas de ${item.name}`} className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
			{panels.map((panel, i) => (
				<Reveal as="li" key={panel.key} delay={i * 0.1} className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl first:col-span-2 md:rounded-3xl md:first:col-span-1 bg-gradient-to-br from-[#60a5fa] via-[#7c3aed] to-[#2e0f6b]">
					{panel}
				</Reveal>
			))}
		</ul>
	);
};
