# Interface Web de Gestion des Codes GenCode

Une application web pour la recherche et le traitement des codes GenCode (13 chiffres) avec gestion automatique du SAV pour les produits faibles valeurs.

## 🎯 Fonctionnalités

- **Validation des codes GenCode** : Vérification automatique des codes à 13 chiffres
- **Recherche dans la base de données** : Consultation du fichier `gencod.csv` pour identifier les produits
- **Détection des produits faibles valeurs** : Identification automatique des codes situation F9
- **Recherche de marque** : Consultation du fichier `marque.csv` pour les codes non trouvés
- **Traitement SAV automatique** : Affichage des procédures SAV selon la marque
- **Interface utilisateur intuitive** : Design moderne et responsive

## 🏗️ Architecture

### Frontend
- **HTML5** : Structure sémantique
- **CSS3** : Design moderne avec animations et responsive design
- **JavaScript ES6+** : Logique côté client avec validation en temps réel

### Backend
- **Node.js** : Serveur web
- **Express.js** : Framework web minimaliste
- **CSV-Parser** : Traitement des fichiers CSV
- **CORS** : Gestion des requêtes cross-origin

### Données
- `data/gencod.csv` : Base de données des codes GenCode (code, marque, situation)
- `data/marque.csv` : Base de données des marques et traitements SAV

## 🚀 Installation et Démarrage

### Prérequis
- Node.js (version 14 ou supérieure)
- npm (inclus avec Node.js)

### Installation
```bash
# Cloner le projet
git clone [URL_DU_REPO]
cd SAV-faibles-valeurs-DB

# Installer les dépendances
npm install

# Démarrer le serveur
npm start
```

### Développement
```bash
# Démarrer en mode développement avec nodemon
npm run dev
```

## 📝 Utilisation

1. **Démarrer l'application** : Le serveur se lance sur `http://localhost:3001`
2. **Saisir un GenCode** : Entrer un code à 13 chiffres dans le champ de recherche
3. **Résultats automatiques** :
   - Si le code est trouvé : affichage de la marque et situation
   - Si F9 : indication "produit faible valeur"
   - Si non trouvé : demande de saisie de la marque
4. **Recherche de marque** : En cas de code non trouvé, recherche du traitement SAV

## 📁 Structure du Projet

```
SAV-faibles-valeurs-DB/
├── .github/
│   └── copilot-instructions.md    # Instructions pour Copilot
├── data/
│   ├── gencod.csv                 # Base de données GenCode
│   └── marque.csv                 # Base de données marques
├── public/
│   ├── index.html                 # Page principale
│   ├── css/
│   │   └── style.css              # Styles CSS
│   └── js/
│       └── app.js                 # Logique JavaScript
├── .vscode/
│   └── tasks.json                 # Tâches VS Code
├── package.json                   # Configuration npm
├── server.js                      # Serveur Node.js
└── README.md                      # Documentation
```

## 🔧 API Endpoints

### POST `/api/search-gencode`
Recherche un code GenCode dans la base de données.

**Corps de la requête :**
```json
{
  "gencode": "1234567890123"
}
```

**Réponse :**
```json
{
  "success": true,
  "found": true,
  "result": {
    "code": "1234567890123",
    "marque": "Samsung",
    "situation": "F9"
  }
}
```

### POST `/api/search-brand`
Recherche une marque dans la base de données.

**Corps de la requête :**
```json
{
  "brand": "Samsung"
}
```

**Réponse :**
```json
{
  "success": true,
  "found": true,
  "result": {
    "marque": "Samsung",
    "traitement": "Retour magasin autorisé"
  }
}
```

### GET `/api/stats`
Obtient des statistiques sur les données.

**Réponse :**
```json
{
  "totalGenCodes": 10,
  "totalBrands": 15,
  "lowValueProducts": 3,
  "lowValuePercentage": "30.00"
}
```

## 📊 Format des Fichiers CSV

### gencod.csv
```csv
1234567890123,Samsung,A1
2345678901234,Apple,F9
3456789012345,Sony,B2
```
- Colonne 1 : Code GenCode (13 chiffres)
- Colonne 2 : Marque du produit
- Colonne 3 : Code situation (F9 = faible valeur)

### marque.csv
```csv
Samsung,Retour magasin autorisé
Apple,Contactez le support Apple
Sony,Garantie constructeur 2 ans
```
- Colonne 1 : Nom de la marque
- Colonne 2 : Procédure de traitement SAV

## 🛠️ Scripts Disponibles

- `npm start` : Démarre le serveur en mode production
- `npm run dev` : Démarre le serveur en mode développement avec nodemon
- `npm test` : Lance les tests (à implémenter)

## 🔍 Codes de Situation

- **A1** : Produit standard
- **B2** : Produit avec garantie étendue
- **C3** : Produit nécessitant traitement spécial
- **F9** : **Produit faible valeur** (traitement SAV automatique)

## 🚨 Gestion d'Erreurs

L'application gère automatiquement :
- Validation des codes GenCode (format et longueur)
- Erreurs de connexion au serveur
- Fichiers CSV manquants ou malformés
- Codes et marques non trouvés

## 📄 Licence

ISC License

## 👥 Contribution

1. Fork du projet
2. Créer une branche pour votre fonctionnalité
3. Commit de vos changements
4. Push vers la branche
5. Créer une Pull Request

---

**Développé avec ❤️ pour simplifier la gestion du SAV des produits faibles valeurs**