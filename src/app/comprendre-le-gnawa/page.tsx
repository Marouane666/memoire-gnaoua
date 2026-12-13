import Link from "next/link";
import type { Route } from "next";
import { GuideArticle } from "@/components/guide/guide-article";
import { guideMetadata } from "@/components/guide/guide-seo";
import { guidePages, hub } from "@/content/comprendre";

export const metadata = guideMetadata(hub);

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

export default function ComprendreLeGnawaPage() {
  return (
    <GuideArticle
      page={hub}
      kicker="Le guide"
      afterLead={
        <section aria-labelledby="explorer" className="border-b border-cream/10 bg-cream/[0.02]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <h2
              id="explorer"
              className="text-center font-display text-xs uppercase tracking-[0.35em] text-ochre"
            >
              Explorer la tradition
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {guidePages.map((p, i) => (
                <li key={p.path}>
                  <Link
                    href={p.path as Route}
                    className="group flex h-full flex-col rounded-lg border border-cream/15 p-5 transition hover:-translate-y-0.5 hover:border-ochre/60 hover:bg-ochre/5"
                  >
                    <span className="font-serif text-sm font-bold text-ochre/80">
                      {ROMAN[i]}
                    </span>
                    <span className="mt-3 font-serif text-lg font-bold leading-snug text-cream">
                      {p.shortTitle}
                    </span>
                    <span className="mt-2 flex-1 text-sm leading-6 text-cream/65">
                      {p.summary}
                    </span>
                    <span className="mt-4 font-display text-[0.7rem] uppercase tracking-[0.2em] text-cream/50 transition group-hover:text-ochre">
                      Lire →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      }
    />
  );
}
