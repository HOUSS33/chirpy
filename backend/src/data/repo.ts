import { db } from "./db.js";
import type { PostView, User } from "../types.js";

// Toutes les requêtes SQL du backend sont ici : les routes ne voient que des fonctions.
// Requêtes paramétrées (?, :nom) : jamais de concaténation, donc pas d'injection SQL.

interface UserRow {
  id: string;
  username: string;
  password_hash: string;
  display_name: string;
  bio: string;
  created_at: string;
}

interface PostViewRow {
  id: string;
  content: string;
  created_at: string;
  author_id: string;
  author_username: string;
  author_display_name: string;
  author_bio: string;
  author_created_at: string;
  likes: number;
  liked_by_me: number; // SQLite n'a pas de booléen : 0 ou 1
  favorited_by_me: number;
}

function toUser(row: UserRow): User {
  return {
    id: row.id,
    username: row.username,
    passwordHash: row.password_hash,
    displayName: row.display_name,
    bio: row.bio,
    createdAt: row.created_at,
  };
}

function toPostView(row: PostViewRow): PostView {
  return {
    id: row.id,
    author: {
      id: row.author_id,
      username: row.author_username,
      displayName: row.author_display_name,
      bio: row.author_bio,
      createdAt: row.author_created_at,
    },
    content: row.content,
    createdAt: row.created_at,
    likes: row.likes,
    likedByMe: row.liked_by_me === 1,
    favoritedByMe: row.favorited_by_me === 1,
  };
}

// --- Utilisateurs ---------------------------------------------------------------

const findUserByIdStmt = db.prepare("SELECT * FROM users WHERE id = ?");
const findUserByUsernameStmt = db.prepare("SELECT * FROM users WHERE username = ?"); // COLLATE NOCASE
const insertUserStmt = db.prepare(
  `INSERT INTO users (id, username, password_hash, display_name, bio, created_at)
   VALUES (:id, :username, :passwordHash, :displayName, :bio, :createdAt)`,
);
const countUsersStmt = db.prepare("SELECT COUNT(*) AS n FROM users");

export function findUserById(id: string): User | undefined {
  const row = findUserByIdStmt.get(id) as UserRow | undefined;
  return row ? toUser(row) : undefined;
}

export function findUserByUsername(username: string): User | undefined {
  const row = findUserByUsernameStmt.get(username) as UserRow | undefined;
  return row ? toUser(row) : undefined;
}

export function insertUser(user: User): void {
  insertUserStmt.run({ ...user });
}

export function countUsers(): number {
  return (countUsersStmt.get() as { n: number }).n;
}

// --- Posts ----------------------------------------------------------------------

// Le post, son auteur, son nombre de likes et l'état « liké / en favori » pour :me.
// :me vaut NULL pour un visiteur anonyme : les EXISTS renvoient alors 0.
const POST_VIEW_SQL = `
  SELECT p.id, p.content, p.created_at,
         u.id AS author_id, u.username AS author_username, u.display_name AS author_display_name,
         u.bio AS author_bio, u.created_at AS author_created_at,
         (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes,
         EXISTS (SELECT 1 FROM likes l WHERE l.post_id = p.id AND l.user_id = :me) AS liked_by_me,
         EXISTS (SELECT 1 FROM favorites f WHERE f.post_id = p.id AND f.user_id = :me) AS favorited_by_me
  FROM posts p
  JOIN users u ON u.id = p.author_id`;

const listPostsStmt = db.prepare(`${POST_VIEW_SQL} ORDER BY p.created_at DESC`);
const getPostViewStmt = db.prepare(`${POST_VIEW_SQL} WHERE p.id = :id`);
const findPostAuthorStmt = db.prepare("SELECT author_id FROM posts WHERE id = ?");
const insertPostStmt = db.prepare(
  "INSERT INTO posts (id, author_id, content, created_at) VALUES (?, ?, ?, ?)",
);
const updatePostStmt = db.prepare("UPDATE posts SET content = ? WHERE id = ?");
const deletePostStmt = db.prepare("DELETE FROM posts WHERE id = ?"); // likes et favoris suivent (CASCADE)

export function listPosts(me: string | undefined): PostView[] {
  return (listPostsStmt.all({ me: me ?? null }) as unknown as PostViewRow[]).map(toPostView);
}

export function getPostView(id: string, me: string | undefined): PostView | undefined {
  const row = getPostViewStmt.get({ id, me: me ?? null }) as PostViewRow | undefined;
  return row ? toPostView(row) : undefined;
}

// undefined si le post n'existe pas
export function findPostAuthorId(id: string): string | undefined {
  const row = findPostAuthorStmt.get(id) as { author_id: string } | undefined;
  return row?.author_id;
}

export function insertPost(id: string, authorId: string, content: string, createdAt: string): void {
  insertPostStmt.run(id, authorId, content, createdAt);
}

export function updatePostContent(id: string, content: string): void {
  updatePostStmt.run(content, id);
}

export function deletePost(id: string): void {
  deletePostStmt.run(id);
}

// --- Likes et favoris (bascule) -------------------------------------------------

const deleteLikeStmt = db.prepare("DELETE FROM likes WHERE user_id = ? AND post_id = ?");
const insertLikeStmt = db.prepare("INSERT INTO likes (user_id, post_id) VALUES (?, ?)");
const deleteFavoriteStmt = db.prepare("DELETE FROM favorites WHERE user_id = ? AND post_id = ?");
const insertFavoriteStmt = db.prepare("INSERT INTO favorites (user_id, post_id) VALUES (?, ?)");

// Si la ligne existait, on vient de la supprimer ; sinon on l'ajoute.
export function toggleLike(userId: string, postId: string): void {
  const { changes } = deleteLikeStmt.run(userId, postId);
  if (changes === 0) insertLikeStmt.run(userId, postId);
}

export function toggleFavorite(userId: string, postId: string): void {
  const { changes } = deleteFavoriteStmt.run(userId, postId);
  if (changes === 0) insertFavoriteStmt.run(userId, postId);
}

export function addLike(userId: string, postId: string): void {
  insertLikeStmt.run(userId, postId);
}
