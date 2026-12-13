import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";

/** En-tête commun aux pages intérieures. */
export function PageHero({
  crumbs,
  kicker,
  title,
  lead,
  accent = "rgba(200,144,47,0.22)",
  aside,
}: {
  crumbs: { href: string; label: string }[];
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Couleur de la lueur d'arrière-plan. */
  accent?: string;
  aside?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-cream/10 pt-32 sm:pt-40">
      <div
        aria-hidden
        className="animate-ember pointer-events-none absolute -top-56 left-[70%] h-[44rem] w-[44rem] rounded-full"
        style={{ background: `radial-gradient(circle, ${accent} 0%, transparent 65%)` }}
      />
      <div className="relative mx-auto max-w-[90rem] px-5 pb-16 sm:px-10 sm:pb-24">
        <nav aria-label="Fil d'Ariane" className="rise">
          <ol className="flex flex-wrap items-center gap-x-2 font-display text-[0.68rem] uppercase tracking-[0.22em] text-cream/45">
            <li>
              <Link href="/" className="transition hover:text-ochre">
                Accueil
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                <span aria-hidden className="text-ochre/60">/</span>
                {i < crumbs.length - 1 ? (
                  <Link href={c.href as Route} className="transition hover:text-ochre">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-cream/70">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-14 grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="rise font-display text-xs uppercase tracking-[0.35em] text-ochre" style={{ animationDelay: "80ms" }}>
              {kicker}
            </p>
            <h1 className="unveil mt-5 max-w-5xl font-display text-[clamp(3rem,9vw,8.5rem)] font-medium uppercase leading-[0.88] tracking-[-0.01em]" style={{ animationDelay: "150ms" }}>
              {title}
            </h1>
            {lead && (
              <div className="rise mt-10 max-w-2xl text-xl leading-relaxed text-cream/80 sm:text-2xl sm:leading-relaxed" style={{ animationDelay: "350ms" }}>
                {lead}
              </div>
            )}
          </div>
          {aside && (
            <div className="rise" style={{ animationDelay: "450ms" }}>
              {aside}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/** Petit intitulé de section : « 01 — Titre ». */
export function SectionLabel({ n, children, className = "" }: { n?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-4 font-display text-[0.7rem] uppercase tracking-[0.32em] text-ochre ${className}`}>
      {n && <span className="text-cream/40">{n}</span>}
      <span aria-hidden className="h-px w-10 bg-ochre/60" />
      {children}
    </p>
  );
}

/** Bouton principal / secondaire. */
export function ButtonLink({
  href,
  children,
  variant = "solid",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "line" | "dark";
  external?: boolean;
}) {
  const cls =
    variant === "solid"
      ? "bg-ochre text-ink hover:bg-cream"
      : variant === "dark"
        ? "bg-ink text-cream hover:bg-ember"
        : "border border-cream/30 text-cream hover:border-ochre hover:text-ochre";
  const className = `group inline-flex items-center gap-4 px-6 py-4 font-display text-xs uppercase tracking-[0.25em] transition ${cls}`;
  const inner = (
    <>
      {children}
      <span aria-hidden className="transition-transform group-hover:translate-x-1">
        →
      </span>
    </>
  );
  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={className} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href as Route} className={className}>
      {inner}
    </Link>
  );
}
