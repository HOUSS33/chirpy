import type { User } from "../types";
import { Avatar } from "./Avatar";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  const date = new Date(createdAt).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });

  return (
    <div className="post-card__header">
      <Avatar user={author} />
      <div className="post-card__meta">
        <span className="post-card__name">{author.displayName}</span>
        <span className="post-card__sub">
          @{author.username} · <time dateTime={createdAt}>{date}</time>
        </span>
      </div>
    </div>
  );
}
