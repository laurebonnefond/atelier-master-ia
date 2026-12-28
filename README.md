# Atelier Master IA × ChatGPT — Carnet interactif de Laure

## V7 — extension Python

[Parcours interactif Python](https://laurebonnefond.github.io/atelier-master-ia/v7-python.html) : deux chapitres approfondis, simulateurs JavaScript, 20 questions et mini-exercices corrigés. Les fiches V6 et leur progression restent intactes. Les nouveaux simulateurs ne lancent pas Python ; utiliser le laboratoire existant pour exécuter le code. Le score du nouveau quiz est conservé pendant la session de page uniquement. Les statistiques V6 ci-dessous excluent cette extension.

**[Ouvrir l’atelier en ligne](https://laurebonnefond.github.io/atelier-master-ia/)**

Projet pédagogique personnel de Laure, réalisé avec l’aide de ChatGPT pour réviser les fondamentaux du Mastère IA, Data & Dev. Ce n’est pas un produit officiel d’OpenAI.

L’atelier associe la compréhension des concepts, la manipulation du code et la validation des acquis, avec des exemples fictifs issus de la prévention des risques professionnels.

## 1. Démarrer : version GitHub Pages

Pour utiliser cette version, il suffit d’ouvrir le lien ci-dessus dans un navigateur récent.

- Aucun terminal Windows, VS Code, Python local, venv, pip, npm ou serveur Django à installer.
- Une connexion Internet est nécessaire pour accéder au site et charger le moteur Python (Pyodide 0.26.4 et ses paquets depuis jsDelivr).
- Les activités SQL, API simulées, jeux et fiches s’exécutent dans le navigateur.
- La progression est sauvegardée localement dans le navigateur, sans compte utilisateur ni base distante.

> **Important :** ce dépôt contient la version web V6. Le lanceur Windows et le serveur Python local sont des outils facultatifs hérités de l’archive ZIP, pas des composants du site GitHub Pages.

### Ce que contient l’atelier

| Espace | Fonction |
| --- | --- |
| Vue d’ensemble | Carte heuristique des six familles de cours et repères d’architecture |
| Fiches | 107 fiches : idée clé, exemples, schémas, définitions, restitution |
| Exercices | 219 exercices et QCM : SQL, Python, ORM, API et commandes simulées |
| Révision ciblée | Filtrage par matière et par notions à revoir |
| Python | Exécution réelle de Python ; NumPy, pandas et sqlite3 à la demande ; SQLAlchemy dans les exercices ORM |
| SQL | Exécution réelle de requêtes SQLite sur des jeux de données fictifs |
| API REST | Simulation locale des routes, méthodes, statuts, en-têtes et permissions |
| Briques | 432 activités : 38 missions guidées et 394 révisions liées aux fiches |
| Escape games | 6 scénarios, 24 décisions, rôles, indices et codes à quatre chiffres |

## 2. Architecture : où s’exécute chaque composant ?

**L’architecture réelle est celle d’une application web statique monopage (SPA légère), en HTML, CSS et JavaScript natif, organisée en fichiers par responsabilité.** Elle ne repose pas sur un framework, un serveur applicatif ni des microservices.

GitHub Pages héberge les fichiers ; le navigateur interprète ces fichiers et exécute la logique. Python tourne dans un Web Worker (thread de travail séparé), grâce à WebAssembly. Le service distant jsDelivr fournit les fichiers du moteur Python : il n’est pas le serveur qui exécute tes exercices.

```mermaid
flowchart TB
    U["Laure — navigateur"]
    GH["GitHub — dépôt main"]
    GP["GitHub Pages — hébergement HTTPS"]
    CDN["jsDelivr — Pyodide 0.26.4 et paquets"]
    GH -->|"publication des fichiers"| GP
    U -->|"GET index.html, CSS, JS"| GP
    GP -->|"fichiers statiques"| UI
    subgraph B["Dans le navigateur"]
      UI["DOM : interface HTML / CSS"]
      A["app.js — navigation et logique"]
      D["Données pédagogiques JavaScript"]
      G["Moteurs de jeux"]
      S["sql-asm.js — SQLite en mémoire"]
      API["Simulateur API — objets JavaScript"]
      W["py-worker.js — thread séparé"]
      L["localStorage — progression"]
      UI <-->|"événements et rendu"| A
      D --> A
      A <--> G
      A <--> S
      A <--> API
      A <-->|"postMessage / résultat"| W
      A <--> L
      G <--> L
    end
    U -->|"clics, saisies"| UI
    W -->|"charge le moteur et les paquets"| CDN
    CDN -->|"ressources Python / WebAssembly"| W
```

### Réel ou simulé ?

| Élément | Implémentation de l’atelier |
| --- | --- |
| Interface | Réelle : HTML, DOM et CSS |
| Python | Réel : CPython via Pyodide/WebAssembly dans le Worker |
| SQL | Réel : SQLite compilé en JavaScript (sql.js, version asm.js) |
| ORM | Réel : SQLAlchemy et SQLite en mémoire, dans Pyodide |
| Serveur REST, tokens, permissions | Simulés : fonctions et objets JavaScript |
| Terminal Git / Docker / venv | Simulé : comparaison de la saisie avec des expressions régulières ; aucune commande système lancée |
| Flux des briques / escape games | Simulés : règles déterministes, solutions écrites dans les données |
| Base de progression | Réelle mais locale : localStorage, pas une base serveur |
| Déploiement | Réel : GitHub Pages depuis la branche main |

Le schéma pédagogique « Interface → API → Métier → Données » visible dans l’accueil explique une architecture logicielle classique. Il ne faut pas le confondre avec l’architecture technique réelle de ce site : ici API et métier sont des fonctions locales, pas des services séparés.

## 3. Arborescence exacte du dépôt

```text
atelier-master-ia/
├── index.html              # Point d’entrée dans le navigateur
├── style.css               # Design de l’interface et des fiches
├── jeu.css                 # Design des briques et escape games
├── configuration.js        # Active la version publique
├── cours.js                # Cours, vocabulaire, synthèses, exercices
├── explications.js         # Explications simples, exemples, étapes
├── enrichissements.js      # Compléments, références de PDF, visuels
├── app.js                  # Navigation, rendu, état, exercices, API
├── sql-asm.js              # Bibliothèque sql.js : SQLite
├── py-worker.js            # Charge/exécute Python en arrière-plan
├── py/
│   └── pyodide.js          # Chargeur conservé ; non utilisé par le Worker web
├── missions.js             # 38 missions guidées (données)
├── revisions-jeu.js        # Génère les 394 activités liées aux fiches
├── jeu.js                  # Moteur des briques
├── escape.js               # Scénarios et moteur des escape games
├── tests/
│   ├── test_fiches.cjs     # Tests de rendu et de contenu des fiches
│   ├── test_jeu.cjs        # Tests du moteur des briques
│   └── test_escape.cjs     # Tests des escape games
├── lancer.py               # Serveur HTTP local facultatif (développement)
├── LANCER_ATELIER.bat       # Raccourci Windows facultatif
├── VERIFICATION_COURS.md   # Correspondance entre fiches et supports
├── README.md               # Documentation du projet
├── .gitignore              # Fichiers à ignorer dans Git
└── .nojekyll               # Publication statique sans traitement Jekyll
```

Il n’y a pas de dossier `src/`, `templates/`, `models/`, `services/`, `venv/` ou `node_modules/` dans cette version. La séparation est logique, par fichier. Les dossiers `tests/` et `py/` existent bien. Les PDF et images d’origine ne sont pas publiés.

### Responsabilités et interfaces entre fichiers

| Fichier | Ce qu’il reçoit | Ce qu’il fournit |
| --- | --- | --- |
| `index.html` | Fichiers CSS et scripts JS | Structure DOM, boutons de navigation, conteneur `#main` |
| `style.css` / `jeu.css` | Classes et éléments HTML | Styles, disposition et animations ; aucun moteur métier |
| `configuration.js` | — | `window.ATELIER_PUBLIC = true` ; masque les liens et images PDF d’origine |
| `cours.js` | Contenus écrits dans le fichier | `window.COURS`, `window.DET`, `window.FICHES` |
| `explications.js` | Identifiants de fiches | `window.EXPLICATIONS` (explications, pièges, étapes, comparaisons) |
| `enrichissements.js` | Identifiants de fiches | `window.ENRICHISSEMENTS`, `SOURCES_COURS`, `DOCUMENTS_COURS`, `VISUELS_COURS` et `IMAGES_COURS` |
| `app.js` | DOM, données de cours, moteurs | Écrans, événements, exercices, corrections, changements de vue, progression |
| `sql-asm.js` | Requêtes transmises par `app.js` | `initSqlJs()`, `SQL.Database`, résultats SQLite |
| `py-worker.js` | Messages contenant identifiant, code, paquets et préambule | Messages d’état, sortie Python, succès ou erreur |
| `missions.js` | Scénarios écrits dans le fichier | `window.BRICK_WORLDS` |
| `revisions-jeu.js` | Cours, définitions, explications et enrichissements | `window.REVIEW_WORLDS` |
| `jeu.js` | Deux catalogues de missions, DOM, progression | `window.BRICK_GAME` : montage, validation, arrêt, étoiles |
| `escape.js` | Scénarios internes, clics et code de coffre | `window.ESCAPE_GAME` : montage et scénarios ; scores |
| `tests/*.cjs` | Code du projet, DOM et stockage simulés | Assertions automatiques exécutables via Node.js |

Ces fichiers sont des scripts JavaScript classiques partageant des objets via `window`. Ils ne constituent pas des modules ES (`import` / `export`). `jeu.js` et `escape.js` encapsulent leur état dans des fonctions immédiatement exécutées et exposent seulement une interface publique.

## 4. Chronologie du chargement

```mermaid
flowchart TD
    H["index.html"] --> C["1. configuration.js"]
    H --> CSS["style.css + jeu.css"]
    C --> CO["2. cours.js"]
    CO --> EX["3. explications.js"]
    EX --> EN["4. enrichissements.js"]
    EN --> SQL["5. sql-asm.js"]
    SQL --> M["6. missions.js"]
    M --> R["7. revisions-jeu.js"]
    R --> J["8. jeu.js"]
    J --> E["9. escape.js"]
    E --> A["10. app.js"]
    A --> INIT["drawTabs / drawList / setView accueil / progress"]
    INIT --> V["Page interactive prête"]
    A -. "créé lorsque Python est demandé" .-> W["py-worker.js"]
```

L’ordre ci-dessus est l’ordre des balises `script` dans `index.html`, pas une chaîne où chaque fichier appelle forcément le suivant. Les véritables dépendances sont notamment :

```mermaid
flowchart LR
    CO["cours.js"] --> A["app.js"]
    EX["explications.js"] --> A
    EN["enrichissements.js"] --> A
    C["configuration.js"] --> A
    CO --> R["revisions-jeu.js"]
    EX --> R
    EN --> R
    M["missions.js"] --> J["jeu.js"]
    R --> J
    J <-->|"mount + openFiche"| A
    E["escape.js"] <-->|"mount + openFiche"| A
    S["sql-asm.js"] <-->|"initSqlJs / db.exec"| A
    W["py-worker.js"] <-->|"messages asynchrones"| A
```

Par exemple, déplacer `revisions-jeu.js` avant les fichiers de cours empêcherait le générateur de trouver toutes ses données ; déplacer `app.js` avant `jeu.js` pourrait le priver du moteur de jeu lors de ses appels. Pour ajouter un nouveau script classique, placer ses dépendances avant lui.

## 5. Comment une fiche devient interactive

### Données et identifiants

`cours.js` contient des familles (cours), des parties, puis des chapitres. Chaque chapitre possède un identifiant stable (`ch.id`, par exemple `py-intro`), un titre, du contenu, du code et une liste d’exercices `ex`. `app.js` aplatit la collection en `ALL` pour rechercher une fiche par identifiant.

Le même identifiant relie les explications, enrichissements, références PDF, missions et progression. Un changement d’identifiant non coordonné pourrait casser ces liens ou faire perdre une progression enregistrée.

```mermaid
sequenceDiagram
    actor U as Étudiante
    participant H as index.html / DOM
    participant A as app.js
    participant D as Cours et compléments
    participant L as localStorage
    U->>H: Clic sur une fiche
    H->>A: go(id)
    A->>D: find(id) et données de la fiche
    D-->>A: Titre, cours, exercices, explications
    A->>H: renderChapter() / renderEx()
    U->>H: Répond au QCM
    H->>A: Comparaison avec ex.a
    alt Bonne réponse
        A->>L: markOk() puis save()
        A->>H: Correction + progress()
    else Mauvaise réponse
        A->>L: Chapitre à revoir si non acquis
        A->>H: Explication corrective
    end
```

`setView(v)` choisit le rendu de la vue ; `go(id)` sélectionne la fiche et appelle son rendu. Les boutons de navigation portent des attributs `data-v` et les boutons de fiches des identifiants. Les fonctions de rendu créent le HTML, puis les gestionnaires d’événements réagissent aux clics ou à la saisie.

La restitution est **autoévaluée** après révélation de la correction. Réussir tous les exercices ne marque pas automatiquement une fiche « Acquis » : l’étudiante peut choisir ce statut.

## 6. Les trois parcours d’exécution

### A. Python et SQLAlchemy — appels asynchrones

`runPy()`, dans `app.js`, communique avec `py-worker.js` par `postMessage()`. Le Worker charge Pyodide depuis le CDN épinglé à la version 0.26.4. Il installe en mémoire les paquets demandés, exécute le préambule puis le code dans un nouveau dictionnaire global Python, et capture les sorties standard. Le thread principal reste disponible pour l’interface.

```mermaid
sequenceDiagram
    actor U as Étudiante
    participant A as app.js
    participant W as py-worker.js
    participant C as CDN officiel
    participant P as Pyodide / Python
    U->>A: Exécuter un code
    A->>W: postMessage(id, kind, need, pre, code)
    opt Premier lancement ou paquet absent
        W->>C: Télécharger les ressources nécessaires
        C-->>W: Moteur et paquets
        W->>P: loadPyodide / loadPackage
    end
    W->>P: runPython(pre), puis runPython(code)
    P-->>W: Sortie capturée ou erreur
    W-->>A: postMessage(id, done, ok, out)
    A->>U: Affichage de la sortie et du résultat
```

- `pyNeed(ex)` déduit les paquets nécessaires : numpy, pandas, sqlite3, sqlalchemy.
- `pyPre(ex)` prépare les imports et, dans les exercices ORM, le moteur SQLite en mémoire, la classe Base et éventuellement les modèles et les données de départ.
- `pwCb[id]` associe la réponse asynchrone à la bonne demande. Une exécution à la fois est autorisée.
- Des délais de sécurité arrêtent le Worker si le chargement excède 90 secondes ou si une exécution tourne plus de 15 secondes.
- Pour un exercice guidé, la sortie est comparée à `ex.expect`, après normalisation des espaces ; ce n’est pas un audit complet de la qualité du code.

Exemple à tester dans le laboratoire Python :

```python
def doubler(x):
    return x * 2

print(doubler(7))
```

Résultat attendu : `14`. Aucune installation locale ni requête vers une API Python n’est nécessaire.

### B. SQL — une vraie base dans le navigateur

`sql-asm.js` apporte SQLite. `app.js` définit `SEED` (création des tables et données fictives) et les fonctions `freshDb()`, `runSql()` et `tableHtml()`. Le laboratoire libre conserve la base en mémoire tant que sa vue reste ouverte ; « Réinitialiser les données » recrée la base. Pour chaque exercice guidé, deux bases neuves sont créées pour comparer la requête proposée à la solution attendue.

```mermaid
flowchart LR
    U["Requête SQL"] --> A["app.js : runSql"]
    SEED["SEED : CREATE TABLE / INSERT"] --> D["freshDb : SQL.Database"]
    A -->|"db.exec"| D
    D --> R["Colonnes et lignes"]
    R --> T["tableHtml : tableau HTML"]
```

Relations du registre fictif :

```mermaid
erDiagram
    ENTREPRISE o|--o{ MESURE_BRUIT : "mesures"
    ENTREPRISE ||--o{ INVENTAIRE : "stocks"
    PRODUIT ||--o{ INVENTAIRE : "produits"
    ENTREPRISE {
        int id PK
        string nom
        string naf
        string ville
        int effectif
    }
    MESURE_BRUIT {
        int id PK
        int entreprise_id FK
        string poste
        float lex8h
        string date_mesure
    }
    PRODUIT {
        int id PK
        string nom
        int cmr
    }
    INVENTAIRE {
        int entreprise_id PK, FK
        int produit_id PK, FK
        float quantite_l
    }
```

`inventaire` est une table de jonction avec une clé primaire composée : elle représente le lien plusieurs-à-plusieurs entre entreprise et produit. Les clés étrangères déclarées ne signifient pas que chaque validation de contrainte est activée dans SQLite.

### C. API REST — un serveur simulé, sans réseau

Le bouton « Envoyer » collecte localement méthode, chemin, token fictif, corps JSON et en-têtes. `apiConsole()` appelle `apiCall(st, req)`, qui analyse la route, vérifie les permissions simulées, valide les données, puis renvoie un objet de réponse. `apiState()` initialise ses données en mémoire.

```mermaid
flowchart TD
    U["Formulaire : méthode, URL, token, JSON"] --> C["apiConsole : construit req"]
    C --> A["apiCall(st, req)"]
    A --> D{"Route, méthode, règles valides ?"}
    D -->|"Non"| E["Erreur simulée 400 / 401 / 403 / 404…"]
    D -->|"Oui"| S["Lit ou modifie les objets de apiState"]
    S --> R["Réponse simulée : status / headers / body"]
    E --> R
    R --> F["Affichage HTTP et JSON"]
```

Exemples dans l'onglet API :

| Requête simulée | Résultat |
| --- | --- |
| GET /api/entreprises | 200 : liste des entreprises |
| POST /api/entreprises sans token | 401 : non authentifié |
| POST /api/entreprises avec token valide et JSON conforme | 201 : création |
| DELETE /api/entreprises/1 avec token consultant | 403 : accès interdit |

Aucun appel HTTP vers ces routes n’est réellement envoyé. Ces chemins ne sont pas des endpoints publics ; l’état API ne partage pas les données du laboratoire SQL. Il est donc normal qu’une création dans le simulateur API n’apparaisse pas dans SQLite.

## 7. Jeux pédagogiques : construction, contrôle du flux et escapes

### Code en briques

`missions.js` contient 38 missions guidées réparties dans 11 mondes. Une mission décrit notamment ses emplacements (`slots`), les briques proposées (`tiles`), le résultat initial et attendu, la fiche source (`source`), les indices et les explications.

`revisions-jeu.js` génère 394 activités complémentaires à partir des cours : 107 scènes et 287 activités d’association. Il crée des scénarios de révision qui utilisent les mêmes identifiants de fiches.

```mermaid
flowchart TD
    M["missions.js : 38 missions"] --> G["jeu.js : BRICK_GAME"]
    D["Cours / définitions / explications"] --> R["revisions-jeu.js : 394 activités"]
    R --> G
    A["app.js : setView jeu"] -->|"mount(main, openFiche)"| G
    G --> B["Réserve et plateau"]
    B --> V["advance : compare la brique et le slot attendu"]
    V --> Q{"Correspondance ?"}
    Q -->|"Non"| RED["Rouge : arrêt au premier blocage"]
    Q -->|"Oui"| GREEN["Vert : étape validée / valeur simulée"]
    GREEN --> N{"Dernière étape ?"}
    N -->|"Non"| V
    N -->|"Oui"| S["complete : succès / étoiles"]
    S --> L["localStorage"]
    G -->|"openFiche(id)"| A
```

Les emplacements suivants restent gris lorsque le flux bloque. Le journal explique la raison précise et conserve la dernière valeur valide. Les briques sont des données de scénario : elles ne sont pas exécutées comme du vrai code. Les activités d’association vérifient des correspondances, pas nécessairement une chronologie universelle.

Le moteur `validate()` contrôle un plateau complet ; `advance()` contrôle et anime chaque étape. Les missions guidées se débloquent à la réussite de la précédente ; les révisions par fiche sont libres. Les étoiles récompensent le nombre d’essais (3 au premier, 2 jusqu’au troisième, puis 1). Afficher la solution ne rapporte pas d’étoile. Depuis une fiche, « Jouer cette fiche » ouvre directement les révisions correspondantes.

### Mini escape games

`escape.js` contient à la fois les six scénarios et le moteur `ESCAPE_GAME`. `app.js` appelle `mount(main, {openFiche: go})`. À chaque poste, `choose()` compare la réponse à la solution du scénario ; une bonne réponse débloque la suivante et fournit un chiffre. `open()` compare le code saisi aux chiffres obtenus ; une réussite est sauvegardée. Les personnages sont des illustrations originales en CSS.

```mermaid
flowchart LR
    A["app.js"] --> E["escape.js : mount"]
    E --> Q["Poste : décision"]
    Q --> V{"Bonne réponse ?"}
    V -->|"Non"| I["Retour et indice"]
    I --> Q
    V -->|"Oui"| N["Collecte du chiffre"]
    N --> T{"4 postes résolus ?"}
    T -->|"Non"| Q
    T -->|"Oui"| C["Saisie du code"]
    C --> U{"Code correct ?"}
    U -->|"Oui"| S["Coffre ouvert / score local"]
    U -->|"Non"| C
```

## 8. État de l’application et persistance

Le DOM affiche l’état de l’application ; il n’est pas à lui seul une base de données. Le code JavaScript conserve l’état courant en mémoire et utilise `localStorage` pour le retrouver lors d’une prochaine visite.

| Clé dans localStorage | Contenu |
| --- | --- |
| `atelier-laure-v2` | Statuts des fiches, exercices réussis, dernière fiche, schémas et restitutions |
| `atelier-laure-recall:<id>` | Texte de restitution de la fiche |
| `atelier-laure-draft:<id>#<index>` | Brouillon d’un exercice Python/ORM |
| `atelier-laure-bricks-v1` | Plateaux, missions réussies, étoiles, tentatives, dernière mission |
| `atelier-laure-escape-v1` | Scores des scénarios d’escape game |

```mermaid
flowchart LR
    U["Action utilisateur"] --> H["Gestionnaire d’événement"]
    H --> S["Mise à jour de l’état JavaScript"]
    S --> L["save : localStorage"]
    S --> R["Rendu du DOM"]
    L -->|"au rechargement"| S
```

Les scores et brouillons restent associés à l’origine du site et au navigateur/profil. Les progrès réalisés sur `http://127.0.0.1:8765/` ne migrent donc pas automatiquement vers GitHub Pages. Il n’y a pas de synchronisation entre appareils, de compte ou de stockage serveur. Comme GitHub Pages peut héberger plusieurs projets sur la même origine, garder les clés existantes spécifiques à l’atelier.

## 9. Paradigmes et qualités d’architecture

| Notion | Exemple concret dans ce dépôt |
| --- | --- |
| Programmation événementielle | Un clic sur un bouton déclenche un gestionnaire, puis une fonction de rendu |
| Programmation impérative | `advance()` vérifie les étapes du flux dans l’ordre |
| Approche fonctionnelle | `validate(m, board)` calcule un résultat à partir de ses arguments sans modifier le plateau ; `norm()` normalise les résultats SQL |
| Programmation objet | Modèles SQLAlchemy `Entreprise` et `Mesure`, dans les exercices ORM |
| Programmation déclarative | SQL décrit le résultat à obtenir, HTML décrit la structure |
| Programmation asynchrone | `async/await`, `Promise` et `postMessage()` coordonnent le Worker Python |
| Séparation des responsabilités | Contenus regroupés dans les fichiers de données ; jeux et présentations séparés |

L’architecture statique est adaptée à un atelier pédagogique individuel : déploiement simple, coûts d’hébergement limités, pas de compte ni de serveur applicatif à maintenir. Sa principale limite technique est que `app.js` concentre une grande partie du rendu, de l’état et de la logique. Une évolution possible serait de séparer ces responsabilités en modules ES (navigation, stockage, rendu, moteurs SQL/API/Python) et de réduire les dépendances globales. Cette refactorisation n’est pas réalisée dans la V6.

## 10. Développement et publication

### Fonctionnement de GitHub Pages

```mermaid
flowchart LR
    E["Modifier les fichiers"] --> C["Commit sur main"]
    C --> B["GitHub Pages : build"]
    B --> D["Déploiement HTTPS"]
    D --> S["Site public"]
    S --> T["Tester dans le navigateur"]
```

Ce dépôt est déjà configuré dans **Settings → Pages → Deploy from a branch → main → / (root)**. `index.html` et `.nojekyll` sont à la racine. Les chemins relatifs permettent de servir l’atelier sous `/atelier-master-ia/`. Il n’y a pas d’application Python déployée sur GitHub.

Pour modifier un texte ou une notion, éditer le fichier correspondant dans GitHub ou dans une copie locale du dépôt, effectuer un commit et vérifier l’exécution du déploiement dans l’onglet Actions. Ne pas supprimer `.nojekyll`.

### Lancer une copie de développement (facultatif)

Utiliser un serveur HTTP local uniquement si l’on veut tester une modification avant de la publier. Il faut alors disposer de Python 3, puis lancer depuis la racine du dépôt :

```bash
python lancer.py
```

Sous Windows, le fichier `LANCER_ATELIER.bat` permet aussi d’appeler ce script. `lancer.py` sert les fichiers statiques sur `http://127.0.0.1:8765/` (et ouvre le navigateur). Il ne contient pas la logique métier de l’atelier. Arrêter avec Ctrl+C.

Même dans la copie locale **de ce dépôt web**, le Worker télécharge ses dépendances via le CDN. Le dossier `py/` ne contient que le chargeur hérité : les bibliothèques volumineuses ne sont pas dans le dépôt. La version d’origine du ZIP utilisait des paquets embarqués et peut être conservée séparément pour travailler hors ligne. Ne pas mélanger les deux versions de configuration.

Éviter l’ouverture directe en `file://`, qui peut empêcher le chargement du Worker. Si le message ancien « serveur local » apparaît dans le laboratoire Python sur GitHub Pages, ne pas installer de serveur : vérifier d’abord Internet, le chargement du CDN et les restrictions du navigateur.

## 11. Tests et vérifications

Pour exécuter les tests automatisés du dépôt, Node.js suffit (aucun npm install nécessaire). Depuis la racine :

```bash
node tests/test_fiches.cjs
node tests/test_jeu.cjs
node tests/test_escape.cjs
```

| Test | Périmètre |
| --- | --- |
| `test_fiches.cjs` | Rendu des 107 fiches, références, aperçu, accordéons |
| `test_jeu.cjs` | Missions et révisions, validation des positions, flux, mise à jour des étoiles et progression |
| `test_escape.cjs` | 6 scénarios, 24 décisions, indices, codes invalides/valides et persistance |

Ces tests utilisent un DOM et un stockage simulés avec Node.js. Ils ne remplacent pas un test de bout en bout dans un navigateur. À la publication de la V6, les trois tests ont réussi ; l’accueil web, une exécution Python renvoyant 14, une requête SQL renvoyant cinq lignes et l’ouverture des deux jeux ont été vérifiés. Tous les paquets Python distants et toutes les interactions n’ont pas été retestés individuellement après la migration vers le CDN.

## 12. Sources, confidentialité et limites

- La couverture pédagogique est détaillée dans [VERIFICATION_COURS.md](VERIFICATION_COURS.md). Les repères des quatre supports PDF (417 pages) sont conservés ; les fichiers originaux et leurs illustrations ne sont pas diffusés.
- 107 chapitres et 187 exercices initiaux proviennent du support pédagogique antérieur ; les ajouts portent le total à 219 exercices/QCM. Les révisions générées réutilisent les notions et schémas existants. Un exercice réussi ne constitue pas une certification de compétence.
- Le dépôt et le site sont publics. Ne pas y ajouter de secrets, de données de santé réelles, de données personnelles d’autrui ou de supports dont la diffusion n’est pas autorisée.
- Les exemples de prévention sont fictifs et ne constituent pas des recommandations médicales, cliniques ou réglementaires.
- Le code Python est exécuté sur l’appareil dans le navigateur ; le CDN sert les ressources nécessaires. L’atelier n’emploie pas d’API ChatGPT pour corriger les exercices.
- Le mode statique n’est pas un environnement de production sécurisé. Les solutions sont accessibles dans le code source et les simulations ne remplacent pas une véritable API, un SGBD distant ou des tests d’intégration.

**Version documentée : V6 web — Atelier Master IA × ChatGPT.**
