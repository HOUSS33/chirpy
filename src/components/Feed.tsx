import type { ReactNode } from "react";
import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  onToggleLike: (postId: string) => void;
  onToggleBookmark: (postId: string) => void;
  currentUserId?: string; // undefined tant que /auth/me n'a pas répondu
  emptyMessage?: ReactNode; // message personnalisé (ex. aucun résultat de recherche)
}

export function Feed({ posts, onToggleLike, onToggleBookmark, currentUserId, emptyMessage }: FeedProps) {
  // Return anticipé : le cas particulier d'abord.
  if (posts.length === 0) {
    return (
      <div className="feed-empty">
        {emptyMessage ?? (
          <>
            <p className="feed-empty__title">Aucun post pour l'instant</p>
            <p className="feed-empty__text">Les nouveaux posts apparaîtront ici.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <section className="feed" aria-label="Fil d'actualité">
      {posts.map((post) => (
        // Chaque PostCard n'a pas besoin de connaître son id : Feed le lui ajoute.
        <PostCard
          key={post.id}
          post={post}
          // Rendu conditionnel : « Supprimer » seulement sur ses propres posts.
          isOwn={post.author.id === currentUserId}
          onToggleLike={() => onToggleLike(post.id)}
          onToggleBookmark={() => onToggleBookmark(post.id)}
        />
      ))}
    </section>
  );
}
