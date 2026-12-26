import { Plus } from "lucide-react";

export const FaqList = ({ items }: { items: { q: string; a: string }[] }) => (
	<div className="divide-y divide-line border-y border-line">
		{items.map(({ q, a }) => (
			<details key={q} className="group">
				<summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-[0.98rem] sm:py-5 sm:text-base font-semibold text-white">
					{q}
					<Plus size={22} aria-hidden="true" className="shrink-0 text-brand-light transition-transform group-open:rotate-45" />
				</summary>
				<p className="max-w-2xl pb-4 leading-relaxed sm:pb-6 sm:leading-relaxed">{a}</p>
			</details>
		))}
	</div>
);
