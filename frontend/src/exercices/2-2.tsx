// 2.2 — Le bouton refusé par TypeScript
// Erreur : Type 'void' is not assignable to type 'MouseEventHandler<HTMLButtonElement>'.
// onClick={onDelete(id)} APPELLE onDelete pendant le rendu : en JS pur, chaque todo
// serait supprimé dès son affichage (et boucle de rendus si ça met à jour un état).
// Correctif : passer une fonction que React appellera au clic.

interface TodoItemProps {
  id: string;
  text: string;
  onDelete: (id: string) => void;
}

export function TodoItem({ id, text, onDelete }: TodoItemProps) {
  return (
    <li>
      {text}
      <button type="button" onClick={() => onDelete(id)}>
        Supprimer
      </button>
    </li>
  );
}
