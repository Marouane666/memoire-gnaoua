import Link from "next/link";
import type { Route } from "next";
import { SocialLinks } from "@/components/socials";
import { CONTACT_EMAIL, SITE_SLOGAN_AR } from "@/lib/site";
import { series } from "@/content/series";

const columns: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Vivre",
    links: [
      { href: "/agenda", label: "Agenda" },
      { href: "/series", label: "Nos séries" },
      ...series.map((s) => ({ href: `/series/${s.slug}`, label: s.name })),
    ],
  },
  {
    title: "Comprendre",
    links: [
      { href: "/comprendre-le-gnawa", label: "Le guide" },
      { href: "/comprendre-le-gnawa/la-lila-derdeba", label: "La lila" },
      { href: "/comprendre-le-gnawa/les-instruments", label: "Les instruments" },
      { href: "/comprendre-le-gnawa/les-mlouk-et-couleurs", label: "Les sept couleurs" },
      { href: "/comprendre-le-gnawa/le-maalem", label: "Le maâlem" },
      { href: "/comprendre-le-gnawa/patrimoine-unesco", label: "Patrimoine UNESCO" },
    ],
  },
  {
    title: "Rejoindre",
    links: [
      { href: "/association", label: "L'association" },
      { href: "/reserver-un-groupe-gnawa", label: "Réserver la troupe" },
      { href: "/soutenir", label: "Adhérer & donner" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-cream/10 bg-ink">
      {/* Bandeau des sept couleurs */}
      <div aria-hidden className="flex h-1.5">
        {["#f3edd3", "#1f3f78", "#86b6d9", "#a3242a", "#0b0b0b", "#d9b43b", "#6b3f7a"].map((c) => (
          <span key={c} className="flex-1" style={{ background: c }} />
        ))}
      </div>

      <div className="mx-auto max-w-[90rem] px-5 pb-10 pt-20 sm:px-10">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-medium uppercase leading-[0.85] tracking-tight">
              Gnawa
              <br />
              <span className="text-outline-ochre">se vit.</span>
            </p>
            <p lang="ar" dir="rtl" className="mt-6 text-right font-arabic text-xl text-cream/55 lg:text-left">
              {SITE_SLOGAN_AR}
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-8 inline-block font-sans text-lg italic text-cream/80 underline decoration-ochre/40 underline-offset-[6px] transition hover:text-ochre"
            >
              {CONTACT_EMAIL}
            </a>
            <SocialLinks className="mt-6" />
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="font-display text-[0.7rem] uppercase tracking-[0.3em] text-ochre">{col.title}</p>
                <ul className="mt-5 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href as Route}
                        className="text-[1.05rem] text-cream/70 transition hover:text-cream hover:underline hover:decoration-ochre hover:underline-offset-4"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-cream/10 pt-6 font-display text-[0.68rem] uppercase tracking-[0.2em] text-cream/40 sm:flex-row sm:justify-between">
          <p>© 2026 Association Mémoire Gnawa · Loi 1901 · France</p>
          <p>Fait avec respect pour la tradition</p>
        </div>
      </div>
    </footer>
  );
}
