import { useState } from "react";
import { useDeletePost } from "../hooks/useDeletePost";
import type { Post } from "../types";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostEditor } from "./PostEditor";
import { PostHeader } from "./PostHeader";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  isOwn: boolean; // post de l'utilisateur connecté : on peut le modifier et le supprimer
  onToggleLike: () => void;
  onToggleBookmark: () => void;
}

export function PostCard({ post, isOwn, onToggleLike, onToggleBookmark }: PostCardProps) {
  // La mutation vit dans la carte : chaque carte a son propre état (en cours, erreur).
  const deletePost = useDeletePost();
  // « En cours d'édition » n'intéresse que cette carte : état local.
  const [isEditing, setIsEditing] = useState(false);

  return (
    <article className="post-card" aria-busy={deletePost.isPending}>
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {isEditing ? (
        <PostEditor
          postId={post.id}
          initialContent={post.content}
          onClose={() => setIsEditing(false)}
        />
      ) : (
        <PostBody content={post.content} />
      )}
      <PostActions
        likes={post.likes}
        liked={post.likedByMe}
        onToggleLike={onToggleLike}
        bookmarked={post.bookmarkedByMe}
        onToggleBookmark={onToggleBookmark}
        onEdit={isOwn && !isEditing ? () => setIsEditing(true) : undefined}
        onDelete={isOwn ? () => deletePost.mutate(post.id) : undefined}
        deleting={deletePost.isPending}
      />
      {/* Si le serveur refuse (403, 404…), on le dit : rien ne disparaît en silence. */}
      {deletePost.error && (
        <p className="post-card__error" role="alert">
          Suppression impossible : {deletePost.error.message}
        </p>
      )}
    </article>
  );
}
