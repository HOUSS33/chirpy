import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { Post } from "../types";

// v2 : TanStack Query gère l'état, le cache, l'annulation et les nouvelles tentatives.
export function usePosts() {
  return useQuery({
    queryKey: ["posts"],
    queryFn: async ({ signal }): Promise<Post[]> => {
      const res = await apiFetch("/posts", { signal });
      return res.json();
    },
  });
}
