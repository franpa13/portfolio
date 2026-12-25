import { Reveal } from "./motion";

interface Props {
	children: React.ReactNode;
	muted?: string;
	text?: string;
	as?: "h1" | "h2";
}

// Título en dos tonos, igual que en las piezas de marca de jujedev.
const Title = ({ children, muted, text, as: Tag = "h2" }: Props) => (
	<>
		<Tag
			className={`font-extrabold leading-[1.05] tracking-[-0.03em] ${Tag === "h1" ? "text-4xl sm:text-6xl" : "text-3xl sm:text-5xl"}`}
		>
			{children}
			{muted && <span className="text-gray-400"> {muted}</span>}
		</Tag>
		{text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">{text}</p>}
	</>
);

export const Heading = (props: Props) => (
	<Reveal className="max-w-3xl"><Title {...props} /></Reveal>
);

// Entra con CSS, sin esperar a JavaScript, porque es lo primero que se ve.
export const PageHeader = (props: Omit<Props, "as">) => (
	<div className="relative overflow-hidden">
		<div aria-hidden="true" className="glow glow-drift -top-40 right-0 h-80 w-[40rem] opacity-60" />
		<div className="wrap relative pb-12 pt-16 sm:pb-16 sm:pt-24">
			<div className="rise max-w-3xl"><Title as="h1" {...props} /></div>
		</div>
	</div>
);
