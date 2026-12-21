window.EXPLICATIONS = {
  "py-intro": {
    "plain": "Python est le programme qui sait comprendre les instructions écrites dans un fichier .py. Le fichier, lui, ne fait rien tout seul : il faut demander à Python de le lire. Quand tu écris python bonjour.py dans PowerShell, PowerShell transmet cette demande au programme Python. Le terminal affiche ensuite ce que le script lui demande d'afficher.",
    "why": "Le mode interactif (>>>) sert à essayer de petites instructions immédiatement. Un script conserve les instructions dans un fichier pour les relancer. Le venv est un espace dédié aux bibliothèques d'un projet, et non un deuxième terminal.",
    "example": "Tu crées bonjour.py contenant print(\"Bonjour Laure\"). Tu tapes python bonjour.py depuis son dossier. Le message apparaît dans le terminal.",
    "steps": [
      {
        "label": "bonjour.py",
        "detail": "instructions écrites à l'avance"
      },
      {
        "label": "PowerShell",
        "detail": "commande python bonjour.py"
      },
      {
        "label": "Python",
        "detail": "exécute print"
      },
      {
        "label": "Terminal",
        "detail": "Bonjour Laure"
      }
    ],
    "trap": "Si Windows dit « Python introuvable », le script n'a pas commencé : c'est l'accès à l'interpréteur qui pose problème.",
    "comparison": false
  },
  "py-var": {
    "plain": "Une variable est un nom qui désigne une valeur. Pense à une étiquette « effectif » collée sur le nombre 25. Si tu écris effectif = 30, tu changes ce que le nom désigne. Python sait distinguer un nombre, un texte et un booléen (vrai ou faux).",
    "why": "Les types déterminent les opérations possibles. Par exemple, \"5\" est du texte et 5 est un entier. int(\"5\") transforme le texte en nombre si son contenu le permet. La conversion ne réussit pas avec n'importe quel texte.",
    "example": "Un CSV fournit l'effectif sous la forme \"25\". Tu le convertis en entier pour calculer 25 + 5 = 30.",
    "steps": [
      {
        "label": "CSV",
        "detail": "\"25\" texte"
      },
      {
        "label": "int(\"25\")",
        "detail": "conversion"
      },
      {
        "label": "effectif = 25",
        "detail": "entier"
      },
      {
        "label": "effectif + 5",
        "detail": "30"
      }
    ],
    "trap": "Ne confonds pas le signe = (affecter une valeur) et == (comparer deux valeurs).",
    "comparison": false
  },
  "py-op": {
    "plain": "Un opérateur est un symbole qui indique une action sur des valeurs : additionner, comparer ou combiner des conditions. Python suit un ordre de priorité : les parenthèses d'abord, puis les opérations comme la multiplication avant l'addition.",
    "why": "Le signe % donne le reste d'une division, // donne le quotient arrondi vers le bas. Les comparaisons comme >= donnent True ou False. and exige que deux conditions soient vraies ; or exige qu'au moins une le soit.",
    "example": "Pour repérer les nombres pairs, teste 8 % 2 == 0 : le reste est 0, donc la condition est vraie.",
    "steps": [
      {
        "label": "8 et 2",
        "detail": "valeurs"
      },
      {
        "label": "8 % 2",
        "detail": "reste 0"
      },
      {
        "label": "0 == 0",
        "detail": "comparaison"
      },
      {
        "label": "True",
        "detail": "le nombre est pair"
      }
    ],
    "trap": "2 + 3 * 4 donne 14 et non 20. Si tu veux faire l'addition d'abord, écris (2 + 3) * 4.",
    "comparison": false
  },
  "py-str": {
    "plain": "Une chaîne de caractères (str) est du texte. Python la voit comme une suite de caractères, chacun à une position qui commence à 0. Un découpage comme texte[0:3] prend les trois premiers caractères, sans inclure la position 3.",
    "why": "Les méthodes comme strip(), lower() ou split() servent à nettoyer ou découper un texte. Une f-string insère des valeurs dans du texte. Ces opérations renvoient généralement une nouvelle chaîne : elles ne modifient pas celle de départ.",
    "example": "Une ville est saisie \"  LIMOGES \". Avec ville.strip().lower(), tu obtiens \"limoges\", plus facile à comparer.",
    "steps": [
      {
        "label": "\"  LIMOGES \"",
        "detail": "texte brut"
      },
      {
        "label": "strip()",
        "detail": "enlever les espaces extérieurs"
      },
      {
        "label": "lower()",
        "detail": "minuscules"
      },
      {
        "label": "\"limoges\"",
        "detail": "texte nettoyé"
      }
    ],
    "trap": "Pour conserver le résultat de strip(), réaffecte la variable : ville = ville.strip().",
    "comparison": false
  },
  "py-loop": {
    "plain": "Une boucle évite de répéter plusieurs fois les mêmes lignes de code. for parcourt une collection ou une série de nombres. while répète une action tant qu'une condition est vraie. L'indentation indique tout ce que Python doit répéter.",
    "why": "Un compteur mémorise le nombre d'éléments traités ; un accumulateur additionne des valeurs. Le test if à l'intérieur d'une boucle peut décider de traiter uniquement certains éléments.",
    "example": "Tu parcours [2, 5, 8] et tu affiches seulement les nombres pairs : 2 puis 8. La boucle teste 5 mais ne l'affiche pas.",
    "steps": [
      {
        "label": "Liste [2, 5, 8]",
        "detail": "départ"
      },
      {
        "label": "for",
        "detail": "prendre un nombre"
      },
      {
        "label": "if n % 2 == 0",
        "detail": "tester"
      },
      {
        "label": "print(n)",
        "detail": "2 puis 8"
      }
    ],
    "trap": "range(5) produit 0, 1, 2, 3, 4. Dans un while, fais évoluer la condition pour éviter une boucle infinie.",
    "comparison": false
  },
  "py-list": {
    "plain": "Une liste ressemble à une liste de courses : elle a un ordre et tu peux y ajouter, retirer ou modifier des éléments. Un tuple ressemble à une fiche dont les positions ne peuvent plus être changées. Un set ressemble à un sac qui ne conserve qu'une fois chaque valeur.",
    "why": "Tu choisis le contenant en fonction de ton besoin. Une compréhension de liste permet de transformer ou filtrer une liste en une expression courte. Un set est utile pour savoir si un élément est déjà présent, mais ne sert pas à conserver un ordre précis.",
    "example": "Tu as trois secteurs [\"bois\", \"bois\", \"métal\"]. set(...) conserve deux secteurs distincts. Une liste conserve les trois observations.",
    "steps": [
      {
        "label": "3 observations",
        "detail": "bois, bois, métal"
      },
      {
        "label": "set(...)",
        "detail": "ne garder qu'une occurrence"
      },
      {
        "label": "2 valeurs uniques",
        "detail": "bois, métal"
      },
      {
        "label": "len(...)",
        "detail": "2"
      }
    ],
    "trap": "Un set n'est pas une liste triée ; utilise sorted(...) si tu as besoin d'un ordre.",
    "comparison": false
  },
  "py-dict": {
    "plain": "Un dictionnaire relie des clés à des valeurs, comme les rubriques d'une fiche : nom → \"Atelier A\", effectif → 12. On cherche la valeur grâce au nom de la clé, plutôt que par une position numérique.",
    "why": "JSON est un format de texte qui permet à plusieurs programmes d'échanger des données structurées. En Python, json.dumps transforme les données en texte JSON et json.loads fait l'inverse. Les clés et les valeurs ne doivent pas être confondues avec le texte qui les représente.",
    "example": "Tu construis {\"nom\": \"Atelier A\", \"effectif\": 12}. Puis tu lis entreprise[\"effectif\"] ou tu la transformes en JSON pour l'envoyer.",
    "steps": [
      {
        "label": "Dictionnaire",
        "detail": "nom + effectif"
      },
      {
        "label": "json.dumps",
        "detail": "texte JSON"
      },
      {
        "label": "autre logiciel",
        "detail": "réception"
      },
      {
        "label": "json.loads",
        "detail": "données Python"
      }
    ],
    "trap": "Si la clé peut manquer, .get(\"effectif\") permet de gérer ce cas au lieu de déclencher directement une KeyError.",
    "comparison": false
  },
  "py-func": {
    "plain": "Une fonction est une petite machine à laquelle tu donnes éventuellement des ingrédients (arguments). Son corps décrit ce qu'elle doit faire. return renvoie le résultat à l'endroit où tu as appelé la fonction ; print affiche simplement un message.",
    "why": "def prépare la fonction sans exécuter son corps. L'appel déclenche son exécution. Les variables locales vivent dans la fonction. Une lambda est une fonction courte, définie par une expression, pratique dans certains appels comme sorted.",
    "example": "def total(a, b): return a + b. Avec total(3, 4), le résultat 7 revient à l'appelant, qui peut le stocker dans resultat.",
    "steps": [
      {
        "label": "3 et 4",
        "detail": "arguments"
      },
      {
        "label": "total(a,b)",
        "detail": "addition"
      },
      {
        "label": "return 7",
        "detail": "valeur renvoyée"
      },
      {
        "label": "resultat = 7",
        "detail": "réutilisable"
      }
    ],
    "trap": "Si tu remplaces return par print, le résultat est affiché, mais la fonction renvoie None en l'absence de return explicite.",
    "comparison": false
  },
  "py-mod": {
    "plain": "Dès que ton programme grandit, tu ranges les fonctions dans plusieurs fichiers Python. Un fichier importable est un module. Un package regroupe des modules dans un espace de noms, souvent un dossier contenant __init__.py. Un import donne accès à du code défini ailleurs.",
    "why": "Quand Python lance un fichier directement, __name__ vaut \"__main__\". Quand un autre fichier l'importe, __name__ vaut normalement le nom du module. La condition if __name__ == \"__main__\" protège les instructions qui ne doivent tourner qu'au lancement direct.",
    "example": "Tu places calcul_total() dans services.py. main.py fait from services import calcul_total puis appelle la fonction. Tu évites de copier le calcul.",
    "steps": [
      {
        "label": "main.py",
        "detail": "point de départ"
      },
      {
        "label": "import services",
        "detail": "charger le module"
      },
      {
        "label": "calcul_total(...)",
        "detail": "exécuter une fonction"
      },
      {
        "label": "résultat",
        "detail": "revenir à main.py"
      }
    ],
    "trap": "pip installe des distributions dans un environnement ; import charge un module disponible dans l'interpréteur utilisé.",
    "comparison": false
  },
  "py-class": {
    "plain": "Une classe est un plan de fabrication, un objet est un exemplaire construit avec ce plan. Le plan Entreprise prévoit un nom et un effectif. Tu peux ensuite créer plusieurs objets, chacun avec ses propres données.",
    "why": "Les attributs sont les informations de l'objet ; les méthodes sont les actions qu'il sait réaliser. self représente l'instance concernée. L'héritage permet à une classe spécialisée de réutiliser ou d'adapter le comportement d'une autre.",
    "example": "Tu crées Entreprise(\"A\", 10) et Entreprise(\"B\", 25). La même méthode peut lire l'effectif de chaque objet, sans que les valeurs soient confondues.",
    "steps": [
      {
        "label": "Classe Entreprise",
        "detail": "plan"
      },
      {
        "label": "e1, e2",
        "detail": "objets indépendants"
      },
      {
        "label": "attributs",
        "detail": "nom et effectif"
      },
      {
        "label": "méthode",
        "detail": "agit sur un objet"
      }
    ],
    "trap": "Une classe n'est pas un objet métier déjà rempli. Deux instances de la même classe peuvent contenir des valeurs différentes.",
    "comparison": false
  },
  "py-numpy": {
    "plain": "NumPy travaille avec des tableaux de valeurs numériques. Plutôt que de dire à Python de parcourir chaque valeur à la main, tu peux demander une opération sur le tableau entier. C'est particulièrement pratique quand il contient beaucoup de mesures.",
    "why": "Avec un ndarray, les opérations s'appliquent souvent élément par élément (vectorisation). La forme du tableau indique ses dimensions. Les règles de broadcasting permettent certaines opérations entre tailles différentes, mais pas toutes.",
    "example": "Une série de valeurs [2, 4, 6] doit être doublée. np.array([2,4,6]) * 2 donne [4,8,12].",
    "steps": [
      {
        "label": "[2,4,6]",
        "detail": "valeurs"
      },
      {
        "label": "np.array",
        "detail": "tableau numérique"
      },
      {
        "label": "* 2",
        "detail": "calcul vectorisé"
      },
      {
        "label": "[4,8,12]",
        "detail": "résultat"
      }
    ],
    "trap": "Une liste Python [2,4,6] * 2 répète la liste ; un array NumPy * 2 multiplie les valeurs.",
    "comparison": false
  },
  "py-pandas": {
    "plain": "Pandas permet de traiter des tableaux comme dans Excel, mais avec du code que tu peux rejouer automatiquement. Un DataFrame contient des lignes (observations) et des colonnes (informations). Une Series représente une colonne ou une série de valeurs.",
    "why": "read_csv lit un fichier ; dropna et fillna aident à traiter les valeurs manquantes selon ton choix ; un filtre sélectionne des lignes ; groupby permet de calculer une synthèse par catégorie.",
    "example": "Tu as quatre visites fictives avec les secteurs bois, bois, métal, métal. Tu regroupes par secteur et comptes les visites : deux pour chaque secteur.",
    "steps": [
      {
        "label": "CSV",
        "detail": "données brutes"
      },
      {
        "label": "DataFrame",
        "detail": "tableau"
      },
      {
        "label": "filtre/nettoyage",
        "detail": "données utiles"
      },
      {
        "label": "groupby",
        "detail": "résultat par secteur"
      }
    ],
    "trap": "Ne supprime pas automatiquement les données manquantes : demande-toi d'abord ce que leur absence signifie.",
    "comparison": false
  },
  "py-iface": {
    "plain": "Une interface est une manière convenue d'utiliser quelque chose, sans avoir à connaître son fonctionnement intérieur. Pense à un distributeur : tu sais quels boutons utiliser et quel résultat attendre. Deux programmes peuvent passer un accord comparable.",
    "why": "En programmation, une interface décrit les opérations attendues, leurs entrées et leurs sorties. Une API est un type d'interface offerte à d'autres programmes. Tu peux changer l'intérieur du programme tant que l'accord reste respecté.",
    "example": "Un bouton « calculer » utilise calculer_total(prix, quantité) et reçoit un nombre. Le calcul peut être réécrit sans changer le bouton si le contrat reste le même.",
    "steps": [
      {
        "label": "Client",
        "detail": "souhaite un total"
      },
      {
        "label": "interface",
        "detail": "calculer_total(prix, quantité)"
      },
      {
        "label": "implémentation",
        "detail": "calcule"
      },
      {
        "label": "résultat",
        "detail": "montant"
      }
    ],
    "trap": "Une interface n'est pas forcément un écran. Elle peut être un contrat entre deux parties invisibles du code.",
    "comparison": false
  },
  "py-sock": {
    "plain": "Un socket est un point de communication entre programmes. Le serveur attend qu'un client se connecte à une adresse et un port. Une fois la connexion établie, les deux programmes peuvent échanger des octets.",
    "why": "Avec TCP, les octets arrivent dans l'ordre, mais TCP ne garantit pas les frontières de tes messages : ton programme doit prévoir un séparateur ou une longueur. Des threads ou d'autres techniques de concurrence peuvent permettre de servir plusieurs clients sans qu'un seul monopolise le serveur.",
    "example": "Le client envoie \"bonjour\" au serveur de chat. Le serveur reçoit les octets, les décode, puis renvoie une réponse.",
    "steps": [
      {
        "label": "Serveur",
        "detail": "bind/listen"
      },
      {
        "label": "Client",
        "detail": "connect"
      },
      {
        "label": "send/recv",
        "detail": "échange d'octets"
      },
      {
        "label": "close",
        "detail": "fermeture"
      }
    ],
    "trap": "Le socket ne sait pas spontanément ce qu'est un message de chat : c'est ton protocole qui définit le format.",
    "comparison": false
  },
  "py-sqlite": {
    "plain": "SQLite est une base de données légère, souvent contenue dans un fichier. Le module sqlite3 permet à Python de lui envoyer des requêtes SQL. Une connexion représente le lien avec la base, et un curseur parcourt des résultats.",
    "why": "Quand tu modifies des données, tu peux valider la transaction par commit() ou l'annuler par rollback(). Utilise des paramètres dans tes requêtes pour séparer les valeurs des instructions SQL plutôt que concaténer du texte.",
    "example": "Tu insères une entreprise fictive avec INSERT INTO entreprise(nom) VALUES (?) et (\"Atelier A\",). Ensuite tu valides et peux relire la ligne.",
    "steps": [
      {
        "label": "Python",
        "detail": "connexion sqlite3"
      },
      {
        "label": "execute",
        "detail": "requête paramétrée"
      },
      {
        "label": "commit",
        "detail": "enregistrement"
      },
      {
        "label": "SELECT",
        "detail": "lecture"
      }
    ],
    "trap": "Le ? est un emplacement pour une valeur SQLite, pas un texte que tu remplaces manuellement.",
    "comparison": false
  },
  "py-projet": {
    "plain": "Un chat réseau combine ce que tu as appris : un client reçoit les messages de l'utilisateur, un serveur les vérifie et les traite, et une base peut les enregistrer. Chaque composant a une responsabilité différente.",
    "why": "Le serveur peut traiter plusieurs connexions. Il doit savoir reconnaître une commande, un message vide et un message valide. La base conserve l'historique ; elle n'est pas le canal qui transporte le message.",
    "example": "Tu tapes « Salut » dans le client. Le serveur vérifie que le message n'est pas vide, l'enregistre, puis confirme ou le transmet aux autres clients.",
    "steps": [
      {
        "label": "Client",
        "detail": "Salut"
      },
      {
        "label": "Socket serveur",
        "detail": "reçoit"
      },
      {
        "label": "Validation",
        "detail": "message non vide"
      },
      {
        "label": "SQLite",
        "detail": "historique"
      },
      {
        "label": "Réponse",
        "detail": "confirmation"
      }
    ],
    "trap": "Un serveur ne doit pas faire confiance à toutes les données du client. Vérifie le format avant de l'enregistrer.",
    "comparison": false
  },
  "sq-base": {
    "plain": "Une base relationnelle ressemble à plusieurs tableaux de fiches qui se correspondent grâce à des identifiants. Une table entreprise peut contenir un id et un nom ; une table mesure contient son propre id et l'id de l'entreprise concernée.",
    "why": "Une clé primaire identifie une ligne sans ambiguïté. Une clé étrangère indique quelle ligne d'une autre table est référencée. Les types et contraintes permettent d'éviter certaines incohérences, comme une mesure liée à une entreprise inexistante.",
    "example": "Entreprise 1 = Atelier A ; mesures 10 et 11 ont entreprise_id = 1. Tu peux retrouver toutes les mesures de cet atelier sans recopier son nom.",
    "steps": [
      {
        "label": "Entreprise",
        "detail": "id 1, Atelier A"
      },
      {
        "label": "Clé primaire",
        "detail": "1"
      },
      {
        "label": "Mesures",
        "detail": "entreprise_id 1"
      },
      {
        "label": "Mesures 10 et 11",
        "detail": "liées"
      }
    ],
    "trap": "Un nom peut être en double ou changer. C'est pourquoi on utilise un identifiant plutôt que le nom comme lien.",
    "comparison": false
  },
  "sq-select": {
    "plain": "SELECT est une demande de lecture : tu indiques les colonnes que tu veux récupérer. FROM précise la table de départ, WHERE peut réduire les lignes et AS donne un nom plus lisible à une colonne du résultat.",
    "why": "Même si SELECT est écrit en premier, une façon logique de lire une requête est de partir de FROM, filtrer avec WHERE puis construire les colonnes du résultat. DISTINCT retire les doublons des valeurs sélectionnées. Le moteur peut choisir un autre ordre physique pour travailler.",
    "example": "SELECT DISTINCT ville FROM entreprise WHERE effectif >= 10 récupère les villes des entreprises ayant au moins dix salariés, sans répéter la même ville.",
    "steps": [
      {
        "label": "FROM",
        "detail": "entreprises"
      },
      {
        "label": "WHERE",
        "detail": "effectif >= 10"
      },
      {
        "label": "SELECT",
        "detail": "colonne ville"
      },
      {
        "label": "DISTINCT",
        "detail": "villes uniques"
      }
    ],
    "trap": "DISTINCT porte sur l'ensemble des colonnes que tu sélectionnes, et pas nécessairement sur une colonne seule.",
    "comparison": false
  },
  "sq-where": {
    "plain": "WHERE agit comme un filtre : une ligne est conservée seulement si sa condition est vraie. AND combine des critères qui doivent tous être vrais, OR accepte l'un ou l'autre. NOT inverse un prédicat, mais une valeur inconnue peut rester inconnue.",
    "why": "LIKE compare un texte à un motif, avec % pour une suite de caractères et _ pour un seul caractère. NULL signifie une valeur inconnue ou absente : on la cherche avec IS NULL plutôt que = NULL.",
    "example": "WHERE ville = 'Limoges' AND effectif >= 10 garde uniquement les entreprises qui remplissent les deux conditions.",
    "steps": [
      {
        "label": "Toutes les entreprises",
        "detail": ""
      },
      {
        "label": "Critère ville",
        "detail": "Limoges"
      },
      {
        "label": "Critère effectif",
        "detail": ">= 10"
      },
      {
        "label": "Résultat",
        "detail": "lignes répondant aux deux"
      }
    ],
    "trap": "Attention à AND et OR combinés : utilise des parenthèses pour exprimer clairement ce que tu veux.",
    "comparison": false
  },
  "sq-order": {
    "plain": "SQL n'a pas d'ordre de résultat garanti sans ORDER BY. Tu peux demander un tri alphabétique, par date ou par nombre. ASC signifie croissant, DESC décroissant. LIMIT limite le nombre de lignes, OFFSET saute des lignes.",
    "why": "Pour une pagination, tu définis d'abord l'ordre puis le nombre de résultats à afficher. Ajouter un identifiant en deuxième critère peut stabiliser le tri lorsque plusieurs lignes ont la même valeur.",
    "example": "ORDER BY effectif DESC, id LIMIT 2 retourne les deux entreprises les plus grandes, avec un départage par id en cas d'égalité.",
    "steps": [
      {
        "label": "Entreprises",
        "detail": "10, 25, 16 salariés"
      },
      {
        "label": "ORDER BY DESC",
        "detail": "25, 16, 10"
      },
      {
        "label": "LIMIT 2",
        "detail": "25, 16"
      },
      {
        "label": "Affichage",
        "detail": "deux entreprises"
      }
    ],
    "trap": "LIMIT seul ne signifie pas « les plus grandes » ou « les dernières » : il manque un tri.",
    "comparison": false
  },
  "sq-agg": {
    "plain": "Un agrégat résume plusieurs lignes par un chiffre : SUM additionne, AVG calcule une moyenne, MIN et MAX donnent les extrêmes, COUNT compte. Tu n'obtiens plus chaque observation, mais un bilan.",
    "why": "COUNT(*) compte toutes les lignes. COUNT(colonne) ne compte que les valeurs non NULL. COUNT(DISTINCT colonne) compte les valeurs non NULL distinctes. Cette différence est essentielle quand des données sont manquantes.",
    "example": "Vitesses fictives : 10, 10, 15, NULL. COUNT(*) donne 4 ; COUNT(valeur) donne 3 ; COUNT(DISTINCT valeur) donne 2.",
    "steps": [
      {
        "label": "4 lignes",
        "detail": "10, 10, 15, NULL"
      },
      {
        "label": "COUNT(*)",
        "detail": "4"
      },
      {
        "label": "COUNT(valeur)",
        "detail": "3"
      },
      {
        "label": "COUNT(DISTINCT valeur)",
        "detail": "2"
      }
    ],
    "trap": "Une moyenne ignore généralement les NULL ; remplacer une valeur inconnue par zéro peut changer le sens du résultat.",
    "comparison": true
  },
  "sq-group": {
    "plain": "GROUP BY crée des petits groupes de lignes qui ont la même valeur, par exemple toutes les entreprises d'une ville. Tu peux ensuite produire un chiffre par groupe : nombre, total ou moyenne.",
    "why": "WHERE agit sur les lignes AVANT le regroupement. HAVING agit sur les groupes APRÈS le calcul des agrégats. C'est pourquoi COUNT(*) > 2 se place généralement dans HAVING.",
    "example": "Tu veux les villes ayant au moins deux entreprises de dix salariés ou plus. Tu filtres les entreprises, regroupes par ville, comptes, puis gardes les groupes de deux ou plus.",
    "steps": [
      {
        "label": "WHERE",
        "detail": "effectif >= 10"
      },
      {
        "label": "GROUP BY",
        "detail": "ville"
      },
      {
        "label": "COUNT(*)",
        "detail": "nombre par ville"
      },
      {
        "label": "HAVING",
        "detail": "nombre >= 2"
      }
    ],
    "trap": "Ne confonds pas la condition sur une ligne (WHERE) et la condition sur un bilan de groupe (HAVING).",
    "comparison": false
  },
  "sq-case": {
    "plain": "CASE ajoute une décision dans une requête. SQL examine les conditions WHEN dans l'ordre et produit la valeur THEN de la première qui correspond. ELSE donne le résultat si aucune condition ne correspond.",
    "why": "Il permet de construire une catégorie ou un libellé dans le résultat, sans modifier la table d'origine. On peut aussi l'utiliser dans des agrégations conditionnelles.",
    "example": "Tu classes des entreprises selon un seuil pédagogique : effectif >= 50 donne \"grande\", sinon \"petite\". Tu obtiens une nouvelle colonne categorie.",
    "steps": [
      {
        "label": "Ligne",
        "detail": "effectif 72"
      },
      {
        "label": "WHEN effectif >= 50",
        "detail": "vrai"
      },
      {
        "label": "THEN",
        "detail": "grande"
      },
      {
        "label": "AS categorie",
        "detail": "colonne calculée"
      }
    ],
    "trap": "CASE fournit une valeur, pas une boucle. L'ordre des WHEN compte si plusieurs conditions sont vraies.",
    "comparison": false
  },
  "sq-join": {
    "plain": "Imagine deux listes : une liste d'entreprises et une liste de mesures. JOIN assemble les lignes en vérifiant une correspondance, par exemple entreprise.id = mesure.entreprise_id. Il ne colle pas simplement les listes dans le même ordre.",
    "why": "INNER ne garde que les lignes qui ont une correspondance. LEFT garde toutes les lignes de gauche, même si les colonnes de droite sont NULL. RIGHT fait l'inverse ; FULL garde les lignes des deux côtés. Le résultat peut avoir plusieurs lignes pour une même entreprise.",
    "example": "Atelier A a deux mesures, Atelier B aucune. Avec INNER JOIN, A apparaît deux fois et B disparaît. Avec LEFT JOIN, B apparaît aussi, avec les mesures à NULL.",
    "steps": [
      {
        "label": "Entreprises",
        "detail": "A, B"
      },
      {
        "label": "Mesures",
        "detail": "A1, A2"
      },
      {
        "label": "INNER",
        "detail": "A1, A2"
      },
      {
        "label": "LEFT",
        "detail": "A1, A2, B sans mesure"
      }
    ],
    "trap": "Si tu oublies ou écris mal ON, tu risques de fabriquer beaucoup de combinaisons incorrectes.",
    "comparison": true
  },
  "sq-multi": {
    "plain": "Une jointure multiple consiste à traverser plusieurs relations, une par une. Tu peux partir d'une entreprise, trouver ses lignes d'inventaire, puis retrouver les produits référencés par ces lignes. Chaque ON décrit le lien entre deux tables.",
    "why": "Chaque étape peut augmenter le nombre de lignes : une entreprise et plusieurs inventaires donnent plusieurs correspondances. Les alias e, i ou p facilitent la lecture des colonnes qui appartiennent à chaque table.",
    "example": "Entreprise A possède deux entrées d'inventaire de produits X et Y. La jointure avec la table produit permet d'afficher leurs noms, pas seulement leurs identifiants.",
    "steps": [
      {
        "label": "Entreprise A",
        "detail": "id 1"
      },
      {
        "label": "Inventaire",
        "detail": "entreprise_id 1"
      },
      {
        "label": "Produit",
        "detail": "product_id 5 ou 8"
      },
      {
        "label": "Résultat",
        "detail": "noms de X et Y"
      }
    ],
    "trap": "Pose d'abord le schéma des clés. Une relation manquante peut multiplier artificiellement les résultats.",
    "comparison": false
  },
  "sq-sub": {
    "plain": "Une sous-requête est une requête à l'intérieur d'une autre. Elle calcule par exemple une liste d'identifiants ou une valeur comme une moyenne, que la requête principale utilise ensuite.",
    "why": "IN demande si une valeur est dans une liste. EXISTS vérifie qu'au moins une ligne correspond. Une sous-requête scalaire doit fournir une seule valeur, par exemple AVG(effectif). Certaines sous-requêtes sont corrélées à la ligne extérieure.",
    "example": "Tu veux les entreprises dont l'effectif dépasse la moyenne. La requête interne calcule AVG(effectif), la requête extérieure compare chaque ligne à ce nombre.",
    "steps": [
      {
        "label": "Sous-requête",
        "detail": "moyenne 20"
      },
      {
        "label": "Table entreprise",
        "detail": "10, 25, 30"
      },
      {
        "label": "Filtre",
        "detail": "effectif supérieur à 20"
      },
      {
        "label": "Résultat",
        "detail": "25 et 30"
      }
    ],
    "trap": "Une sous-requête qui renvoie plusieurs lignes n'est pas utilisable comme une unique valeur de comparaison.",
    "comparison": false
  },
  "sq-union": {
    "plain": "Les opérateurs ensemblistes servent à combiner des résultats ayant le même nombre de colonnes compatibles. Ils ressemblent à des opérations sur des listes de noms, plutôt qu'à des jointures entre colonnes.",
    "why": "UNION réunit les lignes distinctes. UNION ALL les conserve toutes, y compris les répétitions. INTERSECT garde ce qui est commun. EXCEPT conserve ce qui existe dans le premier résultat et pas dans le second.",
    "example": "Liste A = bois, métal ; liste B = métal, textile. UNION donne bois, métal, textile ; INTERSECT donne métal ; EXCEPT A-B donne bois.",
    "steps": [
      {
        "label": "A",
        "detail": "bois, métal"
      },
      {
        "label": "B",
        "detail": "métal, textile"
      },
      {
        "label": "UNION",
        "detail": "3 catégories"
      },
      {
        "label": "INTERSECT",
        "detail": "métal / EXCEPT : bois"
      }
    ],
    "trap": "UNION empile des résultats ; JOIN rapproche les informations de plusieurs tables selon une condition.",
    "comparison": true
  },
  "sq-insert": {
    "plain": "INSERT ajoute une nouvelle ligne à une table. Tu précises les colonnes à remplir et leurs valeurs. Certaines colonnes peuvent recevoir une valeur par défaut ou un identifiant automatiquement produit par la base.",
    "why": "Les contraintes sont comme des règles de formulaire : une clé primaire doit être unique, certaines valeurs ne peuvent pas être NULL. En cas de doublon, le moteur peut refuser l'insertion. Une gestion de conflit doit être volontaire et adaptée au SGBD.",
    "example": "INSERT INTO entreprise(nom, effectif) VALUES ('Atelier B', 12) crée une fiche, si les autres colonnes acceptent leur valeur par défaut.",
    "steps": [
      {
        "label": "Valeurs",
        "detail": "Atelier B, 12"
      },
      {
        "label": "INSERT",
        "detail": "demande d'ajout"
      },
      {
        "label": "Contraintes",
        "detail": "vérifications"
      },
      {
        "label": "Nouvelle ligne",
        "detail": "identifiant attribué si prévu"
      }
    ],
    "trap": "AUTO_INCREMENT est utilisé notamment en MySQL ; PostgreSQL et SQLite ont leurs propres mécanismes d'identifiant.",
    "comparison": false
  },
  "sq-update": {
    "plain": "UPDATE corrige les valeurs de lignes existantes. DELETE enlève des lignes. TRUNCATE vide généralement une table lorsque le moteur le propose ; DROP enlève l'objet lui-même, table comprise.",
    "why": "Le WHERE de UPDATE et DELETE est crucial : il indique quelles lignes seront touchées. Avant une opération, on peut exécuter un SELECT avec la même condition pour vérifier le périmètre et utiliser une transaction si elle est adaptée.",
    "example": "Tu veux modifier seulement l'effectif de l'entreprise 3 : vérifie SELECT ... WHERE id = 3, puis UPDATE ... SET effectif = 15 WHERE id = 3.",
    "steps": [
      {
        "label": "SELECT id=3",
        "detail": "contrôler"
      },
      {
        "label": "UPDATE id=3",
        "detail": "modifier"
      },
      {
        "label": "SELECT id=3",
        "detail": "vérifier"
      },
      {
        "label": "COMMIT",
        "detail": "confirmer"
      }
    ],
    "trap": "Sans WHERE, UPDATE ou DELETE peut toucher toutes les lignes. Ne teste ces commandes que dans une base de pratique.",
    "comparison": false
  },
  "sq-tx": {
    "plain": "Une transaction rassemble des modifications qui doivent être validées ensemble. Pense à une commande qui doit à la fois créer un enregistrement et ses lignes : si une opération échoue, il ne faut pas garder un état incomplet.",
    "why": "BEGIN démarre une transaction explicite, COMMIT valide les changements, ROLLBACK les annule tant qu'ils ne sont pas validés. Certains outils utilisent un mode automatique : vérifie donc le fonctionnement de ton client.",
    "example": "Tu veux modifier deux fiches. Tu commences la transaction, réalises les deux modifications, vérifies, puis valides si tout est correct.",
    "steps": [
      {
        "label": "BEGIN",
        "detail": "ouvrir"
      },
      {
        "label": "UPDATE A et B",
        "detail": "modifications"
      },
      {
        "label": "SELECT",
        "detail": "contrôler"
      },
      {
        "label": "COMMIT ou ROLLBACK",
        "detail": "décider"
      }
    ],
    "trap": "ROLLBACK n'annule pas normalement une transaction déjà validée par COMMIT.",
    "comparison": false
  },
  "sq-ddl": {
    "plain": "DDL signifie que tu changes la structure de la base plutôt que son contenu. CREATE TABLE crée le modèle d'une table, avec colonnes et contraintes. ALTER TABLE modifie une structure existante.",
    "why": "Imagine une fiche entreprise : décider d'ajouter la rubrique ville, c'est modifier le formulaire, pas seulement remplir une fiche. Les migrations permettent de versionner ces changements, notamment quand plusieurs environnements existent.",
    "example": "Tu crées entreprise(id, nom), puis tu ajoutes une colonne ville avec ALTER TABLE entreprise ADD COLUMN ville TEXT.",
    "steps": [
      {
        "label": "Schéma initial",
        "detail": "id, nom"
      },
      {
        "label": "ALTER TABLE",
        "detail": "ajouter ville"
      },
      {
        "label": "Schéma enrichi",
        "detail": "id, nom, ville"
      },
      {
        "label": "INSERT/UPDATE",
        "detail": "remplir les valeurs"
      }
    ],
    "trap": "Créer une colonne n'invente pas les valeurs manquantes : les anciennes lignes peuvent recevoir NULL ou un défaut selon la définition.",
    "comparison": false
  },
  "sq-index": {
    "plain": "Un index ressemble à l'index d'un livre : au lieu de lire toutes les pages, le moteur peut trouver un accès plus direct à certaines lignes. Il s'appuie sur des valeurs de colonnes et une structure de recherche.",
    "why": "Un index est utile si des requêtes recherchent souvent certaines valeurs ou utilisent certaines jointures. Il prend de la place et doit être mis à jour lors des insertions ou modifications. Le moteur décide s'il vaut la peine de l'utiliser.",
    "example": "Tu cherches souvent les mesures d'une entreprise donnée. Un index sur mesure.entreprise_id peut faciliter ce type de recherche.",
    "steps": [
      {
        "label": "Recherche",
        "detail": "entreprise_id = 42"
      },
      {
        "label": "Index",
        "detail": "repérer les correspondances"
      },
      {
        "label": "Table",
        "detail": "récupérer les lignes"
      },
      {
        "label": "Résultat",
        "detail": "mesures de 42"
      }
    ],
    "trap": "Indexer toutes les colonnes peut pénaliser les écritures. Examine les requêtes réellement utilisées.",
    "comparison": false
  },
  "sq-explain": {
    "plain": "Le SQL dit ce que tu veux, mais le moteur choisit comment le récupérer. EXPLAIN montre le plan envisagé : parcourir une table, passer par un index, joindre des résultats, etc.",
    "why": "EXPLAIN ANALYZE, dans les moteurs qui le proposent, exécute réellement la requête pour comparer les estimations aux mesures. Ce n'est pas qu'un dessin : une instruction de modification peut donc avoir des effets de bord.",
    "example": "Tu examines une requête filtrant entreprise_id. Le plan montre un scan de table ; après avoir créé un index, tu réexamines le plan et mesures le temps.",
    "steps": [
      {
        "label": "SQL",
        "detail": "WHERE entreprise_id=42"
      },
      {
        "label": "EXPLAIN",
        "detail": "lire le plan"
      },
      {
        "label": "Index ou scan",
        "detail": "stratégie"
      },
      {
        "label": "Mesure",
        "detail": "comparer avant/après"
      }
    ],
    "trap": "EXPLAIN et EXPLAIN ANALYZE n'ont pas la même syntaxe selon le SGBD ; dans SQLite, EXPLAIN QUERY PLAN est particulièrement utile.",
    "comparison": false
  },
  "sq-optim": {
    "plain": "Optimiser veut dire améliorer quelque chose que tu as mesuré, pas ajouter des techniques partout. Commence par identifier la requête lente, le volume de données et le besoin métier. Puis examine le plan.",
    "why": "On peut réduire les colonnes inutiles, vérifier les jointures, ajouter un index pertinent ou éviter des appels répétés. Mesure ensuite de nouveau avec des données représentatives pour savoir si le changement est utile.",
    "example": "Un tableau de bord met longtemps à charger. Tu identifies la requête la plus lente, observes son plan, ajoutes un index justifié et compares les mesures.",
    "steps": [
      {
        "label": "Temps initial",
        "detail": "référence"
      },
      {
        "label": "Plan",
        "detail": "trouver le coût"
      },
      {
        "label": "Changement ciblé",
        "detail": "index ou requête"
      },
      {
        "label": "Nouveau temps",
        "detail": "vérifier le gain"
      }
    ],
    "trap": "Ne suppose pas qu'une requête plus courte est nécessairement plus rapide. La validité du résultat passe avant la vitesse.",
    "comparison": false
  },
  "sq-orm": {
    "plain": "Un ORM sert de traducteur entre les objets de Python et les tables relationnelles. Plutôt que d'écrire toutes les requêtes SQL à la main, tu décris des classes et demandes à l'ORM de lire ou enregistrer leurs objets.",
    "why": "L'ORM n'efface pas SQL : il génère des requêtes et communique avec une base. Le piège N+1 survient par exemple quand une première requête lit N entreprises, puis une requête supplémentaire est lancée pour chacune afin de charger ses mesures.",
    "example": "10 entreprises sont lues en une requête. Si tu accèdes ensuite à leurs mesures une par une sans stratégie de chargement, cela peut provoquer 10 requêtes de plus.",
    "steps": [
      {
        "label": "ORM",
        "detail": "1 requête entreprises"
      },
      {
        "label": "Boucle",
        "detail": "10 objets"
      },
      {
        "label": "Chargements différés",
        "detail": "jusqu'à 10 requêtes"
      },
      {
        "label": "Total possible",
        "detail": "11"
      }
    ],
    "trap": "Lis le SQL généré et choisis le chargement adapté. Un ORM n'est pas automatiquement performant.",
    "comparison": false
  },
  "or-setup": {
    "plain": "SQLAlchemy est une bibliothèque Python qui aide ton programme à discuter avec une base SQL. Son moteur (engine) sait comment joindre cette base, grâce à une adresse de connexion et un pilote adapté. L'ORM est une partie de SQLAlchemy qui facilite la manipulation des objets.",
    "why": "L'installation de SQLAlchemy ne crée pas une base PostgreSQL. Pour SQLite, l'adresse peut pointer vers un fichier local. Pour PostgreSQL, il faut un serveur disponible et un pilote compatible. Le moteur gère notamment les connexions.",
    "example": "Tu crées create_engine(\"sqlite:///atelier.db\"). Ton programme peut ensuite ouvrir une session et lire les tables.",
    "steps": [
      {
        "label": "Python",
        "detail": "demande de lecture"
      },
      {
        "label": "SQLAlchemy",
        "detail": "prépare la requête"
      },
      {
        "label": "Engine",
        "detail": "pilote et connexion"
      },
      {
        "label": "SQLite",
        "detail": "exécute et répond"
      }
    ],
    "trap": "Une bibliothèque ORM n'est ni le serveur SQL ni une base de données. Le moteur n'est pas non plus une session utilisateur.",
    "comparison": false
  },
  "or-model": {
    "plain": "Un modèle ORM est une classe qui décrit une table : son nom, ses colonnes, leurs types et leurs contraintes. Une instance représente généralement une ligne. Le mapping est le lien entre le monde des objets Python et celui de SQL.",
    "why": "La clé primaire sert à identifier l'objet par rapport à sa ligne. Les options nullable, unique et autres contraintes décrivent des règles souhaitées. Les types des colonnes SQL ne sont pas simplement les types des variables Python.",
    "example": "class Entreprise contient id et nom. Une instance Entreprise(nom=\"Atelier A\") représente une future ligne. Une session peut l'enregistrer.",
    "steps": [
      {
        "label": "Classe Entreprise",
        "detail": "mapping"
      },
      {
        "label": "Table entreprise",
        "detail": "id, nom"
      },
      {
        "label": "Instance",
        "detail": "Atelier A"
      },
      {
        "label": "Session",
        "detail": "écriture SQL"
      }
    ],
    "trap": "Définir une classe ne crée pas automatiquement la table existante ; il faut une création de schéma ou une migration appropriée.",
    "comparison": false
  },
  "or-exist": {
    "plain": "Quand une base existe déjà, elle possède sa propre structure. Tu ne peux pas simplement inventer des modèles différents en espérant que SQLAlchemy devine leur correspondance. Il faut d'abord regarder les noms de tables, types, clés et contraintes réelles.",
    "why": "L'introspection (reflection) permet de lire la structure d'une base. Un générateur comme sqlacodegen peut aider à produire des modèles de départ. Tu vérifies et ajustes ensuite le résultat ; il ne connaît pas forcément toutes tes règles métier.",
    "example": "Tu reçois une base Chinook : la table Artist possède ArtistId et Name. Tu inspectes ces noms et construis un modèle compatible au lieu d'imaginer une autre structure.",
    "steps": [
      {
        "label": "Base Chinook",
        "detail": "schéma existant"
      },
      {
        "label": "Introspection",
        "detail": "lire les colonnes"
      },
      {
        "label": "Modèle ORM",
        "detail": "correspondances"
      },
      {
        "label": "Requête",
        "detail": "vérifier le mapping"
      }
    ],
    "trap": "Modifier une classe Python ne modifie pas en soi une table déjà existante.",
    "comparison": false
  },
  "or-session": {
    "plain": "La session ORM ressemble à un chariot sur lequel tu prépares les dossiers à enregistrer. Elle garde la trace des objets que tu ajoutes ou modifies et permet de les lire dans le cadre d'une transaction.",
    "why": "add indique qu'un objet doit être pris en charge. flush envoie les instructions nécessaires à la base sans valider la transaction. commit les valide ; rollback annule la transaction non validée. Un gestionnaire with aide à fermer proprement la session.",
    "example": "Tu crées Entreprise(nom=\"Atelier A\"), l'ajoutes à la session puis la valides. Une erreur de contrainte peut nécessiter un rollback avant de poursuivre.",
    "steps": [
      {
        "label": "Objet",
        "detail": "Atelier A"
      },
      {
        "label": "session.add",
        "detail": "suivi"
      },
      {
        "label": "flush",
        "detail": "SQL envoyé"
      },
      {
        "label": "commit",
        "detail": "transaction validée"
      }
    ],
    "trap": "add ne signifie pas que la ligne est définitivement enregistrée. Après une erreur, la session peut avoir besoin d'un rollback.",
    "comparison": false
  },
  "or-select": {
    "plain": "Avec SQLAlchemy, select() construit une demande de lecture. Tu indiques ce que tu veux, puis les conditions. Construire une instruction ne signifie pas encore que la base l'a exécutée.",
    "why": "session.execute(stmt) renvoie un résultat contenant des lignes. session.scalars(stmt) ou .scalars() extrait la première valeur sélectionnée par ligne, souvent un objet ORM si tu as choisi une seule classe. .all() récupère tous les résultats ; .first() le premier ou None.",
    "example": "select(Entreprise).where(Entreprise.nom == \"Atelier A\") construit la requête ; session.scalars(...).all() renvoie les objets correspondants.",
    "steps": [
      {
        "label": "select",
        "detail": "préparer"
      },
      {
        "label": "where",
        "detail": "filtrer"
      },
      {
        "label": "session.scalars",
        "detail": "exécuter"
      },
      {
        "label": "all",
        "detail": "liste d'objets"
      }
    ],
    "trap": "scalars n'est pas un synonyme de « liste de tous les champs ». Si tu sélectionnes plusieurs colonnes, utilise un résultat adapté.",
    "comparison": false
  },
  "or-group": {
    "plain": "Tu peux demander à SQLAlchemy de produire les mêmes bilans qu'en SQL : compter, additionner et calculer des moyennes. func représente des fonctions SQL telles que count ou avg. Elles sont exécutées par la base.",
    "why": "Avec group_by(), tu regroupes les lignes. update() et delete() permettent aussi des modifications ciblées, mais elles exigent les mêmes précautions que le SQL classique : vérifier la condition et valider correctement.",
    "example": "select(Entreprise.ville, func.count()).group_by(Entreprise.ville) construit une requête qui compte les entreprises par ville.",
    "steps": [
      {
        "label": "select",
        "detail": "ville + count"
      },
      {
        "label": "group_by",
        "detail": "ville"
      },
      {
        "label": "Base",
        "detail": "calcule les groupes"
      },
      {
        "label": "Result",
        "detail": "ville et nombre"
      }
    ],
    "trap": "func.count(Entreprise.id) compte les valeurs non NULL de cette colonne ; func.count() correspond habituellement à COUNT(*).",
    "comparison": false
  },
  "or-rel": {
    "plain": "Les relations décrivent comment les objets vont ensemble. Une entreprise peut avoir plusieurs mesures : c'est du un-à-plusieurs. Une mesure référence l'entreprise par une clé étrangère. Un lien plusieurs-à-plusieurs utilise généralement une table intermédiaire.",
    "why": "ForeignKey décrit la relation au niveau des colonnes SQL. relationship() permet à Python de naviguer entre les objets, par exemple entreprise.mesures. Les contraintes de la base doivent correspondre à la cardinalité voulue.",
    "example": "Atelier A possède les mesures M1 et M2. La mesure M1 a entreprise_id = 1 et entreprise.mesures peut donner les deux objets associés.",
    "steps": [
      {
        "label": "Entreprise",
        "detail": "id 1"
      },
      {
        "label": "FK dans Mesure",
        "detail": "entreprise_id 1"
      },
      {
        "label": "relationship",
        "detail": "entreprise.mesures"
      },
      {
        "label": "Liste",
        "detail": "M1, M2"
      }
    ],
    "trap": "relationship() ne remplace pas une contrainte de clé étrangère. Pour une relation un-à-un, il faut aussi garantir l'unicité pertinente.",
    "comparison": false
  },
  "or-join": {
    "plain": "Dans l'ORM, tu peux suivre une relation entre objets ou formuler une jointure pour demander plusieurs informations à la base. Ces deux possibilités ne déclenchent pas forcément les mêmes requêtes.",
    "why": "join() permet de construire une jointure SQL, par exemple entre entreprises et mesures pour filtrer les mesures. Les stratégies de chargement comme selectinload ou joinedload servent à récupérer les relations de manière adaptée.",
    "example": "Tu veux les mesures des entreprises de Limoges. Tu joins Mesure à Entreprise et filtres sur Entreprise.ville, puis tu récupères les mesures.",
    "steps": [
      {
        "label": "select(Mesure)",
        "detail": "cible"
      },
      {
        "label": "join(Entreprise)",
        "detail": "relier"
      },
      {
        "label": "where(ville == Limoges)",
        "detail": "sélectionner"
      },
      {
        "label": "scalars",
        "detail": "objets Mesure"
      }
    ],
    "trap": "Une jointure et une stratégie de chargement des relations répondent à deux besoins différents : filtrer ou préparer des objets liés.",
    "comparison": false
  },
  "or-prat": {
    "plain": "Un projet ORM propre garde ses modèles séparés de la logique métier et du code qui gère les sessions. Cela évite de répéter les détails de connexion dans tous les fichiers.",
    "why": "Un bloc transactionnel comme Session.begin() ou session.begin() aide à valider ou annuler un ensemble d'opérations. text() permet d'utiliser du SQL paramétré lorsque c'est nécessaire. Alembic garde un historique des changements du schéma.",
    "example": "Tu ajoutes une colonne ville au modèle Entreprise. La migration Alembic décrit le changement de table, et le service utilise ensuite le nouveau champ.",
    "steps": [
      {
        "label": "Modèle",
        "detail": "colonne ville"
      },
      {
        "label": "Migration",
        "detail": "évolution du schéma"
      },
      {
        "label": "Session",
        "detail": "transaction"
      },
      {
        "label": "Service",
        "detail": "lire/écrire ville"
      }
    ],
    "trap": "create_all() ne remplace pas un outil de migration pour faire évoluer une table existante.",
    "comparison": false
  },
  "ap-iface": {
    "plain": "Une API est un accord qui permet à deux logiciels de communiquer. Le client ne connaît pas tous les détails du serveur. Il sait quelles demandes il peut envoyer, sous quelle forme et quelles réponses attendre.",
    "why": "Dans une API web, l'accord peut indiquer les routes, les méthodes HTTP, les champs JSON et les erreurs possibles. Le serveur peut changer son code interne si son contrat avec les clients reste compatible.",
    "example": "Une application de prévention demande GET /entreprises/1. Le serveur lit l'entreprise et renvoie un JSON contenant par exemple son nom.",
    "steps": [
      {
        "label": "Client",
        "detail": "besoin de la fiche 1"
      },
      {
        "label": "Contrat API",
        "detail": "GET /entreprises/1"
      },
      {
        "label": "Serveur",
        "detail": "recherche"
      },
      {
        "label": "JSON",
        "detail": "nom de l'entreprise"
      }
    ],
    "trap": "Une API n'est pas une base de données. Elle contrôle l'accès aux données et les opérations disponibles.",
    "comparison": false
  },
  "ap-http": {
    "plain": "HTTP est un protocole, c'est-à-dire des règles de communication entre un client et un serveur. Le client formule une requête. Le serveur choisit une réponse avec un code de statut, des en-têtes et éventuellement des données.",
    "why": "L'URL désigne la ressource demandée ; la méthode décrit l'action souhaitée. HTTPS ajoute une couche de protection du transport grâce à TLS. Ce mécanisme fonctionne aussi entre deux programmes, sans interface graphique.",
    "example": "Ton navigateur ouvre localhost:8765 pour ton atelier. Il envoie une demande de page, le serveur local renvoie le fichier HTML.",
    "steps": [
      {
        "label": "Navigateur",
        "detail": "GET /"
      },
      {
        "label": "HTTP",
        "detail": "demande"
      },
      {
        "label": "Serveur",
        "detail": "cherche index.html"
      },
      {
        "label": "200 OK",
        "detail": "page reçue"
      }
    ],
    "trap": "Une erreur HTTP 404 signifie que le serveur répond, mais n'a pas trouvé la ressource demandée.",
    "comparison": false
  },
  "ap-methods": {
    "plain": "Une méthode HTTP indique l'intention. GET sert à lire ; POST soumet une demande qui peut créer quelque chose ; PUT remplace généralement une représentation à une URL connue ; PATCH décrit une modification partielle ; DELETE demande la suppression.",
    "why": "Une méthode safe est définie comme une opération de lecture, sans modification voulue de l'état. Une méthode idempotente est censée avoir le même effet attendu sur l'état si on la répète. Les codes de réponse peuvent changer.",
    "example": "DELETE /entreprises/1 peut donner 204 la première fois puis 404 la deuxième : la fiche reste absente, donc l'effet attendu est le même.",
    "steps": [
      {
        "label": "GET",
        "detail": "lire"
      },
      {
        "label": "POST",
        "detail": "créer/soumettre"
      },
      {
        "label": "PUT/PATCH",
        "detail": "modifier"
      },
      {
        "label": "DELETE",
        "detail": "supprimer"
      }
    ],
    "trap": "Idempotent ne signifie pas que les réponses ou les journaux sont identiques. Respecte aussi le contrat de chaque méthode.",
    "comparison": true
  },
  "ap-msg": {
    "plain": "Un message HTTP comporte plusieurs parties. Sa méthode et son URL constituent l'intention de la demande. Les headers sont des informations complémentaires, par exemple le format attendu ou un token. Le body contient éventuellement les données envoyées.",
    "why": "Une réponse comporte un statut (200, 201, 404…), des headers et parfois un body. Content-Type décrit le format envoyé, par exemple application/json. Accept indique les formats que le client sait recevoir.",
    "example": "Un client envoie POST /entreprises avec Content-Type: application/json et {\"nom\":\"Atelier A\"}. Le serveur répond 201 Created avec l'identifiant créé.",
    "steps": [
      {
        "label": "Méthode/URL",
        "detail": "POST /entreprises"
      },
      {
        "label": "Headers",
        "detail": "JSON"
      },
      {
        "label": "Body",
        "detail": "nom Atelier A"
      },
      {
        "label": "Réponse",
        "detail": "201 et id"
      }
    ],
    "trap": "Un body JSON correct peut être refusé si des champs obligatoires manquent ou si Content-Type est incorrect.",
    "comparison": false
  },
  "ap-state": {
    "plain": "Stateful signifie que le serveur garde un état lié à la conversation, par exemple une session associée à un identifiant. Stateless signifie que chaque requête contient les informations nécessaires pour être comprise sans dépendre d'un contexte conversationnel conservé côté serveur.",
    "why": "Un cookie est une information que le navigateur conserve et renvoie au serveur selon ses règles. Il peut transporter un identifiant de session ou d'autres informations. Stateless n'interdit pas la base de données : les ressources métier restent enregistrées.",
    "example": "Tu te connectes à une API. Une requête ultérieure porte un jeton permettant de vérifier ton identité. Un serveur stateless peut vérifier chaque demande sans retrouver une session conversationnelle locale.",
    "steps": [
      {
        "label": "Connexion",
        "detail": "obtenir un justificatif"
      },
      {
        "label": "Requête",
        "detail": "joindre le justificatif"
      },
      {
        "label": "Serveur",
        "detail": "vérifier l'identité"
      },
      {
        "label": "Réponse",
        "detail": "données autorisées"
      }
    ],
    "trap": "Stateless ne veut pas dire sans stockage ou sans connexion utilisateur. Cela décrit la dépendance de la requête au contexte de session serveur.",
    "comparison": false
  },
  "ap-checkout": {
    "plain": "Un achat en ligne est un ensemble d'étapes, pas une seule opération. Le client ajoute des produits au panier, demande le total puis soumet la commande. Chaque échange a son propre rôle.",
    "why": "Le serveur vérifie les quantités, prix et disponibilités au moment approprié, même si le navigateur a déjà affiché un total. Il doit éviter les commandes accidentellement dupliquées et ne confirmer que ce qui a réellement abouti.",
    "example": "Tu choisis deux produits à 15 €. Le serveur recalcule 30 €, crée la commande et retourne un identifiant. Le navigateur affiche ensuite la confirmation.",
    "steps": [
      {
        "label": "Panier",
        "detail": "2 produits"
      },
      {
        "label": "Contrôle serveur",
        "detail": "30 €"
      },
      {
        "label": "Commande",
        "detail": "enregistrement"
      },
      {
        "label": "Confirmation",
        "detail": "id de commande"
      }
    ],
    "trap": "Ne considère pas le prix envoyé par le navigateur comme forcément fiable ; la règle métier vit côté serveur.",
    "comparison": false
  },
  "ap-url": {
    "plain": "Une URL d'API est comme l'adresse d'une fiche ou d'une collection. /entreprises désigne une collection ; /entreprises/12 une entreprise précise. Les paramètres de requête ajoutent des critères tels que ?ville=Limoges.",
    "why": "Une route est le chemin prévu dans le serveur pour reconnaître une demande. Un identifiant ou un slug peut identifier une ressource. Plusieurs méthodes peuvent partager la même URL mais demander des actions différentes.",
    "example": "GET /entreprises/12 lit la fiche 12 ; DELETE /entreprises/12 demande de la supprimer, si tu es autorisée.",
    "steps": [
      {
        "label": "URL",
        "detail": "/entreprises/12"
      },
      {
        "label": "Route",
        "detail": "/entreprises/{id}"
      },
      {
        "label": "Paramètre",
        "detail": "id = 12"
      },
      {
        "label": "Handler",
        "detail": "traitement prévu"
      }
    ],
    "trap": "Le chemin de l'URL ne dit pas, à lui seul, si tu veux lire ou modifier : regarde aussi la méthode HTTP.",
    "comparison": false
  },
  "ap-err": {
    "plain": "Un bon serveur ne se contente pas de dire « ça ne marche pas ». Il utilise un statut HTTP qui indique la nature du problème et peut ajouter des détails compréhensibles. Le client sait alors comment réagir.",
    "why": "400 indique généralement une mauvaise demande, 401 un problème d'authentification, 403 un refus d'autorisation, 404 une ressource introuvable et 500 une erreur côté serveur. Les choix précis dépendent du contrat API.",
    "example": "Tu envoies un nouveau produit sans nom. Le serveur valide les champs et répond avec un statut adapté, par exemple 400, et une erreur expliquant quel champ manque.",
    "steps": [
      {
        "label": "POST",
        "detail": "nom absent"
      },
      {
        "label": "Validation",
        "detail": "champ obligatoire"
      },
      {
        "label": "Réponse",
        "detail": "400 + message"
      },
      {
        "label": "Client",
        "detail": "corriger le formulaire"
      }
    ],
    "trap": "Ne renvoie pas une erreur technique détaillée ou un secret interne dans une réponse publique.",
    "comparison": false
  },
  "ap-layers": {
    "plain": "Comme en santé au travail, les responsabilités sont séparées : l'accueil reçoit la demande, le professionnel applique les règles, et les archives conservent les informations. Une API peut utiliser une séparation comparable.",
    "why": "Le routeur reconnaît l'URL ; le contrôleur organise la demande et la réponse ; le service applique les règles métier ; le repository gère l'accès aux données. Le serializer ou DTO définit souvent les informations échangées. Les frameworks n'utilisent pas tous exactement les mêmes noms.",
    "example": "POST /entreprises : le contrôleur reçoit un JSON, le service vérifie que le nom est valable, le repository l'enregistre et le contrôleur renvoie 201.",
    "steps": [
      {
        "label": "Route",
        "detail": "POST /entreprises"
      },
      {
        "label": "Contrôleur",
        "detail": "requête/DTO"
      },
      {
        "label": "Service",
        "detail": "règles"
      },
      {
        "label": "Repository",
        "detail": "SQL/ORM"
      },
      {
        "label": "Réponse",
        "detail": "201"
      }
    ],
    "trap": "Une couche n'est pas forcément un serveur différent. Plusieurs fichiers peuvent tourner dans le même programme.",
    "comparison": false
  },
  "ap-auth": {
    "plain": "Authentifier veut dire vérifier qui tu es. Autoriser veut dire vérifier ce que tu as le droit de faire. Un jeton peut accompagner tes demandes pour prouver que tu as obtenu un droit d'accès valide.",
    "why": "Un JWT signé peut contenir des informations et être vérifié par le serveur. Il doit être contrôlé (signature, expiration, émetteur et autres critères adaptés). Un guard protège certaines routes. Un token n'est pas nécessairement chiffré.",
    "example": "Une infirmière se connecte et reçoit un jeton. Lors d'une demande de fiche, le serveur vérifie le jeton puis vérifie si elle a accès à cette fiche.",
    "steps": [
      {
        "label": "Connexion",
        "detail": "identité"
      },
      {
        "label": "Bearer token",
        "detail": "preuve présentée"
      },
      {
        "label": "Vérifications",
        "detail": "jeton valide"
      },
      {
        "label": "Permissions",
        "detail": "accès oui/non"
      }
    ],
    "trap": "Un jeton valide ne donne pas tous les droits. Les autorisations se vérifient à chaque demande pertinente.",
    "comparison": false
  },
  "ap-evol": {
    "plain": "Une API est souvent utilisée par des programmes que tu ne contrôles pas. Si tu renommes brusquement un champ ou changes une URL, tu peux casser ces clients. Il faut préparer les évolutions et annoncer les incompatibilités.",
    "why": "Une nouvelle version (par exemple /v2) peut exposer un nouveau contrat pendant que l'ancienne continue de fonctionner. Les redirections signalent une autre adresse ; certains statuts conservent la méthode et d'autres peuvent la changer.",
    "example": "Un ancien client attend \"nom\", tandis que la nouvelle interface souhaite \"raison_sociale\". Tu préserves le contrat v1 et proposes progressivement v2.",
    "steps": [
      {
        "label": "Client ancien",
        "detail": "v1"
      },
      {
        "label": "Compatibilité",
        "detail": "maintenir nom"
      },
      {
        "label": "Nouveau client",
        "detail": "v2"
      },
      {
        "label": "Retrait annoncé",
        "detail": "migration"
      }
    ],
    "trap": "Une redirection ne répare pas automatiquement une modification du format JSON. Le contrat porte aussi sur les données et le comportement.",
    "comparison": false
  },
  "ap-secu": {
    "plain": "Sécuriser une API ne se résume pas à mettre un mot de passe. HTTPS protège les données pendant le transport. Le serveur doit aussi vérifier les entrées, les identités et permissions, et limiter les abus.",
    "why": "CORS est une règle appliquée par le navigateur pour certains échanges entre origines. Les cookies peuvent avoir des protections comme HttpOnly, Secure et SameSite. Une limite de fréquence peut produire 429 lorsqu'il y a trop de requêtes.",
    "example": "Un formulaire envoie une demande à ton API. Le serveur contrôle les données, vérifie les droits, limite les appels excessifs et ne renvoie que les informations nécessaires.",
    "steps": [
      {
        "label": "HTTPS",
        "detail": "transport protégé"
      },
      {
        "label": "Contrôles",
        "detail": "identité et droits"
      },
      {
        "label": "Validation",
        "detail": "entrées acceptables"
      },
      {
        "label": "Limitation",
        "detail": "éviter les abus"
      }
    ],
    "trap": "CORS n'est pas un système complet d'authentification : un client qui n'est pas un navigateur peut envoyer des demandes directement.",
    "comparison": false
  },
  "ap-cache": {
    "plain": "Un cache est une copie temporaire d'un résultat pour éviter de refaire constamment le même travail. Si la donnée n'a pas changé, le serveur et le navigateur peuvent économiser du temps et du transfert.",
    "why": "Un ETag est une étiquette qui représente une version d'une réponse. Le client peut renvoyer cette étiquette avec If-None-Match. Si la représentation est toujours valable, le serveur répond 304 et le client réutilise sa copie.",
    "example": "Tu consultes une liste de produits. Lors d'une nouvelle consultation, le navigateur envoie son ETag ; si rien n'a changé, il conserve la liste déjà reçue.",
    "steps": [
      {
        "label": "200",
        "detail": "liste + ETag"
      },
      {
        "label": "Client",
        "detail": "conserve la copie"
      },
      {
        "label": "If-None-Match",
        "detail": "comparer"
      },
      {
        "label": "304",
        "detail": "réutiliser ; sinon nouvelle liste"
      }
    ],
    "trap": "Un cache mal configuré peut servir des données trop anciennes ou privées. Il faut décider ce qui est cacheable et pour combien de temps.",
    "comparison": false
  },
  "me-paquets": {
    "plain": "Un paquet installable est une boîte à outils préparée par d'autres développeurs. Au lieu de programmer seule toutes les opérations de tableaux, tu peux installer pandas et utiliser les fonctions qu'il fournit.",
    "why": "PyPI est un catalogue de distributions Python. pip permet de les installer dans l'environnement de l'interpréteur choisi. import permet ensuite d'accéder au module. Le nom à installer et celui à importer sont parfois différents.",
    "example": "Tu écris python -m pip install pandas, puis dans ton fichier import pandas as pd. Tu peux maintenant lire des CSV avec pd.read_csv.",
    "steps": [
      {
        "label": "PyPI",
        "detail": "distribution pandas"
      },
      {
        "label": "pip",
        "detail": "installation"
      },
      {
        "label": "Environnement Python",
        "detail": "fichiers installés"
      },
      {
        "label": "import pandas",
        "detail": "utilisation"
      }
    ],
    "trap": "Installer n'est pas importer. Et installer dans un autre environnement ne rend pas le paquet accessible à ton projet actuel.",
    "comparison": false
  },
  "me-venv-why": {
    "plain": "Imagine que chaque projet possède sa propre trousse. Le projet A a besoin d'une version de pandas ; le projet B en veut une autre. Le venv crée une zone isolée de paquets pour éviter de mélanger leurs dépendances.",
    "why": "Un environnement virtuel utilise une installation Python de base et possède ses propres bibliothèques. Il ne constitue pas un système d'exploitation séparé et ne protège pas de tout. Il aide à reproduire le fonctionnement d'un projet.",
    "example": "MediShop peut utiliser Django, et ton atelier data pandas. Tu gardes deux venv différents pour éviter les conflits de versions.",
    "steps": [
      {
        "label": "Python installé",
        "detail": "base"
      },
      {
        "label": ".venv MediShop",
        "detail": "Django"
      },
      {
        "label": ".venv Data",
        "detail": "pandas"
      },
      {
        "label": "Chaque projet",
        "detail": "dépendances séparées"
      }
    ],
    "trap": "Le venv n'est pas un fichier de code. Il ne doit normalement pas être versionné dans Git.",
    "comparison": true
  },
  "me-venv-how": {
    "plain": "Le venv est créé une seule fois dans le dossier du projet. L'activer modifie surtout le PATH du terminal, pour que python et pip désignent ceux de ce venv. Tu installes ensuite les bibliothèques nécessaires.",
    "why": "requirements.txt est une liste de dépendances, souvent avec leurs versions. Un autre ordinateur peut recréer un environnement, l'activer, puis installer les dépendances avec python -m pip install -r requirements.txt.",
    "example": "Dans PowerShell : python -m venv .venv ; .venv\\Scripts\\Activate.ps1 ; python -m pip install pandas ; python -m pip freeze > requirements.txt.",
    "steps": [
      {
        "label": "Créer .venv",
        "detail": "isolation"
      },
      {
        "label": "Activer",
        "detail": "choisir Python"
      },
      {
        "label": "Installer",
        "detail": "pandas"
      },
      {
        "label": "Figer",
        "detail": "requirements.txt"
      }
    ],
    "trap": "Si PowerShell refuse l'activation, tu peux appeler directement .venv\\Scripts\\python.exe. N'abaisse pas globalement la sécurité pour résoudre ce problème.",
    "comparison": false
  },
  "me-venv-cas": {
    "plain": "Le venv est utile pour un projet Python qui utilise des bibliothèques : un cours pandas, une API Django ou un script SQLAlchemy. Même un petit exercice peut en profiter, mais un simple script sans dépendance externe n'en a pas absolument besoin.",
    "why": "Un venv est lié à une machine et à une installation de Python. Pour transporter un projet, partage plutôt le code et son requirements.txt. Docker peut aller plus loin en emballant également des éléments de l'environnement système.",
    "example": "Ton atelier de révision utilise Python standard pour servir les fichiers, tandis que son moteur Python interactif vit dans le navigateur. Il n'a pas besoin de mettre pandas dans ton venv Windows.",
    "steps": [
      {
        "label": "Atelier",
        "detail": "serveur standard"
      },
      {
        "label": "Navigateur",
        "detail": "moteur embarqué"
      },
      {
        "label": "Autre projet Django",
        "detail": ".venv dédié"
      },
      {
        "label": "requirements",
        "detail": "environnement reproductible"
      }
    ],
    "trap": "Un environnement virtuel actif ne suffit pas si VS Code utilise encore un autre interpréteur. Vérifie le Python sélectionné.",
    "comparison": true
  },
  "me-arch-why": {
    "plain": "L'architecture logicielle, c'est le plan d'organisation du programme. Une petite application peut avoir un seul fichier, mais quand elle grandit, il devient utile de ranger le code selon les responsabilités. Tu dois pouvoir retrouver facilement où une règle est appliquée.",
    "why": "Architecture et paradigme sont différents : l'architecture organise les pièces du projet ; le paradigme décrit la façon de penser et d'écrire le code à l'intérieur de ces pièces. Un design pattern apporte une solution réutilisable à un problème précis.",
    "example": "Dans PréventIA, tu sépares l'écran de saisie d'une mesure, le calcul du résultat et l'enregistrement. Si tu modifies l'écran, le calcul n'a pas forcément besoin d'être réécrit.",
    "steps": [
      {
        "label": "Besoin",
        "detail": "afficher une mesure"
      },
      {
        "label": "Interface",
        "detail": "saisir"
      },
      {
        "label": "Service",
        "detail": "calculer"
      },
      {
        "label": "Données",
        "detail": "enregistrer"
      }
    ],
    "trap": "Multiplier les dossiers n'est pas forcément une bonne architecture. Une pièce séparée doit avoir une raison d'exister.",
    "comparison": false
  },
  "me-arch-layers": {
    "plain": "Imagine une équipe dont chaque personne a une mission. L'interface accueille la demande, le métier détermine ce qu'il faut faire, et la couche de données range ou retrouve les informations. Une fonction n'a pas besoin de connaître les détails des autres si elles respectent un contrat.",
    "why": "Cela rend le code plus facile à changer et à tester. Si tu remplaces SQLite par PostgreSQL, tu souhaites idéalement conserver les règles de calcul. Si tu changes l'écran, tu veux aussi conserver ton service métier.",
    "example": "Le formulaire saisit prix et quantité. Le service calcule le total. Le repository enregistre la commande. L'interface affiche la réponse.",
    "steps": [
      {
        "label": "Interface",
        "detail": "3 × 10 €"
      },
      {
        "label": "Service",
        "detail": "calcule 30 €"
      },
      {
        "label": "Repository",
        "detail": "enregistre"
      },
      {
        "label": "Interface",
        "detail": "affiche 30 €"
      }
    ],
    "trap": "Le service métier ne devrait pas dépendre de détails de couleur d'écran ou de boutons. Une couche trop mélangée rend les changements difficiles.",
    "comparison": false
  },
  "me-arch-mvc": {
    "plain": "Ces acronymes sont trois façons de séparer l'affichage, les données et le code qui les coordonne. Model signifie modèle de données et de logique, View représente ce que voit l'utilisateur. En MVC, le Controller traite les actions de l'utilisateur et coordonne le modèle et la vue, selon les variantes.",
    "why": "En MVP, un Presenter joue souvent le rôle d'intermédiaire et pilote une vue plus passive. En MVVM, un ViewModel expose un état et des commandes auxquels la vue peut se lier. Le choix dépend du framework et des besoins d'interface.",
    "example": "L'utilisateur clique sur « enregistrer ». En MVC, le contrôleur transmet au modèle. En MVVM, le ViewModel expose une commande d'enregistrement et l'état de réussite, que la vue reflète.",
    "steps": [
      {
        "label": "Vue",
        "detail": "clic"
      },
      {
        "label": "Coordinateur",
        "detail": "Controller, Presenter ou ViewModel"
      },
      {
        "label": "Modèle",
        "detail": "règle et données"
      },
      {
        "label": "Vue",
        "detail": "résultat présenté"
      }
    ],
    "trap": "Ces familles ne sont pas trois couches supplémentaires obligatoires. Elles décrivent différentes façons de coordonner l'interface.",
    "comparison": false
  },
  "me-arch-tree": {
    "plain": "L'arborescence est le plan de rangement des fichiers, comme des dossiers professionnels avec des sous-dossiers. main.py est souvent le point de départ. Les modules contiennent du code réutilisable. services/ rassemble souvent les règles métier. models/ décrit les données et tests/ vérifie les comportements.",
    "why": "__init__.py est utilisé dans les packages Python classiques ; il peut être vide ou organiser leurs imports. Une importation donne accès au code d'un autre module. Le .venv contient les outils installés pour ce projet, et requirements.txt décrit les dépendances.",
    "example": "Dans ton atelier, index.html décrit l'écran, app.js les actions, cours.js le contenu, et lancer.py démarre le serveur. Dans une application Python, main.py peut importer services/calcul.py de manière comparable.",
    "steps": [
      {
        "label": "main.py",
        "detail": "démarrage"
      },
      {
        "label": "import services.calcul",
        "detail": "retrouver le module"
      },
      {
        "label": "Fonction",
        "detail": "appliquer une règle"
      },
      {
        "label": "Retour",
        "detail": "résultat à utiliser"
      }
    ],
    "trap": "Les noms de dossiers aident à comprendre le projet, mais ils n'imposent pas automatiquement un comportement à Python.",
    "comparison": false
  },
  "me-arch-logic": {
    "plain": "Une fonction pure ressemble à une calculatrice : avec les mêmes entrées, elle donne toujours la même sortie, sans modifier quelque chose à l'extérieur. Elle a besoin de recevoir ses données en arguments, et renvoie le résultat grâce à return.",
    "why": "L'affichage, les modifications de fichiers et les opérations sur une base sont des effets de bord. On ne doit pas les supprimer partout, mais les isoler quand c'est possible. Un test unitaire peut appeler la fonction pure et comparer son résultat à celui attendu.",
    "example": "total(3,10) renvoie 30. Un test assert total(3,10) == 30 est simple. Une autre fonction choisit ensuite d'enregistrer ce total dans la base.",
    "steps": [
      {
        "label": "Entrées",
        "detail": "3 et 10"
      },
      {
        "label": "Fonction pure",
        "detail": "multiplication"
      },
      {
        "label": "return 30",
        "detail": "résultat"
      },
      {
        "label": "Test",
        "detail": "assert 30 == 30"
      }
    ],
    "trap": "Une fonction qui lit l'heure actuelle ou modifie une liste extérieure n'est pas pure, même si elle utilise return.",
    "comparison": false
  },
  "me-arch-chrono": {
    "plain": "Ne commence pas forcément par écrire toute l'application. Commence par formuler le problème et un exemple concret : qu'est-ce qui entre et qu'est-ce qui doit sortir ? Écris d'abord une version petite et utile, puis ajoute progressivement les autres pièces.",
    "why": "Pour chaque fonction, pense aussi aux cas limites : donnée vide, zéro, doublon ou erreur. Les tests t'aident à vérifier que les règles restent correctes. Tu peux ensuite relier l'interface et les données, puis améliorer le code.",
    "example": "Pour MediShop : définir comment calculer le total d'une commande, tester, créer les modèles et les routes nécessaires, puis afficher la commande sur une page.",
    "steps": [
      {
        "label": "Besoin",
        "detail": "calcul de commande"
      },
      {
        "label": "Exemple et cas limites",
        "detail": ""
      },
      {
        "label": "Fonction + tests",
        "detail": ""
      },
      {
        "label": "API/Bdd",
        "detail": "intégrer"
      },
      {
        "label": "Interface",
        "detail": "essayer"
      }
    ],
    "trap": "Cette chronologie est une méthode possible, pas une loi : on peut revenir en arrière lorsque l'on découvre un nouveau besoin.",
    "comparison": false
  },
  "me-git": {
    "plain": "Git est un système qui conserve l'historique de tes fichiers. Tu peux déplacer les changements choisis vers une zone de préparation, puis créer une sauvegarde nommée (commit). Si tout est local, Git fonctionne même sans Internet.",
    "why": "git add prépare des modifications pour le prochain commit. git commit enregistre un état dans l'historique local. git push envoie les commits vers un dépôt distant configuré. git status indique où tu en es.",
    "example": "Tu corriges un exercice Python. git add exercice.py prépare la correction, git commit -m \"Corrige exercice\" crée un point d'historique, puis git push l'envoie sur GitHub.",
    "steps": [
      {
        "label": "Fichier modifié",
        "detail": ""
      },
      {
        "label": "git add",
        "detail": "sélection"
      },
      {
        "label": "git commit",
        "detail": "historique local"
      },
      {
        "label": "git push",
        "detail": "dépôt distant"
      }
    ],
    "trap": "Un commit ne signifie pas que GitHub l'a reçu. Et .gitignore n'efface pas un fichier déjà suivi.",
    "comparison": false
  },
  "me-github": {
    "plain": "GitHub héberge des dépôts Git sur Internet. Cela permet de retrouver tes commits sur plusieurs machines, de partager du code, et de travailler avec quelqu'un d'autre sans s'échanger des ZIP à chaque modification.",
    "why": "Une branche est un historique de travail qui peut évoluer indépendamment. Une pull request propose de fusionner des changements et peut permettre une relecture. git pull récupère et intègre des changements distants selon sa configuration.",
    "example": "Tu as un dépôt de TP sur GitHub. Tu clones le dépôt sur ton PC, corriges le fichier, commit puis push. Ton professeur retrouve la nouvelle version au même endroit.",
    "steps": [
      {
        "label": "GitHub",
        "detail": "dépôt distant"
      },
      {
        "label": "clone/pull",
        "detail": "copie locale"
      },
      {
        "label": "Modifications + commit",
        "detail": ""
      },
      {
        "label": "push",
        "detail": "publier les commits"
      }
    ],
    "trap": "GitHub et Git ne sont pas la même chose. Git fonctionne localement ; GitHub est un service d'hébergement et de collaboration.",
    "comparison": false
  },
  "me-editeurs": {
    "plain": "VS Code est un éditeur qui te permet d'écrire et organiser les fichiers. Le terminal exécute des commandes. Python est le programme qui exécute ton code. Ce sont trois outils qui coopèrent, mais chacun a un rôle différent.",
    "why": "Jupyter utilise un noyau (kernel) qui exécute les cellules et mémorise temporairement les variables. Tu peux lancer une cellule seule, mais les résultats dépendent de ce qui a déjà été exécuté. VS Code peut aussi utiliser des notebooks.",
    "example": "Tu ouvres exercice.py dans VS Code, tu sélectionnes le bon Python, puis tu exécutes python exercice.py dans le terminal. Le résultat apparaît dans le terminal.",
    "steps": [
      {
        "label": "VS Code",
        "detail": "écrire"
      },
      {
        "label": "Terminal",
        "detail": "commande"
      },
      {
        "label": "Interpréteur",
        "detail": "exécuter"
      },
      {
        "label": "Terminal",
        "detail": "afficher"
      }
    ],
    "trap": "Le bouton Play et la commande du terminal peuvent utiliser des interpréteurs différents. Vérifie le venv sélectionné.",
    "comparison": false
  },
  "me-bdd": {
    "plain": "PostgreSQL est un moteur de base de données qui fonctionne généralement dans un processus serveur. pgAdmin est un outil pour administrer ce serveur et lui envoyer du SQL. Ce n'est pas pgAdmin qui stocke ou traite lui-même toutes les données du serveur.",
    "why": "Comme pour une API, il faut une adresse, un port et une authentification adaptée pour se connecter. Python peut aussi parler à PostgreSQL via un pilote, directement ou avec un ORM. SQLite fonctionne différemment, souvent dans le processus du programme et un fichier.",
    "example": "Tu ouvres pgAdmin, te connectes au serveur PostgreSQL et lances SELECT * FROM entreprise. Le serveur lit la table et renvoie un résultat que pgAdmin affiche.",
    "steps": [
      {
        "label": "pgAdmin ou Python",
        "detail": "client"
      },
      {
        "label": "Connexion",
        "detail": "hôte/port"
      },
      {
        "label": "PostgreSQL",
        "detail": "requête SQL"
      },
      {
        "label": "Résultat",
        "detail": "affichage"
      }
    ],
    "trap": "Fermer pgAdmin ne signifie pas forcément arrêter PostgreSQL. Vérifie le service serveur si la connexion échoue.",
    "comparison": false
  },
  "me-libs": {
    "plain": "Une bibliothèque est une collection d'outils que tu peux appeler dans ton code. NumPy est efficace pour les tableaux numériques ; pandas facilite les tableaux de données ; scikit-learn propose des méthodes d'apprentissage et d'évaluation de modèles.",
    "why": "Ces outils peuvent coopérer. Tu prépares les données avec pandas, présentes les variables numériques sous une forme compatible avec le modèle, entraînes sur une partie des données et vérifies les résultats sur une partie séparée.",
    "example": "Tu crées un jeu fictif permettant de prédire une catégorie à partir de caractéristiques. Tu nettoies le CSV, prépares les entrées, entraînes un modèle puis mesures ses performances sur des données de test.",
    "steps": [
      {
        "label": "CSV",
        "detail": "données"
      },
      {
        "label": "pandas/NumPy",
        "detail": "préparer"
      },
      {
        "label": "scikit-learn",
        "detail": "entraîner"
      },
      {
        "label": "Test séparé",
        "detail": "évaluer"
      }
    ],
    "trap": "Ne juge pas un modèle seulement sur les données qui ont servi à l'entraîner. Une bonne évaluation demande des données distinctes.",
    "comparison": false
  },
  "me-frameworks": {
    "plain": "Un framework est un cadre de construction qui prévoit une organisation et des mécanismes pour exécuter ton code. Une bibliothèque t'offre plutôt des outils que tu appelles. En pratique, ces termes se recoupent parfois.",
    "why": "Django est un framework web Python complet ; FastAPI et Flask sont des cadres web Python. React est une bibliothèque d'interface JavaScript. Node.js est un environnement d'exécution de JavaScript hors du navigateur, pas un framework web en lui-même.",
    "example": "MediShop peut utiliser Django pour recevoir une requête, retrouver un produit et renvoyer une page. Une autre application peut utiliser React pour l'écran et FastAPI pour l'API.",
    "steps": [
      {
        "label": "Navigateur",
        "detail": "React ou HTML"
      },
      {
        "label": "HTTP",
        "detail": "demande"
      },
      {
        "label": "Django/FastAPI/Flask",
        "detail": "serveur web"
      },
      {
        "label": "Données",
        "detail": "modèle et base"
      }
    ],
    "trap": "Ne compare pas React et PostgreSQL comme deux solutions au même besoin : l'un construit l'interface, l'autre stocke les données.",
    "comparison": false
  },
  "me-postman": {
    "plain": "Postman et curl permettent d'envoyer une requête HTTP sans créer un écran. C'est pratique pour vérifier d'abord que le serveur répond correctement. Swagger UI peut proposer une interface de test à partir d'une description OpenAPI du contrat de l'API.",
    "why": "Docker répond à un autre besoin : emballer et lancer un environnement d'application de manière reproductible. Il ne remplace ni Postman ni le contrat API, et il n'est pas obligatoire pour tester un serveur local.",
    "example": "Tu lances une API localement. Dans Postman, tu fais GET /entreprises, observes 200 et le JSON. Si c'est correct, tu construis ensuite l'écran qui utilisera cette route.",
    "steps": [
      {
        "label": "API lancée",
        "detail": "localhost"
      },
      {
        "label": "Postman/curl",
        "detail": "GET"
      },
      {
        "label": "Réponse",
        "detail": "statut et JSON"
      },
      {
        "label": "Vérification",
        "detail": "contrat respecté"
      }
    ],
    "trap": "Postman n'exécute pas ton code serveur : il lui envoie des requêtes. Le serveur doit être accessible.",
    "comparison": false
  },
  "me-global": {
    "plain": "Une application est un ensemble de pièces qui se passent des informations. Le navigateur affiche l'interface. L'API reçoit des demandes. Le service applique des règles métier. L'ORM peut traduire des opérations en SQL. La base conserve les données.",
    "why": "Le terminal sert à lancer des programmes ; Git conserve leur historique ; Docker est une façon de déployer l'environnement ; les tests vérifient les comportements. Ces outils soutiennent le développement, mais ne sont pas tous sur le chemin d'une requête utilisateur.",
    "example": "Tu recherches une entreprise : le navigateur envoie une demande GET ; l'API appelle le service, qui utilise l'ORM pour chercher en base ; le résultat remonte jusqu'à l'écran.",
    "steps": [
      {
        "label": "Interface",
        "detail": "rechercher"
      },
      {
        "label": "HTTP/API",
        "detail": "transmettre"
      },
      {
        "label": "Service",
        "detail": "décider"
      },
      {
        "label": "ORM + BDD",
        "detail": "lire"
      },
      {
        "label": "Retour JSON",
        "detail": "afficher"
      }
    ],
    "trap": "Ton atelier est un cas plus simple : le serveur Python distribue les fichiers, tandis que JavaScript et les moteurs embarqués réalisent l'essentiel des activités dans le navigateur.",
    "comparison": false
  },
  "me-dk-why": {
    "plain": "Docker aide à résoudre le problème « ça fonctionne chez moi mais pas chez toi ». Il permet d'emballer une application avec ses dépendances et certains éléments de son environnement système. Le conteneur utilise le noyau d'un système compatible, il n'est pas une machine virtuelle autonome complète.",
    "why": "Le Dockerfile décrit la construction de l'image. Une image peut être distribuée et utilisée pour démarrer des conteneurs. Cela réduit les différences d'environnement, mais il faut encore gérer les configurations, volumes, réseaux et secrets.",
    "example": "Une application nécessite Python et pandas. Tu construis une image contenant les dépendances voulues. Un autre ordinateur doté de Docker peut démarrer un conteneur de cette image.",
    "steps": [
      {
        "label": "Code + dépendances",
        "detail": ""
      },
      {
        "label": "Dockerfile",
        "detail": "recette"
      },
      {
        "label": "Image",
        "detail": "paquet construit"
      },
      {
        "label": "Conteneur",
        "detail": "programme lancé"
      }
    ],
    "trap": "Docker ne corrige pas les bugs du code et ne garantit pas une compatibilité universelle. Il rend le cadre d'exécution plus prévisible.",
    "comparison": false
  },
  "me-dk-base": {
    "plain": "Une image Docker ressemble à un modèle prêt à l'emploi. Un conteneur est un exemplaire lancé à partir de cette image. Tu peux lancer plusieurs conteneurs à partir de la même image, avec des paramètres différents.",
    "why": "Un registre est un catalogue où les images sont stockées et récupérables. docker build construit une image locale ; docker pull la récupère ; docker run lance un conteneur ; docker ps liste notamment les conteneurs en cours.",
    "example": "Tu possèdes une image de ton API. docker run la lance dans un conteneur. Tu peux en lancer un deuxième si les ports et autres ressources sont configurés sans conflit.",
    "steps": [
      {
        "label": "Dockerfile",
        "detail": "recette"
      },
      {
        "label": "docker build",
        "detail": "image atelier"
      },
      {
        "label": "docker run",
        "detail": "conteneur 1"
      },
      {
        "label": "docker run",
        "detail": "conteneur 2"
      }
    ],
    "trap": "Arrêter un conteneur ne supprime pas automatiquement l'image d'origine. Une image n'est pas un processus lancé.",
    "comparison": true
  },
  "me-dk-file": {
    "plain": "Le Dockerfile est la recette écrite pour fabriquer une image. FROM choisit une base, COPY copie des fichiers dans l'image, RUN lance des commandes pendant la construction (par exemple installer les paquets), et CMD fournit une commande par défaut au démarrage.",
    "why": "Les étapes de construction peuvent être mises en cache. Séparer la copie des dépendances de celle du code peut accélérer certaines reconstructions. Un .dockerignore évite d'envoyer des fichiers inutiles dans le contexte de build.",
    "example": "Une recette Python : FROM une image Python, COPY requirements.txt, RUN pip install -r requirements.txt, COPY le code, CMD pour lancer l'application.",
    "steps": [
      {
        "label": "FROM",
        "detail": "Python"
      },
      {
        "label": "COPY/RUN",
        "detail": "dépendances"
      },
      {
        "label": "COPY",
        "detail": "code"
      },
      {
        "label": "CMD",
        "detail": "lancement par défaut"
      }
    ],
    "trap": "RUN s'exécute au build ; CMD intervient normalement lorsque le conteneur démarre. Ne confonds pas les deux moments.",
    "comparison": false
  },
  "me-dk-data": {
    "plain": "Un conteneur est un environnement séparé. Pour parler au programme depuis ton ordinateur, tu peux publier un port. Pour conserver des données lorsque le conteneur est recréé, tu peux monter un volume. Les variables d'environnement donnent des réglages au programme.",
    "why": "Dans -p 8080:8000, 8080 est le port sur l'hôte et 8000 celui du conteneur. Un volume fournit un emplacement de stockage persistant. Une variable peut indiquer le nom d'une base, mais les secrets demandent des mécanismes adaptés.",
    "example": "Tu lances une API qui écoute sur 8000 dans le conteneur. Avec -p 8080:8000, l'adresse sur le PC peut être localhost:8080.",
    "steps": [
      {
        "label": "Navigateur",
        "detail": "localhost:8080"
      },
      {
        "label": "Port publié",
        "detail": "8080 vers 8000"
      },
      {
        "label": "API",
        "detail": "conteneur"
      },
      {
        "label": "Volume",
        "detail": "données conservées"
      }
    ],
    "trap": "Les données écrites uniquement dans la couche d'écriture du conteneur peuvent être perdues lorsqu'il est supprimé.",
    "comparison": false
  },
  "me-dk-compose": {
    "plain": "Docker Compose permet de décrire plusieurs services dans un fichier YAML commun. Plutôt que de lancer ton API, ta base et leurs connexions à la main avec de longues commandes, tu décris ce dont chaque service a besoin.",
    "why": "Le fichier compose.yaml peut décrire des images ou builds, ports, réseaux, variables et volumes. docker compose up démarre l'ensemble. Les services peuvent se joindre via le réseau Compose en utilisant leurs noms, selon la configuration.",
    "example": "MediShop a un service web et un service db PostgreSQL. Le web se connecte au nom db sur le réseau interne ; un volume conserve les données de db.",
    "steps": [
      {
        "label": "compose.yaml",
        "detail": "description"
      },
      {
        "label": "web",
        "detail": "API"
      },
      {
        "label": "db",
        "detail": "PostgreSQL via réseau"
      },
      {
        "label": "Volume",
        "detail": "garder les données"
      }
    ],
    "trap": "localhost dans le conteneur web désigne le conteneur web lui-même, et non le conteneur db.",
    "comparison": false
  },
  "me-k8s": {
    "plain": "Kubernetes organise beaucoup de conteneurs sur un ou plusieurs serveurs. Imagine une personne chargée de maintenir un nombre voulu de travailleurs disponibles : si l'un tombe, elle en lance un autre pour retrouver l'état prévu.",
    "why": "Un pod regroupe un ou plusieurs conteneurs qui partagent un contexte. Un Deployment peut demander plusieurs réplicas de pods et gérer leur évolution. Un Service fournit un accès réseau stable à un groupe de pods. Kubernetes rapproche l'état réel de l'état déclaré.",
    "example": "Tu déclares trois pods pour l'API. Si l'un s'arrête, le contrôleur peut en créer un autre. Le Service offre un point d'accès qui ne dépend pas de l'adresse d'un pod précis.",
    "steps": [
      {
        "label": "Deployment",
        "detail": "souhaite 3 pods"
      },
      {
        "label": "Pods",
        "detail": "3 exemplaires API"
      },
      {
        "label": "Service",
        "detail": "accès stable"
      },
      {
        "label": "Client",
        "detail": "utilise l'API"
      }
    ],
    "trap": "Docker Compose et Kubernetes ne répondent pas aux mêmes besoins de déploiement. Pour un petit projet local, Compose est souvent suffisant.",
    "comparison": false
  },
  "me-dk-prep": {
    "plain": "Pour découvrir Docker, commence par de petites réussites : voir si Docker fonctionne, lancer un petit conteneur, comprendre ce qui tourne, puis seulement construire ton image. Cela t'aide à isoler les problèmes au lieu de tout mélanger.",
    "why": "Les commandes de vérification distinguent le client Docker, le moteur qui doit être démarré, les images disponibles et les conteneurs. Les logs aident à comprendre l'arrêt d'un programme. Si un port est occupé, vérifie quel service l'utilise.",
    "example": "Tu demandes docker version, puis tu lances docker run hello-world, et enfin docker ps -a pour vérifier que le conteneur a existé et s'est terminé.",
    "steps": [
      {
        "label": "docker version",
        "detail": "client/moteur"
      },
      {
        "label": "docker run hello-world",
        "detail": "test"
      },
      {
        "label": "docker ps -a",
        "detail": "état"
      },
      {
        "label": "Logs",
        "detail": "comprendre les erreurs"
      }
    ],
    "trap": "Un conteneur qui s'arrête n'est pas toujours en erreur : un petit programme peut s'achever normalement.",
    "comparison": false
  },
  "dp-intro": {
    "plain": "Un design pattern est une manière éprouvée d'organiser plusieurs éléments de code pour résoudre un problème qui revient souvent. Ce n'est pas une commande ni un fichier à recopier. C'est un modèle d'idée, comme un protocole type que tu adaptes à la situation.",
    "why": "Par exemple, tu dois calculer un score dans plusieurs contextes. Plutôt que de remplir une fonction gigantesque de if, le pattern Strategy te suggère de séparer les méthodes de calcul et de les appeler selon le cas. Il existe des patrons de création, de structure et de comportement.",
    "example": "Dans PréventIA, tu peux avoir différents calculs selon le risque. Une stratégie Bruit et une stratégie TMS utilisent le même contrat « calculer », mais chacune applique ses règles fictives. Tu peux en ajouter une sans réécrire tous les autres calculs.",
    "steps": [
      {
        "label": "Problème",
        "detail": "plusieurs calculs"
      },
      {
        "label": "Patron Strategy",
        "detail": "séparer les méthodes"
      },
      {
        "label": "Adaptation",
        "detail": "Bruit / TMS"
      },
      {
        "label": "Code",
        "detail": "appeler la bonne stratégie"
      }
    ],
    "trap": "Une bibliothèque donne du code à utiliser ; un pattern donne une manière d'organiser le code. Et un pattern n'est utile que s'il simplifie un vrai problème.",
    "comparison": false
  },
  "dp-creation": {
    "plain": "Ces patterns concernent la façon de fabriquer des objets. Factory ressemble à un guichet qui fournit le bon objet selon la demande, sans exposer toutes les étapes de création. Builder permet de construire un objet complexe progressivement. Singleton cherche à garantir une seule instance dans un contexte donné.",
    "why": "Le besoin est de séparer la création du reste du code. On choisit Factory lorsque plusieurs objets peuvent répondre au même contrat ; Builder lorsque la construction a beaucoup d'options ou d'étapes ; Singleton seulement lorsqu'un exemplaire unique est réellement justifié.",
    "example": "Tu veux produire un rapport CSV ou PDF. Une Factory choisit le bon générateur. Un Builder prépare le titre et les sections d'un rapport. Un réglage partagé peut motiver un mécanisme d'instance unique, avec prudence.",
    "steps": [
      {
        "label": "Demande",
        "detail": "rapport PDF"
      },
      {
        "label": "Factory",
        "detail": "choisit le générateur"
      },
      {
        "label": "Builder si nécessaire",
        "detail": "sections"
      },
      {
        "label": "Objet final",
        "detail": "prêt à utiliser"
      }
    ],
    "trap": "Singleton peut introduire un état global difficile à tester. Une instance partagée explicitement peut parfois être plus simple.",
    "comparison": true
  },
  "dp-structure": {
    "plain": "Les patterns de structure aident les pièces existantes à se brancher les unes aux autres sans tout réécrire. Adapter traduit un contrat vers un autre, comme un adaptateur de prise. Decorator entoure un objet ou une fonction pour ajouter un comportement. Facade fournit un point d'entrée simple vers un ensemble complexe.",
    "why": "Tu choisis selon le besoin : incompatibilité d'interface (Adapter), ajout de comportement sans modifier la pièce d'origine (Decorator), ou simplification de l'accès à plusieurs composants (Facade).",
    "example": "Un ancien service renvoie un fichier CSV, mais ton application attend une liste d'objets : un adaptateur convertit. Un décorateur mesure le temps d'un calcul. Une façade pourrait proposer une seule méthode generer_rapport() qui coordonne plusieurs services.",
    "steps": [
      {
        "label": "Adapter",
        "detail": "traduire"
      },
      {
        "label": "Decorator",
        "detail": "enrichir"
      },
      {
        "label": "Facade",
        "detail": "simplifier"
      },
      {
        "label": "Client",
        "detail": "utilise un contrat adapté"
      }
    ],
    "trap": "Decorator dans le sens design pattern et les décorateurs Python avec @ sont liés par certaines idées, mais ne sont pas exactement la même notion.",
    "comparison": true
  },
  "dp-comportement": {
    "plain": "Les patterns de comportement organisent la manière dont des objets collaborent ou changent de comportement. Strategy permet de choisir une méthode interchangeable. Observer alerte les abonnés lorsqu'un événement survient. Iterator permet de parcourir des éléments sans connaître leur rangement interne.",
    "why": "Tu n'as pas à utiliser ces patrons tous ensemble. Strategy sert quand plusieurs règles existent ; Observer quand plusieurs personnes ou modules doivent réagir à un événement ; Iterator quand tu veux parcourir une collection à l'aide d'un contrat commun.",
    "example": "Une nouvelle mesure fictive est ajoutée : Observer peut prévenir un tableau de bord. Strategy sélectionne le bon calcul. Iterator sert à parcourir les entreprises sans se soucier de leur structure interne.",
    "steps": [
      {
        "label": "Mesure ajoutée",
        "detail": "événement"
      },
      {
        "label": "Observer",
        "detail": "avertit les abonnés"
      },
      {
        "label": "Strategy",
        "detail": "calcule selon le cas"
      },
      {
        "label": "Iterator",
        "detail": "parcourt les éléments"
      }
    ],
    "trap": "Ces trois patrons répondent à trois problèmes distincts. Un simple if ou une boucle peut être suffisant dans une petite application.",
    "comparison": true
  },
  "dp-archi": {
    "plain": "Un pattern d'architecture propose une organisation à une échelle plus grande que quelques classes, par exemple une séparation en couches ou une architecture événementielle. Un anti-pattern est une mauvaise solution qui paraît pratique au début mais crée des problèmes récurrents.",
    "why": "Des exemples d'anti-patterns sont le fichier gigantesque qui fait tout, les dépendances circulaires ou la duplication de règles métier. On essaie d'abord de comprendre le problème, puis d'améliorer le code progressivement. Il n'existe pas une seule architecture idéale.",
    "example": "Un fichier PreventIA contient HTML, accès base, calculs et gestion utilisateur. Tu extrais d'abord le calcul réutilisable dans un service séparé et le testes. Tu évites de réorganiser tout le projet d'un seul coup.",
    "steps": [
      {
        "label": "Code mélangé",
        "detail": "problème"
      },
      {
        "label": "Responsabilités",
        "detail": "identifier"
      },
      {
        "label": "Refactoring",
        "detail": "séparer une pièce"
      },
      {
        "label": "Tests",
        "detail": "vérifier le comportement"
      }
    ],
    "trap": "Utiliser beaucoup de patterns peut devenir un anti-pattern si la structure est plus difficile que le problème qu'elle résout.",
    "comparison": false
  },
  "ts-why": {
    "plain": "Un test automatisé est une petite vérification qui compare ce que le programme fait avec ce qu'il doit faire. Tu peux le relancer après chaque changement. C'est comme une liste de contrôle, répétable sans tout vérifier à la main.",
    "why": "La pyramide des tests est une idée générale : beaucoup de tests unitaires courts et isolés, des tests d'intégration pour les échanges entre pièces, et quelques tests de bout en bout pour les grands parcours. Les proportions dépendent du projet.",
    "example": "Pour MediShop, teste le calcul du total seul, puis l'enregistrement du total en base, puis une commande complète depuis l'interface.",
    "steps": [
      {
        "label": "Unitaire",
        "detail": "total seul"
      },
      {
        "label": "Intégration",
        "detail": "service + base"
      },
      {
        "label": "E2E",
        "detail": "navigateur jusqu'à la confirmation"
      }
    ],
    "trap": "Un test qui réussit ne prouve pas l'absence de tous les bugs. Il prouve que cette vérification précise passe.",
    "comparison": true
  },
  "ts-unit": {
    "plain": "Un test unitaire vérifie un petit comportement isolé. Il ne devrait pas avoir besoin de démarrer toute l'application si la règle à vérifier est indépendante. On fournit un exemple d'entrée puis on compare la réponse attendue.",
    "why": "La méthode Arrange, Act, Assert aide à structurer le test : préparer les données, appeler la fonction, vérifier le résultat. pytest permet notamment de lancer automatiquement les fonctions de test.",
    "example": "Arrange : prix=10, qté=3. Act : resultat=total(prix, quantité). Assert : assert resultat == 30. Tu peux ajouter le cas quantité=0.",
    "steps": [
      {
        "label": "Arrange",
        "detail": "données 10 et 3"
      },
      {
        "label": "Act",
        "detail": "appel total"
      },
      {
        "label": "Assert",
        "detail": "résultat == 30"
      },
      {
        "label": "Succès ou échec",
        "detail": "diagnostic"
      }
    ],
    "trap": "Un test ne doit pas répéter le code à vérifier pour calculer son attendu : il risquerait de reproduire la même erreur.",
    "comparison": false
  },
  "ts-integ": {
    "plain": "Un test d'intégration vérifie que plusieurs pièces travaillent correctement ensemble, par exemple le service métier et la base. Un test fonctionnel vérifie une fonctionnalité du point de vue du résultat. Un test de bout en bout couvre un parcours complet ; un test d'acceptation vérifie un besoin attendu.",
    "why": "Ces catégories peuvent se recouper. Tu choisis le niveau qui permet de détecter le problème avec le moins de complexité. Un test de base de données utilise idéalement des données isolées et fictives.",
    "example": "Tu testes l'ajout d'une entreprise via l'API puis sa lecture dans une base de test. Un parcours E2E clique plutôt sur l'écran et vérifie que la fiche apparaît.",
    "steps": [
      {
        "label": "API",
        "detail": "demander création"
      },
      {
        "label": "Service",
        "detail": "traiter"
      },
      {
        "label": "Base de test",
        "detail": "enregistrer"
      },
      {
        "label": "Lecture",
        "detail": "vérifier la fiche"
      }
    ],
    "trap": "Ne teste jamais une suppression ou une création automatisée sur une base de production par défaut.",
    "comparison": false
  },
  "ts-other": {
    "plain": "Les tests ne servent pas seulement à vérifier un résultat de calcul. Une régression est un comportement qui fonctionnait avant mais ne fonctionne plus après une modification. Les tests de performance mesurent la vitesse ou la capacité. Les tests de sécurité vérifient des protections.",
    "why": "La couverture mesure la part du code exécutée par les tests. Elle peut révéler des zones non vérifiées, mais ne dit pas si les assertions sont pertinentes. On doit choisir les tests en fonction des problèmes qui peuvent réellement arriver.",
    "example": "Tu changes une règle de commande : un test de régression vérifie l'ancien comportement attendu ; un test d'accès vérifie qu'un utilisateur non autorisé ne voit pas un dossier ; un test de charge mesure les délais.",
    "steps": [
      {
        "label": "Risque",
        "detail": "régression, accès ou lenteur"
      },
      {
        "label": "Test adapté",
        "detail": "scénario"
      },
      {
        "label": "Mesure",
        "detail": "résultat/temps"
      },
      {
        "label": "Correction",
        "detail": "nouveau test"
      }
    ],
    "trap": "100 % de couverture ne veut pas dire 100 % de correction. Un test peut exécuter une ligne sans vérifier son effet.",
    "comparison": false
  },
  "ts-tdd": {
    "plain": "TDD est une méthode qui commence par écrire un test décrivant un comportement attendu. Le test doit échouer au début, car le comportement n'existe pas encore. Tu écris le code minimal pour le faire passer, puis tu simplifies le code sans casser le test.",
    "why": "BDD décrit le comportement en termes de scénario métier, par exemple Given/When/Then (étant donné, quand, alors). L'intégration continue peut relancer automatiquement les tests lorsqu'on publie des changements sur un dépôt.",
    "example": "Tu veux total(3,10)==30. Écris d'abord le test ; il échoue. Ajoute la multiplication dans total ; il passe. Améliore ensuite le nom des variables et relance-le.",
    "steps": [
      {
        "label": "Rouge",
        "detail": "test échoue"
      },
      {
        "label": "Vert",
        "detail": "code minimal"
      },
      {
        "label": "Refactor",
        "detail": "améliorer"
      },
      {
        "label": "Tests",
        "detail": "vérifier à nouveau"
      }
    ],
    "trap": "Ne fais pas passer un test en supprimant simplement son assertion. Il doit continuer à vérifier le comportement attendu.",
    "comparison": false
  },
  "al-def": {
    "plain": "Un algorithme, c'est une suite d'étapes précises qui permet de résoudre un problème. Tu peux l'écrire en mots, avec un schéma ou dans un langage de programmation. Il existe avant même que tu connaisses Python.",
    "why": "Pour concevoir un algorithme, tu définis les entrées, les opérations et la sortie voulue. Tu t'assures que le traitement finit et qu'il donne une réponse correcte sur les cas prévus. Le code est une des façons d'exprimer cet algorithme.",
    "example": "Tu veux trouver le plus grand de trois nombres. Tu gardes le premier comme maximum provisoire et compares les deux suivants, en remplaçant le maximum si nécessaire.",
    "steps": [
      {
        "label": "Entrées",
        "detail": "8, 3, 12"
      },
      {
        "label": "Maximum provisoire",
        "detail": "8"
      },
      {
        "label": "Comparer 3 puis 12",
        "detail": ""
      },
      {
        "label": "Résultat",
        "detail": "12"
      }
    ],
    "trap": "Un algorithme correct ne se définit pas seulement par la réponse d'un exemple. Il doit fonctionner sur tous les cas pour lesquels il est prévu.",
    "comparison": false
  },
  "al-briques": {
    "plain": "Un programme peut être composé de trois briques fondamentales : la séquence fait les actions l'une après l'autre ; la condition choisit une branche ; la boucle répète certaines actions. On les combine pour exprimer des traitements plus complexes.",
    "why": "En Python, il faut faire attention à l'indentation pour indiquer où commence et finit le contenu d'une branche ou d'une boucle. La condition est une expression vraie ou fausse, et la boucle doit avoir une raison de s'arrêter.",
    "example": "Pour les nombres 1 à 5, tu avances un par un et affiches les pairs. Ce sont une boucle for, un test if et une action print.",
    "steps": [
      {
        "label": "Départ",
        "detail": "liste 1 à 5"
      },
      {
        "label": "Boucle",
        "detail": "parcours"
      },
      {
        "label": "Condition",
        "detail": "pair ?"
      },
      {
        "label": "Branche vraie",
        "detail": "affiche 2 puis 4"
      }
    ],
    "trap": "Une condition choisit une action ; une boucle répète. Elles peuvent être imbriquées.",
    "comparison": false
  },
  "al-complexite": {
    "plain": "La complexité mesure comment le coût d'un algorithme grandit quand la taille des données augmente. Elle ne donne pas un temps exact en secondes. Elle aide à comprendre pourquoi un programme rapide avec 10 lignes peut devenir lent avec un million.",
    "why": "O(1) décrit un coût borné indépendamment de n ; O(n) une croissance linéaire ; O(n²) une croissance généralement quadratique ; O(log n) une croissance logarithmique. Le coût réel dépend aussi de la machine, des opérations et des hypothèses.",
    "example": "Pour parcourir 100 éléments, une boucle fait environ 100 opérations simples. Deux boucles complètes imbriquées de 100 éléments font environ 10 000 paires.",
    "steps": [
      {
        "label": "n=10",
        "detail": "10 / 100 opérations"
      },
      {
        "label": "n=100",
        "detail": "100 / 10 000"
      },
      {
        "label": "Croissance",
        "detail": "linéaire / quadratique"
      },
      {
        "label": "Choisir",
        "detail": "mesurer et comparer"
      }
    ],
    "trap": "Deux boucles écrites l'une après l'autre ne font pas forcément O(n²) ; deux boucles imbriquées de taille n le peuvent.",
    "comparison": true
  },
  "al-recherche": {
    "plain": "Une recherche séquentielle lit les éléments un à un jusqu'à trouver ce qu'elle veut. Elle convient à une collection non triée. La dichotomie regarde au milieu d'une collection ordonnée, puis peut éliminer une moitié à chaque comparaison.",
    "why": "La dichotomie demande que les éléments soient triés selon le bon ordre et accessibles de manière adaptée. Elle réduit le nombre de comparaisons en divisant l'espace de recherche, mais cela ne rend pas gratuit le tri initial.",
    "example": "Tu cherches 7 dans [1,3,5,7,9]. Tu regardes 5 au milieu, gardes la moitié de droite et trouves 7.",
    "steps": [
      {
        "label": "Liste triée",
        "detail": "1,3,5,7,9"
      },
      {
        "label": "Milieu",
        "detail": "5, cible plus grande"
      },
      {
        "label": "Moitié droite",
        "detail": "7,9"
      },
      {
        "label": "Cible",
        "detail": "7"
      }
    ],
    "trap": "La recherche dichotomique peut donner un résultat incorrect si les données ne sont pas triées.",
    "comparison": false
  },
  "al-tri": {
    "plain": "Trier consiste à remettre des éléments dans un ordre défini : par prénom, date ou valeur. Un tri par sélection cherche le plus petit élément restant et le place successivement en première position disponible. Il est simple à comprendre mais n'est pas forcément le plus efficace.",
    "why": "En Python, sorted(...) construit une nouvelle liste triée ; liste.sort() modifie la liste. Une clé de tri permet de choisir ce qu'on compare, par exemple la colonne effectif ou la longueur d'un mot.",
    "example": "Tu as [5,2,8]. La sélection place d'abord 2 devant, puis 5, puis 8. Avec sorted([5,2,8]), tu obtiens le même ordre croissant.",
    "steps": [
      {
        "label": "5,2,8",
        "detail": "départ"
      },
      {
        "label": "Plus petit",
        "detail": "2"
      },
      {
        "label": "Restants",
        "detail": "5,8"
      },
      {
        "label": "Résultat",
        "detail": "2,5,8"
      }
    ],
    "trap": "sort() renvoie None en Python. Ne fais pas liste = liste.sort() si tu veux conserver la liste.",
    "comparison": false
  },
  "al-recursivite": {
    "plain": "Une fonction récursive s'appelle elle-même pour résoudre un problème plus petit. Imagine des boîtes dans des boîtes : tu ouvres une boîte, trouves une boîte plus petite et répètes jusqu'à ce qu'il n'y en ait plus.",
    "why": "Il faut un cas de base qui arrête les appels, et un pas récursif qui se rapproche de ce cas. Chaque appel attend souvent le résultat du suivant avant de retourner sa propre réponse. Une récursion trop profonde peut atteindre une limite.",
    "example": "Pour factorielle(3), tu écris 3 × factorielle(2), puis 2 × factorielle(1), et factorielle(1)=1. Ensuite les résultats remontent : 2 puis 6.",
    "steps": [
      {
        "label": "f(3)",
        "detail": "attend 3 × f(2)"
      },
      {
        "label": "f(2)",
        "detail": "attend 2 × f(1)"
      },
      {
        "label": "f(1)",
        "detail": "renvoie 1"
      },
      {
        "label": "Remontée",
        "detail": "2 puis 6"
      }
    ],
    "trap": "Sans cas de base atteint, la récursion ne se termine pas normalement. Une boucle peut parfois être plus adaptée.",
    "comparison": false
  },
  "al-structures": {
    "plain": "Une structure de données est une façon de ranger les informations afin de les retrouver ou modifier efficacement. Une liste garde un ordre ; un dictionnaire associe des clés à des valeurs ; un set représente des valeurs uniques.",
    "why": "Une pile suit le principe « dernier entré, premier sorti », comme une pile de dossiers. Une file suit « premier entré, premier sorti », comme une file d'attente. Le choix dépend de ce que tu fais le plus souvent.",
    "example": "Pour retrouver une entreprise par numéro, un dictionnaire {1:\"A\", 2:\"B\"} est pratique. Pour traiter les demandes dans l'ordre d'arrivée, une file est adaptée.",
    "steps": [
      {
        "label": "Besoin",
        "detail": "traiter les demandes"
      },
      {
        "label": "File",
        "detail": "A puis B puis C"
      },
      {
        "label": "Traiter A en premier",
        "detail": ""
      },
      {
        "label": "Restent",
        "detail": "B puis C"
      }
    ],
    "trap": "Ne choisis pas une liste par automatisme. Demande-toi si tu dois retrouver, trier, dédupliquer ou gérer l'ordre d'arrivée.",
    "comparison": false
  },
  "al-familles": {
    "plain": "Les familles d'algorithmes décrivent de grandes stratégies. Diviser pour régner découpe un problème en morceaux à résoudre. Un algorithme glouton choisit à chaque étape ce qui paraît le meilleur immédiatement. La programmation dynamique mémorise des sous-résultats réutilisables.",
    "why": "Le backtracking essaie une piste, revient en arrière si elle échoue, puis en teste une autre. Le choix de la stratégie dépend des propriétés du problème. Une solution gloutonne n'est pas forcément la meilleure globalement.",
    "example": "Pour trouver un chemin dans un petit labyrinthe fictif, tu peux essayer une direction, revenir si elle mène à une impasse, puis choisir une autre direction.",
    "steps": [
      {
        "label": "Départ",
        "detail": "plusieurs pistes"
      },
      {
        "label": "Choisir une piste",
        "detail": ""
      },
      {
        "label": "Impasse ? revenir",
        "detail": ""
      },
      {
        "label": "Nouvelle piste",
        "detail": "jusqu'à la sortie"
      }
    ],
    "trap": "Il ne suffit pas de nommer une stratégie pour résoudre le problème : il faut vérifier le résultat et les conditions de validité.",
    "comparison": false
  },
  "pa-def": {
    "plain": "Un paradigme est une façon de penser le code. Tu peux demander une suite d'actions, modéliser des objets, transformer des valeurs avec des fonctions ou décrire le résultat souhaité. Ces façons sont différentes mais peuvent toutes résoudre des problèmes.",
    "why": "L'architecture concerne l'organisation globale des pièces. Le paradigme concerne la manière d'écrire le comportement. Python accepte plusieurs styles : procédural, objet et fonctionnel notamment. Tu peux les combiner dans un même projet.",
    "example": "Dans une application, les entreprises sont des objets, le calcul du total est une fonction pure, et la requête SQL décrit les lignes souhaitées. Les trois paradigmes cohabitent.",
    "steps": [
      {
        "label": "Besoin",
        "detail": "calculer et afficher"
      },
      {
        "label": "Objet",
        "detail": "structurer les données"
      },
      {
        "label": "Fonction",
        "detail": "calculer"
      },
      {
        "label": "SQL déclaratif",
        "detail": "récupérer"
      }
    ],
    "trap": "Un langage n'impose pas toujours un seul paradigme. On choisit celui qui rend le problème le plus clair.",
    "comparison": false
  },
  "pa-proc": {
    "plain": "La programmation impérative décrit une suite d'ordres à exécuter. Tu peux modifier une variable, faire un test, répéter des étapes et produire un résultat. Le procédural organise ces ordres dans des fonctions ou procédures pour éviter la répétition.",
    "why": "Le programme évolue souvent à travers un état : par exemple le total commence à zéro, puis augmente à chaque ligne. Les fonctions aident à ranger les procédures, mais elles ne sont pas nécessairement pures.",
    "example": "Pour additionner trois quantités, total=0 puis une boucle for ajoute 2, 4 et 6 successivement. Le résultat est 12.",
    "steps": [
      {
        "label": "total=0",
        "detail": "état initial"
      },
      {
        "label": "Ajouter 2",
        "detail": "total 2"
      },
      {
        "label": "Ajouter 4",
        "detail": "total 6"
      },
      {
        "label": "Ajouter 6",
        "detail": "total 12"
      }
    ],
    "trap": "Une fonction en Python peut relever du style procédural et faire des effets de bord, même si sa définition commence par def.",
    "comparison": false
  },
  "pa-poo": {
    "plain": "La programmation orientée objet réunit des données et des comportements autour d'objets. Une entreprise est un objet qui possède un nom et un effectif. Un autre objet, une commande, possède des articles et sait par exemple donner un total.",
    "why": "L'encapsulation regroupe le comportement et les informations et peut contrôler les modifications. La composition assemble des objets qui se possèdent ou collaborent. L'héritage spécialise un type lorsqu'il existe une relation « est un » pertinente.",
    "example": "Une commande contient plusieurs lignes de commande. Chaque ligne a un prix et une quantité ; la commande sait calculer le total à partir de ces lignes.",
    "steps": [
      {
        "label": "Classe Commande",
        "detail": "plan"
      },
      {
        "label": "Objet commande",
        "detail": "liste de lignes"
      },
      {
        "label": "Méthode total",
        "detail": "somme"
      },
      {
        "label": "Résultat",
        "detail": "montant"
      }
    ],
    "trap": "Ne transforme pas systématiquement chaque fonction en classe. La POO est utile lorsqu'il y a des entités et comportements à organiser.",
    "comparison": false
  },
  "pa-fonc": {
    "plain": "Le style fonctionnel met l'accent sur les transformations de valeurs. Tu reçois des données, tu les filtres, tu les transformes puis tu produis un résultat. Lorsque les fonctions sont pures, il devient plus facile de prévoir leur comportement et de les tester.",
    "why": "map transforme les éléments ; filter sélectionne ceux qui répondent à un critère ; reduce combine les éléments en un résultat. En Python, les compréhensions de liste et sum peuvent souvent exprimer la même idée de façon lisible.",
    "example": "Tu pars de [1,2,3,4], gardes les pairs [2,4], doubles les valeurs [4,8] puis fais leur somme : 12.",
    "steps": [
      {
        "label": "Entrée",
        "detail": "1,2,3,4"
      },
      {
        "label": "filter",
        "detail": "2,4"
      },
      {
        "label": "map",
        "detail": "4,8"
      },
      {
        "label": "sum",
        "detail": "12"
      }
    ],
    "trap": "Ne confonds pas « fonctionnel » avec « utilise une fonction ». L'idée est notamment de composer des transformations et de limiter les effets de bord.",
    "comparison": false
  },
  "pa-decl": {
    "plain": "Le déclaratif décrit ce que tu veux obtenir, plutôt que chacune des étapes pour l'obtenir. SQL est un bon exemple : tu demandes les entreprises de Limoges, sans écrire une boucle qui traverse physiquement chaque ligne.",
    "why": "Le moteur ou le framework choisit comment réaliser la demande. Ce n'est pas magique : les instructions restent analysées et exécutées suivant des règles. En HTML, tu décris des éléments à afficher ; en SQL, les données recherchées.",
    "example": "SELECT nom FROM entreprise WHERE ville='Limoges' indique le résultat attendu. Le moteur peut choisir un index ou parcourir la table.",
    "steps": [
      {
        "label": "Déclaration",
        "detail": "SQL"
      },
      {
        "label": "Moteur",
        "detail": "interpréter"
      },
      {
        "label": "Plan",
        "detail": "choisir une stratégie"
      },
      {
        "label": "Résultat",
        "detail": "noms de Limoges"
      }
    ],
    "trap": "Déclaratif ne signifie pas que les performances sont toujours optimales. On peut inspecter le plan SQL et améliorer la requête.",
    "comparison": false
  },
  "pa-event": {
    "plain": "La programmation événementielle réagit à ce qui se produit : un clic, un message réseau ou un timer. Une fonction appelée handler est associée à un événement. L'asynchrone permet notamment de suspendre une opération pendant une attente et laisser d'autres tâches avancer.",
    "why": "async définit une coroutine en Python. await attend un objet compatible tout en permettant à la boucle d'événements de progresser si l'opération suspend. Cela ne transforme pas automatiquement un calcul CPU long en calcul parallèle.",
    "example": "Tu cliques sur « charger mes données ». Une requête réseau démarre ; pendant son attente, l'application peut traiter d'autres événements. Quand la réponse revient, l'écran est mis à jour.",
    "steps": [
      {
        "label": "Clic",
        "detail": "événement"
      },
      {
        "label": "Handler",
        "detail": "demande réseau"
      },
      {
        "label": "await",
        "detail": "attente non bloquante si opération adaptée"
      },
      {
        "label": "Reprise",
        "detail": "afficher les données"
      }
    ],
    "trap": "Asynchrone n'est pas synonyme de parallèle. Un gros calcul synchrone peut bloquer la boucle d'événements.",
    "comparison": false
  },
  "pa-choisir": {
    "plain": "Choisir un paradigme revient à choisir une manière claire d'exprimer une partie du problème. Tu n'as pas à décider au début que tout le projet sera objet ou fonctionnel. Tu peux adopter plusieurs styles selon les responsabilités.",
    "why": "Un service peut contenir des fonctions pures pour les règles de calcul, un ORM peut représenter les entités sous forme d'objets, SQL décrit les données recherchées et un écran réagit aux événements utilisateur. L'architecture relie ces parties.",
    "example": "Dans MediShop, les modèles Produit et Commande représentent les objets. Une fonction pure calcule le prix total ; une requête sélectionne les produits ; un clic déclenche une demande API.",
    "steps": [
      {
        "label": "Clic",
        "detail": "événementiel"
      },
      {
        "label": "API",
        "detail": "coordination procédurale"
      },
      {
        "label": "Modèles",
        "detail": "objet"
      },
      {
        "label": "Calcul",
        "detail": "fonctionnel"
      },
      {
        "label": "SQL",
        "detail": "déclaratif"
      }
    ],
    "trap": "Le meilleur style est celui qui rend le code compréhensible et testable dans son contexte, pas celui qui porte le nom le plus sophistiqué.",
    "comparison": false
  }
};
