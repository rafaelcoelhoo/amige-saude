import { basePath } from "@/lib/base-path";

/**
 * Origem pública do site. Definir NEXT_PUBLIC_SITE_URL quando houver domínio próprio
 * (ex.: https://www.amige-saude.pt) e remover NEXT_PUBLIC_BASE_PATH no workflow.
 */
export const siteOrigin = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rafaelcoelhoo.github.io").replace(/\/$/, "");

/** URL absoluto de um caminho do site (com basePath), ex.: absoluteUrl("/socios/"). */
export const absoluteUrl = (path = "/") => `${siteOrigin}${basePath}${path}`;
