import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

// Plus de props : l'en-tête lit l'utilisateur connecté dans le contexte.
export function Header() {
  const { user, logout } = useAuth();

  return (
    <div className="header">
      <Link to="/feed" className="header__logo" aria-label="Chirpy, accueil">
        C
      </Link>
      <h1 className="header__title">Chirpy</h1>
      <nav className="header__nav">
        {user ? (
          <>
            <Link to={`/profile/${user.username}`} className="header__link">
              @{user.username}
            </Link>
            {/* Pas de navigate : l'état passe à anon, ProtectedRoute renvoie vers /login. */}
            <button type="button" className="btn btn--outline btn--sm" onClick={logout}>
              Déconnexion
            </button>
          </>
        ) : (
          <Link to="/login" className="header__link">
            Connexion
          </Link>
        )}
      </nav>
    </div>
  );
}
