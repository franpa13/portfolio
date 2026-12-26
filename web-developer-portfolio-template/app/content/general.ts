export const faqs = [
	{ q: "¿Cuánto cuesta?", a: "Depende del alcance. Después de la primera reunión recibís una propuesta con precio cerrado para lo acordado." },
	{ q: "¿Cuánto tarda?", a: "Depende de lo que haya que construir. La propuesta incluye fechas y entregas parciales." },
	{ q: "¿Puedo empezar con algo chico?", a: "Sí. Conviene empezar por el problema más urgente y sumar módulos después." },
	{ q: "¿Pueden pasar los datos de mis planillas?", a: "Sí. Antes revisamos en qué estado están y lo incluimos en la propuesta." },
	{ q: "¿Qué pasa después de publicar?", a: "Capacitamos a tu equipo y podés contratar mantenimiento mensual." },
	{ q: "¿Trabajan con empresas de otras ciudades o países?", a: "Sí. Trabajamos en remoto, con reuniones por videollamada y avances que podés ver desde donde estés." },
];

export const steps = [
	{ title: "Reunión", text: "Nos contás cómo trabajan hoy y qué quieren resolver. Sin costo." },
	{ title: "Propuesta", text: "Recibís alcance, plazos y precio por escrito." },
	{ title: "Desarrollo", text: "Ves avances funcionando y opinás durante todo el proceso." },
	{ title: "Soporte", text: "Publicamos, capacitamos a tu equipo y seguimos disponibles." },
];

export const problems = [
	{ title: "Cada área tiene su propia planilla y ninguna coincide.", solution: "Un sistema con todos los datos en un solo lugar", href: "/servicios/sistemas-de-gestion" },
	{ title: "Los pedidos se pierden entre chats de WhatsApp.", solution: "Una tienda online que registra cada pedido", href: "/servicios/tiendas-online" },
	{ title: "Te buscan en internet y no entienden qué hacés.", solution: "Un sitio web claro que trae consultas", href: "/servicios/sitios-web" },
	{ title: "Para saber cuánto vendiste, tenés que pedirle un informe a alguien.", solution: "Reportes que se arman y llegan solos", href: "/servicios/automatizacion" },
];

export const plans = [
	{
		name: "Sitio web",
		forWho: "Para que te encuentren y te escriban.",
		includes: ["Hasta 5 secciones", "Diseño adaptado a celular", "SEO básico", "Formulario y WhatsApp"],
		whatsapp: "Hola jujedev, quiero pedir una cotización para un sitio web.",
	},
	{
		name: "Tienda online",
		forWho: "Para vender con un catálogo propio.",
		includes: ["Todo lo del sitio web", "Catálogo de productos", "Gestión de pedidos", "Panel de administración"],
		whatsapp: "Hola jujedev, quiero pedir una cotización para una tienda online.",
	},
	{
		name: "Sistema a medida",
		forWho: "Para ordenar el trabajo de todo un equipo.",
		includes: ["Relevamiento de tu forma de trabajo", "Módulos según tu empresa", "Usuarios y permisos", "Reportes", "Capacitación"],
		whatsapp: "Hola jujedev, quiero pedir una cotización para un sistema a medida.",
	},
];
