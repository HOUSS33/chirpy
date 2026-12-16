import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { Post } from "../types";

// Bonus 1 : mise à jour optimiste. Le compteur change avant la réponse du serveur,
// et revient en arrière si la requête échoue.
export function useToggleLike() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (postId: string): Promise<Post> => {
      const res = await apiFetch(`/posts/${postId}/like`, { method: "POST" });
      return res.json();
    },
    onMutate: async (postId) => {
      // Une requête ["posts"] en vol écraserait notre modification : on l'annule.
      await qc.cancelQueries({ queryKey: ["posts"] });
      const previous = qc.getQueryData<Post[]>(["posts"]);
      qc.setQueryData<Post[]>(["posts"], (old) =>
        old?.map((p) =>
          p.id === postId
            ? { ...p, likedByMe: !p.likedByMe, likes: p.likedByMe ? p.likes - 1 : p.likes + 1 }
            : p,
        ),
      );
      return { previous }; // contexte transmis à onError
    },
    onError: (_err, _postId, context) => {
      if (context?.previous) qc.setQueryData(["posts"], context.previous); // retour arrière
    },
    // Succès ou échec : on se resynchronise avec le serveur.
    onSettled: () => qc.invalidateQueries({ queryKey: ["posts"] }),
  });
}
