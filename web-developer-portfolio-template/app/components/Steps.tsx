import { FileText, LifeBuoy, MessagesSquare, MonitorCheck } from "lucide-react";
import { steps } from "../content/general";
import { IconTile } from "./IconTile";
import { DrawLine, Reveal } from "./motion";

const ICONS = [MessagesSquare, FileText, MonitorCheck, LifeBuoy];

export const Steps = () => (
	<ol className="grid gap-x-8 gap-y-5 sm:grid-cols-2 sm:gap-y-8 lg:grid-cols-4">
		{steps.map((s, i) => {
			const Icon = ICONS[i];
			return (
				<li key={s.title} className="group">
					<DrawLine delay={i * 0.12} />
					<Reveal delay={0.05 + i * 0.12}>
						<div className="grid grid-cols-[auto_1fr_auto] gap-x-4 pt-4 sm:block sm:pt-5">
						<div className="contents sm:flex sm:items-center sm:justify-between">
							<IconTile className="row-span-2 h-10 w-10 sm:h-12 sm:w-12"><Icon size={22} strokeWidth={1.75} aria-hidden="true" /></IconTile>
							<span aria-hidden="true" className="order-1 font-mono text-base font-semibold sm:order-none sm:text-xl text-brand-light">{i + 1}_</span>
						</div>
						<h3 className="text-lg font-bold sm:mt-5 sm:text-xl">{s.title}</h3>
						<p className="order-2 col-span-2 col-start-2 mt-0.5 text-[0.95rem] leading-relaxed sm:mt-2 sm:text-base">{s.text}</p>
						</div>
					</Reveal>
				</li>
			);
		})}
	</ol>
);
