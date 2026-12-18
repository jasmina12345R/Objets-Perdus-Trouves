const express = require('express');
const router = express.Router();

const { declarerPerte } = require('../controllers/perteController');

// Route pour déclarer un objet perdu
router.post('/declaration-perte', declarerPerte);

module.exports = router;