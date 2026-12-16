import Image from "next/image";
import { visibleSponsorCategories, type Sponsor } from "@/content/sponsors";
import type { Classes } from "./cx";
import { withBase } from "@/lib/base-path";

type Props = {
  classes?: Classes<"root" | "group" | "title" | "grid" | "item" | "logoBox" | "logo" | "name" | "link">;
  headingLevel?: 3 | 4;
};

function SponsorBody({ sponsor, classes }: { sponsor: Sponsor; classes: Props["classes"] & object }) {
  return sponsor.logo ? (
    <span className={classes.logoBox}>
      <Image
        src={withBase(sponsor.logo.src)}
        width={sponsor.logo.width}
        height={sponsor.logo.height}
        alt={sponsor.name}
        className={classes.logo}
        style={{ objectFit: "contain", width: "100%", height: "100%" }}
        loading="lazy"
      />
    </span>
  ) : (
    <span className={classes.name}>{sponsor.name}</span>
  );
}

/** Grelha de patrocinadores por categoria. Categorias sem elementos não são apresentadas. */
export function SponsorGroups({ classes = {}, headingLevel = 3 }: Props) {
  const H = `h${headingLevel}` as const;
  if (visibleSponsorCategories.length === 0) return null;
  return (
    <div className={classes.root}>
      {visibleSponsorCategories.map((cat) => (
        <div key={cat.id} className={classes.group} data-category={cat.id}>
          <H className={classes.title}>{cat.title}</H>
          <ul role="list" className={classes.grid}>
            {cat.items.map((s) => (
              <li key={s.name} className={classes.item}>
                {s.url ? (
                  <a href={s.url} className={classes.link} target="_blank" rel="noopener noreferrer">
                    <SponsorBody sponsor={s} classes={classes} />
                    <span className="sr-only"> (abre numa nova janela)</span>
                  </a>
                ) : (
                  <SponsorBody sponsor={s} classes={classes} />
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
