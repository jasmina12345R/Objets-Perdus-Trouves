const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');
const fs = require('fs');

async function connectDB() {

    // Connexion à la base de données
    const db = await open({
        filename: path.join(__dirname, 'objets.db'),
        driver: sqlite3.Database
    });

    // Activation des clés étrangères
    await db.exec('PRAGMA foreign_keys = ON');

    // Lecture du fichier schema.sql
    const schema = fs.readFileSync(
        path.join(__dirname, 'schema.sql'),
        'utf8'
    );

    // Création automatique des tables
    await db.exec(schema);

    console.log('Base de données connectée');
    console.log('Tables créées avec succès');

    return db;
}

module.exports = connectDB;