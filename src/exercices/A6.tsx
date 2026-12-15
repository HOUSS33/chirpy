// A6 — La liste qui n'affiche rien
// 1. forEach retourne undefined : rien à afficher. map retourne un tableau d'éléments.
// 2. Une fois corrigé, la console avertit :
//    « Each child in a list should have a unique "key" prop ».
//    Les tags sont uniques : le tag lui-même sert de key.

interface TagListProps {
  tags: string[];
}

export function TagList({ tags }: TagListProps) {
  return (
    <ul>
      {tags.map((tag) => (
        <li key={tag}>#{tag}</li>
      ))}
    </ul>
  );
}
