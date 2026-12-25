import type { Metadata } from "next";

export const SITE_URL = "https://jujedev.vercel.app";

export const SOCIALS = {
	instagram: "https://www.instagram.com/jujedev/",
	tiktok: "https://www.tiktok.com/@jujedev",
	linkedin: "https://www.linkedin.com/in/francisco-paredes-354a2b26b/",
	github: "https://github.com/franpa13",
	cv: "https://drive.google.com/file/d/1xy7i1yEzV8OM66dRfZ39N_1mlm05Kegk/view?usp=sharing",
};

interface PageMeta {
	title: string;
	description: string;
	path: string;
	image?: string;
	type?: "website" | "article";
}

export const pageMeta = ({ title, description, path, image = "/og.png", type = "website" }: PageMeta): Metadata => ({
	title,
	description,
	alternates: { canonical: path },
	openGraph: { title, description, url: path, siteName: "jujedev", locale: "es_AR", type, images: [image] },
	twitter: { card: "summary_large_image", title, description, images: [image] },
});
