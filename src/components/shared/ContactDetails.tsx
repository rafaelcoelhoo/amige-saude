import { association } from "@/content/site";
import type { Classes } from "./cx";

type Props = {
  classes?: Classes<"root" | "group" | "label" | "lines" | "list" | "link" | "name">;
  headingLevel?: 2 | 3 | 4;
};

/** Sede e contactos oficiais. Email com mailto: e telefones com tel:. */
export function ContactDetails({ classes = {}, headingLevel = 3 }: Props) {
  const H = `h${headingLevel}` as const;
  return (
    <address className={classes.root}>
      <div className={classes.group}>
        <H className={classes.label}>{association.headquarters.label}</H>
        <p className={classes.lines}>
          {association.headquarters.lines.map((line, i) => (
            <span key={line} style={{ display: "block" }}>
              {line}
              {i < association.headquarters.lines.length - 1 && <span className="sr-only">,</span>}
            </span>
          ))}
        </p>
        <a
          className={classes.link}
          href={association.headquarters.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
        >
          Ver no Google Maps
          <span className="sr-only"> — localização da sede (abre numa nova janela)</span>
          <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="M5 3h8v8M13 3 3 13" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </a>
      </div>
      <div className={classes.group}>
        <H className={classes.label}>Contactos</H>
        <ul role="list" className={classes.list}>
          <li>
            <a className={classes.link} href={`mailto:${association.email}`}>
              {association.email}
            </a>
          </li>
          {association.phones.map((p) => (
            <li key={p.tel}>
              <span className={classes.name}>{p.name}: </span>
              <a className={classes.link} href={`tel:${p.tel}`}>
                {p.display}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </address>
  );
}
