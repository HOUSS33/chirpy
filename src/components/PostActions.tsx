import { CommentIcon, HeartIcon } from "./icons";
import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  comments: number;
  liked: boolean;
  onToggleLike: () => void;
}

export function PostActions({ likes, comments, liked, onToggleLike }: PostActionsProps) {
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
      <button type="button" className="post-actions__btn" aria-label={`${comments} commentaires`}>
        <CommentIcon />
        <span>{comments}</span>
      </button>
    </div>
  );
}
