// 2.7 — Le bug de key={index}
// En supprimant la première tâche, l'écran affiche encore « Apprendre React » et
// « Finir le TP » : avec key={index}, React voit les clés 0 et 1 rester et la clé 2
// disparaître. Il garde les deux premiers <li> (et leurs inputs, dont defaultValue
// n'est lu qu'à la création) et détruit le troisième.
// Correctif : une key stable issue des données.
import { useState } from "react";

export function Todos() {
  const [todos, setTodos] = useState([
    { id: "a", text: "Apprendre React" },
    { id: "b", text: "Finir le TP" },
    { id: "c", text: "Se reposer" },
  ]);

  function remove(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <ul>
      {todos.map((t) => (
        <li key={t.id}>
          <input defaultValue={t.text} aria-label="Tâche" />
          <button type="button" onClick={() => remove(t.id)}>
            Supprimer
          </button>
        </li>
      ))}
    </ul>
  );
}
