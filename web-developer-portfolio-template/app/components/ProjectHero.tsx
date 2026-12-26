// Encabezado con brillo y base curva, compartido por el listado y cada proyecto.
export const ProjectHero = ({ children, glow = "left-1/2" }: { children: React.ReactNode; glow?: string }) => (
	<header className="relative isolate overflow-hidden rounded-b-[2rem] border-b border-line sm:rounded-b-[5rem]">
		<div aria-hidden="true" className={`glow-drift absolute top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/35 blur-3xl ${glow}`} />
		<div aria-hidden="true" className={`glow-drift absolute top-1/4 -z-10 -ml-20 h-28 w-28 -translate-x-1/2 rounded-full bg-pink-500/40 blur-2xl [animation-delay:-4s] ${glow}`} />
		<div className="wrap py-8 sm:py-16">{children}</div>
	</header>
);
