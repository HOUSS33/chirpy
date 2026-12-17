import crypto from "node:crypto";
import { Router } from "express";
import type { Request, Response } from "express";
import { z } from "zod";
import {
  deletePost,
  findPostAuthorId,
  findUserById,
  getPostView,
  insertPost,
  listPosts,
  toggleFavorite,
  toggleLike,
  updatePostContent,
} from "../data/repo.js";
import { optionalAuth, requireAuth } from "../middleware/auth.js";

const router = Router();

const createPostSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Le contenu ne peut pas être vide")
    .max(280, "Maximum 280 caractères"),
});

// Le post existe-t-il, et l'utilisateur connecté en est-il l'auteur ?
// Envoie 404 / 403 et renvoie false sinon.
function checkOwnPost(req: Request, res: Response, action: string): boolean {
  const authorId = findPostAuthorId(req.params.id);
  if (authorId === undefined) {
    res.status(404).json({ error: "Post introuvable" });
    return false;
  }
  if (authorId !== req.auth!.sub) {
    res.status(403).json({ error: `Vous ne pouvez ${action} que vos propres posts` });
    return false;
  }
  return true;
}

router.get("/", optionalAuth, (req, res) => {
  res.json(listPosts(req.auth?.sub));
});

router.get("/:id", optionalAuth, (req, res) => {
  const post = getPostView(req.params.id, req.auth?.sub);
  if (!post) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  res.json(post);
});

router.post("/", optionalAuth, requireAuth, (req, res) => {
  const parsed = createPostSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Payload invalide" });
    return;
  }
  const authorId = req.auth!.sub;
  if (!findUserById(authorId)) {
    res.status(401).json({ error: "Utilisateur introuvable" });
    return;
  }
  const id = crypto.randomUUID();
  insertPost(id, authorId, parsed.data.content, new Date().toISOString());
  res.status(201).json(getPostView(id, authorId));
});

router.post("/:id/like", optionalAuth, requireAuth, (req, res) => {
  if (findPostAuthorId(req.params.id) === undefined) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  toggleLike(req.auth!.sub, req.params.id);
  res.json(getPostView(req.params.id, req.auth!.sub));
});

// --- Jour 3 : suppression, édition, favoris -----------------------------------

router.delete("/:id", optionalAuth, requireAuth, (req, res) => {
  if (!checkOwnPost(req, res, "supprimer")) return;
  deletePost(req.params.id);
  res.status(204).end();
});

router.patch("/:id", optionalAuth, requireAuth, (req, res) => {
  if (!checkOwnPost(req, res, "modifier")) return;
  const parsed = createPostSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Payload invalide" });
    return;
  }
  updatePostContent(req.params.id, parsed.data.content);
  res.json(getPostView(req.params.id, req.auth!.sub));
});

router.post("/:id/favorite", optionalAuth, requireAuth, (req, res) => {
  if (findPostAuthorId(req.params.id) === undefined) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  toggleFavorite(req.auth!.sub, req.params.id);
  res.json(getPostView(req.params.id, req.auth!.sub));
});

export default router;
