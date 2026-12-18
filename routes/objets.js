const express = require('express');
const router = express.Router();

// Helper simple pour exécuter une requête SQLite avec promesse
function allAsync(db, sql, params = []) {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
        });
    });
}

// GET /api/objets/recherche?q=...&categorie=...&couleur=...&type=...&statut=...&date=...
router.get('/recherche', async (req, res) => {
    try {
        const db = req.app.locals.db;

        // Récupération et nettoyage des filtres envoyés par le client
        const q = (req.query.q || '').trim().toLowerCase();
        const categorie = (req.query.categorie || '').trim();
        const couleur = (req.query.couleur || '').trim().toLowerCase();
        const type = (req.query.type || '').trim().toLowerCase(); // 'perte' ou 'trouvaille'
        const statut = (req.query.statut || '').trim(); // ex. 'EN_ATTENTE', 'VALIDE'
        const date = (req.query.date || '').trim(); // format YYYY-MM-DD

        const conditions = [];
        const params = [];

        // Recherche par mot-clé sur nom, description ou lieu
        if (q) {
            conditions.push(`(
                LOWER(o.nom) LIKE ?
                OR LOWER(COALESCE(o.description, '')) LIKE ?
                OR LOWER(COALESCE(dp.lieuPerte, '')) LIKE ?
                OR LOWER(COALESCE(dt.lieuDecouverte, '')) LIKE ?
            )`);
            const motif = `%${q}%`;
            params.push(motif, motif, motif, motif);
        }

        // Filtre par catégorie (id ou libellé)
        if (categorie) {
            if (/^\d+$/.test(categorie)) {
                conditions.push('o.idCategorie = ?');
                params.push(Number(categorie));
            } else {
                conditions.push('LOWER(c.libelle) = LOWER(?)');
                params.push(categorie);
            }
        }

        // Filtre par couleur
        if (couleur) {
            conditions.push('LOWER(COALESCE(o.couleur, \'\')) LIKE ?');
            params.push(`%${couleur}%`);
        }

        // Filtre par type de déclaration (perte / trouvaille)
        if (type === 'perte') {
            conditions.push('dp.id IS NOT NULL');
        } else if (type === 'trouvaille') {
            conditions.push('dt.id IS NOT NULL');
        }

        // Filtre par statut de déclaration
        if (statut) {
            conditions.push('d.statut = ?');
            params.push(statut);
        }

        // Filtre par date (perte, découverte ou déclaration)
        if (date) {
            conditions.push('(dp.datePerte = ? OR dt.dateDecouverte = ? OR d.dateDeclaration = ?)');
            params.push(date, date, date);
        }

        // Jointure pour récupérer catégorie, type, date, lieu et première photo si disponible
        let sql = `
            SELECT
                o.id,
                o.nom,
                o.couleur,
                o.description,
                c.id AS idCategorie,
                c.libelle AS categorie,
                d.statut,
                d.dateDeclaration,
                CASE
                    WHEN dp.id IS NOT NULL THEN 'perte'
                    WHEN dt.id IS NOT NULL THEN 'trouvaille'
                    ELSE 'inconnu'
                END AS typeDeclaration,
                COALESCE(dp.datePerte, dt.dateDecouverte, d.dateDeclaration) AS dateEvenement,
                COALESCE(dp.lieuPerte, dt.lieuDecouverte, '') AS lieuEvenement,
                (
                    SELECT p.chemin
                    FROM Photo p
                    WHERE p.idObjet = o.id
                    ORDER BY p.id ASC
                    LIMIT 1
                ) AS photo
            FROM Objet o
            INNER JOIN Categorie c ON c.id = o.idCategorie
            LEFT JOIN DeclarationPerte dp ON dp.idObjet = o.id
            LEFT JOIN DeclarationTrouvaille dt ON dt.idObjet = o.id
            LEFT JOIN Declaration d ON d.id = COALESCE(dp.id, dt.id)
        `;

        if (conditions.length > 0) {
            sql += ' WHERE ' + conditions.join(' AND ');
        }

        sql += ' ORDER BY dateEvenement DESC, o.id DESC';

        const resultats = await allAsync(db, sql, params);
        res.json({ count: resultats.length, resultats });
    } catch (error) {
        console.error('Erreur lors de la recherche :', error);
        res.status(500).json({ message: 'Erreur serveur lors de la recherche' });
    }
});

module.exports = router;