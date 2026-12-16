import Image from "next/image";
import Link from "next/link";
import { AnchorNav } from "@/components/shared/AnchorNav";
import { CopyIban } from "@/components/shared/CopyIban";
import { EventName } from "@/components/shared/EventName";
import { ExternalCta } from "@/components/shared/ExternalCta";
import { Logo } from "@/components/shared/Logo";
import { Value } from "@/components/shared/Placeholder";
import { PanelAccordion, WorkshopAccordion, workshopGroups } from "@/components/shared/ProgramAccordions";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { SponsorGroups } from "@/components/shared/SponsorGroups";
import {
  event,
  memberFeeFact,
  organization,
  panelById,
  panels,
  plenaries,
  schedule,
  workshops,
} from "@/content/event";
import { copy, forms, payment } from "@/content/forms";
import { mission, values, vision } from "@/content/institutional";
import { photos } from "@/content/media";
import { anchors, association } from "@/content/site";
import { visibleSponsorCategories } from "@/content/sponsors";
import { barlow, barlowCondensed } from "@/styles/fonts";
import s from "./conceptB.module.css";

function Header() {
  return (
    <header className={s.header}>
      <div className={s.utility}>
        <p>Associação sem fins lucrativos · NIPC {association.nipc}</p>
        <ul role="list" className={s.utilityLinks}>
          <li>
            <a href={`mailto:${association.email}`}>{association.email}</a>
          </li>
          <li>
            <Link href="/orgaos-sociais/">Órgãos Sociais</Link>
          </li>
        </ul>
      </div>
      <div className={s.headerBar}>
        <a href="#conteudo" className={s.brandLink}>
          <Logo className={s.headerLogo} priority />
        </a>
        <AnchorNav
          classes={{ nav: s.nav, toggle: s.navToggle, list: s.navList, link: s.navLink, cta: s.navCtaItem }}
          cta={
            <a href={`#${anchors.membership}`} className={s.btnRed}>
              Sê nosso sócio
            </a>
          }
        />
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className={s.hero} aria-labelledby="b-hero-title">
      <div className={s.heroText}>
        <p className={s.tag}>Medicina intensiva · Gaia e Espinho</p>
        <h1 id="b-hero-title" className={s.heroTitle}>
          Associação de Medicina Intensiva de <span>Gaia e Espinho</span>
        </h1>
        <p className={s.heroIntro}>{association.intro}</p>
        <div className={s.ctaRow}>
          <a href={`#${anchors.event}`} className={s.btnRed}>
            Conhece o Intensivamente
          </a>
          <a href={`#${anchors.membership}`} className={s.btnOutline}>
            Sê nosso sócio
          </a>
        </div>
      </div>
      <div className={s.heroMedia}>
        <Image
          src={photos.simulation.src}
          width={photos.simulation.width}
          height={photos.simulation.height}
          alt={photos.simulation.alt}
          priority
          sizes="(min-width: 960px) 50vw, 100vw"
        />
        <a href={`#${anchors.event}`} className={s.heroEvent}>
          <span className={s.heroEventTag}>Próximo evento</span>
          <span className={s.heroEventName}>
            <EventName dotsClassName={s.dots} />
          </span>
          <span className={s.heroEventMeta}>
            {event.dateLabel}
            <br />
            {event.venue}
          </span>
          <span className={s.heroEventArrow} aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </section>
  );
}

function MissionSection() {
  return (
    <section id={anchors.mission} className={s.mission} aria-labelledby="b-mission-title">
      <div className={s.missionLabel}>
        <h2 id="b-mission-title" className={s.blockTitle}>
          {mission.title}
        </h2>
      </div>
      <div className={s.missionBody}>
        <p className={s.missionText}>{mission.text}</p>
        <figure className={s.missionFigure}>
          <Image
            src={photos.groupLearning.src}
            width={photos.groupLearning.width}
            height={photos.groupLearning.height}
            alt={photos.groupLearning.alt}
            sizes="(min-width: 960px) 30vw, 100vw"
          />
          <figcaption className={s.caption}>Fotografia ilustrativa · {photos.groupLearning.credit}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function EventSection() {
  const stats = [
    { value: panels.length, label: "painéis científicos" },
    { value: plenaries.length, label: "sessões plenárias" },
    { value: workshops.length, label: "workshops" },
  ];
  return (
    <section id={anchors.event} className={s.event} aria-labelledby="b-event-title">
      <div className={s.eventHead}>
        <p className={s.tagLight}>Evento em destaque · {event.status}</p>
        <h2 id="b-event-title" className={s.eventTitle}>
          <EventName dotsClassName={s.dots} />
        </h2>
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
          {event.dateLabel} · {event.venue}. <strong>{event.status}.</strong>
        </p>
        <a href={event.programPdf.url} className={s.btnOutline} download>
          Descarregar programa <span className="sr-only">provisório</span> (PDF, {event.programPdf.size})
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
        <h3 className={s.blockHeading}>Organização</h3>
        <div className={s.committeeGrid}>
          <div>
            <p className={s.metaLabel}>Presidente</p>
            <p className={s.committeeLead}>{organization.president}</p>
            <p className={s.metaLabel}>Organização</p>
            <ul role="list">
              {organization.organizers.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className={s.metaLabel}>Comissão Científica</p>
            <ul role="list" className={s.nameCols}>
              {organization.scientificCommittee.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className={s.metaLabel}>Comissão Organizadora</p>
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

function MembershipSection() {
  return (
    <section id={anchors.membership} className={s.membership} aria-labelledby="b-member-title">
      <div className={s.memberBody}>
        <p className={s.tagOnRed}>Adesão de sócios</p>
        <h2 id="b-member-title" className={s.memberTitle}>
          Faz parte da AMIGE
        </h2>
        <p className={s.memberLead}>{copy.membershipIntro}</p>
        <p>{copy.membershipHow}</p>
        <p className={s.memberFact}>{memberFeeFact}</p>
        <ExternalCta href={forms.membership.url} className={s.btnWhite} description={forms.membership.description}>
          {forms.membership.label}
        </ExternalCta>
      </div>
      <figure className={s.memberFigure}>
        <Image
          src={photos.closeness.src}
          width={photos.closeness.width}
          height={photos.closeness.height}
          alt={photos.closeness.alt}
          sizes="(min-width: 960px) 45vw, 100vw"
        />
        <figcaption className={s.captionLight}>Fotografia ilustrativa · {photos.closeness.credit}</figcaption>
      </figure>
    </section>
  );
}

function VisionValuesSection() {
  return (
    <section id={anchors.values} className={s.visionValues} aria-labelledby="b-vision-title">
      <div className={s.vision}>
        <h2 id="b-vision-title" className={s.blockTitle}>
          {vision.title}
        </h2>
        <p className={s.visionText}>{vision.text}</p>
      </div>
      <h2 className={s.h2}>{values.title}</h2>
      <ol role="list" className={s.valueGrid}>
        {values.items.map((v, i) => (
          <li key={v.title} className={s.valueModule} data-index={i}>
            <span className={s.valueNo} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={s.valueTitle}>{v.title}</h3>
            <p>{v.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function SponsorsSection() {
  if (visibleSponsorCategories.length === 0) return null;
  return (
    <section id={anchors.sponsors} className={s.sponsors} aria-labelledby="b-sponsors-title">
      <h2 id="b-sponsors-title" className={s.h2}>
        Parceiros e Patrocinadores
      </h2>
      <SponsorGroups
        classes={{
          root: s.sponsorGroups,
          group: s.sponsorGroup,
          title: s.sponsorTitle,
          grid: s.sponsorGrid,
          item: s.sponsorItem,
          logoBox: s.sponsorLogoBox,
          name: s.sponsorName,
          link: s.sponsorLink,
        }}
      />
    </section>
  );
}

export function ConceptB() {
  return (
    <div className={`${s.root} ${barlowCondensed.variable} ${barlow.variable}`}>
      <Header />
      <main id="conteudo" tabIndex={-1} className={s.main}>
        <HeroSection />
        <MissionSection />
        <EventSection />
        <ProgramSection />
        <RegistrationSection />
        <MembershipSection />
        <VisionValuesSection />
        <SponsorsSection />
      </main>
      <SiteFooter
        homeHref="/concept-b/"
        classes={{
          footer: s.footer,
          inner: s.footerInner,
          brand: s.footerBrand,
          logoPlate: s.footerLogoPlate,
          logo: s.footerLogo,
          name: s.footerName,
          nipc: s.footerNipc,
          contacts: s.footerContacts,
          nav: s.footerNav,
          navList: s.footerList,
          navLink: s.footerLink,
          bottom: s.footerBottom,
        }}
        contactClasses={{ group: s.footerGroup, label: s.footerLabel, list: s.footerList, link: s.footerLink }}
      />
    </div>
  );
}
