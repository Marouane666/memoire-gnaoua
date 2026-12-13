import Image from "next/image";
import Link from "next/link";
import type { Metadata, Route } from "next";
import { ButtonLink, PageHero, SectionLabel } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SITE_SLOGAN_AR } from "@/lib/site";

export const metadata: Metadata = {
  title: "L'association Mémoire Gnawa",
  description:
    "Qui sommes-nous ? Mémoire Gnawa est une association loi 1901 qui fait vivre en France la musique et le rituel gnawa : concerts, lilas, transmission, dans le respect du sacré.",
  alternates: { canonical: "/association" },
};

const roles = [
  { title: "Le maâlem", text: "Il joue le guembri, conduit les chants et guide la nuit. Il valide tout ce que nous montrons et expliquons de la tradition." },
  { title: "Les musiciens", text: "Aux qraqeb et au chœur, ils tiennent le rythme ternaire qui porte la transe, et répondent au maâlem." },
  { title: "Les danseurs", text: "Ils ouvrent l'espace, entrent dans le cercle, et donnent corps à la musique pendant les nuits." },
  { title: "Les bénévoles", text: "Accueil, encens, logistique, images, transmission : sans eux, aucune nuit n'aurait lieu." },
];

const charter = [
  { n: "I", title: "Ce qui est sacré reste sacré", text: "Certaines parties de la lila ne se filment pas et ne s'expliquent pas en détail. Nous le disons, et nous nous y tenons." },
  { n: "II", title: "Rien sans accord", text: "Aucune personne en transe n'est filmée ou photographiée sans son accord écrit." },
  { n: "III", title: "Le maâlem valide", text: "Nos textes et nos vidéos sont relus par le maâlem avant d'être publiés." },
  { n: "IV", title: "Nous citons nos sources", text: "UNESCO, ethnomusicologues, anciens : nous disons d'où viennent nos connaissances." },
];

export default function AssociationPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/association", label: "L'association" }]}
        kicker="Qui sommes-nous"
        title={
          <>
            Héritiers
            <br />
            <span className="text-ochre">& passeurs</span>
          </>
        }
        lead="Mémoire Gnawa est une association loi 1901, à but non lucratif, née en France au sein de la diaspora marocaine. Sa mission : faire vivre la tradition gnawa, et la transmettre."
        aside={<Image src="/logo.png" alt="Logo de Mémoire Gnawa" width={305} height={328} className="hidden w-44 opacity-90 lg:block" />}
      />

      {/* Le nom */}
      <section className="mx-auto grid max-w-[90rem] gap-16 px-5 py-24 sm:px-10 sm:py-32 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
        <Reveal>
          <SectionLabel n="01">Pourquoi « mémoire »</SectionLabel>
        </Reveal>
        <Reveal delay={100} className="space-y-8">
          <p className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.3]">
            Le gnawa est, depuis toujours, une mémoire : celle de femmes et d&apos;hommes venus d&apos;Afrique de
            l&apos;Ouest, qui ont gardé vivants leurs chants, leurs rythmes et leurs liens au Maroc.
          </p>
          <p className="text-xl leading-relaxed text-cream/70">
            Loin du Maroc, cette mémoire peut s&apos;effacer en une génération. Nous avons fondé Mémoire Gnawa pour
            qu&apos;elle continue de se jouer, ici, en France : pour les enfants de la diaspora qui veulent renouer
            avec elle, et pour toutes celles et ceux qui la découvrent.
          </p>
          <p className="text-xl leading-relaxed text-cream/70">
            Notre devise le dit en français comme en darija :{" "}
            <em className="text-cream">Gnawa ne s&apos;écoute pas… Gnawa se vit.</em>
          </p>
          <p lang="ar" dir="rtl" className="font-arabic text-3xl text-ochre">
            {SITE_SLOGAN_AR}
          </p>
        </Reveal>
      </section>

      {/* Mission */}
      <section className="border-y border-cream/10 bg-smoke">
        <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-10 sm:py-32">
          <Reveal>
            <SectionLabel n="02">Ce que nous faisons</SectionLabel>
          </Reveal>
          <div className="mt-14 grid gap-px bg-cream/10 md:grid-cols-3">
            {[
              { k: "Jouer", t: "Nous organisons des concerts, des sessions et des lilas, réunis en quatre séries.", href: "/series", cta: "Nos séries" },
              { k: "Transmettre", t: "Nous expliquons la tradition : son histoire, ses instruments, son rituel, ses couleurs.", href: "/comprendre-le-gnawa", cta: "Le guide" },
              { k: "Rassembler", t: "Nous ouvrons les nuits gnawa au public, et nous jouons là où on nous invite.", href: "/reserver-un-groupe-gnawa", cta: "Nous inviter" },
            ].map((m, i) => (
              <Reveal key={m.k} delay={i * 100} className="flex flex-col bg-smoke p-8 sm:p-10">
                <h2 className="font-display text-5xl font-medium uppercase tracking-tight">{m.k}</h2>
                <p className="mt-6 flex-1 text-xl leading-relaxed text-cream/70">{m.t}</p>
                <Link
                  href={m.href as Route}
                  className="mt-10 font-display text-xs uppercase tracking-[0.25em] text-ochre underline decoration-ochre/40 underline-offset-8 hover:decoration-ochre"
                >
                  {m.cta} →
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Les personnes */}
      <section className="mx-auto max-w-[90rem] px-5 py-24 sm:px-10 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <SectionLabel n="03">La troupe</SectionLabel>
            <h2 className="mt-8 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium uppercase leading-[0.92] tracking-tight">
              Un cercle,
              <br />
              <span className="text-outline">pas une scène</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-xl text-xl leading-relaxed text-cream/70">
              Dans le gnawa, chacun a sa place autour du maâlem. Notre association fonctionne de la même façon.
            </p>
          </Reveal>
        </div>
        <ol className="mt-16 border-t border-cream/15">
          {roles.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 80} className="grid gap-4 border-b border-cream/15 py-8 sm:grid-cols-[4rem_1fr_1.4fr] sm:gap-10">
              <span className="font-serif text-sm text-ochre/80">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-3xl uppercase tracking-tight">{r.title}</h3>
              <p className="text-lg leading-relaxed text-cream/65">{r.text}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-8">
          <Link
            href="/comprendre-le-gnawa/le-maalem"
            className="font-display text-xs uppercase tracking-[0.25em] text-cream/60 underline decoration-ochre/40 underline-offset-8 hover:text-ochre"
          >
            Le maâlem, maître de la tradition →
          </Link>
        </Reveal>
      </section>

      {/* Charte */}
      <section className="relative overflow-hidden bg-night">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-0 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(31,63,120,0.45),transparent_65%)]" />
        <div className="relative mx-auto max-w-[90rem] px-5 py-24 sm:px-10 sm:py-32">
          <Reveal>
            <SectionLabel n="04">Notre charte</SectionLabel>
            <h2 className="mt-8 max-w-3xl font-serif text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight">
              Respecter le sacré, c&apos;est aussi savoir se taire.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {charter.map((c, i) => (
              <Reveal key={c.n} delay={(i % 2) * 100} className="flex gap-6">
                <span className="font-serif text-4xl text-ochre">{c.n}</span>
                <div>
                  <h3 className="font-display text-2xl uppercase tracking-tight">{c.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-cream/65">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[90rem] flex-col items-start gap-8 px-5 py-24 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-2xl font-display text-[clamp(2rem,4vw,3.25rem)] font-medium uppercase leading-[0.95] tracking-tight">
          Envie de nous rejoindre <span className="text-ochre">dans le cercle ?</span>
        </p>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/soutenir">Adhérer</ButtonLink>
          <ButtonLink href="/contact" variant="line">
            Nous écrire
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
