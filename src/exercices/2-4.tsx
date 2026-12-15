// 2.4 — L'état en trop. Deux anti-patterns :
// 1. Copier une prop dans l'état : useState(posts) ne lit posts qu'au premier rendu.
// 2. Stocker ce qui peut être calculé : results se déduit de posts et de query.
// Correctif : un seul état (query), la liste filtrée est recalculée à chaque rendu.
import { useState } from "react";
import type { Post } from "../types";

interface SearchablePostsProps {
  posts: Post[];
}

export function SearchablePosts({ posts }: SearchablePostsProps) {
  const [query, setQuery] = useState("");
  const results = posts.filter((p) =>
    p.content.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Rechercher" />
      <ul>
        {results.map((p) => (
          <li key={p.id}>{p.content}</li>
        ))}
      </ul>
    </>
  );
}
