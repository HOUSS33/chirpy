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

export interface PostView {
  id: string;
  author: PublicUser;
  content: string;
  createdAt: string;
  likes: number;
  likedByMe: boolean;
  favoritedByMe: boolean;
}

export interface AuthPayload {
  sub: string;
  username: string;
}
