const express = require('express');
const { connecterUtilisateur } = require('../controllers/connexionController');

const router = express.Router();

// Route permettant de traiter le formulaire de connexion
router.post('/connexion', connecterUtilisateur);

// Vérification de la session utilisateur
router.get('/session', (req, res) => {
    if (!req.session.utilisateur) {
        return res.status(401).send('Utilisateur non connecté.');
    }

    return res.status(200).send('Utilisateur connecté.');
});

module.exports = router;