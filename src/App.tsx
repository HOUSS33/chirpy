import { useState } from "react";
import { Feed } from "./components/Feed";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { SuggestionList } from "./components/SuggestionList";
import { posts as initialPosts, users } from "./data/seed";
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

  return (
    <Layout header={<Header />} sidebar={<SuggestionList users={users} />}>
      <Feed posts={posts} onToggleLike={toggleLike} />
    </Layout>
  );
}

export default App;
