import { Professeur, Module } from "../types";

export const professeurs: Professeur[] = [
  { id: "p1", nom: "BADDI", prenom: "YOUSSEF", specialite: "Programmation", chargeHoraire: 0 },
  { id: "p2", nom: "SAIDI", prenom: "ABDELALI", specialite: "Base de données", chargeHoraire: 0 },
  { id: "p3", nom: "ZOUANI", prenom: "YOUNES", specialite: "Réseaux", chargeHoraire: 0 },
  { id: "p4", nom: "MABROUK", prenom: "ABDELFETTAH", specialite: "Sécurité", chargeHoraire: 0 },
  { id: "p5", nom: "CHERKAOUI", prenom: "BADREDDINE", specialite: "Cloud", chargeHoraire: 0 },
  { id: "p6", nom: "TOUMI", prenom: "HICHAM", specialite: "IA & Machine Learning", chargeHoraire: 0 },
  { id: "p7", nom: "EL AROUSSI", prenom: "EL MEHDI", specialite: "Développement Web", chargeHoraire: 0 },
  { id: "p8", nom: "BAHRAOUI", prenom: "ZUHAIR", specialite: "Systèmes", chargeHoraire: 0 },
  { id: "p9", nom: "EL RHOUBARI", prenom: "ZINEB", specialite: "Architecture", chargeHoraire: 0 },
  { id: "p10", nom: "EL OGRI", prenom: "OMAR", specialite: "Programmation", chargeHoraire: 0 },
];

export const modules: Module[] = [
  // S1 - Génie Informatique
  { id: "m1", code: "MATH101", nom: "Math (Analyse 1)", semestre: "S1", filiere: "Génie Informatique", heures: 45, professeurId: "p9" },
  { id: "m2", code: "MATH102", nom: "Math (Algèbre)", semestre: "S1", filiere: "Génie Informatique", heures: 45, professeurId: "p9" },
  { id: "m3", code: "ALGO101", nom: "Algorithmique", semestre: "S1", filiere: "Génie Informatique", heures: 50, professeurId: "p10" },
  { id: "m4", code: "PROG101", nom: "Langage de Programmation C", semestre: "S1", filiere: "Génie Informatique", heures: 50, professeurId: "p1" },
  { id: "m5", code: "ELEC101", nom: "Électronique Numérique et Architecture des Ordinateurs", semestre: "S1", filiere: "Génie Informatique", heures: 45, professeurId: "p9" },
  
  // S2 - Génie Informatique
  { id: "m6", code: "STRUCT201", nom: "Structure de Données", semestre: "S2", filiere: "Génie Informatique", heures: 50, professeurId: "p10" },
  { id: "m7", code: "RESO201", nom: "Réseaux Informatiques", semestre: "S2", filiere: "Génie Informatique", heures: 45, professeurId: "p3" },
  { id: "m8", code: "BD201", nom: "Bases de Données Relationnelles", semestre: "S2", filiere: "Génie Informatique", heures: 45, professeurId: "p2" },
  { id: "m9", code: "PROB201", nom: "Probabilités / Statistique", semestre: "S2", filiere: "Génie Informatique", heures: 40, professeurId: "p9" },
  { id: "m10", code: "MATH201", nom: "Math (Analyse 2)", semestre: "S2", filiere: "Génie Informatique", heures: 45, professeurId: "p9" },
  
  // S3 - Génie Informatique
  { id: "m11", code: "WEB301", nom: "Développement Web", semestre: "S3", filiere: "Génie Informatique", heures: 50, professeurId: "p7" },
  { id: "m12", code: "SYS301", nom: "Systèmes d'Exploitation", semestre: "S3", filiere: "Génie Informatique", heures: 45, professeurId: "p8" },
  { id: "m13", code: "POO301", nom: "Programmation Orientée Objet (Java)", semestre: "S3", filiere: "Génie Informatique", heures: 50, professeurId: "p1" },
  { id: "m14", code: "GL301", nom: "Génie Logiciel et UML", semestre: "S3", filiere: "Génie Informatique", heures: 45, professeurId: "p10" },
  { id: "m15", code: "BDA301", nom: "Bases de Données Avancées", semestre: "S3", filiere: "Génie Informatique", heures: 45, professeurId: "p2" },
  
  // S4 - Génie Informatique
  { id: "m16", code: "PYIA401", nom: "Python et Initiation à l'IA", semestre: "S4", filiere: "Génie Informatique", heures: 50, professeurId: "p6" },
  { id: "m17", code: "IHM401", nom: "IHM et Programmation Mobile", semestre: "S4", filiere: "Génie Informatique", heures: 45, professeurId: "p7" },
  { id: "m18", code: "GPROJ401", nom: "Gestion de Projet et Entrepreneuriat", semestre: "S4", filiere: "Génie Informatique", heures: 40, professeurId: "p10" },
  
  // S5 - Ingénierie des systèmes informatiques et technologies web
  { id: "m19", code: "WEBF501", nom: "Développement Web Frontend", semestre: "S5", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 50, professeurId: "p7" },
  { id: "m20", code: "BDA501", nom: "Bases de Données Avancées", semestre: "S5", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 45, professeurId: "p2" },
  { id: "m21", code: "ADMIN501", nom: "Administration des Systèmes et Réseaux", semestre: "S5", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 45, professeurId: "p8" },
  { id: "m22", code: "AGILE501", nom: "Conception et Méthodes Agiles", semestre: "S5", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 40, professeurId: "p10" },
  { id: "m23", code: "POOJM501", nom: "Programmation Orientée Objet Java et Mobile", semestre: "S5", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 50, professeurId: "p1" },
  { id: "m24", code: "CMS501", nom: "Systèmes de Gestion de Contenu (CMS)", semestre: "S5", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 40, professeurId: "p7" },
  
  // S6 - Ingénierie des systèmes informatiques et technologies web
  { id: "m25", code: "WEBADV601", nom: "Technologies et Ingénierie Avancée du Web", semestre: "S6", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 50, professeurId: "p7" },
  { id: "m26", code: "WEBB601", nom: "Développement Web Backend", semestre: "S6", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 50, professeurId: "p7" },
  { id: "m27", code: "CLOUD601", nom: "Virtualisation et Cloud Computing", semestre: "S6", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 45, professeurId: "p5" },
  { id: "m28", code: "SECWEB601", nom: "Sécurité des Réseaux et des Applications Web", semestre: "S6", filiere: "Ingénierie des systèmes informatiques et technologies web", heures: 45, professeurId: "p4" },
  
  // S5 - Cyber sécurité et technologies cloud
  { id: "m29", code: "SECC501", nom: "Les Bases de la Sécurité et la Cryptographie", semestre: "S5", filiere: "Cyber sécurité et technologies cloud", heures: 50, professeurId: "p4" },
  { id: "m30", code: "DEVOPS501", nom: "DevOps et DevSecOps", semestre: "S5", filiere: "Cyber sécurité et technologies cloud", heures: 45, professeurId: "p8" },
  { id: "m31", code: "RESOVIRT501", nom: "Réseaux Logiciels et Virtualisation", semestre: "S5", filiere: "Cyber sécurité et technologies cloud", heures: 45, professeurId: "p3" },
  { id: "m32", code: "PYTHON501", nom: "Scripting et Programmation POO (Python)", semestre: "S5", filiere: "Cyber sécurité et technologies cloud", heures: 50, professeurId: "p6" },
  { id: "m33", code: "ADMADV501", nom: "Administration Avancée des Systèmes et Réseaux", semestre: "S5", filiere: "Cyber sécurité et technologies cloud", heures: 45, professeurId: "p8" },
  { id: "m34", code: "CMS502", nom: "Systèmes de Gestion de Contenu (CMS)", semestre: "S5", filiere: "Cyber sécurité et technologies cloud", heures: 40, professeurId: "p7" },
  
  // S6 - Cyber sécurité et technologies cloud
  { id: "m35", code: "SECAPP601", nom: "Sécurité des Applications Web et Mobile", semestre: "S6", filiere: "Cyber sécurité et technologies cloud", heures: 50, professeurId: "p4" },
  { id: "m36", code: "SECRESO601", nom: "Sécurité des Réseaux et Systèmes", semestre: "S6", filiere: "Cyber sécurité et technologies cloud", heures: 50, professeurId: "p4" },
  { id: "m37", code: "BDSEC601", nom: "Bases de Données et Sécurité", semestre: "S6", filiere: "Cyber sécurité et technologies cloud", heures: 45, professeurId: "p2" },
  { id: "m38", code: "CLOUD602", nom: "Virtualisation et Cloud Computing", semestre: "S6", filiere: "Cyber sécurité et technologies cloud", heures: 45, professeurId: "p5" },
];