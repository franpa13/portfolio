export interface Service {
	slug: string;
	name: string;
	short: string;
	hint: string;
	summary: string;
	headline: string;
	headlineMuted: string;
	problem: string;
	includes: { title: string; text: string }[];
	fits: string[];
	cases: string[];
	faqs: { q: string; a: string }[];
	whatsapp: string;
}

export const services: Service[] = [
	{
		slug: "sistemas-de-gestion",
		name: "Sistemas de gestión",
		short: "Sistemas de gestión",
		hint: "Stock, ventas y pedidos en un solo lugar",
		summary: "Stock, ventas, pedidos y reportes en un panel hecho para tu forma de trabajar.",
		headline: "Tu empresa creció.",
		headlineMuted: "Las planillas no.",
		problem:
			"Cuando cada área lleva su propia planilla, nadie tiene el dato completo: se carga dos veces lo mismo, aparecen diferencias y para saber cómo va el mes hay que preguntar. Un sistema propio junta esa información en un solo lugar y sigue los pasos que tu equipo ya conoce.",
		includes: [
			{ title: "Usuarios y permisos", text: "Cada persona entra con su cuenta y ve solo lo que necesita." },
			{ title: "Stock", text: "Qué hay, qué entró y qué salió, sin recuentos cruzados." },
			{ title: "Ventas y pedidos", text: "Cada pedido con su estado, su responsable y su historial." },
			{ title: "Reportes", text: "Los números que mirás todas las semanas, siempre actualizados." },
			{ title: "Paso desde planillas", text: "Revisamos tus datos actuales y los llevamos al sistema nuevo." },
			{ title: "Capacitación", text: "Tu equipo aprende a usarlo antes de depender de él." },
		],
		fits: [
			"Varias personas cargan o consultan la misma información.",
			"Los programas que probaste no siguen tu forma de trabajar.",
			"Necesitás ver ventas o producción sin pedirle un informe a nadie.",
		],
		cases: ["arte-creativo", "yemas-del-sol"],
		faqs: [
			{ q: "¿Hay que cambiar todo de una vez?", a: "No. Conviene empezar por el proceso que más problemas trae y sumar módulos cuando ese ya funciona." },
			{ q: "¿Se puede usar desde el celular?", a: "Sí. Funciona en el navegador, tanto en computadora como en celular, sin instalar nada." },
		],
		whatsapp: "Hola jujedev, quiero consultar por un sistema de gestión para mi empresa.",
	},
	{
		slug: "tiendas-online",
		name: "Tiendas online",
		short: "Tiendas online",
		hint: "Tus productos a la venta las 24 horas",
		summary: "Catálogo, pedidos y administración para vender sin depender de mensajes sueltos.",
		headline: "Vendé con un catálogo",
		headlineMuted: "que tu equipo puede administrar.",
		problem:
			"Vender por mensajes funciona hasta que hay que responder el mismo precio veinte veces por día. Una tienda muestra productos, precios y promociones a toda hora, y deja cada pedido registrado en un panel que maneja tu propio equipo.",
		includes: [
			{ title: "Catálogo", text: "Productos con fotos, categorías, variantes y buscador." },
			{ title: "Promociones", text: "Ofertas que tu equipo activa y desactiva por su cuenta." },
			{ title: "Pedidos", text: "Todos en un listado, con su estado y los datos de cada cliente." },
			{ title: "Panel propio", text: "Cambiás precios, fotos y stock sin pedirle ayuda a nadie." },
			{ title: "WhatsApp", text: "La consulta llega con el producto ya escrito en el mensaje." },
			{ title: "Medios de pago", text: "Se definen e integran según lo que necesite tu negocio." },
		],
		fits: [
			"Respondés precios y disponibilidad por mensaje todos los días.",
			"Querés mostrar todo el catálogo, no solo lo que entra en redes.",
			"Necesitás que más de una persona gestione los pedidos.",
		],
		cases: ["progressus-gym", "sicura"],
		faqs: [
			{ q: "¿Puedo empezar sin cobro online?", a: "Sí. La tienda puede derivar cada pedido a WhatsApp y sumar pagos más adelante." },
			{ q: "¿Quién carga los productos?", a: "Tu equipo, desde el panel. La carga inicial se puede incluir en la propuesta." },
		],
		whatsapp: "Hola jujedev, quiero consultar por una tienda online para mi empresa.",
	},
	{
		slug: "sitios-web",
		name: "Sitios web",
		short: "Sitios web",
		hint: "Que te encuentren y te escriban",
		summary: "Una web rápida y clara que explica lo que hacés y trae consultas.",
		headline: "Que te encuentren, entiendan qué hacés",
		headlineMuted: "y te escriban.",
		problem:
			"Antes de llamarte, un cliente nuevo te busca. Si encuentra una página vieja o solo un perfil de redes, le toca adivinar qué hacés y cómo contactarte. Un buen sitio responde eso en segundos y lo lleva a escribirte.",
		includes: [
			{ title: "Diseño propio", text: "Hecho para tu empresa, no una plantilla con otro logo." },
			{ title: "Pensado para celular", text: "Se lee y se usa bien en cualquier pantalla." },
			{ title: "Base para Google", text: "Estructura, títulos y velocidad cuidados desde el inicio." },
			{ title: "Formulario y WhatsApp", text: "La consulta llega directo a quien tiene que responderla." },
			{ title: "Textos ordenados", text: "Te ayudamos a explicar qué hacés con palabras simples." },
			{ title: "Dominio y publicación", text: "Dejamos todo funcionando con tu propia dirección web." },
		],
		fits: [
			"Tu web actual quedó vieja o no se ve bien en el celular.",
			"Solo tenés redes y querés un lugar propio para mostrar tu trabajo.",
			"Las consultas llegan sin entender qué ofrecés.",
		],
		cases: ["lizzu", "gi-cakes"],
		faqs: [
			{ q: "¿Aparece primero en Google?", a: "Nadie puede garantizarlo. Sí dejamos la base técnica bien hecha para que Google entienda y muestre tu sitio." },
			{ q: "¿Necesito tener los textos y las fotos?", a: "Ayuda, pero no es obligatorio. En la reunión vemos qué hay y qué falta preparar." },
		],
		whatsapp: "Hola jujedev, quiero consultar por un sitio web para mi empresa.",
	},
	{
		slug: "automatizacion",
		name: "Automatización de procesos",
		short: "Automatización",
		hint: "Menos tareas repetitivas para tu equipo",
		summary: "Menos tareas manuales, más tiempo para vender.",
		headline: "Lo que tu equipo repite todos los días",
		headlineMuted: "puede hacerse solo.",
		problem:
			"Copiar datos de un lado a otro, armar el mismo reporte cada lunes, avisar a mano que un pedido está listo. Son minutos sueltos que se vuelven horas, y cada copia es una oportunidad de error.",
		includes: [
			{ title: "Relevamiento", text: "Miramos qué tareas se repiten y cuáles vale la pena automatizar." },
			{ title: "Avisos", text: "Notificaciones cuando un pedido cambia o algo necesita atención." },
			{ title: "Reportes automáticos", text: "El informe llega armado, el día y a la hora que elijas." },
			{ title: "Conexión entre herramientas", text: "Los datos pasan de un sistema a otro sin copiar y pegar." },
		],
		fits: [
			"Alguien dedica parte del día a pasar datos entre planillas o sistemas.",
			"Los avisos a clientes dependen de que alguien se acuerde.",
			"Ya tenés herramientas que funcionan, pero no se hablan entre sí.",
		],
		cases: [],
		faqs: [
			{ q: "¿Tengo que cambiar los programas que ya uso?", a: "No necesariamente. Primero vemos si permiten conectarse; si alguno no lo permite, te lo decimos antes de presupuestar." },
			{ q: "¿Por dónde conviene empezar?", a: "Por una tarea frecuente, con pasos claros y poco margen de decisión. Es donde antes se nota el cambio." },
		],
		whatsapp: "Hola jujedev, quiero consultar por automatizar tareas en mi empresa.",
	},
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
