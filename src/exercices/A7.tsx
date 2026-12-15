// A7 — Décomposer une fiche utilisateur en 3 composants.
// UserIdentity est extrait parce qu'il sera réutilisé (profil, suggestions…).
// UserActions ne reçoit que l'id : une prop étroite vaut mieux qu'un objet entier.

interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
}

interface UserProps {
  user: User;
}

export function UserCard({ user }: UserProps) {
  return (
    <article>
      <UserIdentity user={user} />
      <UserActions userId={user.id} />
    </article>
  );
}

export function UserIdentity({ user }: UserProps) {
  return (
    <div>
      <img src={user.avatarUrl} alt="" />
      <div>
        <strong>{user.displayName}</strong>
        <span>@{user.username}</span>
        <p>{user.bio}</p>
      </div>
    </div>
  );
}

interface UserActionsProps {
  userId: string;
}

export function UserActions({ userId }: UserActionsProps) {
  return (
    <div data-user-id={userId}>
      <button type="button">Suivre</button>
      <button type="button">Message</button>
    </div>
  );
}
