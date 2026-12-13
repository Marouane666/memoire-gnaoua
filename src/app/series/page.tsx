import Link from "next/link";
import type { Metadata, Route } from "next";
import type { CSSProperties } from "react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { series } from "@/content/series";

export const metadata: Metadata = {
  title: "Nos séries : soirées et nuits gnawa",
  description:
    "L'Écho, Esu Session, Transe & Silence, La Nuit Sacrée : les quatre séries de soirées gnawa de l'association Mémoire Gnawa, du concert-rencontre à la lila.",
  alternates: { canonical: "/series" },
};

export default function SeriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/series", label: "Séries" }]}
        kicker="Nos rendez-vous"
        title={
          <>
            Quatre nuits,
            <br />
            <span className="text-outline">quatre</span> <span className="text-ochre">visages</span>
          </>
        }
        lead="Du concert-rencontre à la lila qui dure jusqu'à l'aube, chaque série de Mémoire Gnawa éclaire une facette de la tradition. Choisissez votre porte d'entrée."
      />

      <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-10 sm:py-28">
        <ul className="grid gap-px bg-cream/10 md:grid-cols-2">
          {series.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 2) * 120} className="bg-ink">
              <Link
                href={`/series/${s.slug}` as Route}
                style={{ "--c": s.color, "--on": s.onColor } as CSSProperties}
                className="group relative flex min-h-[30rem] flex-col justify-between overflow-hidden p-8 transition-colors duration-500 hover:text-[var(--on)] sm:p-12"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--c)] transition-transform duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-y-100"
                />
                <span
                  aria-hidden
                  className="absolute -right-6 -top-10 font-display text-[16rem] font-medium leading-none text-[var(--c)] opacity-15 transition group-hover:text-[var(--on)] group-hover:opacity-10"
                >
                  {s.index}
                </span>
                <div className="relative flex items-center justify-between font-display text-xs uppercase tracking-[0.3em]">
                  <span className="text-[var(--c)] transition group-hover:text-[var(--on)]">Série {s.index}</span>
                  <span className="tabular-nums opacity-60">{s.hour}</span>
                </div>
                <div className="relative">
                  <h2 className="font-display text-[clamp(2.75rem,5vw,4.5rem)] font-medium uppercase leading-[0.9] tracking-tight">
                    {s.name}
                  </h2>
                  <p className="mt-5 max-w-md text-xl italic leading-snug opacity-80">{s.tagline}</p>
                  <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-display text-[0.7rem] uppercase tracking-[0.2em] opacity-60">
                    {s.format.map((f) => (
                      <span key={f.label}>{f.value}</span>
                    ))}
                  </div>
                  <span className="mt-10 inline-flex items-center gap-3 font-display text-xs uppercase tracking-[0.25em]">
                    Découvrir <span aria-hidden className="transition group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </>
  );
}
