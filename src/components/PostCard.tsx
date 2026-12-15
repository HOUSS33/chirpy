import type { Post } from "../types";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import { PostImage } from "./PostImage";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  onToggleLike: () => void;
  onDelete?: () => void;
}

// PostCard reçoit l'objet entier ; chaque sous-composant ne reçoit que ce qu'il utilise.
export function PostCard({ post, onToggleLike, onDelete }: PostCardProps) {
  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      <PostBody content={post.content} />
      {/* Ici TypeScript sait que post est un ImagePost : imageUrl est accessible. */}
      {post.kind === "image" && <PostImage src={post.imageUrl} alt={post.imageAlt} />}
      <PostActions
        likes={post.likes}
        comments={post.comments}
        liked={post.likedByMe}
        onToggleLike={onToggleLike}
        onDelete={onDelete}
      />
    </article>
  );
}
