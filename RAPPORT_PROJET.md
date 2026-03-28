# Rapport détaillé du projet – Système de Gestion des Affectations

**Projet :** PFEVF – Gestion des modules et charges horaires (Département Informatique)  
**Date :** 2025  
**Stack :** React, Vite, TypeScript, Express, SQLite

---

## Chapitre 1 – Présentation générale

### 1.1 Objectif du projet

L’application permet de gérer les **affectations** entre **professeurs** et **modules** d’enseignement au sein d’un département informatique. Elle offre :

- Une **vue utilisateur** (lecture seule) pour consulter les modules, les professeurs et les charges horaires.
- Une **vue administration** pour ajouter, modifier et supprimer des professeurs et des modules, et pour affecter un professeur à un module.

### 1.2 Public cible

- **Utilisateurs** : consultation des données (étudiants, responsables, etc.).
- **Administrateurs** : gestion complète des données (ajout, modification, suppression, affectations).

### 1.3 Architecture globale

Le projet est une application **full-stack** :

| Partie | Technologie | Rôle |
|--------|-------------|------|
| **Frontend** | React 18, Vite, TypeScript | Interface utilisateur (SPA) |
| **Backend** | Node.js, Express | API REST |
| **Base de données** | SQLite (better-sqlite3) | Persistance des données |

Le frontend communique avec le backend via des appels HTTP (proxy Vite : `/api` → `http://localhost:3001`).

---

## Chapitre 2 – Structure du projet

### 2.1 Arborescence principale

```
pfevf/
├── index.html              # Point d’entrée HTML
├── package.json            # Dépendances et scripts (frontend)
├── vite.config.ts         # Configuration Vite (proxy API, alias)
├── RAPPORT_PROJET.md      # Ce rapport
│
├── src/                   # Code source frontend
│   ├── main.tsx           # Point d’entrée React
│   ├── styles/            # Feuilles de style (Tailwind, thème)
│   └── app/
│       ├── App.tsx        # Router et routes (/, /admin)
│       ├── types/         # Types TypeScript (Professeur, Module, etc.)
│       ├── api/           # Client API et hook useData
│       ├── pages/         # Pages : UserView, AdminView
│       ├── components/    # Composants réutilisables + ui/
│       └── data/          # Ancien mockData (optionnel)
│
└── server/                # Backend Node.js
    ├── package.json       # Dépendances serveur
    ├── index.js           # Serveur Express et routes API
    ├── db.js              # Connexion SQLite, schéma, helpers
    ├── seedData.js        # Données initiales (professeurs, modules)
    ├── initDb.js          # Script pour appliquer le seed en SQLite
    └── data.db            # Fichier base SQLite (créé au premier run)
```

### 2.2 Scripts disponibles

**À la racine (frontend) :**

- `npm run dev` : lance le serveur de développement Vite (frontend).
- `npm run build` : build de production.
- `npm run server` : lance le serveur API (Express sur le port 3001).
- `npm run init-db` : exécute `node server/initDb.js` pour insérer/mettre à jour les données seed dans SQLite.

**Dans `server/` :**

- `npm start` : lance le serveur API.
- `npm run init-db` : applique le seed (même effet que depuis la racine).

---

## Chapitre 3 – Modèle de données

### 3.1 Entités métier

**Professeur**

- `id` (texte, clé primaire)
- `nom`, `prenom`, `specialite`
- La **charge horaire** est calculée côté serveur (somme des heures des modules affectés).

**Module**

- `id` (texte, clé primaire)
- `code`, `nom`, `semestre`, `filiere`, `heures`
- `professeurId` (optionnel) : lien vers le professeur affecté.

**Affectation**

- Modélisée par le champ `professeurId` sur le module (relation N:1).

### 3.2 Types et listes de valeurs (frontend)

Définis dans `src/app/types/index.ts` :

- **Specialite** : Programmation, Base de données, Réseaux, Sécurité, Cloud, IA & Machine Learning, Développement Web, Systèmes, Architecture.
- **Semestre** : S1 à S6.
- **Filiere** : Génie Informatique ; Ingénierie des systèmes informatiques et technologies web ; Cyber sécurité et technologies cloud.

### 3.3 Schéma SQLite (server/db.js)

**Table `professeurs`**

- `id` TEXT PRIMARY KEY  
- `nom`, `prenom`, `specialite` TEXT NOT NULL  

**Table `modules`**

- `id` TEXT PRIMARY KEY  
- `code`, `nom`, `semestre`, `filiere` TEXT NOT NULL  
- `heures` INTEGER NOT NULL  
- `professeurId` TEXT, clé étrangère vers `professeurs(id)`  

Les tables sont créées au démarrage du serveur si elles n’existent pas (`CREATE TABLE IF NOT EXISTS`).

---

## Chapitre 4 – Base de données SQLite

### 4.1 Fichier de base

- **Emplacement** : `server/data.db`
- **Moteur** : better-sqlite3 (accès synchrone, pas de serveur externe).

### 4.2 Données initiales (seed)

- **Fichier** : `server/seedData.js`
- **Contenu** :
  - **seedProfesseurs** : 10 professeurs (p1–p10) avec noms, prénoms et spécialités.
  - **seedModules** : 38 modules (m1–m38) avec code, nom, semestre, filière, heures et `professeurId` par défaut.

### 4.3 Règles d’insertion du seed

- **Au démarrage du serveur** (`db.js`) : si les tables sont vides (`COUNT(*) = 0`), la fonction **ensureSeed(db)** est appelée pour insérer les données initiales.
- **Script manuel** (`initDb.js`) : appelle **ensureSeed(db)** pour (ré)appliquer les données seed. Utilise des **upserts** (INSERT … ON CONFLICT DO UPDATE) pour mettre à jour les noms/valeurs des enregistrements existants sans tout supprimer.

### 4.4 Fonctions exposées par db.js

- **getProfesseursWithCharge()** : retourne tous les professeurs avec un champ calculé `chargeHoraire` (somme des heures des modules dont ils sont affectés).
- **getModules()** : retourne tous les modules.

---

## Chapitre 5 – API REST (Backend)

### 5.1 Technologies

- **Express** (port 3001)
- **cors** : autorise les requêtes depuis le frontend (origine différente).
- **express.json()** : parse du corps JSON.

### 5.2 Routes – Professeurs

| Méthode | Route | Description |
|--------|-------|-------------|
| GET | `/api/professeurs` | Liste des professeurs avec charge horaire |
| POST | `/api/professeurs` | Création (body : id, nom, prenom, specialite) |
| PUT | `/api/professeurs/:id` | Mise à jour (nom, prenom, specialite) |
| DELETE | `/api/professeurs/:id` | Suppression ; met à NULL les `professeurId` des modules concernés |

### 5.3 Routes – Modules

| Méthode | Route | Description |
|--------|-------|-------------|
| GET | `/api/modules` | Liste de tous les modules |
| POST | `/api/modules` | Création (id, code, nom, semestre, filiere, heures, professeurId optionnel) |
| PUT | `/api/modules/:id` | Mise à jour complète d’un module |
| DELETE | `/api/modules/:id` | Suppression d’un module |
| PATCH | `/api/modules/:id/affectation` | Affectation : body `{ professeurId }` (ou null pour retirer) |

### 5.4 Gestion des erreurs

- 400 : champs requis manquants.
- 404 : ressource non trouvée (id inexistant).
- 409 : conflit (ex. id déjà utilisé).
- 500 : erreur serveur (message dans `error`).

---

## Chapitre 6 – Frontend (React)

### 6.1 Stack technique

- **React 18** avec **TypeScript**
- **Vite** : build et dev server
- **React Router v6** : routes `/` et `/admin`
- **Tailwind CSS** : styles
- **Composants UI** : Radix UI (dialogs, select, tabs, alert, etc.), lucide-react (icônes), sonner (toasts)

### 6.2 Routage (App.tsx)

- **Route `/`** : page **UserView** (consultation seule).
- **Route `/admin`** : page **AdminView** (gestion complète).
- **Toaster** (sonner) global pour les notifications.

### 6.3 Client API (src/app/api/client.ts)

- Préfixe des appels : `/api` (proxifié vers le serveur par Vite).
- Fonction générique **fetchApi** (gestion des erreurs et du JSON).
- Méthodes exposées :  
  `getProfesseurs`, `getModules`, `createProfesseur`, `updateProfesseur`, `deleteProfesseur`, `createModule`, `updateModule`, `deleteModule`, `setAffectation`.

### 6.4 Hook useData (src/app/api/useData.ts)

- Charge en parallèle **professeurs** et **modules** au montage.
- Expose : `professeurs`, `modules`, `loading`, `error`, `refresh`, `setProfesseurs`, `setModules`.
- Utilisé par **UserView** et **AdminView** pour afficher et rafraîchir les données.

---

## Chapitre 7 – Pages et fonctionnalités

### 7.1 Page Utilisateur (UserView) – Route /

- **Objectif** : consultation uniquement (aucune modification).
- **Contenu** :
  - En-tête avec titre et lien « Espace administration » vers `/admin`.
  - Onglets : **Modules**, **Professeurs**, **Charges horaires**.
- **Comportement** :
  - **Modules** : liste des modules par semestre (S1–S6), sans liste déroulante d’affectation (`readOnly`).
  - **Professeurs** : liste des professeurs avec spécialité et charge horaire.
  - **Charges horaires** : barres de progression par professeur (heures / 200 h), liste dépliable des modules par professeur, statistiques globales (total modules, affectés, non affectés).
- **États** : chargement (skeletons), erreur (message + lien « Réessayer » si le serveur est indisponible).

### 7.2 Page Administration (AdminView) – Route /admin

- **Objectif** : gestion complète des données (CRUD + affectations).
- **Contenu** :
  - En-tête distinct (couleur orange/ambre) et lien « Vue utilisateur (lecture seule) » vers `/`.
  - Mêmes trois onglets, avec actions supplémentaires.

**Onglet Modules**

- Bouton « Ajouter un module » → dialogue avec formulaire (id, code, nom, semestre, filière, heures, professeur optionnel).
- Chaque module affiché dans **ModulesManager** avec :
  - Liste déroulante pour affecter un professeur (appel à `setAffectation`).
  - Boutons Modifier / Supprimer (dialogue de confirmation pour la suppression).

**Onglet Professeurs**

- Bouton « Ajouter un professeur » → dialogue (id, nom, prénom, spécialité).
- Liste des professeurs avec boutons « Modifier » et « Supprimer » (confirmation pour supprimer).

**Onglet Charges horaires**

- Même vue que pour l’utilisateur (ChargeHoraireView), en lecture seule.

**Dialogue d’édition**

- Réutilisation des mêmes formulaires que pour l’ajout ; l’id est verrouillé en édition.
- Enregistrement via `updateProfesseur` / `updateModule` puis `refresh()`.

---

## Chapitre 8 – Composants principaux

### 8.1 ModulesManager

- **Rôle** : affichage des modules par semestre (onglets S1–S6).
- **Props** : `modules`, `professeurs`, `onAffectation?`, `onEditModule?`, `onDeleteModule?`, `readOnly?`.
- **Mode lecture seule** (`readOnly`) : pas de Select d’affectation (utilisé dans UserView).
- **Mode admin** : Select d’affectation + boutons Modifier/Supprimer si les callbacks sont fournis.
- **Badges** : code module, filière (couleur selon la filière).

### 8.2 ProfesseursList

- Liste des professeurs : avatar (initiales), nom, prénom, spécialité, charge horaire.
- Utilisé en lecture seule dans les deux pages.

### 8.3 ChargeHoraireView

- Pour chaque professeur : barre de progression (charge / 200 h), couleur selon seuils (vert / orange / rouge), liste dépliable des modules.
- Bloc « Statistiques globales » : total modules, modules affectés, modules non affectés.

### 8.4 Composants UI (src/app/components/ui/)

- Nombreux composants basés sur Radix UI : **Button**, **Card**, **Dialog**, **Select**, **Tabs**, **Input**, **Label**, **Alert**, **AlertDialog**, **Skeleton**, **Progress**, **Badge**, etc.
- Utilisés par les pages et les composants métier pour garder une interface cohérente.

---

## Chapitre 9 – Flux de données et sécurité

### 9.1 Flux des données

1. **UserView / AdminView** utilisent **useData()** pour charger professeurs et modules depuis l’API.
2. Les actions (CRUD, affectation) appellent les méthodes du **client API**, qui envoient des requêtes au serveur Express.
3. Le serveur lit/écrit dans **SQLite** via **db.js** et **seedData.js** (seed).
4. Après une modification, le frontend appelle **refresh()** pour recharger les données (pas de cache serveur côté front).

### 9.2 Proxy de développement

- Dans **vite.config.ts**, les requêtes vers `/api` sont redirigées vers `http://localhost:3001`.
- Évite les problèmes CORS en dev ; le frontend appelle `/api/...` comme si tout était sur la même origine.

### 9.3 Sécurité (limites actuelles)

- Aucune authentification : toute personne connaissant l’URL peut accéder à `/admin`.
- Pas de rôles (utilisateur / admin) côté serveur : la distinction est uniquement par route et interface.
- Pour un usage réel, il faudrait ajouter une couche d’authentification et de contrôle d’accès (ex. middleware Express, JWT, sessions).

---

## Chapitre 10 – Déploiement et exécution

### 10.1 Prérequis

- Node.js (version supportant les modules ES et le projet).
- npm (ou pnpm) pour installer les dépendances.

### 10.2 Installation

1. **Racine** : `npm install` (frontend + dépendances éventuelles partagées).
2. **Serveur** : `cd server` puis `npm install`.

### 10.3 Lancement en développement

1. **Terminal 1 – API** : à la racine, `npm run server` (ou dans `server/` : `npm start`).  
   → API disponible sur `http://localhost:3001`.
2. **Terminal 2 – Frontend** : à la racine, `npm run dev`.  
   → Application sur `http://localhost:5173` (ou port indiqué par Vite).

### 10.4 Initialisation / mise à jour de la base

- **Automatique** : au premier démarrage du serveur, si la base est vide, le seed est inséré.
- **Manuelle** : `npm run init-db` (à la racine) ou `node server/initDb.js` pour (ré)appliquer les données seed (upsert).

### 10.5 Build de production

- `npm run build` : génère le build frontend dans `dist/`.
- Le serveur Express doit être déployé séparément et servir les fichiers statiques du build (ou être derrière un reverse proxy qui sert le frontend).
- La base SQLite (`server/data.db`) doit être présente et accessible en écriture sur le serveur.

---

## Chapitre 11 – Synthèse et pistes d’évolution

### 11.1 Points forts

- Séparation claire frontend / backend / base de données.
- Données persistées en **SQLite** (fichier unique, pas d’installation de SGBD).
- Double interface (consultation / administration) avec une même API.
- Types TypeScript partagés entre client et modèle métier.
- Seed intégré et réutilisable (ensureSeed, initDb).

### 11.2 Pistes d’amélioration

- **Authentification** : login, rôles (utilisateur / admin), protection des routes `/admin` côté API.
- **Validation** : schémas (ex. Zod) côté serveur pour les body des POST/PUT.
- **Tests** : tests unitaires (API, hooks) et tests E2E (Cypress/Playwright).
- **UX** : pagination ou filtres si le nombre de modules/professeurs augmente.
- **Export** : export PDF/Excel des affectations ou des charges horaires.

---

*Fin du rapport.*
