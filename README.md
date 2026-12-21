# Atelier Master IA × ChatGPT — Carnet interactif de Laure

Projet pédagogique personnel de Laure, réalisé avec l’aide de ChatGPT. Il ne s’agit pas d’un produit officiel d’OpenAI.

## Version web GitHub Pages

Le moteur Python (Pyodide 0.26.4) et ses paquets sont chargés à la demande depuis le CDN officiel jsDelivr. Une connexion Internet est donc nécessaire pour le laboratoire Python. Le code Python est exécuté dans le navigateur, et SQL reste local. L’archive ZIP d’origine contient toujours les bibliothèques pour une utilisation locale hors ligne.

## Démarrer (Windows 11, archive ZIP d'origine)

1. Extraire entièrement le ZIP dans un dossier de ton choix.
2. Ouvrir le dossier Atelier_Master_IA_Laure.
3. Double-cliquer sur **LANCER_ATELIER.bat**.
4. Le navigateur ouvre http://127.0.0.1:8765/ . Garder la fenêtre du terminal ouverte.
5. Pour fermer : Ctrl+C dans le terminal, puis fermer l'onglet du navigateur.

Python 3 doit être installé sur ton ordinateur (aucun pip install requis pour lancer cet atelier). Si le fichier .bat ne fonctionne pas, ouvrir le dossier dans VS Code, ouvrir le terminal et taper :

```powershell
python lancer.py
```

Sous macOS/Linux : `python3 lancer.py`. Ne pas ouvrir index.html directement depuis le ZIP : les modules Python WebAssembly nécessitent un serveur HTTP local. Si le navigateur ne s'ouvre pas, copier l'adresse ci-dessus.

## Comment réviser

- **Vue d’ensemble** : carte des six familles et liens entre interface, API, métier et données.
- **Fiches** : 107 chapitres. Comprendre l'idée clé, comparer les concepts, remettre les blocs du schéma dans l'ordre et pratiquer.
- **Vérifier** : répondre en français à une question de restitution, consulter sa correction et s'autoévaluer ; faire le QCM de chaque fiche.
- **Python** : éditeur libre exécutant Python via Pyodide ; NumPy, pandas et sqlite3 peuvent être chargés. SQLAlchemy est disponible dans les exercices ORM.
- **SQL** : vraie base SQLite en mémoire, avec données fictives, requêtes exécutées dans le navigateur. Les exercices recréent la base à chaque tentative.
- **API** : serveur REST **simulé**, méthodes HTTP, JSON, tokens fictifs, erreurs 401/403/404/429, ETag et validations.
- **Terminal simulé** : certaines commandes Git/Docker/venv sont reconnues par des motifs ; elles ne sont pas exécutées sur la machine.
- **Révision ciblée** : filtre les exercices par matière ou par chapitres à revoir.
- **Suivi** : progression et brouillons Python/restitution conservés dans le stockage local du navigateur pour cette adresse. Mélanger navigateurs, profils ou ports peut changer le suivi ; effacer les données du site le réinitialise.

Les quiz exécutables vérifient la sortie ou les résultats sur des jeux de données pédagogiques, pas la qualité globale du code. Les schémas sont des représentations conceptuelles : certaines étapes peuvent avoir d'autres ordres selon le projet. Les informations et valeurs de santé au travail sont des exemples fictifs, pas des recommandations médicales, réglementaires ou cliniques.

## Nouveauté : version enrichie

Les 107 fiches contiennent deux nouveaux accordéons : explication en mots simples (définition, fonctionnement et piège à éviter), puis exemple concret avec schéma commenté. Tous les exercices, le moteur local et les identifiants de progression de la première version sont conservés. Le suivi reste accessible si tu utilises le même navigateur et la même adresse locale.

## Couverture et provenance

Les **107 chapitres et 187 exercices initiaux** sont issus du ZIP fourni, Atelier Master IA (1).zip. La refonte crée une nouvelle interface et des synthèses originales : 107 idées clés, analogies, comparatifs, schémas à réordonner, questions de restitution ; 32 nouveaux QCM pour les chapitres qui n'en avaient pas (219 exercices/QCM au total).

Les approfondissements et les exemples du ZIP restent accessibles en accordéon. Les moteurs SQL et Python et le simulateur API sont repris/adaptés du support fourni. Dans le ZIP d’origine, les dépendances Pyodide, NumPy, pandas, SQLAlchemy et sql.js sont embarquées. Dans le dépôt web, Pyodide et ses paquets sont chargés depuis le CDN officiel ; aucune installation manuelle n’est nécessaire. Le premier démarrage de Python peut prendre quelques secondes. Exécuter uniquement tes propres exemples de code, et jamais de données réelles ou de secrets.

## Contrôles effectués

- Inventaire de couverture : 107 identifiants de fiches, tous munis de QCM et de restitution.
- Syntaxe JavaScript vérifiée avec Node.
- Test des moteurs réels en Node : SQLite (5 entreprises), Python, pandas et SQLAlchemy.
- Simulation API : GET 200, POST non authentifié 401, POST authentifié 201.
- Vérification du ZIP. Le navigateur Chromium n'était pas disponible dans l'environnement de création ; le rendu visuel et les interactions complètes n'ont pas pu être vérifiés de bout en bout avec un vrai navigateur.

## Arborescence

```text
Atelier_Master_IA_Laure/
├── LANCER_ATELIER.bat   # lancement Windows
├── lancer.py            # serveur HTTP local
├── index.html           # structure de l'interface
├── style.css            # mise en page
├── app.js               # navigation, exercices, logique
├── cours.js             # données des fiches et exercices
├── py-worker.js         # exécution Python hors de l'interface
├── sql-asm.js           # moteur SQLite
├── py/                  # interpréteur et paquets embarqués
└── README.md            # ce guide
```

## Mise à jour pédagogique

Les références des quatre PDF (417 pages) sont conservées ; les fichiers originaux ne sont pas inclus dans cette version web. Dans chaque fiche issue des PDF, ouvre « Zoom sur les notions » pour les explications courtes, les exemples et leurs résultats, et « Retrouver la notion dans le PDF » pour retrouver la page correspondante dans tes supports locaux. 20 tableaux visuels originaux de l’atelier complètent le parcours ; les images extraites des PDF ne sont pas incluses. Les 107 fiches et leurs 219 exercices sont conservés. Voir VERIFICATION_COURS.md pour la correspondance des chapitres.

Pour conserver la progression existante, ferme l’ancien serveur et relance le nouvel atelier depuis le même navigateur et la même adresse http://127.0.0.1:8765/ . Garde l’ancien ZIP en sauvegarde.

## V4 — Code en briques

Depuis l’accueil ou l’onglet « Jeu », choisis un des 11 mondes. 38 missions indépendantes regroupées en niveaux abordent Python, réseau, SQL, ORM, API, projet, architecture, Git/ML, patterns, Docker/Kubernetes et tests.

- Clique une brique puis une case (ou glisse-la), déplace ou retire les pièces. Sur mobile, la sélection par toucher fonctionne sans glisser.
- Lance le flux animé ou avance pas à pas. Le journal explique l’étape traversée et le résultat simulé. Le premier emplacement manquant ou incorrect bloque la simulation ; les étapes suivantes ne sont pas validées.
- Les missions « arborescence » affichent les emplacements du projet sous forme de branches ; d’autres missions associent une brique à un rôle. Les missions « code » conservent l’indentation.
- Chaque réussite débloque la mission suivante du même monde. 3 étoiles au premier essai, 2 jusqu’au troisième, 1 au-delà ; le meilleur score et les tentatives sont stockés localement. La démonstration de la solution ne donne ni étoile ni déblocage.
- Les jeux sont des simulations pédagogiques déterministes, avec une chronologie définie pour chaque scénario ; ils n’exécutent pas les blocs et ne prétendent pas représenter toutes les architectures ou alternatives possibles. Pour exécuter du Python/SQL, utilise les laboratoires existants.
- Chaque mission renvoie vers une fiche de cours. Les progrès du jeu sont stockés séparément des fiches ; pas de compte ni de synchronisation multiappareil.

### Fichiers du jeu

- missions.js : données des mondes et missions (briques, résultats attendus, explications).
- jeu.js : moteur de jeu, rendu, interactions, progression.
- jeu.css : styles des briques, circuit, animation et adaptations mobiles.
- configuration.js : distingue la version complète locale et la version web sans PDF.

Cette archive exclut le dossier sources. Vérifie que tu es autorisée à diffuser tes synthèses de cours avant toute publication publique.

## Publier sur GitHub Pages

Cette archive est préparée pour un hébergement statique (HTML/CSS/JS + WebAssembly). Aucun serveur Django, API, ni compte Supabase n’est requis pour cette version. Les ressources utilisent des chemins relatifs pour fonctionner également dans un sous-chemin GitHub Pages.

1. Décompresser l’archive. Créer un dépôt dédié (par exemple atelier-master-ia).
2. Avant de le rendre public, relire les contenus et vérifier que tu as le droit de diffuser tes synthèses. Les documents originaux du cours et leurs images sont exclus, mais les synthèses en sont inspirées. Ne pas ajouter de PDF ni de données personnelles ; un site Pages est généralement public même si son dépôt source est privé.
3. Depuis GitHub Desktop, ou l’interface GitHub, transférer **le contenu** du dossier Atelier_Master_IA_GitHub (index.html doit être à la racine, pas dans un sous-dossier). Conserver le fichier caché .nojekyll et tous les fichiers de py/. Ne pas déposer le ZIP lui-même.
4. Dans GitHub : Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save.
5. Le site sera publié à l’adresse affichée par GitHub Pages après le déploiement. Chaque modification poussée sur main republiera le site.
6. Tester après publication : accueil, quatre cours, onglet Jeu, Python et SQL. Le premier chargement de Python peut prendre du temps (paquets locaux).

Les fichiers locaux de progression (localStorage) sont propres à l’origine du site et au navigateur. Les progrès locaux à 127.0.0.1 ne migrent donc pas automatiquement vers GitHub Pages.

### Tests du jeu (facultatifs)

Avec Node.js installé : `node tests/test_jeu.cjs`. Le test contrôle les 38 solutions attendues, chaque position erronée, les références aux fiches, la sélection, le glisser-déposer simulé, le retrait, le flux pas à pas, le compteur d’étoiles, le déblocage, le retour aux fiches et la sauvegarde. Ces tests automatisés utilisent un DOM simulé ; ils ne remplacent pas un test visuel et tactile dans un navigateur. La version V4 n’a pas encore été publiée sur GitHub.
## V5 — lecture et jeu visuel

- Sur chacune des 107 fiches : « Tout déplier », « Tout replier », aperçu des notions et liste complète, titres des accordéons détaillés. Le bouton « Jouer cette fiche » ouvre directement ses activités.
- Dans Jeu, trois représentations interchangeables : Personnages (figurines pédagogiques originales conçues en CSS, rôles colorés et paquet animé), Briques (assemblage classique) et Schéma (symboles abstraits). La représentation choisie ne modifie ni les solutions ni les scores.
- Les 38 missions guidées sont conservées. Le parcours « Réviser les 107 fiches » ajoute 107 scènes issues des exemples, plus 287 activités d'association (394 activités supplémentaires, 1 217 paires terme/définition distinctes par fiche, issues de DET et des compléments de cours). Le parcours de révision est libre : aucune fiche n'est verrouillée.
- Les activités supplémentaires sont générées à partir des contenus existants, pas des scénarios exécutables ni une nouvelle validation de chaque détail de cours. Dans les comparaisons et les classements, le passage par les postes représente l'ordre de vérification, pas un vrai flux réseau ni une chronologie universelle.
- Les progrès des fiches et des 38 missions antérieures gardent les mêmes identifiants. Le choix de représentation et les réussites des nouvelles activités sont sauvegardés dans le même navigateur.
- Contrôles automatisés : `node tests/test_jeu.cjs` et `node tests/test_fiches.cjs` (DOM simulé, vérification des 432 activités, correspondances des 107 fiches, trois modes, ouverture globale). Le test visuel en navigateur et la publication GitHub restent à faire.

## V6 — Plateau de briques et escape games séparés

- **Briques :** 432 activités conservées (38 missions guidées et 394 révisions). Réserve, plateau numéroté sur toute la largeur et vue agrandie pour se concentrer sur le montage.
- **Tester le flux :** chaque étape s'affiche en vert si elle est validée, en rouge au premier blocage, ou en gris si elle n'a pas été traversée. Le résultat indique le motif précis et les dernières données valides.
- **Escape games :** six scénarios indépendants (Python, SQL, ORM, API REST, réseau, livraison logicielle), 24 décisions, rôles représentés par des figurines originales, indices, explications et code final à quatre chiffres.
- Les circuits et scénarios sont des simulations pédagogiques, pas l'exécution réelle d'un serveur ou d'une chaîne de déploiement. La progression est sauvegardée dans le navigateur.
- Les tests Node.js dans `tests/` vérifient la logique avec un DOM simulé ; ils ne remplacent pas un contrôle visuel dans un navigateur.
