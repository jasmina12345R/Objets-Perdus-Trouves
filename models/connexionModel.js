/**
 * Recherche un utilisateur dans la base de données
 * à partir de son adresse courriel.
 */
async function rechercherUtilisateur(db, courriel) {

    const utilisateur = await db.get(
        'SELECT * FROM Utilisateur WHERE courriel = ?',
        [courriel]
    );

    return utilisateur;
}

module.exports = { rechercherUtilisateur };