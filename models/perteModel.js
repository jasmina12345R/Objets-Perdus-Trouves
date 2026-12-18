// Enregistrer une déclaration de perte
async function ajouterPerte(db, donnees, idUtilisateur) {

    const {
        nom,
        couleur,
        description,
        idCategorie,
        datePerte,
        lieuPerte
    } = donnees;

    await db.exec('BEGIN TRANSACTION');

    try {

        // Enregistrer l'objet
        const objet = await db.run(
            `INSERT INTO Objet
            (nom, couleur, description, idCategorie)
            VALUES (?, ?, ?, ?)`,
            [nom, couleur, description, idCategorie]
        );

        // Enregistrer la déclaration
        const declaration = await db.run(
            `INSERT INTO Declaration
            (description, statut, idUtilisateur)
            VALUES (?, ?, ?)`,
            [description, 'EN_ATTENTE', idUtilisateur]
        );

        // Enregistrer les informations de perte
        await db.run(
            `INSERT INTO DeclarationPerte
            (id, datePerte, lieuPerte, idObjet)
            VALUES (?, ?, ?, ?)`,
            [
                declaration.lastID,
                datePerte,
                lieuPerte,
                objet.lastID
            ]
        );

        await db.exec('COMMIT');

        return declaration.lastID;

    } catch (error) {

        await db.exec('ROLLBACK');

        throw error;
    }
}

module.exports = { ajouterPerte };