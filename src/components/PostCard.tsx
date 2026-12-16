import { useDeletePost } from "../hooks/useDeletePost";
import type { Post } from "../types";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  isOwn: boolean; // post de l'utilisateur connecté : on peut le supprimer
  onToggleLike: () => void;
}

export function PostCard({ post, isOwn, onToggleLike }: PostCardProps) {
  // La mutation vit dans la carte : chaque carte a son propre état (en cours, erreur).
  const deletePost = useDeletePost();

  return (
    <article className="post-card" aria-busy={deletePost.isPending}>
      <PostHeader author={post.author} createdAt={post.createdAt} />
      <PostBody content={post.content} />
      <PostActions
        likes={post.likes}
        liked={post.likedByMe}
        onToggleLike={onToggleLike}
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
