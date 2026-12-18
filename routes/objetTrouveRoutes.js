
const express = require('express');
const path = require('path');

const router = express.Router();
const validerObjetTrouve = require('../controllers/objetTrouveController');

// Afficher le formulaire
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/objetTrouve.html'));
});

// Recevoir et valider les données
router.post('/', validerObjetTrouve, (req, res) => {
    res.status(200).json({
        succes: true,
        message: "Les informations de l'objet trouvé sont valides.",
        objet: req.body
    });
});

module.exports = router;
