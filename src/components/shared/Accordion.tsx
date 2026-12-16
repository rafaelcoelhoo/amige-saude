"use client";

import { useCallback, useEffect, useId, useState, type ReactNode } from "react";
import { cx, type Classes } from "./cx";

export type AccordionItem = {
  id: string;
  trigger: ReactNode;
  content: ReactNode;
  /** Cor de acento opcional, exposta como variável CSS --accent. */
  accent?: string;
};

type Props = {
  items: AccordionItem[];
  headingLevel?: 3 | 4;
  classes?: Classes<"root" | "item" | "heading" | "trigger" | "icon" | "panel">;
};

/**
 * Accordion acessível (padrão WAI-ARIA APG): cabeçalhos com botões nativos,
 * aria-expanded / aria-controls, painéis ocultos com o atributo `hidden`.
 * Abre automaticamente o item correspondente a uma âncora (#id) no URL.
 */
export function Accordion({ items, headingLevel = 3, classes = {} }: Props) {
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const uid = useId();
  const Heading = `h${headingLevel}` as const;

  const toggle = useCallback((id: string) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  useEffect(() => {
    const openFromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (items.some((i) => i.id === hash)) setOpen((prev) => new Set(prev).add(hash));
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [items]);

  return (
    <div className={classes.root}>
      {items.map((item) => {
        const isOpen = open.has(item.id);
        const triggerId = `${uid}-${item.id}-trigger`;
        const panelId = `${uid}-${item.id}-panel`;
        return (
          <div
            key={item.id}
            id={item.id}
            className={classes.item}
            data-open={isOpen}
            style={item.accent ? ({ "--accent": item.accent } as React.CSSProperties) : undefined}
          >
            <Heading className={classes.heading}>
              <button
                type="button"
                id={triggerId}
                className={classes.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                {item.trigger}
                <span className={cx(classes.icon)} aria-hidden="true" data-open={isOpen} />
              </button>
            </Heading>
            <div id={panelId} role="region" aria-labelledby={triggerId} className={classes.panel} hidden={!isOpen}>
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
