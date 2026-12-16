import Link from "next/link";
import { association, legalLinks } from "@/content/site";
import { ContactDetails } from "./ContactDetails";
import { Logo } from "./Logo";
import type { Classes } from "./cx";

type Props = {
  classes?: Classes<
    "footer" | "inner" | "brand" | "logoPlate" | "logo" | "name" | "nipc" | "contacts" | "nav" | "navList" | "navLink" | "bottom"
  >;
  contactClasses?: Parameters<typeof ContactDetails>[0]["classes"];
  /** Rota da homepage de origem (para o link "Início"). */
  homeHref?: string;
};

/** Footer institucional comum: estrutura e conteúdos partilhados, estilos definidos por cada conceito. */
export function SiteFooter({ classes = {}, contactClasses, homeHref }: Props) {
  const year = new Date().getFullYear();
  return (
    <footer className={classes.footer}>
      <div className={classes.inner}>
        <div className={classes.brand}>
          <span className={classes.logoPlate}>
            <Logo className={classes.logo} />
          </span>
          <p className={classes.name}>{association.name}</p>
          <p className={classes.nipc}>NIPC: {association.nipc}</p>
        </div>
        <ContactDetails headingLevel={2} classes={{ root: classes.contacts, ...contactClasses }} />
        <nav aria-label="Ligações institucionais" className={classes.nav}>
          <ul role="list" className={classes.navList}>
            {homeHref && (
              <li>
                <Link href={homeHref} className={classes.navLink}>
                  Início
                </Link>
              </li>
            )}
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={classes.navLink}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={classes.bottom}>
        © {year} {association.name}
      </p>
    </footer>
  );
}
