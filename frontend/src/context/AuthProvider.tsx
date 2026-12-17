import { useEffect, useReducer } from "react";
import type { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ApiError, apiFetch, TOKEN_KEY } from "../api/client";
import type { User } from "../types";
import { AuthContext } from "./AuthContext";
import type { AuthAction, AuthState } from "./AuthContext";

function authReducer(_state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "login":
      return { status: "authed", user: action.user };
    case "logout":
      return { status: "anon" };
  }
}

// Appelée une seule fois (3e argument de useReducer) : un token → on le vérifie.
function initAuth(): AuthState {
  return localStorage.getItem(TOKEN_KEY) ? { status: "loading" } : { status: "anon" };
}

interface AuthResponse {
  token: string;
  user: User;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, undefined, initAuth);
  const queryClient = useQueryClient();

  // Au montage (F5) : le token est-il encore valide ? Seul le serveur le sait.
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    const ctrl = new AbortController();
    apiFetch("/auth/me", { signal: ctrl.signal })
      .then((res) => res.json())
      .then((user: User) => dispatch({ type: "login", user }))
      .catch((err: Error) => {
        if (err.name === "AbortError") return;
        // On n'efface le token que si le serveur l'a refusé (401). Une erreur réseau
        // (backend arrêté, page quittée pendant la requête) ne dit rien du token :
        // l'effacer déconnecterait l'utilisateur à tort. Le prochain F5 réessaiera.
        if (err instanceof ApiError && err.status === 401) {
          localStorage.removeItem(TOKEN_KEY);
        }
        dispatch({ type: "logout" });
      });
    return () => ctrl.abort();
  }, []);

  // Bonus 1 : apiFetch signale un 401 pendant la session → on repasse en anon.
  useEffect(() => {
    function handleLogout() {
      localStorage.removeItem(TOKEN_KEY);
      queryClient.clear();
      dispatch({ type: "logout" });
    }
    window.addEventListener("chirpy:logout", handleLogout);
    return () => window.removeEventListener("chirpy:logout", handleLogout); // cleanup
  }, [queryClient]);

  // login et register font la même chose une fois la réponse reçue.
  async function authenticate(path: string, body: object) {
    // Pas de test de res.ok : apiFetch lève déjà l'erreur avec le message du serveur.
    const res = await apiFetch(path, { method: "POST", body: JSON.stringify(body) });
    const { token, user } = (await res.json()) as AuthResponse;
    // Le token et l'état changent toujours ensemble.
    localStorage.setItem(TOKEN_KEY, token);
    queryClient.clear(); // likedByMe en cache était calculé pour l'utilisateur précédent
    dispatch({ type: "login", user });
  }

  async function login(username: string, password: string) {
    await authenticate("/auth/login", { username, password });
  }

  async function register(username: string, password: string, displayName: string) {
    await authenticate("/auth/register", { username, password, displayName });
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    queryClient.clear();
    dispatch({ type: "logout" });
  }

  const user = state.status === "authed" ? state.user : null;
  return (
    <AuthContext.Provider value={{ status: state.status, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
