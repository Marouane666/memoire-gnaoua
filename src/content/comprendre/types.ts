/**
 * Contenu des pages « Comprendre le gnawa ».
 *
 * Dans les textes, un lien s'écrit [texte du lien](/chemin).
 * À relire et valider par le maâlem de l'association avant la mise en ligne :
 * les pratiques (ordre des couleurs, noms, déroulement de la lila) varient
 * selon les villes et les lignées.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "note"; title: string; text: string }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "cards"; items: { title: string; aka?: string; text: string }[] }
  | {
      type: "colors";
      caption: string;
      items: { label: string; swatch: string; name: string; text: string }[];
    };

export type Section = {
  /** Ancre utilisée dans le sommaire (#id). */
  id: string;
  title: string;
  blocks: Block[];
};

export type GuidePage = {
  /** Chemin complet de la page, ex. "/comprendre-le-gnawa/la-lila-derdeba". */
  path: string;
  /** Nom court (fil d'Ariane, cartes). */
  shortTitle: string;
  /** H1 de la page. */
  title: string;
  /** Balise <title> (sans le suffixe « · Mémoire Gnawa »). */
  metaTitle: string;
  /** Méta-description, 150–160 caractères. */
  description: string;
  /** Réponse directe en 2–3 phrases, affichée sous le H1. */
  lead: string;
  /** Résumé pour les cartes de la page pilier. */
  summary: string;
  /** Date de mise à jour, format AAAA-MM-JJ. */
  updated: string;
  published: string;
  sections: Section[];
  faq: { q: string; a: string }[];
  sources: { label: string; href?: string }[];
  /** Chemins des pages à proposer en fin d'article. */
  related: string[];
};
