export type Specialite = 
  | "Programmation"
  | "Base de données"
  | "Réseaux"
  | "Sécurité"
  | "Cloud"
  | "IA & Machine Learning"
  | "Développement Web"
  | "Systèmes"
  | "Architecture";

export type Semestre = "S1" | "S2" | "S3" | "S4" | "S5" | "S6";

export type Filiere = 
  | "Génie Informatique"
  | "Ingénierie des systèmes informatiques et technologies web"
  | "Cyber sécurité et technologies cloud";

export interface Professeur {
  id: string;
  nom: string;
  prenom: string;
  specialite: Specialite;
  chargeHoraire: number;
}

export interface Module {
  id: string;
  nom: string;
  code: string;
  semestre: Semestre;
  filiere: Filiere;
  heures: number;
  professeurId?: string;
}

export interface Affectation {
  moduleId: string;
  professeurId: string;
  semestre: Semestre;
}
