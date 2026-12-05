# FloraDesk -- Gestion d'inventaire d'une pépinière

FloraDesk est une application web Front-End développée en **JavaScript
Vanilla**, permettant de digitaliser la gestion quotidienne de
l'inventaire d'une pépinière spécialisée dans les plantes ornementales,
aromatiques et fruitières.

L'application permet de gérer les stocks, consulter les indicateurs
clés, rechercher des plantes et suivre les conditions météorologiques
afin de faciliter leur entretien.

## Objectifs du projet

-   Digitaliser la gestion de l'inventaire des plantes.
-   Simplifier le suivi des quantités et des prix.
-   Identifier rapidement les stocks critiques.
-   Consulter les conditions météorologiques selon la ville
    sélectionnée.
-   Faciliter la recherche et l'organisation des plantes.

## Fonctionnalités

### Tableau de bord

-   Nombre total de références en stock.
-   Quantité totale des plantes disponibles.
-   Valeur financière globale de l'inventaire.
-   Mise à jour dynamique des indicateurs.

### Gestion de l'inventaire (CRUD)

-   **Afficher :** consulter les plantes sous forme de cartes.
-   **Ajouter :** enregistrer une nouvelle plante.
-   **Modifier :** mettre à jour les informations d'une plante
    existante.
-   **Supprimer :** retirer une plante avec confirmation préalable.
-   **Stock critique :** identification visuelle des plantes dont la
    quantité est inférieure ou égale à 5 unités.

### Recherche, filtrage et tri

-   Recherche par nom commun ou scientifique.
-   Filtrage par catégorie.
-   Tri par nom (A-Z / Z-A).
-   Tri par prix et quantité en stock.
-   Gestion des résultats vides.

### Météo

-   Recherche ou sélection d'une ville.
-   Consultation des conditions météorologiques actuelles.
-   Affichage de la température, du vent et des précipitations.
-   Conseils d'entretien adaptés aux conditions climatiques.
-   Gestion des erreurs et des états de chargement.

### Validation des formulaires

-   Vérification des champs obligatoires.
-   Contrôle des valeurs saisies en JavaScript.
-   Affichage de messages d'erreur pour les saisies invalides.


## Technologies utilisées

  Technologie               Utilisation
  ------------------------- ------------------------------------------------
  HTML5                     Structure de l'application
  CSS3                      Mise en forme et responsive design
  JavaScript (Vanilla JS)   Logique métier et manipulation du DOM
  Fetch API                 Chargement des données et consommation des API
  Async / Await             Gestion des opérations asynchrones
  JSON                      Données initiales de l'inventaire
  Open-Meteo API            Récupération des données météorologiques
  Git & GitHub              Versioning et gestion du projet

## Structure du projet

``` text
FloraDesk/
│
├── index.html
├── assets/
│   └── icons/
│
├── js/
│   └── app.js
│   └── dashboard.js
│   └── filter-category.js
│   └── get-data.js
│   └── handle-modal.js
│   └── handle-plant.js
│   └── plant-cards.js
│   └── save-plant.js
│   └── search.js
│   └── sort.js
│   └── state.js
│   └── validation.js
│   └── weather-ui.js
│   └── weather.js
│
├── plants.json
│
│
└── README.md
```


## Installation et lancement

1.  Cloner le dépôt :

``` bash
git clone https://github.com/tachfinee/FloraDesk.git
```

2.  Accéder au dossier du projet :

``` bash
cd FloraDesk
```

3.  Ouvrir le projet avec Visual Studio Code.

4.  Lancer l'application avec l'extension **Live Server** afin de
    permettre le chargement du fichier JSON et le fonctionnement des
    requêtes Fetch.

## API utilisée

### Open-Meteo

Open-Meteo est une API météorologique publique permettant de récupérer
les conditions météorologiques actuelles sans nécessiter de clé API.

-   Documentation : https://open-meteo.com/
-   API : https://api.open-meteo.com/


## Contexte pédagogique

Ce projet individuel a été réalisé dans le cadre de la formation
**YouCode**, sur une période de cinq jours, du 30 novembre au 4 décembre
2026.

Il permet de mettre en pratique les compétences suivantes :

-   Manipulation du DOM.
-   Gestion des événements JavaScript.
-   Manipulation des tableaux et des objets.
-   Opérations CRUD.
-   Utilisation de `map()`, `filter()`, `find()` et `reduce()`.
-   Programmation asynchrone avec `async/await`.
-   Consommation d'API avec `fetch()`.
-   Gestion des erreurs avec `try/catch`.
-   Gestion de versions avec Git et GitHub.

------------------------------------------------------------------------

Développé dans le cadre de la formation YouCode -- 2026.
