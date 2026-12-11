import { ProjectProps } from "../components/ProjectCard";

export const projects: ProjectProps[] = [
	{
		id: "arte-creativo",
		title: "Arte Creativo B&B",
		description:
			"Sistema de gestión para un estudio de fotografía escolar y souvenirs de El Carmen, Jujuy. Los vendedores cargan los pedidos de cada sala desde el celular, el equipo sigue cada pedido por etapas (venta, sesión de fotos, diseño, impresión, armado y entrega) y anota el número de foto de cada alumno durante la sesión. Incluye un resumen del año con lo vendido, usuarios con roles y un portal donde maestras y familias entran con un código de la sala y su DNI, sin usuario ni contraseña. Lo hago solo, de punta a punta, con TDD en la lógica crítica. En desarrollo: todavía no está publicado.",
		image: [
			"/arte-creativo/arte1.png",
			"/arte-creativo/arte2.png",
			"/arte-creativo/arte3.png",
			"/arte-creativo/arte4.png",
			"/arte-creativo/arte5.png",
		],
		badge: "Proyecto Freelance",
		privateCode: true,
		stack: ["Next Js", "Typescript", "Tailwind CSS", "Shadcn", "Framer Motion", "NestJS", "TypeORM", "PostgreSQL", "Zod", "TDD", "Vitest", "Docker"],
	},
	{
		id: "sicura",
		title: "SICURA",
		description:
			"E-commerce y panel de gestión para una empresa de seguridad privada: sitio público, catálogo de kits y cámaras, planes de monitoreo ADT, cotizador para empresas y un back office donde el equipo administra productos, promociones, pedidos y cotizaciones. Participé como tutor técnico y Product Owner, no como desarrollador: fue un voluntariado de 3 meses en las Prácticas IT del Programa de Becas y Oportunidades de Formación de CILSA, acompañando a un equipo de tres desarrolladores en su primer proyecto real. Armé el tablero en Jira y escribí los objetivos de los 3 sprints desde lo que el usuario podía hacer al terminar cada uno, definí el alcance y revisé las 38 pull requests que entraron al proyecto. La decisión de producto que más defendí fue publicar sin carrito: el circuito de pago estaba a medias, así que cada producto deriva a WhatsApp hasta que esté terminado. Desplegado en Railway y entregado al cliente.",
		image: [
			"/sicura/sicura1.png",
			"/sicura/sicura2.png",
			"/sicura/sicura3.png",
			"/sicura/sicura4.png",
		],
		badge: "Proyecto Empresarial",
		privateCode: true,
		stack: ["React", "Typescript", "Tailwind CSS", "Shadcn", "Node Js", "Express", "Sequelize", "MySQL", "Railway"],
		hrefDeploy: "https://web-production-716fe80e.up.railway.app/",
	},
	{
		id: "helpjuy",
		title: "HelpJuy",
		description:
			"Ficha médica de emergencia con QR, pensada para Jujuy. Cada persona carga sus alergias, medicación, grupo sanguíneo y a quién llamar, y lleva el QR en la billetera, el casco o como fondo de pantalla del celular. Quien lo escanea ve la ficha sin instalar nada, llama al 107 con un toque y puede avisar a la familia con la ubicación aproximada. Los datos médicos van cifrados y cada persona elige qué se muestra. Full stack con TDD, hecho para la prehackathon de Jujuy.",
		image: [
			"/helpjuy/helpjuy1.png",
			"/helpjuy/helpjuy2.png",
			"/helpjuy/helpjuy3.png",
			"/helpjuy/helpjuy4.png",
			"/helpjuy/helpjuy5.png",
		],
		badge: "Proyecto Personal",
		privateCode: true,
		stack: ["Next Js", "Typescript", "Tailwind CSS", "Shadcn", "NestJS", "PostgreSQL", "Prisma", "Zod", "TDD", "Vitest", "Docker"],
		hrefDeploy: "https://helpjuy.vercel.app/",
	},
	{
		id: "gi-cakes",
		title: "Gi Cakes",
		description:
			"Web para Gi Cakes, emprendimiento de repostería artesanal en Palpalá, Jujuy. Muestra el catálogo de tortas, una galería de trabajos y cómo hacer un pedido, con contacto directo por WhatsApp para que los clientes reserven su torta personalizada en pocos pasos.",
		image: ["/gi-cakes/gicakes.png", "/gi-cakes/gicakes1.png"],
		badge: "Proyecto Freelance",
		privateCode: true,
		stack: ["Next Js", "Tailwind CSS", "Lucide"],
		hrefDeploy: "https://gi-cakes.vercel.app/",
	},
	{
		id: "lizzu",
		title: "Lizzu Multimarcas",
		description:
			"Web para una agencia de autos enfocada en mostrar el catálogo de vehículos, destacar promociones y ofrecer una experiencia moderna para captar potenciales compradores.",
		image: ["/lizzu/lizzu1.png", "/lizzu/lizzu2.png", "/lizzu/lizzu3.png"],
		badge: "Proyecto Freelance",
		privateCode: true,
		stack: ["Next Js", "Tailwind CSS", "Shadcn", "Typescript"],
		hrefDeploy: "https://lizzu.vercel.app/",
	}, {
		id: "swaplyar",
		title: "SwaplyAr",
		description:
			"Plataforma web para intercambio de criptomonedas. Me encargué del desarrollo frontend, implementando un sistema multirol (administrador y usuario). Incluye gestión de transacciones, historial de operaciones, y un módulo de seguridad para autenticación y verificación de usuarios.",
		image: ["/swaplyAr/swaplyarweb.png", "/swaplyAr/swaply1.png"],
		badge: "Proyecto Empresarial",
		privateCode: true,
		stack: ["Next Js", "Tailwind CSS", "Typescript", "Material UI", "Zod"],
		hrefDeploy: "https://www.swaplyar.com/es/iniciar-sesion-o-registro",
	}, {
		id: "yemas-del-sol",
		title: "Yemas Del Sol",
		description:
			"Sistema de gestión para una granja exportadora de huevos con dos roles principales (administrador y empleado). Me enfoqué en el desarrollo del dashboard administrativo, implementando visualizaciones interactivas con gráficos para optimizar el control y análisis de la producción.",
		image: ["/yemas/yemas.png", "/yemas/yemas1.png", "/yemas/yemas2.png"],
		badge: "Proyecto Empresarial",
		privateCode: true,
		stack: ["React Js", "Material UI", "Redux", "recharts"],
		hrefDeploy: "https://www.yemasdelsol.com/",
	},
	{
		id: "cafeteria-rimberio",
		title: "Cafetería Rimberio",
		description:
			"Landing Page para la Cafetería Rimberio con un diseño moderno y responsive. Cuenta con 3 secciones principales: Inicio, Contacto y Productos, donde se destaca la oferta de la cafetería y permite a los usuarios explorar el menú y obtener información de contacto fácilmente.",
		image: ["/cafeteria/rimberio.png", "/cafeteria/cafe1.png", "/cafeteria/cafe.png"],
		badge: "Proyecto Personal",
		privateCode: false,
		href: "https://github.com/franpa13/landingPage",
		stack: ["React Js", "Framer Motion", "Tailwind"],
		hrefDeploy: "https://landing-page-smoky-rho.vercel.app/",
	},
	// {
	// 	id: "nortec-ecommerce",
	// 	title: "Nortec - Ecommerce",
	// 	description:
	// 		"Ecommerce completo para Nortec — catálogo de productos, carrito, checkout y gestión de pedidos. Desarrollé el front y el back end de forma integral para que el negocio pudiera vender online desde el día uno.",
	// 	image: ["https://i.postimg.cc/jjjCNJYQ/nortece.png", "/nortec-web/nortec1.png", "/nortec-web/nortec2.png"],
	// 	badge: "Proyecto Freelance",
	// 	privateCode: true,
	// 	stack: ["Next Js", "Tailwind", "Typescript", "Axios", "Node Js", "Express", "PostgreSQL"],
	// 	hrefDeploy: "https://ecommerce-nortec.vercel.app/",
	// },
	// {
	// 	id: "nortec-dashboard",
	// 	title: "NortEc Dashboard",
	// 	description:
	// 		"Panel de control completo para la gestión interna de Nortec: stock, ventas, compras y reportes en un dashboard centralizado. Permite al dueño tener visibilidad total del negocio en tiempo real. (Demo — usuario: admin, contraseña: panchi123)",
	// 	image: ["/nortec-admin/nortec.png", "/nortec-admin/nortecadm1.png", "/nortec-admin/nortecadm2.png"],
	// 	badge: "Proyecto Freelance",
	// 	privateCode: true,
	// 	stack: ["React Js", "Typescript", "Shadcn", "Zustand", "Tailwind"],
	// 	hrefDeploy: "https://nortec-dash.vercel.app/",
	// },
	{
		id: "progressus-gym",
		title: "Progressus Gym",
		description:
			"Plataforma web completa para un gimnasio en Córdoba: sistema multirol (admin, entrenador, nutricionista y socio), gestión de planes de entrenamiento, reserva de turnos y tienda online integrada — todo en un solo lugar.",
		image: ["/progressus/progressus.png", "/progressus/progressus1.png", "/progressus/progressus3.png"],
		badge: "Proyecto Freelance",
		privateCode: true,
		stack: ["React", "Zustand", "Tailwind CSS", "Axios", "Material UI", "Framer Motion"],
		hrefDeploy: "https://progressus-client.vercel.app/",
	},

	{
		id: "crm-lla-jujuy",
		title: "CRM LLA Jujuy",
		description:
			"CRM a medida para La Libertad Avanza Jujuy: centraliza contactos, seguimiento territorial y coordinación operativa en un dashboard privado. El equipo pasó de hojas de cálculo dispersas a un panel unificado que acelera la toma de decisiones.",
		image: ["/crm-lla/crm-lla.png", "/crm-lla/crm-lla2.png", "/crm-lla/carm-lla3.png"],
		badge: "Proyecto Empresarial",
		privateCode: true,
		stack: ["React Js", "Typescript", "Tailwind", "Shadcn"],
		hrefDeploy: "https://dashboard.crmllajujuy.org/",
	}

];

export const allProjects: ProjectProps[] = [...projects];
