import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const yasmine: User = {
  id: "u-3",
  username: "yasmine",
  displayName: "Yasmine Alaoui",
  avatarUrl: "",
  bio: "UX designer à Casablanca.",
};

const houss: User = {
  id: "u-4",
  username: "houss33",
  displayName: "Houss Dev",
  avatarUrl: "",
  bio: "Étudiant ingénieur, full-stack et IoT.",
};

export const users: User[] = [alice, bob, yasmine, houss];

// Utilisateur connecté, en dur jusqu'au jour 4.
export const currentUser: User = houss;

// Du plus récent au plus ancien, comme un vrai fil d'actualité.
export const posts: Post[] = [
  {
    kind: "text",
    id: "p-5",
    author: houss,
    content: "npm run build passe du premier coup. Suspect.",
    createdAt: "2026-12-15T14:20:00Z",
    likes: 9,
    comments: 2,
    likedByMe: false,
  },
  {
    kind: "image",
    id: "p-4",
    author: yasmine,
    content: "Nouvelle maquette du fil : des cartes, de l'air, et c'est tout.",
    imageUrl: "/images/maquette-chirpy.svg",
    imageAlt: "Maquette de Chirpy : trois cartes de posts empilées à côté d'une barre latérale.",
    createdAt: "2026-12-15T11:05:00Z",
    likes: 18,
    comments: 4,
    likedByMe: true,
  },
  {
    kind: "text",
    id: "p-3",
    author: alice,
    content: "Rappel : une key stable, jamais l'index.",
    createdAt: "2026-12-14T17:45:00Z",
    likes: 25,
    comments: 1,
    likedByMe: true,
  },
  {
    kind: "text",
    id: "p-2",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
    likedByMe: false,
  },
  {
    kind: "text",
    id: "p-1",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
    likedByMe: false,
  },
];
