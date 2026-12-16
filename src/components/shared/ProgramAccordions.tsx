import { panels, workshops, workshopDetailsPlaceholder, event } from "@/content/event";
import { Accordion } from "./Accordion";
import type { Classes } from "./cx";

type AccordionClasses = Classes<"root" | "item" | "heading" | "trigger" | "icon" | "panel">;
type ContentClasses = Classes<
  | "triggerTime"
  | "triggerNumber"
  | "triggerTitle"
  | "triggerMeta"
  | "question"
  | "metaLabel"
  | "moderators"
  | "talks"
  | "talk"
  | "talkNumber"
  | "talkTitle"
  | "talkSpeaker"
  | "talkSummary"
  | "facts"
  | "note"
>;

type Props = {
  classes?: AccordionClasses;
  content?: ContentClasses;
  headingLevel?: 3 | 4;
  onDark?: boolean;
  /** Filtra os workshops por data (ex.: "18 FEV"). */
  date?: string;
};

export const workshopGroups = Array.from(new Set(workshops.map((w) => w.date))).map((date) => ({
  date,
  phase: workshops.find((w) => w.date === date)!.phase,
}));

/** Painéis científicos (PDF, pp. 3–6) em accordion: moderação, comunicações, oradores e resumos. */
export function PanelAccordion({ classes, content: c = {}, headingLevel = 3, onDark }: Props) {
  return (
    <Accordion
      headingLevel={headingLevel}
      classes={classes}
      items={panels.map((p) => ({
        id: p.id,
        accent: onDark ? p.accent.onDark : p.accent.onLight,
        trigger: (
          <>
            <span className={c.triggerNumber}>
              <span className="sr-only">Painel </span>
              {p.number}
            </span>
            <span className={c.triggerTitle}>{p.title}</span>
            <span className={c.triggerTime}>{p.time}</span>
          </>
        ),
        content: (
          <>
            <p className={c.question}>{p.question}</p>
            <p className={c.moderators}>
              <span className={c.metaLabel}>Moderação</span> {p.moderators.join(" · ")}
            </p>
            <ol role="list" className={c.talks}>
              {p.talks.map((t) => (
                <li key={t.number} className={c.talk}>
                  <span className={c.talkNumber} aria-hidden="true">
                    {t.number}
                  </span>
                  <span className={c.talkTitle}>{t.title}</span>
                  <span className={c.talkSpeaker}>{t.speaker}</span>
                  <span className={c.talkSummary}>{t.summary}</span>
                </li>
              ))}
            </ol>
          </>
        ),
      }))}
    />
  );
}

/** Workshops pré e pós-congresso (PDF, p. 8). Detalhes adicionais ficam no painel expansível. */
export function WorkshopAccordion({ classes, content: c = {}, headingLevel = 3, date }: Props) {
  return (
    <Accordion
      headingLevel={headingLevel}
      classes={classes}
      items={workshops.filter((w) => !date || w.date === date).map((w) => ({
        id: w.id,
        trigger: (
          <>
            <span className={c.triggerTime}>
              {w.date} · {w.time}
            </span>
            <span className={c.triggerTitle}>{w.title}</span>
            <span className={c.triggerMeta}>{w.phase}</span>
          </>
        ),
        content: (
          <>
            <dl className={c.facts}>
              <div>
                <dt>Data</dt>
                <dd>
                  {w.date} — {w.phase}
                </dd>
              </div>
              <div>
                <dt>Horário</dt>
                <dd>{w.time}</dd>
              </div>
              <div>
                <dt>Preço</dt>
                <dd>{w.price}</dd>
              </div>
              {w.capacity && (
                <div>
                  <dt>Vagas</dt>
                  <dd>{w.capacity}</dd>
                </div>
              )}
              <div>
                <dt>Local</dt>
                <dd>{w.location}</dd>
              </div>
            </dl>
            <p className={c.note}>{event.fees.note}</p>
            <p className={c.note}>
              Formadores e descrição: <span className="ph-tag">{workshopDetailsPlaceholder}</span>
            </p>
          </>
        ),
      }))}
    />
  );
}
