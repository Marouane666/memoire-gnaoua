"use client";

import Link from "next/link";
import Image from "next/image";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MAIN_NAV, SITE_SLOGAN } from "@/lib/site";
import { SocialLinks } from "@/components/socials";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Le menu est ouvert « pour une page » : il se referme tout seul quand on change de page.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean) => setOpenOn(v ? pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled && !open
            ? "border-b border-cream/10 bg-ink/80 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-6 px-5 py-4 sm:px-10">
          <Link href="/" className="group flex items-center gap-3" aria-label="Mémoire Gnawa, accueil">
            <Image src="/logo.png" alt="" width={305} height={328} className="h-10 w-auto" priority />
            <span className="font-serif text-base font-bold leading-none tracking-wide text-cream transition group-hover:text-ochre">
              Mémoire
              <br />
              <span className="text-ochre transition group-hover:text-cream">Gnawa</span>
            </span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {MAIN_NAV.map((item) => {
                const active = isActive(item.href);
                const cta = item.href === "/reserver-un-groupe-gnawa";
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href as Route}
                      aria-current={active ? "page" : undefined}
                      className={
                        cta
                          ? "inline-block border border-ochre px-4 py-2 font-display text-[0.72rem] uppercase tracking-[0.22em] text-ochre transition hover:bg-ochre hover:text-ink"
                          : `relative font-display text-[0.72rem] uppercase tracking-[0.22em] transition hover:text-ochre ${
                              active ? "text-ochre" : "text-cream/75"
                            } after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-ochre after:transition-all ${
                              active ? "after:w-full" : "after:w-0 hover:after:w-full"
                            }`
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="relative z-50 flex items-center gap-3 font-display text-[0.72rem] uppercase tracking-[0.22em] text-cream lg:hidden"
          >
            <span>{open ? "Fermer" : "Menu"}</span>
            <span aria-hidden className="flex w-6 flex-col gap-1.5">
              <span className={`h-px bg-current transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px bg-current transition ${open ? "-translate-y-[3.5px] -rotate-45" : "w-4 self-end"}`} />
            </span>
          </button>
        </div>
      </header>

      {/* Menu plein écran (mobile) */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-5 pb-10 pt-28 lg:hidden"
      >
        <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(163,36,42,0.35),transparent_65%)]" />
        <nav aria-label="Menu mobile" className="relative">
          <ol className="space-y-1">
            {[{ href: "/", label: "Accueil" }, ...MAIN_NAV, { href: "/association", label: "L'association" }, { href: "/contact", label: "Contact" }].map(
              (item, i) => (
                <li key={item.href} className="rise" style={{ animationDelay: `${60 + i * 50}ms` }}>
                  <Link
                    href={item.href as Route}
                    className="flex items-baseline gap-4 border-b border-cream/10 py-3 font-display text-3xl uppercase tracking-tight text-cream transition hover:text-ochre"
                  >
                    <span className="w-6 font-sans text-xs normal-case tracking-normal text-ochre/80">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ol>
        </nav>
        <div className="relative flex items-end justify-between gap-4">
          <p className="max-w-[12rem] font-serif text-sm leading-snug text-cream/70">{SITE_SLOGAN}</p>
          <SocialLinks />
        </div>
      </div>
    </>
  );
}
