const cityInput = document.getElementById('cityInput');
const region = document.getElementById('region');
const btnSearch = document.getElementById('btnSearch');
const time = document.getElementById('time');
const ville = document.getElementById('ville');
const temp = document.getElementById('temp');
const desc = document.getElementById('desc');

import { showAlert } from "./validation.js";


const API_KEY = '353b9646fa72499dbef202135261201'; //https://www.weatherapi.com/

btnSearch.addEventListener('click', async () => {
    // récupérer la valeur de city, au moment du clic
    const city = cityInput.value.trim();

    // Validation
    if (!city) {
        showAlert(`❌ Veuillez saisir une ville`, 'alert-error')
        ville.textContent = ``;
        region.textContent = ``;
        time.textContent = ``;
        temp.textContent = ``;
        desc.textContent = ``;
        return;
    }
    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&lang=fr`;

    console.log('URL:', url); // Debug

    try {
        /*ouvrir une connexion vers le serveur en HTTP brute, 
        le AWAIT attend que la requête soit terminée avant de continuer*/
        const response = await fetch(url);

        /*response.json() : Lit le corps de la réponse et le convertit en objet JavaScript, 
        data stocke l'objet JavaScript final avec toutes vos données*/
        const data = await response.json();

        console.log('Données:', data); // Debug

        // Vérifier si erreur API
        if (data.error) {
            showAlert(`❌ Aucune ville de ce nom trouvée`, 'alert-error')
            ville.textContent = ``;
            region.textContent = ``;
            time.textContent = ``;
            temp.textContent = ``;
            desc.textContent = ``;
            return;
        }

        // affichage des données
        showAlert(`Météo de ${city.toUpperCase()}`, 'alert-success')
        ville.textContent = `- Ville : ${data.location.name}`;
        region.textContent = `- Pays : ${data.location.country}`;
        time.textContent = `- Heure Locale : ${data.location.localtime.split(' ')[1]}`;
        temp.textContent = `- Température : ${data.current.temp_c}°C`;
        desc.textContent = `- Conditions : ${data.current.condition.text} - Humidité: ${data.current.humidity}%`;

    } catch (error) {
        console.error('Erreur:', error); // Debug
        showAlert('❌ Erreur de connexion', 'alert-error')
    }
});

// recherche avec la touche Entrée
cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        btnSearch.click();
    }
});