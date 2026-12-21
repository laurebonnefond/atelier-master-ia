# Vérification des quatre cours PDF

## Bilan de couverture

417 pages ont été parcourues par extraction de texte, comparaison des chapitres et des sous-notions avec les fiches ; 12 illustrations originales ont également été vérifiées visuellement. Les chapitres et les sous-notions principales sont repris dans les 57 fiches liées directement aux cours. Les documents originaux sont dans la version locale, pas dans cette archive GitHub, notamment pour les exemples complets, références, détails de mise en œuvre et sujets de TP. Ce bilan n’est pas une reproduction mot à mot ni une validation exhaustive de chaque ligne de code des PDF.

| Support | Pages | Fiches associées |
|---|---:|---:|
| Python | 102 | 16 |
| SQL | 123 | 19 |
| SQLAlchemy | 76 | 9 |
| HTTP / API REST | 116 | 13 |

## Principaux compléments

- Python : conditions, retour de fonction, Series, pratiques TP2/TP3 (fréquences, quantiles, positions, valeurs nulles et anti-jointures), détails TCP et SQLite.
- SQL : références de pages corrigées, LAST_INSERT_ID, créations et suppressions d’index, lecture d’EXPLAIN, méthode de profilage, pool, réplication et sharding.
- ORM : flush/commit, relation un-à-un, Table + secondary, association avec quantité, agrégats à travers les relations.
- HTTP/API : request-target, formats de corps, multipart, négociation et Vary, erreurs parser/throttling, WWW-Authenticate, logique de JWT et différences HTTP/1.x, 2 et 3.

## Correspondance des chapitres et fiches

Les pages non listées individuellement sont des introductions, séparateurs de parties, références ou pages de clôture ; elles restent disponibles dans tes quatre PDF originaux (version locale). Certaines pages ORM sont partagées entre deux fiches.

### Bases Python

| Fiche | Pages PDF | Zoom ajouté |
|---|---|---|
| Lancer Python : interpréteur, script, venv | 3–8 | Terminal, interpréteur et Jupyter |
| Variables, types, conversions | 9–14 | Affectation et copie |
| Opérateurs et priorité | 15–18 | Quotient et reste |
| Chaînes : découpage, méthodes, f-strings | 19–26 | Découper avec un pas |
| Boucles et TP 1 | 27–32 | if, elif et else; input et TP1 |
| Listes, compréhensions, tuples, sets | 34–38 | Compréhension et ensemble |
| Dictionnaires et JSON | 39–43 | Dictionnaire et JSON |
| Fonctions, portée, lambda | 45–50 | Appel, print et return |
| Modules, packages, __main__, pip | 51–56 | Import et point d'entrée |
| Classes, méthodes, héritage | 57–61 | Composition ou héritage |
| NumPy : calculer sur tout un tableau | 63–65 | Forme et indexation |
| Pandas : lire, filtrer, regrouper, nettoyer | 66–73 | Series et DataFrame; TP2 : fréquences, quantiles et positions; TP3 : auto-jointures et exclusions |
| Interfaces | 75–77 | Contrat et implémentation |
| Sockets : serveur, client, plusieurs clients | 78–88 | TCP, connexions et threads; Démo : timeout, entrée et fermeture |
| SQLite depuis Python | 89–93 | Paramètres et lastrowid |
| Projet py_chat | 94–100 | Historique, connexion et partage |

### SQL

| Fiche | Pages PDF | Zoom ajouté |
|---|---|---|
| Base relationnelle, clés, types | 5–9 | Clé primaire / étrangère |
| SELECT, ordre d'exécution, DISTINCT, AS | 10–14 | Ordre logique |
| WHERE, LIKE, NULL, AND / OR / NOT | 15–20 | NULL et NOT IN |
| ORDER BY, LIMIT, OFFSET | 21–23 | Pagination stable |
| Agrégats et les trois COUNT | 25–27 | Trois COUNT |
| GROUP BY et HAVING | 28–32 | WHERE avant / HAVING après |
| CASE | 33–36 | CASE dans plusieurs clauses |
| INNER, LEFT, RIGHT, FULL JOIN | 38–47 | Jointure externe et anti-jointure |
| Plusieurs jointures | 48–48 | Table intermédiaire |
| Sous-requêtes | 49–53 | Quatre formes de sous-requête |
| UNION, INTERSECT, EXCEPT | 54–56 | Empiler ou comparer |
| INSERT, AUTO_INCREMENT, clé déjà présente | 58–62 | Identifiant généré |
| UPDATE, DELETE, TRUNCATE, DROP | 63–71 | UPDATE à partir d'une autre table |
| Tester avant de valider : transactions | 72–72 | Tester une modification |
| CREATE TABLE, ALTER TABLE | 73–75 | Structure et contraintes |
| Index : l'index du Vidal | 77–88 | Créer, lister, supprimer un index |
| EXPLAIN et EXPLAIN ANALYZE | 89–93 | possible_keys, key et Extra |
| Optimiser une base | 94–110 | Pool et méthode de profilage; Réplication et sharding |
| ORM en bref et piège N+1 | 112–121 | ORM et N+1 |

### ORM SQLAlchemy

| Fiche | Pages PDF | Zoom ajouté |
|---|---|---|
| Pourquoi un ORM, installer, le moteur | 3–7 | Engine et pilote |
| Un modèle, types et options | 8–12 | Mapped, mapped_column, metadata |
| Base existante, écarts, sqlacodegen | 13–16 | Modèle et base désynchronisés |
| La session : le chariot de soins | 17–25 | Flush, commit et rollback |
| select, scalars, conditions | 26–33 | execute, scalars, scalar |
| Compter, regrouper, modifier en masse | 34–39 | label, group_by et rowcount |
| Un à un, un à plusieurs, plusieurs à plusieurs | 40–55 et 58–61 | Clé étrangère, relation et back_populates; Table secondaire ou classe d'association |
| Joindre, naviguer ou joindre | 56–67 | Calcul à travers les relations |
| Organiser, begin, text, Alembic | 68–74 | Session injectée et SQL brut |

### HTTP et API REST

| Fiche | Pages PDF | Zoom ajouté |
|---|---|---|
| Interface et API | 4–13 | API : le contrat |
| Aperçu de HTTP | 15–21 | Une page, plusieurs ressources |
| Méthodes, safe et idempotent | 22–28 | Safe et idempotent |
| Messages, codes, MIME, négociation | 29–40 | Quatre formes de request-target; Headers, formats et multipart; Négociation de contenu |
| Serveur stateful, serveur stateless, cookies | 42–54 | État et données ne sont pas la même chose |
| Checkout : un parcours, requête par requête | 55–66 | Inscription, panier, commande |
| Ressources et URL | 68–71 | Filtre, recherche, tri et pagination |
| Erreurs | 72–75 | Trouver la couche responsable |
| Les couches d'une API | 76–82 | Chronologie d'une requête |
| Authentification, JWT, guards | 83–91 | Challenge HTTP, JWT et expiration |
| Faire évoluer une API : redirections, versions | 93–95 | Redirection ou nouvelle version |
| Sécurité : HTTPS, cookies, CORS, 429 | 96–104 | CORS, preflight et credentials |
| Cache et performance | 105–114 | Cache privé, partagé et fraîcheur; HTTP/1.0, 1.1, 2 et 3 |

## Conservation de l’atelier

Les 107 fiches, 219 exercices et QCM, les laboratoires existants, les identifiants de fiches et les clés de progression sont conservés. Les ajouts sont repliés par défaut. Les exemples de commandes MySQL ne sont pas tous exécutables dans le bac à sable SQLite ; les différences de dialecte sont signalées dans les explications. Les exemples réseau nécessitent un vrai terminal local.
