export interface CaseImage {
	src: string;
	alt: string;
	width: number;
	height: number;
}

export interface Case {
	slug: string;
	name: string;
	sector: string;
	headline: string;
	problem: string;
	solution: string[];
	role: string;
	status?: string;
	images: CaseImage[];
	stack: string[];
	url?: string;
	featured?: boolean;
	logo?: { src: string; fit: "cover" | "contain"; background: string };
}

const img = (src: string, alt: string, width: number, height: number): CaseImage => ({ src, alt, width, height });

export const cases: Case[] = [
	{
		slug: "arte-creativo",
		name: "Arte Creativo B&B",
		sector: "Fotografía escolar · El Carmen, Jujuy",
		headline: "Cada pedido escolar, seguido desde la venta hasta la entrega",
		problem:
			"Un pedido escolar pasa por venta, sesión de fotos, diseño, impresión, armado y entrega, con varias personas en el medio. Hacía falta saber en qué etapa está cada sala y qué foto corresponde a cada alumno.",
		solution: [
			"Los vendedores cargan los pedidos de cada sala desde el celular.",
			"El equipo mueve cada pedido por etapas y anota el número de foto de cada alumno durante la sesión.",
			"Un resumen del año muestra lo vendido y lo pendiente.",
			"Maestras y familias consultan en un portal con el código de la sala y su DNI, sin crear una cuenta.",
		],
		role: "Desarrollo completo, de punta a punta.",
		status: "En desarrollo",
		images: [
			img("/arte-creativo/arte1.png", "Panel de Arte Creativo con pedidos por etapa, total vendido y pendientes", 1440, 900),
			img("/arte-creativo/arte2.png", "Detalle de un pedido con sus etapas y el listado de alumnos", 1440, 900),
			img("/arte-creativo/arte3.png", "Pantalla para elegir con qué sección trabajar", 1440, 900),
		],
		stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Docker"],
		featured: true,
		logo: { src: "/logos/arte-creativo.png", fit: "cover", background: "#efe9fb" },
	},
	{
		slug: "progressus-gym",
		name: "Progressus Gym",
		sector: "Gimnasio · Córdoba",
		headline: "Turnos, planes y tienda de un gimnasio en una sola plataforma",
		problem:
			"En un gimnasio conviven socios, entrenadores, nutricionistas y administración, y cada uno necesita ver cosas distintas sobre las mismas personas.",
		solution: [
			"Cuatro tipos de usuario, cada uno con sus propias pantallas.",
			"Reserva de turnos e historial de asistencia para los socios.",
			"Creación y asignación de planes de entrenamiento.",
			"Tienda online dentro de la misma plataforma.",
		],
		role: "Desarrollo de todo el frontend.",
		images: [
			img("/progressus/progressus1.png", "Reserva de turnos y listado de turnos anteriores de un socio", 1906, 943),
			img("/progressus/progressus.png", "Pantalla de inicio de un socio de Progressus", 1906, 945),
		],
		stack: ["React", "Zustand", "Tailwind CSS", "Material UI"],
		url: "https://progressus-client.vercel.app/",
		featured: true,
		logo: { src: "/logos/progressus.png", fit: "cover", background: "#ffffff" },
	},
	{
		slug: "yemas-del-sol",
		name: "Yemas del Sol",
		sector: "Granja exportadora de huevos · San Juan",
		headline: "Un sitio para vender y un panel para controlar la producción",
		problem:
			"Una granja que produce y exporta necesita controlar su producción y separar lo que carga un empleado de lo que analiza la administración.",
		solution: [
			"Panel administrativo con gráficos interactivos de producción.",
			"Accesos separados para administración y empleados.",
			"Sitio público para distribuidores, tiendas y consumidores.",
		],
		role: "Frontend del panel administrativo, como parte del equipo de Destored.",
		images: [
			img("/yemas/yemas1.png", "Sección de oportunidades de negocio del sitio público de Yemas del Sol", 1905, 946),
			img("/yemas/yemas.png", "Portada del sitio público de Yemas del Sol", 1906, 943),
		],
		stack: ["React", "Redux", "Material UI", "Recharts"],
		url: "https://www.yemasdelsol.com/",
		featured: true,
	},
	{
		slug: "lizzu",
		name: "Lizzu Multimarcas",
		sector: "Agencia de autos · Jujuy",
		headline: "Un catálogo de autos que termina en una consulta",
		problem:
			"Quien busca un auto quiere comparar modelos antes de escribir. La agencia necesitaba mostrar sus vehículos y promociones, y recibir consultas sobre una unidad concreta.",
		solution: [
			"Catálogo con buscador y filtros por marca.",
			"Una página para cada vehículo.",
			"Promociones y financiación destacadas en el inicio.",
			"Consulta por WhatsApp desde cada auto.",
		],
		role: "Proyecto freelance: diseño y desarrollo del sitio.",
		images: [
			img("/lizzu/lizzu3.png", "Catálogo de Lizzu con filtros y tarjetas de vehículos", 1909, 940),
			img("/lizzu/lizzu1.png", "Portada del sitio de Lizzu Multimarcas", 1906, 949),
		],
		stack: ["Next.js", "TypeScript", "Tailwind CSS"],
		url: "https://lizzu.vercel.app/",
		featured: true,
		logo: { src: "/logos/lizzu.png", fit: "contain", background: "#161B22" },
	},
	{
		slug: "sicura",
		name: "SICURA",
		sector: "Seguridad privada",
		headline: "Tienda y panel para una empresa de seguridad",
		problem:
			"La empresa necesitaba presentar servicios, kits, cámaras y planes de monitoreo, y que su equipo pudiera administrar productos, promociones, pedidos y cotizaciones.",
		solution: [
			"Sitio público con catálogo, planes de monitoreo y cotizador para empresas.",
			"Panel interno para productos, promociones, pedidos y cotizaciones.",
			"Se publicó sin carrito: cada producto deriva a WhatsApp hasta terminar el circuito de pago.",
		],
		role: "Francisco fue tutor técnico y Product Owner voluntario durante 3 meses, en las Prácticas IT de CILSA. El desarrollo lo hizo un equipo de tres personas; él definió el alcance y revisó el código.",
		images: [
			img("/sicura/sicura1.png", "Portada del sitio de SICURA", 1440, 900),
			img("/sicura/sicura3.png", "Listado de productos en el panel interno de SICURA", 2880, 1800),
			img("/sicura/sicura4.png", "Página de planes de monitoreo", 2880, 1800),
		],
		stack: ["React", "TypeScript", "Node.js", "Express", "MySQL"],
		url: "https://www.sicura.com.ar/",
		logo: { src: "/logos/sicura.png", fit: "cover", background: "#BE1622" },
	},
	{
		slug: "gi-cakes",
		name: "Gi Cakes",
		sector: "Repostería artesanal · Palpalá, Jujuy",
		headline: "Del antojo al pedido, en pocos pasos",
		problem: "Un emprendimiento de tortas personalizadas necesitaba mostrar sus trabajos y explicar cómo se encarga una torta.",
		solution: [
			"Catálogo de tortas y galería de trabajos.",
			"Explicación paso a paso de cómo hacer un pedido.",
			"Contacto directo por WhatsApp.",
		],
		role: "Proyecto freelance: diseño y desarrollo del sitio.",
		images: [
			img("/gi-cakes/gicakes.png", "Portada del sitio de Gi Cakes", 1904, 949),
			img("/gi-cakes/gicakes1.png", "Galería de tortas de Gi Cakes", 1919, 939),
		],
		stack: ["Next.js", "Tailwind CSS"],
		url: "https://gi-cakes.vercel.app/",
		logo: { src: "/logos/gi-cakes.png", fit: "cover", background: "#f6d3d6" },
	},
	{
		slug: "swaplyar",
		name: "SwaplyAr",
		sector: "Intercambio de monedas y criptomonedas",
		headline: "Operaciones con dinero, en pantallas claras",
		problem:
			"Una plataforma que mueve dinero tiene que ser fácil de entender y, a la vez, verificar quién opera y registrar cada transacción.",
		solution: [
			"Pantallas separadas para administración y usuarios.",
			"Gestión de transacciones e historial de operaciones.",
			"Registro, ingreso y verificación de usuarios.",
		],
		role: "Desarrollo frontend dentro del equipo de la empresa.",
		images: [
			img("/swaplyAr/swaplyarweb.png", "Cotizador en la portada de SwaplyAr", 1913, 940),
			img("/swaplyAr/swaply1.png", "Programa de fidelización de SwaplyAr", 1913, 939),
		],
		stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod"],
		url: "https://www.swaplyar.com/es/iniciar-sesion-o-registro",
	},
	{
		slug: "helpjuy",
		name: "HelpJuy",
		sector: "Salud · Proyecto propio",
		headline: "Una ficha médica que habla por vos",
		problem: "En una emergencia, quien ayuda no sabe tus alergias, qué medicación tomás ni a quién llamar.",
		solution: [
			"Cada persona carga sus datos y elige cuáles se muestran.",
			"Un código QR para la billetera, el casco o el celular abre la ficha sin instalar nada.",
			"Llamada al 107 con un toque y aviso a la familia con la ubicación aproximada.",
			"Los datos médicos se guardan cifrados.",
		],
		role: "Proyecto propio, creado para la prehackathon de Jujuy.",
		images: [
			img("/helpjuy/helpjuy1.png", "Portada de HelpJuy", 1440, 900),
			img("/helpjuy/helpjuy3.png", "Edición de una ficha médica de ejemplo", 1440, 900),
		],
		stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma"],
		url: "https://helpjuy.vercel.app/",
	},
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
export const featuredCases = cases.filter((c) => c.featured);
