import { HeartIcon } from "./icons";
import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  liked: boolean;
  onToggleLike: () => void;
  onDelete?: () => void; // fourni seulement pour les posts de l'utilisateur connecté
}

export function PostActions({ likes, liked, onToggleLike, onDelete }: PostActionsProps) {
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
      {onDelete && (
        <button type="button" className="post-actions__btn post-actions__btn--danger" onClick={onDelete}>
          Supprimer
        </button>
      )}
    </div>
  );
}
