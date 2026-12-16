import Image from "next/image";
import { AnchorNav } from "@/components/shared/AnchorNav";
import { CopyIban } from "@/components/shared/CopyIban";
import { EventName } from "@/components/shared/EventName";
import { ExternalCta } from "@/components/shared/ExternalCta";
import { Logo } from "@/components/shared/Logo";
import { Value } from "@/components/shared/Placeholder";
import { PanelAccordion, WorkshopAccordion, workshopGroups } from "@/components/shared/ProgramAccordions";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { SponsorGroups } from "@/components/shared/SponsorGroups";
import { event, memberFeeFact, organization, panelById, plenaries, schedule } from "@/content/event";
import { copy, forms, payment } from "@/content/forms";
import { mission, values, vision } from "@/content/institutional";
import { photos } from "@/content/media";
import { anchors, association } from "@/content/site";
import { visibleSponsorCategories } from "@/content/sponsors";
import { fraunces, publicSans } from "@/styles/fonts";
import s from "./conceptA.module.css";

const roman = ["I", "II", "III", "IV", "V"];

function Header() {
  return (
    <header className={s.header}>
      <div className={s.headerInner}>
        <a href="#conteudo" className={s.brandLink}>
          <Logo className={s.headerLogo} priority />
        </a>
        <AnchorNav
          classes={{ nav: s.nav, toggle: s.navToggle, list: s.navList, link: s.navLink, cta: s.navCtaItem }}
          cta={
            <a href={`#${anchors.membership}`} className={s.navCta}>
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
    <section className={s.hero} aria-labelledby="a-hero-title">
      <div className={s.heroText}>
        <p className={s.kicker}>Medicina intensiva · Gaia e Espinho</p>
        <h1 id="a-hero-title" className={s.heroTitle}>
          Associação de <em>Medicina Intensiva</em> de Gaia e Espinho
        </h1>
        <p className={s.heroIntro}>{association.intro}</p>
        <div className={s.heroCtas}>
          <a href={`#${anchors.event}`} className={s.btnPrimary}>
            Conhece o Intensivamente
          </a>
          <a href={`#${anchors.membership}`} className={s.btnText}>
            Sê nosso sócio <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <figure className={s.heroFigure}>
        <Image
          src={photos.trainingSession.src}
          width={photos.trainingSession.width}
          height={photos.trainingSession.height}
          alt={photos.trainingSession.alt}
          priority
          sizes="(min-width: 960px) 50vw, 100vw"
          className={s.heroImg}
        />
        <figcaption className={s.caption}>Fotografia ilustrativa · {photos.trainingSession.credit}</figcaption>
      </figure>
      <a href={`#${anchors.event}`} className={s.heroEvent}>
        <span className={s.heroEventThumb}>
          <Image src={event.image.knot.src} width={event.image.knot.width} height={event.image.knot.height} alt="" />
        </span>
        <span className={s.heroEventBody}>
          <span className={s.heroEventLabel}>Em destaque</span>
          <span className={s.heroEventName}>
            <EventName dotsClassName={s.dots} />
          </span>
          <span className={s.heroEventMeta}>
            {event.dateLabel} · {event.venue}
          </span>
        </span>
        <span className={s.heroEventArrow} aria-hidden="true">
          →
        </span>
      </a>
    </section>
  );
}

function MissionSection() {
  return (
    <section id={anchors.mission} className={s.mission} aria-labelledby="a-mission-title">
      <div className={s.sectionHead}>
        <span className={s.sectionNo} aria-hidden="true">
          01
        </span>
        <h2 id="a-mission-title" className={s.labelHeading}>
          {mission.title}
        </h2>
      </div>
      <p className={s.missionText}>{mission.text}</p>
      <figure className={s.missionFigure}>
        <Image
          src={photos.groupLearning.src}
          width={photos.groupLearning.width}
          height={photos.groupLearning.height}
          alt={photos.groupLearning.alt}
          sizes="(min-width: 960px) 40vw, 100vw"
        />
        <figcaption className={s.caption}>Fotografia ilustrativa · {photos.groupLearning.credit}</figcaption>
      </figure>
    </section>
  );
}

function EventSection() {
  return (
    <section id={anchors.event} className={s.event} aria-labelledby="a-event-title">
      <div className={s.eventInner}>
        <div className={s.eventMedia}>
          <Image
            src={event.image.knot.src}
            width={event.image.knot.width}
            height={event.image.knot.height}
            alt={event.image.alt}
            sizes="(min-width: 960px) 55vw, 100vw"
          />
        </div>
        <div className={s.eventBody}>
          <p className={s.eventKicker}>
            <span className={s.sectionNoLight} aria-hidden="true">
              02
            </span>
            Evento · {event.status}
          </p>
          <h2 id="a-event-title" className={s.eventTitle}>
            <EventName dotsClassName={s.dotsCyan} />
          </h2>
          <p className={s.eventEdition}>{event.edition}</p>
          <p className={s.eventTagline} lang="en">
            {event.tagline.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
          <dl className={s.eventFacts}>
            <div>
              <dt>Data</dt>
              <dd>{event.dateLabel}</dd>
            </div>
            <div>
              <dt>Horário</dt>
              <dd>{event.hours}</dd>
            </div>
            <div>
              <dt>Local</dt>
              <dd>{event.venue}</dd>
            </div>
            <div>
              <dt>Workshops</dt>
              <dd>{event.workshopsLabel}</dd>
            </div>
            <div>
              <dt>Organização</dt>
              <dd>{event.poweredBy}</dd>
            </div>
          </dl>
          <div className={s.eventCtas}>
            <a href={`#${anchors.registration}`} className={s.btnLight}>
              Inscreve-te no Intensivamente
            </a>
            <a href={`#${anchors.program}`} className={s.btnTextLight}>
              Consultar o programa <span aria-hidden="true">↓</span>
            </a>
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
        </div>
      </div>
    </section>
  );
}

const accordionClasses = {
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
    <section id={anchors.program} className={s.program} aria-labelledby="a-program-title">
      <div className={s.programAside}>
        <div className={s.sectionHead}>
          <span className={s.sectionNo} aria-hidden="true">
            03
          </span>
          <h2 id="a-program-title" className={s.programTitle}>
            Programa e workshops
          </h2>
        </div>
        <p className={s.programMeta}>
          {event.dateShort} · {event.venue}
        </p>
        <p className={s.badge}>{event.status}</p>
        <a className={s.btnText} href={event.programPdf.url} download>
          Descarregar programa <span className="sr-only">provisório</span> (PDF, {event.programPdf.size})
        </a>
      </div>

      <div className={s.programMain}>
        <h3 className={s.subheading}>Programa científico · {event.dateShort}</h3>
        <ol role="list" className={s.schedule}>
          {schedule.map((item) => {
            const panel = panelById(item.panelId);
            return (
              <li key={item.time} className={s.scheduleRow} data-kind={item.kind}>
                <span className={s.scheduleTime}>{item.time}</span>
                <span className={s.scheduleLabel}>
                  {panel ? (
                    <a href={`#${panel.id}`} style={{ "--accent": panel.accent.onLight } as React.CSSProperties}>
                      <span className={s.schedulePanelNo}>Painel {panel.number}</span> {item.label}
                    </a>
                  ) : (
                    item.label
                  )}
                  {item.detail && <span className={s.scheduleDetail}> · {item.detail}</span>}
                </span>
              </li>
            );
          })}
        </ol>

        <h3 className={s.subheading}>Painéis</h3>
        <PanelAccordion
          headingLevel={4}
          classes={accordionClasses}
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

        <h3 className={s.subheading}>Sessões plenárias</h3>
        <div className={s.plenaries}>
          <article className={s.plenary}>
            <p className={s.plenaryMeta}>
              {humanFactor.time} · {humanFactor.kind}
            </p>
            <h4 className={s.plenaryTitle}>{humanFactor.title}</h4>
            <p className={s.plenarySubtitle} lang="en">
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
          <article className={s.plenary}>
            <p className={s.plenaryMeta}>{finalDecision.time}</p>
            <h4 className={s.plenaryTitle}>{finalDecision.title}</h4>
            <p className={s.plenarySubtitle}>{finalDecision.subtitle}</p>
            <p>{finalDecision.description}</p>
          </article>
        </div>

        <h3 className={s.subheading}>Workshops · {event.workshopsRange}</h3>
        <p className={s.programNote}>{event.fees.note}</p>
        {workshopGroups.map((g) => (
          <div key={g.date} className={s.workshopGroup}>
            <p className={s.workshopGroupLabel}>
              {g.date} — {g.phase}
            </p>
            <WorkshopAccordion
              date={g.date}
              headingLevel={4}
              classes={accordionClasses}
              content={{
                triggerTime: s.accTime,
                triggerTitle: s.accTitle,
                triggerMeta: s.srOnly,
                facts: s.facts,
                note: s.programNote,
              }}
            />
          </div>
        ))}

        <h3 className={s.subheading}>Organização</h3>
        <div className={s.committees}>
          <div>
            <p className={s.metaLabel}>Presidente</p>
            <p>{organization.president}</p>
            <p className={s.metaLabel}>Organização</p>
            <ul role="list">
              {organization.organizers.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className={s.metaLabel}>Comissão Científica</p>
            <ul role="list" className={s.nameList}>
              {organization.scientificCommittee.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className={s.metaLabel}>Comissão Organizadora</p>
            <ul role="list" className={s.nameList}>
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
    <section id={anchors.registration} className={s.registration} aria-labelledby="a-reg-title">
      <div className={s.regIntro}>
        <div className={s.sectionHead}>
          <span className={s.sectionNo} aria-hidden="true">
            04
          </span>
          <h2 id="a-reg-title" className={s.h2}>
            Inscrição e pagamento
          </h2>
        </div>
        <p className={s.lead}>{copy.registrationIntro}</p>
        <ul role="list" className={s.fees} aria-label={`${event.fees.title} (${event.fees.date})`}>
          {event.fees.items.map((f) => (
            <li key={f.label}>
              <span className={s.feePrice}>{f.price}</span>
              <span className={s.feeLabel}>{f.label}</span>
            </li>
          ))}
        </ul>
        <p className={s.programNote}>{event.fees.note}</p>
        <ExternalCta href={forms.event.url} className={s.btnPrimary} description={forms.event.description}>
          {forms.event.label}
        </ExternalCta>
      </div>
      <div className={s.payment}>
        <h3 className={s.paymentTitle}>Pagamento por {payment.method.toLowerCase()}</h3>
        <dl className={s.paymentList}>
          <div>
            <dt>IBAN</dt>
            <dd className={s.iban}>
              <Value value={payment.iban} />
            </dd>
          </div>
          <div>
            <dt>Titular da conta</dt>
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
    </section>
  );
}

function MembershipSection() {
  return (
    <section id={anchors.membership} className={s.membership} aria-labelledby="a-member-title">
      <figure className={s.memberFigure}>
        <Image
          src={photos.closeness.src}
          width={photos.closeness.width}
          height={photos.closeness.height}
          alt={photos.closeness.alt}
          sizes="(min-width: 960px) 50vw, 100vw"
        />
        <figcaption className={s.caption}>Fotografia ilustrativa · {photos.closeness.credit}</figcaption>
      </figure>
      <div className={s.memberBody}>
        <div className={s.sectionHead}>
          <span className={s.sectionNo} aria-hidden="true">
            05
          </span>
          <h2 id="a-member-title" className={s.h2}>
            Ser sócio da AMIGE
          </h2>
        </div>
        <p className={s.memberLead}>{copy.membershipIntro}</p>
        <p>{copy.membershipHow}</p>
        <p className={s.memberFact}>{memberFeeFact}</p>
        <ExternalCta href={forms.membership.url} className={s.btnPrimary} description={forms.membership.description}>
          {forms.membership.label}
        </ExternalCta>
      </div>
    </section>
  );
}

function VisionValuesSection() {
  return (
    <section id={anchors.values} className={s.visionValues} aria-labelledby="a-vision-title">
      <div className={s.vision}>
        <div className={s.sectionHead}>
          <span className={s.sectionNo} aria-hidden="true">
            06
          </span>
          <h2 id="a-vision-title" className={s.labelHeading}>
            {vision.title}
          </h2>
        </div>
        <p className={s.visionText}>{vision.text}</p>
      </div>
      <div className={s.values}>
        <h2 className={s.valuesTitle}>{values.title}</h2>
        <ol role="list" className={s.valueList}>
          {values.items.map((v, i) => (
            <li key={v.title} className={s.valueItem}>
              <span className={s.valueNo} aria-hidden="true">
                {roman[i]}
              </span>
              <h3 className={s.valueTitle}>{v.title}</h3>
              <p className={s.valueText}>{v.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function SponsorsSection() {
  if (visibleSponsorCategories.length === 0) return null;
  return (
    <section id={anchors.sponsors} className={s.sponsors} aria-labelledby="a-sponsors-title">
      <h2 id="a-sponsors-title" className={s.sponsorsTitle}>
        Com o apoio de
      </h2>
      <SponsorGroups
        classes={{
          root: s.sponsorGroups,
          group: s.sponsorGroup,
          title: s.sponsorGroupTitle,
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

export function ConceptA() {
  return (
    <div className={`${s.root} ${fraunces.variable} ${publicSans.variable}`}>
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
        homeHref="/concept-a/"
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
          navList: s.footerNavList,
          navLink: s.footerLink,
          bottom: s.footerBottom,
        }}
        contactClasses={{ group: s.footerGroup, label: s.footerLabel, list: s.footerList, link: s.footerLink }}
      />
    </div>
  );
}
