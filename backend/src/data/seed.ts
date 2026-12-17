import crypto from "node:crypto";
import type { User } from "../types.js";
import { transaction } from "./db.js";
import { addLike, countUsers, insertPost, insertUser } from "./repo.js";

function hash(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

function makeUser(username: string, password: string, displayName: string, bio: string): User {
  return {
    id: crypto.randomUUID(),
    username,
    passwordHash: hash(password),
    displayName,
    bio,
    createdAt: new Date("2026-01-15T10:00:00Z").toISOString(),
  };
}

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

interface SeedPost {
  authorId: string;
  content: string;
  createdAt: string;
  likedBy: string[];
}

// Remplit une base vide. Une base qui a déjà des utilisateurs est laissée telle quelle :
// c'est ce qui rend les données persistantes d'un redémarrage à l'autre.
export function seed(): void {
  if (countUsers() > 0) {
    // eslint-disable-next-line no-console
    console.log("[seed] base existante conservée.");
    return;
  }

  const alice = makeUser("alice", "alice123", "Alice Martin", "Dev front-end. Curieuse de tout.");
  const bob = makeUser("bob", "bob123", "Bob Durand", "Back-end Java. Fan de concurrence.");
  const charlie = makeUser(
    "charlie",
    "charlie123",
    "Charlie Dubois",
    "Data scientist. Le tableur est mon ami.",
  );

  const posts: SeedPost[] = [
    {
      authorId: alice.id,
      content: "Premier post sur Chirpy ! 🎉",
      createdAt: daysAgo(7),
      likedBy: [bob.id, charlie.id],
    },
    {
      authorId: bob.id,
      content: "Aujourd'hui : debug de 3h pour un `Thread.sleep(100)` oublié. RIP.",
      createdAt: daysAgo(6),
      likedBy: [alice.id],
    },
    {
      authorId: charlie.id,
      content: "Quelqu'un sait pourquoi mon pandas tourne 40 min sur 200k lignes ?",
      createdAt: daysAgo(5),
      likedBy: [],
    },
    {
      authorId: alice.id,
      content: "Le nouveau React Router v7, clairement un bon cru.",
      createdAt: daysAgo(5),
      likedBy: [bob.id],
    },
    {
      authorId: bob.id,
      content: "PSA : si vos tests dépendent de l'ordre d'exécution, ce ne sont pas des tests.",
      createdAt: daysAgo(4),
      likedBy: [alice.id, charlie.id],
    },
    {
      authorId: alice.id,
      content: "Question du jour : CSS Modules ou Tailwind pour un projet de taille M ?",
      createdAt: daysAgo(4),
      likedBy: [charlie.id],
    },
    {
      authorId: charlie.id,
      content: "Trouvé ! Un `groupby` sans `observed=True` sur une catégorielle. 🤦",
      createdAt: daysAgo(3),
      likedBy: [bob.id],
    },
    {
      authorId: bob.id,
      content: "Rappel : un `Optional<T>` qui encapsule `null`, c'est un anti-pattern.",
      createdAt: daysAgo(3),
      likedBy: [],
    },
    {
      authorId: alice.id,
      content: "Avis : TanStack Query rend `useEffect` pour fetcher obsolète à 95%.",
      createdAt: daysAgo(2),
      likedBy: [bob.id, charlie.id],
    },
    {
      authorId: charlie.id,
      content: "Le meilleur graphique est celui qu'on n'a pas eu besoin de faire.",
      createdAt: daysAgo(2),
      likedBy: [alice.id],
    },
    {
      authorId: alice.id,
      content: "Soirée refactor. `memo` partout ? Non merci.",
      createdAt: daysAgo(1),
      likedBy: [bob.id],
    },
    {
      authorId: bob.id,
      content: "Context qui re-render tout l'arbre : classique. Memoïsez la `value`.",
      createdAt: daysAgo(1),
      likedBy: [alice.id, charlie.id],
    },
    {
      authorId: charlie.id,
      content: "Lecture du week-end : « Designing Data-Intensive Applications ». ⭐",
      createdAt: daysAgo(1),
      likedBy: [],
    },
    {
      authorId: alice.id,
      content: "Rappel : une `key={index}` cache un bug tant qu'on ne réordonne pas la liste.",
      createdAt: daysAgo(0),
      likedBy: [bob.id, charlie.id],
    },
    {
      authorId: bob.id,
      content: "L'erreur préférée du jour : `Cannot update a component while rendering a different component`.",
      createdAt: daysAgo(0),
      likedBy: [alice.id],
    },
  ];

  // Une seule transaction : la base est remplie entièrement ou pas du tout.
  transaction(() => {
    for (const u of [alice, bob, charlie]) insertUser(u);
    for (const p of posts) {
      const id = crypto.randomUUID();
      insertPost(id, p.authorId, p.content, p.createdAt);
      for (const userId of p.likedBy) addLike(userId, id);
    }
  });

  // eslint-disable-next-line no-console
  console.log(`[seed] base vide remplie : 3 utilisateurs, ${posts.length} posts.`);
}
