// 2.5 — Contrôlé ou non contrôlé ?
// Ici on ne fait rien de la valeur avant l'envoi : le non contrôlé suffit.
// L'input a besoin d'un `name` pour être retrouvé par FormData,
// et data.get() renvoie string | File | null : String(… ?? "") garantit une chaîne.
import type { FormEvent } from "react";

export function Form() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const content = String(data.get("content") ?? "");
    console.log(content);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="content" aria-label="Contenu" />
      <button type="submit">OK</button>
    </form>
  );
}
