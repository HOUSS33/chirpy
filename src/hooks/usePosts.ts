import { useEffect, useState } from "react";
import { apiFetch } from "../api/client";
import type { Post } from "../types";

// v1 : chargement à la main avec useEffect.
export function usePosts(): { posts: Post[]; loading: boolean; error: Error | null } {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    apiFetch("/posts", { signal: ctrl.signal })
      .then((res) => res.json())
      .then((data: Post[]) => setPosts(data))
      .catch((err: Error) => {
        // Annuler une requête la fait échouer avec AbortError : ce n'est pas une vraie erreur.
        if (err.name !== "AbortError") setError(err);
      })
      .finally(() => {
        // Le finally de la requête annulée (StrictMode) ne doit pas couper le chargement.
        if (!ctrl.signal.aborted) setLoading(false);
      });
    return () => ctrl.abort(); // cleanup : annule si le composant est démonté
  }, []); // une seule fois, au montage

  return { posts, loading, error };
}
