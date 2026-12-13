/**
 * Les quatre séries de Mémoire Gnawa.
 * Textes de présentation à relire et valider par l'association
 * (formats, durées et lieux habituels).
 */

export type Serie = {
  slug: string;
  name: string;
  /** Numéro d'ordre affiché. */
  index: string;
  tagline: string;
  /** Couleur de la série (empruntée aux mlouk). */
  color: string;
  /** Couleur de texte lisible sur `color`. */
  onColor: string;
  /** Moment de la nuit associé, pour l'identité visuelle. */
  hour: string;
  description: string;
  format: { label: string; value: string }[];
  body: string[];
  forWho: string;
  /** Page « Comprendre » la plus proche. */
  learn: { href: string; label: string };
};

export const series: Serie[] = [
  {
    slug: "l-echo",
    name: "L'Écho",
    index: "01",
    tagline: "Ce que les anciens chantaient, nous le rechantons.",
    color: "#86b6d9",
    onColor: "#110e0c",
    hour: "21:00",
    description:
      "L'Écho, la série de Mémoire Gnawa qui fait résonner le répertoire traditionnel : un concert-rencontre où la musique gnawa se joue, se raconte et se transmet.",
    format: [
      { label: "Format", value: "Concert-rencontre" },
      { label: "Durée", value: "≈ 2 h" },
      { label: "Pour", value: "Tous publics" },
    ],
    body: [
      "Un chant gnawa ne s'invente pas : il se reçoit. L'Écho est le rendez-vous où nous rejouons le répertoire tel que nos aînés nous l'ont transmis, et où nous prenons le temps de dire d'où il vient.",
      "Entre deux morceaux, le maâlem raconte : le sens d'un chant, l'histoire d'un instrument, le nom d'une famille d'esprits. On écoute, on comprend, et l'on repart avec un peu de cette mémoire.",
    ],
    forWho:
      "Pour celles et ceux qui découvrent le gnawa, pour les familles, pour les écoles et les centres culturels.",
    learn: { href: "/comprendre-le-gnawa", label: "Comprendre le gnawa : musique, rituel et mémoire" },
  },
  {
    slug: "esu-session",
    name: "Esu Session",
    index: "02",
    tagline: "Au carrefour, le guembri rencontre les autres musiques.",
    color: "#d9b43b",
    onColor: "#110e0c",
    hour: "23:00",
    description:
      "Esu Session, la série de Mémoire Gnawa dédiée aux rencontres : le guembri et les qraqeb croisent le jazz, les musiques africaines et électroniques.",
    format: [
      { label: "Format", value: "Session ouverte" },
      { label: "Durée", value: "≈ 3 h" },
      { label: "Pour", value: "Musiciens & curieux" },
    ],
    body: [
      "Esu est, dans plusieurs traditions d'Afrique de l'Ouest, le gardien des carrefours. Nos sessions portent son nom parce qu'elles se tiennent là où les chemins se croisent.",
      "Le guembri tient la basse, les qraqeb tiennent le temps, et d'autres musiciens viennent s'y poser : jazz, afrobeat, musiques électroniques. Comme Randy Weston ou Pharoah Sanders avant nous, nous croyons que la tradition est assez solide pour dialoguer.",
    ],
    forWho:
      "Pour les musiciens qui veulent jouer avec des gnawa, et pour les publics de club et de festival.",
    learn: { href: "/comprendre-le-gnawa/les-instruments", label: "Les instruments gnawa : guembri, qraqeb et tbel" },
  },
  {
    slug: "transe-et-silence",
    name: "Transe & Silence",
    index: "03",
    tagline: "Entre deux battements, il y a tout un monde.",
    color: "#6b3f7a",
    onColor: "#f3edd3",
    hour: "02:00",
    description:
      "Transe & Silence, la série intimiste de Mémoire Gnawa : une écoute rapprochée de la musique gnawa, en petit comité, entre transe et recueillement.",
    format: [
      { label: "Format", value: "Écoute intimiste" },
      { label: "Durée", value: "≈ 1 h 30" },
      { label: "Pour", value: "Jauge réduite" },
    ],
    body: [
      "La transe gnawa ne vient pas du volume : elle vient de la répétition, de la respiration, du temps qu'on lui laisse. Transe & Silence se joue en petit comité, au plus près des musiciens, souvent sans sonorisation.",
      "On y entend ce que la scène couvre d'habitude : le frottement de la corde du guembri, le souffle du chœur, le silence qui suit la fin d'un chant.",
    ],
    forWho:
      "Pour les auditeurs attentifs, les lieux patrimoniaux, les salons de musique et les retraites.",
    learn: { href: "/comprendre-le-gnawa/le-maalem", label: "Le maâlem, maître de la tradition" },
  },
  {
    slug: "la-nuit-sacree",
    name: "La Nuit Sacrée",
    index: "04",
    tagline: "Du crépuscule à l'aube, la lila.",
    color: "#a3242a",
    onColor: "#f3edd3",
    hour: "00:00",
    description:
      "La Nuit Sacrée, la lila de Mémoire Gnawa : une nuit de musique gnawa, du crépuscule à l'aube, ouverte à toutes et à tous dans le respect du rituel.",
    format: [
      { label: "Format", value: "Lila (nuit rituelle)" },
      { label: "Durée", value: "Du soir à l'aube" },
      { label: "Pour", value: "Sur réservation" },
    ],
    body: [
      "La Nuit Sacrée est notre lila : la grande cérémonie gnawa, avec sa procession, ses couleurs, ses encens et ses familles d'esprits invoquées l'une après l'autre jusqu'au matin.",
      "Nous l'ouvrons à un public plus large que le cercle familial, à une condition : le respect. Certaines parties ne se filment pas et ne se commentent pas. Le maâlem guide la nuit ; nous vous guidons avant d'y entrer.",
    ],
    forWho:
      "Pour celles et ceux qui veulent vivre le gnawa tel qu'il se pratique, et pas seulement l'écouter.",
    learn: { href: "/comprendre-le-gnawa/la-lila-derdeba", label: "La lila gnawa (derdeba) : déroulement et sens" },
  },
];

export function getSerie(slug: string) {
  return series.find((s) => s.slug === slug);
}
