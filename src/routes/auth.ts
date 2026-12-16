import crypto from "node:crypto";
import { Router } from "express";
import { z } from "zod";
import { store } from "../data/store.js";
import { optionalAuth, requireAuth, signToken } from "../middleware/auth.js";
import { toPublicUser } from "../views.js";

const router = Router();

function hash(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Au moins 3 caractères")
    .max(20, "Au plus 20 caractères")
    .regex(/^[a-z0-9_]+$/i, "Lettres, chiffres, underscore uniquement"),
  password: z.string().min(6, "Au moins 6 caractères"),
  displayName: z.string().trim().min(1).max(40),
});

const loginSchema = z.object({
  username: z.string().trim().min(1),
  password: z.string().min(1),
});

router.post("/register", (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Payload invalide" });
    return;
  }
  const { username, password, displayName } = parsed.data;
  if (store.usersByUsername.has(username.toLowerCase())) {
    res.status(409).json({ error: "Nom d'utilisateur déjà pris" });
    return;
  }
  const user = {
    id: crypto.randomUUID(),
    username: username.toLowerCase(),
    passwordHash: hash(password),
    displayName,
    bio: "",
    createdAt: new Date().toISOString(),
  };
  store.users.set(user.id, user);
  store.usersByUsername.set(user.username, user.id);
  const token = signToken({ sub: user.id, username: user.username });
  res.status(201).json({ token, user: toPublicUser(user) });
});

router.post("/login", (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Payload invalide" });
    return;
  }
  const { username, password } = parsed.data;
  const userId = store.usersByUsername.get(username.toLowerCase());
  const user = userId ? store.users.get(userId) : undefined;
  if (!user || user.passwordHash !== hash(password)) {
    res.status(401).json({ error: "Identifiants invalides" });
    return;
  }
  const token = signToken({ sub: user.id, username: user.username });
  res.json({ token, user: toPublicUser(user) });
});

router.get("/me", optionalAuth, requireAuth, (req, res) => {
  const user = store.users.get(req.auth!.sub);
  if (!user) {
    res.status(401).json({ error: "Utilisateur introuvable" });
    return;
  }
  res.json(toPublicUser(user));
});

export default router;
