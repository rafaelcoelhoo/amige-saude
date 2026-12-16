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
