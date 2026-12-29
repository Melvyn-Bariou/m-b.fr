---
title: POC module de requêtage
description: Un module pour construire des requêtes de données complexes sans écrire de SQL, intégré dans une application de gestion de dossiers.
status: live
technologies: ["PHP", "Symfony", "Doctrine", "Twig", "JavaScript", "MySQL"]
githubUrl: "https://github.com/Melvyn-Bariou/poc-module-requetage"
image: "../../../assets/poc-module-requetage-screenshot-1.png"
order: 5
---

## À propos du projet

Ce POC montre comment des utilisateurs non techniques peuvent construire des **requêtes de données complexes** (filtres, jointures, opérations) **sans écrire de SQL**. Il est intégré dans une application de gestion de dossiers mise en scène dans le contexte de la Coupe du monde 2026 : accréditations, bénévoles, transports, hébergements…

### Le module de requêtage

- Choix d'une **table de départ** (par exemple : Dossier)
- Sélection des **attributs** à afficher, y compris ceux des tables liées
- **Navigation dans les relations** pour accéder aux attributs des tables liées
- **Filtres** adaptés au type (texte, liste, date, nombre), **tris** et **agrégations** (count, sum…)
- Résultats affichés dans un tableau dynamique, avec **export CSV**

### Fonctionnement technique

- L'interface communique avec le backend par des **appels AJAX**
- Le backend construit la requête Doctrine/SQL à partir d'un **descripteur JSON** (tables, attributs, filtres, tris, agrégations)
- Le descripteur est validé par une **liste blanche** des tables et colonnes autorisées
- Le SQL est généré et exécuté **uniquement côté serveur**

### Stack technologique

- **Backend** : PHP 8.2+, Symfony 7.4, Doctrine ORM
- **Frontend** : Twig, JavaScript (AJAX)
- **Base de données** : MySQL
