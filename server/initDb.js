import { db } from "./db.js";
import { ensureSeed } from "./seedData.js";

ensureSeed(db);
console.log("Données seed appliquées (SQLite).");

process.exit(0);
