import type { ReactNode } from "react";

interface FieldProps {
  id: string; // id du champ passé en children, relié au <label>
  label: string;
  hideLabel?: boolean; // libellé lu par les lecteurs d'écran mais masqué à l'écran
  hint?: string;
  error?: string | null;
  children: ReactNode;
}

// Libellé + n'importe quel champ + aide et erreur optionnelles.
// Réutilisable pour le futur formulaire de connexion (jour 4).
export function Field({ id, label, hideLabel = false, hint, error, children }: FieldProps) {
  return (
    <div className="field">
      <label htmlFor={id} className={hideLabel ? "sr-only" : "field__label"}>
        {label}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
