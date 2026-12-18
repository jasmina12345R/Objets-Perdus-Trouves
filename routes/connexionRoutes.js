const express = require('express');
const { connecterUtilisateur } = require('../controllers/connexionController');

const router = express.Router();

// Route permettant de traiter le formulaire de connexion
router.post('/connexion', connecterUtilisateur);

module.exports = router;