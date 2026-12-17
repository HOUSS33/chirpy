const API_URL = import.meta.env.VITE_API_URL;
export const TOKEN_KEY = "chirpy.token";

// Le seul endroit du code qui appelle fetch.
export async function apiFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const token = localStorage.getItem(TOKEN_KEY); // lu à chaque appel, pas une fois au chargement
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  // fetch ne lève pas d'erreur sur un 404 ou un 500 : on le fait ici, une fois pour toutes.
  if (!res.ok) {
    const body: { error?: string } = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `HTTP ${res.status}`);
  }
  return res;
}
