import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import type { CSSProperties, ReactNode } from "react";
import { GuembriDrawing } from "@/components/guembri";
import { NightClock } from "@/components/night-clock";
import { ButtonLink } from "@/components/page-hero";
import { QraqebRhythm } from "@/components/qraqeb";
import { Reveal } from "@/components/reveal";
import { SocialLinks } from "@/components/socials";
import { guidePages, hub, mlouk } from "@/content/comprendre";
import { series } from "@/content/series";
import { SITE_SLOGAN_AR } from "@/lib/site";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];

const colors =
  mlouk.sections
    .flatMap((s) => s.blocks)
    .find((b) => b.type === "colors")?.items ?? [];

/** Repère horaire de la nuit, en tête de chaque section. */
function Hour({ time, label, light = false }: { time: string; label: string; light?: boolean }) {
  return (
    <p
      className={`flex items-baseline gap-4 font-display text-[0.7rem] uppercase tracking-[0.32em] ${
        light ? "text-ink/60" : "text-cream/45"
      }`}
    >
      <span className={`text-2xl tabular-nums tracking-[0.06em] ${light ? "text-ember" : "text-ochre"}`}>{time}</span>
      <span aria-hidden className={`h-px w-10 ${light ? "bg-ink/30" : "bg-cream/25"}`} />
      {label}
    </p>
  );
}

function Marquee({ items }: { items: ReactNode[] }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((it, i) => (
        <span key={i} className="flex items-center">
          <span className="px-8">{it}</span>
          <span aria-hidden className="text-base text-ochre">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden className="overflow-hidden border-y border-cream/10 py-6">
      <div className="animate-marquee flex w-max font-serif text-3xl text-cream/80 sm:text-5xl">
        {row}
        {row}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <NightClock />

      {/* ───────────── 20:00 · Le seuil ───────────── */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28">
        {/* Feu de braises sous la scène */}
        <div
          aria-hidden
          className="animate-ember pointer-events-none absolute -bottom-[28rem] left-1/2 -z-10 h-[56rem] w-[80rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(163,36,42,0.55)_0%,rgba(138,59,28,0.35)_30%,rgba(200,144,47,0.08)_55%,transparent_70%)]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-night to-transparent" />

        <GuembriDrawing className="rise pointer-events-none absolute -right-6 top-24 -z-10 h-[78vh] rotate-[14deg] text-ochre/35 sm:right-[8%] lg:right-[14%]" />

        <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-end px-5 pb-10 sm:px-10">
          <p className="rise font-serif text-lg text-cream/80 sm:text-2xl" style={{ animationDelay: "200ms" }}>
            Gnawa ne s&apos;écoute pas…
          </p>
          <h1 className="mt-2 font-display font-medium uppercase leading-[0.8] tracking-[-0.02em]">
            <span className="sr-only">Mémoire Gnawa : faire vivre la tradition gnawa. </span>
            <span aria-hidden className="unveil block text-[clamp(6rem,27vw,22rem)] sm:text-[clamp(5.5rem,24vw,22rem)]" style={{ animationDelay: "350ms" }}>
              Gnawa
            </span>
            <span
              aria-hidden
              className="unveil block text-[clamp(3.25rem,14vw,13rem)] text-ochre"
              style={{ animationDelay: "550ms" }}
            >
              se vit<span className="text-cream">.</span>
            </span>
          </h1>

          <div
            className="rise mt-10 grid gap-8 border-t border-cream/15 pt-6 sm:grid-cols-[1fr_auto] sm:items-end"
            style={{ animationDelay: "900ms" }}
          >
            <p className="max-w-xl text-lg leading-relaxed text-cream/80 sm:text-xl">
              Mémoire Gnawa est une association qui fait vivre en France la musique, le rituel et la mémoire des
              Gnawa du Maroc : concerts, lilas, sessions et transmission.
            </p>
            <div className="flex items-center gap-6 sm:flex-col sm:items-end">
              <QraqebRhythm />
              <p lang="ar" dir="rtl" className="font-arabic text-xl text-cream/60 sm:text-2xl">
                {SITE_SLOGAN_AR}
              </p>
            </div>
          </div>

          <a
            href="#ouverture"
            className="rise mt-10 inline-flex items-center gap-3 self-start font-display text-[0.7rem] uppercase tracking-[0.3em] text-cream/55 transition hover:text-ochre"
            style={{ animationDelay: "1100ms" }}
          >
            <span className="tabular-nums text-ochre">20:00</span> La nuit commence <span aria-hidden>↓</span>
          </a>
        </div>
      </section>

      <Marquee items={["L'Écho", "Esu Session", "Transe & Silence", "La Nuit Sacrée", "Lila", "Guembri", "Qraqeb", "Maâlem"]} />

      {/* ───────────── 21:00 · L'ouverture ───────────── */}
      <section id="ouverture" className="relative scroll-mt-20 bg-ink">
        <div className="mx-auto max-w-[90rem] px-5 py-28 sm:px-10 sm:py-40">
          <Reveal>
            <Hour time="21:00" label="L'ouverture · Qui nous sommes" />
          </Reveal>
          <div className="mt-14 grid gap-16 lg:grid-cols-[auto_1fr] lg:gap-24">
            <Reveal className="hidden lg:block">
              <Image src="/logo.png" alt="" width={305} height={328} className="w-40 opacity-90" />
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-4xl text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.18] tracking-[-0.01em] text-cream">
                Le gnawa est né de la mémoire de femmes et d&apos;hommes conduits du Sahel jusqu&apos;au Maroc.{" "}
                <em className="text-ochre">Nous en sommes les héritiers et les passeurs.</em>{" "}
                <span className="text-cream/55">
                  En France, au cœur de la diaspora, nous jouons cette musique, nous en organisons les nuits, et nous
                  la transmettons à qui veut la comprendre.
                </span>
              </p>
              <Link
                href="/association"
                className="mt-10 inline-flex items-center gap-3 font-display text-xs uppercase tracking-[0.25em] text-ochre underline decoration-ochre/40 underline-offset-8 transition hover:decoration-ochre"
              >
                Découvrir l&apos;association <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>

          <ol className="mt-28 grid border-t border-cream/15 sm:grid-cols-3">
            {[
              {
                verb: "Jouer",
                text: "Concerts, sessions et lilas : la musique gnawa telle qu'elle se pratique, menée par un maâlem.",
              },
              {
                verb: "Transmettre",
                text: "Expliquer le guembri, les qraqeb, les chants et les couleurs. Ateliers, rencontres, ressources en ligne.",
              },
              {
                verb: "Rassembler",
                text: "Ouvrir les nuits gnawa à toutes et à tous, dans le respect de ce qui est sacré.",
              },
            ].map((p, i) => (
              <Reveal
                as="li"
                key={p.verb}
                delay={i * 120}
                className="border-b border-cream/15 py-10 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0"
              >
                <span className="font-serif text-sm text-ochre/80">{ROMAN[i]}.</span>
                <h2 className="mt-4 font-display text-5xl font-medium uppercase tracking-tight sm:text-6xl">{p.verb}</h2>
                <p className="mt-5 max-w-sm text-lg leading-relaxed text-cream/65">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── 23:00 · Les séries ───────────── */}
      <section className="relative bg-gradient-to-b from-ink via-night to-night">
        <div className="mx-auto max-w-[90rem] px-5 py-28 sm:px-10 sm:py-40">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <Hour time="23:00" label="Les rendez-vous" />
              <h2 className="mt-8 max-w-3xl font-display text-[clamp(2.75rem,6vw,5.5rem)] font-medium uppercase leading-[0.9] tracking-tight">
                Quatre façons <span className="text-outline">de vivre</span> le gnawa
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <Link
                href="/agenda"
                className="inline-flex items-center gap-3 font-display text-xs uppercase tracking-[0.25em] text-cream/70 transition hover:text-ochre"
              >
                Voir l&apos;agenda <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>

          <ul className="mt-20 border-t border-cream/15">
            {series.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 80} className="border-b border-cream/15">
                <Link
                  href={`/series/${s.slug}` as Route}
                  style={{ "--c": s.color, "--on": s.onColor } as CSSProperties}
                  className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 overflow-hidden px-1 py-8 transition-colors duration-500 hover:text-[var(--on)] sm:grid-cols-[4rem_1.4fr_1fr_auto] sm:gap-x-8 sm:px-4 sm:py-10"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-0 origin-left scale-x-0 bg-[var(--c)] transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                  <span className="relative col-start-1 row-start-1 font-display text-sm tabular-nums text-[var(--c)] transition-colors group-hover:text-[var(--on)]">
                    {s.index}
                  </span>
                  <span className="relative col-start-2 row-start-1 font-display text-[clamp(2.25rem,5.5vw,5rem)] font-medium uppercase leading-none tracking-tight">
                    {s.name}
                  </span>
                  <span className="relative col-span-2 col-start-2 row-start-2 max-w-sm text-lg italic leading-snug opacity-70 sm:col-span-1 sm:col-start-3 sm:row-start-1">
                    {s.tagline}
                  </span>
                  <span
                    aria-hidden
                    className="relative col-start-3 row-start-1 flex h-12 w-12 items-center justify-center justify-self-end rounded-full border border-current text-xl opacity-60 transition group-hover:rotate-[-45deg] group-hover:opacity-100 sm:col-start-4"
                  >
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── 01:00 · Les sept couleurs ───────────── */}
      <section className="relative bg-night">
        <div className="mx-auto max-w-[90rem] px-5 pt-28 sm:px-10 sm:pt-36">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
            <Reveal>
              <Hour time="01:00" label="Le cœur de la nuit" />
              <h2 className="mt-8 font-display text-[clamp(2.75rem,6vw,5.5rem)] font-medium uppercase leading-[0.9] tracking-tight">
                Sept couleurs,
                <br />
                <span className="text-ochre">sept familles</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="max-w-xl text-xl leading-relaxed text-cream/70">
                Pendant la lila, les mlouk sont appelés famille après famille. Chacune a sa couleur, son encens, ses
                chants. Touchez une couleur pour la découvrir.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-16">
          <ul className="flex h-[30rem] flex-col sm:h-[34rem] sm:flex-row">
            {colors.map((c, i) => {
              const dark = ["#0b0b0b", "#1f3f78", "#6b3f7a", "#a3242a"].includes(c.swatch);
              return (
                <li
                  key={c.label}
                  tabIndex={0}
                  className={`group relative flex min-h-0 min-w-0 flex-1 cursor-default overflow-hidden outline-none transition-[flex-grow] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] hover:flex-[5] focus:flex-[5] ${
                    dark ? "text-cream" : "text-ink"
                  } ${c.swatch === "#0b0b0b" ? "ring-1 ring-inset ring-cream/10" : ""}`}
                  style={{ background: c.swatch }}
                >
                  <div className="absolute inset-0 flex items-center gap-4 p-5 sm:flex-col sm:items-start sm:gap-6 sm:p-6">
                    <span className="font-serif text-sm opacity-70">{ROMAN[i]}</span>
                    <span className="whitespace-nowrap font-display text-lg uppercase tracking-[0.15em] sm:[writing-mode:vertical-rl] sm:group-hover:[writing-mode:horizontal-tb] sm:group-focus:[writing-mode:horizontal-tb]">
                      {c.label}
                    </span>
                  </div>
                  <div className="absolute inset-x-6 bottom-6 hidden max-w-sm opacity-0 transition-opacity delay-200 duration-500 group-hover:opacity-100 group-focus:opacity-100 sm:block">
                    <p className="font-display text-2xl font-medium uppercase leading-tight">{c.name}</p>
                    <p className="mt-3 text-base leading-relaxed opacity-80">{c.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <div className="mx-auto max-w-[90rem] px-5 pb-28 pt-8 sm:px-10">
          <Link
            href="/comprendre-le-gnawa/les-mlouk-et-couleurs"
            className="inline-flex items-center gap-3 font-display text-xs uppercase tracking-[0.25em] text-ochre underline decoration-ochre/40 underline-offset-8 transition hover:decoration-ochre"
          >
            Les mlouk et les sept couleurs <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* ───────────── 03:00 · Comprendre ───────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-night via-smoke to-ink">
        <div className="mx-auto grid max-w-[90rem] gap-16 px-5 py-28 sm:px-10 sm:py-40 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <Reveal>
            <Hour time="03:00" label="La transmission" />
            <h2 className="mt-8 font-display text-[clamp(2.75rem,6vw,5.5rem)] font-medium uppercase leading-[0.9] tracking-tight">
              Comprendre
              <br />
              le gnawa
            </h2>
            <p className="mt-10 max-w-lg text-xl leading-relaxed text-cream/70">{hub.lead}</p>
            <div className="mt-10">
              <ButtonLink href="/comprendre-le-gnawa" variant="line">
                Lire le guide
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <p className="font-display text-[0.7rem] uppercase tracking-[0.32em] text-cream/45">Sommaire du guide</p>
            <ol className="mt-6 border-t border-cream/15">
              {guidePages.map((p, i) => (
                <li key={p.path}>
                  <Link
                    href={p.path as Route}
                    className="group flex items-baseline gap-5 border-b border-cream/15 py-6 transition hover:pl-3"
                  >
                    <span className="w-10 shrink-0 font-serif text-sm text-ochre/80">{ROMAN[i]}</span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-2xl leading-snug text-cream transition group-hover:text-ochre sm:text-3xl">
                        {p.shortTitle}
                      </span>
                      <span className="mt-1 text-base italic text-cream/50">{p.summary}</span>
                    </span>
                    <span aria-hidden className="font-display text-cream/40 transition group-hover:translate-x-1 group-hover:text-ochre">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ───────────── 04:30 · La troupe ───────────── */}
      <section className="relative isolate overflow-hidden bg-ember">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(200,144,47,0.45),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(17,14,12,0.6),transparent_60%)]"
        />
        <div className="mx-auto max-w-[90rem] px-5 py-28 sm:px-10 sm:py-36">
          <Reveal>
            <Hour time="04:30" label="Pour vos événements" />
          </Reveal>
          <div className="mt-12 grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <Reveal>
              <h2 className="font-display text-[clamp(3rem,8vw,7.5rem)] font-medium uppercase leading-[0.86] tracking-tight">
                Faites venir
                <br />
                <span className="text-ink">la troupe.</span>
              </h2>
              <p className="mt-10 max-w-xl text-xl leading-relaxed text-cream/85">
                Mariage, henné, festival, soirée d&apos;entreprise ou lila sur demande : nos musiciens et notre maâlem
                se déplacent, en costume, avec guembri, qraqeb et tbel.
              </p>
            </Reveal>
            <Reveal delay={150}>
              <ul className="border-t border-cream/25 font-display text-xl uppercase tracking-[0.06em]">
                {["Mariages & hennés", "Festivals & scènes", "Entreprises & institutions", "Lila sur demande"].map(
                  (o, i) => (
                    <li key={o} className="flex items-baseline justify-between border-b border-cream/25 py-4">
                      {o}
                      <span className="font-serif text-sm normal-case text-cream/60">{ROMAN[i]}</span>
                    </li>
                  ),
                )}
              </ul>
              <div className="mt-10">
                <ButtonLink href="/reserver-un-groupe-gnawa" variant="dark">
                  Demander un devis
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── 06:00 · L'aube ───────────── */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#8a3b1c_0%,#c8902f_32%,#e9b872_58%,#f3edd3_100%)] text-ink">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[38%] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(243,237,211,0.9)_0%,rgba(243,237,211,0)_65%)]"
        />
        <div className="relative mx-auto max-w-[90rem] px-5 pb-28 pt-28 sm:px-10 sm:pb-36 sm:pt-40">
          <Reveal className="text-center">
            <div className="flex justify-center">
              <Hour time="06:00" label="L'aube" light />
            </div>
            <h2 className="mx-auto mt-10 max-w-5xl font-serif text-[clamp(2.25rem,5.5vw,4.75rem)] font-bold leading-[1.05]">
              Une tradition ne survit que si on la porte.
            </h2>
            <p className="mx-auto mt-8 max-w-2xl text-xl leading-relaxed text-ink/75">
              Adhérez, donnez, venez aux nuits, partagez nos vidéos. Chaque geste garde la lumière allumée jusqu&apos;à
              la prochaine lila.
            </p>
          </Reveal>

          <div className="mt-20 grid gap-px bg-ink/15 sm:grid-cols-3">
            {[
              { title: "Adhérer", text: "Devenir membre, voter, participer à la vie de l'association.", href: "/soutenir#adherer" },
              { title: "Donner", text: "Financer les instruments, les costumes et la transmission.", href: "/soutenir#donner" },
              { title: "Proposer un lieu", text: "Salle, festival, centre culturel : accueillez une de nos séries.", href: "/contact" },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 100} className="bg-cream/70 backdrop-blur-sm">
                <Link href={c.href as Route} className="group flex h-full flex-col p-8 transition hover:bg-ink hover:text-cream sm:p-10">
                  <span className="font-serif text-sm text-ember group-hover:text-ochre">{ROMAN[i]}.</span>
                  <span className="mt-6 font-display text-4xl font-medium uppercase tracking-tight">{c.title}</span>
                  <span className="mt-4 flex-1 text-lg leading-relaxed opacity-75">{c.text}</span>
                  <span aria-hidden className="mt-8 text-2xl transition group-hover:translate-x-2">→</span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 flex flex-col items-center gap-6 text-center">
            <p className="font-display text-[0.7rem] uppercase tracking-[0.32em] text-ink/60">
              Suivez les nuits sur nos réseaux
            </p>
            <div className="text-ink [&_a]:border-ink/30 [&_a]:text-ink [&_a:hover]:border-ink [&_a:hover]:bg-ink [&_a:hover]:text-cream">
              <SocialLinks />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
