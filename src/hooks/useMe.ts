import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { User } from "../types";

// L'utilisateur connecté (alice avec le token de dev), demandé au serveur.
// Remplace le currentUser en dur du seed.
export function useMe() {
  return useQuery({
    queryKey: ["me"],
    queryFn: async ({ signal }): Promise<User> => {
      const res = await apiFetch("/auth/me", { signal });
      return res.json();
    },
    staleTime: Infinity, // ne change pas pendant la session
  });
}
