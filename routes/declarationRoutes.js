const express = require('express');
const router = express.Router();
const { creerDeclaration } = require('../controllers/declarationController');

router.post('/', creerDeclaration);

module.exports = router;