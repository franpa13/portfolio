export interface CaseImage {
	src: string;
	alt: string;
	width: number;
	height: number;
}

export interface Case {
	slug: string;
	name: string;
	/** Qué es, para el filtro "Tipo". */
	types: string[];
	rubros: string[];
	/** Color de marca detrás del logo blanco. */
	color: string;
	summary: string;
	headline: string;
	problem: string;
	solution: { title: string; text: string }[];
	result: string;
	/** Lo que hicimos nosotros, para el recuadro "Desarrollo". */
	work: string[];
	role: string;
	status?: string;
	images: CaseImage[];
	/** Capturas de celular de 390 × 844. */
	phones?: string[];
	stack: string[];
	url?: string;
	/** Participación, no cliente: queda fuera de la franja "Clientes que confían". */
	participation?: boolean;
	/** Versión blanca con fondo transparente. caption: nombre al lado, si el logo no lo trae escrito. */
	logo?: { src: string; width: number; height: number; caption?: string };
}

const img = (src: string, alt: string, width: number, height: number): CaseImage => ({ src, alt, width, height });

export const cases: Case[] = [
	{
		slug: "arte-creativo",
		name: "Arte Creativo B&B",
		types: ["Sistema de gestión"],
		rubros: ["Fotografía"],
		color: "#5B2BD0",
		summary: "Sistema para organizar los pedidos de fotografía escolar, con un portal para que maestras y familias consulten el suyo.",
		headline: "Cada pedido escolar, seguido desde la venta hasta la entrega",
		problem:
			"Un pedido escolar pasa por venta, sesión de fotos, diseño, impresión, armado y entrega, con varias personas en el medio. Hacía falta saber en qué etapa está cada sala y qué foto corresponde a cada alumno.",
		solution: [
			{ title: "Carga desde el celular", text: "los vendedores anotan los pedidos de cada sala en el momento." },
			{ title: "Pedidos por etapas", text: "el equipo mueve cada pedido y anota el número de foto de cada alumno durante la sesión." },
			{ title: "Resumen del año", text: "muestra lo vendido y lo pendiente." },
			{ title: "Portal para familias", text: "maestras y familias consultan con el código de la sala y su DNI, sin crear una cuenta." },
		],
		result: "Cada pedido tiene un solo lugar donde consultarse, desde la venta hasta la entrega. El sistema sigue en desarrollo.",
		work: ["Diseño de pantallas", "Sistema a medida", "Base de datos", "Accesos por usuario"],
		role: "Desarrollo completo, de punta a punta.",
		status: "En desarrollo",
		images: [
			img("/arte-creativo/arte1.png", "Panel de Arte Creativo con pedidos por etapa, total vendido y pendientes", 1440, 900),
			img("/arte-creativo/arte2.png", "Detalle de un pedido con sus etapas y el listado de alumnos", 1440, 900),
			img("/arte-creativo/arte3.png", "Pantalla para elegir con qué sección trabajar", 1440, 900),
		],
		stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Docker"],
		logo: { src: "/logos/blanco/arte-creativo.png", width: 401, height: 320 },
	},
	{
		slug: "progressus-gym",
		name: "Progressus Gym",
		types: ["Sistema de gestión", "Sistema de turnos", "Tienda online"],
		rubros: ["Gimnasios"],
		color: "#5F8A12",
		summary: "Plataforma para un gimnasio de Córdoba que reúne turnos, planes de entrenamiento y tienda.",
		headline: "Turnos, planes y tienda de un gimnasio en una sola plataforma",
		problem:
			"En un gimnasio conviven socios, entrenadores, nutricionistas y administración, y cada uno necesita ver cosas distintas sobre las mismas personas.",
		solution: [
			{ title: "Cuatro tipos de usuario", text: "cada uno entra a sus propias pantallas." },
			{ title: "Reserva de turnos", text: "los socios eligen su turno y ven su historial de asistencia." },
			{ title: "Planes de entrenamiento", text: "se crean y se asignan a cada socio." },
			{ title: "Tienda online", text: "dentro de la misma plataforma." },
		],
		result: "Socios, entrenadores, nutricionistas y administración trabajan sobre la misma plataforma, cada uno con las pantallas que necesita.",
		work: ["Desarrollo del frontend", "Accesos por usuario", "Sistema de turnos", "Adaptado a celular"],
		role: "Desarrollo de todo el frontend.",
		images: [
			img("/progressus/progressus1.png", "Reserva de turnos y listado de turnos anteriores de un socio", 1906, 943),
			img("/progressus/progressus.png", "Pantalla de inicio de un socio de Progressus", 1906, 945),
		],
		phones: ["/celular/progressus-gym-1.webp"],
		stack: ["React", "Zustand", "Tailwind CSS", "Material UI"],
		url: "https://progressus-client.vercel.app/",
		logo: { src: "/logos/blanco/progressus.png", width: 427, height: 320 },
	},
	{
		slug: "yemas-del-sol",
		name: "Yemas del Sol",
		types: ["Sistema de gestión", "Sitio web"],
		rubros: ["Producción agropecuaria"],
		color: "#1F7A3A",
		summary: "Panel de producción y sitio público para una granja de San Juan que produce y exporta huevos.",
		headline: "Un sitio para vender y un panel para controlar la producción",
		problem:
			"Una granja que produce y exporta necesita controlar su producción y separar lo que carga un empleado de lo que analiza la administración.",
		solution: [
			{ title: "Gráficos de producción", text: "interactivos, dentro del panel administrativo." },
			{ title: "Accesos separados", text: "uno para administración y otro para empleados." },
			{ title: "Sitio público", text: "para distribuidores, tiendas y consumidores." },
		],
		result: "La administración analiza la producción en gráficos y cada empleado entra solo a la parte que le toca.",
		work: ["Desarrollo del panel", "Gráficos y reportes", "Accesos por usuario"],
		role: "Frontend del panel administrativo, como parte del equipo de Destored.",
		images: [
			img("/yemas/yemas1.png", "Sección de oportunidades de negocio del sitio público de Yemas del Sol", 1905, 946),
			img("/yemas/yemas.png", "Portada del sitio público de Yemas del Sol", 1906, 943),
		],
		stack: ["React", "Redux", "Material UI", "Recharts"],
		url: "https://www.yemasdelsol.com/",
	},
	{
		slug: "lizzu",
		name: "Lizzu Multimarcas",
		types: ["Sitio web", "Catálogo online"],
		rubros: ["Automotriz"],
		color: "#161B22",
		summary: "Sitio con catálogo de autos para una agencia, pensado para que cada visita termine en una consulta.",
		headline: "Un catálogo de autos que termina en una consulta",
		problem:
			"Quien busca un auto quiere comparar modelos antes de escribir. La agencia necesitaba mostrar sus vehículos y promociones, y recibir consultas sobre una unidad concreta.",
		solution: [
			{ title: "Buscador y filtros", text: "para encontrar un auto por marca." },
			{ title: "Página por vehículo", text: "cada auto tiene la suya." },
			{ title: "Promociones a la vista", text: "junto con la financiación, destacadas en el inicio." },
			{ title: "Consulta por WhatsApp", text: "directa desde cada auto." },
		],
		result: "Quien visita el sitio puede filtrar, comparar y escribir por un auto puntual sin salir de la página. Está publicado y en línea.",
		work: ["Diseño de pantallas", "Desarrollo del sitio", "Catálogo con filtros", "Adaptado a celular"],
		role: "Proyecto freelance: diseño y desarrollo del sitio.",
		images: [
			img("/lizzu/lizzu3.png", "Catálogo de Lizzu con filtros y tarjetas de vehículos", 1909, 940),
			img("/lizzu/lizzu1.png", "Portada del sitio de Lizzu Multimarcas", 1906, 949),
		],
		phones: ["/celular/lizzu-1.webp", "/celular/lizzu-2.webp"],
		stack: ["Next.js", "TypeScript", "Tailwind CSS"],
		url: "https://lizzu.vercel.app/",
		logo: { src: "/logos/blanco/lizzu.png", width: 461, height: 179 },
	},
	{
		slug: "sicura",
		name: "SICURA",
		types: ["Tienda online", "Sistema de gestión"],
		rubros: ["Seguridad"],
		color: "#A8131E",
		summary: "Sitio comercial y panel interno para una empresa de seguridad privada.",
		headline: "Tienda y panel para una empresa de seguridad",
		problem:
			"La empresa necesitaba presentar servicios, kits, cámaras y planes de monitoreo, y que su equipo pudiera administrar productos, promociones, pedidos y cotizaciones.",
		solution: [
			{ title: "Sitio público", text: "con catálogo, planes de monitoreo y cotizador para empresas." },
			{ title: "Panel interno", text: "para cargar productos y promociones y seguir pedidos y cotizaciones." },
			{ title: "Venta por WhatsApp", text: "se publicó sin carrito, y cada producto deriva al chat hasta terminar el circuito de pago." },
		],
		result: "El sitio está publicado. Los productos se consultan por WhatsApp y el equipo administra el contenido desde su propio panel.",
		work: ["Definición del alcance", "Revisión del código", "Acompañamiento técnico"],
		role: "Francisco fue tutor técnico y Product Owner voluntario durante 3 meses, en las Prácticas IT de CILSA. El desarrollo lo hizo un equipo de tres personas; él definió el alcance y revisó el código.",
		images: [
			img("/sicura/sicura1.png", "Portada del sitio de SICURA", 1440, 900),
			img("/sicura/sicura3.png", "Listado de productos en el panel interno de SICURA", 2880, 1800),
			img("/sicura/sicura4.png", "Página de planes de monitoreo", 2880, 1800),
		],
		phones: ["/celular/sicura-1.webp", "/celular/sicura-2.webp"],
		stack: ["React", "TypeScript", "Node.js", "Express", "MySQL"],
		url: "https://www.sicura.com.ar/",
		logo: { src: "/logos/blanco/sicura.png", width: 223, height: 320, caption: "SICURA" },
	},
	{
		slug: "gi-cakes",
		name: "Gi Cakes",
		types: ["Sitio web", "Catálogo online"],
		rubros: ["Gastronomía"],
		color: "#B8476A",
		summary: "Sitio para un emprendimiento de tortas personalizadas, con catálogo y pedidos por WhatsApp.",
		headline: "Del antojo al pedido, en pocos pasos",
		problem: "Un emprendimiento de tortas personalizadas necesitaba mostrar sus trabajos y explicar cómo se encarga una torta.",
		solution: [
			{ title: "Catálogo y galería", text: "tortas para elegir y trabajos ya hechos." },
			{ title: "Cómo hacer un pedido", text: "explicado paso a paso." },
			{ title: "Contacto directo", text: "por WhatsApp, con un toque." },
		],
		result: "Quien quiere una torta ve los trabajos, entiende cómo se encarga y escribe directo. Está publicado y en línea.",
		work: ["Diseño de pantallas", "Desarrollo del sitio", "Catálogo", "Adaptado a celular"],
		role: "Proyecto freelance: diseño y desarrollo del sitio.",
		images: [
			img("/gi-cakes/gicakes.png", "Portada del sitio de Gi Cakes", 1904, 949),
			img("/gi-cakes/gicakes1.png", "Galería de tortas de Gi Cakes", 1919, 939),
		],
		phones: ["/celular/gi-cakes-1.webp", "/celular/gi-cakes-2.webp"],
		stack: ["Next.js", "Tailwind CSS"],
		url: "https://gi-cakes.vercel.app/",
		logo: { src: "/logos/blanco/gi-cakes.png", width: 369, height: 320 },
	},
	{
		slug: "el-mercado",
		name: "Corralón El Mercado",
		types: ["Sistema de gestión"],
		rubros: ["Construcción"],
		color: "#0B3A6B",
		summary: "Participación en el desarrollo de los sistemas de gestión de un corralón.",
		headline: "Pantallas para los sistemas de gestión de un corralón",
		problem: "Un sistema de gestión se usa todos los días. Las pantallas tienen que ser claras y ayudar a que los datos se carguen bien.",
		solution: [
			{ title: "Datos al día", text: "las pantallas consultan y actualizan la información del sistema." },
			{ title: "Formularios con control", text: "cada dato se valida antes de guardarse." },
			{ title: "Piezas reutilizables", text: "las pantallas comparten los mismos componentes y se ven parejas." },
		],
		result: "Las pantallas se desarrollaron para los sistemas de gestión de la empresa. Son de uso interno, por eso no mostramos capturas.",
		work: ["Desarrollo del frontend", "Formularios y validaciones", "Conexión con los datos"],
		role: "Francisco participó como desarrollador frontend durante 2026.",
		images: [],
		stack: ["Next.js", "TypeScript", "React Query", "Zod", "shadcn/ui"],
		participation: true,
		logo: { src: "/logos/el-mercado.png", width: 178, height: 178 },
	},
	{
		slug: "swaplyar",
		name: "SwaplyAr",
		types: ["Plataforma web"],
		rubros: ["Finanzas"],
		color: "#1E2A78",
		summary: "Plataforma para intercambiar monedas y criptomonedas, con cotizador y registro de operaciones.",
		headline: "Operaciones con dinero, en pantallas claras",
		problem:
			"Una plataforma que mueve dinero tiene que ser fácil de entender y, a la vez, verificar quién opera y registrar cada transacción.",
		solution: [
			{ title: "Pantallas separadas", text: "unas para administración y otras para usuarios." },
			{ title: "Transacciones e historial", text: "cada operación queda registrada y se puede consultar." },
			{ title: "Verificación de usuarios", text: "con registro e ingreso propios." },
		],
		result: "Cada usuario puede cotizar, operar y revisar su historial, y la administración sigue las transacciones desde sus propias pantallas.",
		work: ["Desarrollo del frontend", "Registro y verificación", "Panel de administración"],
		role: "Desarrollo frontend dentro del equipo de la empresa.",
		images: [
			img("/swaplyAr/swaplyarweb.png", "Cotizador en la portada de SwaplyAr", 1913, 940),
			img("/swaplyAr/swaply1.png", "Programa de fidelización de SwaplyAr", 1913, 939),
		],
		phones: ["/celular/swaplyar-1.webp"],
		stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod"],
		url: "https://www.swaplyar.com/es/iniciar-sesion-o-registro",
	},
	{
		slug: "helpjuy",
		name: "HelpJuy",
		types: ["Plataforma web"],
		rubros: ["Salud"],
		color: "#C8102E",
		summary: "Ficha médica de emergencia que se abre al escanear un código QR.",
		headline: "Una ficha médica que habla por vos",
		problem: "En una emergencia, quien ayuda no sabe tus alergias, qué medicación tomás ni a quién llamar.",
		solution: [
			{ title: "Vos elegís qué se ve", text: "cada persona carga sus datos y decide cuáles se muestran." },
			{ title: "Código QR", text: "para la billetera, el casco o el celular. Abre la ficha sin instalar nada." },
			{ title: "Llamada y aviso", text: "llamada al 107 con un toque y aviso a la familia con la ubicación aproximada." },
			{ title: "Datos cifrados", text: "los datos médicos se guardan protegidos." },
		],
		result: "Cualquier persona puede crear su ficha gratis y llevarla impresa. Está publicada y en línea.",
		work: ["Diseño de pantallas", "Desarrollo completo", "Base de datos", "Protección de datos"],
		role: "Proyecto propio, desarrollado de punta a punta.",
		images: [
			img("/helpjuy/helpjuy1.png", "Portada de HelpJuy", 1440, 900),
			img("/helpjuy/helpjuy3.png", "Edición de una ficha médica de ejemplo", 1440, 900),
		],
		phones: ["/celular/helpjuy-1.webp", "/celular/helpjuy-2.webp"],
		stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma"],
		url: "https://helpjuy.vercel.app/",
	},
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
export const featuredCases = cases.slice(0, 6);
