import type { PublicUser, User } from "./types.js";

// Ce qu'on renvoie d'un utilisateur : jamais le hash du mot de passe.
export function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    bio: user.bio,
    createdAt: user.createdAt,
  };
}
