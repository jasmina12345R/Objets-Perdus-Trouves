CREATE TABLE IF NOT EXISTS Utilisateur (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL,
    courriel TEXT NOT NULL UNIQUE,
    motDePasse TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Administrateur (
    id INTEGER PRIMARY KEY,
    FOREIGN KEY (id) REFERENCES Utilisateur(id)
);

CREATE TABLE IF NOT EXISTS Categorie (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    libelle TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS Objet (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL,
    couleur TEXT,
    description TEXT,
    idCategorie INTEGER NOT NULL,
    FOREIGN KEY (idCategorie) REFERENCES Categorie(id)
);

CREATE TABLE IF NOT EXISTS Declaration (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    dateDeclaration TEXT NOT NULL DEFAULT CURRENT_DATE,
    description TEXT,
    statut TEXT NOT NULL DEFAULT 'EN_ATTENTE',
    idUtilisateur INTEGER NOT NULL,
    idAdministrateur INTEGER,
    FOREIGN KEY (idUtilisateur) REFERENCES Utilisateur(id),
    FOREIGN KEY (idAdministrateur) REFERENCES Administrateur(id)
);

CREATE TABLE IF NOT EXISTS DeclarationPerte (
    id INTEGER PRIMARY KEY,
    datePerte TEXT NOT NULL,
    lieuPerte TEXT NOT NULL,
    idObjet INTEGER NOT NULL,
    FOREIGN KEY (id) REFERENCES Declaration(id),
    FOREIGN KEY (idObjet) REFERENCES Objet(id)
);

CREATE TABLE IF NOT EXISTS DeclarationTrouvaille (
    id INTEGER PRIMARY KEY,
    dateDecouverte TEXT NOT NULL,
    lieuDecouverte TEXT NOT NULL,
    idObjet INTEGER NOT NULL,
    FOREIGN KEY (id) REFERENCES Declaration(id),
    FOREIGN KEY (idObjet) REFERENCES Objet(id)
);

CREATE TABLE IF NOT EXISTS Photo (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    chemin TEXT NOT NULL,
    idObjet INTEGER NOT NULL,
    FOREIGN KEY (idObjet) REFERENCES Objet(id)
);
-- Catégories disponibles par défaut
INSERT OR IGNORE INTO Categorie (libelle) VALUES
('Électronique'),
('Documents'),
('Clés'),
('Vêtements'),
('Bijoux'),
('Sacs et accessoires'),
('Portefeuilles'),
('Autres');



INSERT OR IGNORE INTO Utilisateur
(nom, courriel, motDePasse)
VALUES ('Test', 'test@example.com', 'TEST_INVALIDE');