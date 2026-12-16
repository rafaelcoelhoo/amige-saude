"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { navItems } from "@/content/site";
import type { Classes } from "./cx";

type Props = {
  classes?: Classes<"nav" | "toggle" | "list" | "link" | "cta">;
  cta?: ReactNode;
};

/**
 * Navegação por âncoras da homepage. Em ecrãs pequenos, o botão "Menu" mostra/oculta a lista
 * (aria-expanded); Escape fecha o menu e devolve o foco ao botão.
 */
export function AnchorNav({ classes = {}, cta }: Props) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById(`${listId}-toggle`)?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, listId]);

  return (
    <nav aria-label="Secções da página" className={classes.nav}>
      <button
        type="button"
        id={`${listId}-toggle`}
        className={classes.toggle}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
          {open ? (
            <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="2" />
          ) : (
            <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="2" />
          )}
        </svg>
        Menu
      </button>
      <ul id={listId} role="list" className={classes.list} data-open={open}>
        {navItems.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className={classes.link} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          </li>
        ))}
        {cta && <li className={classes.cta}>{cta}</li>}
      </ul>
    </nav>
  );
}
