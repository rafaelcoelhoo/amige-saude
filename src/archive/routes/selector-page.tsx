import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/shared/Logo";
import { concepts } from "@/content/concepts";
import { association } from "@/content/site";
import { barlow, barlowCondensed } from "@/styles/fonts";
import s from "./selector.module.css";

export default function ConceptSelector() {
  return (
    <div className={`${s.root} ${barlow.variable} ${barlowCondensed.variable}`}>
      <header className={s.header}>
        <Logo className={s.logo} priority />
        <p className={s.phase}>Fase 1 · Conceitos visuais para aprovação</p>
      </header>
      <main id="conteudo" tabIndex={-1} className={s.main}>
        <div className={s.intro}>
          <h1 className={s.title}>Website {association.shortName}: três conceitos visuais</h1>
          <p className={s.lead}>
            Três propostas completas com os mesmos conteúdos e funcionalidades. Muda apenas a abordagem visual e a
            composição. Escolhe um conceito para ver a homepage completa.
          </p>
        </div>
        <ul role="list" className={s.grid}>
          {concepts.map((c) => (
            <li key={c.id} className={s.card}>
              <Link href={c.href} className={s.previewLink} tabIndex={-1} aria-hidden="true">
                <Image
                  src={c.preview.src}
                  width={c.preview.width}
                  height={c.preview.height}
                  alt=""
                  className={s.preview}
                  sizes="(min-width: 1000px) 33vw, 100vw"
                />
              </Link>
              <div className={s.cardBody}>
                <p className={s.letter} aria-hidden="true">
                  {c.letter}
                </p>
                <h2 className={s.cardTitle}>
                  <span className="sr-only">Conceito {c.letter}: </span>
                  {c.name}
                </h2>
                <p className={s.summary}>{c.summary}</p>
                <ul className={s.traits}>
                  {c.traits.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className={s.swatches} aria-hidden="true">
                  {c.swatches.map((sw) => (
                    <span key={sw} style={{ background: sw }} />
                  ))}
                </div>
                <Link href={c.href} className={s.cta}>
                  Ver conceito {c.letter} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <p className={s.more}>
          Página partilhada: <Link href="/orgaos-sociais/">Órgãos Sociais</Link>
        </p>
      </main>
    </div>
  );
}
