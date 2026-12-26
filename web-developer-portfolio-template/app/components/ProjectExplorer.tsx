"use client";
import { useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { cases } from "../content/cases";
import { ProjectCard } from "./ProjectCard";

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const unique = (list: string[]) => [...new Set(list)].sort((a, b) => a.localeCompare(b, "es"));
const TYPES = unique(cases.flatMap((c) => c.types));
const RUBROS = unique(cases.flatMap((c) => c.rubros));

interface FilterProps {
	title: string;
	options: string[];
	selected: string[];
	onChange: (next: string[]) => void;
	open?: boolean;
}

const Filter = ({ title, options, selected, onChange, open }: FilterProps) => (
	<details open={open} className="group/filter">
		<summary className="flex cursor-pointer list-none items-center gap-2 border-b border-line py-3 text-sm font-semibold uppercase tracking-wide text-white">
			<ChevronDown size={16} aria-hidden="true" className="transition-transform group-open/filter:rotate-180" /> {title}
		</summary>
		<ul className="py-2">
			{options.map((o) => (
				<li key={o}>
					<label className="flex cursor-pointer items-center gap-3 py-1.5 hover:text-white">
						<input
							type="checkbox"
							checked={selected.includes(o)}
							onChange={() => onChange(selected.includes(o) ? selected.filter((x) => x !== o) : [...selected, o])}
							className="h-4 w-4 shrink-0 accent-violet-600"
						/>
						{o}
					</label>
				</li>
			))}
		</ul>
	</details>
);

export const ProjectExplorer = () => {
	const [query, setQuery] = useState("");
	const [types, setTypes] = useState<string[]>([]);
	const [rubros, setRubros] = useState<string[]>([]);
	const [panel, setPanel] = useState(false);

	const found = cases.filter(
		(c) =>
			plain([c.name, c.summary, ...c.types, ...c.rubros].join(" ")).includes(plain(query.trim())) &&
			(!types.length || c.types.some((t) => types.includes(t))) &&
			(!rubros.length || c.rubros.some((r) => rubros.includes(r))),
	);
	const active = types.length + rubros.length;
	const clear = () => {
		setQuery("");
		setTypes([]);
		setRubros([]);
	};

	return (
		<div className="wrap grid items-start gap-5 py-6 lg:py-10 lg:grid-cols-[13.5rem_1fr] lg:gap-8">
			<div role="search" className="lg:sticky lg:top-24">
				<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar…" aria-label="Buscar proyectos" className="field !mt-0 !py-2.5" />
				<button type="button" onClick={() => setPanel(!panel)} aria-expanded={panel} aria-controls="filtros" className="btn-secondary mt-2.5 w-full lg:hidden">
					<SlidersHorizontal size={18} aria-hidden="true" /> Filtrar{active > 0 && ` (${active})`}
				</button>
				<div id="filtros" className={`mt-2 lg:block ${panel ? "" : "hidden"}`}>
					<Filter title="Tipo" options={TYPES} selected={types} onChange={setTypes} open />
					<Filter title="Rubro" options={RUBROS} selected={rubros} onChange={setRubros} />
				</div>
			</div>
			<div>
				<p role="status" className={found.length === cases.length ? "sr-only" : "mb-4 text-sm text-gray-400"}>
					{found.length === 1 ? "1 proyecto" : `${found.length} proyectos`}
				</p>
				<h2 className="sr-only">Listado de proyectos</h2>
				<ul className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
					{found.map((c) => <li key={c.slug}><ProjectCard item={c} /></li>)}
				</ul>
				{!found.length && (
					<div className="rounded-xl border border-line bg-panel p-8 text-center">
						<p>No hay proyectos con esa búsqueda.</p>
						<button type="button" onClick={clear} className="btn-secondary mt-4">Ver todos</button>
					</div>
				)}
			</div>
		</div>
	);
};
