import crypto from "node:crypto";
import { Router } from "express";
import type { Request, Response } from "express";
import { z } from "zod";
import { store } from "../data/store.js";
import { optionalAuth, requireAuth } from "../middleware/auth.js";
import { toPostView } from "../views.js";

const router = Router();

const createPostSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Le contenu ne peut pas être vide")
    .max(280, "Maximum 280 caractères"),
});

router.get("/", optionalAuth, (req, res) => {
  const posts = Array.from(store.posts.values())
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((p) => {
      const author = store.users.get(p.authorId);
      if (!author) {
        throw new Error(`auteur ${p.authorId} introuvable`);
      }
      return toPostView(p, author, req.auth?.sub);
    });
  res.json(posts);
});

router.get("/:id", optionalAuth, (req, res) => {
  const post = store.posts.get(req.params.id);
  if (!post) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  const author = store.users.get(post.authorId);
  if (!author) {
    res.status(500).json({ error: "Auteur manquant" });
    return;
  }
  res.json(toPostView(post, author, req.auth?.sub));
});

router.post("/", optionalAuth, requireAuth, (req, res) => {
  const parsed = createPostSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Payload invalide" });
    return;
  }
  const authorId = req.auth!.sub;
  const author = store.users.get(authorId);
  if (!author) {
    res.status(401).json({ error: "Utilisateur introuvable" });
    return;
  }
  const post = {
    id: crypto.randomUUID(),
    authorId,
    content: parsed.data.content,
    createdAt: new Date().toISOString(),
    likedBy: [],
    bookmarkedBy: [],
  };
  store.posts.set(post.id, post);
  res.status(201).json(toPostView(post, author, authorId));
});

// Le post existe-t-il, et l'utilisateur connecté en est-il l'auteur ?
// Renvoie le post, ou envoie l'erreur (404 / 403) et renvoie undefined.
function findOwnPost(req: Request, res: Response) {
  const post = store.posts.get(req.params.id);
  if (!post) {
    res.status(404).json({ error: "Post introuvable" });
    return undefined;
  }
  if (post.authorId !== req.auth!.sub) {
    res.status(403).json({ error: "Vous ne pouvez modifier que vos propres posts" });
    return undefined;
  }
  return post;
}

router.delete("/:id", optionalAuth, requireAuth, (req, res) => {
  const post = findOwnPost(req, res);
  if (!post) return;
  store.posts.delete(post.id);
  res.status(204).end();
});

router.patch("/:id", optionalAuth, requireAuth, (req, res) => {
  const post = findOwnPost(req, res);
  if (!post) return;
  // Même validation que la création.
  const parsed = createPostSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Payload invalide" });
    return;
  }
  const author = store.users.get(post.authorId);
  if (!author) {
    res.status(500).json({ error: "Auteur manquant" });
    return;
  }
  post.content = parsed.data.content;
  res.json(toPostView(post, author, req.auth!.sub));
});

router.post("/:id/like", optionalAuth, requireAuth, (req, res) => {
  const post = store.posts.get(req.params.id);
  if (!post) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  const author = store.users.get(post.authorId);
  if (!author) {
    res.status(500).json({ error: "Auteur manquant" });
    return;
  }
  const userId = req.auth!.sub;
  const idx = post.likedBy.indexOf(userId);
  if (idx >= 0) {
    post.likedBy.splice(idx, 1);
  } else {
    post.likedBy.push(userId);
  }
  res.json(toPostView(post, author, userId));
});

// Bascule : ajoute ou retire le post des favoris de l'utilisateur connecté.
router.post("/:id/bookmark", optionalAuth, requireAuth, (req, res) => {
  const post = store.posts.get(req.params.id);
  if (!post) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  const author = store.users.get(post.authorId);
  if (!author) {
    res.status(500).json({ error: "Auteur manquant" });
    return;
  }
  const userId = req.auth!.sub;
  const idx = post.bookmarkedBy.indexOf(userId);
  if (idx >= 0) {
    post.bookmarkedBy.splice(idx, 1);
  } else {
    post.bookmarkedBy.push(userId);
  }
  res.json(toPostView(post, author, userId));
});

export default router;
