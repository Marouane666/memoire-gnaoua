import Image from "next/image";

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/memoiregnawa/",
    icon: (
      <path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 4.6a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4Zm0 8.6a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8Zm5.4-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z" />
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@memoiregnawa",
    icon: (
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/memoiregnawa",
    icon: (
      <path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z" />
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@memoiregnawa",
    icon: (
      <path d="M16.6 2h-3.4v13.5a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9.3a6.3 6.3 0 1 0 5.5 6.2V8.7a8.1 8.1 0 0 0 4.7 1.5V6.8a4.7 4.7 0 0 1-4.7-4.8Z" />
    ),
  },
];

const series = ["L'Écho", "Esu Session", "Transe & Silence", "La Nuit Sacrée"];

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      {/* Warm ambient glow */}
      <div
        aria-hidden
        className="animate-glow pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,144,47,0.22)_0%,rgba(138,59,28,0.12)_40%,transparent_70%)]"
      />

      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        <Image
          src="/logo.png"
          alt="Mémoire Gnawa"
          width={305}
          height={328}
          priority
          className="h-auto w-44 sm:w-56"
        />

        <p className="mt-10 font-serif text-2xl italic leading-snug sm:text-3xl">
          Gnawa ne s&apos;écoute pas…
          <br />
          <span className="font-bold not-italic">Gnawa se vit.</span>
        </p>

        <Image
          src="/tagline-ar.png"
          alt="ݣناوة ماكاتسمعش.. ݣناوة كاتعاش"
          width={367}
          height={48}
          className="mt-5 h-auto w-56 opacity-70 sm:w-64"
        />

        <div className="mt-12 h-px w-16 bg-ochre/60" />

        <h1 className="mt-8 font-display text-sm uppercase tracking-[0.35em] text-ochre">
          Site en construction
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-cream/75">
          L&apos;association Mémoire Gnawa prépare son nouveau site. En
          attendant, retrouvez nos concerts, nos lilas et nos sessions sur nos
          réseaux.
        </p>

        <ul className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-1 font-display text-xs uppercase tracking-[0.2em] text-cream/50">
          {series.map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              {i > 0 && (
                <span aria-hidden className="hidden text-ochre/60 sm:inline">
                  ·
                </span>
              )}
              {s}
            </li>
          ))}
        </ul>

        <nav aria-label="Réseaux sociaux" className="mt-10 flex gap-4">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition hover:border-ochre hover:bg-ochre/10 hover:text-ochre"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                {s.icon}
              </svg>
            </a>
          ))}
        </nav>
      </div>

      <footer className="relative z-10 mt-16 text-xs text-cream/40">
        © 2026 Association Mémoire Gnawa · Organisation à
        but non lucratif · France
      </footer>
    </main>
  );
}
