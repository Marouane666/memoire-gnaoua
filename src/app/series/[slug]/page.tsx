import Link from "next/link";
import type { Metadata, Route } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ButtonLink, PageHero, SectionLabel } from "@/components/page-hero";
import { QraqebRhythm } from "@/components/qraqeb";
import { Reveal } from "@/components/reveal";
import { getSerie, series } from "@/content/series";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return series.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/series/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const s = getSerie(slug);
  if (!s) return {};
  return {
    title: `${s.name} : ${s.format[0].value.toLowerCase()} gnawa`,
    description: s.description,
    alternates: { canonical: `/series/${s.slug}` },
  };
}

export default async function SeriePage(props: PageProps<"/series/[slug]">) {
  const { slug } = await props.params;
  const s = getSerie(slug);
  if (!s) notFound();

  const others = series.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "EventSeries",
          name: s.name,
          description: s.description,
          url: absoluteUrl(`/series/${s.slug}`),
          organizer: { "@id": absoluteUrl("/#organisation") },
        }}
      />

      <PageHero
        crumbs={[
          { href: "/series", label: "Séries" },
          { href: `/series/${s.slug}`, label: s.name },
        ]}
        kicker={`Série ${s.index} · ${s.hour}`}
        title={<span style={{ color: s.color === "#6b3f7a" ? "#b48ac4" : s.color }}>{s.name}</span>}
        lead={<em>{s.tagline}</em>}
        accent={`${s.color}55`}
        aside={
          <dl className="grid min-w-64 gap-4 border-l border-cream/15 pl-6">
            {s.format.map((f) => (
              <div key={f.label}>
                <dt className="font-display text-[0.65rem] uppercase tracking-[0.25em] text-cream/45">{f.label}</dt>
                <dd className="mt-1 text-xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* Bande de couleur */}
      <div aria-hidden className="h-3" style={{ background: s.color }} />

      <section className="mx-auto grid max-w-[90rem] gap-16 px-5 py-24 sm:px-10 sm:py-32 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
        <Reveal>
          <SectionLabel n="01">L&apos;esprit</SectionLabel>
          <QraqebRhythm className="mt-10" color={s.color === "#6b3f7a" ? "#b48ac4" : s.color} />
        </Reveal>
        <Reveal delay={100} className="space-y-8">
          {s.body.map((p, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.3] text-cream"
                  : "text-xl leading-relaxed text-cream/70"
              }
            >
              {p}
            </p>
          ))}
        </Reveal>
      </section>

      <section className="border-y border-cream/10 bg-smoke">
        <div className="mx-auto grid max-w-[90rem] gap-16 px-5 py-20 sm:px-10 lg:grid-cols-2">
          <Reveal>
            <SectionLabel n="02">Pour qui</SectionLabel>
            <p className="mt-8 max-w-xl text-2xl leading-snug">{s.forWho}</p>
          </Reveal>
          <Reveal delay={100}>
            <SectionLabel n="03">Prochaines dates</SectionLabel>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-cream/70">
              Les dates de la saison sont annoncées dans l&apos;agenda et sur nos réseaux. Vous programmez une salle ou
              un festival ? Cette série peut venir chez vous.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/agenda">Voir l&apos;agenda</ButtonLink>
              <ButtonLink href="/reserver-un-groupe-gnawa" variant="line">
                Accueillir la série
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[90rem] px-5 py-24 sm:px-10">
        <Reveal>
          <SectionLabel n="04">Avant de venir</SectionLabel>
          <Link
            href={s.learn.href as Route}
            className="group mt-8 flex items-baseline justify-between gap-6 border-b border-cream/15 pb-8"
          >
            <span className="text-[clamp(1.5rem,3vw,2.5rem)] leading-tight transition group-hover:text-ochre">
              {s.learn.label}
            </span>
            <span aria-hidden className="font-display text-2xl text-ochre transition group-hover:translate-x-2">
              →
            </span>
          </Link>
        </Reveal>

        <Reveal className="mt-24">
          <p className="font-display text-[0.7rem] uppercase tracking-[0.32em] text-cream/45">Les autres séries</p>
          <ul className="mt-6 grid gap-px bg-cream/10 sm:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug} className="bg-ink">
                <Link href={`/series/${o.slug}` as Route} className="group block p-6 transition hover:bg-cream/[0.03]">
                  <span className="block h-1 w-10 transition-all group-hover:w-20" style={{ background: o.color }} />
                  <span className="mt-6 block font-display text-3xl uppercase tracking-tight">{o.name}</span>
                  <span className="mt-2 block italic text-cream/55">{o.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
