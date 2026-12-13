import type { Metadata } from "next";
import { plainText } from "@/components/rich-text";
import { hub, type GuidePage } from "@/content/comprendre";
import { SITE_LEGAL_NAME, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

export function guideMetadata(page: GuidePage): Metadata {
  return {
    title: page.metaTitle,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      type: "article",
      locale: "fr_FR",
      siteName: SITE_NAME,
      url: page.path,
      title: page.title,
      description: page.description,
      publishedTime: page.published,
      modifiedTime: page.updated,
    },
  };
}

export function breadcrumbItems(page: GuidePage) {
  const items = [{ name: "Accueil", path: "/" }, { name: hub.shortTitle, path: hub.path }];
  if (page.path !== hub.path) items.push({ name: page.shortTitle, path: page.path });
  return items;
}

/** Article + fil d'Ariane + FAQ, en un seul graphe JSON-LD. */
export function guideJsonLd(page: GuidePage) {
  const org = {
    "@type": "NGO",
    "@id": `${SITE_URL}/#organisation`,
    name: SITE_NAME,
    legalName: SITE_LEGAL_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/logo.png"),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      org,
      {
        "@type": "Article",
        "@id": `${absoluteUrl(page.path)}#article`,
        headline: page.title,
        description: page.description,
        inLanguage: "fr-FR",
        datePublished: page.published,
        dateModified: page.updated,
        mainEntityOfPage: absoluteUrl(page.path),
        author: { "@id": org["@id"] },
        publisher: { "@id": org["@id"] },
        about: { "@type": "Thing", name: "Gnawa", sameAs: "https://ich.unesco.org/fr/RL/les-gnawa-01170" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems(page).map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: absoluteUrl(item.path),
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: plainText(a) },
        })),
      },
    ],
  };
}

const MONTHS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

export function formatDateFr(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d === 1 ? "1er" : d} ${MONTHS[m - 1]} ${y}`;
}

export function readingMinutes(page: GuidePage) {
  const texts: string[] = [page.lead];
  for (const s of page.sections) {
    texts.push(s.title);
    for (const b of s.blocks) {
      if (b.type === "p") texts.push(b.text);
      else if (b.type === "note") texts.push(b.title, b.text);
      else if (b.type === "list") texts.push(...b.items);
      else if (b.type === "steps" || b.type === "cards")
        texts.push(...b.items.map((i) => `${i.title} ${i.text}`));
      else if (b.type === "colors") texts.push(...b.items.map((i) => `${i.name} ${i.text}`));
    }
  }
  for (const f of page.faq) texts.push(f.q, f.a);
  const words = texts.join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
