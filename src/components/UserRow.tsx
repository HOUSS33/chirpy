import type { User } from "../types";
import { Avatar } from "./Avatar";

interface UserRowProps {
  user: User;
}

export function UserRow({ user }: UserRowProps) {
  return (
    <div className="user-row">
      <Avatar user={user} size={40} />
      <div className="user-row__meta">
        <span className="user-row__name">{user.displayName}</span>
        <span className="user-row__handle">@{user.username}</span>
      </div>
      <button type="button" className="btn btn--outline btn--sm">
        Suivre
      </button>
    </div>
  );
}
