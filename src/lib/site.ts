// Domaine définitif à confirmer (voir docs/seo/SEO-STRATEGY.md, question ouverte n° 5).
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://memoiregnawa.fr";

export const SITE_NAME = "Mémoire Gnawa";
export const SITE_LEGAL_NAME = "Association Mémoire Gnawa";
export const SITE_SLOGAN = "Gnawa ne s'écoute pas… Gnawa se vit.";

export const SOCIAL_URLS = {
  instagram: "https://www.instagram.com/memoiregnawa/",
  youtube: "https://www.youtube.com/@memoiregnawa",
  tiktok: "https://www.tiktok.com/@memoiregnawa",
} as const;

// Adresse à confirmer : utilisée par les formulaires (réservation, contact, adhésion).
export const CONTACT_EMAIL = "contact@memoiregnawa.fr";

export const SITE_SLOGAN_AR = "ݣناوة ماكاتسمعش.. ݣناوة كاتعاش";

/** Menu principal (voir docs/seo/SITE-STRUCTURE.md, règle 5). */
export const MAIN_NAV = [
  { href: "/agenda", label: "Agenda" },
  { href: "/series", label: "Séries" },
  { href: "/comprendre-le-gnawa", label: "Comprendre le gnawa" },
  { href: "/reserver-un-groupe-gnawa", label: "Réserver" },
  { href: "/soutenir", label: "Soutenir" },
] as const;

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}
