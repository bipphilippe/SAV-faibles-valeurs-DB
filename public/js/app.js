// Configuration de l'API
const API_BASE_URL = 'http://localhost:3001/api';

// Elements du DOM
const gencodeInput = document.getElementById('gencode');
const searchBtn = document.getElementById('search-btn');
const errorMessage = document.getElementById('error-message');
const resultsSection = document.getElementById('results-section');
const gencodeResult = document.getElementById('gencode-result');
const brandSearch = document.getElementById('brand-search');
const brandResult = document.getElementById('brand-result');
const callSav = document.getElementById('call-sav');
const brandInput = document.getElementById('brand-input');
const brandSearchBtn = document.getElementById('brand-search-btn');

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    searchBtn.addEventListener('click', handleGencodeSearch);
    brandSearchBtn.addEventListener('click', handleBrandSearch);
    
    // Validation en temps réel du GenCode
    gencodeInput.addEventListener('input', function(e) {
        // Ne garder que les chiffres
        this.value = this.value.replace(/[^0-9]/g, '');
        
        // Limiter à 13 caractères
        if (this.value.length > 13) {
            this.value = this.value.slice(0, 13);
        }
        
        // Effacer les messages d'erreur précédents
        hideError();
    });
    
    // Recherche en appuyant sur Entrée
    gencodeInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleGencodeSearch();
        }
    });
    
    brandInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleBrandSearch();
        }
    });
});

// Fonction de recherche du GenCode
async function handleGencodeSearch() {
    const gencode = gencodeInput.value.trim();
    
    // Validation
    if (!validateGencode(gencode)) {
        return;
    }
    
    // Désactiver le bouton pendant la recherche
    searchBtn.disabled = true;
    searchBtn.textContent = 'Recherche...';
    
    try {
        const response = await fetch(`${API_BASE_URL}/search-gencode`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ gencode: gencode })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            if (data.found) {
                displayGencodeResult(data.result);
            } else {
                displayBrandSearch();
            }
        } else {
            showError(data.message || 'Erreur lors de la recherche');
        }
    } catch (error) {
        console.error('Erreur:', error);
        showError('Erreur de connexion au serveur');
    } finally {
        // Réactiver le bouton
        searchBtn.disabled = false;
        searchBtn.textContent = 'Rechercher';
    }
}

// Fonction de recherche de marque
async function handleBrandSearch() {
    const brand = brandInput.value.trim();
    
    if (!brand) {
        showError('Veuillez saisir un nom de marque');
        return;
    }
    
    // Désactiver le bouton pendant la recherche
    brandSearchBtn.disabled = true;
    brandSearchBtn.textContent = 'Recherche...';
    
    try {
        const response = await fetch(`${API_BASE_URL}/search-brand`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ brand: brand })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            if (data.found) {
                displayBrandResult(data.result);
            } else {
                displayCallSav();
            }
        } else {
            showError(data.message || 'Erreur lors de la recherche de marque');
        }
    } catch (error) {
        console.error('Erreur:', error);
        showError('Erreur de connexion au serveur');
    } finally {
        // Réactiver le bouton
        brandSearchBtn.disabled = false;
        brandSearchBtn.textContent = 'Rechercher marque';
    }
}

// Validation du GenCode
function validateGencode(gencode) {
    if (!gencode) {
        showError('Veuillez saisir un code GenCode');
        return false;
    }
    
    if (gencode.length !== 13) {
        showError('Le code GenCode doit contenir exactement 13 chiffres');
        return false;
    }
    
    if (!/^\d{13}$/.test(gencode)) {
        showError('Le code GenCode ne doit contenir que des chiffres');
        return false;
    }
    
    return true;
}

// Affichage du résultat GenCode
function displayGencodeResult(result) {
    hideAllResults();
    
    document.getElementById('found-code').textContent = result.code;
    document.getElementById('found-brand').textContent = result.marque;
    document.getElementById('found-situation').textContent = result.situation;
    
    // Vérifier si c'est un produit faible valeur (F9)
    const lowValueIndicator = document.getElementById('low-value-indicator');
    if (result.situation === 'F9') {
        lowValueIndicator.classList.remove('hidden');
    } else {
        lowValueIndicator.classList.add('hidden');
    }
    
    gencodeResult.classList.remove('hidden');
    resultsSection.classList.remove('hidden');
}

// Affichage de la recherche de marque
function displayBrandSearch() {
    hideAllResults();
    brandInput.value = '';
    brandSearch.classList.remove('hidden');
    resultsSection.classList.remove('hidden');
    brandInput.focus();
}

// Affichage du résultat de marque
function displayBrandResult(result) {
    brandSearch.classList.add('hidden');
    
    document.getElementById('brand-name').textContent = result.marque;
    document.getElementById('sav-treatment').textContent = result.traitement;
    
    brandResult.classList.remove('hidden');
}

// Affichage du message "Appeler SAV"
function displayCallSav() {
    brandSearch.classList.add('hidden');
    callSav.classList.remove('hidden');
}

// Masquer tous les résultats
function hideAllResults() {
    gencodeResult.classList.add('hidden');
    brandSearch.classList.add('hidden');
    brandResult.classList.add('hidden');
    callSav.classList.add('hidden');
    resultsSection.classList.add('hidden');
    hideError();
}

// Affichage des erreurs
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

// Masquer les erreurs
function hideError() {
    errorMessage.classList.add('hidden');
}