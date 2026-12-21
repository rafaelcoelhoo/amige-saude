import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { InstitutionalShell } from "@/components/institutional/InstitutionalShell";
import s from "@/components/institutional/institutional.module.css";
import { governingBodies } from "@/content/governance";

export const metadata: Metadata = pageMetadata({ title: "Órgãos Sociais", description: "Mesa da Assembleia Geral, Direção e Conselho Fiscal da Associação de Medicina Intensiva de Gaia e Espinho.", path: "/orgaos-sociais/" });

export default function OrgaosSociaisPage() {
  return (
    <InstitutionalShell title="Órgãos Sociais" kicker="Associação de Medicina Intensiva de Gaia e Espinho">
      {governingBodies.map((body) => {
        const headingId = `orgao-${body.numeral}`;
        return (
          <section key={body.title} className={s.body} aria-labelledby={headingId}>
            <div className={s.bodyHead}>
              <span className={s.numeral} aria-hidden="true">
                {body.numeral}
              </span>
              <h2 id={headingId} className={s.bodyTitle}>
                {body.title}
              </h2>
            </div>
            <ul role="list" className={s.members}>
              {body.members.map((m) => (
                <li key={m.name} className={s.member} data-lead={m.role === "Presidente"}>
                  <span className={s.role}>{m.role}</span>
                  <span className={s.name}>{m.name}</span>
                  <span className={s.memberNo}>{m.memberNo}</span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </InstitutionalShell>
  );
}
