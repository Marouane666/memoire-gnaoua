import type { Metadata } from "next";
import { ButtonLink, PageHero, SectionLabel } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SocialLinks } from "@/components/socials";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Soutenir Mémoire Gnawa : adhésion et dons",
  description:
    "Adhérez à l'association Mémoire Gnawa ou faites un don pour soutenir la musique et la tradition gnawa en France : instruments, costumes, transmission.",
  alternates: { canonical: "/soutenir" },
};

// À remplacer par les liens HelloAsso (ou autre) quand ils existeront.
const ADHESION_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Adhésion à Mémoire Gnawa")}`;
const DON_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Don à Mémoire Gnawa")}`;

const uses = [
  { k: "Les instruments", t: "Guembris, qraqeb, tbel : les fabriquer, les entretenir, les remplacer." },
  { k: "Les costumes", t: "Les tenues brodées et les cauris portés pendant les nuits." },
  { k: "La transmission", t: "Ateliers, rencontres dans les écoles, contenus gratuits en ligne." },
  { k: "Les nuits", t: "Location de salles, encens, accueil : garder nos soirées accessibles." },
];

export default function SoutenirPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/soutenir", label: "Soutenir" }]}
        kicker="Adhésion · Dons · Bénévolat"
        title={
          <>
            Garder
            <br />
            <span className="text-ochre">le feu allumé</span>
          </>
        }
        lead="Mémoire Gnawa vit grâce à ses membres et à ses soutiens. Chaque adhésion, chaque don, chaque coup de main permet à une nuit de plus d'exister."
        accent="rgba(233,184,114,0.3)"
      />

      <section className="mx-auto max-w-[90rem] px-5 py-24 sm:px-10 sm:py-32">
        <div className="grid gap-px bg-cream/10 lg:grid-cols-2">
          <Reveal id="adherer" className="scroll-mt-28 bg-ink p-8 sm:p-14">
            <span className="font-serif text-sm text-ochre">I.</span>
            <h2 className="mt-6 font-display text-[clamp(3rem,6vw,5.5rem)] font-medium uppercase leading-none tracking-tight">
              Adhérer
            </h2>
            <p className="mt-8 max-w-md text-xl leading-relaxed text-cream/70">
              Devenez membre de l&apos;association : vous recevez nos annonces en premier, vous votez en assemblée
              générale et vous rejoignez le cercle de celles et ceux qui font vivre le gnawa.
            </p>
            <div className="mt-10">
              <ButtonLink href={ADHESION_URL}>Devenir membre</ButtonLink>
            </div>
          </Reveal>
          <Reveal id="donner" delay={100} className="scroll-mt-28 bg-ember p-8 sm:p-14">
            <span className="font-serif text-sm text-cream/70">II.</span>
            <h2 className="mt-6 font-display text-[clamp(3rem,6vw,5.5rem)] font-medium uppercase leading-none tracking-tight">
              Donner
            </h2>
            <p className="mt-8 max-w-md text-xl leading-relaxed text-cream/85">
              Un don, ponctuel ou régulier, finance directement les instruments, les costumes et la transmission. Nous
              vous dirons à quoi il a servi.
            </p>
            <div className="mt-10">
              <ButtonLink href={DON_URL} variant="dark">
                Faire un don
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-cream/10 bg-smoke">
        <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-10 sm:py-28">
          <Reveal>
            <SectionLabel n="01">À quoi sert votre soutien</SectionLabel>
          </Reveal>
          <ul className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {uses.map((u, i) => (
              <Reveal as="li" key={u.k} delay={i * 90} className="border-t border-ochre/50 pt-6">
                <h3 className="font-display text-2xl uppercase tracking-tight">{u.k}</h3>
                <p className="mt-3 text-lg leading-relaxed text-cream/65">{u.t}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-[90rem] gap-16 px-5 py-24 sm:px-10 sm:py-32 lg:grid-cols-2">
        <Reveal>
          <SectionLabel n="02">Autrement</SectionLabel>
          <h2 className="mt-8 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium uppercase leading-[0.92] tracking-tight">
            Donner
            <br />
            <span className="text-outline">de son temps</span>
          </h2>
        </Reveal>
        <Reveal delay={100} className="space-y-6">
          <p className="text-xl leading-relaxed text-cream/70">
            Accueil des nuits, photo et vidéo, communication, recherche de salles, traduction : il y a mille façons de
            prêter main-forte. Et vous pouvez nous aider sans rien dépenser, simplement en partageant nos vidéos.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <ButtonLink href="/contact" variant="line">
              Devenir bénévole
            </ButtonLink>
            <SocialLinks />
          </div>
        </Reveal>
      </section>
    </>
  );
}
