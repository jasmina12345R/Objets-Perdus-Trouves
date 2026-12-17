require('dotenv').config();

const express = require('express');
const path = require('path');
const connectDB = require('./db/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration des middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Fichiers statiques
app.use(express.static(path.join(__dirname, 'public')));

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
startServer();