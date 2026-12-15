// 2.6 — Le « 0 » qui s'affiche
// 0 && <Badge /> vaut 0, et React affiche les nombres.
// Règle : à gauche de &&, un vrai booléen.

interface BadgeProps {
  count: number;
}

function Badge({ count }: BadgeProps) {
  return <span className="badge">{count}</span>;
}

export function Notifications({ count }: BadgeProps) {
  return <div>{count > 0 && <Badge count={count} />}</div>;
}
