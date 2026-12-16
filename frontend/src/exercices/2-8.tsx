// 2.8 — Lever l'état
// a et b sont lus par la somme et modifiés par les compteurs : ils montent dans
// l'ancêtre commun. Les deux compteurs deviennent un seul Counter réutilisable,
// et la somme est une valeur dérivée.
import { useState } from "react";

interface CounterProps {
  value: number;
  onInc: () => void;
}

function Counter({ value, onInc }: CounterProps) {
  return (
    <button type="button" onClick={onInc}>
      {value}
    </button>
  );
}

export function Sum() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  return (
    <>
      <Counter value={a} onInc={() => setA((prev) => prev + 1)} />
      <Counter value={b} onInc={() => setB((prev) => prev + 1)} />
      <p>Somme : {a + b}</p>
    </>
  );
}
