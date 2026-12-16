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
import { useToggleBookmark } from "./hooks/useToggleBookmark";
import { useToggleLike } from "./hooks/useToggleLike";
import type { FeedMode, User } from "./types";

function App() {
  // Données du serveur : elles passent par TanStack Query, jamais par useState.
  const { data: posts = [], isPending, error, refetch } = usePosts();
  const { data: me } = useMe();
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();
  const toggleBookmark = useToggleBookmark();

  // État de l'interface : reste local.
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<FeedMode>("recent"); // tri ou filtre Favoris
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
  // Le filtre Favoris est dérivé de bookmarkedByMe, renvoyé par le serveur.
  const visiblePosts = posts
    .filter((p) => sort !== "favorites" || p.bookmarkedByMe)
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

  function handleToggleBookmark(postId: string) {
    toggleBookmark.mutate(postId);
  }

  function handleToggleLike(postId: string) {
    toggleLike.mutate(postId);
  }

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
          onToggleBookmark={handleToggleBookmark}
          currentUserId={me?.id}
          emptyMessage={
            search !== "" ? (
              <p className="feed-empty__title">Aucun post ne contient « {query.trim()} »</p>
            ) : sort === "favorites" ? (
              <>
                <p className="feed-empty__title">Aucun favori pour l'instant</p>
                <p className="feed-empty__text">Cliquez sur le signet d'un post pour le retrouver ici.</p>
              </>
            ) : undefined
          }
        />
      )}
    </Layout>
  );
}

export default App;
