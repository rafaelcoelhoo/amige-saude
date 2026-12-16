import Image from "next/image";
import { AnchorNav } from "@/components/shared/AnchorNav";
import { CopyIban } from "@/components/shared/CopyIban";
import { EventName } from "@/components/shared/EventName";
import { ExternalCta } from "@/components/shared/ExternalCta";
import { Highlight } from "@/components/shared/Highlight";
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
import { archivo } from "@/styles/fonts";
import s from "./conceptC.module.css";

function Header() {
  return (
    <header className={s.header}>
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
    </header>
  );
}

function HeroSection() {
  return (
    <section className={s.hero} aria-labelledby="c-hero-title">
      <div className={s.heroTop}>
        <h1 id="c-hero-title" className={s.heroTitle}>
          Associação de Medicina Intensiva de Gaia e Espinho
        </h1>
        <div className={s.heroAside}>
          <p className={s.heroIntro}>{association.intro}</p>
          <div className={s.ctaRow}>
            <a href={`#${anchors.event}`} className={s.btnRed}>
              Conhece o Intensivamente
            </a>
            <a href={`#${anchors.membership}`} className={s.btnGhost}>
              Sê nosso sócio
            </a>
          </div>
        </div>
      </div>

      <a href={`#${anchors.event}`} className={s.heroEvent}>
        <span className={s.heroKnot}>
          <Image
            src={event.image.knot.src}
            width={event.image.knot.width}
            height={event.image.knot.height}
            alt=""
            priority
            sizes="100vw"
          />
        </span>
        <span className={s.heroWord}>
          <EventName dotsClassName={s.dots} />
        </span>
        <span className={s.heroEventMeta}>
          <span className={s.heroDate}>{event.dateShort}</span>
          <span>{event.venue}</span>
          <span className={s.heroEventCta}>
            Ver evento <span aria-hidden="true">↓</span>
          </span>
        </span>
      </a>
    </section>
  );
}

function MissionSection() {
  return (
    <section id={anchors.mission} className={s.mission} aria-labelledby="c-mission-title">
      <h2 id="c-mission-title" className={s.label}>
        {mission.title}
      </h2>
      <p className={s.missionText}>
        <Highlight
          text={mission.text}
          terms={["formação", "investigação", "partilha de conhecimento"]}
          className={s.mark}
        />
      </p>
    </section>
  );
}

function EventSection() {
  return (
    <section id={anchors.event} className={s.event} aria-labelledby="c-event-title">
      <div className={s.eventGrid}>
        <div className={s.eventDate} aria-hidden="true">
          <span className={s.eventDay}>{event.dayNumber}</span>
          <span className={s.eventMonth}>{event.monthYear}</span>
        </div>
        <div className={s.eventBody}>
          <p className={s.labelDark}>Evento · {event.status}</p>
          <h2 id="c-event-title" className={s.eventTitle}>
            <EventName dotsClassName={s.dots} />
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
          <div className={s.ctaRow}>
            <a href={`#${anchors.registration}`} className={s.btnRed}>
              Inscreve-te no Intensivamente
            </a>
            <a href={`#${anchors.program}`} className={s.btnGhost}>
              Ver o programa
            </a>
          </div>
          <dl className={s.pending}>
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
        <figure className={s.poster}>
          <Image
            src={event.image.poster.src}
            width={event.image.poster.width}
            height={event.image.poster.height}
            alt={`Cartaz do ${event.name}: ${event.edition}, ${event.dateLabel}, ${event.venue}.`}
            sizes="(min-width: 1100px) 26vw, 70vw"
          />
        </figure>
      </div>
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
    <>
      <section id={anchors.program} className={s.program} aria-labelledby="c-program-title">
        <div className={s.programHead}>
          <h2 id="c-program-title" className={s.bigTitle}>
            Programa
            <span> e workshops</span>
          </h2>
          <div className={s.programHeadMeta}>
            <p className={s.statusChip}>{event.status}</p>
            <p>
              {event.dateShort} · {event.venue}
            </p>
            <a href={event.programPdf.url} className={s.linkLight} download>
              Descarregar programa <span className="sr-only">provisório</span> (PDF, {event.programPdf.size})
            </a>
          </div>
        </div>

        <div className={s.programGrid}>
          <div>
            <h3 className={s.subTitle}>Cronograma</h3>
            <ol role="list" className={s.timeline}>
              {schedule.map((item) => {
                const panel = panelById(item.panelId);
                return (
                  <li
                    key={item.time}
                    className={s.tlItem}
                    data-kind={item.kind}
                    style={panel ? ({ "--accent": panel.accent.onDark } as React.CSSProperties) : undefined}
                  >
                    <span className={s.tlTime}>{item.time}</span>
                    <span className={s.tlLabel}>
                      {panel ? (
                        <a href={`#${panel.id}`}>
                          <span className={s.tlPanelNo}>{panel.number}</span> {item.label}
                        </a>
                      ) : (
                        item.label
                      )}
                      {item.detail && <span className={s.tlDetail}>{item.detail}</span>}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          <div>
            <h3 className={s.subTitle}>Painéis</h3>
            <PanelAccordion
              onDark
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
          </div>
        </div>

        <h3 className={s.subTitle}>Sessões plenárias</h3>
        <div className={s.plenaries}>
          <article className={s.keynote}>
            <p className={s.plenaryMeta}>
              {humanFactor.kind} · {humanFactor.time}
            </p>
            <h4 className={s.keynoteTitle}>{humanFactor.title}</h4>
            <p className={s.keynoteSub} lang="en">
              {humanFactor.subtitle}
            </p>
            <p>{humanFactor.description}</p>
            <p className={s.keynoteSpeaker}>{humanFactor.speaker}</p>
            <ol role="list" className={s.keynoteQuestions}>
              {humanFactor.questions.map((q, i) => (
                <li key={q}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {q}
                </li>
              ))}
            </ol>
          </article>
          <article className={s.finalDecision}>
            <p className={s.plenaryMeta}>{finalDecision.time}</p>
            <h4 className={s.keynoteTitle}>{finalDecision.title}</h4>
            <p className={s.keynoteSub}>{finalDecision.subtitle}</p>
            <p>{finalDecision.description}</p>
          </article>
        </div>
      </section>

      <section className={s.workshops} aria-labelledby="c-workshops-title">
        <div className={s.workshopsHead}>
          <h2 id="c-workshops-title" className={s.bigTitleDark}>
            Workshops
          </h2>
          <p className={s.workshopsLead}>
            {event.workshopsLabel}. {event.fees.note}
          </p>
        </div>
        {workshopGroups.map((g) => (
          <div key={g.date} className={s.wsGroup}>
            <h3 className={s.wsGroupTitle}>
              <span>{g.date}</span> {g.phase}
            </h3>
            <WorkshopAccordion
              date={g.date}
              headingLevel={4}
              classes={{ ...accClasses, root: s.wsAcc, item: s.wsItem, trigger: s.wsTrigger, panel: s.wsPanel }}
              content={{
                triggerTime: s.wsTime,
                triggerTitle: s.wsTitle,
                triggerMeta: s.wsPhase,
                facts: s.facts,
                note: s.note,
              }}
            />
          </div>
        ))}

        <div className={s.org}>
          <h3 className={s.wsGroupTitle}>Organização</h3>
          <div className={s.orgGrid}>
            <div>
              <p className={s.orgLabel}>Presidente</p>
              <p className={s.orgLead}>{organization.president}</p>
              <p className={s.orgLabel}>Organização</p>
              <ul role="list">
                {organization.organizers.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className={s.orgLabel}>Comissão Científica</p>
              <ul role="list" className={s.orgNames}>
                {organization.scientificCommittee.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className={s.orgLabel}>Comissão Organizadora</p>
              <ul role="list" className={s.orgNames}>
                {organization.organizingCommittee.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function RegistrationSection() {
  return (
    <section id={anchors.registration} className={s.registration} aria-labelledby="c-reg-title">
      <div className={s.regMain}>
        <h2 id="c-reg-title" className={s.bigTitleDark}>
          Inscrição
          <span> e pagamento</span>
        </h2>
        <p className={s.regLead}>{copy.registrationIntro}</p>
        <ul role="list" className={s.prices} aria-label={`${event.fees.title} (${event.fees.date})`}>
          {event.fees.items.map((f, i) => (
            <li key={f.label} data-index={i}>
              <span className={s.price}>{f.price}</span>
              <span className={s.priceLabel}>{f.label}</span>
            </li>
          ))}
        </ul>
        <p className={s.note}>{event.fees.note}</p>
        <ExternalCta href={forms.event.url} className={s.btnRedLg} description={forms.event.description}>
          {forms.event.label}
        </ExternalCta>
      </div>
      <div className={s.payBox}>
        <h3 className={s.payTitle}>{payment.method}</h3>
        <dl className={s.payList}>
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
    <section id={anchors.membership} className={s.membership} aria-labelledby="c-member-title">
      <div className={s.memberBody}>
        <p className={s.labelOnRed}>Adesão de sócios</p>
        <h2 id="c-member-title" className={s.memberTitle}>
          Junta-te à AMIGE
        </h2>
        <p className={s.memberLead}>{copy.membershipIntro}</p>
        <p>{copy.membershipHow}</p>
        <p className={s.memberFact}>{memberFeeFact}</p>
        <ExternalCta href={forms.membership.url} className={s.btnWhite} description={forms.membership.description}>
          {forms.membership.label}
        </ExternalCta>
      </div>
      <figure className={s.memberFigure}>
        <span className={s.memberRing}>
          <Image
            src={photos.closeness.src}
            width={photos.closeness.width}
            height={photos.closeness.height}
            alt={photos.closeness.alt}
            sizes="(min-width: 900px) 36vw, 80vw"
          />
        </span>
        <figcaption className={s.captionOnRed}>Fotografia ilustrativa · {photos.closeness.credit}</figcaption>
      </figure>
    </section>
  );
}

function VisionValuesSection() {
  return (
    <section id={anchors.values} className={s.visionValues} aria-labelledby="c-vision-title">
      <div className={s.vision}>
        <h2 id="c-vision-title" className={s.label}>
          {vision.title}
        </h2>
        <p className={s.visionText}>{vision.text}</p>
      </div>
      <h2 className={s.bigTitleDark}>{values.title}</h2>
      <ol role="list" className={s.valueList}>
        {values.items.map((v, i) => (
          <li key={v.title} className={s.valueRow} data-index={i % 3}>
            <span className={s.valueNo} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={s.valueTitle}>{v.title}</h3>
            <p className={s.valueText}>{v.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function SponsorsSection() {
  if (visibleSponsorCategories.length === 0) return null;
  return (
    <section id={anchors.sponsors} className={s.sponsors} aria-labelledby="c-sponsors-title">
      <h2 id="c-sponsors-title" className={s.label}>
        Com o apoio de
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

export function ConceptC() {
  return (
    <div className={`${s.root} ${archivo.variable}`}>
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
        homeHref="/concept-c/"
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
