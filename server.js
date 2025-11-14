const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Données en mémoire (chargées au démarrage)
let gencodData = [];
let marqueData = [];

// Fonction pour charger les données CSV
function loadCSVData() {
    // Charger gencod.csv
    const gencodPath = path.join(__dirname, 'data', 'gencod.csv');
    if (fs.existsSync(gencodPath)) {
        gencodData = [];
        fs.createReadStream(gencodPath)
            .pipe(csv({ headers: ['code', 'marque', 'situation'] }))
            .on('data', (row) => {
                gencodData.push({
                    code: row.code.trim(),
                    marque: row.marque.trim(),
                    situation: row.situation.trim()
                });
            })
            .on('end', () => {
                console.log(`Chargé ${gencodData.length} codes GenCode`);
            });
    } else {
        console.warn('Fichier gencod.csv non trouvé. Création d\'un fichier exemple...');
        createSampleGencodFile();
    }

    // Charger marque.csv
    const marquePath = path.join(__dirname, 'data', 'marque.csv');
    if (fs.existsSync(marquePath)) {
        marqueData = [];
        fs.createReadStream(marquePath)
            .pipe(csv({ headers: ['marque', 'traitement'] }))
            .on('data', (row) => {
                marqueData.push({
                    marque: row.marque.trim(),
                    traitement: row.traitement.trim()
                });
            })
            .on('end', () => {
                console.log(`Chargé ${marqueData.length} marques`);
            });
    } else {
        console.warn('Fichier marque.csv non trouvé. Création d\'un fichier exemple...');
        createSampleMarqueFile();
    }
}

// Créer un fichier gencod.csv d'exemple
function createSampleGencodFile() {
    const dataDir = path.join(__dirname, 'data');
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }

    const sampleData = `1234567890123,Samsung,A1
2345678901234,Apple,F9
3456789012345,Sony,B2
4567890123456,LG,F9
5678901234567,Panasonic,C3
6789012345678,Philips,A1
7890123456789,Bosch,F9`;

    fs.writeFileSync(path.join(dataDir, 'gencod.csv'), sampleData);
    console.log('Fichier gencod.csv d\'exemple créé');
    
    // Recharger les données
    setTimeout(() => loadCSVData(), 100);
}

// Créer un fichier marque.csv d'exemple
function createSampleMarqueFile() {
    const dataDir = path.join(__dirname, 'data');
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }

    const sampleData = `Samsung,Retour magasin autorisé
Apple,Contactez le support Apple
Sony,Garantie constructeur 2 ans
LG,SAV partenaire
Panasonic,Réparation en atelier
Philips,Échange standard
Bosch,Garantie étendue disponible
Xiaomi,Retour sous 30 jours
Huawei,Service client dédié
Nintendo,Garantie constructeur`;

    fs.writeFileSync(path.join(dataDir, 'marque.csv'), sampleData);
    console.log('Fichier marque.csv d\'exemple créé');
    
    // Recharger les données
    setTimeout(() => loadCSVData(), 100);
}

// Route pour rechercher un GenCode
app.post('/api/search-gencode', (req, res) => {
    const { gencode } = req.body;

    if (!gencode) {
        return res.status(400).json({ 
            success: false, 
            message: 'Code GenCode requis' 
        });
    }

    // Validation du format
    if (!/^\d{13}$/.test(gencode)) {
        return res.status(400).json({ 
            success: false, 
            message: 'Le code GenCode doit contenir exactement 13 chiffres' 
        });
    }

    // Recherche dans les données
    const found = gencodData.find(item => item.code === gencode);

    if (found) {
        res.json({
            success: true,
            found: true,
            result: found
        });
    } else {
        res.json({
            success: true,
            found: false,
            message: 'Code GenCode non trouvé'
        });
    }
});

// Route pour rechercher une marque
app.post('/api/search-brand', (req, res) => {
    const { brand } = req.body;

    if (!brand) {
        return res.status(400).json({ 
            success: false, 
            message: 'Nom de marque requis' 
        });
    }

    // Recherche insensible à la casse
    const found = marqueData.find(item => 
        item.marque.toLowerCase() === brand.toLowerCase()
    );

    if (found) {
        res.json({
            success: true,
            found: true,
            result: found
        });
    } else {
        res.json({
            success: true,
            found: false,
            message: 'Marque non trouvée'
        });
    }
});

// Route pour obtenir des statistiques
app.get('/api/stats', (req, res) => {
    const lowValueProducts = gencodData.filter(item => item.situation === 'F9');
    
    res.json({
        totalGenCodes: gencodData.length,
        totalBrands: marqueData.length,
        lowValueProducts: lowValueProducts.length,
        lowValuePercentage: gencodData.length > 0 ? 
            ((lowValueProducts.length / gencodData.length) * 100).toFixed(2) : 0
    });
});

// Route pour la page d'accueil
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Gestion des erreurs
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        success: false, 
        message: 'Erreur interne du serveur' 
    });
});

// Route 404
app.use('*', (req, res) => {
    res.status(404).json({ 
        success: false, 
        message: 'Route non trouvée' 
    });
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
    console.log('Chargement des données CSV...');
    loadCSVData();
});

module.exports = app;