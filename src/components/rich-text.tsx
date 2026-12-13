import Link from "next/link";
import type { Route } from "next";
import { Fragment } from "react";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Rend un texte en transformant [texte](/chemin) en liens. */
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const [whole, label, href] = m;
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    const cls =
      "text-ochre underline decoration-ochre/40 underline-offset-4 transition hover:decoration-ochre";
    parts.push(
      href.startsWith("/") ? (
        <Link key={i} href={href as Route} className={cls}>
          {label}
        </Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {label}
        </a>
      ),
    );
    last = i + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <Fragment>{parts}</Fragment>;
}

/** Version texte brut (pour JSON-LD). */
export function plainText(text: string) {
  return text.replace(LINK, "$1");
}
