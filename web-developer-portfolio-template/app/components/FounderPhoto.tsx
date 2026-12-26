import Image from "next/image";

interface Props {
	alt: string;
	sizes: string;
	priority?: boolean;
}

// La foto original termina recta en los hombros: la máscara la funde con el fondo.
export const FounderPhoto = ({ alt, sizes, priority }: Props) => (
	<div className="relative">
		<div aria-hidden="true" className="glow -inset-x-[8%] bottom-[4%] top-[22%] opacity-80" />
		<Image src="/me_black.png" alt={alt} width={1283} height={1226} priority={priority} sizes={sizes} className="photo-fade relative w-full" />
	</div>
);
