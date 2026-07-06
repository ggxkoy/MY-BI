// Reset the database file.
//   npm run seed            -> sample data (same as first boot)
//   npm run seed -- --empty -> empty collections, interfaces stay live
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { emptyDatabase, seedDatabase } from "./seed.js";

const here = dirname(fileURLToPath(import.meta.url));
const dataFile = process.env.MYBI_DB_FILE ?? join(here, "..", "data", "db.json");
const empty = process.argv.includes("--empty");

mkdirSync(dirname(dataFile), { recursive: true });
writeFileSync(dataFile, JSON.stringify(empty ? emptyDatabase() : seedDatabase(), null, 2));
console.log(`Wrote ${empty ? "empty" : "sample"} database to ${dataFile}`);
