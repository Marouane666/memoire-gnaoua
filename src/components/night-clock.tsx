"use client";

import { useEffect, useState } from "react";

/**
 * L'horloge de la lila : au fil du défilement de la page d'accueil,
 * l'heure avance du crépuscule (20:00) jusqu'à l'aube (06:00).
 */
const START = 20 * 60; // 20:00
const SPAN = 10 * 60; // jusqu'à 06:00

function format(minutes: number) {
  const m = Math.round(minutes / 5) * 5;
  const h = Math.floor(m / 60) % 24;
  return `${String(h).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

export function NightClock() {
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-4 mix-blend-difference xl:flex"
    >
      <span className="font-display text-[0.62rem] uppercase tracking-[0.3em] text-cream/60 [writing-mode:vertical-rl]">
        Crépuscule
      </span>
      <div className="relative h-56 w-px bg-cream/25">
        <span className="absolute left-0 top-0 w-px bg-cream" style={{ height: `${p * 100}%` }} />
        <span
          className="absolute -left-[3.5px] h-2 w-2 rounded-full bg-cream"
          style={{ top: `calc(${p * 100}% - 4px)` }}
        />
      </div>
      <span className="font-display text-sm tabular-nums tracking-[0.12em] text-cream [writing-mode:vertical-rl]">{format(START + p * SPAN)}</span>
      <span className="font-display text-[0.62rem] uppercase tracking-[0.3em] text-cream/60 [writing-mode:vertical-rl]">
        Aube
      </span>
    </div>
  );
}
