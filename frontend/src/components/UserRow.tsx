import { Link } from "react-router";
import type { User } from "../types";
import { Avatar } from "./Avatar";

interface UserRowProps {
  user: User;
  isFollowing: boolean;
  onToggleFollow: () => void;
}

export function UserRow({ user, isFollowing, onToggleFollow }: UserRowProps) {
  return (
    <div className="user-row">
      <Avatar user={user} size={40} />
      <div className="user-row__meta">
        <Link to={`/profile/${user.username}`} className="user-row__name">
          {user.displayName}
        </Link>
        <span className="user-row__handle">@{user.username}</span>
      </div>
      <button
        type="button"
        className="btn btn--outline btn--sm"
        aria-pressed={isFollowing}
        onClick={onToggleFollow}
      >
        {isFollowing ? "Suivi" : "Suivre"}
      </button>
    </div>
  );
}
