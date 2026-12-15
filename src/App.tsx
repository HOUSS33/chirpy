import { useState } from "react";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { SuggestionList } from "./components/SuggestionList";
import { currentUser, posts as initialPosts, users } from "./data/seed";
import type { Post, SortMode } from "./types";

function App() {
  // État levé : App est l'unique propriétaire de la liste des posts.
  const [posts, setPosts] = useState<Post[]>(initialPosts);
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

  function toggleLike(postId: string) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likedByMe ? p.likes - 1 : p.likes + 1,
            }
          : p,
      ),
    );
  }

  function deletePost(postId: string) {
    setPosts((prev) => prev.filter((p) => p.id !== postId)); // nouveau tableau
  }

  function toggleFollow(userId: string) {
    setFollowedIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId],
    );
  }

  function handleCreate(content: string) {
    const newPost: Post = {
      kind: "text",
      id: crypto.randomUUID(), // généré une fois, à la création
      author: currentUser,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      likedByMe: false,
    };
    setPosts((prev) => [newPost, ...prev]); // en tête, sans muter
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
      <NewPostForm onCreate={handleCreate} />
      <FeedToolbar query={query} onQueryChange={setQuery} sort={sort} onSortChange={setSort} />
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
    </Layout>
  );
}

export default App;
