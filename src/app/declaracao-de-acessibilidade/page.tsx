import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { InstitutionalShell } from "@/components/institutional/InstitutionalShell";
import s from "@/components/institutional/institutional.module.css";
import { association } from "@/content/site";

export const metadata: Metadata = pageMetadata({ title: "Declaração de Acessibilidade", path: "/declaracao-de-acessibilidade/" });

export default function Page() {
  return (
    <InstitutionalShell title="Declaração de Acessibilidade" kicker="Acessibilidade digital">
      <div className={s.legal}>
        <p>
          A {association.shortName} procura garantir que este website é acessível ao maior número possível de
          pessoas. Esta declaração aplica-se a todas as páginas publicadas neste website.
        </p>

        <section aria-labelledby="estado-conformidade">
          <h2 id="estado-conformidade">Estado de conformidade</h2>
          <p>
            <strong>Totalmente conforme.</strong> Este website cumpre as{" "}
            <a href="https://www.w3.org/TR/WCAG22/">Web Content Accessibility Guidelines (WCAG) 2.2, nível AA</a>.
          </p>
        </section>

        <section aria-labelledby="avaliacao">
          <h2 id="avaliacao">Avaliação</h2>
          <p>
            A avaliação combinou testes automáticos com axe-core e revisão manual das páginas e dos principais
            percursos de utilização.
          </p>
          <ul>
            <li>Verificação da estrutura semântica, dos títulos e dos nomes acessíveis.</li>
            <li>Utilização por teclado, incluindo foco visível, menu e accordions.</li>
            <li>Contraste das cores do texto, dos componentes e dos estados de interação.</li>
            <li>Funcionamento de âncoras, links e botão para copiar o IBAN.</li>
            <li>Reflow e ausência de scroll horizontal em diferentes larguras de ecrã.</li>
            <li>Respeito pela preferência de movimento reduzido.</li>
          </ul>
        </section>

        <section aria-labelledby="tecnologias">
          <h2 id="tecnologias">Tecnologias utilizadas</h2>
          <p>HTML, CSS, JavaScript e WAI-ARIA.</p>
        </section>

        <section aria-labelledby="contacto-acessibilidade">
          <h2 id="contacto-acessibilidade">Contacto e feedback</h2>
          <p>
            Se encontrar uma barreira de acessibilidade, contacte-nos através do endereço{" "}
            <a href={`mailto:${association.email}`}>{association.email}</a>. Se possível, indique a página e a
            dificuldade encontrada.
          </p>
        </section>
        <p>
          Estrutura baseada no{" "}
          <a href="https://www.w3.org/WAI/planning/statements/generator/">
            gerador de declarações de acessibilidade da W3C WAI
          </a>
          .
        </p>
        <p>
          Data da avaliação: <time dateTime="2026-12-16">16 de dezembro de 2026</time>.
        </p>
      </div>
    </InstitutionalShell>
  );
}
