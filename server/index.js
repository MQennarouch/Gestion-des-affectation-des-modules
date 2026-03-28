import express from "express";
import cors from "cors";
import crypto from "crypto";
import dotenv from "dotenv";
import {
  db,
  getProfesseursWithCharge,
  getModules,
} from "./db.js";

dotenv.config();

const app = express();
const PORT = 3001;

app.use(
  cors({
    origin: true,
    credentials: false,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

// ---- Admin authentication (token-based, in-memory sessions) ----
// Hardcoded credentials for immediate testing
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";
const ADMIN_TOKEN_TTL_MS = 60 * 60 * 1000; // 1 hour
const adminSessions = new Map(); // token -> { expiresAt }

function generateAdminToken() {
  return crypto.randomBytes(32).toString("hex");
}

function safeStringEqual(a, b) {
  const bufA = Buffer.from(String(a ?? ""));
  const bufB = Buffer.from(String(b ?? ""));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function requireAdmin(req, res, next) {
  const authHeader = req.header("Authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice("Bearer ".length) : null;
  if (!token) return res.status(401).json({ error: "Non autorisé" });

  const session = adminSessions.get(token);
  if (!session) return res.status(401).json({ error: "Non autorisé" });
  if (Date.now() > session.expiresAt) {
    adminSessions.delete(token);
    return res.status(401).json({ error: "Session expirée" });
  }

  return next();
}

app.post("/api/admin/login", (req, res) => {
  try {
    const { username, password } = req.body || {};

    if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
      return res.status(500).json({
        error: "Admin non configuré. Définissez ADMIN_USERNAME et ADMIN_PASSWORD dans le serveur.",
      });
    }

    if (!safeStringEqual(username, ADMIN_USERNAME) || !safeStringEqual(password, ADMIN_PASSWORD)) {
      return res.status(401).json({ error: "Identifiants invalides" });
    }

    const token = generateAdminToken();
    adminSessions.set(token, { expiresAt: Date.now() + ADMIN_TOKEN_TTL_MS });
    return res.json({ token });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// (Front-end uses localStorage; this endpoint just clears server-side session)
app.post("/api/admin/logout", (req, res) => {
  const authHeader = req.header("Authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice("Bearer ".length) : null;
  if (token) adminSessions.delete(token);
  return res.status(204).send();
});

// --- Professeurs ---
app.get("/api/professeurs", (_req, res) => {
  try {
    const data = getProfesseursWithCharge();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post("/api/professeurs", requireAdmin, (req, res) => {
  try {
    const { id, nom, prenom, specialite } = req.body;
    if (!id || !nom || !prenom || !specialite) {
      return res.status(400).json({ error: "id, nom, prenom, specialite requis" });
    }
    db.prepare(
      "INSERT INTO professeurs (id, nom, prenom, specialite) VALUES (?, ?, ?, ?)"
    ).run(id, nom, prenom, specialite);
    const rows = getProfesseursWithCharge();
    const created = rows.find((r) => r.id === id);
    res.status(201).json(created);
  } catch (e) {
    if (e.code === "SQLITE_CONSTRAINT") {
      return res.status(409).json({ error: "Un professeur avec cet id existe déjà" });
    }
    res.status(500).json({ error: e.message });
  }
});

app.put("/api/professeurs/:id", requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { nom, prenom, specialite } = req.body;
    const stmt = db.prepare(
      "UPDATE professeurs SET nom = ?, prenom = ?, specialite = ? WHERE id = ?"
    );
    const result = stmt.run(nom ?? "", prenom ?? "", specialite ?? "", id);
    if (result.changes === 0) {
      return res.status(404).json({ error: "Professeur non trouvé" });
    }
    const rows = getProfesseursWithCharge();
    res.json(rows.find((r) => r.id === id));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.delete("/api/professeurs/:id", requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    db.prepare("UPDATE modules SET professeurId = NULL WHERE professeurId = ?").run(id);
    const result = db.prepare("DELETE FROM professeurs WHERE id = ?").run(id);
    if (result.changes === 0) {
      return res.status(404).json({ error: "Professeur non trouvé" });
    }
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// --- Modules ---
app.get("/api/modules", (_req, res) => {
  try {
    res.json(getModules());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post("/api/modules", requireAdmin, (req, res) => {
  try {
    const { id, code, nom, semestre, filiere, heures, professeurId } = req.body;
    if (!id || !code || !nom || !semestre || !filiere || heures == null) {
      return res.status(400).json({ error: "id, code, nom, semestre, filiere, heures requis" });
    }
    db.prepare(
      "INSERT INTO modules (id, code, nom, semestre, filiere, heures, professeurId) VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run(id, code, nom, semestre, filiere, heures, professeurId || null);
    const created = db.prepare("SELECT * FROM modules WHERE id = ?").get(id);
    res.status(201).json(created);
  } catch (e) {
    if (e.code === "SQLITE_CONSTRAINT") {
      return res.status(409).json({ error: "Un module avec cet id existe déjà" });
    }
    res.status(500).json({ error: e.message });
  }
});

app.put("/api/modules/:id", requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { code, nom, semestre, filiere, heures, professeurId } = req.body;
    const stmt = db.prepare(
      "UPDATE modules SET code = ?, nom = ?, semestre = ?, filiere = ?, heures = ?, professeurId = ? WHERE id = ?"
    );
    const result = stmt.run(
      code ?? "",
      nom ?? "",
      semestre ?? "",
      filiere ?? "",
      heures ?? 0,
      professeurId ?? null,
      id
    );
    if (result.changes === 0) {
      return res.status(404).json({ error: "Module non trouvé" });
    }
    res.json(db.prepare("SELECT * FROM modules WHERE id = ?").get(id));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.delete("/api/modules/:id", requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const result = db.prepare("DELETE FROM modules WHERE id = ?").run(id);
    if (result.changes === 0) {
      return res.status(404).json({ error: "Module non trouvé" });
    }
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Affectation (mise à jour professeurId d'un module)
app.patch("/api/modules/:id/affectation", requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { professeurId } = req.body;
    const result = db
      .prepare("UPDATE modules SET professeurId = ? WHERE id = ?")
      .run(professeurId || null, id);
    if (result.changes === 0) {
      return res.status(404).json({ error: "Module non trouvé" });
    }
    res.json(db.prepare("SELECT * FROM modules WHERE id = ?").get(id));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(PORT, () => {
  console.log(`API sur http://localhost:${PORT}`);
});
