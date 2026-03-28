import Database from "better-sqlite3";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { ensureSeed } from "./seedData.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = join(__dirname, "data.db");

export const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS professeurs (
    id TEXT PRIMARY KEY,
    nom TEXT NOT NULL,
    prenom TEXT NOT NULL,
    specialite TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS modules (
    id TEXT PRIMARY KEY,
    code TEXT NOT NULL,
    nom TEXT NOT NULL,
    semestre TEXT NOT NULL,
    filiere TEXT NOT NULL,
    heures INTEGER NOT NULL,
    professeurId TEXT,
    FOREIGN KEY (professeurId) REFERENCES professeurs(id)
  );
`);

// Seed automatique si la base est vide (professeurs + modules)
const profCount = db.prepare("SELECT COUNT(*) as c FROM professeurs").get().c;
const modCount = db.prepare("SELECT COUNT(*) as c FROM modules").get().c;
if (profCount === 0 && modCount === 0) {
  ensureSeed(db);
}

export function getProfesseursWithCharge() {
  const professeurs = db.prepare("SELECT * FROM professeurs").all();
  const modules = db.prepare("SELECT professeurId, heures FROM modules WHERE professeurId IS NOT NULL").all();
  const chargeByProf = {};
  for (const m of modules) {
    chargeByProf[m.professeurId] = (chargeByProf[m.professeurId] || 0) + m.heures;
  }
  return professeurs.map((p) => ({
    ...p,
    chargeHoraire: chargeByProf[p.id] || 0,
  }));
}

export function getModules() {
  return db.prepare("SELECT * FROM modules").all();
}
