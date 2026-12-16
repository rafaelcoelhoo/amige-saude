/**
 * Prefixo do site quando publicado numa subpasta (ex.: GitHub Pages em /amige-saude).
 * Definido por NEXT_PUBLIC_BASE_PATH no build; vazio em desenvolvimento local.
 * O Next.js aplica o basePath a <Link>, mas não a src de <Image unoptimized> nem a <a href> para ficheiros.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBase = (path: string) => (path.startsWith("/") ? `${basePath}${path}` : path);
