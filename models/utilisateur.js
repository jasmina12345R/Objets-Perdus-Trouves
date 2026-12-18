/**
 * Modèle d'accès aux données pour la table Utilisateur.
 * Supporte le flux de création de compte sur la branche feat/creer-compte-utilisateur.
 */

/**
 * Recherche un utilisateur par son adresse courriel.
 * @param {object} db - Instance de base de données SQLite (sqlite).
 * @param {string} courriel - Adresse courriel normalisée.
 * @returns {Promise<object|undefined>} L'utilisateur trouvé ou undefined.
 */
async function trouverParCourriel(db, courriel) {
    const sql = `
        SELECT id, nom, courriel, motDePasse
        FROM Utilisateur
        WHERE courriel = ?
    `;
    return db.get(sql, [courriel]);
}

/**
 * Insère un nouvel utilisateur dans la base de données.
 * Lève une erreur explicite (code 'COURRIEL_EXISTANT') en cas de doublon UNIQUE.
 * @param {object} db - Instance de base de données SQLite (sqlite).
 * @param {{ nom: string, courriel: string, motDePasse: string }} utilisateur
 * @returns {Promise<{ id: number, nom: string, courriel: string }>}
 */
async function creerUtilisateur(db, { nom, courriel, motDePasse }) {
    const courrielNormalise = courriel.trim().toLowerCase();
    const nomNettoye = nom.trim();

    try {
        const sql = `
            INSERT INTO Utilisateur (nom, courriel, motDePasse)
            VALUES (?, ?, ?)
        `;
        const resultat = await db.run(sql, [nomNettoye, courrielNormalise, motDePasse]);

        return {
            id: resultat.lastID,
            nom: nomNettoye,
            courriel: courrielNormalise
        };
    } catch (erreur) {
        // Détection d'une violation de contrainte d'unicité sur la colonne courriel
        if (erreur && erreur.code === 'SQLITE_CONSTRAINT') {
            const conflit = new Error('Un compte existe déjà avec ce courriel.');
            conflit.code = 'COURRIEL_EXISTANT';
            throw conflit;
        }
        throw erreur;
    }
}

module.exports = {
    trouverParCourriel,
    creerUtilisateur
};