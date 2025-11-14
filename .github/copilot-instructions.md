# Interface Web de Gestion des Codes GenCode

## Description du Projet
Interface web pour la recherche et le traitement des codes GenCode (13 chiffres) avec gestion automatique du SAV pour les produits faibles valeurs.

## Fonctionnalités
1. Saisie d'un GenCode (13 chiffres)
2. Recherche dans le fichier CSV gencod.csv (colonne 1: code, colonne 2: marque, colonne 3: situation)
3. Détection des produits faibles valeurs (code situation F9)
4. Recherche de marque dans marque.csv si GenCode non trouvé
5. Traitement SAV automatique selon la marque

## Architecture
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js (pour traitement des fichiers CSV)
- Fichiers de données: gencod.csv, marque.csv

## Instructions pour Copilot
- Utiliser JavaScript moderne (ES6+)
- Interface utilisateur simple et intuitive
- Gestion d'erreurs robuste
- Validation des codes GenCode (13 chiffres exactement)
- Parsing efficace des fichiers CSV