const API_URL = import.meta.env.VITE_API_URL;
export const TOKEN_KEY = "chirpy.token";

// Erreur renvoyée par le serveur : on garde le code HTTP pour distinguer
// un token refusé (401) d'une simple panne réseau (TypeError de fetch).
export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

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
    // Bonus 1 : token refusé en cours de session (expiré, backend redémarré).
    // apiFetch ne connaît pas React : il signale, AuthProvider écoute.
    // Sans token envoyé (mauvais mot de passe au login), un 401 n'est pas une déconnexion.
    if (res.status === 401 && token) {
      window.dispatchEvent(new Event("chirpy:logout"));
    }
    const body: { error?: string } = await res.json().catch(() => ({}));
    throw new ApiError(res.status, body.error ?? `HTTP ${res.status}`);
  }
  return res;
}
