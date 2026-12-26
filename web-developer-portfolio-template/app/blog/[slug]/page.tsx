import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ClosingCta } from "../../components/ClosingCta";
import { getPost, posts } from "../../content/posts";
import { pageMeta, SITE_URL } from "../../lib/site";

interface Props {
	params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const post = getPost((await params).slug);
	if (!post) return {};
	return pageMeta({ title: post.title, description: post.summary, path: `/blog/${post.slug}`, type: "article" });
}

export default async function PostPage({ params }: Props) {
	const post = getPost((await params).slug);
	if (!post) notFound();
	const { Content } = post;
	const schema = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: post.title,
		description: post.summary,
		mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
		author: { "@type": "Person", name: "Francisco Paredes", url: `${SITE_URL}/nosotros` },
		publisher: { "@type": "Organization", name: "jujedev", url: SITE_URL },
	};

	return (
		<>
			<article className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
				<Link href="/blog" className="inline-flex items-center gap-2 py-2 text-gray-400 hover:text-white">
					<ArrowLeft size={18} aria-hidden="true" /> Todos los artículos
				</Link>
				<h1 className="mt-6 text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-4xl">{post.title}</h1>
				<p className="mb-12 mt-5 text-gray-400">Por Francisco Paredes, de jujedev</p>
				<div className="article"><Content /></div>
			</article>
			<ClosingCta title="¿Querés ver qué le conviene a tu empresa?" />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
		</>
	);
}
