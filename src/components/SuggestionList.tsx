import type { User } from "../types";
import { UserRow } from "./UserRow";
import "./SuggestionList.css";

interface SuggestionListProps {
  users: User[];
}

export function SuggestionList({ users }: SuggestionListProps) {
  return (
    <section className="suggestions" aria-labelledby="suggestions-title">
      <h2 id="suggestions-title" className="suggestions__title">Qui suivre</h2>
      <ul className="suggestions__list">
        {users.map((user) => (
          <li key={user.id}>
            <UserRow user={user} />
          </li>
        ))}
      </ul>
    </section>
  );
}
