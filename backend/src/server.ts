import cors from "cors";
import express from "express";
import { DB_PATH } from "./data/db.js";
import { seed } from "./data/seed.js";
import { artificialDelay } from "./middleware/delay.js";
import authRoutes from "./routes/auth.js";
import postsRoutes from "./routes/posts.js";
import usersRoutes from "./routes/users.js";

const PORT = Number(process.env.PORT ?? 3001);
const CORS_ORIGIN = process.env.CORS_ORIGIN ?? "http://localhost:5173";

const app = express();

app.use(cors({ origin: CORS_ORIGIN, credentials: false }));
app.use(express.json({ limit: "32kb" }));
app.use(artificialDelay);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/posts", postsRoutes);
app.use("/users", usersRoutes);
app.use("/auth", authRoutes);

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  // eslint-disable-next-line no-console
  console.error("[error]", err);
  if (err instanceof SyntaxError) {
    res.status(400).json({ error: "JSON malformé" });
    return;
  }
  res.status(500).json({ error: "Erreur serveur" });
});

seed();
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Chirpy backend prêt sur http://localhost:${PORT}`);
  // eslint-disable-next-line no-console
  console.log(`  Base SQLite : ${DB_PATH}`);
  if (Number(process.env.DELAY_MS ?? 0) > 0) {
    // eslint-disable-next-line no-console
    console.log(`  Latence artificielle : ${process.env.DELAY_MS} ms`);
  }
});
