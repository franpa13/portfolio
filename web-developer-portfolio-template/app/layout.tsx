import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { CursorRing } from "./components/CursorRing";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { MotionProvider, ScrollProgress } from "./components/motion";
import { NetworkBackground } from "./components/NetworkBackground";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { pageMeta, SITE_URL, SOCIALS } from "./lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

const title = "jujedev | Sistemas, tiendas online y páginas web a medida";
const description = "Sistemas de gestión, tiendas online, sitios web y automatización para tu empresa. Trabajamos en remoto, estés donde estés. Primera reunión sin costo.";

export const metadata: Metadata = {
	...pageMeta({ title, description, path: "/" }),
	metadataBase: new URL(SITE_URL),
	title: { default: title, template: "%s | jujedev" },
};

export const viewport: Viewport = { themeColor: "#010206" };

const business = {
	"@context": "https://schema.org",
	"@type": "Organization",
	name: "jujedev",
	url: SITE_URL,
	description,
	logo: `${SITE_URL}/icon.svg`,
	image: `${SITE_URL}/og.png`,
	telephone: "+5493883330889",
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
				<NetworkBackground />
				<Header />
				<noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
				<MotionProvider><ScrollProgress /><main id="contenido" className="overflow-x-clip">{children}</main></MotionProvider>
				<Footer />
				<WhatsAppButton />
				<CursorRing />
				<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
			</body>
		</html>
	);
}
