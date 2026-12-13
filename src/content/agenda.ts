/**
 * Agenda de Mémoire Gnawa.
 *
 * Pour annoncer une date, ajoutez une entrée à `events` :
 * {
 *   slug: "nuit-sacree-paris-2027-02-14",
 *   serie: "la-nuit-sacree",
 *   title: "La Nuit Sacrée : lila gnawa",
 *   start: "2027-02-14T20:00:00+01:00",
 *   venue: "Nom du lieu",
 *   city: "Paris",
 *   ticketUrl: "https://www.helloasso.com/…",
 * }
 * Les dates passées restent en ligne (archive) : ne les supprimez pas.
 */

export type AgendaEvent = {
  slug: string;
  /** Slug de la série (voir content/series.ts). */
  serie: string;
  title: string;
  /** Date ISO avec fuseau. */
  start: string;
  venue: string;
  city: string;
  ticketUrl?: string;
  status?: "prevu" | "complet" | "annule" | "reporte";
};

export const events: AgendaEvent[] = [];

const fmtDay = new Intl.DateTimeFormat("fr-FR", { day: "2-digit", timeZone: "Europe/Paris" });
const fmtMonth = new Intl.DateTimeFormat("fr-FR", { month: "short", timeZone: "Europe/Paris" });
const fmtFull = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Paris",
});

export function eventDateParts(iso: string) {
  const d = new Date(iso);
  return { day: fmtDay.format(d), month: fmtMonth.format(d).replace(".", ""), full: fmtFull.format(d) };
}

/** Tri par date croissante (pas de comparaison avec « aujourd'hui » : le site est statique). */
export function sortedEvents() {
  return [...events].sort((a, b) => a.start.localeCompare(b.start));
}
