import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";

// Fichier SQLite : backend/data/chirpy.db (ignoré par Git).
// Chemin calculé depuis ce fichier, pas depuis le dossier où l'on lance la commande.
export const DB_PATH =
  process.env.DB_PATH ?? fileURLToPath(new URL("../../data/chirpy.db", import.meta.url));

mkdirSync(dirname(DB_PATH), { recursive: true });

// node:sqlite est intégré à Node (22.13+) : aucune dépendance native à compiler.
export const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA foreign_keys = ON;   -- SQLite ne vérifie les clés étrangères que si on le demande
  PRAGMA journal_mode = WAL;  -- lectures et écritures concurrentes sans blocage

  CREATE TABLE IF NOT EXISTS users (
    id            TEXT PRIMARY KEY,
    username      TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    display_name  TEXT NOT NULL,
    bio           TEXT NOT NULL DEFAULT '',
    created_at    TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS posts (
    id         TEXT PRIMARY KEY,
    author_id  TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content    TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  -- Tables de liaison : un like (ou favori) = une ligne (utilisateur, post).
  -- La clé primaire composée interdit de liker deux fois le même post.
  CREATE TABLE IF NOT EXISTS likes (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, post_id)
  );

  CREATE TABLE IF NOT EXISTS favorites (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, post_id)
  );

  CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts(created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_likes_post ON likes(post_id);
`);

// Exécute fn dans une transaction : tout est enregistré, ou rien.
export function transaction<T>(fn: () => T): T {
  db.exec("BEGIN");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}
