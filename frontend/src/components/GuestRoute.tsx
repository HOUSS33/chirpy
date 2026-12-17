import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import type { Location } from "react-router";
import { useAuth } from "../context/AuthContext";

// L'inverse de ProtectedRoute : /login et /register sont réservées aux visiteurs.
// Un utilisateur déjà connecté repart vers la page demandée (from), sinon vers le fil.
// Utiliser le même from que LoginPage évite un conflit juste après la connexion :
// l'état passe à authed avant que LoginPage n'appelle navigate(from).
export function GuestRoute({ children }: { children: ReactNode }) {
  const { status } = useAuth();
  const location = useLocation();
  const from = (location.state as { from?: Location } | null)?.from?.pathname ?? "/feed";

  if (status === "loading") {
    return (
      <p className="feed-status" role="status">
        Vérification de la session…
      </p>
    );
  }
  if (status === "authed") return <Navigate to={from} replace />;
  return children;
}
