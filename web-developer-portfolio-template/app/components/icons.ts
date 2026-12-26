import {
	BarChart3, Bell, Boxes, CalendarClock, ClipboardList, CreditCard, FileSpreadsheet, Globe,
	GraduationCap, LayoutDashboard, LayoutGrid, MessageCircle, Palette, PenLine, Plug, Rocket, ScanSearch, Search,
	SearchX, ShoppingCart, Smartphone, Tag, UserCog, Workflow, type LucideIcon,
} from "lucide-react";

export const SERVICE_ICONS: Record<string, LucideIcon> = {
	"sistemas-de-gestion": ClipboardList,
	"tiendas-online": ShoppingCart,
	"sitios-web": Globe,
	automatizacion: Workflow,
};

export const PROBLEM_ICONS: LucideIcon[] = [FileSpreadsheet, MessageCircle, SearchX, BarChart3];

export const PLAN_ICONS: Record<string, LucideIcon> = {
	"Sitio web": Globe,
	"Tienda online": ShoppingCart,
	"Sistema a medida": LayoutDashboard,
};

// Un ícono por cada punto de "Qué puede incluir"
export const FEATURE_ICONS: Record<string, LucideIcon> = {
	"Usuarios y permisos": UserCog,
	Stock: Boxes,
	"Ventas y pedidos": ShoppingCart,
	Reportes: BarChart3,
	"Paso desde planillas": FileSpreadsheet,
	Capacitación: GraduationCap,
	Catálogo: LayoutGrid,
	Promociones: Tag,
	Pedidos: ClipboardList,
	"Panel propio": LayoutDashboard,
	WhatsApp: MessageCircle,
	"Medios de pago": CreditCard,
	"Diseño propio": Palette,
	"Pensado para celular": Smartphone,
	"Base para Google": Search,
	"Formulario y WhatsApp": MessageCircle,
	"Textos ordenados": PenLine,
	"Dominio y publicación": Rocket,
	Relevamiento: ScanSearch,
	Avisos: Bell,
	"Reportes automáticos": CalendarClock,
	"Conexión entre herramientas": Plug,
};
