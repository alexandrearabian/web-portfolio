import type { StaticImageData } from "next/image";
import type { Language } from "./translations";
import ayan from "~/assets/projects/ayan.webp";
import bysnt from "~/assets/projects/bysnt.webp";
import flaminhotboi from "~/assets/projects/flaminhotboi.webp";
import greschek from "~/assets/projects/greschek.webp";
import marJabones from "~/assets/projects/mar-jabones.webp";
import solara from "~/assets/projects/solara.webp";
import tadron from "~/assets/projects/tadron.webp";
import variante from "~/assets/projects/variante.webp";

export type Project = {
  name: string;
  // Who it was for.
  kind: Record<Language, string>;
  line: Record<Language, string>;
  stack: readonly string[];
  site: string;
  // Only when the repo is public.
  code?: string;
  // A 1600×1000 screenshot of the live site.
  image: StaticImageData;
};

const CLIENT_BA = {
  en: "Client, Buenos Aires",
  es: "Cliente, Buenos Aires",
};
const repo = (name: string) => `https://github.com/alexandrearabian/${name}`;

// Shown large, the first one largest.
export const FEATURED: readonly Project[] = [
  {
    name: "by snt",
    kind: CLIENT_BA,
    line: {
      en: "Website and booking system for a photo studio. Visitors see live availability, reserve by the hour and pay online, and every booking lands in the studio's Google Calendar.",
      es: "Web y sistema de reservas para un estudio de fotos. Muestra la disponibilidad en vivo, se reserva por hora y se paga online, y cada reserva llega al Google Calendar del estudio.",
    },
    stack: ["Next.js", "TypeScript", "Mercado Pago", "Google Calendar API"],
    site: "https://photostudiosnt.com.ar",
    image: bysnt,
  },
  {
    name: "Greschek Obras",
    kind: CLIENT_BA,
    line: {
      en: "Bilingual site for a home builder in Nordelta, with its finished houses and an opening where one gets built as you watch.",
      es: "Web bilingüe para una constructora de Nordelta, con sus casas terminadas y una portada donde una se construye mientras miras.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    site: "https://www.greschek-obras.com",
    image: greschek,
  },
  {
    name: "Variante",
    kind: { en: "Personal project", es: "Proyecto personal" },
    line: {
      en: "A chess trainer that runs in the browser: openings with spaced repetition, endgame lessons and game review with Stockfish.",
      es: "Un entrenador de ajedrez que funciona en el navegador: aperturas con repetición espaciada, lecciones de finales y análisis de partidas con Stockfish.",
    },
    stack: ["React", "TypeScript", "Vite", "Stockfish"],
    site: "https://variante-tau.vercel.app",
    image: variante,
  },
  {
    name: "Tadrón Teatro",
    kind: CLIENT_BA,
    line: {
      en: "Website for a theatre: shows with ticket booking, courses and venue rental, all edited by its team in Sanity.",
      es: "Web de un teatro: obras con reserva de entradas, cursos y alquiler de sala, todo editado por su equipo en Sanity.",
    },
    stack: ["Next.js", "TypeScript", "Sanity"],
    site: "https://www.tadronteatro.com.ar",
    code: repo("tadron"),
    image: tadron,
  },
];

export const MORE: readonly Project[] = [
  {
    name: "Ramiro Daneloglu",
    kind: { en: "Client", es: "Cliente" },
    line: {
      en: "Portfolio for an artist and music designer, with selected work, advertising projects and bookings.",
      es: "Portfolio de un artista y diseñador musical, con obra seleccionada, proyectos de publicidad y contrataciones.",
    },
    stack: ["Next.js", "TypeScript"],
    site: "https://www.ramirodaneloglu.com.ar",
    code: repo("flaminhotboi"),
    image: flaminhotboi,
  },
  {
    name: "Mar D Jabones",
    kind: { en: "Client", es: "Cliente" },
    line: {
      en: "Catalogue of handmade soaps and resins, edited in Sanity, with orders through Instagram.",
      es: "Catálogo de jabones y resinas hechos a mano, editado en Sanity y con pedidos por Instagram.",
    },
    stack: ["Next.js", "TypeScript", "Sanity"],
    site: "https://www.mardjabones.com.ar",
    code: repo("mar-jabones"),
    image: marJabones,
  },
  {
    name: "Solara Nor",
    kind: { en: "My studio", es: "Mi estudio" },
    line: {
      en: "Site for my own software design and engineering studio.",
      es: "Web de mi propio estudio de diseño e ingeniería de software.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    site: "https://www.solaranor.com",
    code: repo("solara"),
    image: solara,
  },
  {
    name: "Ayan Sushi & Poke",
    kind: { en: "Concept", es: "Concepto" },
    line: {
      en: "Concept site for a sushi and poke restaurant in Madrid.",
      es: "Web conceptual para un restaurante de sushi y poke en Madrid.",
    },
    stack: ["Next.js", "TypeScript"],
    site: "https://ayan-puce-tau.vercel.app",
    code: repo("ayan"),
    image: ayan,
  },
];
