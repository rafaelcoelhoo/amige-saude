import { Archivo, Barlow, Barlow_Condensed, Fraunces, Public_Sans } from "next/font/google";

/* Conceito A — editorial: serifa expressiva + sans humanista */
export const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
export const publicSans = Public_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

/* Conceito B e páginas institucionais — grotesca condensada próxima do lettering do logótipo */
export const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
export const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

/* Conceito C — grotesca variável (largura) para tipografia de impacto */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});
