import { Link, NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

// Plus de props : l'en-tête lit l'utilisateur connecté dans le contexte.
export function Header() {
  const { status, user, logout } = useAuth();

  return (
    <div className="header">
      <Link to="/feed" className="header__logo" aria-label="Chirpy, accueil">
        C
      </Link>
      <h1 className="header__title">Chirpy</h1>
      <nav className="header__nav">
        {/* Pendant la vérification de la session, on n'affiche ni « Connexion » ni le profil. */}
        {status === "loading" ? null : user ? (
          <>
            {/* NavLink pose la classe active sur le lien de la page courante. */}
            <NavLink to="/feed" className="header__link">
              Fil
            </NavLink>
            <NavLink to={`/profile/${user.username}`} className="header__link">
              @{user.username}
            </NavLink>
            {/* Pas de navigate : l'état passe à anon, ProtectedRoute renvoie vers /login. */}
            <button type="button" className="btn btn--outline btn--sm" onClick={logout}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="header__link">
              Connexion
            </NavLink>
            <NavLink to="/register" className="header__link">
              Inscription
            </NavLink>
          </>
        )}
      </nav>
    </div>
  );
}
