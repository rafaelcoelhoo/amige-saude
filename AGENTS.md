<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Projeto AMIGE — notas

- Website estático (Next.js 16 App Router, `output: "export"`, `trailingSlash: true`). Sem backend, API routes, Server Actions, analytics ou cookies.
- Comandos: `npm run dev` (desenvolvimento), `npm run build` (gera `out/`), `npm run typecheck`.
- Conteúdo centralizado em `src/content/` (textos oficiais em `institutional.ts` e `governance.ts` — não reescrever). Placeholders em `src/content/placeholders.ts`; valores `[ASSIM]` são sinalizados automaticamente na UI.
- Fonte do evento: PDF "Intensivamente_2027.pdf" (programa provisório) → `src/content/event.ts`. Nome oficial do evento: "Intensivamente".
- Conceitos visuais em `src/concepts/{a,b,c}/` (um TSX + um CSS Module cada); componentes partilhados (Accordion, CopyIban, AnchorNav, ExternalCta, SiteFooter, SponsorGroups…) em `src/components/shared/`, estilizados via props `classes`.
- CSS Modules exigem seletores "puros" (com classe local); regras globais vão para `src/styles/globals.css`.
- Logótipo oficial: `public/brand/amige-logo.png` — não alterar; em fundos escuros usar sobre área branca.
- Paleta: navy `#0E4269`, vermelho logo `#E63336` (só grafismos/áreas grandes), vermelho texto/botões `#C8232C` (AA), azul `#3888B3`.
