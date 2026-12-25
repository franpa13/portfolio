import { FileText, LifeBuoy, MessagesSquare, MonitorCheck } from "lucide-react";
import { steps } from "../content/general";
import { DrawLine, Reveal } from "./motion";

const ICONS = [MessagesSquare, FileText, MonitorCheck, LifeBuoy];

export const Steps = () => (
	<ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
		{steps.map((s, i) => {
			const Icon = ICONS[i];
			return (
				<li key={s.title}>
					<DrawLine delay={i * 0.12} />
					<Reveal delay={0.05 + i * 0.12}>
						<div className="mt-7 flex items-center justify-between">
							<span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand to-violet-600 text-white">
								<Icon size={26} strokeWidth={1.75} aria-hidden="true" />
							</span>
							<span aria-hidden="true" className="font-mono text-2xl font-semibold text-brand-light">{i + 1}_</span>
						</div>
						<h3 className="mt-5 text-2xl font-bold">{s.title}</h3>
						<p className="mt-2 leading-relaxed">{s.text}</p>
					</Reveal>
				</li>
			);
		})}
	</ol>
);
