import { BookmarkIcon, HeartIcon } from "./icons";
import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  liked: boolean;
  onToggleLike: () => void;
  favorited: boolean;
  onToggleFavorite: () => void;
  onEdit?: () => void; // fourni seulement pour les posts de l'utilisateur connecté
  onDelete?: () => void; // idem seulement pour les posts de l'utilisateur connecté
  deleting?: boolean;
}

export function PostActions({ likes, liked, onToggleLike, favorited, onToggleFavorite, onEdit, onDelete, deleting = false }: PostActionsProps) {
  return (
    <div className="post-actions">
      <button
        type="button"
        className="post-actions__btn"
        aria-pressed={liked}
        aria-label={`${likes} j'aime`}
        onClick={onToggleLike}
      >
        <HeartIcon />
        <span>{likes}</span>
      </button>
      <button
        type="button"
        className="post-actions__btn post-actions__btn--favorite"
        aria-pressed={favorited}
        aria-label={favorited ? "Retirer des favoris" : "Ajouter aux favoris"}
        onClick={onToggleFavorite}
      >
        <BookmarkIcon />
      </button>
      {onEdit && (
        <button type="button" className="post-actions__btn post-actions__btn--push" onClick={onEdit}>
          Modifier
        </button>
      )}
      {onDelete && (
        <button
          type="button"
          className="post-actions__btn post-actions__btn--danger"
          onClick={onDelete}
          disabled={deleting}
        >
          {deleting ? "Suppression…" : "Supprimer"}
        </button>
      )}
    </div>
  );
}
