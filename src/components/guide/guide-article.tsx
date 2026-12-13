import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import { RichText } from "@/components/rich-text";
import { SocialLinks } from "@/components/socials";
import { BlockView } from "@/components/guide/blocks";
import {
  breadcrumbItems,
  formatDateFr,
  guideJsonLd,
  readingMinutes,
} from "@/components/guide/guide-seo";
import { getGuidePage, type GuidePage } from "@/content/comprendre";

export function GuideArticle({
  page,
  kicker,
  afterLead,
}: {
  page: GuidePage;
  kicker: string;
  afterLead?: ReactNode;
}) {
  const crumbs = breadcrumbItems(page);
  const related = page.related
    .map((p) => getGuidePage(p))
    .filter((p): p is GuidePage => Boolean(p));

  return (
    <article className="relative">
      <JsonLd data={guideJsonLd(page)} />

      {/* En-tête */}
      <header className="relative overflow-hidden border-b border-cream/10">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,144,47,0.18)_0%,rgba(138,59,28,0.10)_40%,transparent_70%)]"
        />
        <div className="relative mx-auto max-w-4xl px-5 pb-14 pt-32 sm:px-8 sm:pb-20 sm:pt-40">
          <nav aria-label="Fil d'Ariane">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-display text-[0.7rem] uppercase tracking-[0.2em] text-cream/45">
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden className="text-ochre/60">/</span>}
                  {i < crumbs.length - 1 ? (
                    <Link href={c.path as Route} className="transition hover:text-ochre">
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-cream/70">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <p className="mt-10 font-display text-xs uppercase tracking-[0.35em] text-ochre">
            {kicker}
          </p>
          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-cream sm:text-5xl sm:leading-[1.15]">
            {page.title}
          </h1>
          <div className="mt-8 h-px w-16 bg-ochre/60" />
          <p className="mt-8 text-lg leading-8 text-cream/90 sm:text-xl sm:leading-9">
            <RichText text={page.lead} />
          </p>
          <p className="mt-8 font-display text-[0.7rem] uppercase tracking-[0.2em] text-cream/45">
            Par l&apos;association Mémoire Gnawa · Mis à jour le{" "}
            <time dateTime={page.updated}>{formatDateFr(page.updated)}</time> ·{" "}
            {readingMinutes(page)} min de lecture
          </p>
        </div>
      </header>

      {afterLead}

      {/* Corps */}
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
        <div className="mx-auto w-full max-w-[44rem] lg:mx-0">
          {/* Sommaire mobile */}
          <details className="mb-10 rounded-lg border border-cream/15 p-5 lg:hidden">
            <summary className="cursor-pointer font-display text-xs uppercase tracking-[0.25em] text-ochre">
              Sommaire
            </summary>
            <TocList page={page} />
          </details>

          {page.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-8 pb-12">
              <h2 className="font-serif text-2xl font-bold leading-snug text-cream sm:text-3xl">
                {section.title}
              </h2>
              {section.blocks.map((block, i) => (
                <BlockView key={i} block={block} />
              ))}
            </section>
          ))}

          {/* FAQ */}
          {page.faq.length > 0 && (
            <section id="faq" className="scroll-mt-8 pb-12">
              <h2 className="font-serif text-2xl font-bold leading-snug text-cream sm:text-3xl">
                Questions fréquentes
              </h2>
              <div className="mt-6 divide-y divide-cream/10 border-y border-cream/10">
                {page.faq.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-semibold text-cream [&::-webkit-details-marker]:hidden">
                      <h3>{f.q}</h3>
                      <span
                        aria-hidden
                        className="mt-0.5 font-display text-xl leading-none text-ochre transition group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 leading-7 text-cream/75">
                      <RichText text={f.a} />
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Vivre l'expérience */}
          <aside className="relative overflow-hidden rounded-xl border border-ochre/30 bg-gradient-to-br from-ember/25 via-ink to-ink p-8 text-center sm:p-10">
            <p className="font-display text-xs uppercase tracking-[0.35em] text-ochre">
              Vivre l&apos;expérience
            </p>
            <p className="mt-5 font-serif text-2xl leading-snug sm:text-3xl">
              Gnawa ne s&apos;écoute pas…
              <br />
              <span className="font-bold text-ochre">Gnawa se vit.</span>
            </p>
            <p className="mx-auto mt-5 max-w-md leading-7 text-cream/75">
              L&apos;Écho, Esu Session, Transe &amp; Silence, La Nuit Sacrée : suivez nos
              prochaines soirées sur nos réseaux.
            </p>
            <SocialLinks className="mt-6 justify-center" />
          </aside>

          {/* Pour aller plus loin */}
          {related.length > 0 && (
            <section className="pt-14">
              <h2 className="font-display text-xs uppercase tracking-[0.3em] text-ochre">
                Pour aller plus loin
              </h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <li key={r.path}>
                    <Link
                      href={r.path as Route}
                      className="block h-full rounded-lg border border-cream/15 p-5 transition hover:border-ochre/60 hover:bg-ochre/5"
                    >
                      <span className="font-serif text-lg font-bold text-cream">
                        {r.shortTitle}
                      </span>
                      <span className="mt-2 block text-sm leading-6 text-cream/65">
                        {r.summary}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Sources */}
          <section className="pt-14">
            <h2 className="font-display text-xs uppercase tracking-[0.3em] text-cream/50">
              Sources
            </h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-cream/55">
              {page.sources.map((s) => (
                <li key={s.label}>
                  {s.href ? (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-cream/25 underline-offset-4 hover:text-ochre"
                    >
                      {s.label}
                    </a>
                  ) : (
                    s.label
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sommaire desktop */}
        <aside className="hidden lg:block">
          <nav aria-label="Sommaire" className="sticky top-8">
            <p className="font-display text-xs uppercase tracking-[0.25em] text-ochre">
              Sommaire
            </p>
            <TocList page={page} />
          </nav>
        </aside>
      </div>
    </article>
  );
}

function TocList({ page }: { page: GuidePage }) {
  const items = [...page.sections.map((s) => ({ id: s.id, title: s.title }))];
  if (page.faq.length > 0) items.push({ id: "faq", title: "Questions fréquentes" });
  return (
    <ol className="mt-4 space-y-2.5 border-l border-cream/10">
      {items.map((s) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className="-ml-px block border-l border-transparent pl-4 text-sm leading-5 text-cream/60 transition hover:border-ochre hover:text-cream"
          >
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );
}
