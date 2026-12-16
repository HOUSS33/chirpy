// A4 — Une valeur dérivée, pas un état : la longueur se calcule pendant le rendu.

interface CharCountProps {
  text: string;
}

export function CharCount({ text }: CharCountProps) {
  const n = text.length;
  return (
    <span>
      {n} {n <= 1 ? "caractère" : "caractères"}
    </span>
  );
}
