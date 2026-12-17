import type { User } from "../types";
import { UserRow } from "./UserRow";
import "./SuggestionList.css";

interface SuggestionListProps {
  users: User[];
  followingCount: number;
  followedIds: string[];
  onToggleFollow: (userId: string) => void;
}

export function SuggestionList({ users, followingCount, followedIds, onToggleFollow }: SuggestionListProps) {
  return (
    <section className="suggestions" aria-labelledby="suggestions-title">
      <h2 id="suggestions-title" className="suggestions__title">Qui suivre</h2>
      <p className="suggestions__count">
        Vous suivez {followingCount} {followingCount <= 1 ? "compte" : "comptes"}
      </p>
      <ul className="suggestions__list">
        {users.map((user) => (
          <li key={user.id}>
            <UserRow
              user={user}
              isFollowing={followedIds.includes(user.id)}
              onToggleFollow={() => onToggleFollow(user.id)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
