import crypto from "node:crypto";
import { Router } from "express";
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
    favoritedBy: [],
  };
  store.posts.set(post.id, post);
  res.status(201).json(toPostView(post, author, authorId));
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

// --- Jour 3 : suppression, édition, favoris -----------------------------------

router.delete("/:id", optionalAuth, requireAuth, (req, res) => {
  const post = store.posts.get(req.params.id);
  if (!post) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  if (post.authorId !== req.auth!.sub) {
    res.status(403).json({ error: "Vous ne pouvez supprimer que vos propres posts" });
    return;
  }
  store.posts.delete(post.id);
  res.status(204).end();
});

router.patch("/:id", optionalAuth, requireAuth, (req, res) => {
  const post = store.posts.get(req.params.id);
  if (!post) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  if (post.authorId !== req.auth!.sub) {
    res.status(403).json({ error: "Vous ne pouvez modifier que vos propres posts" });
    return;
  }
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

router.post("/:id/favorite", optionalAuth, requireAuth, (req, res) => {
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
  const idx = post.favoritedBy.indexOf(userId);
  if (idx >= 0) {
    post.favoritedBy.splice(idx, 1);
  } else {
    post.favoritedBy.push(userId);
  }
  res.json(toPostView(post, author, userId));
});

export default router;
