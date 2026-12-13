import type { Metadata } from "next";
import { GuembriDrawing } from "@/components/guembri";
import { InquiryForm } from "@/components/inquiry-form";
import { JsonLd } from "@/components/json-ld";
import { PageHero, SectionLabel } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Réserver un groupe gnawa (mariage, festival, événement)",
  description:
    "Réservez la troupe gnawa de Mémoire Gnawa pour un mariage, un henné, un festival, une soirée d'entreprise ou une lila : maâlem, qraqeb, danseurs, en costume traditionnel.",
  alternates: { canonical: "/reserver-un-groupe-gnawa" },
};

const formules = [
  {
    n: "I",
    title: "Mariages & hennés",
    text: "L'entrée des mariés au son des qraqeb, une procession, puis un set gnawa qui fait danser toutes les générations.",
    tags: ["Procession", "Set dansant", "Costumes"],
  },
  {
    n: "II",
    title: "Festivals & scènes",
    text: "Un concert gnawa complet, ou l'une de nos séries (L'Écho, Esu Session, Transe & Silence) adaptée à votre lieu.",
    tags: ["Concert", "Fiche technique", "Médiation"],
  },
  {
    n: "III",
    title: "Entreprises & institutions",
    text: "Soirées, inaugurations, semaines culturelles : un moment fort, avec si vous le souhaitez une présentation de la tradition.",
    tags: ["Animation", "Rencontre", "Sur mesure"],
  },
  {
    n: "IV",
    title: "Lila sur demande",
    text: "Une nuit rituelle complète, menée par le maâlem, pour une famille ou une communauté. Sur échange préalable.",
    tags: ["Du soir à l'aube", "Rituel", "Sur échange"],
  },
];

const steps = [
  { t: "Vous nous écrivez", d: "Date, lieu, type d'événement, nombre de personnes : quelques lignes suffisent." },
  { t: "On en parle", d: "Un appel pour comprendre votre événement et vous proposer la bonne formule." },
  { t: "Devis & confirmation", d: "Un devis clair. La date est bloquée à réception de l'acompte." },
  { t: "Le jour J", d: "Nous arrivons en avance, en costume, avec nos instruments. Vous n'avez plus qu'à vivre." },
];

const faq = [
  {
    q: "Combien de musiciens composent la troupe ?",
    a: "Selon la formule, de trois musiciens (un maâlem au guembri et deux joueurs de qraqeb) à une troupe complète avec chœur et danseurs.",
  },
  {
    q: "Avez-vous besoin d'une sonorisation ?",
    a: "Pour une procession ou une petite salle, non : le gnawa se joue en acoustique. Pour un concert, nous fournissons une fiche technique.",
  },
  {
    q: "Vous déplacez-vous hors de votre ville ?",
    a: "Oui, partout en France et en Europe. Les frais de déplacement sont précisés dans le devis.",
  },
  {
    q: "Combien de temps à l'avance faut-il réserver ?",
    a: "Le plus tôt possible pour les mariages d'été et les week-ends : idéalement deux à trois mois avant.",
  },
];

export default function ReserverPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Réservation d'un groupe gnawa",
              serviceType: "Animation musicale gnawa",
              provider: { "@id": absoluteUrl("/#organisation") },
              areaServed: "FR",
              url: absoluteUrl("/reserver-un-groupe-gnawa"),
            },
            {
              "@type": "FAQPage",
              mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ],
        }}
      />

      <PageHero
        crumbs={[{ href: "/reserver-un-groupe-gnawa", label: "Réserver" }]}
        kicker="Mariages · Festivals · Événements"
        title={
          <>
            Réserver
            <br />
            un groupe <span className="text-ochre">gnawa</span>
          </>
        }
        lead="Maâlem au guembri, qraqeb, chœur et danseurs, en costume traditionnel : faites entrer la musique gnawa dans votre événement."
        accent="rgba(163,36,42,0.4)"
        aside={<GuembriDrawing className="hidden h-80 rotate-12 text-ochre/50 lg:block" />}
      />

      {/* Formules */}
      <section className="mx-auto max-w-[90rem] px-5 py-24 sm:px-10 sm:py-32">
        <Reveal>
          <SectionLabel n="01">Les formules</SectionLabel>
        </Reveal>
        <div className="mt-14 grid gap-px bg-cream/10 md:grid-cols-2">
          {formules.map((f, i) => (
            <Reveal key={f.title} delay={(i % 2) * 100} className="group relative overflow-hidden bg-ink p-8 sm:p-12">
              <span aria-hidden className="absolute -right-4 -top-8 font-serif text-[10rem] leading-none text-cream/[0.04] transition group-hover:text-ochre/10">
                {f.n}
              </span>
              <h2 className="relative font-display text-4xl font-medium uppercase tracking-tight sm:text-5xl">{f.title}</h2>
              <p className="relative mt-6 max-w-lg text-xl leading-relaxed text-cream/70">{f.text}</p>
              <ul className="relative mt-8 flex flex-wrap gap-2">
                {f.tags.map((t) => (
                  <li key={t} className="border border-cream/20 px-3 py-1 font-display text-[0.68rem] uppercase tracking-[0.2em] text-cream/60">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Déroulé */}
      <section className="border-y border-cream/10 bg-smoke">
        <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-10 sm:py-28">
          <Reveal>
            <SectionLabel n="02">Comment ça se passe</SectionLabel>
          </Reveal>
          <ol className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 100} className="relative">
                <span className="font-display text-7xl font-medium text-outline-ochre">{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl uppercase tracking-tight">{s.t}</h3>
                <p className="mt-3 text-lg leading-relaxed text-cream/65">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Formulaire + FAQ */}
      <section id="devis" className="mx-auto grid max-w-[90rem] scroll-mt-24 gap-20 px-5 py-24 sm:px-10 sm:py-32 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <Reveal>
            <SectionLabel n="03">Demander un devis</SectionLabel>
            <h2 className="mt-8 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium uppercase leading-[0.92] tracking-tight">
              Parlez-nous
              <br />
              <span className="text-ochre">de votre événement</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-12">
            <InquiryForm subjectPrefix="Réservation" submitLabel="Demander un devis" />
          </Reveal>
        </div>

        <Reveal delay={150}>
          <p className="font-display text-[0.7rem] uppercase tracking-[0.32em] text-cream/45">Questions fréquentes</p>
          <div className="mt-6 border-t border-cream/15">
            {faq.map((f) => (
              <details key={f.q} className="group border-b border-cream/15">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-xl leading-snug transition hover:text-ochre [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="mt-1 font-display text-ochre transition group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 text-lg leading-relaxed text-cream/65">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
