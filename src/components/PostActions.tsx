import { CommentIcon, HeartIcon } from "./icons";
import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  comments: number;
}

// Les boutons ne font rien pour l'instant : ils deviendront cliquables au jour 2.
export function PostActions({ likes, comments }: PostActionsProps) {
  return (
    <div className="post-actions">
      <button type="button" className="post-actions__btn" aria-label={`${likes} j'aime`}>
        <HeartIcon />
        <span>{likes}</span>
      </button>
      <button type="button" className="post-actions__btn" aria-label={`${comments} commentaires`}>
        <CommentIcon />
        <span>{comments}</span>
      </button>
    </div>
  );
}
