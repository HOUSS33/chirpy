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
        <span className="user-row__name">{user.displayName}</span>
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
