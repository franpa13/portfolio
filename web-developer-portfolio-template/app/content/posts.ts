import type { ComponentType } from "react";
import Enlatado from "./posts/medida-o-enlatado.mdx";
import Presupuesto from "./posts/pedir-presupuesto.mdx";
import Planillas from "./posts/planillas.mdx";

export interface Post {
	slug: string;
	title: string;
	summary: string;
	Content: ComponentType;
}

export const posts: Post[] = [
	{
		slug: "senales-para-dejar-las-planillas",
		title: "5 señales de que tu empresa ya no puede manejarse con planillas",
		summary: "Versiones repetidas, datos copiados y una sola persona que entiende las fórmulas: cómo saber si llegó el momento de cambiar.",
		Content: Planillas,
	},
	{
		slug: "sistema-a-medida-o-enlatado",
		title: "Sistema a medida o programa enlatado: cómo elegir",
		summary: "Qué ganás y qué resignás con cada opción, y tres preguntas para decidir.",
		Content: Enlatado,
	},
	{
		slug: "que-preparar-antes-de-pedir-presupuesto",
		title: "Qué preparar antes de pedir presupuesto para un sistema",
		summary: "Cinco cosas para ordenar antes de la primera reunión y qué mirar en las propuestas que recibas.",
		Content: Presupuesto,
	},
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
