import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  onToggleLike: (postId: string) => void;
}

export function Feed({ posts, onToggleLike }: FeedProps) {
  // Return anticipé : le cas particulier d'abord.
  if (posts.length === 0) {
    return (
      <div className="feed-empty">
        <p className="feed-empty__title">Aucun post pour l'instant</p>
        <p className="feed-empty__text">Les nouveaux posts apparaîtront ici.</p>
      </div>
    );
  }

  return (
    <section className="feed" aria-label="Fil d'actualité">
      {posts.map((post) => (
        // Chaque PostCard n'a pas besoin de connaître son id : Feed le lui ajoute.
        <PostCard key={post.id} post={post} onToggleLike={() => onToggleLike(post.id)} />
      ))}
    </section>
  );
}
