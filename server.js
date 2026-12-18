require('dotenv').config();

const express = require('express');
const path = require('path');
const connectDB = require('./db/database');
const objetsRoutes = require('./routes/objets'); // Route de recherche et filtrage

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration des middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Fichiers statiques (ex. public/recherche.html)
app.use(express.static(path.join(__dirname, 'public')));

// Branchement de l'API des objets (ex. /api/objets/recherche)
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

startServer();