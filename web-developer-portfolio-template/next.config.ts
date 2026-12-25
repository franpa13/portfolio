import createMDX from "@next/mdx";
import type { NextConfig } from "next";

// Direcciones del portfolio anterior, que siguen compartidas en redes.
const MOVED = ["arte-creativo", "sicura", "helpjuy", "gi-cakes", "lizzu", "swaplyar", "yemas-del-sol", "progressus-gym"];

const nextConfig: NextConfig = {
	redirects: async () => [
		...MOVED.map((slug) => ({ source: `/${slug}`, destination: `/casos/${slug}`, permanent: true })),
		{ source: "/crm-lla-jujuy", destination: "/casos", permanent: false },
		{ source: "/cafeteria-rimberio", destination: "/francisco", permanent: true },
	],
};

export default createMDX()(nextConfig);
