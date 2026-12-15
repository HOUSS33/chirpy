// A3 — Typer les props d'un Button
// <Button label="OK" variant="warning" /> est refusé à la compilation :
// Type '"warning"' is not assignable to type '"primary" | "danger"'.

interface ButtonProps {
  label: string;
  variant: "primary" | "danger";
  onClick?: () => void;
}

export function Button({ label, variant, onClick }: ButtonProps) {
  return (
    <button type="button" className={`btn btn--${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}
