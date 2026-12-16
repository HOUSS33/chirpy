import { useState } from "react";
import type { FormEvent } from "react";
import { useUpdatePost } from "../hooks/useUpdatePost";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Field } from "./Field";

interface PostEditorProps {
  postId: string;
  initialContent: string;
  onClose: () => void;
}

// Monté seulement en mode édition : le brouillon part du texte d'origine
// et disparaît avec le composant. « Annuler » n'appelle donc pas le serveur.
export function PostEditor({ postId, initialContent, onClose }: PostEditorProps) {
  const [draft, setDraft] = useState(initialContent);
  const [error, setError] = useState<string | null>(null);
  const updatePost = useUpdatePost();

  const fieldId = `edit-${postId}`;
  const shownError = error ?? updatePost.error?.message ?? null;
  const remaining = MAX_POST_LENGTH - draft.length;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Même validation que la création.
    const res = PostSchema.safeParse({ content: draft });
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? "Erreur");
      return;
    }
    setError(null);
    updatePost.mutate({ postId, content: res.data.content }, { onSuccess: onClose });
  }

  return (
    <form className="post-editor" onSubmit={handleSubmit} noValidate>
      <Field id={fieldId} label="Modifier le post" hideLabel error={shownError}>
        <textarea
          id={fieldId}
          className="post-form__textarea"
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value);
            setError(null);
          }}
          aria-invalid={shownError !== null}
          aria-describedby={shownError !== null ? `${fieldId}-error` : undefined}
          autoFocus
        />
      </Field>
      <div className="post-form__footer">
        <span className={`post-form__counter ${remaining < 0 ? "is-over" : remaining < 20 ? "is-warning" : ""}`}>
          {remaining}
        </span>
        <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
          Annuler
        </button>
        <button type="submit" className="btn btn--primary btn--sm" disabled={updatePost.isPending}>
          {updatePost.isPending ? "Enregistrement…" : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}
