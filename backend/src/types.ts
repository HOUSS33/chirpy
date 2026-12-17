export interface User {
  id: string;
  username: string;
  passwordHash: string;
  displayName: string;
  bio: string;
  createdAt: string;
}

export interface PublicUser {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
  likedBy: string[];
  favoritedBy: string[]; // jour 3 : favoris
}

export interface PostView {
  id: string;
  author: PublicUser;
  content: string;
  createdAt: string;
  likes: number;
  likedByMe: boolean;
  favoritedByMe: boolean; // jour 3 : favoris
}

export interface AuthPayload {
  sub: string;
  username: string;
}
