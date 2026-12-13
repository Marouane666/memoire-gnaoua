# Stratégie SEO : Mémoire Gnawa

> Statut : planification (nouveau site, encore en `noindex`). Date : 30/11/2026.
> Voir aussi : [Mots-clés](KEYWORDS.md) · [Structure du site](SITE-STRUCTURE.md) · [Concurrents](COMPETITOR-ANALYSIS.md) · [Calendrier éditorial](CONTENT-CALENDAR.md) · [Feuille de route](IMPLEMENTATION-ROADMAP.md)

## 1. La situation en un paragraphe

Sur Google, les recherches en français sur le gnawa se partagent en deux. Les recherches **informatives** (« musique gnawa », « lila gnawa », « guembri ») renvoient vers Wikipédia, l'UNESCO et la presse marocaine. Les recherches **d'événements** (« concert gnawa Paris ») renvoient vers des agrégateurs (Songkick, JDS, paris.fr) et des pages Facebook. **Aucune association en France n'a de vrai site web.** Les groupes gnawa français n'existent que sur Facebook et Instagram, que Google indexe très mal. L'objectif : devenir *le* site de référence en français sur le gnawa, tenu par des gens qui le pratiquent, et transformer ce public en spectateurs, en réservations, en adhérents et en donateurs.

## 2. Objectifs et indicateurs

| Objectif | Ce que ça veut dire | Indicateur |
|---|---|---|
| **Être trouvé sur le nom** | « mémoire gnawa » → notre site en 1ʳᵉ position, avec liens annexes | Position sur la marque, liens annexes affichés |
| **Gagner les sujets « comprendre »** | Top 5 sur « lila gnawa », « derdeba », « guembri », « mlouk gnawa » | Positions sur 20 mots-clés principaux |
| **Remplir les événements** | Les événements apparaissent dans les résultats Événements de Google et se classent sur « concert gnawa [ville] » | Clics vers les pages événements → clics billetterie |
| **Obtenir des réservations** | Mariages, festivals et salles réservent la troupe via le site | Formulaires de contact (type = réservation) |
| **Développer le soutien** | Les visiteurs deviennent adhérents et donateurs | Clics vers HelloAsso / adhésions |

### Objectifs chiffrés (estimations : aucune donnée de volume de recherche n'était disponible)

| Indicateur | Lancement | 3 mois | 6 mois | 12 mois |
|---|---|---|---|---|
| Pages indexées | 0 | 15–20 | 30–40 | 50–70 |
| Clics organiques / mois | 0 | 50–150 | 300–700 | 1 000–3 000 |
| Mots-clés dans le top 10 | 0 | 5–10 (marque + longue traîne) | 20–40 | 60–120 |
| Domaines référents | 0 | 5–10 | 15–25 | 30–50 |
| Core Web Vitals | — | Tous « Bon » (LCP < 2,5 s, INP < 200 ms, CLS < 0,1) | Maintenir | Maintenir |
| Demandes de réservation / mois | 0 | 1–2 | 3–5 | 5–10 |

## 3. La stratégie : quatre piliers

### Pilier 1 : Autorité thématique (« Comprendre le gnawa »)
Une page pilier et 5 à 8 sous-pages détaillées, chacune ciblant un groupe de recherches (voir [KEYWORDS.md](KEYWORDS.md)). Ces pages apportent l'essentiel du trafic. Règles :
- **Répondre d'abord.** Les 2–3 premières phrases de chaque page donnent une définition claire et citable, que reprennent les extraits optimisés de Google et les réponses des IA (AI Overviews, ChatGPT, Perplexity).
- **Couvrir toutes les orthographes.** gnawa / gnaoua / gnaoui / gnawi, guembri / gumbri / hajhouj / sintir, qraqeb / krakeb, derdeba / lila. Les variantes apparaissent naturellement dans les titres, le texte et les FAQ.
- **Montrer l'expérience vécue.** C'est notre principal avantage sur Wikipédia : vraies photos et vidéos de nos lilas (avec consentement), paroles de notre maâlem, auteurs nommés, sources (UNESCO, ouvrages d'ethnomusicologie).
- **Respecter le sacré.** Certaines parties de la lila ne se filment pas et ne s'expliquent pas en détail. Le dire ouvertement *renforce* la confiance, et c'est ce qu'il faut faire.

### Pilier 2 : Des événements qui se classent (Agenda + Séries)
- Une page indexable par événement (`/agenda/[slug]`) avec les données structurées `Event`. Les événements deviennent éligibles aux résultats Événements de Google, une source de trafic majeure pour les concerts.
- Les événements passés restent en ligne comme archive (dates passées, Google les gère correctement). Ils construisent l'autorité et prouvent que l'association est active.
- Chacune des 4 séries (L'Écho, Esu Session, Transe & Silence, La Nuit Sacrée) a une page permanente. Avec le temps, les noms des séries deviennent des mots-clés de marque.
- Ville dans les titres : « Lila gnawa à [Ville] – La Nuit Sacrée, 14 février 2027 ».

### Pilier 3 : Page de réservation (prestations)
« groupe gnawa mariage », « troupe gnawa pour soirée » et « animation gnawa » sont des **recherches commerciales à forte valeur**, auxquelles seules des pages Facebook et des annuaires répondent aujourd'hui. Une page `/reserver-un-groupe-gnawa` (formules, durées, vidéos, formulaire de devis) est sans doute la page la plus utile pour les revenus de l'association. *Cette page ne figurait pas dans la première liste ; elle est ajoutée ici.*

### Pilier 4 : Autorité et liens (hors site)
Un nouveau domaine n'a aucune autorité. Ces sources de liens font bouger les positions :
- **Agendas d'événements :** OpenAgenda, l'agenda « Que faire à… » de la ville, Sortir à Paris, JDS, Bandsintown et Songkick (toujours avec un lien vers la page de l'événement).
- **Partenaires :** salles, centres culturels, instituts culturels, Institut du monde arabe, associations marocaines, festivals. Demander à chacun un lien vers notre page.
- **Presse :** Yabiladi, Le Desk, TelQuel, Le Monde Afrique, presse locale, blogs musicaux. Une page presse avec un dossier téléchargeable facilite les articles.
- **Graphe de connaissances :** une fiche Wikidata pour l'association et des liens `sameAs` cohérents (Instagram, YouTube, TikTok). Ne pas s'ajouter soi-même sur Wikipédia (conflit d'intérêts), mais y être cité grâce à la presse.
- **YouTube :** chaque description de vidéo renvoie vers la page correspondante du site.

## 4. Socle technique (Next.js)

| Domaine | Mise en œuvre |
|---|---|
| Rendu | Toutes les pages pré-générées en statique (SSG). Pages événements via `generateStaticParams` |
| Métadonnées | `metadataBase`, modèle de titre `%s · Mémoire Gnawa`, `description` unique par page, `alternates.canonical` |
| Découverte | `app/sitemap.ts` (avec `lastModified`), `app/robots.ts` (autorise les robots des IA) |
| Réseaux sociaux | `opengraph-image.tsx` par événement et par série (image générée avec titre, date, logo) |
| Données structurées | JSON-LD par type de page (voir [SITE-STRUCTURE.md](SITE-STRUCTURE.md#données-structurées-par-page)) |
| Images | `next/image`, WebP/AVIF, `alt` descriptif en français, noms de fichiers parlants (`lila-gnawa-maalem-guembri.jpg`) |
| Performance | Polices déjà auto-hébergées (Fontsource). Objectif LCP < 2,5 s sur mobile. Vidéos YouTube chargées à la demande (miniature d'abord, lecteur au clic) |
| Texte dans les images | Le slogan en darija est aujourd'hui une image. Il doit aussi exister en vrai texte `lang="ar"` |
| Langues | Français sur `/`. Anglais sur `/en` plus tard, avec `hreflang` |
| Domaine | Court, avec le nom : `memoiregnawa.fr` (ou `.org`). Rediriger toutes les autres variantes vers un seul domaine canonique |
| Mise en ligne | Retirer `robots: { index: false }` de `layout.tsx` **uniquement** quand les pages principales sont prêtes |

## 5. E-E-A-T (signaux de confiance)

- **Qui nous sommes :** identité légale de l'association (numéro RNA, président·e, siège) sur `/association` et `/mentions-legales`.
- **Des personnes nommées :** le maâlem et les musiciens, chacun avec photo et biographie. Articles signés par un auteur avec sa bio.
- **Des preuves :** archive datée des événements, articles de presse, logos des partenaires, vidéos de nos propres prestations.
- **Des sources :** citer l'UNESCO (inscription 2019) et des ouvrages de référence (par ex. Viviana Pâques, *La religion des esclaves* ; Bertrand Hell, *Le tourbillon des génies*) sur les pages « Comprendre ».
- **De la fraîcheur :** une mention « Mis à jour le … » sur chaque article. Mettre à jour les pages piliers au moins deux fois par an.

## 6. Risques et parades

| Risque | Parade |
|---|---|
| L'association ne peut pas publier régulièrement | Calendrier de 2 contenus/mois maximum. Chaque page d'événement est déjà un contenu. Réutiliser les explications données pendant les soirées |
| Pages d'événements trop pauvres (juste une date) | Modèle minimum : 250 mots ou plus, programme, présentation de la série, photos, infos pratiques |
| Contenu sacré mal utilisé ou filmé sans accord | Charte de contenu : ce qui peut être montré, accord écrit pour filmer, validation par le maâlem |
| Pas de ville choisie → SEO local faible | Choisir la ville principale avant le lancement (voir questions ouvertes) |
| Contenu en double avec les réseaux sociaux | Le site publie en premier (source canonique). Les publications sociales renvoient vers lui |

## 7. Questions ouvertes (à trancher avant la phase 1)

1. **Ville / région principale** des événements et ateliers (nécessaire dans les titres, les données structurées et les agendas).
2. **Ateliers :** proposez-vous des cours de guembri, qraqeb ou danse ? (Décide de l'existence de `/ateliers`.)
3. **Billetterie et soutien :** HelloAsso ? Billetweb ? (Nécessaire pour `offers.url` et `/soutenir`.)
4. **Réservations :** quelles formules la troupe peut-elle proposer (mariage, festival, entreprise, lila sur demande) ?
5. **Nom de domaine** à acheter.
