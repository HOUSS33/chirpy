// A2 — Du HTML au JSX (7 changements + un Fragment)
// for → htmlFor, class → className, tabindex="0" → tabIndex={0},
// onclick="track()" → onClick={onTrack} (on passe la fonction, on ne l'appelle pas),
// <input> → <input />, <!-- --> → {/* */}, style en objet camelCase.
// Bonus : trois éléments frères → un Fragment comme parent unique.

interface EmailFieldProps {
  onTrack: () => void;
}

export function EmailField({ onTrack }: EmailFieldProps) {
  return (
    <>
      <label htmlFor="email" className="label">Email</label>
      <input id="email" type="email" tabIndex={0} onClick={onTrack} />
      {/* TODO : message d'aide */}
      <p style={{ color: "red", fontWeight: "bold" }}>Champ requis</p>
    </>
  );
}
