# Chirpy

Mini réseau social du cours React JS — M2 MBDS.

```
chirpy/
├── frontend/   Vite + React 19 + TypeScript + TanStack Query
└── backend/    Express + TypeScript, données en mémoire
```

## Lancer le projet

```bash
# terminal 1 — API sur http://localhost:3001
cd backend
npm install
DELAY_MS=400 npm run dev          # PowerShell : $env:DELAY_MS=400; npm run dev

# terminal 2 — récupérer le token d'alice
curl -s -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"alice123"}'

# terminal 2 — front sur http://localhost:5173
cd frontend
npm install
cp .env.example .env.local        # coller le token dans VITE_DEV_TOKEN
npm run dev
```

Le backend régénère ses identifiants à chaque redémarrage : refaire le login et mettre à jour `VITE_DEV_TOKEN` après chaque redémarrage.

Détails : [`frontend/README.md`](frontend/README.md) (contenu de chaque TP) et [`backend/README.md`](backend/README.md) (routes de l'API).
