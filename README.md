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
| `tp3` | TP Jour 3 : branchement au backend — `useEffect` puis TanStack Query, E1 à E3, bonus |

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

## TP3 — ce qui est fait

Le fil vient du backend : créations, likes, éditions, suppressions et favoris restent après F5.

**Backend.** Il faut la version [`chirpy-backend`](https://github.com/HOUSS33/chirpy-backend), qui ajoute au backend du cours les routes `DELETE /posts/:id`, `PATCH /posts/:id` et `POST /posts/:id/bookmark` (voir son README).

```bash
# terminal 1 — à côté du dossier chirpy
cd ../chirpy-backend && npm install && DELAY_MS=400 npm run dev

# terminal 2
cp .env.example .env.local   # puis coller le token d'alice dans VITE_DEV_TOKEN
npm run dev
```

Le backend régénère les identifiants à chaque redémarrage : après un redémarrage, refaire le login d'alice, mettre à jour `VITE_DEV_TOKEN` et relancer `npm run dev`.

- Partie 1 : `src/env.d.ts`, `src/api/client.ts` (seul `fetch` du projet), types alignés sur l'API (`author` objet, `likedByMe`, `bookmarkedByMe` ; plus d'image ni de commentaires).
- Partie 2 : `usePosts` v1 avec `useEffect`, `AbortController` et gestion de l'`AbortError` (commit dédié).
- Partie 3 : TanStack Query — `usePosts`, `useMe` (remplace `currentUser` du seed), `useCreatePost`, `useToggleLike`. Bouton « Envoi… » pendant la création, erreur serveur dans le `Field`, bouton « Réessayer » si le fil ne charge pas. `seed.ts` supprimé.
- E1 `useDeletePost` : bouton seulement sur ses posts, erreur affichée sur la carte (403, 404…).
- E2 `useUpdatePost` + `PostEditor` : édition locale à la carte, textarea contrôlée, `PostSchema`, « Annuler » sans appel serveur.
- E3 `useToggleBookmark` : signet avec `aria-pressed`, filtre « Favoris » dérivé de `bookmarkedByMe`.
- Bonus 1 : like optimiste (`onMutate` / `onError` / `onSettled`).
- Bonus 3 : `src/api/auth.ts` lit le token dans `localStorage` (`chirpy.token`), avec repli sur `VITE_DEV_TOKEN`.
- Les suggestions « Qui suivre » sont les auteurs du fil (l'API n'a pas de liste d'utilisateurs) ; les abonnements restent un état local (pas de route côté serveur).
