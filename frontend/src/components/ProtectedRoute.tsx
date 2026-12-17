import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { status } = useAuth();
  const location = useLocation();

  // loading : on attend la réponse de /auth/me, sans rediriger ni afficher la page.
  if (status === "loading") {
    return (
      <p className="feed-status" role="status">
        Vérification de la session…
      </p>
    );
  }
  if (status === "anon") {
    // from : la page demandée, pour y revenir après la connexion.
    // replace : la page protégée ne reste pas dans l'historique.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}
