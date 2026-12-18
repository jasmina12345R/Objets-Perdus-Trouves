const bcrypt = require('bcrypt');
const { rechercherUtilisateur } = require('../models/connexionModel');

/**
 * Vérifie les identifiants de l'utilisateur.
 */
async function connecterUtilisateur(req, res) {

    const { courriel, motDePasse } = req.body;

    // Vérification des champs obligatoires
    if (typeof courriel !== 'string' || !courriel.trim() ||
        typeof motDePasse !== 'string' || !motDePasse) {
        return res.status(400).send('Veuillez remplir tous les champs.');
    }

    try {

        // Recherche de l'utilisateur dans la base de données
        const db = req.app.locals.db;
        const utilisateur = await rechercherUtilisateur(
            db, courriel.trim().toLowerCase()
        );

        if (!utilisateur) {
            return res.status(401).send('Courriel ou mot de passe incorrect.');
        }

        // Vérification du mot de passe
        const motDePasseValide = await bcrypt.compare(
            motDePasse,
            utilisateur.motDePasse
        );

        if (!motDePasseValide) {
            return res.status(401).send('Courriel ou mot de passe incorrect.');
        }

       // Création de la session utilisateur
await new Promise((resolve, reject) => {
    req.session.regenerate((error) => {
        if (error) reject(error);
        else resolve();
    });
});

req.session.utilisateur = {
    id: utilisateur.id,
    nom: utilisateur.nom,
    courriel: utilisateur.courriel
};

// Confirmation de la connexion
return res.status(200).send('Connexion réussie.');

    } catch (error) {
        console.error(error);
        return res.status(500).send('Erreur du serveur.');
    }
}

module.exports = { connecterUtilisateur };