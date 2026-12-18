// npm run db:reset — vide la base et la remplit à nouveau avec le seed.
import { db, DB_PATH } from "./db.js";
import { seed } from "./seed.js";

db.exec("DELETE FROM favorites; DELETE FROM likes; DELETE FROM posts; DELETE FROM users;");
seed();
// eslint-disable-next-line no-console
console.log(`[db:reset] ${DB_PATH} remise à zéro.`);
