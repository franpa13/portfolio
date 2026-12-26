import { PhotoCta } from "../components/PhotoCta";
import { ProjectExplorer } from "../components/ProjectExplorer";
import { ProjectHero } from "../components/ProjectHero";
import { pageMeta } from "../lib/site";

export const metadata = pageMeta({
	title: "Proyectos",
	description: "Sistemas, tiendas y sitios en los que trabajamos: el problema, la solución y el resultado de cada uno.",
	path: "/casos",
});

export default function CasesPage() {
	return (
		<>
			<ProjectHero>
				<div className="rise text-center">
					<h1 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-[2.75rem]">Proyectos</h1>
					<p className="mt-4 text-base text-gray-300 sm:text-lg">Sistemas, tiendas y sitios hechos a medida</p>
				</div>
			</ProjectHero>
			<ProjectExplorer />
			<PhotoCta title="El próximo proyecto puede ser el tuyo" text="Contanos qué necesitás. La primera reunión es sin costo y después recibís una propuesta por escrito." />
		</>
	);
}
