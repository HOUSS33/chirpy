# Chirpy — backend

Backend Express + TypeScript du fil rouge Chirpy (cours React JS — M2 MBDS).
Données en mémoire : tout repart du seed à chaque redémarrage.

Basé sur le backend fourni par le cours, avec les routes dont le TP3 (partie 4) a besoin : suppression, édition et favoris.

```bash
npm install
DELAY_MS=400 npm run dev          # Git Bash / macOS / Linux
$env:DELAY_MS=400; npm run dev    # PowerShell
```

Le serveur écoute sur `http://localhost:3001` et n'accepte que l'origine `http://localhost:5173` (CORS).

Comptes du seed : `alice / alice123`, `bob / bob123`, `charlie / charlie123`.

## Routes

`🔒` = header `Authorization: Bearer <token>` obligatoire. Les erreurs ont la forme `{ "error": "message" }`.

| Méthode | Route | Corps | Réponse |
| --- | --- | --- | --- |
| GET | `/health` | | `{ status: "ok" }` |
| POST | `/auth/register` | `{ username, password, displayName }` | `201 { token, user }` |
| POST | `/auth/login` | `{ username, password }` | `{ token, user }` |
| GET | `/auth/me` 🔒 | | `PublicUser` |
| GET | `/users/:id` | | `PublicUser` |
| GET | `/posts` | | `PostView[]`, du plus récent au plus ancien |
| GET | `/posts/:id` | | `PostView` |
| POST | `/posts` 🔒 | `{ content }` (1 à 280 caractères) | `201 PostView` |
| PATCH | `/posts/:id` 🔒 | `{ content }` | `PostView` — auteur uniquement, sinon `403` |
| DELETE | `/posts/:id` 🔒 | | `204` — auteur uniquement, sinon `403` |
| POST | `/posts/:id/like` 🔒 | | `PostView` (bascule) |
| POST | `/posts/:id/bookmark` 🔒 | | `PostView` (bascule) |

```ts
interface PublicUser { id: string; username: string; displayName: string; bio: string; createdAt: string }

interface PostView {
  id: string;
  author: PublicUser;
  content: string;
  createdAt: string;
  likes: number;
  likedByMe: boolean;      // false si anonyme
  bookmarkedByMe: boolean; // false si anonyme
}
```
