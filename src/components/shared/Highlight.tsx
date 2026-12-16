import { Fragment } from "react";

/**
 * Realça termos dentro de um texto oficial sem o alterar: o texto é apenas segmentado
 * e os termos encontrados são envolvidos num elemento com a classe indicada.
 */
export function Highlight({ text, terms, className }: { text: string; terms: string[]; className?: string }) {
  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "g"));
  return (
    <>
      {parts.map((part, i) =>
        terms.includes(part) ? (
          <strong key={i} className={className}>
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
