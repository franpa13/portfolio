import { Plus } from "lucide-react";

export const FaqList = ({ items }: { items: { q: string; a: string }[] }) => (
	<div className="divide-y divide-line border-y border-line">
		{items.map(({ q, a }) => (
			<details key={q} className="group">
				<summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold text-white">
					{q}
					<Plus size={22} aria-hidden="true" className="shrink-0 text-brand-light transition-transform group-open:rotate-45" />
				</summary>
				<p className="max-w-2xl pb-6 leading-relaxed">{a}</p>
			</details>
		))}
	</div>
);
