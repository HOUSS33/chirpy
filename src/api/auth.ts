// Bonus 3 : le token vit dans localStorage (clé chirpy.token).
// La page de connexion du jour 4 l'écrira avec setToken.

const TOKEN_KEY = "chirpy.token";

export function getToken(): string | null {
  try {
    // En attendant le jour 4 : repli sur le token de dev de .env.local.
    return localStorage.getItem(TOKEN_KEY) ?? import.meta.env.VITE_DEV_TOKEN ?? null;
  } catch {
    return import.meta.env.VITE_DEV_TOKEN ?? null; // localStorage indisponible
  }
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}
