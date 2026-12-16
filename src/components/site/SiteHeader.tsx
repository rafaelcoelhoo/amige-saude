"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Logo } from "@/components/shared/Logo";
import { mainNav, mainNavCta, siteRoutes } from "@/content/site";
import s from "./siteHeader.module.css";

const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);

/** Cabeçalho e menu globais, iguais em todas as páginas. A página atual é indicada com aria-current. */
export function SiteHeader() {
  const pathname = withSlash(usePathname() || "/");
  const [open, setOpen] = useState(false);
  const listId = useId();
  const toggleId = `${listId}-toggle`;
  const isCurrent = (href: string) => pathname.startsWith(href);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      document.getElementById(toggleId)?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, toggleId]);

  return (
    <header className={s.header}>
      <div className={s.bar}>
        <Link href={siteRoutes.home} className={s.brand} aria-label="AMIGE — página inicial">
          <Logo className={s.logo} priority />
        </Link>
        <nav aria-label="Principal" className={s.nav}>
          <button
            type="button"
            id={toggleId}
            className={s.toggle}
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
          <ul id={listId} role="list" className={s.list} data-open={open}>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={s.link}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className={s.ctaItem}>
              <Link
                href={mainNavCta.href}
                className={s.cta}
                aria-current={isCurrent(mainNavCta.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {mainNavCta.label}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
