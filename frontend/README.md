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
| `tp4` | TP Jour 4 : pages et authentification — React Router, `AuthProvider`, routes protégées, E1 à E3, bonus |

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

**Backend.** Dans `../backend/` : le backend du cours, avec en plus les routes `DELETE /posts/:id`, `PATCH /posts/:id` et `POST /posts/:id/favorite` (voir `backend/README.md`).

```bash
# terminal 1
cd backend && npm install && DELAY_MS=400 npm run dev

# terminal 2
cd frontend && npm install
cp .env.example .env.local   # puis coller le token d'alice dans VITE_DEV_TOKEN
npm run dev
```

Le backend régénère les identifiants à chaque redémarrage : après un redémarrage, refaire le login d'alice, mettre à jour `VITE_DEV_TOKEN` et relancer `npm run dev`.

- Partie 1 : `src/env.d.ts`, `src/api/client.ts` (seul `fetch` du projet), types alignés sur l'API (`author` objet, `likedByMe`, `favoritedByMe` ; plus d'image ni de commentaires).
- Partie 2 : `usePosts` v1 avec `useEffect`, `AbortController` et gestion de l'`AbortError` (commit dédié).
- Partie 3 : TanStack Query — `usePosts`, `useMe` (remplace `currentUser` du seed), `useCreatePost`, `useToggleLike`. Bouton « Envoi… » pendant la création, erreur serveur dans le `Field`, bouton « Réessayer » si le fil ne charge pas. `seed.ts` supprimé.
- E1 `useDeletePost` : bouton seulement sur ses posts, erreur affichée sur la carte (403, 404…).
- E2 `useUpdatePost` + `PostEditor` : édition locale à la carte, textarea contrôlée, `PostSchema`, « Annuler » sans appel serveur.
- E3 `useToggleFavorite` : signet avec `aria-pressed`, filtre « Favoris » dérivé de `favoritedByMe`.
- Bonus 1 : like optimiste (`onMutate` / `onError` / `onSettled`).
- Bonus 3 : `src/api/auth.ts` lit le token dans `localStorage` (`chirpy.token`), avec repli sur `VITE_DEV_TOKEN`.
- Les suggestions « Qui suivre » sont les auteurs du fil (l'API n'a pas de liste d'utilisateurs) ; les abonnements restent un état local (pas de route côté serveur).

## TP4 — ce qui est fait

Quatre pages (`/feed`, `/login`, `/register`, `/profile/:username`) et une vraie connexion : plus de token copié à la main, et on reste connecté après F5. `VITE_DEV_TOKEN` a disparu, seul `VITE_API_URL` reste dans `.env.local`.

- Backend aligné sur la version officielle du jour 3 : route `/posts/:id/favorite` et champ `favoritedByMe` (le front a suivi : `useToggleFavorite`).
- Partie 1 : `react-router` (v8, tous les imports viennent de `react-router`), `apiFetch` relit le token dans `localStorage` (`chirpy.token`) à chaque appel.
- Partie 2 : `context/AuthContext.ts` (types, contexte, `useAuth`) et `context/AuthProvider.tsx` (`useReducer` à trois états `loading` / `anon` / `authed`, vérification de `/auth/me` au montage, `login` et `register` via une seule fonction `authenticate`, `queryClient.clear()` à chaque changement d'utilisateur).
- Partie 3 : `App.tsx` devient le routeur, l'ancien `App` devient `pages/FeedPage.tsx`, `ProtectedRoute` (avec `state.from` et `replace`), `LoginPage`, `Header` qui lit `useAuth()`, `Layout` avec `sidebar` optionnel. `useMe` supprimé. Le compteur « Vous suivez N comptes » est passé dans « Qui suivre ».
- E1 `RegisterPage` : schéma Zod `schemas/auth.ts` calqué sur le backend, une erreur sous chaque champ, erreur serveur affichée (409 « Nom d'utilisateur déjà pris »), connexion et arrivée sur `/feed`.
- E2 `ProfilePage` : `useParams`, posts filtrés par `author.username` depuis la query `["posts"]`, nombre de posts et likes reçus dérivés, profil sans post géré. Le nom dans `PostHeader` mène au profil. Un post créé depuis le fil apparaît sur le profil sans recharger, car les deux pages lisent la même query `["posts"]` et sa mise en cache est partagée.
- E3 `GuestRoute` : un utilisateur connecté qui ouvre `/login` ou `/register` repart vers le fil (ou vers `from`). Les noms de « Qui suivre » mènent aux profils.
- Bonus 1 : sur un 401 avec token, `apiFetch` émet `chirpy:logout`, `AuthProvider` l'écoute (avec cleanup) et repasse en `anon`.
- Bonus 2 : `NavLink` dans l'en-tête, classe `active` stylée.
- Bonus 3 : `NotFoundPage` sur `path="*"`.
- Correctif : `apiFetch` lève une `ApiError` qui garde le code HTTP. Au montage, le token n'est effacé que sur un vrai 401 : une erreur réseau (page quittée pendant `/auth/me`, backend arrêté) ne déconnecte plus l'utilisateur.
- Persistance : le backend stocke tout dans SQLite (`backend/data/chirpy.db`, via `node:sqlite`) au lieu de la mémoire. Les identifiants survivent aux redémarrages, donc la session aussi. Détails dans `backend/README.md`.
