// 2.1 — Le compteur qui ne compte pas
// Un rendu est un instantané : count vaut 0 pendant tout ce rendu,
// donc trois setCount(count + 1) demandent tous « 0 + 1 ».
// Correctif : le setter fonctionnel, React enchaîne les fonctions.
import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  function addThree() {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  }

  return (
    <button type="button" onClick={addThree}>
      +3 ({count})
    </button>
  );
}
