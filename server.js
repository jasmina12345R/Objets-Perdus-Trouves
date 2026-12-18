require('dotenv').config();
const perteRoutes = require('./routes/perteRoutes');
const express = require('express');
const session = require('express-session');
const path = require('path');
const connectDB = require('./db/database');
const connexionRoutes = require('./routes/connexionRoutes');
const objetsRoutes = require('./routes/objets'); // Route de recherche et filtrage

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration des middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configuration des sessions
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        maxAge: 1000 * 60 * 60
    }
}));

// Fichiers statiques
app.use(express.static(path.join(__dirname, 'public')));

// Routes de connexion
app.use(connexionRoutes);

// Branchement de l'API des objets
app.use('/api/objets', objetsRoutes);

// Page d'accueil
app.get('/', (req, res) => {
    res.send('Bienvenue dans notre application Objets perdus et trouvés');
});

// Connexion à la base et démarrage du serveur
async function startServer() {
    try {
        const db = await connectDB();
        app.locals.db = db;

        app.listen(PORT, () => {
            console.log(`Serveur démarré sur http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('Erreur de démarrage :', error);
    }
}

// Afficher le formulaire de déclaration de perte
app.get('/declaration-perte', (req, res) => {
    res.sendFile(
        path.join(__dirname, 'views', 'declaration-perte.html')
    );
});
// Récupérer les catégories depuis SQLite
app.get('/api/categories', async (req, res) => {
    try {
        const db = req.app.locals.db;

        const categories = await db.all(
            'SELECT * FROM Categorie ORDER BY libelle'
        );

        res.json(categories);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erreur lors du chargement des catégories'
        });
    }
});
app.use('/api', perteRoutes);
startServer();