# Objets-Perdus-Trouves
Système centralisé de gestion des objets perdus et trouvés
# Système centralisé des objets perdus et trouvés

## Présentation du projet

Application web permettant aux utilisateurs de déclarer
des objets perdus ou trouvés et de rechercher des objets.

## Membres de l'équipe

| Membre | Fonctionnalité |
|---|---|
| Yasmina | Déclarer un objet perdu |
| Raid | Déclarer un objet trouvé |
| Fateh | Se connecter au système |
| Toufik | Créer un compte utilisateur |
| Ghiles | Valider et enregistrer une déclaration |
| Farouk | Rechercher un objet |

## Technologies utilisées

- Node.js
- Express
- SQLite
- HTML
- CSS
- JavaScript
- Git et GitHub

## Installation

Installer les dépendances :

```bash
npm install
```

Démarrer le serveur :

```bash
node server.js
```

Accéder à l'application :

http://localhost:3000

La base de données est créée automatiquement au démarrage.

## Organisation du travail

Chaque membre travaille sur sa propre branche GitHub,
effectue au minimum deux commits personnels et crée
une Pull Request vers la branche main.



# Objets Perdus & Trouvés

Système centralisé de gestion des objets perdus et trouvés développé dans le cadre du cours **Analyse et conception**.  
L'application permet aux utilisateurs de créer un compte, de déclarer un objet perdu ou trouvé et de faciliter la mise en relation avec les administrateurs.

---

## Fonctionnalités

- **Création de compte utilisateur** (`views/Inscription.html`, `models/utilisateur.js`)
  - Formulaire d'inscription avec validation côté client (`nom`, `courriel`, `motDePasse`, confirmation).
  - Gestion de l'unicité de l'adresse courriel (`COURRIEL_EXISTANT`) et documentation JSDoc inline.
- **Déclaration d'objets perdus et trouvés** *(en cours d'intégration)*
  - Modèle relationnel complet pour les déclarations de perte (`DeclarationPerte`), de trouvaille (`DeclarationTrouvaille`), les catégories (`Categorie`), les objets (`Objet`) et les photos (`Photo`).
- **Administration** *(prévu)*
  - Suivi du statut des déclarations (`EN_ATTENTE`, etc.) via la table `Administrateur`.

---

## Technologies utilisées

- **Backend :** Node.js (CommonJS), Express 5
- **Base de données :** SQLite (`sqlite3`, `sqlite`) avec clés étrangères activées (`PRAGMA foreign_keys = ON`)
- **Frontend :** HTML5, CSS3, JavaScript (validation côté client et `fetch`)
- **Configuration :** `dotenv`
- **Gestion de version :** Git & GitHub (branches par fonctionnalité et Pull Requests)

---

## Structure du projet

```text
Objets-Perdus-Trouves/
├── controllers/          # Contrôleurs métier (à venir)
├── db/
│   ├── database.js       # Connexion SQLite et exécution automatique de schema.sql
│   ├── objets.db         # Base de données locale SQLite
│   └── schema.sql        # Schéma des tables (Utilisateur, Objet, Declaration, etc.)
├── models/
│   └── utilisateur.js    # Modèle d'accès aux données pour la table Utilisateur
├── public/
│   ├── CSS/              # Feuilles de style
│   ├── IMAGE/            # Ressources graphiques
│   └── Js/               # Scripts côté client
├── routes/               # Routes Express (à venir)
├── views/
│   └── Inscription.html  # Formulaire de création de compte
├── .gitignore
├── package.json
├── README.md
└── server.js             # Point d'entrée de l'application Express