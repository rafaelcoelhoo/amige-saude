import Image from "next/image";
import Link from "next/link";
import { BLayout } from "./BLayout";
import { EventName } from "@/components/shared/EventName";
import { ExternalCta } from "@/components/shared/ExternalCta";
import { SponsorGroups } from "@/components/shared/SponsorGroups";
import { event, memberFeeFact } from "@/content/event";
import { copy, forms } from "@/content/forms";
import { mission, values, vision } from "@/content/institutional";
import { photos } from "@/content/media";
import { membershipPage } from "@/content/membership";
import { anchors, association, siteRoutes } from "@/content/site";
import { visibleSponsorCategories } from "@/content/sponsors";
import s from "./conceptB.module.css";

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
          <Link href={siteRoutes.event} className={s.btnRed}>
            Conhece o Intensivamente
          </Link>
          <a href={`#${anchors.membership}`} className={s.btnOutline}>
            Seja nosso sócio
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
        {/* <span className={s.heroAiTag}>Imagem ilustrativa · gerada por IA</span> */}
        <Link href={siteRoutes.event} className={s.heroEvent}>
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
        </Link>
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
          <figcaption className={s.caption}>Imagem ilustrativa · gerada por IA</figcaption>
        </figure>
      </div>
    </section>
  );
}

function EventTeaser() {
  return (
    <section id={anchors.event} className={s.event} aria-labelledby="b-event-title">
      <div className={s.eventHead}>
        <p className={s.tagLight}>Evento em destaque</p>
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
        <p className={`${s.eventTagline} ${s.teaserTagline}`} lang="en">
          {event.tagline.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </p>
        <div className={`${s.eventCta} ${s.teaserCta}`}>
          <Link href={siteRoutes.event} className={s.btnRed}>
            Conhece o Intensivamente
          </Link>
          <Link href={`${siteRoutes.event}#${anchors.registration}`} className={s.btnOutlineLight}>
            Inscreve-te no Intensivamente
          </Link>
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
        <p className={s.memberFact}>{memberFeeFact}</p>
        <div className={s.ctaRow}>
          <ExternalCta href={forms.membership.url} className={s.btnWhite} description={forms.membership.description}>
            {forms.membership.label}
          </ExternalCta>
          <Link href={membershipPage.href} className={s.btnOutlineLight}>
            Saber mais
            <span className="sr-only"> sobre ser sócio da AMIGE</span>
          </Link>
        </div>
      </div>
      <figure className={s.memberFigure}>
        <Image
          src={photos.closeness.src}
          width={photos.closeness.width}
          height={photos.closeness.height}
          alt={photos.closeness.alt}
          sizes="(min-width: 960px) 45vw, 100vw"
        />
        <figcaption className={s.captionLight}>Imagem ilustrativa · gerada por IA</figcaption>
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
    <BLayout>
      <HeroSection />
      <MissionSection />
      <EventTeaser />
      <MembershipSection />
      <VisionValuesSection />
      <SponsorsSection />
    </BLayout>
  );
}
