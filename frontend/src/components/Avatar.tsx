import type { User } from "../types";
import "./Avatar.css";

interface AvatarProps {
  user: User;
  size?: number;
}

// L'API ne fournit pas d'image : on affiche toujours les initiales.
export function Avatar({ user, size = 48 }: AvatarProps) {
  const initials = user.displayName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  return (
    <span className="avatar avatar--initials" style={{ width: size, height: size }} aria-hidden="true">
      {initials}
    </span>
  );
}
