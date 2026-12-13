import { RichText } from "@/components/rich-text";
import type { Block } from "@/content/comprendre/types";

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className="mt-5 text-[1.0625rem] leading-8 text-cream/80">
          <RichText text={block.text} />
        </p>
      );

    case "list":
      return (
        <ul className="mt-5 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[1.0625rem] leading-8 text-cream/80">
              <span aria-hidden className="mt-3.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-ochre" />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );

    case "note":
      return (
        <aside className="mt-6 rounded-r-lg border-l-2 border-ember bg-ember/15 px-6 py-5">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-ochre">
            {block.title}
          </p>
          <p className="mt-2 leading-7 text-cream/85">
            <RichText text={block.text} />
          </p>
        </aside>
      );

    case "steps":
      return (
        <ol className="mt-8 space-y-0">
          {block.items.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
              {i < block.items.length - 1 && (
                <span aria-hidden className="absolute left-5 top-11 bottom-0 w-px bg-ochre/25" />
              )}
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ochre/60 font-serif text-sm font-bold text-ochre">
                {i + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="font-display text-sm uppercase tracking-[0.18em] text-cream">
                  {step.title}
                </h3>
                <p className="mt-2 leading-7 text-cream/75">
                  <RichText text={step.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "cards":
      return (
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {block.items.map((card) => (
            <div key={card.title} className="rounded-lg border border-cream/15 bg-cream/[0.03] p-5">
              <h3 className="font-serif text-xl font-bold text-ochre">{card.title}</h3>
              {card.aka && (
                <p className="mt-1 font-display text-[0.7rem] uppercase tracking-[0.2em] text-cream/50">
                  {card.aka}
                </p>
              )}
              <p className="mt-3 text-sm leading-6 text-cream/75">{card.text}</p>
            </div>
          ))}
        </div>
      );

    case "colors":
      return (
        <figure className="mt-8">
          <ul className="divide-y divide-cream/10 overflow-hidden rounded-lg border border-cream/15">
            {block.items.map((c) => (
              <li key={c.label} className="flex gap-4 bg-cream/[0.02] p-5">
                <span
                  aria-hidden
                  className="mt-1 h-9 w-9 shrink-0 rounded-full border border-cream/25 shadow-[0_0_24px_-6px_currentColor]"
                  style={{ backgroundColor: c.swatch, color: c.swatch }}
                />
                <div>
                  <p className="font-display text-[0.7rem] uppercase tracking-[0.22em] text-ochre">
                    {c.label}
                  </p>
                  <p className="mt-1 font-semibold text-cream">{c.name}</p>
                  <p className="mt-1 text-sm leading-6 text-cream/70">
                    <RichText text={c.text} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <figcaption className="mt-3 text-sm italic text-cream/50">{block.caption}</figcaption>
        </figure>
      );
  }
}
