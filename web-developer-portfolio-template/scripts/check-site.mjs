// Recorre el sitio levantado y comprueba páginas, redirecciones y errores 404.
// Uso: node scripts/check-site.mjs [http://localhost:3000]
const base = process.argv[2] ?? "http://localhost:3000";
const failures = [];
const check = (ok, message) => ok || failures.push(message);
const get = (path) => fetch(base + path, { redirect: "manual" });

const sitemap = await (await get("/sitemap.xml")).text();
const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
check(paths.length === 24, `sitemap: se esperaban 24 páginas y hay ${paths.length}`);

const titles = new Map();
const links = new Set();
await Promise.all(paths.map(async (path) => {
	const res = await get(path);
	const html = await res.text();
	const title = html.match(/<title>(.*?)<\/title>/)?.[1];
	check(res.status === 200, `${path}: ${res.status}`);
	check((html.match(/<h1[ >]/g) ?? []).length === 1, `${path}: debe tener un solo h1`);
	check(title && !titles.has(title), `${path}: título ausente o repetido (${title})`);
	check(html.includes("wa.me/5493883330889") && html.includes('href="/contacto"'), `${path}: falta un contacto`);
	check(!/undefined|\[object Object\]/.test(html.replace(/<script[\s\S]*?<\/script>/g, "")), `${path}: texto roto`);
	titles.set(title, path);
	for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#]*)/g)) links.add(href);
	for (const [, src] of html.matchAll(/<img [^>]*src="([^"]+)"/g)) links.add(src.replaceAll("&amp;", "&"));
	const og = html.match(/property="og:image" content="https?:\/\/[^/]+([^"]+)"/)?.[1];
	check(og, `${path}: falta la imagen para compartir`);
	if (og) links.add(og.replaceAll("&amp;", "&"));
}));

const queue = [...links];
await Promise.all(Array.from({ length: 6 }, async () => {
	for (let link; (link = queue.pop()); ) {
		const { status } = await get(link);
		check(status === 200, `enlace o imagen ${link}: ${status}`);
	}
}));

const moved = ["arte-creativo", "sicura", "helpjuy", "gi-cakes", "lizzu", "swaplyar", "yemas-del-sol", "progressus-gym"];
const redirects = [...moved.map((s) => [`/${s}`, `/casos/${s}`, 308]), ["/crm-lla-jujuy", "/casos", 307], ["/cafeteria-rimberio", "/francisco", 308]];
for (const [from, to, code] of redirects) {
	const res = await get(from);
	check(res.status === code && res.headers.get("location") === to, `${from}: ${res.status} → ${res.headers.get("location")}`);
}
for (const path of ["/casos/no-existe", "/servicios/no-existe", "/blog/no-existe", "/no-existe"]) {
	const res = await get(path);
	check(res.status === 404 && (await res.text()).includes("No encontramos esta página"), `${path}: debe responder 404`);
}
check((await (await get("/")).text()).includes('id="contact"'), "el inicio perdió #contact, usado por el QR del flyer");

console.log(failures.length ? `FALLA\n${failures.join("\n")}` : `OK: ${paths.length} páginas, ${links.size} enlaces e imágenes, ${redirects.length} redirecciones`);
process.exit(failures.length ? 1 : 0);
