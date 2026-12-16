import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { siteRoutes } from "@/content/site";
import { barlow, barlowCondensed } from "@/styles/fonts";
import s from "./conceptB.module.css";

/** Estrutura comum às páginas do Conceito B: menu global, conteúdo e rodapé. */
export function BLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${s.root} ${barlowCondensed.variable} ${barlow.variable}`}>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1} className={s.main}>
        {children}
      </main>
      <SiteFooter
        homeHref={siteRoutes.home}
        classes={{
          footer: s.footer,
          inner: s.footerInner,
          brand: s.footerBrand,
          logoPlate: s.footerLogoPlate,
          logo: s.footerLogo,
          name: s.footerName,
          nipc: s.footerNipc,
          contacts: s.footerContacts,
          nav: s.footerNav,
          navList: s.footerList,
          navLink: s.footerLink,
          bottom: s.footerBottom,
        }}
        contactClasses={{ group: s.footerGroup, label: s.footerLabel, list: s.footerList, link: s.footerLink }}
      />
    </div>
  );
}
