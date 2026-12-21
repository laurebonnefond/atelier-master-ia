window.ENRICHISSEMENTS = {
  "py-intro": [
    {
      "pages": "3-8",
      "title": "Terminal, interpréteur et Jupyter",
      "explain": "Le terminal lance Python. Le script garde les instructions ; Jupyter garde des cellules que tu exécutes dans l'ordre choisi.",
      "example": "python bonjour.py / cellule Jupyter : 2 + 3",
      "result": "Le script affiche seulement sa sortie ; la cellule peut afficher 5 directement."
    }
  ],
  "py-var": [
    {
      "pages": "9-14",
      "title": "Affectation et copie",
      "explain": "Deux noms peuvent désigner le même objet mutable. Pour une liste simple, copy() crée un autre contenant.",
      "example": "a = [1]; b = a.copy(); b.append(2)",
      "result": "a vaut [1], b vaut [1, 2]."
    }
  ],
  "py-op": [
    {
      "pages": "15-18",
      "title": "Quotient et reste",
      "explain": "Imagine 17 objets distribués par paquets de 5. // compte les paquets complets, % compte le surplus.",
      "example": "17 // 5 ; 17 % 5",
      "result": "3 paquets, 2 objets restants."
    }
  ],
  "py-str": [
    {
      "pages": "19-26",
      "title": "Découper avec un pas",
      "explain": "Le premier indice est inclus, le dernier est exclu. Un pas négatif parcourt en sens inverse.",
      "example": "s = 'PYTHON'; s[1:5:2]; s[::-1]",
      "result": "'YH' ; 'NOHTYP'"
    }
  ],
  "py-loop": [
    {
      "pages": "27-32",
      "title": "if, elif et else",
      "explain": "Python teste les conditions de haut en bas et s'arrête au premier bloc vrai ; else est le dernier recours.",
      "example": "if n > 10: ... / elif n > 5: ... / else: ...",
      "result": "Avec n = 8, seul le bloc elif s'exécute."
    },
    {
      "pages": "32",
      "title": "input et TP1",
      "explain": "input() lit toujours du texte. Convertis-le avant les comparaisons numériques, par exemple pour calculer une médiane.",
      "example": "n = int(input('Nombre : '))",
      "result": "La saisie '12' devient l'entier 12."
    }
  ],
  "py-list": [
    {
      "pages": "34-38",
      "title": "Compréhension et ensemble",
      "explain": "La compréhension transforme ou sélectionne ; le set élimine les doublons et permet les comparaisons d'ensembles.",
      "example": "[n*2 for n in [1,2,3] if n>1] ; set([1,1,2])",
      "result": "[4, 6] ; {1, 2}"
    }
  ],
  "py-dict": [
    {
      "pages": "39-43",
      "title": "Dictionnaire et JSON",
      "explain": "Le dictionnaire est un objet Python ; JSON est du texte utilisable dans une API ou un fichier.",
      "example": "json.dumps({'ville':'Limoges'})",
      "result": "Le texte '{\"ville\": \"Limoges\"}', à relire avec json.loads."
    }
  ],
  "py-func": [
    {
      "pages": "45-50",
      "title": "Appel, print et return",
      "explain": "def prépare la fonction ; l'appel exécute son corps. return permet à une autre instruction de réutiliser le résultat.",
      "example": "def double(x): return x*2 ; y = double(5)",
      "result": "y vaut 10, même sans print()."
    }
  ],
  "py-mod": [
    {
      "pages": "51-56",
      "title": "Import et point d'entrée",
      "explain": "Il est possible d'importer des fonctions sans lancer leur démonstration ; le garde __main__ sépare les deux usages.",
      "example": "from outils import surface",
      "result": "Les définitions sont chargées, le bloc protégé ne se lance pas."
    }
  ],
  "py-class": [
    {
      "pages": "57-61",
      "title": "Composition ou héritage",
      "explain": "Composition : un objet contient un autre objet. Héritage : une classe est une spécialisation d'une autre.",
      "example": "Repertoire contient des Contact ; ContactPro hérite de Contact",
      "result": "« a un » contre « est un »."
    }
  ],
  "py-numpy": [
    {
      "pages": "63-65",
      "title": "Forme et indexation",
      "explain": "Un tableau 2D a des lignes puis des colonnes. reshape change la forme sans changer le nombre de valeurs.",
      "example": "np.arange(6).reshape(2,3)[1,2]",
      "result": "5 (deuxième ligne, troisième colonne)."
    }
  ],
  "py-pandas": [
    {
      "pages": "66-73",
      "title": "Series et DataFrame",
      "explain": "Une Series correspond à une colonne avec son index ; un DataFrame est une table de plusieurs colonnes.",
      "example": "df['ville'] ; df[['ville','age']]",
      "result": "Une Series ; un DataFrame à deux colonnes."
    },
    {
      "pages": "73",
      "title": "TP2 : fréquences, quantiles et positions",
      "explain": "value_counts compte les occurrences ; quantile(0.5) calcule la médiane ; idxmax donne l'étiquette de l'index du maximum. isin repère les éléments communs ; strip retire les espaces aux extrémités.",
      "example": "s = pd.Series([0,5,5,10]); s.value_counts(); s.quantile(.5); s.eq(0)",
      "result": "5 apparaît deux fois ; médiane 5 ; masque True, False, False, False."
    },
    {
      "pages": "71-73",
      "title": "TP3 : auto-jointures et exclusions",
      "explain": "merge peut joindre un DataFrame à lui-même ; duplicated repère les répétitions. Pour l'équivalent de NOT IN, inverse un masque isin ; examine à part les valeurs manquantes.",
      "example": "df[~df['id'].isin(ids)] ; df.merge(df, on='ville')",
      "result": "Lignes dont l'id n'est pas dans la liste ; paires de lignes de même ville."
    }
  ],
  "py-iface": [
    {
      "pages": "75-77",
      "title": "Contrat et implémentation",
      "explain": "Une fonction peut changer ses calculs internes sans changer ses paramètres ni son type de retour.",
      "example": "calculer_total(prix, quantite)",
      "result": "L'appelant reçoit le total sans connaître le calcul interne."
    }
  ],
  "py-sock": [
    {
      "pages": "78-88",
      "title": "TCP, connexions et threads",
      "explain": "Le serveur écoute ; accept crée une socket dédiée à la connexion. Un thread traite ce client pendant que le serveur accepte le suivant.",
      "example": "socket.create_server(...); conn, addr = serveur.accept(); Thread(target=gerer_client, args=(conn,)).start()",
      "result": "Un serveur d'écoute, une connexion par client."
    },
    {
      "pages": "82-88",
      "title": "Démo : timeout, entrée et fermeture",
      "explain": "settimeout(1) permet de rendre la main ; TimeoutError peut relancer la boucle. sys.stdin lit le clavier ligne par ligne, y compris le saut de ligne. ConnectionResetError et BrokenPipeError signalent une connexion rompue.",
      "example": "for ligne in sys.stdin: client.sendall(ligne.encode('utf-8'))",
      "result": "Entrée envoie une ligne ; Ctrl+Z puis Entrée termine la saisie Windows."
    }
  ],
  "py-sqlite": [
    {
      "pages": "89-93",
      "title": "Paramètres et lastrowid",
      "explain": "Laisse sqlite3 placer les valeurs à la place des ?. Le curseur donne lastrowid après insertion et rowcount pour les modifications.",
      "example": "cur = conn.execute('INSERT INTO utilisateurs(pseudo) VALUES (?)', ('laure',)); conn.commit()",
      "result": "La ligne est conservée ; cur.lastrowid donne son identifiant."
    }
  ],
  "py-projet": [
    {
      "pages": "94-100",
      "title": "Historique, connexion et partage",
      "explain": "Lors d'un retour, actualise derniere_connexion ; puis lis l'historique dans l'ordre. Enregistre chaque message avant de le diffuser aux autres ; protège les connexions partagées entre threads.",
      "example": "SELECT u.pseudo, m.texte FROM messages m JOIN utilisateurs u ON u.id=m.utilisateur_id ORDER BY m.id",
      "result": "Historique associé à chaque auteur, dans l'ordre des identifiants."
    }
  ],
  "sq-base": [
    {
      "pages": "5-9",
      "title": "Clé primaire / étrangère",
      "explain": "Une clé primaire identifie une ligne. Une clé étrangère indique à quelle ligne d'une autre table celle-ci est reliée.",
      "example": "entreprise.id=2 ; mesure_bruit.entreprise_id=2",
      "result": "La mesure appartient à l'entreprise 2."
    }
  ],
  "sq-select": [
    {
      "pages": "10-14",
      "title": "Ordre logique",
      "explain": "FROM choisit les lignes, WHERE filtre, GROUP BY forme les groupes, HAVING les filtre, SELECT choisit les colonnes, DISTINCT dédoublonne, ORDER BY trie et LIMIT limite.",
      "example": "SELECT DISTINCT ville FROM entreprise ORDER BY ville",
      "result": "Une seule ligne par ville distincte, triée."
    }
  ],
  "sq-where": [
    {
      "pages": "15-20",
      "title": "NULL et NOT IN",
      "explain": "NULL signifie inconnu. NOT IN avec un NULL peut produire UNKNOWN, pas TRUE ; WHERE ne garde que TRUE.",
      "example": "WHERE ville IS NULL ; WHERE ville NOT IN ('Paris', NULL)",
      "result": "La première trouve les villes absentes ; la seconde ne garde aucune ligne."
    }
  ],
  "sq-order": [
    {
      "pages": "21-23",
      "title": "Pagination stable",
      "explain": "Si plusieurs valeurs de tri sont identiques, ajoute une clé unique pour stabiliser les pages.",
      "example": "ORDER BY ville, id LIMIT 2 OFFSET 2",
      "result": "La troisième et la quatrième ligne du tri."
    }
  ],
  "sq-agg": [
    {
      "pages": "25-27",
      "title": "Trois COUNT",
      "explain": "COUNT(*) compte les lignes ; COUNT(col) compte les valeurs non nulles ; DISTINCT élimine aussi les répétitions.",
      "example": "ville : Limoges, Limoges, NULL, Guéret",
      "result": "4 ; 3 ; 2."
    }
  ],
  "sq-group": [
    {
      "pages": "28-32",
      "title": "WHERE avant / HAVING après",
      "explain": "WHERE enlève les lignes avant le regroupement ; HAVING enlève les groupes après le calcul.",
      "example": "WHERE lex8h >= 80 GROUP BY entreprise_id HAVING COUNT(*) >= 2",
      "result": "Entreprises ayant au moins deux mesures retenues."
    }
  ],
  "sq-case": [
    {
      "pages": "33-36",
      "title": "CASE dans plusieurs clauses",
      "explain": "CASE calcule une valeur pour chaque ligne. Dans SUM, il permet de compter les lignes qui répondent à un critère ; dans UPDATE ou ORDER BY, de choisir une valeur ou un rang.",
      "example": "SUM(CASE WHEN ville='Limoges' THEN 1 ELSE 0 END)",
      "result": "Nombre d'entreprises à Limoges."
    }
  ],
  "sq-join": [
    {
      "pages": "38-47",
      "title": "Jointure externe et anti-jointure",
      "explain": "LEFT conserve toutes les lignes de gauche, même sans enfant. Pour trouver uniquement les parents sans enfant, filtre la clé primaire enfant sur NULL.",
      "example": "FROM entreprise e LEFT JOIN mesure_bruit m ON m.entreprise_id=e.id WHERE m.id IS NULL",
      "result": "Les entreprises sans mesure."
    }
  ],
  "sq-multi": [
    {
      "pages": "48",
      "title": "Table intermédiaire",
      "explain": "Une table d'association porte les deux clés et éventuellement la quantité ; elle permet de relier deux tables plusieurs-à-plusieurs.",
      "example": "entreprise → inventaire → produit",
      "result": "Le nom de l'entreprise, le produit et sa quantité."
    }
  ],
  "sq-sub": [
    {
      "pages": "49-53",
      "title": "Quatre formes de sous-requête",
      "explain": "Une sous-requête peut produire une valeur, une liste ou une table ; elle est corrélée si elle dépend de la ligne externe.",
      "example": "WHERE EXISTS (SELECT 1 FROM mesure_bruit m WHERE m.entreprise_id=e.id)",
      "result": "Garde une entreprise si au moins une mesure est liée."
    }
  ],
  "sq-union": [
    {
      "pages": "54-56",
      "title": "Empiler ou comparer",
      "explain": "Les opérations d'ensemble portent sur des résultats compatibles, pas sur les liens entre colonnes. UNION ALL garde toutes les occurrences.",
      "example": "A={1,2}, B={2,3}",
      "result": "UNION={1,2,3} ; INTERSECT={2} ; EXCEPT A-B={1}."
    }
  ],
  "sq-insert": [
    {
      "pages": "58-62",
      "title": "Identifiant généré",
      "explain": "Sans id fourni, AUTO_INCREMENT en attribue un. En MySQL LAST_INSERT_ID() récupère l'identifiant généré sur la connexion courante ; SQLite utilise last_insert_rowid().",
      "example": "INSERT INTO produit(nom) VALUES ('Stylo'); SELECT LAST_INSERT_ID();",
      "result": "MySQL : identifiant de l'insertion."
    }
  ],
  "sq-update": [
    {
      "pages": "63-71",
      "title": "UPDATE à partir d'une autre table",
      "explain": "Une sous-requête corrélée calcule un total pour chaque commande. MySQL autorise aussi UPDATE ... JOIN ; sa syntaxe n'est pas celle de SQLite.",
      "example": "UPDATE commande c SET cache_prix_total=(SELECT SUM(l.prix_total) FROM commande_ligne l WHERE l.commande_id=c.id)",
      "result": "Le total est calculé pour la commande courante."
    }
  ],
  "sq-tx": [
    {
      "pages": "72",
      "title": "Tester une modification",
      "explain": "Dans une transaction InnoDB ou SQLite, regarde les lignes modifiées avant de valider. ROLLBACK annule les changements transactionnels non validés.",
      "example": "BEGIN; UPDATE entreprise SET effectif=10 WHERE id=2; ROLLBACK;",
      "result": "La valeur initiale est restaurée."
    }
  ],
  "sq-ddl": [
    {
      "pages": "73-75",
      "title": "Structure et contraintes",
      "explain": "NOT NULL rend une valeur obligatoire ; UNIQUE interdit les doublons de valeurs non nulles ; DEFAULT propose une valeur en l'absence de saisie.",
      "example": "ALTER TABLE entreprise ADD COLUMN actif BOOLEAN DEFAULT TRUE;",
      "result": "Ajoute une colonne avec une valeur par défaut."
    }
  ],
  "sq-index": [
    {
      "pages": "77-88",
      "title": "Créer, lister, supprimer un index",
      "explain": "Un index accélère certains accès mais coûte de la place et du travail lors des écritures. En MySQL, SHOW INDEX liste les index ; DROP INDEX nom ON table les retire.",
      "example": "CREATE INDEX idx_ville ON entreprise(ville);",
      "result": "La base peut utiliser l'index pour WHERE ville='Limoges'."
    }
  ],
  "sq-explain": [
    {
      "pages": "89-93",
      "title": "possible_keys, key et Extra",
      "explain": "possible_keys indique les index candidats, key celui choisi ; rows estime le nombre de lignes lues. Using filesort indique un tri supplémentaire et Using temporary une table temporaire.",
      "example": "EXPLAIN SELECT * FROM entreprise WHERE ville='Limoges';",
      "result": "Lire le plan MySQL, pas le résultat de la requête."
    }
  ],
  "sq-optim": [
    {
      "pages": "94-110",
      "title": "Pool et méthode de profilage",
      "explain": "Le pool réutilise les connexions. Taille, délai d'inactivité, durée de vie et délai d'attente limitent la charge. Cherche les requêtes lentes (slow log, sys.statement_analysis), analyse, corrige une chose, puis mesure encore.",
      "example": "SHOW PROCESSLIST; EXPLAIN SELECT ...;",
      "result": "Observer les connexions et le plan ; comparer avant/après."
    },
    {
      "pages": "107-110",
      "title": "Réplication et sharding",
      "explain": "La réplication copie les données ; le sharding les répartit en fragments. Une réplique peut être en retard, un shard ne contient pas tout.",
      "example": "client_id % 3",
      "result": "Les clients sont répartis entre trois shards : 0, 1, 2."
    }
  ],
  "sq-orm": [
    {
      "pages": "112-121",
      "title": "ORM et N+1",
      "explain": "Charger N entreprises puis leurs mesures une par une fait souvent 1+N requêtes. selectinload charge les relations en lot.",
      "example": "select(Entreprise).options(selectinload(Entreprise.mesures))",
      "result": "Souvent deux requêtes pour un petit lot, au lieu de N+1."
    }
  ],
  "or-setup": [
    {
      "pages": "3-7",
      "title": "Engine et pilote",
      "explain": "Engine sait se connecter et parler le dialecte SQL. Il n'est ni un objet métier ni une transaction. Le pilote dépend du SGBD.",
      "example": "create_engine('sqlite:///boutique.db', echo=True)",
      "result": "Les commandes SQL sont affichées ; la connexion s'ouvre au besoin."
    }
  ],
  "or-model": [
    {
      "pages": "8-12",
      "title": "Mapped, mapped_column, metadata",
      "explain": "Mapped indique le type Python et peut guider la nullabilité ; mapped_column configure la colonne ; metadata décrit les tables enregistrées.",
      "example": "prix: Mapped[Decimal] = mapped_column(Numeric(8,2))",
      "result": "Colonne numérique précise adaptée aux montants."
    }
  ],
  "or-exist": [
    {
      "pages": "13-16",
      "title": "Modèle et base désynchronisés",
      "explain": "create_all crée ce qui manque mais ne modifie pas une table existante. sqlacodegen produit une proposition ; Alembic compare les métadonnées et prépare les migrations.",
      "example": "alembic revision --autogenerate -m 'ajout ville'",
      "result": "Vérifier le script avant de l'appliquer avec upgrade head."
    }
  ],
  "or-session": [
    {
      "pages": "17-25",
      "title": "Flush, commit et rollback",
      "explain": "add place l'objet en attente ; flush envoie le SQL dans la transaction ; commit valide. rollback annule la transaction et rétablit une session utilisable après une erreur.",
      "example": "session.add(obj); session.flush(); session.commit()",
      "result": "L'id généré peut être connu au flush, avant le commit."
    }
  ],
  "or-select": [
    {
      "pages": "26-33",
      "title": "execute, scalars, scalar",
      "explain": "execute renvoie des lignes ; scalars expose le premier élément de chaque ligne ; scalar lit la première colonne de la première ligne.",
      "example": "session.execute(select(Client.id, Client.ville)).all()",
      "result": "Une collection de lignes à deux valeurs."
    }
  ],
  "or-group": [
    {
      "pages": "34-39",
      "title": "label, group_by et rowcount",
      "explain": "label nomme une expression SQL. group_by regroupe et func calcule par groupe. Les modifications en masse évitent le chargement de chaque objet.",
      "example": "select(Client.ville, func.count().label('nb')).group_by(Client.ville)",
      "result": "Une ligne par ville ; nombre de clients."
    }
  ],
  "or-rel": [
    {
      "pages": "40-55",
      "title": "Clé étrangère, relation et back_populates",
      "explain": "ForeignKey vise une colonne SQL ; relationship permet la navigation Python ; back_populates vise l'attribut Python de l'autre classe. Un à un impose UNIQUE à la FK.",
      "example": "ForeignKey('client.id') ; relationship(back_populates='commandes')",
      "result": "Deux noms différents : table.colonne vs attribut Python."
    },
    {
      "pages": "58-61",
      "title": "Table secondaire ou classe d'association",
      "explain": "Pour une association sans donnée supplémentaire, Table(...) + relationship(secondary=...) suffit. Si le lien a une quantité ou une date, crée une classe Ligne. Une relation peut aussi n'exister que dans un sens.",
      "example": "Produit.categories ↔ produit_categorie ↔ Categorie.produits",
      "result": "Deux clés étrangères constituent la table de liaison."
    }
  ],
  "or-join": [
    {
      "pages": "56-67",
      "title": "Calcul à travers les relations",
      "explain": "Joins pour obtenir les quantités puis les prix ; group_by pour additionner par commande. Pour compter les parents sans enfants, outerjoin et COUNT(enfant.id).",
      "example": "select(Commande.id, func.sum(Ligne.quantite*Produit.prix)).join(Commande.lignes).join(Ligne.produit).group_by(Commande.id)",
      "result": "Une ligne de total par commande ayant des lignes."
    }
  ],
  "or-prat": [
    {
      "pages": "68-74",
      "title": "Session injectée et SQL brut",
      "explain": "Le service reçoit une session ; le point d'entrée décide du commit. text() utilise des paramètres nommés. Une migration actualise le schéma versionné.",
      "example": "session.execute(text('SELECT * FROM client WHERE ville=:v'), {'v':'Limoges'})",
      "result": "Requête paramétrée ; pas de concaténation de saisies."
    }
  ],
  "ap-iface": [
    {
      "pages": "4-13",
      "title": "API : le contrat",
      "explain": "L'interface définit les données d'entrée, la forme de sortie et les règles. Une API n'a pas besoin d'interface graphique.",
      "example": "GET /api/produits/1",
      "result": "Un programme peut recevoir le produit en JSON."
    }
  ],
  "ap-http": [
    {
      "pages": "15-21",
      "title": "Une page, plusieurs ressources",
      "explain": "Le navigateur récupère HTML puis CSS, JS et images. Les proxies peuvent filtrer, authentifier, journaliser, mettre en cache ou équilibrer les requêtes.",
      "example": "GET / ; GET /style.css ; GET /logo.png",
      "result": "Trois requêtes pour afficher une page."
    }
  ],
  "ap-methods": [
    {
      "pages": "22-28",
      "title": "Safe et idempotent",
      "explain": "Safe signifie que le client ne demande pas de modification. Idempotent signifie que répéter la même requête a le même effet attendu sur le serveur, pas nécessairement la même réponse.",
      "example": "DELETE /produits/7 deux fois",
      "result": "204 puis éventuellement 404 ; le produit reste absent."
    }
  ],
  "ap-msg": [
    {
      "pages": "29-40",
      "title": "Quatre formes de request-target",
      "explain": "origin : chemin habituel ; absolute : URL entière pour certains proxies ; authority : hôte:port pour CONNECT ; asterisk : OPTIONS *.",
      "example": "GET /produits HTTP/1.1 ; CONNECT exemple.com:443 HTTP/1.1",
      "result": "Le serveur ou proxy sait quelle cible traiter."
    },
    {
      "pages": "33-40",
      "title": "Headers, formats et multipart",
      "explain": "Accept annonce les formats souhaités, Content-Type le format envoyé, Content-Encoding la compression. Un formulaire peut être urlencoded ou multipart ; boundary sépare les champs et fichiers.",
      "example": "Accept: application/json ; Content-Type: multipart/form-data; boundary=X42",
      "result": "Format refusé : 415 ; aucune représentation acceptable : 406."
    },
    {
      "pages": "39",
      "title": "Négociation de contenu",
      "explain": "Accept-Language précise la langue, Accept-Encoding la compression, q pondère les préférences ; Vary informe les caches des en-têtes qui changent la représentation.",
      "example": "Accept: application/json, text/html;q=0.8",
      "result": "JSON préféré, HTML possible si pris en charge."
    }
  ],
  "ap-state": [
    {
      "pages": "42-54",
      "title": "État et données ne sont pas la même chose",
      "explain": "Un serveur stateless ne dépend pas d'une session locale d'une requête précédente. Il peut parfaitement conserver des données dans une base partagée. FTP illustre une session avec répertoire courant.",
      "example": "Serveur A s'arrête ; serveur B reçoit la requête + token",
      "result": "B peut la traiter si les données et la configuration nécessaires sont accessibles."
    }
  ],
  "ap-checkout": [
    {
      "pages": "55-66",
      "title": "Inscription, panier, commande",
      "explain": "register crée le compte ; token authentifie ; le panier local ne fait pas foi. Le service vérifie stock, prix et propriétaire avant d'écrire.",
      "example": "POST /api/register/ puis POST /api/token/ puis POST /api/orders/new/",
      "result": "Compte, jetons puis commande si valide."
    }
  ],
  "ap-url": [
    {
      "pages": "68-71",
      "title": "Filtre, recherche, tri et pagination",
      "explain": "Les paramètres de query transforment la collection retournée ; ils ne changent pas nécessairement la ressource. La réponse peut indiquer le nombre total.",
      "example": "GET /api/products/?keyword=stylo&page=2&ordering=-price",
      "result": "Deuxième page des produits recherchés et triés si l'API le prévoit."
    }
  ],
  "ap-err": [
    {
      "pages": "72-75",
      "title": "Trouver la couche responsable",
      "explain": "Le router gère la route ; auth valide l'identité ; guard vérifie les droits ; throttling limite ; parser lit le format ; serializer contrôle les champs ; service applique le métier.",
      "example": "Token invalide → 401 ; format refusé → 415 ; quantité invalide → 400",
      "result": "Le code aide à savoir quelle couche examiner."
    }
  ],
  "ap-layers": [
    {
      "pages": "76-82",
      "title": "Chronologie d'une requête",
      "explain": "La route choisit le contrôleur. Auth et permissions vérifient l'accès, le parser interprète le corps, le serializer valide, le service applique les règles, l'ORM accède aux tables.",
      "example": "POST /commandes → route → auth/guard → validation → service → ORM",
      "result": "Création puis réponse JSON ; les étapes précises varient avec le framework."
    }
  ],
  "ap-auth": [
    {
      "pages": "83-91",
      "title": "Challenge HTTP, JWT et expiration",
      "explain": "WWW-Authenticate peut accompagner un 401. Basic encode les identifiants, pas du chiffrement ; HTTPS est indispensable. Un JWT signé n'est pas secret, sa vérification exige une clé, un algorithme autorisé et des claims valides.",
      "example": "401 + WWW-Authenticate: Basic realm=\"admin\" ; Bearer jeton",
      "result": "Le client peut fournir une preuve ; un JWT expiré est refusé."
    }
  ],
  "ap-evol": [
    {
      "pages": "93-95",
      "title": "Redirection ou nouvelle version",
      "explain": "Location indique la destination. 307/308 préservent la méthode ; 303 invite à récupérer par GET (ou HEAD). Une v2 permet de modifier le contrat sans casser v1.",
      "example": "POST /ancienne → 307 Location: /nouvelle",
      "result": "Le client peut refaire le POST à la nouvelle adresse."
    }
  ],
  "ap-secu": [
    {
      "pages": "96-104",
      "title": "CORS, preflight et credentials",
      "explain": "Le navigateur questionne parfois l'API par OPTIONS avant d'envoyer la requête réelle. Avec credentials, l'origine doit être autorisée précisément. CORS n'est pas une authentification ni une protection universelle de l'API.",
      "example": "OPTIONS /orders avec Origin et Access-Control-Request-Method: POST",
      "result": "Si le serveur autorise, le navigateur peut effectuer le POST."
    }
  ],
  "ap-cache": [
    {
      "pages": "105-114",
      "title": "Cache privé, partagé et fraîcheur",
      "explain": "Le cache privé sert un utilisateur ; le cache partagé sert plusieurs clients. max-age indique la fraîcheur ; à expiration il peut revalider avec ETag ; no-store interdit le stockage.",
      "example": "GET + If-None-Match: \"v7\"",
      "result": "304 si inchangé ; 200 avec nouvelle version sinon."
    },
    {
      "pages": "112-114",
      "title": "HTTP/1.0, 1.1, 2 et 3",
      "explain": "1.0 ouvrait souvent une connexion par requête ; 1.1 réutilise la connexion ; 2 multiplexe des flux binaires (HEADERS/DATA) et utilise des pseudo-en-têtes ; 3 multiplexe sur QUIC.",
      "example": "HTTP/2 : :method GET ; :path /products/42",
      "result": "Plusieurs flux sur une connexion, sans confondre connexion et requête."
    }
  ]
};
window.SOURCES_COURS = {
  "py-intro": {
    "file": "python.pdf",
    "label": "Python",
    "range": "3–8",
    "topics": [
      {
        "n": 3,
        "title": "Introduction"
      },
      {
        "n": 4,
        "title": "Python"
      },
      {
        "n": 5,
        "title": "Interpréteur et script"
      },
      {
        "n": 6,
        "title": "Environnement virtuel"
      },
      {
        "n": 7,
        "title": "requirements.txt"
      },
      {
        "n": 8,
        "title": "Jupyter"
      }
    ]
  },
  "py-var": {
    "file": "python.pdf",
    "label": "Python",
    "range": "9–14",
    "topics": [
      {
        "n": 9,
        "title": "Variables et types"
      },
      {
        "n": 10,
        "title": "Affectation"
      },
      {
        "n": 11,
        "title": "Types"
      },
      {
        "n": 12,
        "title": "Conversions"
      },
      {
        "n": 13,
        "title": "Typage dynamique"
      },
      {
        "n": 14,
        "title": "Mutable et immuable"
      }
    ]
  },
  "py-op": {
    "file": "python.pdf",
    "label": "Python",
    "range": "15–18",
    "topics": [
      {
        "n": 15,
        "title": "Opérateurs"
      },
      {
        "n": 16,
        "title": "Arithmétique"
      },
      {
        "n": 17,
        "title": "Comparaison et logique"
      },
      {
        "n": 18,
        "title": "Priorité"
      }
    ]
  },
  "py-str": {
    "file": "python.pdf",
    "label": "Python",
    "range": "19–26",
    "topics": [
      {
        "n": 19,
        "title": "Chaînes de caractères"
      },
      {
        "n": 20,
        "title": "Indices"
      },
      {
        "n": 21,
        "title": "Découpage"
      },
      {
        "n": 22,
        "title": "Découpage : exemples"
      },
      {
        "n": 23,
        "title": "Le pas"
      },
      {
        "n": 24,
        "title": "Pas et valeurs par défaut"
      },
      {
        "n": 25,
        "title": "Méthodes"
      },
      {
        "n": 26,
        "title": "f-strings"
      }
    ]
  },
  "py-loop": {
    "file": "python.pdf",
    "label": "Python",
    "range": "27–32",
    "topics": [
      {
        "n": 27,
        "title": "Conditions et boucles"
      },
      {
        "n": 28,
        "title": "if · elif · else"
      },
      {
        "n": 29,
        "title": "for et range"
      },
      {
        "n": 30,
        "title": "while"
      },
      {
        "n": 31,
        "title": "break et continue"
      },
      {
        "n": 32,
        "title": "TP 1"
      }
    ]
  },
  "py-list": {
    "file": "python.pdf",
    "label": "Python",
    "range": "34–38",
    "topics": [
      {
        "n": 34,
        "title": "Listes, tuples et sets"
      },
      {
        "n": 35,
        "title": "Listes"
      },
      {
        "n": 36,
        "title": "Compréhensions"
      },
      {
        "n": 37,
        "title": "Tuples"
      },
      {
        "n": 38,
        "title": "Sets"
      }
    ]
  },
  "py-dict": {
    "file": "python.pdf",
    "label": "Python",
    "range": "39–43",
    "topics": [
      {
        "n": 39,
        "title": "Dictionnaires"
      },
      {
        "n": 40,
        "title": "Clé et valeur"
      },
      {
        "n": 41,
        "title": "Lire et modifier"
      },
      {
        "n": 42,
        "title": "Parcourir"
      },
      {
        "n": 43,
        "title": "Dictionnaire et JSON"
      }
    ]
  },
  "py-func": {
    "file": "python.pdf",
    "label": "Python",
    "range": "45–50",
    "topics": [
      {
        "n": 45,
        "title": "Fonctions"
      },
      {
        "n": 46,
        "title": "def et return"
      },
      {
        "n": 47,
        "title": "Paramètres"
      },
      {
        "n": 48,
        "title": "Portée"
      },
      {
        "n": 49,
        "title": "lambda, map, filter, reduce"
      },
      {
        "n": 50,
        "title": "Docstring"
      }
    ]
  },
  "py-mod": {
    "file": "python.pdf",
    "label": "Python",
    "range": "51–56",
    "topics": [
      {
        "n": 51,
        "title": "Modules et packages"
      },
      {
        "n": 52,
        "title": "import"
      },
      {
        "n": 53,
        "title": "Votre module"
      },
      {
        "n": 54,
        "title": "Package"
      },
      {
        "n": 55,
        "title": "__main__"
      },
      {
        "n": 56,
        "title": "pip et PyPI"
      }
    ]
  },
  "py-class": {
    "file": "python.pdf",
    "label": "Python",
    "range": "57–61",
    "topics": [
      {
        "n": 57,
        "title": "Classes et objets"
      },
      {
        "n": 58,
        "title": "Classe et objet"
      },
      {
        "n": 59,
        "title": "Méthodes"
      },
      {
        "n": 60,
        "title": "Composition"
      },
      {
        "n": 61,
        "title": "Héritage"
      }
    ]
  },
  "py-numpy": {
    "file": "python.pdf",
    "label": "Python",
    "range": "63–65",
    "topics": [
      {
        "n": 63,
        "title": "NumPy"
      },
      {
        "n": 64,
        "title": "Tableau"
      },
      {
        "n": 65,
        "title": "Forme et indexation"
      }
    ]
  },
  "py-pandas": {
    "file": "python.pdf",
    "label": "Python",
    "range": "66–73",
    "topics": [
      {
        "n": 66,
        "title": "Pandas"
      },
      {
        "n": 67,
        "title": "Series et DataFrame"
      },
      {
        "n": 68,
        "title": "Lire et explorer"
      },
      {
        "n": 69,
        "title": "Sélection et filtrage"
      },
      {
        "n": 70,
        "title": "Tri et regroupement"
      },
      {
        "n": 71,
        "title": "Pandas et SQL"
      },
      {
        "n": 72,
        "title": "Nettoyage"
      },
      {
        "n": 73,
        "title": "TP 2 et TP 3"
      }
    ]
  },
  "py-iface": {
    "file": "python.pdf",
    "label": "Python",
    "range": "75–77",
    "topics": [
      {
        "n": 75,
        "title": "Interfaces"
      },
      {
        "n": 76,
        "title": "Interface"
      },
      {
        "n": 77,
        "title": "En Python"
      }
    ]
  },
  "py-sock": {
    "file": "python.pdf",
    "label": "Python",
    "range": "78–88",
    "topics": [
      {
        "n": 78,
        "title": "Sockets"
      },
      {
        "n": 79,
        "title": "Socket"
      },
      {
        "n": 80,
        "title": "Serveur"
      },
      {
        "n": 81,
        "title": "Client"
      },
      {
        "n": 82,
        "title": "Une ligne, un message"
      },
      {
        "n": 83,
        "title": "Plusieurs clients"
      },
      {
        "n": 84,
        "title": "Démo · serveur"
      },
      {
        "n": 85,
        "title": "Démo · client"
      },
      {
        "n": 86,
        "title": "Démo · lancement"
      },
      {
        "n": 87,
        "title": "Démo · échange"
      },
      {
        "n": 88,
        "title": "Connexion refusée"
      }
    ]
  },
  "py-sqlite": {
    "file": "python.pdf",
    "label": "Python",
    "range": "89–93",
    "topics": [
      {
        "n": 89,
        "title": "SQLite"
      },
      {
        "n": 90,
        "title": "sqlite3"
      },
      {
        "n": 91,
        "title": "Paramètres SQL"
      },
      {
        "n": 92,
        "title": "Lignes en dictionnaires"
      },
      {
        "n": 93,
        "title": "Modifier une ligne"
      }
    ]
  },
  "py-projet": {
    "file": "python.pdf",
    "label": "Python",
    "range": "94–100",
    "topics": [
      {
        "n": 94,
        "title": "Projet py_chat"
      },
      {
        "n": 95,
        "title": "py_chat"
      },
      {
        "n": 96,
        "title": "Règles"
      },
      {
        "n": 97,
        "title": "Session"
      },
      {
        "n": 98,
        "title": "Base de données"
      },
      {
        "n": 99,
        "title": "Fichiers"
      },
      {
        "n": 100,
        "title": "Bonus"
      }
    ]
  },
  "sq-base": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "5–9",
    "topics": [
      {
        "n": 5,
        "title": "Base relationnelle"
      },
      {
        "n": 6,
        "title": "Base, table, ligne, colonne"
      },
      {
        "n": 7,
        "title": "Clé primaire et clé étrangère"
      },
      {
        "n": 8,
        "title": "Le langage SQL"
      },
      {
        "n": 9,
        "title": "Types courants"
      }
    ]
  },
  "sq-select": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "10–14",
    "topics": [
      {
        "n": 10,
        "title": "SELECT"
      },
      {
        "n": 11,
        "title": "SELECT … FROM"
      },
      {
        "n": 12,
        "title": "Ordre d'écriture, ordre d'exécution"
      },
      {
        "n": 13,
        "title": "DISTINCT"
      },
      {
        "n": 14,
        "title": "AS : les alias"
      }
    ]
  },
  "sq-where": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "15–20",
    "topics": [
      {
        "n": 15,
        "title": "WHERE"
      },
      {
        "n": 16,
        "title": "Filtrer les lignes"
      },
      {
        "n": 17,
        "title": "Opérateurs de comparaison"
      },
      {
        "n": 18,
        "title": "LIKE : motifs de texte"
      },
      {
        "n": 19,
        "title": "NULL"
      },
      {
        "n": 20,
        "title": "AND, OR, NOT"
      }
    ]
  },
  "sq-order": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "21–23",
    "topics": [
      {
        "n": 21,
        "title": "ORDER BY et LIMIT"
      },
      {
        "n": 22,
        "title": "ORDER BY"
      },
      {
        "n": 23,
        "title": "LIMIT et OFFSET"
      }
    ]
  },
  "sq-agg": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "25–27",
    "topics": [
      {
        "n": 25,
        "title": "Fonctions d'agrégat"
      },
      {
        "n": 26,
        "title": "Plusieurs lignes, une valeur"
      },
      {
        "n": 27,
        "title": "Les trois COUNT"
      }
    ]
  },
  "sq-group": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "28–32",
    "topics": [
      {
        "n": 28,
        "title": "GROUP BY"
      },
      {
        "n": 29,
        "title": "Un résultat par groupe"
      },
      {
        "n": 30,
        "title": "La règle de GROUP BY"
      },
      {
        "n": 31,
        "title": "HAVING"
      },
      {
        "n": 32,
        "title": "WHERE ou HAVING"
      }
    ]
  },
  "sq-case": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "33–36",
    "topics": [
      {
        "n": 33,
        "title": "CASE"
      },
      {
        "n": 34,
        "title": "CASE WHEN"
      },
      {
        "n": 35,
        "title": "CASE dans un agrégat"
      },
      {
        "n": 36,
        "title": "CASE ailleurs"
      }
    ]
  },
  "sq-join": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "38–47",
    "topics": [
      {
        "n": 38,
        "title": "Jointures"
      },
      {
        "n": 39,
        "title": "Pourquoi joindre"
      },
      {
        "n": 40,
        "title": "Les tables des exemples"
      },
      {
        "n": 41,
        "title": "INNER JOIN"
      },
      {
        "n": 42,
        "title": "LEFT JOIN"
      },
      {
        "n": 43,
        "title": "RIGHT JOIN"
      },
      {
        "n": 44,
        "title": "FULL JOIN"
      },
      {
        "n": 45,
        "title": "Sans correspondance"
      },
      {
        "n": 46,
        "title": "Récapitulatif"
      },
      {
        "n": 47,
        "title": "ON, USING, NATURAL"
      }
    ]
  },
  "sq-multi": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "48–48",
    "topics": [
      {
        "n": 48,
        "title": "Plusieurs jointures"
      }
    ]
  },
  "sq-sub": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "49–53",
    "topics": [
      {
        "n": 49,
        "title": "Sous-requêtes"
      },
      {
        "n": 50,
        "title": "Une valeur"
      },
      {
        "n": 51,
        "title": "Une liste"
      },
      {
        "n": 52,
        "title": "Sous-requête corrélée"
      },
      {
        "n": 53,
        "title": "Une table"
      }
    ]
  },
  "sq-union": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "54–56",
    "topics": [
      {
        "n": 54,
        "title": "UNION, INTERSECT, EXCEPT"
      },
      {
        "n": 55,
        "title": "Empiler deux résultats"
      },
      {
        "n": 56,
        "title": "INTERSECT et EXCEPT"
      }
    ]
  },
  "sq-insert": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "58–62",
    "topics": [
      {
        "n": 58,
        "title": "INSERT INTO"
      },
      {
        "n": 59,
        "title": "Ajouter des lignes"
      },
      {
        "n": 60,
        "title": "AUTO_INCREMENT"
      },
      {
        "n": 61,
        "title": "INSERT … SELECT"
      },
      {
        "n": 62,
        "title": "Clé déjà présente"
      }
    ]
  },
  "sq-update": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "63–71",
    "topics": [
      {
        "n": 63,
        "title": "UPDATE"
      },
      {
        "n": 64,
        "title": "Modifier des lignes"
      },
      {
        "n": 65,
        "title": "Valeurs calculées"
      },
      {
        "n": 66,
        "title": "UPDATE avec une autre table"
      },
      {
        "n": 67,
        "title": "Safe updates"
      },
      {
        "n": 68,
        "title": "DELETE"
      },
      {
        "n": 69,
        "title": "Supprimer des lignes"
      },
      {
        "n": 70,
        "title": "Lignes liées"
      },
      {
        "n": 71,
        "title": "DELETE, TRUNCATE, DROP"
      }
    ]
  },
  "sq-tx": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "72–72",
    "topics": [
      {
        "n": 72,
        "title": "Tester avant de valider"
      }
    ]
  },
  "sq-ddl": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "73–75",
    "topics": [
      {
        "n": 73,
        "title": "Créer et modifier les tables"
      },
      {
        "n": 74,
        "title": "CREATE TABLE"
      },
      {
        "n": 75,
        "title": "ALTER TABLE"
      }
    ]
  },
  "sq-index": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "77–88",
    "topics": [
      {
        "n": 77,
        "title": "Index"
      },
      {
        "n": 78,
        "title": "Chercher un nom"
      },
      {
        "n": 79,
        "title": "Sans index : tout lire"
      },
      {
        "n": 80,
        "title": "Ce qu'est un index"
      },
      {
        "n": 81,
        "title": "Avec un index : descendre l'arbre"
      },
      {
        "n": 82,
        "title": "Mesuré"
      },
      {
        "n": 83,
        "title": "Le prix d'un index"
      },
      {
        "n": 84,
        "title": "Créer, voir, supprimer"
      },
      {
        "n": 85,
        "title": "Quand l'index ne sert pas"
      },
      {
        "n": 86,
        "title": "Colonne peu sélective"
      },
      {
        "n": 87,
        "title": "Index sur plusieurs colonnes"
      },
      {
        "n": 88,
        "title": "Quelles colonnes indexer"
      }
    ]
  },
  "sq-explain": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "89–93",
    "topics": [
      {
        "n": 89,
        "title": "EXPLAIN"
      },
      {
        "n": 90,
        "title": "Lire un plan d'exécution"
      },
      {
        "n": 91,
        "title": "Les colonnes à regarder"
      },
      {
        "n": 92,
        "title": "La colonne type"
      },
      {
        "n": 93,
        "title": "EXPLAIN ANALYZE"
      }
    ]
  },
  "sq-optim": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "94–110",
    "topics": [
      {
        "n": 94,
        "title": "Optimiser une base"
      },
      {
        "n": 95,
        "title": "Check-list"
      },
      {
        "n": 96,
        "title": "Pool de connexions"
      },
      {
        "n": 97,
        "title": "Réglages du pool"
      },
      {
        "n": 98,
        "title": "Index efficaces"
      },
      {
        "n": 99,
        "title": "Les requêtes de l'ORM"
      },
      {
        "n": 100,
        "title": "Lazy, eager, batch"
      },
      {
        "n": 101,
        "title": "Pagination"
      },
      {
        "n": 102,
        "title": "Pas de SELECT *"
      },
      {
        "n": 103,
        "title": "Dénormaliser pour la lecture"
      },
      {
        "n": 104,
        "title": "Jointures"
      },
      {
        "n": 105,
        "title": "Maintenance régulière"
      },
      {
        "n": 106,
        "title": "Journal des requêtes lentes"
      },
      {
        "n": 107,
        "title": "Réplication"
      },
      {
        "n": 108,
        "title": "Sharding"
      },
      {
        "n": 109,
        "title": "Outils de profilage"
      },
      {
        "n": 110,
        "title": "Méthode"
      }
    ]
  },
  "sq-orm": {
    "file": "sql.pdf",
    "label": "SQL",
    "range": "112–121",
    "topics": [
      {
        "n": 112,
        "title": "ORM : SQLAlchemy"
      },
      {
        "n": 113,
        "title": "Objets et tables"
      },
      {
        "n": 114,
        "title": "Se connecter"
      },
      {
        "n": 115,
        "title": "Déclarer un modèle"
      },
      {
        "n": 116,
        "title": "Ajouter"
      },
      {
        "n": 117,
        "title": "Lire"
      },
      {
        "n": 118,
        "title": "Modifier et supprimer"
      },
      {
        "n": 119,
        "title": "Relations"
      },
      {
        "n": 120,
        "title": "Le piège N+1"
      },
      {
        "n": 121,
        "title": "ORM ou SQL"
      }
    ]
  },
  "or-setup": {
    "file": "orm.pdf",
    "label": "SQLAlchemy",
    "range": "3–7",
    "topics": [
      {
        "n": 3,
        "title": "Mise en place"
      },
      {
        "n": 4,
        "title": "Pourquoi un ORM"
      },
      {
        "n": 5,
        "title": "Installer"
      },
      {
        "n": 6,
        "title": "Le moteur"
      },
      {
        "n": 7,
        "title": "Se connecter : la base doit-elle exister ?"
      }
    ]
  },
  "or-model": {
    "file": "orm.pdf",
    "label": "SQLAlchemy",
    "range": "8–12",
    "topics": [
      {
        "n": 8,
        "title": "Modèles"
      },
      {
        "n": 9,
        "title": "Un premier modèle"
      },
      {
        "n": 10,
        "title": "Créer les tables"
      },
      {
        "n": 11,
        "title": "Types"
      },
      {
        "n": 12,
        "title": "Options de colonne"
      }
    ]
  },
  "or-exist": {
    "file": "orm.pdf",
    "label": "SQLAlchemy",
    "range": "13–16",
    "topics": [
      {
        "n": 13,
        "title": "Base nouvelle ou base existante"
      },
      {
        "n": 14,
        "title": "Générer les modèles d'une base existante"
      },
      {
        "n": 15,
        "title": "Quand le modèle et la table diffèrent"
      },
      {
        "n": 16,
        "title": "Repérer les écarts"
      }
    ]
  },
  "or-session": {
    "file": "orm.pdf",
    "label": "SQLAlchemy",
    "range": "17–25",
    "topics": [
      {
        "n": 17,
        "title": "Session"
      },
      {
        "n": 18,
        "title": "La session"
      },
      {
        "n": 19,
        "title": "Entre le code et la base"
      },
      {
        "n": 20,
        "title": "La vie d'un objet"
      },
      {
        "n": 21,
        "title": "Ajouter"
      },
      {
        "n": 22,
        "title": "Lire par la clé"
      },
      {
        "n": 23,
        "title": "Modifier"
      },
      {
        "n": 24,
        "title": "Supprimer"
      },
      {
        "n": 25,
        "title": "Quand la base refuse"
      }
    ]
  },
  "or-select": {
    "file": "orm.pdf",
    "label": "SQLAlchemy",
    "range": "26–33",
    "topics": [
      {
        "n": 26,
        "title": "Requêtes"
      },
      {
        "n": 27,
        "title": "Construire une requête"
      },
      {
        "n": 28,
        "title": "select et scalars"
      },
      {
        "n": 29,
        "title": "Conditions"
      },
      {
        "n": 30,
        "title": "Construire : trier et paginer"
      },
      {
        "n": 31,
        "title": "Trier et paginer"
      },
      {
        "n": 32,
        "title": "Construire : choisir les colonnes"
      },
      {
        "n": 33,
        "title": "Choisir les colonnes"
      }
    ]
  },
  "or-group": {
    "file": "orm.pdf",
    "label": "SQLAlchemy",
    "range": "34–39",
    "topics": [
      {
        "n": 34,
        "title": "Construire : compter"
      },
      {
        "n": 35,
        "title": "Ce que fait group_by"
      },
      {
        "n": 36,
        "title": "Construire : regrouper"
      },
      {
        "n": 37,
        "title": "Compter et regrouper"
      },
      {
        "n": 38,
        "title": "Construire : modifier en masse"
      },
      {
        "n": 39,
        "title": "Modifier ou supprimer en masse"
      }
    ]
  },
  "or-rel": {
    "file": "orm.pdf",
    "label": "SQLAlchemy",
    "range": "40–55 et 58–61",
    "topics": [
      {
        "n": 40,
        "title": "Relations"
      },
      {
        "n": 41,
        "title": "Trois sortes de relations"
      },
      {
        "n": 42,
        "title": "Un à un"
      },
      {
        "n": 43,
        "title": "Un à un : la jointure"
      },
      {
        "n": 44,
        "title": "Un à plusieurs"
      },
      {
        "n": 45,
        "title": "Un à plusieurs : la jointure"
      },
      {
        "n": 46,
        "title": "Plusieurs à plusieurs"
      },
      {
        "n": 47,
        "title": "Plusieurs à plusieurs : la jointure"
      },
      {
        "n": 48,
        "title": "Où va la clé étrangère"
      },
      {
        "n": 49,
        "title": "La clé étrangère seule"
      },
      {
        "n": 50,
        "title": "relationship"
      },
      {
        "n": 51,
        "title": "back_populates"
      },
      {
        "n": 52,
        "title": "Utiliser une relation"
      },
      {
        "n": 53,
        "title": "Relier depuis l'un ou l'autre côté"
      },
      {
        "n": 54,
        "title": "La cascade, du côté du parent"
      },
      {
        "n": 55,
        "title": "Un à un en code"
      },
      {
        "n": 58,
        "title": "Plusieurs à plusieurs : la classe Ligne"
      },
      {
        "n": 59,
        "title": "Ce que désigne chaque nom"
      },
      {
        "n": 60,
        "title": "Une relation dans un seul sens"
      },
      {
        "n": 61,
        "title": "Plusieurs à plusieurs sans colonne en plus"
      }
    ]
  },
  "or-join": {
    "file": "orm.pdf",
    "label": "SQLAlchemy",
    "range": "56–67",
    "topics": [
      {
        "n": 56,
        "title": "Construire : joindre"
      },
      {
        "n": 57,
        "title": "Joindre dans une requête"
      },
      {
        "n": 58,
        "title": "Plusieurs à plusieurs : la classe Ligne"
      },
      {
        "n": 59,
        "title": "Ce que désigne chaque nom"
      },
      {
        "n": 60,
        "title": "Une relation dans un seul sens"
      },
      {
        "n": 61,
        "title": "Plusieurs à plusieurs sans colonne en plus"
      },
      {
        "n": 62,
        "title": "Construire : le total de chaque commande"
      },
      {
        "n": 63,
        "title": "Calculer à travers les relations"
      },
      {
        "n": 64,
        "title": "Naviguer ou joindre"
      },
      {
        "n": 65,
        "title": "Exemple : filtrer sur une autre table"
      },
      {
        "n": 66,
        "title": "Exemple : compter par client"
      },
      {
        "n": 67,
        "title": "Exemple : les clients sans commande"
      }
    ]
  },
  "or-prat": {
    "file": "orm.pdf",
    "label": "SQLAlchemy",
    "range": "68–74",
    "topics": [
      {
        "n": 68,
        "title": "Bonnes pratiques"
      },
      {
        "n": 69,
        "title": "Organiser le code"
      },
      {
        "n": 70,
        "title": "Valider ou annuler d'un bloc"
      },
      {
        "n": 71,
        "title": "commit ou begin"
      },
      {
        "n": 72,
        "title": "Du SQL quand il le faut"
      },
      {
        "n": 73,
        "title": "Faire évoluer le schéma"
      },
      {
        "n": 74,
        "title": "Aide-mémoire"
      }
    ]
  },
  "ap-iface": {
    "file": "api.pdf",
    "label": "HTTP / API REST",
    "range": "4–13",
    "topics": [
      {
        "n": 4,
        "title": "Interface"
      },
      {
        "n": 5,
        "title": "Interface"
      },
      {
        "n": 6,
        "title": "Exemples"
      },
      {
        "n": 7,
        "title": "Interface utilisateur"
      },
      {
        "n": 8,
        "title": "Visible et caché"
      },
      {
        "n": 9,
        "title": "Propriétés"
      },
      {
        "n": 10,
        "title": "Interface de programmation"
      },
      {
        "n": 11,
        "title": "API"
      },
      {
        "n": 12,
        "title": "Une vraie API : GitHub"
      },
      {
        "n": 13,
        "title": "Des API partout"
      }
    ]
  },
  "ap-http": {
    "file": "api.pdf",
    "label": "HTTP / API REST",
    "range": "15–21",
    "topics": [
      {
        "n": 15,
        "title": "Aperçu de HTTP"
      },
      {
        "n": 16,
        "title": "Un document web, plusieurs requests"
      },
      {
        "n": 17,
        "title": "HTTP dans la pile"
      },
      {
        "n": 18,
        "title": "Entre client et server : les proxies"
      },
      {
        "n": 19,
        "title": "Request et response"
      },
      {
        "n": 20,
        "title": "Propriétés"
      },
      {
        "n": 21,
        "title": "Versioning"
      }
    ]
  },
  "ap-methods": {
    "file": "api.pdf",
    "label": "HTTP / API REST",
    "range": "22–28",
    "topics": [
      {
        "n": 22,
        "title": "HTTP methods"
      },
      {
        "n": 23,
        "title": "HTTP methods"
      },
      {
        "n": 24,
        "title": "GET et HEAD"
      },
      {
        "n": 25,
        "title": "POST et PUT"
      },
      {
        "n": 26,
        "title": "PATCH et DELETE"
      },
      {
        "n": 27,
        "title": "Safe et idempotent"
      },
      {
        "n": 28,
        "title": "Idempotence"
      }
    ]
  },
  "ap-msg": {
    "file": "api.pdf",
    "label": "HTTP / API REST",
    "range": "29–40",
    "topics": [
      {
        "n": 29,
        "title": "Messages HTTP"
      },
      {
        "n": 30,
        "title": "Structure d'un message"
      },
      {
        "n": 31,
        "title": "Request"
      },
      {
        "n": 32,
        "title": "Request target"
      },
      {
        "n": 33,
        "title": "Request headers et representation headers"
      },
      {
        "n": 34,
        "title": "Request body"
      },
      {
        "n": 35,
        "title": "Response"
      },
      {
        "n": 36,
        "title": "Response headers et body"
      },
      {
        "n": 37,
        "title": "MIME types"
      },
      {
        "n": 38,
        "title": "Status codes"
      },
      {
        "n": 39,
        "title": "Content negotiation"
      },
      {
        "n": 40,
        "title": "Envoyer un fichier : multipart"
      }
    ]
  },
  "ap-state": {
    "file": "api.pdf",
    "label": "HTTP / API REST",
    "range": "42–54",
    "topics": [
      {
        "n": 42,
        "title": "Serveur stateful"
      },
      {
        "n": 43,
        "title": "Un server stateful : FTP"
      },
      {
        "n": 44,
        "title": "Session state et données"
      },
      {
        "n": 45,
        "title": "Crash : l'état disparaît"
      },
      {
        "n": 46,
        "title": "Plusieurs servers"
      },
      {
        "n": 47,
        "title": "Bilan"
      },
      {
        "n": 48,
        "title": "Serveur stateless"
      },
      {
        "n": 49,
        "title": "Stateless"
      },
      {
        "n": 50,
        "title": "Où va le state"
      },
      {
        "n": 51,
        "title": "Plusieurs servers"
      },
      {
        "n": 52,
        "title": "Modularité"
      },
      {
        "n": 53,
        "title": "Cookies"
      },
      {
        "n": 54,
        "title": "Stateful vs stateless"
      }
    ]
  },
  "ap-checkout": {
    "file": "api.pdf",
    "label": "HTTP / API REST",
    "range": "55–66",
    "topics": [
      {
        "n": 55,
        "title": "Checkout"
      },
      {
        "n": 56,
        "title": "Endpoints du checkout"
      },
      {
        "n": 57,
        "title": "Où vit le cart ?"
      },
      {
        "n": 58,
        "title": "1 · GET /api/products/1/"
      },
      {
        "n": 59,
        "title": "2 · POST /api/orders/new/"
      },
      {
        "n": 60,
        "title": "3 · POST /api/token/"
      },
      {
        "n": 61,
        "title": "4 · POST /api/orders/new/"
      },
      {
        "n": 62,
        "title": "5 · POST /api/orders/new/"
      },
      {
        "n": 63,
        "title": "6 · GET /api/orders/1/"
      },
      {
        "n": 64,
        "title": "Récapitulatif"
      },
      {
        "n": 65,
        "title": "401 · 403 · 409"
      },
      {
        "n": 66,
        "title": "Le client ne décide pas du prix"
      }
    ]
  },
  "ap-url": {
    "file": "api.pdf",
    "label": "HTTP / API REST",
    "range": "68–71",
    "topics": [
      {
        "n": 68,
        "title": "Resources et URL"
      },
      {
        "n": 69,
        "title": "Naming"
      },
      {
        "n": 70,
        "title": "Collections et items"
      },
      {
        "n": 71,
        "title": "Filtrer, trier, paginer"
      }
    ]
  },
  "ap-err": {
    "file": "api.pdf",
    "label": "HTTP / API REST",
    "range": "72–75",
    "topics": [
      {
        "n": 72,
        "title": "Erreurs"
      },
      {
        "n": 73,
        "title": "Choisir le status code"
      },
      {
        "n": 74,
        "title": "Qui produit quelle erreur ?"
      },
      {
        "n": 75,
        "title": "Format d'erreur"
      }
    ]
  },
  "ap-layers": {
    "file": "api.pdf",
    "label": "HTTP / API REST",
    "range": "76–82",
    "topics": [
      {
        "n": 76,
        "title": "Les couches d'une API"
      },
      {
        "n": 77,
        "title": "Les couches"
      },
      {
        "n": 78,
        "title": "Parcours d'une request"
      },
      {
        "n": 79,
        "title": "Mêmes idées, autres noms"
      },
      {
        "n": 80,
        "title": "Controller ou service ?"
      },
      {
        "n": 81,
        "title": "Qui répond à quelle question ?"
      },
      {
        "n": 82,
        "title": "Arborescence d'un projet Django REST"
      }
    ]
  },
  "ap-auth": {
    "file": "api.pdf",
    "label": "HTTP / API REST",
    "range": "83–91",
    "topics": [
      {
        "n": 83,
        "title": "Authentication"
      },
      {
        "n": 84,
        "title": "HTTP authentication"
      },
      {
        "n": 85,
        "title": "Basic et Bearer"
      },
      {
        "n": 86,
        "title": "Stratégies d'authentication"
      },
      {
        "n": 87,
        "title": "Anatomie d'un JWT"
      },
      {
        "n": 88,
        "title": "Cycle de vie des tokens"
      },
      {
        "n": 89,
        "title": "Le server vérifie, il ne stocke pas"
      },
      {
        "n": 90,
        "title": "Les guards"
      },
      {
        "n": 91,
        "title": "401 ou 403 ?"
      }
    ]
  },
  "ap-evol": {
    "file": "api.pdf",
    "label": "HTTP / API REST",
    "range": "93–95",
    "topics": [
      {
        "n": 93,
        "title": "Faire évoluer une API"
      },
      {
        "n": 94,
        "title": "Redirects"
      },
      {
        "n": 95,
        "title": "Versioning"
      }
    ]
  },
  "ap-secu": {
    "file": "api.pdf",
    "label": "HTTP / API REST",
    "range": "96–104",
    "topics": [
      {
        "n": 96,
        "title": "Sécurité"
      },
      {
        "n": 97,
        "title": "HTTPS"
      },
      {
        "n": 98,
        "title": "Secure cookies"
      },
      {
        "n": 99,
        "title": "Same-origin policy"
      },
      {
        "n": 100,
        "title": "CORS"
      },
      {
        "n": 101,
        "title": "Preflight"
      },
      {
        "n": 102,
        "title": "CORS et credentials"
      },
      {
        "n": 103,
        "title": "429 Too Many Requests"
      },
      {
        "n": 104,
        "title": "Pourquoi limiter ?"
      }
    ]
  },
  "ap-cache": {
    "file": "api.pdf",
    "label": "HTTP / API REST",
    "range": "105–114",
    "topics": [
      {
        "n": 105,
        "title": "Cache et performance"
      },
      {
        "n": 106,
        "title": "Caches"
      },
      {
        "n": 107,
        "title": "Cache-Control"
      },
      {
        "n": 108,
        "title": "Freshness"
      },
      {
        "n": 109,
        "title": "ETag"
      },
      {
        "n": 110,
        "title": "Concurrent updates"
      },
      {
        "n": 111,
        "title": "Cache policy"
      },
      {
        "n": 112,
        "title": "Connections HTTP/1.x"
      },
      {
        "n": 113,
        "title": "HTTP/2 et HTTP/3"
      },
      {
        "n": 114,
        "title": "HTTP/2"
      }
    ]
  }
};
window.DOCUMENTS_COURS = [
  {
    "id": "py",
    "label": "Python",
    "file": "python.pdf",
    "pages": 102,
    "ficheCount": 16
  },
  {
    "id": "sql",
    "label": "SQL",
    "file": "sql.pdf",
    "pages": 123,
    "ficheCount": 19
  },
  {
    "id": "orm",
    "label": "SQLAlchemy",
    "file": "orm.pdf",
    "pages": 76,
    "ficheCount": 9
  },
  {
    "id": "api",
    "label": "HTTP / API REST",
    "file": "api.pdf",
    "pages": 116,
    "ficheCount": 13
  }
];

window.VISUELS_COURS = {
  "py-var": {
    "title": "Deux noms, une même liste ou deux listes ?",
    "headers": [
      "Code",
      "a",
      "b"
    ],
    "rows": [
      [
        "a = [1]; b = a",
        "[1]",
        "[1] (même objet)"
      ],
      [
        "b.append(2)",
        "[1, 2]",
        "[1, 2]"
      ],
      [
        "b = a.copy(); b.append(3)",
        "[1, 2]",
        "[1, 2, 3]"
      ]
    ],
    "note": "L'affectation ne copie pas l'objet ; copy() crée un autre contenant (copie superficielle)."
  },
  "py-str": {
    "title": "Indices et découpage",
    "headers": [
      "Indice",
      "0",
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "rows": [
      [
        "Caractère",
        "P",
        "Y",
        "T",
        "H",
        "O",
        "N"
      ],
      [
        "s[1:5:2]",
        "",
        "Y",
        "",
        "H",
        "",
        ""
      ],
      [
        "Indice négatif",
        "-6",
        "-5",
        "-4",
        "-3",
        "-2",
        "-1"
      ]
    ],
    "note": "Départ 1, fin 5 exclue, pas 2 : indices 1 et 3."
  },
  "py-loop": {
    "title": "Lire une condition",
    "headers": [
      "Valeur n",
      "n > 10",
      "n > 5",
      "Bloc exécuté"
    ],
    "rows": [
      [
        "12",
        "Vrai",
        "Non testé",
        "if"
      ],
      [
        "8",
        "Faux",
        "Vrai",
        "elif"
      ],
      [
        "3",
        "Faux",
        "Faux",
        "else"
      ]
    ],
    "note": "Un seul bloc est exécuté dans cette chaîne."
  },
  "py-func": {
    "title": "Définition, appel et résultat",
    "headers": [
      "Instruction",
      "Ce qui se passe",
      "Valeur"
    ],
    "rows": [
      [
        "def double(x): return x*2",
        "Définition",
        "Pas de calcul"
      ],
      [
        "y = double(5)",
        "Appel : x reçoit 5",
        "return 10"
      ],
      [
        "print(y)",
        "Affichage",
        "10"
      ]
    ],
    "note": "Le résultat du return est disponible avant l'affichage."
  },
  "py-numpy": {
    "title": "Matrice 2 × 3",
    "headers": [
      "Index",
      "colonne 0",
      "colonne 1",
      "colonne 2"
    ],
    "rows": [
      [
        "ligne 0",
        "0",
        "1",
        "2"
      ],
      [
        "ligne 1",
        "3",
        "4",
        "5"
      ]
    ],
    "note": "a[1, 2] = 5 ; a[:, 0] = [0, 3]."
  },
  "py-pandas": {
    "title": "Filtrer un DataFrame puis calculer",
    "headers": [
      "Index",
      "Ville",
      "Âge",
      "age > 28"
    ],
    "rows": [
      [
        "0",
        "Limoges",
        "30",
        "True → conservé"
      ],
      [
        "1",
        "Guéret",
        "25",
        "False → écarté"
      ],
      [
        "2",
        "Limoges",
        "41",
        "True → conservé"
      ]
    ],
    "note": "df[df['age'] > 28] conserve les lignes 0 et 2 ; groupby('ville')['age'].mean() donne Limoges : 35,5."
  },
  "py-sock": {
    "title": "Un serveur, plusieurs connexions",
    "headers": [
      "Composant",
      "Client A",
      "Client B"
    ],
    "rows": [
      [
        "Socket d'écoute : port 6000",
        "accept()",
        "accept()"
      ],
      [
        "Connexion",
        "conn_A",
        "conn_B"
      ],
      [
        "Traitement",
        "thread A",
        "thread B"
      ],
      [
        "Message",
        "ligne A → serveur",
        "ligne B → serveur"
      ]
    ],
    "note": "La socket d'écoute reste disponible pendant que les threads traitent les clients."
  },
  "sq-agg": {
    "title": "Comprendre les trois COUNT avec les mêmes données",
    "headers": [
      "Ligne",
      "Ville",
      "COUNT(*)",
      "COUNT(ville)",
      "DISTINCT ville"
    ],
    "rows": [
      [
        "1",
        "Limoges",
        "✓",
        "✓",
        "✓"
      ],
      [
        "2",
        "Limoges",
        "✓",
        "✓",
        "Déjà comptée"
      ],
      [
        "3",
        "NULL",
        "✓",
        "Ignorée",
        "Ignorée"
      ],
      [
        "4",
        "Guéret",
        "✓",
        "✓",
        "✓"
      ],
      [
        "TOTAL",
        "",
        "4",
        "3",
        "2"
      ]
    ],
    "note": "Les trois calculs diffèrent même si la table est identique."
  },
  "sq-group": {
    "title": "WHERE puis GROUP BY puis HAVING",
    "headers": [
      "Entreprise",
      "Mesures initiales (données fictives)",
      "WHERE ≥ 80",
      "COUNT",
      "HAVING COUNT ≥ 2"
    ],
    "rows": [
      [
        "A",
        "79, 84, 87",
        "84, 87",
        "2",
        "Gardée"
      ],
      [
        "B",
        "76, 82",
        "82",
        "1",
        "Écartée"
      ],
      [
        "C",
        "75",
        "Aucune",
        "Pas de groupe",
        "Écartée"
      ]
    ],
    "note": "Le filtre avant regroupement modifie ce qui est compté."
  },
  "sq-join": {
    "title": "Comparer les quatre jointures sur des identifiants",
    "headers": [
      "Ligne A",
      "Ligne B",
      "INNER",
      "LEFT",
      "RIGHT",
      "FULL"
    ],
    "rows": [
      [
        "1",
        "NULL",
        "—",
        "✓",
        "—",
        "✓"
      ],
      [
        "2",
        "2",
        "✓",
        "✓",
        "✓",
        "✓"
      ],
      [
        "NULL",
        "3",
        "—",
        "—",
        "✓",
        "✓"
      ]
    ],
    "note": "Exemple abstrait : A contient 1 et 2 ; B contient 2 et 3. NULL représente l'absence de correspondance."
  },
  "sq-index": {
    "title": "Avec ou sans index",
    "headers": [
      "Recherche",
      "Sans index",
      "Avec index sur nom"
    ],
    "rows": [
      [
        "WHERE nom = 'Durand'",
        "Parcourt les lignes",
        "Peut cibler une plage"
      ],
      [
        "WHERE nom LIKE '%rand'",
        "Parcourt généralement",
        "Index classique peu utile"
      ],
      [
        "INSERT",
        "Écrit la ligne",
        "Écrit la ligne + maintient l'index"
      ]
    ],
    "note": "L'optimiseur choisit le plan selon les données et le coût ; il ne promet pas d'utiliser l'index."
  },
  "or-session": {
    "title": "Cycle de vie d'un objet ORM",
    "headers": [
      "Action",
      "État Python",
      "Base"
    ],
    "rows": [
      [
        "Client(...)",
        "Transient",
        "Aucune insertion"
      ],
      [
        "session.add(obj)",
        "Pending",
        "En attente"
      ],
      [
        "session.flush()",
        "Persistent",
        "INSERT dans transaction"
      ],
      [
        "session.commit()",
        "Persistent",
        "Transaction validée"
      ],
      [
        "obj.ville = 'Limoges'",
        "Dirty",
        "Modification à synchroniser"
      ]
    ],
    "note": "Le flush transmet le SQL, le commit valide ; un rollback annule la transaction."
  },
  "or-rel": {
    "title": "Où placer la clé étrangère ?",
    "headers": [
      "Cardinalité",
      "Table qui porte la FK",
      "Contrainte"
    ],
    "rows": [
      [
        "1–1 : client → profil",
        "profil.client_id",
        "UNIQUE"
      ],
      [
        "1–N : client → commandes",
        "commande.client_id",
        "Plusieurs lignes possibles"
      ],
      [
        "N–N : commande ↔ produit",
        "commande_ligne",
        "Deux FK (et quantité si besoin)"
      ]
    ],
    "note": "relationship représente la navigation Python ; ForeignKey représente le lien SQL."
  },
  "or-select": {
    "title": "Même requête, trois façons de lire",
    "headers": [
      "Instruction",
      "Retour typique"
    ],
    "rows": [
      [
        "session.execute(select(Client.id, Client.ville)).all()",
        "Lignes : [(1, 'Limoges'), (2, 'Guéret')]"
      ],
      [
        "session.scalars(select(Client)).all()",
        "Liste d'objets Client"
      ],
      [
        "session.scalar(select(func.count()).select_from(Client))",
        "Entier : 2"
      ]
    ],
    "note": "Choisis le résultat en fonction du besoin : ligne, objet ou valeur."
  },
  "ap-methods": {
    "title": "Rejouer les requêtes",
    "headers": [
      "Requête",
      "1er appel",
      "2e appel identique",
      "Effet"
    ],
    "rows": [
      [
        "GET /produits/1",
        "200",
        "200 (si inchangé)",
        "Lecture"
      ],
      [
        "PUT /produits/1",
        "Prix = 10",
        "Prix = 10",
        "Même état"
      ],
      [
        "POST /produits",
        "Produit 2 créé",
        "Produit 3 créé",
        "Peut dupliquer"
      ],
      [
        "DELETE /produits/1",
        "Supprimé",
        "Déjà absent",
        "Même état"
      ]
    ],
    "note": "L'idempotence concerne l'effet voulu, pas l'identité des statuts."
  },
  "ap-msg": {
    "title": "Anatomie d'un échange HTTP",
    "headers": [
      "Zone",
      "Requête",
      "Réponse"
    ],
    "rows": [
      [
        "Ligne de départ",
        "POST /produits HTTP/1.1",
        "HTTP/1.1 201 Created"
      ],
      [
        "En-têtes",
        "Content-Type: application/json",
        "Location: /produits/2"
      ],
      [
        "Ligne vide",
        "(séparateur)",
        "(séparateur)"
      ],
      [
        "Corps",
        "{\"nom\":\"Stylo\"}",
        "{\"id\":2,\"nom\":\"Stylo\"}"
      ]
    ],
    "note": "Les lignes de départ et les entêtes montrent les rôles ; le corps transporte les données."
  },
  "ap-state": {
    "title": "Que se passe-t-il si le serveur A s'arrête ?",
    "headers": [
      "Type",
      "Requête 1",
      "Requête 2 : serveur B"
    ],
    "rows": [
      [
        "Session en mémoire de A",
        "A connaît le contexte",
        "B ne l'a pas"
      ],
      [
        "Stateless + base partagée",
        "A vérifie le token",
        "B peut vérifier le token et lire les données"
      ]
    ],
    "note": "Stateless ne signifie pas absence de base ni d'identification."
  },
  "ap-err": {
    "title": "Localiser rapidement une erreur",
    "headers": [
      "Statut",
      "Couche probable",
      "Action de diagnostic"
    ],
    "rows": [
      [
        "404",
        "Route ou service",
        "Vérifier URL et existence"
      ],
      [
        "401",
        "Authentification",
        "Vérifier le jeton"
      ],
      [
        "403",
        "Permissions",
        "Vérifier le rôle"
      ],
      [
        "415",
        "Parser",
        "Vérifier Content-Type"
      ],
      [
        "400",
        "Validation",
        "Vérifier les champs"
      ],
      [
        "409",
        "Service",
        "Vérifier conflit métier"
      ],
      [
        "429",
        "Throttling",
        "Attendre selon politique"
      ],
      [
        "500",
        "Serveur",
        "Consulter les logs (côté serveur)"
      ]
    ],
    "note": "Le statut est un indice : l'implémentation précise peut varier."
  },
  "ap-auth": {
    "title": "Trois morceaux d'un JWT signé (exemple fictif)",
    "headers": [
      "Header",
      "Payload",
      "Signature"
    ],
    "rows": [
      [
        "Algorithme + type",
        "sub : identifiant ; exp : expiration",
        "Vérifie que le contenu n'a pas été modifié"
      ],
      [
        "Lisible",
        "Lisible (ne pas y placer de secret)",
        "Doit être vérifiée par le serveur"
      ]
    ],
    "note": "Une signature fiable nécessite la bonne clé et une validation correcte ; le JWT n'est pas chiffré par défaut."
  },
  "ap-cache": {
    "title": "Versionner une ressource sans écraser un changement",
    "headers": [
      "Moment",
      "Alice",
      "Bob / serveur"
    ],
    "rows": [
      [
        "Départ",
        "GET → ETag v7",
        "GET → ETag v7"
      ],
      [
        "Bob modifie",
        "Possède toujours v7",
        "PUT If-Match v7 → v8"
      ],
      [
        "Alice modifie",
        "PUT If-Match v7",
        "412 : conflit de version"
      ],
      [
        "Alice relit",
        "GET → v8",
        "Peut maintenant décider de fusionner"
      ]
    ],
    "note": "ETag + If-Match évite une mise à jour perdue si le serveur applique la précondition."
  }
};

window.IMAGES_COURS = {
  "py-str": {
    "image": "py-str.png",
    "doc": "python",
    "page": 21,
    "caption": "Découpage des chaînes"
  },
  "py-pandas": {
    "image": "py-pandas.png",
    "doc": "python",
    "page": 67,
    "caption": "Series et DataFrame"
  },
  "py-sock": {
    "image": "py-sock.png",
    "doc": "python",
    "page": 83,
    "caption": "Serveur et plusieurs clients"
  },
  "sq-join": {
    "image": "sq-join.png",
    "doc": "sql",
    "page": 46,
    "caption": "Récapitulatif des jointures"
  },
  "sq-index": {
    "image": "sq-index.png",
    "doc": "sql",
    "page": 81,
    "caption": "Parcourir un arbre d’index"
  },
  "sq-group": {
    "image": "sq-group.png",
    "doc": "sql",
    "page": 29,
    "caption": "Un résultat par groupe"
  },
  "or-session": {
    "image": "or-session.png",
    "doc": "orm",
    "page": 19,
    "caption": "Code, session et base"
  },
  "or-rel": {
    "image": "or-rel.png",
    "doc": "orm",
    "page": 41,
    "caption": "Les trois cardinalités"
  },
  "ap-layers": {
    "image": "ap-layers.png",
    "doc": "api",
    "page": 77,
    "caption": "Architecture des couches API"
  },
  "ap-state": {
    "image": "ap-state.png",
    "doc": "api",
    "page": 54,
    "caption": "Stateful vs stateless"
  },
  "ap-auth": {
    "image": "ap-auth.png",
    "doc": "api",
    "page": 87,
    "caption": "Anatomie du JWT"
  },
  "ap-cache": {
    "image": "ap-cache.png",
    "doc": "api",
    "page": 110,
    "caption": "Mises à jour concurrentes"
  }
};
