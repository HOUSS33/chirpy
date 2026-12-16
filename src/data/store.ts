import type { Post, User } from "../types.js";

export interface Store {
  users: Map<string, User>;
  usersByUsername: Map<string, string>;
  posts: Map<string, Post>;
}

export function createStore(): Store {
  return {
    users: new Map(),
    usersByUsername: new Map(),
    posts: new Map(),
  };
}

export const store = createStore();
