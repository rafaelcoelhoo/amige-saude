import { InstitutionalShell } from "./InstitutionalShell";
import s from "./institutional.module.css";

/** Página legal provisória: não contém políticas inventadas, apenas o placeholder a substituir. */
export function LegalPlaceholder({ title, placeholder }: { title: string; placeholder: string }) {
  return (
    <InstitutionalShell title={title} kicker="Documento por publicar">
      <div className={s.legal}>
        <p className={s.notice}>
          Este conteúdo ainda não foi fornecido pela associação. O texto oficial será publicado nesta página.
        </p>
        <p>
          <span className="ph-tag">{placeholder}</span>
        </p>
      </div>
    </InstitutionalShell>
  );
}
