// A1 — Corriger 3 bugs
// 1. `post` en minuscule : JSX le prend pour une balise HTML → PascalCase.
// 2. `class` est un mot-clé JS → `className`.
// 3. Props non typées (any implicite refusé en mode strict) → interface dédiée.

interface PostProps {
  content: string;
}

export function Post({ content }: PostProps) {
  return <div className="post">{content}</div>;
}
