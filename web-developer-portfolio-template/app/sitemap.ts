import type { MetadataRoute } from "next";
import { cases } from "./content/cases";
import { posts } from "./content/posts";
import { services } from "./content/services";
import { SITE_URL } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		"",
		"/servicios",
		...services.map((s) => `/servicios/${s.slug}`),
		"/casos",
		...cases.map((c) => `/casos/${c.slug}`),
		"/planes",
		"/nosotros",
		"/blog",
		...posts.map((p) => `/blog/${p.slug}`),
		"/contacto",
		"/francisco",
	].map((path) => ({ url: `${SITE_URL}${path}` }));
}
