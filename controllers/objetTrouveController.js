
function validerObjetTrouve(req, res, next) {
    const {
        nom,
        categorie,
        couleur,
        description,
        dateDecouverte,
        lieuDecouverte
    } = req.body;

    const categoriesAutorisees = [
        'Électronique',
        'Vêtements',
        'Accessoires',
        'Documents',
        'Clés',
        'Autres'
    ];

    const erreurs = [];

    if (!nom || nom.trim().length < 2 || nom.trim().length > 100) {
        erreurs.push("Le nom doit contenir entre 2 et 100 caractères.");
    }

    if (!categoriesAutorisees.includes(categorie)) {
        erreurs.push("Veuillez choisir une catégorie valide.");
    }

    if (couleur && couleur.trim().length > 50) {
        erreurs.push("La couleur ne doit pas dépasser 50 caractères.");
    }

    if (!description || description.trim().length < 10 ||
        description.trim().length > 500) {
        erreurs.push("La description doit contenir entre 10 et 500 caractères.");
    }

    if (!dateDecouverte || isNaN(Date.parse(dateDecouverte))) {
        erreurs.push("Veuillez entrer une date de découverte valide.");
    }

    if (!lieuDecouverte || lieuDecouverte.trim().length < 3 ||
        lieuDecouverte.trim().length > 150) {
        erreurs.push("Le lieu doit contenir entre 3 et 150 caractères.");
    }

    if (erreurs.length > 0) {
        return res.status(400).json({
            succes: false,
            erreurs: erreurs
        });
    }

    next();
}

module.exports = validerObjetTrouve;
