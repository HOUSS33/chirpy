import type { Post, PostView, PublicUser, User } from "./types.js";

export function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    bio: user.bio,
    createdAt: user.createdAt,
  };
}

export function toPostView(post: Post, author: User, currentUserId: string | undefined): PostView {
  return {
    id: post.id,
    author: toPublicUser(author),
    content: post.content,
    createdAt: post.createdAt,
    likes: post.likedBy.length,
    likedByMe: currentUserId !== undefined && post.likedBy.includes(currentUserId),
    bookmarkedByMe: currentUserId !== undefined && post.bookmarkedBy.includes(currentUserId),
  };
}
