async function creerDeclaration(req, res) {
    const db = req.app.locals.db;
    const {
        type, nom, couleur, description,
        idCategorie, idUtilisateur, lieu, date
    } = req.body;

    // 1. Validation des champs
    const erreurs = [];

    if (!['perte', 'trouvaille'].includes(type)) {
        erreurs.push("Le type doit être 'perte' ou 'trouvaille'");
    }
    if (!nom || nom.trim().length < 2) {
        erreurs.push("Le nom de l'objet est requis (2 caractères minimum)");
    }
    if (!idCategorie) {
        erreurs.push('La catégorie est requise');
    }
    if (!idUtilisateur) {
        erreurs.push("L'utilisateur est requis");
    }
    if (!lieu || lieu.trim() === '') {
        erreurs.push('Le lieu est requis');
    }
    if (!date || isNaN(Date.parse(date))) {
        erreurs.push('La date est invalide');
    } else if (new Date(date) > new Date()) {
        erreurs.push('La date ne peut pas être dans le futur');
    }

    if (erreurs.length > 0) {
        return res.status(400).json({ erreurs });
    }

    try {
        // 2. Vérifier que la catégorie et l'utilisateur existent
        const categorie = await db.get(
            'SELECT id FROM Categorie WHERE id = ?', [idCategorie]
        );
        if (!categorie) {
            return res.status(400).json({ erreurs: ["Cette catégorie n'existe pas"] });
        }

        const utilisateur = await db.get(
            'SELECT id FROM Utilisateur WHERE id = ?', [idUtilisateur]
        );
        if (!utilisateur) {
            return res.status(400).json({ erreurs: ["Cet utilisateur n'existe pas"] });
        }

        // 3. Enregistrement (tout ou rien)
        await db.exec('BEGIN');

        const objet = await db.run(
            'INSERT INTO Objet (nom, couleur, description, idCategorie) VALUES (?, ?, ?, ?)',
            [nom.trim(), couleur || null, description || null, idCategorie]
        );

        const declaration = await db.run(
            'INSERT INTO Declaration (description, idUtilisateur) VALUES (?, ?)',
            [description || null, idUtilisateur]
        );

        if (type === 'perte') {
            await db.run(
                'INSERT INTO DeclarationPerte (id, datePerte, lieuPerte, idObjet) VALUES (?, ?, ?, ?)',
                [declaration.lastID, date, lieu.trim(), objet.lastID]
            );
        } else {
            await db.run(
                'INSERT INTO DeclarationTrouvaille (id, dateDecouverte, lieuDecouverte, idObjet) VALUES (?, ?, ?, ?)',
                [declaration.lastID, date, lieu.trim(), objet.lastID]
            );
        }

        await db.exec('COMMIT');

        res.status(201).json({
            message: 'Déclaration enregistrée',
            idDeclaration: declaration.lastID
        });

    } catch (error) {
        await db.exec('ROLLBACK').catch(() => {});
        console.error(error);
        res.status(500).json({ erreurs: ['Erreur serveur'] });
    }
}

module.exports = { creerDeclaration };