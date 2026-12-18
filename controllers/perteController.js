const { ajouterPerte } = require('../models/perteModel');

// Traiter une déclaration de perte
async function declarerPerte(req, res) {

    try {
        const db = req.app.locals.db;

        const { nom, idCategorie, datePerte, lieuPerte } = req.body;

        // Vérifier les champs obligatoires
        if (!nom || !idCategorie || !datePerte || !lieuPerte) {
            return res.status(400).json({
                message: 'Veuillez remplir les champs obligatoires.'
            });
        }

        // Vérifier que l'utilisateur est connecté
        const idUtilisateur = req.session?.idUtilisateur;

        if (!idUtilisateur) {
            return res.status(401).json({
                message: 'Vous devez être connecté.'
            });
        }

        const id = await ajouterPerte(db, req.body, idUtilisateur);

        res.status(201).json({
            message: 'Déclaration enregistrée avec succès.',
            id: id
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erreur lors de la déclaration.'
        });
    }
}

module.exports = { declarerPerte };