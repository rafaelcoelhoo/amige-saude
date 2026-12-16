import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { siteRoutes } from "@/content/site";
import { barlow, barlowCondensed } from "@/styles/fonts";
import s from "./institutional.module.css";

/**
 * Estrutura institucional neutra para páginas secundárias (órgãos sociais, páginas legais).
 * Usa a tipografia mais próxima do logótipo; será adaptada ao conceito escolhido.
 */
export function InstitutionalShell({
  children,
  title,
  kicker,
  homeHref = siteRoutes.home,
}: {
  children: ReactNode;
  title: string;
  kicker?: string;
  homeHref?: string;
}) {
  return (
    <div className={`${s.root} ${barlow.variable} ${barlowCondensed.variable}`}>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1} className={s.main}>
        <div className={s.pageHead}>
          {kicker && <p className={s.kicker}>{kicker}</p>}
          <h1 className={s.title}>{title}</h1>
        </div>
        {children}
      </main>
      <SiteFooter
        homeHref={homeHref}
        classes={{
          footer: s.footer,
          inner: s.footerInner,
          brand: s.footerBrand,
          logoPlate: s.footerLogoPlate,
          logo: s.footerLogo,
          name: s.footerName,
          contacts: s.footerContacts,
          navList: s.footerList,
          navLink: s.footerLink,
          bottom: s.footerBottom,
        }}
        contactClasses={{ label: s.footerLabel, list: s.footerList, link: s.footerLink }}
      />
    </div>
  );
}
