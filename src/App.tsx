import { useState } from "react";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { SuggestionList } from "./components/SuggestionList";
import { currentUser, users } from "./data/seed";
import { usePosts } from "./hooks/usePosts";
import type { SortMode } from "./types";

function App() {
  // Les posts viennent du backend (v1 : useEffect + fetch).
  const { posts, loading, error } = usePosts();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("recent");
  // Lu par Header, modifié par les suggestions : l'état vit dans leur ancêtre commun.
  // On stocke des identifiants, pas des copies d'objets User.
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  const followingCount = followedIds.length; // dérivé
  const suggestions = users.filter((u) => u.id !== currentUser.id);

  // Valeurs dérivées : recalculées à chaque rendu, jamais stockées.
  const search = query.trim().toLowerCase();
  // toSorted() renvoie un nouveau tableau : l'état posts n'est jamais muté.
  const visiblePosts = posts
    .filter((p) => p.content.toLowerCase().includes(search))
    .toSorted((a, b) =>
      sort === "popular"
        ? b.likes - a.likes
        : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  // v1 : création, like et suppression modifiaient un état local qui n'existe plus.
  // Laissés de côté : la v2 (TanStack Query) les remplace par des mutations.
  function toggleLike(_postId: string) {}
  function deletePost(_postId: string) {}

  function toggleFollow(userId: string) {
    setFollowedIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId],
    );
  }

  function handleCreate(_content: string) {}

  return (
    <Layout
      header={<Header followingCount={followingCount} />}
      sidebar={
        <SuggestionList
          users={suggestions}
          followedIds={followedIds}
          onToggleFollow={toggleFollow}
        />
      }
    >
      <NewPostForm onCreate={handleCreate} />
      <FeedToolbar query={query} onQueryChange={setQuery} sort={sort} onSortChange={setSort} />
      {loading ? (
        <p className="feed-status" role="status">Chargement…</p>
      ) : error ? (
        <p className="feed-status feed-status--error" role="alert">
          Erreur : {error.message}
        </p>
      ) : (
        <Feed
          posts={visiblePosts}
          onToggleLike={toggleLike}
          currentUserId={currentUser.id}
          onDelete={deletePost}
          emptyMessage={
            search !== "" ? (
              <p className="feed-empty__title">Aucun post ne contient « {query.trim()} »</p>
            ) : undefined
          }
        />
      )}
    </Layout>
  );
}

export default App;
