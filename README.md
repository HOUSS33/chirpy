# Chirpy

Mini réseau social construit pendant le cours React JS — M2 MBDS.
Stack : Vite 8, React 19, TypeScript strict.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # typecheck + build
npm run lint
```

## Branches

| Branche | Contenu |
| --- | --- |
| `main` | Projet Vite + React + TS nettoyé (TP1, partie 1) |
| `tp1` | TP Jour 1 : JSX, composants, props — exercices A1 à A7, fil statique, C1 à C6 |
| `tp2` | TP Jour 2 : état, événements, listes et formulaires — exercices 2.1 à 2.9, like, nouveau post, C1 à C6 |

## TP1 — ce qui est fait

- `src/exercices/A1.tsx` à `A7.tsx` : exercices courts.
- Partie 3 : `types/`, `data/seed.ts` (4 utilisateurs, 5 posts), `Avatar`, `PostHeader`, `PostBody`, `PostActions`, `PostCard`, `Feed`, `Header`.
- C1 `Layout` à trois slots (`header`, `sidebar`, `children`), grille CSS.
- C2 `SuggestionList` + `UserRow` (réutilise `Avatar`).
- C3 `formatRelativeTime(iso, now)` pure, avec `Intl.RelativeTimeFormat("fr")`.
- C4 état vide de `Feed` (return anticipé).
- C5 `Post` = union discriminée `TextPost | ImagePost` sur `kind`, composant `PostImage` ajouté.
- C6 styles : tokens et mode sombre dans `index.css`, une feuille par composant.

## TP2 — ce qui est fait

- Zod installé, kit de styles complété (`NewPostForm.css`, `FeedToolbar.css`).
- `Post` gagne `likedByMe`, `seed.ts` exporte `currentUser`.
- `src/exercices/2-1.tsx` à `2-9.ts` : exercices courts (setter fonctionnel, mutation, état dérivé, FormData, `&&` et 0, `key`, lever l'état, schéma Zod).
- Partie 3 : `posts` levé en état dans `App`, like immuable (`map` + spread), `schemas/post.ts`, `NewPostForm` contrôlé et validé par Zod, création en tête du fil.
- C1 recherche (un seul état `query`, liste filtrée calculée, insensible à la casse).
- C2 tri `SortMode = "recent" | "popular"` avec `toSorted()` ; recherche et tri se combinent.
- C3 abonnements : `followedIds: string[]` dans `App`, « Vous suivez N comptes » dérivé, `aria-pressed`.
- C4 `Ctrl/Cmd + Entrée` publie via la même fonction `submit()`.
- C5 « Supprimer » uniquement sur les posts de `currentUser`, `filter` dans `App`.
- C6 composant `Field` (label, `children`, `hint`, `error` avec `role="alert"`), utilisé par `NewPostForm`.
