import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { AuthPayload } from "../types.js";

declare module "express-serve-static-core" {
  interface Request {
    auth?: AuthPayload;
  }
}

const SECRET = process.env.JWT_SECRET ?? "chirpy-dev-secret-change-me";

export function optionalAuth(req: Request, _res: Response, next: NextFunction): void {
  const header = req.header("authorization");
  if (!header?.startsWith("Bearer ")) {
    next();
    return;
  }
  const token = header.slice("Bearer ".length);
  try {
    const payload = jwt.verify(token, SECRET) as AuthPayload;
    req.auth = payload;
  } catch {
    // token invalide : on ignore, l'utilisateur reste anonyme
  }
  next();
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  if (!req.auth) {
    res.status(401).json({ error: "Authentification requise" });
    return;
  }
  next();
}

export function signToken(payload: AuthPayload): string {
  return jwt.sign(payload, SECRET, { expiresIn: "7d" });
}
