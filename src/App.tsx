import { useState } from "react";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { SuggestionList } from "./components/SuggestionList";
import { useCreatePost } from "./hooks/useCreatePost";
import { useMe } from "./hooks/useMe";
import { usePosts } from "./hooks/usePosts";
import { useToggleLike } from "./hooks/useToggleLike";
import type { SortMode, User } from "./types";

function App() {
  // Données du serveur : elles passent par TanStack Query, jamais par useState.
  const { data: posts = [], isPending, error, refetch } = usePosts();
  const { data: me } = useMe();
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();

  // État de l'interface : reste local.
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("recent");
  // Pas de route « suivre » côté serveur : les abonnements restent un état local.
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  // Valeurs dérivées : recalculées à chaque rendu, jamais stockées.
  const followingCount = followedIds.length;
  // L'API n'a pas de liste d'utilisateurs : on suggère les auteurs du fil, sauf soi-même.
  const suggestions = [...new Map(posts.map((p) => [p.author.id, p.author])).values()].filter(
    (u: User) => u.id !== me?.id,
  );
  const search = query.trim().toLowerCase();
  // toSorted() renvoie un nouveau tableau : les données du cache ne sont jamais mutées.
  const visiblePosts = posts
    .filter((p) => p.content.toLowerCase().includes(search))
    .toSorted((a, b) =>
      sort === "popular"
        ? b.likes - a.likes
        : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  function toggleFollow(userId: string) {
    setFollowedIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId],
    );
  }

  function handleCreate(content: string, onSuccess: () => void) {
    createPost.mutate(content, { onSuccess });
  }

  function handleToggleLike(postId: string) {
    toggleLike.mutate(postId);
  }

  // Suppression : partie 4 (E1).
  function handleDelete(_postId: string) {}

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
      <NewPostForm
        onCreate={handleCreate}
        pending={createPost.isPending}
        serverError={createPost.error?.message ?? null}
      />
      <FeedToolbar query={query} onQueryChange={setQuery} sort={sort} onSortChange={setSort} />
      {isPending ? (
        <p className="feed-status" role="status">
          Chargement…
        </p>
      ) : error ? (
        <div className="feed-status feed-status--error" role="alert">
          <p>Erreur : {error.message}</p>
          <button
            type="button"
            className="btn btn--outline btn--sm feed-status__retry"
            onClick={() => refetch()}
          >
            Réessayer
          </button>
        </div>
      ) : (
        <Feed
          posts={visiblePosts}
          onToggleLike={handleToggleLike}
          currentUserId={me?.id}
          onDelete={handleDelete}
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
