import Link from "next/link";
import type { Metadata, Route } from "next";
import { JsonLd } from "@/components/json-ld";
import { ButtonLink, PageHero, SectionLabel } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SocialLinks } from "@/components/socials";
import { eventDateParts, sortedEvents } from "@/content/agenda";
import { getSerie, series } from "@/content/series";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Agenda : concerts et lilas gnawa",
  description:
    "Les prochaines dates de Mémoire Gnawa : concerts, sessions et lilas gnawa en France. L'Écho, Esu Session, Transe & Silence, La Nuit Sacrée.",
  alternates: { canonical: "/agenda" },
};

const STATUS: Record<string, string> = {
  complet: "Complet",
  annule: "Annulé",
  reporte: "Reporté",
};

export default function AgendaPage() {
  const list = sortedEvents();

  return (
    <>
      {list.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: list.map((e, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "MusicEvent",
                name: e.title,
                startDate: e.start,
                location: { "@type": "Place", name: e.venue, address: { "@type": "PostalAddress", addressLocality: e.city, addressCountry: "FR" } },
                organizer: { "@id": absoluteUrl("/#organisation") },
                ...(e.ticketUrl ? { offers: { "@type": "Offer", url: e.ticketUrl } } : {}),
              },
            })),
          }}
        />
      )}

      <PageHero
        crumbs={[{ href: "/agenda", label: "Agenda" }]}
        kicker="Saison 2027"
        title={
          <>
            L&apos;agenda
            <br />
            <span className="text-ochre">des nuits</span>
          </>
        }
        lead="Concerts, sessions et lilas : toutes les dates où vivre le gnawa avec Mémoire Gnawa."
      />

      <section className="mx-auto max-w-[90rem] px-5 py-20 sm:px-10 sm:py-28">
        <SectionLabel n="01">Prochaines dates</SectionLabel>

        {list.length > 0 ? (
          <ol className="mt-10 border-t border-cream/15">
            {list.map((e, i) => {
              const d = eventDateParts(e.start);
              const s = getSerie(e.serie);
              return (
                <Reveal as="li" key={e.slug} delay={i * 60} className="border-b border-cream/15">
                  <div className="grid grid-cols-[5rem_1fr] items-center gap-6 py-8 sm:grid-cols-[7rem_1fr_auto] sm:gap-10">
                    <p className="text-center font-display uppercase leading-none">
                      <span className="block text-5xl font-medium sm:text-6xl">{d.day}</span>
                      <span className="mt-1 block text-xs tracking-[0.25em] text-ochre">{d.month}</span>
                    </p>
                    <div>
                      {s && (
                        <Link
                          href={`/series/${s.slug}` as Route}
                          className="inline-flex items-center gap-2 font-display text-[0.68rem] uppercase tracking-[0.25em] text-cream/55 hover:text-ochre"
                        >
                          <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                          {s.name}
                        </Link>
                      )}
                      <h2 className="mt-2 font-display text-3xl uppercase tracking-tight sm:text-4xl">{e.title}</h2>
                      <p className="mt-2 text-lg italic text-cream/60">
                        {e.venue}, {e.city} · <span className="capitalize">{d.full}</span>
                      </p>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      {e.status && STATUS[e.status] ? (
                        <span className="font-display text-xs uppercase tracking-[0.25em] text-cream/50">{STATUS[e.status]}</span>
                      ) : e.ticketUrl ? (
                        <ButtonLink href={e.ticketUrl} external>
                          Billets
                        </ButtonLink>
                      ) : null}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        ) : (
          <Reveal className="mt-10 grid gap-12 border-y border-cream/15 py-16 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <p className="font-display text-[clamp(2rem,4.5vw,3.75rem)] font-medium uppercase leading-[0.95] tracking-tight">
                La programmation 2027
                <br />
                <span className="text-outline">s&apos;écrit en ce moment.</span>
              </p>
              <p className="mt-8 max-w-xl text-xl leading-relaxed text-cream/70">
                Les prochaines nuits seront annoncées ici en premier, puis sur nos réseaux. Suivez-nous pour ne pas
                manquer l&apos;ouverture des réservations.
              </p>
            </div>
            <div className="flex flex-col gap-6 lg:items-end">
              <SocialLinks />
              <ButtonLink href="/contact" variant="line">
                Être prévenu·e par e-mail
              </ButtonLink>
            </div>
          </Reveal>
        )}
      </section>

      <section className="border-t border-cream/10 bg-smoke">
        <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-10 sm:py-28">
          <SectionLabel n="02">Ce que vous pouvez y vivre</SectionLabel>
          <ul className="mt-12 grid gap-px bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {series.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 80} className="bg-smoke">
                <Link href={`/series/${s.slug}` as Route} className="group flex h-full flex-col p-7 transition hover:bg-ink">
                  <span className="block h-1 w-10 transition-all group-hover:w-full" style={{ background: s.color }} />
                  <span className="mt-8 font-display text-3xl uppercase leading-none tracking-tight">{s.name}</span>
                  <span className="mt-4 flex-1 text-lg italic leading-snug text-cream/60">{s.tagline}</span>
                  <span className="mt-8 font-display text-[0.68rem] uppercase tracking-[0.25em] text-cream/45">
                    {s.format[0].value} · {s.format[1].value}
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
