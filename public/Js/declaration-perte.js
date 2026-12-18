// Charger les catégories au démarrage de la page
document.addEventListener('DOMContentLoaded', chargerCategories);

async function chargerCategories() {
    try {
        const response = await fetch('/api/categories');

        if (!response.ok) {
            throw new Error('Impossible de charger les catégories');
        }

        const categories = await response.json();
        const select = document.getElementById('categorie');

        // Remplir la liste déroulante
        categories.forEach(categorie => {
            const option = document.createElement('option');

            option.value = categorie.id;
            option.textContent = categorie.libelle;

            select.appendChild(option);
        });

    } catch (error) {
        console.error(error);

        document.getElementById('message').textContent =
            'Erreur lors du chargement des catégories.';
    }
}

// Récupérer le formulaire
const formulaire = document.querySelector('form');
const message = document.getElementById('message');

// Traiter la soumission du formulaire
formulaire.addEventListener('submit', async (event) => {

    event.preventDefault();

    // Récupérer les informations saisies
    const donnees = {
        nom: document.getElementById('nom').value.trim(),
        idCategorie: Number(document.getElementById('categorie').value),
        couleur: document.getElementById('couleur').value.trim(),
        description: document.getElementById('description').value.trim(),
        datePerte: document.getElementById('datePerte').value,
        lieuPerte: document.getElementById('lieuPerte').value.trim()
    };

    // Validation des champs obligatoires
    if (!donnees.nom || !donnees.idCategorie ||
        !donnees.datePerte || !donnees.lieuPerte) {

        message.textContent = 'Veuillez remplir les champs obligatoires.';
        message.style.color = 'red';
        return;
    }

    try {
        // Envoyer les données au serveur
        const response = await fetch('/api/declaration-perte', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(donnees)
        });

        const resultat = await response.json();

        // Afficher une erreur
        if (!response.ok) {
            message.textContent = resultat.message;
            message.style.color = 'red';
            return;
        }

        // Afficher la confirmation
        message.textContent = resultat.message;
        message.style.color = 'green';

        // Vider le formulaire
        formulaire.reset();

    } catch (error) {
        console.error(error);

        message.textContent = 'Erreur de communication avec le serveur.';
        message.style.color = 'red';
    }
});