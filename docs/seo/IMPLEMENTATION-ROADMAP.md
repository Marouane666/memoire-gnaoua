# Feuille de route : Mémoire Gnawa

## Phase 1 : Fondations (semaines 1 à 4)
**Décisions :** ville principale, nom de domaine, outil de billetterie et de dons, formules de réservation, ateliers oui/non.

**Technique (Next.js)**
- [ ] Acheter le domaine ; définir `metadataBase` ; un seul domaine canonique (redirection `www` ↔ sans `www`)
- [ ] `metadata` racine : modèle de titre, description par défaut, Open Graph, carte `twitter`
- [ ] `app/sitemap.ts`, `app/robots.ts` (autoriser GPTBot, ClaudeBot, PerplexityBot, Google-Extended)
- [ ] Composant JSON-LD ; `NGO` + `WebSite` sur tout le site
- [ ] Source du contenu : MDX ou JSON dans `content/` (événements, séries, articles), typé
- [ ] Modèle de page événement avec schéma `MusicEvent` + image OG générée
- [ ] Composant fil d'Ariane + `BreadcrumbList`
- [ ] Slogan en darija en vrai texte (`lang="ar"`, `dir="rtl"`)
- [ ] Vidéos YouTube chargées à la demande (miniature → lecteur au clic)
- [ ] Mesure d'audience : Google Search Console (propriété de domaine) + un outil respectueux de la vie privée (Plausible / Umami) ou GA4 avec bandeau de consentement

**Contenu :** Accueil, Association, Agenda (+ premiers événements), Comprendre (pilier), La lila, Réserver, Soutenir, Contact, Mentions légales.

**Mise en ligne :** retirer le `noindex` → soumettre le sitemap dans Search Console → demander l'indexation de l'accueil et de la page pilier.

## Phase 2 : Développement (semaines 5 à 12)
- [ ] Pages des 4 séries, Instruments, Maâlem, UNESCO, Galerie (`VideoObject`)
- [ ] Chaque nouvel événement : sa page + publication sur OpenAgenda, l'agenda de la ville, JDS, Sortir à…, Bandsintown
- [ ] Fiche Wikidata de l'association ; `sameAs` partout
- [ ] YouTube : réécrire les descriptions avec un lien vers la page correspondante
- [ ] Demander des liens aux partenaires et aux salles (modèle d'e-mail)
- [ ] Fiche Google Business Profile **uniquement si** l'association a un lieu où elle reçoit du public (sinon, s'en passer : les agendas d'événements suffisent)

## Phase 3 : Montée en puissance (mois 4 à 6)
- [ ] Mlouk, Histoire, page Presse + dossier, guide du Festival d'Essaouira (avant avril)
- [ ] Page Ateliers (si proposés)
- [ ] Relations presse (Yabiladi, Le Desk, TelQuel, presse locale, blogs musicaux)
- [ ] Premier bilan Search Console : améliorer les pages classées entre la 5ᵉ et la 20ᵉ position (titres, ajout des questions que les gens recherchent)
- [ ] Contrôle des Core Web Vitals (PageSpeed Insights, mobile)

## Phase 4 : Autorité (mois 7 à 12)
- [ ] Articles de fond (grands maâlems, femmes gnawa, diaspora)
- [ ] Version anglaise `/en` avec `hreflang` (commencer par la page pilier, l'agenda et la réservation)
- [ ] Partenariats : universités et ethnomusicologie (par ex. conférences de l'INALCO), institutions culturelles
- [ ] Page de bilan annuel + mise à jour de toutes les pages piliers
- [ ] En option : sections en arabe pour la diaspora

## Routine mensuelle (30 min)
1. Search Console → nouvelles requêtes avec des impressions → les ajouter aux pages concernées
2. Vérifier les erreurs des pages événements dans le rapport « Événements » des résultats enrichis
3. Bien marquer les événements passés ou annulés (`eventStatus`)
4. Publier les événements du mois suivant sur les agendas externes

## Qui fait quoi (à attribuer)
| Tâche | Responsable |
|---|---|
| Développement du site, données structurées, SEO technique | Développeur |
| Rédaction des pages explicatives (avec le maâlem) | Responsable contenu |
| Photos et vidéos (avec consentement) | Responsable médias |
| Publication des événements et démarchage des partenaires | Communication |
| Bilan mensuel Search Console | Développeur / communication |
