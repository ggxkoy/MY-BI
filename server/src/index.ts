import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { createApp } from "./app.js";
import { seedDatabase } from "./seed.js";
import { Store } from "./store.js";

const here = dirname(fileURLToPath(import.meta.url));
const dataFile = process.env.MYBI_DB_FILE ?? join(here, "..", "data", "db.json");
const port = Number(process.env.PORT ?? 4000);

const store = new Store(dataFile, seedDatabase);
const app = createApp(store);

app.listen(port, "127.0.0.1", () => {
  console.log(`my-bi-server listening on http://127.0.0.1:${port} (db: ${dataFile})`);
});
