import "./Header.css";

export function Header() {
  return (
    <div className="header">
      <span className="header__logo" aria-hidden="true">C</span>
      <div>
        <h1 className="header__title">Chirpy</h1>
        <p className="header__tagline">Court, direct, en 280 caractères.</p>
      </div>
    </div>
  );
}
