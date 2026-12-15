import { useState } from "react";
import { Feed } from "./components/Feed";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { SuggestionList } from "./components/SuggestionList";
import { currentUser, posts as initialPosts, users } from "./data/seed";
import type { Post } from "./types";

function App() {
  // État levé : App est l'unique propriétaire de la liste des posts.
  const [posts, setPosts] = useState<Post[]>(initialPosts);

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
    <Layout header={<Header />} sidebar={<SuggestionList users={users} />}>
      <NewPostForm onCreate={handleCreate} />
      <Feed posts={posts} onToggleLike={toggleLike} />
    </Layout>
  );
}

export default App;
