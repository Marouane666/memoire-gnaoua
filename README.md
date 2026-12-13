# Mémoire Gnawa — site web

Site de l'Association Mémoire Gnawa. Pour l'instant : page de maintenance (« Site en construction »).

## Stack

- Next.js (App Router, TypeScript)
- Tailwind CSS v4
- Polices auto-hébergées via Fontsource : Cinzel Decorative (titres, slogan), Oswald (labels), Inter (texte)

## Démarrer

```bash
pnpm install
pnpm dev
```

Puis ouvrir http://localhost:3000

## Fichiers clés

- `src/app/page.tsx` : page de maintenance (texte, réseaux sociaux)
- `src/app/globals.css` : couleurs de la charte (`ink`, `cream`, `ochre`, `ember`, `forest`)
- `public/logo.png`, `public/tagline-ar.png` : logo et slogan en darija (extraits d'une image ; à remplacer par les fichiers vectoriels SVG dès que possible)

## À vérifier

- Lien TikTok (supposé `@memoiregnawa`)
- La page est en `noindex` tant que le site est en maintenance (voir `metadata` dans `src/app/layout.tsx`)
