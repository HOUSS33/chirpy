# Chirpy

Mini réseau social du cours React JS — M2 MBDS.

```
chirpy/
├── frontend/   Vite + React 19 + TypeScript + TanStack Query + React Router
└── backend/    Express + TypeScript + SQLite (node:sqlite)
```

## Lancer le projet

```bash
# terminal 1 — API sur http://localhost:3001
cd backend
npm install
DELAY_MS=400 npm run dev          # PowerShell : $env:DELAY_MS=400; npm run dev

# terminal 2 — front sur http://localhost:5173
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Connexion avec `alice / alice123`, `bob / bob123` ou `charlie / charlie123`, ou créer un compte sur `/register`.

Les données sont enregistrées dans `backend/data/chirpy.db` (SQLite, créé au premier lancement) : comptes, posts, likes et favoris restent après un redémarrage. Pour repartir du jeu de données initial : `cd backend && npm run db:reset`.

Prérequis : Node 22.13 ou plus.

Détails : [`frontend/README.md`](frontend/README.md) (contenu de chaque TP) et [`backend/README.md`](backend/README.md) (routes de l'API).
