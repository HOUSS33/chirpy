export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string; // chaîne vide = pas d'image, on affiche les initiales
  bio: string;
}

// Champs communs à tous les posts.
interface BasePost {
  id: string;
  author: User;
  content: string; // texte du post (légende pour un post image)
  createdAt: string; // date ISO 8601, ex. "2026-12-14T08:30:00Z"
  likes: number;
  comments: number;
  likedByMe: boolean;
}

export interface TextPost extends BasePost {
  kind: "text";
}

export interface ImagePost extends BasePost {
  kind: "image";
  imageUrl: string;
  imageAlt: string;
}

// Union discriminée sur `kind` : TypeScript refuse post.imageUrl
// tant qu'on n'a pas vérifié que post.kind === "image".
export type Post = TextPost | ImagePost;

export type SortMode = "recent" | "popular";
