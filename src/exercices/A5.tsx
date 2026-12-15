// A5 — Composer avec children
// Sans `children` dans l'interface, TypeScript refuse <Panel title="…">…</Panel> :
// Property 'children' does not exist on type 'PanelProps'.
import type { ReactNode } from "react";
import { CharCount } from "./A4";

interface PanelProps {
  title: string;
  children: ReactNode;
}

export function Panel({ title, children }: PanelProps) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function PanelDemo() {
  return (
    <>
      <Panel title="À propos">
        <p>Dev front-end.</p>
      </Panel>
      <Panel title="Statistiques">
        <CharCount text="Bonjour" />
      </Panel>
    </>
  );
}
