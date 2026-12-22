import Image from "next/image";
import { BLayout } from "./BLayout";
import { CopyIban } from "@/components/shared/CopyIban";
import { EventName } from "@/components/shared/EventName";
import { ExternalCta } from "@/components/shared/ExternalCta";
import { Value } from "@/components/shared/Placeholder";
import { PanelAccordion, WorkshopAccordion, workshopGroups } from "@/components/shared/ProgramAccordions";
import { event, organization, panelById, panels, plenaries, schedule, workshops } from "@/content/event";
import { copy, forms, payment } from "@/content/forms";
import { anchors } from "@/content/site";
import s from "./conceptB.module.css";

function EventSection() {
  const stats = [
    { value: panels.length, label: "painéis científicos" },
    { value: plenaries.length, label: "sessões plenárias" },
    { value: workshops.length, label: "workshops" },
  ];
  return (
    <section id={anchors.event} className={s.event} aria-labelledby="b-event-title">
      <div className={s.eventHead}>
        <p className={s.tagLight}>Evento</p>
        <h1 id="b-event-title" className={s.eventTitle}>
          <EventName dotsClassName={s.dots} />
        </h1>
        <p className={s.eventEdition}>{event.edition}</p>
      </div>

      <div className={s.eventGrid}>
        <div className={s.eventImage}>
          <Image
            src={event.image.knot.src}
            width={event.image.knot.width}
            height={event.image.knot.height}
            alt={event.image.alt}
            sizes="(min-width: 960px) 58vw, 100vw"
          />
        </div>
        <dl className={s.eventFacts}>
          <div className={s.factTile}>
            <dt>Data</dt>
            <dd className={s.factBig}>{event.dateShort}</dd>
          </div>
          <div className={s.factTile}>
            <dt>Horário</dt>
            <dd className={s.factBig}>{event.hours}</dd>
          </div>
          <div className={s.factTile}>
            <dt>Local</dt>
            <dd>{event.venue}</dd>
          </div>
          <div className={s.factTile}>
            <dt>Workshops</dt>
            <dd>{event.workshopsLabel}</dd>
          </div>
        </dl>
        <p className={s.eventTagline} lang="en">
          {event.tagline.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </p>
        <ul role="list" className={s.eventStats}>
          {stats.map((st) => (
            <li key={st.label}>
              <span className={s.statValue}>{st.value}</span>
              <span>{st.label}</span>
            </li>
          ))}
        </ul>
        <div className={s.eventCta}>
          <p>Organização: {event.poweredBy}</p>
          <a href={`#${anchors.registration}`} className={s.btnRed}>
            Inscreve-te no Intensivamente
          </a>
          <a href={`#${anchors.program}`} className={s.btnOutlineLight}>
            Ver programa completo
          </a>
        </div>
      </div>

      <dl className={s.eventPending}>
        <div>
          <dt>Descrição</dt>
          <dd>
            <Value value={event.description} />
          </dd>
        </div>
        <div>
          <dt>Objetivos</dt>
          <dd>
            <Value value={event.objectives} />
          </dd>
        </div>
        <div>
          <dt>Público-alvo</dt>
          <dd>
            <Value value={event.targetAudience} />
          </dd>
        </div>
      </dl>
    </section>
  );
}

const accClasses = {
  root: s.acc,
  item: s.accItem,
  heading: s.accHeading,
  trigger: s.accTrigger,
  icon: s.accIcon,
  panel: s.accPanel,
};

function ProgramSection() {
  const [humanFactor, finalDecision] = plenaries;
  return (
    <section id={anchors.program} className={s.program} aria-labelledby="b-program-title">
      <div className={s.sectionHead}>
        <h2 id="b-program-title" className={s.h2}>
          Programa e workshops
        </h2>
        <p className={s.sectionLead}>
          {event.dateLabel} · {event.venue}.
        </p>
        <a href={event.programPdf.url} className={s.btnOutline} download>
          Descarregar programa em PDF
        </a>
      </div>

      <div className={s.programGrid}>
        <div className={s.scheduleBlock}>
          <h3 className={s.blockHeading}>Programa científico</h3>
          <ol role="list" className={s.schedule}>
            {schedule.map((item) => {
              const panel = panelById(item.panelId);
              return (
                <li
                  key={item.time}
                  className={s.scheduleRow}
                  data-kind={item.kind}
                  style={panel ? ({ "--accent": panel.accent.onLight } as React.CSSProperties) : undefined}
                >
                  <span className={s.scheduleTime}>{item.time}</span>
                  <span className={s.scheduleLabel}>
                    {panel ? (
                      <a href={`#${panel.id}`}>
                        <span className={s.schedulePanelNo}>{panel.number}</span>
                        {item.label}
                      </a>
                    ) : (
                      item.label
                    )}
                    {item.detail && <span className={s.scheduleDetail}>{item.detail}</span>}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className={s.panelsBlock}>
          <h3 className={s.blockHeading}>Painéis</h3>
          <PanelAccordion
            headingLevel={4}
            classes={accClasses}
            content={{
              triggerNumber: s.accNo,
              triggerTitle: s.accTitle,
              triggerTime: s.accTime,
              question: s.panelQuestion,
              metaLabel: s.metaLabel,
              moderators: s.panelModerators,
              talks: s.talks,
              talk: s.talk,
              talkNumber: s.talkNo,
              talkTitle: s.talkTitle,
              talkSpeaker: s.talkSpeaker,
              talkSummary: s.talkSummary,
            }}
          />

          <h3 className={s.blockHeading}>Sessões plenárias</h3>
          <div className={s.plenaries}>
            <article className={s.plenaryMain}>
              <p className={s.plenaryMeta}>
                {humanFactor.kind} · {humanFactor.time}
              </p>
              <h4 className={s.plenaryTitle}>{humanFactor.title}</h4>
              <p className={s.plenarySub} lang="en">
                {humanFactor.subtitle}
              </p>
              <p>{humanFactor.description}</p>
              <p className={s.plenarySpeaker}>{humanFactor.speaker}</p>
              <ol className={s.plenaryQuestions}>
                {humanFactor.questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
            </article>
            <article className={s.plenaryAlt}>
              <p className={s.plenaryMeta}>{finalDecision.time}</p>
              <h4 className={s.plenaryTitle}>{finalDecision.title}</h4>
              <p className={s.plenarySub}>{finalDecision.subtitle}</p>
              <p>{finalDecision.description}</p>
            </article>
          </div>
        </div>
      </div>

      <div className={s.workshops}>
        <div className={s.workshopsHead}>
          <h3 className={s.blockHeading}>Workshops · {event.workshopsRange}</h3>
          <p>{event.fees.note}</p>
        </div>
        <div className={s.workshopCols}>
          {workshopGroups.map((g) => (
            <div key={g.date} className={s.workshopCol}>
              <p className={s.workshopColHead}>
                <span>{g.date}</span> {g.phase}
              </p>
              <WorkshopAccordion
                date={g.date}
                headingLevel={4}
                classes={accClasses}
                content={{
                  triggerTime: s.wsTime,
                  triggerTitle: s.wsTitle,
                  triggerMeta: s.srOnly,
                  facts: s.facts,
                  note: s.note,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className={s.committees}>
        <h2 className={s.blockHeading}>Organização</h2>
        <div className={s.committeeGrid}>
          <div>
            <h3 className={s.metaLabel}>Presidente</h3>
            <p className={s.committeeLead}>{organization.president}</p>
            <h3 className={s.metaLabel}>Organização</h3>
            <ul role="list">
              {organization.organizers.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={s.metaLabel}>Comissão Científica</h3>
            <ul role="list" className={s.nameCols}>
              {organization.scientificCommittee.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={s.metaLabel}>Comissão Organizadora</h3>
            <ul role="list" className={s.nameCols}>
              {organization.organizingCommittee.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function RegistrationSection() {
  return (
    <section id={anchors.registration} className={s.registration} aria-labelledby="b-reg-title">
      <div className={s.sectionHead}>
        <h2 id="b-reg-title" className={s.h2}>
          Inscrição e pagamento
        </h2>
        <p className={s.sectionLead}>{copy.registrationIntro}</p>
      </div>
      <div className={s.regGrid}>
        <div className={s.feesModule}>
          <h3 className={s.moduleTitle}>
            {event.fees.title} · {event.fees.date}
          </h3>
          <ul role="list" className={s.fees}>
            {event.fees.items.map((f) => (
              <li key={f.label}>
                <span className={s.feePrice}>{f.price}</span>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
          <p className={s.feesNote}>{event.fees.note}</p>
        </div>
        <div className={s.formModule}>
          <span className={s.step} aria-hidden="true">
            1
          </span>
          <h3 className={s.moduleTitle}>Preenche o formulário</h3>
          <p>O formulário abre numa nova janela, no Google Forms.</p>
          <ExternalCta href={forms.event.url} className={s.btnRed} description={forms.event.description}>
            {forms.event.label}
          </ExternalCta>
        </div>
        <div className={s.payModule}>
          <span className={s.step} aria-hidden="true">
            2
          </span>
          <h3 className={s.moduleTitle}>Efetua a {payment.method.toLowerCase()}</h3>
          <dl className={s.payList}>
            <div>
              <dt>IBAN</dt>
              <dd className={s.iban}>
                <Value value={payment.iban} />
              </dd>
            </div>
            <div>
              <dt>Titular</dt>
              <dd>
                <Value value={payment.accountHolder} />
              </dd>
            </div>
            <div>
              <dt>Instruções</dt>
              <dd>
                <Value value={payment.instructions} />
              </dd>
            </div>
          </dl>
          <CopyIban iban={payment.iban} classes={{ button: s.copyBtn, status: s.copyStatus }} />
        </div>
      </div>
    </section>
  );
}

export function EventPageB() {
  return (
    <BLayout>
      <EventSection />
      <ProgramSection />
      <RegistrationSection />
    </BLayout>
  );
}
