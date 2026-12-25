import { CaseCard } from "../components/CaseFeature";
import { ClosingCta } from "../components/ClosingCta";
import { PageHeader } from "../components/Heading";
import { cases } from "../content/cases";
import { pageMeta } from "../lib/site";

export const metadata = pageMeta({
	title: "Casos",
	description: "Sistemas, tiendas y sitios en los que trabajamos: qué había que resolver, qué se hizo y cuál fue nuestro rol.",
	path: "/casos",
});

export default function CasesPage() {
	return (
		<>
			<PageHeader muted="y qué parte hicimos." text="En cada caso contamos qué había que resolver, cómo se resolvió y cuál fue nuestro rol.">
				Qué construimos
			</PageHeader>
			<div className="wrap grid gap-x-8 gap-y-14 pb-24 md:grid-cols-2">
				{cases.map((c) => <CaseCard key={c.slug} item={c} />)}
			</div>
			<ClosingCta />
		</>
	);
}
