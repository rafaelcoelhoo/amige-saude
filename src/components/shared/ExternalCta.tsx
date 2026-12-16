import type { ReactNode } from "react";
import { isPlaceholder } from "@/content/placeholders";
import { cx } from "./cx";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  noteClassName?: string;
  /** Descrição do destino, anunciada a leitores de ecrã. */
  description?: string;
};

const ArrowIcon = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M5 3h8v8M13 3 3 13" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

/**
 * Ligação para um formulário externo (Google Forms), aberta numa nova janela.
 * Enquanto o URL for um placeholder, o botão é apresentado desativado com a indicação do valor em falta.
 */
export function ExternalCta({ href, children, className, noteClassName, description }: Props) {
  if (isPlaceholder(href)) {
    return (
      <span className={cx(noteClassName)} style={{ display: "inline-flex", flexDirection: "column", gap: "0.5rem" }}>
        <button
          type="button"
          className={className}
          aria-disabled="true"
          data-disabled="true"
        >
          {children}
          <ArrowIcon />
        </button>
      </span>
    );
  }
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only">
        {description ? ` — ${description}` : ""} (abre numa nova janela)
      </span>
      <ArrowIcon />
    </a>
  );
}
