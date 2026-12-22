import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { InstitutionalShell } from "@/components/institutional/InstitutionalShell";
import s from "@/components/institutional/institutional.module.css";
import { ExternalCta } from "@/components/shared/ExternalCta";
import { forms } from "@/content/forms";
import { membershipPage } from "@/content/membership";

export const metadata: Metadata = pageMetadata({ title: "Ser sócio", description: "Torne-se sócio da AMIGE e faça parte de uma comunidade de profissionais de medicina intensiva em Gaia e Espinho.", path: "/socios/" });

export default function SociosPage() {
  return (
    <InstitutionalShell title={membershipPage.title} kicker="Adesão de sócios">
      <section className={s.memberIntro} aria-label="Apresentação">
        <p className={s.memberLead}>{membershipPage.intro}</p>
      </section>
      <section className={s.benefits} aria-labelledby="beneficios">
        <h2 id="beneficios" className={s.benefitsTitle}>
          {membershipPage.benefitsTitle}
        </h2>
        <ol role="list" className={s.benefitList}>
          {membershipPage.benefits.map((b, i) => (
            <li key={b} className={s.benefit} data-lead={i === 0}>
              <span className={s.benefitNo} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p>{b}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={s.fees} aria-labelledby="valores">
        <h2 id="valores" className={s.benefitsTitle}>
          {membershipPage.feesTitle}
        </h2>
        <ul role="list" className={s.feeList}>
          {membershipPage.fees.map((f) => (
            <li key={f.label} className={s.fee} data-total={"total" in f}>
              <span className={s.feeLabel}>{f.label}</span>
              <strong className={s.feeValue}>{f.value}</strong>
              <span className={s.feeNote}>{f.note}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className={s.joinBand} aria-labelledby="aderir">
        <h2 id="aderir" className={s.joinTitle}>
          {forms.membership.label}
        </h2>
        <p>A adesão é feita através de um formulário online (Google Forms), que abre numa nova janela.</p>
        <ExternalCta href={forms.membership.url} className={s.joinBtn} description={forms.membership.description}>
          {forms.membership.label}
        </ExternalCta>
      </section>
    </InstitutionalShell>
  );
}
