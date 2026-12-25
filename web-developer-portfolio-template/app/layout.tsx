import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { MotionProvider } from "./components/motion";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { pageMeta, SITE_URL, SOCIALS } from "./lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

const title = "jujedev | Sistemas y webs a medida para pymes";
const description = "Sistemas de gestión, tiendas online, sitios web y automatización para pymes. Desde Jujuy para toda Argentina. Primera reunión sin costo.";

export const metadata: Metadata = {
	...pageMeta({ title, description, path: "/" }),
	metadataBase: new URL(SITE_URL),
	title: { default: title, template: "%s | jujedev" },
};

export const viewport: Viewport = { themeColor: "#010206" };

const business = {
	"@context": "https://schema.org",
	"@type": "ProfessionalService",
	name: "jujedev",
	url: SITE_URL,
	description,
	image: `${SITE_URL}/og.png`,
	telephone: "+5493883330889",
	areaServed: "Argentina",
	address: { "@type": "PostalAddress", addressLocality: "Palpalá", addressRegion: "Jujuy", addressCountry: "AR" },
	founder: { "@type": "Person", name: "Francisco Paredes" },
	sameAs: [SOCIALS.instagram, SOCIALS.tiktok],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="es-AR" className={`${inter.variable} ${geistMono.variable}`}>
			<body className="font-sans">
				<a href="#contenido" className="sr-only z-[60] rounded bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
					Ir al contenido
				</a>
				<Header />
				<noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
				<MotionProvider><main id="contenido" className="overflow-x-clip">{children}</main></MotionProvider>
				<Footer />
				<WhatsAppButton />
				<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
			</body>
		</html>
	);
}
