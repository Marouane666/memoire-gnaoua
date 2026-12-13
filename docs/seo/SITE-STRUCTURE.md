# Structure du site : Mémoire Gnawa

## Arborescence des URL

```
/                                         Accueil
├─ /association                           Qui sommes-nous, mission, équipe, maâlem
├─ /agenda                                Prochaines dates + archive
│   └─ /agenda/[slug]                     1 page par événement
├─ /series                                Les 4 formats
│   ├─ /series/l-echo
│   ├─ /series/esu-session
│   ├─ /series/transe-et-silence
│   └─ /series/la-nuit-sacree
├─ /comprendre-le-gnawa                   PAGE PILIER
│   ├─ /comprendre-le-gnawa/la-lila-derdeba
│   ├─ /comprendre-le-gnawa/les-instruments
│   ├─ /comprendre-le-gnawa/les-mlouk-et-couleurs
│   ├─ /comprendre-le-gnawa/le-maalem
│   ├─ /comprendre-le-gnawa/patrimoine-unesco
│   └─ /comprendre-le-gnawa/histoire       (phase 2)
├─ /reserver-un-groupe-gnawa              NOUVEAU : réservations (mariages, festivals, événements)
├─ /ateliers                              Seulement si des ateliers sont proposés
├─ /galerie                               Vidéos + photos
├─ /soutenir                              Adhésion + dons
├─ /presse                                Dossier de presse, articles
├─ /contact
└─ /mentions-legales
```

Règles d'URL : minuscules, tirets, pas d'accents, mots en français, pas de date dans les URL permanentes. Slugs d'événements : `nuit-sacree-[ville]-2027-02-14`.

## Fiche par page

| Page | Mot-clé principal | H1 (proposition) | Mots min. | Schéma |
|---|---|---|---|---|
| `/` | mémoire gnawa | Mémoire Gnawa : faire vivre la tradition gnawa | 400 | `NGO` + `WebSite` |
| `/association` | association gnawa | L'association Mémoire Gnawa | 600 | `AboutPage`, `NGO`, `Person` (maâlem) |
| `/agenda` | concert gnawa [ville] | Agenda : concerts et lilas gnawa | 150 + liste | `ItemList` d'`Event` |
| `/agenda/[slug]` | [série] [ville] [date] | {Nom de l'événement} | 250 | `Event` (MusicEvent) + `BreadcrumbList` |
| `/series` | soirées gnawa | Nos séries | 300 | `CollectionPage` |
| `/series/*` | {nom de la série} gnawa | {Série} : {accroche} | 500 | `EventSeries` |
| `/comprendre-le-gnawa` | musique gnawa | Comprendre le gnawa : musique, rituel et mémoire | 1 500 | `Article` + `FAQPage` |
| `…/la-lila-derdeba` | lila gnawa | La lila gnawa (derdeba) : déroulement et sens | 1 500 | `Article` + `FAQPage` |
| `…/les-instruments` | guembri | Les instruments gnawa : guembri, qraqeb, tbel | 1 200 | `Article` + `FAQPage` |
| `…/les-mlouk-et-couleurs` | mlouk gnawa | Les mlouk et les sept couleurs | 1 200 | `Article` |
| `…/le-maalem` | maâlem gnawa | Le maâlem, maître de la tradition | 1 000 | `Article` |
| `…/patrimoine-unesco` | gnawa unesco | Les Gnawa, patrimoine de l'humanité (UNESCO 2019) | 800 | `Article` |
| `/reserver-un-groupe-gnawa` | groupe gnawa mariage | Réserver un groupe gnawa pour votre événement | 800 | `Service` + `FAQPage` |
| `/ateliers` | cours de guembri [ville] | Ateliers : guembri, qraqeb, chant | 600 | `Course` ou `Event` |
| `/galerie` | vidéo gnawa | Galerie : vidéos et photos | 200 + médias | `VideoObject` (par vidéo) |
| `/soutenir` | soutenir la culture gnawa | Soutenir Mémoire Gnawa | 400 | `DonateAction` sur `NGO` |
| `/presse` | mémoire gnawa presse | Presse | 200 | — |
| `/contact` | contact mémoire gnawa | Contact | 100 | `ContactPage` |

## Données structurées par page

**Sur tout le site (dans le layout racine) :** `NGO` (sous-type d'`Organization`) avec `name`, `alternateName` (« Association Mémoire Gnawa »), `url`, `logo`, `foundingDate`, `address` (ville), `sameAs` (Instagram, YouTube, TikTok, Wikidata plus tard), `slogan` (« Gnawa ne s'écoute pas… Gnawa se vit. »). Plus `WebSite`.

**Exemple pour une page d'événement :**
```json
{
  "@context": "https://schema.org",
  "@type": "MusicEvent",
  "name": "La Nuit Sacrée : lila gnawa",
  "startDate": "2027-02-14T20:00:00+01:00",
  "endDate": "2027-02-15T02:00:00+01:00",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": { "@type": "Place", "name": "[Lieu]", "address": { "@type": "PostalAddress", "streetAddress": "…", "addressLocality": "[Ville]", "postalCode": "…", "addressCountry": "FR" } },
  "image": ["https://memoiregnawa.fr/agenda/nuit-sacree-…/opengraph-image"],
  "description": "…",
  "offers": { "@type": "Offer", "url": "https://www.helloasso.com/…", "price": "15", "priceCurrency": "EUR", "availability": "https://schema.org/InStock", "validFrom": "2026-12-01T10:00:00+01:00" },
  "performer": { "@type": "MusicGroup", "name": "Mémoire Gnawa" },
  "organizer": { "@type": "NGO", "name": "Mémoire Gnawa", "url": "https://memoiregnawa.fr" },
  "superEvent": { "@type": "EventSeries", "name": "La Nuit Sacrée" }
}
```
Pour un événement annulé ou reporté, modifier `eventStatus` (`EventCancelled` / `EventPostponed` / `EventRescheduled`). **Ne jamais supprimer la page.**

## Maillage interne

```
            ┌──────────── Accueil ────────────┐
            ▼               ▼                 ▼
   Comprendre (pilier) ◄─► Agenda ◄──────► Réserver un groupe
     │  ▲   sous-pages    │  pages événements  ▲
     ▼  │                 ▼                    │
   Lila ◄────────► La Nuit Sacrée (série) ─────┘
   Instruments ◄──► Ateliers
   Maâlem ◄───────► Association
```

Règles :
1. Chaque sous-page renvoie vers la page pilier, et la page pilier renvoie vers chaque sous-page (un court résumé + un lien pour chacune).
2. Chaque page d'événement renvoie vers sa **série** et vers **1 page explicative** (par ex. une lila → `/la-lila-derdeba`).
3. Chaque page explicative se termine par un bloc « Vivre l'expérience » qui renvoie vers le prochain événement et la page de réservation.
4. Textes de liens descriptifs (« découvrir le déroulement d'une lila »), jamais « cliquez ici ».
5. Menu principal : Agenda · Séries · Comprendre le gnawa · Réserver · Soutenir. Le reste dans le pied de page.
6. Fil d'Ariane sur toutes les pages sauf l'accueil.

## Règles du sitemap
- N'inclure que les pages canoniques, indexables et avec un vrai contenu.
- Les événements passés restent dans le sitemap (archive). Les brouillons n'y figurent pas.
- Aucune page de tag ou de filtre dans le sitemap.
