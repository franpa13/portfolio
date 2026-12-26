import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ClosingCta } from "../components/ClosingCta";
import { PageHeader } from "../components/Heading";
import { posts } from "../content/posts";
import { pageMeta } from "../lib/site";

export const metadata = pageMeta({
	title: "Blog",
	description: "Guías en lenguaje simple para dueños y encargados de empresas que quieren ordenar su trabajo con tecnología.",
	path: "/blog",
});

export default function BlogPage() {
	return (
		<>
			<PageHeader muted="explicada sin vueltas." text="Guías para dueños y encargados de empresas que quieren tomar mejores decisiones.">
				Tecnología para tu empresa,
			</PageHeader>
			<ul className="wrap mb-24 divide-y divide-line">
				{posts.map((p) => (
					<li key={p.slug} className="group relative flex items-center justify-between gap-6 py-6">
						<div>
							<h2 className="max-w-3xl text-xl font-bold sm:text-2xl">
								<Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link>
							</h2>
							<p className="mt-3 max-w-2xl leading-relaxed">{p.summary}</p>
						</div>
						<ArrowRight size={26} aria-hidden="true" className="hidden shrink-0 text-brand-light transition-transform group-hover:translate-x-1 sm:block" />
					</li>
				))}
			</ul>
			<ClosingCta />
		</>
	);
}
