# Chirpy — backend

Backend Express + TypeScript du fil rouge Chirpy (cours React JS — M2 MBDS).
Données persistées dans une base **SQLite** (`data/chirpy.db`) : comptes, posts, likes et favoris survivent aux redémarrages.

Copie du backend officiel du cours (version jour 3 : suppression, édition et favoris), avec le stockage en mémoire remplacé par SQLite pour le TP4.

```bash
npm install
DELAY_MS=400 npm run dev          # Git Bash / macOS / Linux
$env:DELAY_MS=400; npm run dev    # PowerShell
```

Le serveur écoute sur `http://localhost:3001` et n'accepte que l'origine `http://localhost:5173` (CORS).

Node **22.13 ou plus** : SQLite passe par `node:sqlite`, intégré à Node, donc rien à compiler. Node affiche `ExperimentalWarning: SQLite is an experimental feature` au démarrage : c'est normal.

## Base de données

| Fichier | Rôle |
| --- | --- |
| `src/data/db.ts` | Ouvre `data/chirpy.db` (créé au premier lancement), active les clés étrangères, crée les tables |
| `src/data/repo.ts` | Toutes les requêtes SQL, paramétrées ; les routes n'appellent que ces fonctions |
| `src/data/seed.ts` | Remplit la base si elle est vide (3 utilisateurs, 15 posts), dans une transaction |
| `src/data/reset.ts` | `npm run db:reset` : vide la base et remet le seed |

```sql
users     (id PK, username UNIQUE COLLATE NOCASE, password_hash, display_name, bio, created_at)
posts     (id PK, author_id → users ON DELETE CASCADE, content, created_at)
likes     (user_id → users, post_id → posts ON DELETE CASCADE, PRIMARY KEY (user_id, post_id))
favorites (user_id → users, post_id → posts ON DELETE CASCADE, PRIMARY KEY (user_id, post_id))
```

- Un like ou un favori est une ligne de table de liaison ; la clé primaire composée empêche les doublons.
- Supprimer un post supprime ses likes et favoris (`ON DELETE CASCADE`).
- Le nombre de likes, `likedByMe` et `favoritedByMe` sont calculés en SQL (`COUNT`, `EXISTS`) pour l'utilisateur du token.
- Les identifiants ne changent plus au redémarrage : un token reste valide 7 jours.
- Pour repartir de zéro : `npm run db:reset`, ou supprimer le dossier `data/`.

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
| POST | `/posts/:id/favorite` 🔒 | | `PostView` (bascule) |

```ts
interface PublicUser { id: string; username: string; displayName: string; bio: string; createdAt: string }

interface PostView {
  id: string;
  author: PublicUser;
  content: string;
  createdAt: string;
  likes: number;
  likedByMe: boolean;      // false si anonyme
  favoritedByMe: boolean;  // false si anonyme
}
```
