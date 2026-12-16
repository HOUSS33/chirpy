// Types alignés sur l'API du backend (PublicUser et PostView) :
// le backend est désormais la source de vérité.

export interface User {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  createdAt: string; // ISO 8601
}

export interface Post {
  id: string;
  author: User; // objet complet, pas un identifiant
  content: string;
  createdAt: string; // ISO 8601
  likes: number;
  likedByMe: boolean;
  bookmarkedByMe: boolean;
}

// Récents et Populaires trient le fil ; Favoris le filtre (puis trie du plus récent).
export type FeedMode = "recent" | "popular" | "favorites";
