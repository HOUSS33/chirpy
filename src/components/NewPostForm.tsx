import { useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Field } from "./Field";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => void;
}

// Formulaire contrôlé : on affiche un compteur pendant la saisie.
// Il possède content et error ; les posts appartiennent au parent.
export function NewPostForm({ onCreate }: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const remaining = MAX_POST_LENGTH - content.length; // dérivé : pas d'état
  const counterClass =
    remaining < 0 ? "is-over" : remaining < 20 ? "is-warning" : "";

  // Logique de publication partagée par le bouton et le raccourci clavier.
  function submit() {
    const res = PostSchema.safeParse({ content });
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? "Erreur");
      return;
    }
    onCreate(res.data.content); // texte nettoyé par .trim()
    setContent("");
    setError(null);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    submit();
  }

  // Ctrl + Entrée (Cmd + Entrée sur Mac) publie ; Entrée seul va à la ligne.
  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      submit();
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <Field
        id="new-post"
        label="Votre message"
        hideLabel
        hint={`${MAX_POST_LENGTH} caractères maximum · Ctrl + Entrée pour publier`}
        error={error}
      >
        <textarea
          id="new-post"
          className="post-form__textarea"
          placeholder="Quoi de neuf ?"
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            setError(null); // l'utilisateur recommence à taper
          }}
          onKeyDown={handleKeyDown}
          aria-invalid={error !== null}
          aria-describedby={error !== null ? "new-post-error" : "new-post-hint"}
        />
      </Field>
      <div className="post-form__footer">
        <span className={`post-form__counter ${counterClass}`}>{remaining}</span>
        <button type="submit" className="btn btn--primary" disabled={content.trim() === ""}>
          Poster
        </button>
      </div>
    </form>
  );
}
