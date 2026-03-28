export const seedProfesseurs = [
  { id: "p1", nom: "BADDI", prenom: "YOUSSEF", specialite: "Programmation" },
  { id: "p2", nom: "SAIDI", prenom: "ABDELALI", specialite: "Base de données" },
  { id: "p3", nom: "ZOUANI", prenom: "YOUNES", specialite: "Réseaux" },
  { id: "p4", nom: "MABROUK", prenom: "ABDELFETTAH", specialite: "Sécurité" },
  { id: "p5", nom: "CHERKAOUI", prenom: "BADREDDINE", specialite: "Cloud" },
  { id: "p6", nom: "TOUMI", prenom: "HICHAM", specialite: "IA & Machine Learning" },
  { id: "p7", nom: "EL AROUSSI", prenom: "EL MEHDI", specialite: "Développement Web" },
  { id: "p8", nom: "BAHRAOUI", prenom: "ZUHAIR", specialite: "Systèmes" },
  { id: "p9", nom: "EL RHOUBARI", prenom: "ZINEB", specialite: "Architecture" },
  { id: "p10", nom: "EL OGRI", prenom: "OMAR", specialite: "Programmation" },
];

export const seedModules = [
  { id: "m1", code: "MATH101", nom: "Math (Analyse 1)", semestre: "S1", filiere: "Génie Informatique", heures: 45, professeurId: "p9" },
  { id: "m2", code: "MATH102", nom: "Math (Algèbre)", semestre: "S1", filiere: "Génie Informatique", heures: 45, professeurId: "p9" },
  { id: "m3", code: "ALGO101", nom: "Algorithmique", semestre: "S1", filiere: "Génie Informatique", heures: 50, professeurId: "p10" },
  { id: "m4", code: "PROG101", nom: "Langage de Programmation C", semestre: "S1", filiere: "Génie Informatique", heures: 50, professeurId: "p1" },
  { id: "m5", code: "ELEC101", nom: "Électronique Numérique et Architecture des Ordinateurs", semestre: "S1", filiere: "Génie Informatique", heures: 45, professeurId: "p9" },
  { id: "m6", code: "STRUCT201", nom: "Structure de Données", semestre: "S2", filiere: "Génie Informatique", heures: 50, professeurId: "p10" },
  { id: "m7", code: "RESO201", nom: "Réseaux Informatiques", semestre: "S2", filiere: "Génie Informatique", heures: 45, professeurId: "p3" },
  { id: "m8", code: "BD201", nom: "Bases de Données Relationnelles", semestre: "S2", filiere: "Génie Informatique", heures: 45, professeurId: "p2" },
  { id: "m9", code: "PROB201", nom: "Probabilités / Statistique", semestre: "S2", filiere: "Génie Informatique", heures: 40, professeurId: "p9" },
  { id: "m10", code: "MATH201", nom: "Math (Analyse 2)", semestre: "S2", filiere: "Génie Informatique", heures: 45, professeurId: "p9" },
  { id: "m11", code: "WEB301", nom: "Développement Web", semestre: "S3", filiere: "Génie Informatique", heures: 50, professeurId: "p7" },
  { id: "m12", code: "SYS301", nom: "Systèmes d'Exploitation", semestre: "S3", filiere: "Génie Informatique", heures: 45, professeurId: "p8" },
  { id: "m13", code: "POO301", nom: "Programmation Orientée Objet (Java)", semestre: "S3", filiere: "Génie Informatique", heures: 50, professeurId: "p1" },
  { id: "m14", code: "GL301", nom: "Génie Logiciel et UML", semestre: "S3", filiere: "Génie Informatique", heures: 45, professeurId: "p10" },
  { id: "m15", code: "BDA301", nom: "Bases de Données Avancées", semestre: "S3", filiere: "Génie Informatique", heures: 45, professeurId: "p2" },
  { id: "m16", code: "PYIA401", nom: "Python et Initiation à l'IA", semestre: "S4", filiere: "Génie Informatique", heures: 50, professeurId: "p6" },
  { id: "m17", code: "IHM401", nom: "IHM et Programmation Mobile", semestre: "S4", filiere: "Génie Informatique", heures: 45, professeurId: "p7" },
  { id: "m18", code: "GPROJ401", nom: "Gestion de Projet et Entrepreneuriat", semestre: "S4", filiere: "Génie Informatique", heures: 40, professeurId: "p10" },
  { id: "m19", code: "WEBF501", nom: "Développement Web Frontend", semestre: "S5", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 50, professeurId: "p7" },
  { id: "m20", code: "BDA501", nom: "Bases de Données Avancées", semestre: "S5", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 45, professeurId: "p2" },
  { id: "m21", code: "ADMIN501", nom: "Administration des Systèmes et Réseaux", semestre: "S5", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 45, professeurId: "p8" },
  { id: "m22", code: "AGILE501", nom: "Conception et Méthodes Agiles", semestre: "S5", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 40, professeurId: "p10" },
  { id: "m23", code: "POOJM501", nom: "Programmation Orientée Objet Java et Mobile", semestre: "S5", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 50, professeurId: "p1" },
  { id: "m24", code: "CMS501", nom: "Systèmes de Gestion de Contenu (CMS)", semestre: "S5", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 40, professeurId: "p7" },
  { id: "m25", code: "WEBADV601", nom: "Technologies et Ingénierie Avancée du Web", semestre: "S6", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 50, professeurId: "p7" },
  { id: "m26", code: "WEBB601", nom: "Développement Web Backend", semestre: "S6", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 50, professeurId: "p7" },
  { id: "m27", code: "CLOUD601", nom: "Virtualisation et Cloud Computing", semestre: "S6", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 45, professeurId: "p5" },
  { id: "m28", code: "SECWEB601", nom: "Sécurité des Réseaux et des Applications Web", semestre: "S6", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 45, professeurId: "p4" },
  { id: "m29", code: "SECC501", nom: "Les Bases de la Sécurité et la Cryptographie", semestre: "S5", filiere: "Cyber sécurité et technologies cloud", heures: 50, professeurId: "p4" },
  { id: "m30", code: "DEVOPS501", nom: "DevOps et DevSecOps", semestre: "S5", filiere: "Cyber sécurité et technologies cloud", heures: 45, professeurId: "p8" },
  { id: "m31", code: "RESOVIRT501", nom: "Réseaux Logiciels et Virtualisation", semestre: "S5", filiere: "Cyber sécurité et technologies cloud", heures: 45, professeurId: "p3" },
  { id: "m32", code: "PYTHON501", nom: "Scripting et Programmation POO (Python)", semestre: "S5", filiere: "Cyber sécurité et technologies cloud", heures: 50, professeurId: "p6" },
  { id: "m33", code: "ADMADV501", nom: "Administration Avancée des Systèmes et Réseaux", semestre: "S5", filiere: "Cyber sécurité et technologies cloud", heures: 45, professeurId: "p8" },
  { id: "m34", code: "CMS502", nom: "Systèmes de Gestion de Contenu (CMS)", semestre: "S5", filiere: "Cyber sécurité et technologies cloud", heures: 40, professeurId: "p7" },
  { id: "m35", code: "SECAPP601", nom: "Sécurité des Applications Web et Mobile", semestre: "S6", filiere: "Cyber sécurité et technologies cloud", heures: 50, professeurId: "p4" },
  { id: "m36", code: "SECRESO601", nom: "Sécurité des Réseaux et Systèmes", semestre: "S6", filiere: "Cyber sécurité et technologies cloud", heures: 50, professeurId: "p4" },
  { id: "m37", code: "BDSEC601", nom: "Bases de Données et Sécurité", semestre: "S6", filiere: "Cyber sécurité et technologies cloud", heures: 45, professeurId: "p2" },
  { id: "m38", code: "CLOUD602", nom: "Virtualisation et Cloud Computing", semestre: "S6", filiere: "Cyber sécurité et technologies cloud", heures: 45, professeurId: "p5" },
];

// Ajoute / met à jour les enregistrements seed (sans supprimer les autres)
export function ensureSeed(db) {
  db.exec("BEGIN");
  try {
    const upsertProf = db.prepare(`
      INSERT INTO professeurs (id, nom, prenom, specialite)
      VALUES (@id, @nom, @prenom, @specialite)
      ON CONFLICT(id) DO UPDATE SET
        nom = excluded.nom,
        prenom = excluded.prenom,
        specialite = excluded.specialite
    `);

    for (const p of seedProfesseurs) {
      upsertProf.run(p);
    }

    const upsertMod = db.prepare(`
      INSERT INTO modules (id, code, nom, semestre, filiere, heures, professeurId)
      VALUES (@id, @code, @nom, @semestre, @filiere, @heures, @professeurId)
      ON CONFLICT(id) DO UPDATE SET
        code = excluded.code,
        nom = excluded.nom,
        semestre = excluded.semestre,
        filiere = excluded.filiere,
        heures = excluded.heures,
        professeurId = COALESCE(modules.professeurId, excluded.professeurId)
    `);

    for (const m of seedModules) {
      upsertMod.run({
        ...m,
        professeurId: m.professeurId || null,
      });
    }

    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

export function restoreSeed(db) {
  db.exec("BEGIN");
  try {
    db.exec("DELETE FROM modules;");
    db.exec("DELETE FROM professeurs;");

    const insertProf = db.prepare(
      "INSERT INTO professeurs (id, nom, prenom, specialite) VALUES (?, ?, ?, ?)"
    );
    for (const p of seedProfesseurs) {
      insertProf.run(p.id, p.nom, p.prenom, p.specialite);
    }

    const insertMod = db.prepare(
      "INSERT INTO modules (id, code, nom, semestre, filiere, heures, professeurId) VALUES (?, ?, ?, ?, ?, ?, ?)"
    );
    for (const m of seedModules) {
      insertMod.run(
        m.id,
        m.code,
        m.nom,
        m.semestre,
        m.filiere,
        m.heures,
        m.professeurId || null,
      );
    }
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

