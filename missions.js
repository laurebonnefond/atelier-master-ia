window.BRICK_WORLDS = [
  {
    "id": "python",
    "title": "Python : les bases",
    "desc": "Conditions, boucles, types et fonctions.",
    "icon": "🐍",
    "missions": [
      {
        "id": "py-cond",
        "title": "Brancher une condition",
        "brief": "Assemble un script qui transforme la saisie en entier puis affiche « positif » pour la saisie fictive \"7\". Respecte l’indentation.",
        "source": "py-loop",
        "mode": "code",
        "initial": "Saisie texte",
        "output": "positif",
        "tip": "Une valeur doit être convertie avant une comparaison numérique.",
        "lesson": "Le code est lu dans l’ordre ; l’indentation délimite le bloc.",
        "tiles": [
          {
            "id": "py-cond-1",
            "label": "saisie = \"7\"",
            "kind": "donnée",
            "payload": "saisie = \"7\" (str)",
            "why": "On commence par recevoir du texte."
          },
          {
            "id": "py-cond-2",
            "label": "n = int(saisie)",
            "kind": "traitement",
            "payload": "n = 7 (int)",
            "why": "La conversion rend la comparaison numérique possible."
          },
          {
            "id": "py-cond-3",
            "label": "if n > 0:",
            "kind": "condition",
            "payload": "True : bloc if",
            "why": "Le test décide du bloc à exécuter."
          },
          {
            "id": "py-cond-4",
            "label": "    print(\"positif\")",
            "kind": "sortie",
            "payload": "positif",
            "why": "La ligne indentée appartient au bloc if."
          },
          {
            "id": "py-cond-x1",
            "label": "print(\"positif\")",
            "kind": "sortie",
            "payload": "",
            "why": "Sans indentation, cette instruction ne fait pas partie du if."
          },
          {
            "id": "py-cond-x2",
            "label": "n = str(saisie)",
            "kind": "traitement",
            "payload": "",
            "why": "str conserve le texte, la comparaison avec 0 ne convient pas."
          }
        ],
        "slots": [
          {
            "expected": "py-cond-1",
            "label": "Instruction 1"
          },
          {
            "expected": "py-cond-2",
            "label": "Instruction 2"
          },
          {
            "expected": "py-cond-3",
            "label": "Instruction 3"
          },
          {
            "expected": "py-cond-4",
            "label": "Instruction 4"
          }
        ]
      },
      {
        "id": "py-loop",
        "title": "Compter avec une boucle",
        "brief": "Construis un programme qui additionne 1, 2 et 3 puis affiche 6.",
        "source": "py-loop",
        "mode": "code",
        "initial": "Entrée : 1, 2, 3",
        "output": "6",
        "tip": "Initialise, répète, puis affiche.",
        "lesson": "",
        "tiles": [
          {
            "id": "py-loop-1",
            "label": "total = 0",
            "kind": "donnée",
            "payload": "total = 0",
            "why": "Initialise l’accumulateur avant de boucler."
          },
          {
            "id": "py-loop-2",
            "label": "for n in range(1, 4):",
            "kind": "condition",
            "payload": "n = 1 puis 2 puis 3",
            "why": "La borne 4 est exclue."
          },
          {
            "id": "py-loop-3",
            "label": "    total += n",
            "kind": "traitement",
            "payload": "total : 1 → 3 → 6",
            "why": "Le bloc indenté s’exécute à chaque tour."
          },
          {
            "id": "py-loop-4",
            "label": "print(total)",
            "kind": "sortie",
            "payload": "6",
            "why": "L’affichage est hors de la boucle, une seule fois."
          },
          {
            "id": "py-loop-x1",
            "label": "    print(total)",
            "kind": "sortie",
            "payload": "",
            "why": "Dans la boucle, plusieurs résultats seraient affichés."
          },
          {
            "id": "py-loop-x2",
            "label": "for n in range(1, 3):",
            "kind": "condition",
            "payload": "",
            "why": "La valeur 3 manque."
          }
        ],
        "slots": [
          {
            "expected": "py-loop-1",
            "label": "Instruction 1"
          },
          {
            "expected": "py-loop-2",
            "label": "Instruction 2"
          },
          {
            "expected": "py-loop-3",
            "label": "Instruction 3"
          },
          {
            "expected": "py-loop-4",
            "label": "Instruction 4"
          }
        ]
      },
      {
        "id": "py-return",
        "title": "Le voyage d’un return",
        "brief": "Assemble un fichier qui définit doubler(), l’appelle et affiche la valeur 10.",
        "source": "py-func",
        "mode": "code",
        "initial": "Argument : 5",
        "output": "10",
        "tip": "Ne confonds pas définition et appel.",
        "lesson": "",
        "tiles": [
          {
            "id": "py-return-1",
            "label": "def doubler(x):",
            "kind": "code",
            "payload": "fonction déclarée",
            "why": "def crée la fonction, sans exécuter le corps."
          },
          {
            "id": "py-return-2",
            "label": "    return x * 2",
            "kind": "traitement",
            "payload": "règle de retour définie",
            "why": "Le retour permet la réutilisation."
          },
          {
            "id": "py-return-3",
            "label": "y = doubler(5)",
            "kind": "appel",
            "payload": "x = 5 → y = 10",
            "why": "L’appel déclenche la fonction et récupère son résultat."
          },
          {
            "id": "py-return-4",
            "label": "print(y)",
            "kind": "sortie",
            "payload": "10",
            "why": "y contient déjà le résultat."
          },
          {
            "id": "py-return-x1",
            "label": "    print(x * 2)",
            "kind": "sortie",
            "payload": "",
            "why": "print affiche mais ne renvoie pas 10 au programme appelant."
          }
        ],
        "slots": [
          {
            "expected": "py-return-1",
            "label": "Instruction 1"
          },
          {
            "expected": "py-return-2",
            "label": "Instruction 2"
          },
          {
            "expected": "py-return-3",
            "label": "Instruction 3"
          },
          {
            "expected": "py-return-4",
            "label": "Instruction 4"
          }
        ]
      },
      {
        "id": "py-dict",
        "title": "Dictionnaire vers JSON",
        "brief": "Prépare les données fictives de PréventIA pour un échange JSON.",
        "source": "py-dict",
        "mode": "code",
        "initial": "Donnée fictive",
        "output": "Dictionnaire récupéré",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "py-dict-1",
            "label": "import json",
            "kind": "code",
            "payload": "module disponible",
            "why": "Il faut charger le module avant son utilisation."
          },
          {
            "id": "py-dict-2",
            "label": "e = {\"ville\": \"Limoges\"}",
            "kind": "donnée",
            "payload": "dict Python",
            "why": "Le programme crée un objet Python."
          },
          {
            "id": "py-dict-3",
            "label": "texte = json.dumps(e)",
            "kind": "traitement",
            "payload": "{\"ville\": \"Limoges\"} (str)",
            "why": "dumps sérialise en texte."
          },
          {
            "id": "py-dict-4",
            "label": "objet = json.loads(texte)",
            "kind": "traitement",
            "payload": "dict Python reconstitué",
            "why": "loads désérialise le texte."
          },
          {
            "id": "py-dict-x1",
            "label": "texte = json.loads(e)",
            "kind": "traitement",
            "payload": "",
            "why": "loads attend du texte ou des octets JSON, pas ce dictionnaire."
          }
        ],
        "slots": [
          {
            "expected": "py-dict-1",
            "label": "Instruction 1"
          },
          {
            "expected": "py-dict-2",
            "label": "Instruction 2"
          },
          {
            "expected": "py-dict-3",
            "label": "Instruction 3"
          },
          {
            "expected": "py-dict-4",
            "label": "Instruction 4"
          }
        ]
      }
    ]
  },
  {
    "id": "network",
    "title": "Réseau et sockets",
    "desc": "DNS, connexion, protocoles et plusieurs clients.",
    "icon": "🔌",
    "missions": [
      {
        "id": "net-web",
        "title": "Du nom de domaine à la page",
        "brief": "Reconstitue une première visite HTTPS (HTTP/1.1 ou 2, sans cache ni connexion existante).",
        "source": "ap-http",
        "mode": "flow",
        "initial": "https://exemple.test",
        "output": "Page visible",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "net-web-1",
            "label": "Résolution DNS",
            "kind": "réseau",
            "payload": "nom → adresse IP",
            "why": "Le client cherche l’adresse du serveur."
          },
          {
            "id": "net-web-2",
            "label": "Connexion TCP",
            "kind": "réseau",
            "payload": "canal de transport établi",
            "why": "Ce scénario utilise TCP avant TLS."
          },
          {
            "id": "net-web-3",
            "label": "Négociation TLS",
            "kind": "sécurité",
            "payload": "canal HTTPS authentifié et chiffré",
            "why": "TLS sécurise la communication."
          },
          {
            "id": "net-web-4",
            "label": "Requête HTTP GET",
            "kind": "requête",
            "payload": "GET /index.html",
            "why": "Le navigateur demande la ressource."
          },
          {
            "id": "net-web-5",
            "label": "Réponse HTTP",
            "kind": "réponse",
            "payload": "200 + HTML",
            "why": "Le serveur fournit le document."
          },
          {
            "id": "net-web-6",
            "label": "Rendu navigateur",
            "kind": "sortie",
            "payload": "page visible",
            "why": "Le navigateur interprète le HTML et peut demander CSS/JS/images."
          },
          {
            "id": "net-web-x1",
            "label": "INSERT SQL",
            "kind": "base",
            "payload": "",
            "why": "Un navigateur ne parle pas directement à la base dans ce parcours."
          }
        ],
        "slots": [
          {
            "expected": "net-web-1",
            "label": "Étape 1"
          },
          {
            "expected": "net-web-2",
            "label": "Étape 2"
          },
          {
            "expected": "net-web-3",
            "label": "Étape 3"
          },
          {
            "expected": "net-web-4",
            "label": "Étape 4"
          },
          {
            "expected": "net-web-5",
            "label": "Étape 5"
          },
          {
            "expected": "net-web-6",
            "label": "Étape 6"
          }
        ]
      },
      {
        "id": "net-server",
        "title": "Assembler un serveur TCP",
        "brief": "Place les instructions du serveur dans l’ordre pour recevoir un message (imports et gestion des erreurs omis).",
        "source": "py-sock",
        "mode": "code",
        "initial": "Serveur prêt à démarrer",
        "output": "Message reçu",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "net-server-1",
            "label": "serveur = socket.create_server((\"127.0.0.1\", 6000))",
            "kind": "réseau",
            "payload": "écoute sur port 6000",
            "why": "Le serveur écoute."
          },
          {
            "id": "net-server-2",
            "label": "conn, addr = serveur.accept()",
            "kind": "appel",
            "payload": "connexion client acceptée",
            "why": "accept attend un client et fournit une socket dédiée."
          },
          {
            "id": "net-server-3",
            "label": "data = conn.recv(1024)",
            "kind": "donnée",
            "payload": "octets reçus",
            "why": "Le serveur lit des octets après connexion."
          },
          {
            "id": "net-server-4",
            "label": "texte = data.decode(\"utf-8\")",
            "kind": "traitement",
            "payload": "message texte",
            "why": "Le décodage transforme des octets en texte."
          },
          {
            "id": "net-server-5",
            "label": "conn.close()",
            "kind": "sortie",
            "payload": "connexion fermée",
            "why": "Fermer seulement après l’échange."
          },
          {
            "id": "net-server-x1",
            "label": "data = serveur.recv(1024)",
            "kind": "donnée",
            "payload": "",
            "why": "La socket d’écoute accepte ; la connexion dédiée reçoit."
          }
        ],
        "slots": [
          {
            "expected": "net-server-1",
            "label": "Instruction 1"
          },
          {
            "expected": "net-server-2",
            "label": "Instruction 2"
          },
          {
            "expected": "net-server-3",
            "label": "Instruction 3"
          },
          {
            "expected": "net-server-4",
            "label": "Instruction 4"
          },
          {
            "expected": "net-server-5",
            "label": "Instruction 5"
          }
        ]
      },
      {
        "id": "net-clients",
        "title": "Un client, un thread",
        "brief": "Le serveur écoute déjà. Assemble le parcours pour traiter un nouveau client sans bloquer toute l’écoute.",
        "source": "py-sock",
        "mode": "flow",
        "initial": "Client B se connecte",
        "output": "B traité et écoute disponible",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "net-clients-1",
            "label": "accept()",
            "kind": "réseau",
            "payload": "conn B",
            "why": "Le serveur accepte une connexion."
          },
          {
            "id": "net-clients-2",
            "label": "Thread(target=gerer_client, args=(conn,))",
            "kind": "code",
            "payload": "thread B créé",
            "why": "Créer un thread pour la fonction de traitement."
          },
          {
            "id": "net-clients-3",
            "label": "thread.start()",
            "kind": "appel",
            "payload": "thread B lancé",
            "why": "start déclenche la fonction dans un autre thread."
          },
          {
            "id": "net-clients-4",
            "label": "Boucle d’acceptation reprend",
            "kind": "condition",
            "payload": "serveur disponible pour C",
            "why": "Le thread principal peut accepter un autre client."
          },
          {
            "id": "net-clients-x1",
            "label": "thread.run()",
            "kind": "appel",
            "payload": "",
            "why": "run appelé directement ne lance pas un nouveau thread."
          }
        ],
        "slots": [
          {
            "expected": "net-clients-1",
            "label": "Étape 1"
          },
          {
            "expected": "net-clients-2",
            "label": "Étape 2"
          },
          {
            "expected": "net-clients-3",
            "label": "Étape 3"
          },
          {
            "expected": "net-clients-4",
            "label": "Étape 4"
          }
        ]
      }
    ]
  },
  {
    "id": "sql",
    "title": "SQL",
    "desc": "Écriture, exécution logique, jointures et transactions.",
    "icon": "🗃️",
    "missions": [
      {
        "id": "sql-write",
        "title": "Écrire une requête groupée",
        "brief": "Dans ce scénario, écris la requête SQL qui sélectionne les villes ayant au moins deux entreprises actives, triées par nombre.",
        "source": "sq-group",
        "mode": "code",
        "initial": "Requête à écrire",
        "output": "Requête SQL structurée",
        "tip": "",
        "lesson": "Ordre d’écriture ≠ ordre logique d’exécution.",
        "tiles": [
          {
            "id": "sql-write-1",
            "label": "SELECT ville, COUNT(*) AS nb",
            "kind": "code",
            "payload": "colonnes du résultat",
            "why": "SELECT est écrit en premier."
          },
          {
            "id": "sql-write-2",
            "label": "FROM entreprise",
            "kind": "base",
            "payload": "table source",
            "why": "FROM indique les données."
          },
          {
            "id": "sql-write-3",
            "label": "WHERE actif = 1",
            "kind": "condition",
            "payload": "filtre des lignes",
            "why": "WHERE est écrit avant GROUP BY."
          },
          {
            "id": "sql-write-4",
            "label": "GROUP BY ville",
            "kind": "traitement",
            "payload": "groupes par ville",
            "why": "Regroupe les lignes retenues."
          },
          {
            "id": "sql-write-5",
            "label": "HAVING COUNT(*) >= 2",
            "kind": "condition",
            "payload": "filtre les groupes",
            "why": "HAVING intervient après le regroupement."
          },
          {
            "id": "sql-write-6",
            "label": "ORDER BY nb DESC",
            "kind": "sortie",
            "payload": "résultat trié",
            "why": "ORDER BY est écrit à la fin de cette requête."
          },
          {
            "id": "sql-write-x1",
            "label": "WHERE COUNT(*) >= 2",
            "kind": "condition",
            "payload": "",
            "why": "WHERE ne peut pas filtrer un agrégat de ce groupe."
          }
        ],
        "slots": [
          {
            "expected": "sql-write-1",
            "label": "Instruction 1"
          },
          {
            "expected": "sql-write-2",
            "label": "Instruction 2"
          },
          {
            "expected": "sql-write-3",
            "label": "Instruction 3"
          },
          {
            "expected": "sql-write-4",
            "label": "Instruction 4"
          },
          {
            "expected": "sql-write-5",
            "label": "Instruction 5"
          },
          {
            "expected": "sql-write-6",
            "label": "Instruction 6"
          }
        ]
      },
      {
        "id": "sql-exec",
        "title": "Suivre l’exécution logique",
        "brief": "Les lignes fictives sont Limoges active, Limoges active, Guéret active, Guéret inactive. Suis FROM → résultat.",
        "source": "sq-select",
        "mode": "flow",
        "initial": "Table : 4 entreprises fictives",
        "output": "Limoges | 2",
        "tip": "Ici, on n’écrit pas SQL : on suit son ordre logique.",
        "lesson": "",
        "tiles": [
          {
            "id": "sql-exec-1",
            "label": "FROM entreprise",
            "kind": "base",
            "payload": "4 lignes",
            "why": "Identifier la table source."
          },
          {
            "id": "sql-exec-2",
            "label": "WHERE actif = 1",
            "kind": "condition",
            "payload": "3 lignes : L, L, G",
            "why": "Filtrer avant les groupes."
          },
          {
            "id": "sql-exec-3",
            "label": "GROUP BY ville",
            "kind": "traitement",
            "payload": "Limoges : 2 ; Guéret : 1",
            "why": "Former les groupes."
          },
          {
            "id": "sql-exec-4",
            "label": "HAVING COUNT(*) >= 2",
            "kind": "condition",
            "payload": "1 groupe : Limoges",
            "why": "Filtrer les groupes."
          },
          {
            "id": "sql-exec-5",
            "label": "SELECT ville, COUNT(*) AS nb",
            "kind": "code",
            "payload": "Limoges, 2",
            "why": "Projeter les colonnes."
          },
          {
            "id": "sql-exec-6",
            "label": "ORDER BY nb DESC",
            "kind": "sortie",
            "payload": "Limoges | 2",
            "why": "Trier le résultat."
          }
        ],
        "slots": [
          {
            "expected": "sql-exec-1",
            "label": "Étape 1"
          },
          {
            "expected": "sql-exec-2",
            "label": "Étape 2"
          },
          {
            "expected": "sql-exec-3",
            "label": "Étape 3"
          },
          {
            "expected": "sql-exec-4",
            "label": "Étape 4"
          },
          {
            "expected": "sql-exec-5",
            "label": "Étape 5"
          },
          {
            "expected": "sql-exec-6",
            "label": "Étape 6"
          }
        ]
      },
      {
        "id": "sql-join",
        "title": "Trouver les entreprises sans mesure",
        "brief": "Assemble une anti-jointure qui conserve les entreprises puis répond : lesquelles n’ont aucune mesure ?",
        "source": "sq-join",
        "mode": "flow",
        "initial": "A, B, C ; seules A et B ont une mesure",
        "output": "C",
        "tip": "En mode flux, suis l’ordre logique, pas l’ordre de rédaction.",
        "lesson": "",
        "tiles": [
          {
            "id": "sql-join-1",
            "label": "FROM entreprise e",
            "kind": "base",
            "payload": "A, B, C",
            "why": "Partir de toutes les entreprises."
          },
          {
            "id": "sql-join-2",
            "label": "LEFT JOIN mesure m ON m.entreprise_id=e.id",
            "kind": "traitement",
            "payload": "A:85, B:90, C:NULL",
            "why": "Conserver C sans correspondance."
          },
          {
            "id": "sql-join-3",
            "label": "WHERE m.id IS NULL",
            "kind": "condition",
            "payload": "C seule",
            "why": "Filtrer sur la clé enfant absente."
          },
          {
            "id": "sql-join-4",
            "label": "SELECT e.nom",
            "kind": "sortie",
            "payload": "C",
            "why": "Projection finale logique."
          },
          {
            "id": "sql-join-x1",
            "label": "INNER JOIN mesure m ON m.entreprise_id=e.id",
            "kind": "traitement",
            "payload": "",
            "why": "C disparaît avec INNER JOIN."
          }
        ],
        "slots": [
          {
            "expected": "sql-join-1",
            "label": "Étape 1"
          },
          {
            "expected": "sql-join-2",
            "label": "Étape 2"
          },
          {
            "expected": "sql-join-3",
            "label": "Étape 3"
          },
          {
            "expected": "sql-join-4",
            "label": "Étape 4"
          }
        ]
      },
      {
        "id": "sql-tx",
        "title": "Annuler un UPDATE de test",
        "brief": "Tu testes une modification qui ne doit pas être enregistrée. Assemble une transaction (SQLite ou InnoDB).",
        "source": "sq-tx",
        "mode": "flow",
        "initial": "effectif = 6",
        "output": "effectif = 6",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "sql-tx-1",
            "label": "BEGIN",
            "kind": "base",
            "payload": "transaction ouverte",
            "why": "Démarrer la transaction."
          },
          {
            "id": "sql-tx-2",
            "label": "UPDATE entreprise SET effectif=10 WHERE id=2",
            "kind": "traitement",
            "payload": "effectif temporaire : 10",
            "why": "Modifier une ligne dans la transaction."
          },
          {
            "id": "sql-tx-3",
            "label": "SELECT effectif FROM entreprise WHERE id=2",
            "kind": "donnée",
            "payload": "10 visible dans la transaction",
            "why": "Vérifier la modification."
          },
          {
            "id": "sql-tx-4",
            "label": "ROLLBACK",
            "kind": "sortie",
            "payload": "effectif initial : 6",
            "why": "Annuler la modification non validée."
          },
          {
            "id": "sql-tx-x1",
            "label": "COMMIT",
            "kind": "sortie",
            "payload": "",
            "why": "COMMIT validerait alors que le scénario demande d’annuler."
          }
        ],
        "slots": [
          {
            "expected": "sql-tx-1",
            "label": "Étape 1"
          },
          {
            "expected": "sql-tx-2",
            "label": "Étape 2"
          },
          {
            "expected": "sql-tx-3",
            "label": "Étape 3"
          },
          {
            "expected": "sql-tx-4",
            "label": "Étape 4"
          }
        ]
      }
    ]
  },
  {
    "id": "orm",
    "title": "ORM SQLAlchemy",
    "desc": "Le voyage d’un objet Python vers la base.",
    "icon": "🔗",
    "missions": [
      {
        "id": "orm-insert",
        "title": "De l’objet à la ligne SQL",
        "brief": "Suis la vie d’une nouvelle entreprise avec flush explicite puis commit. La session est déjà ouverte.",
        "source": "or-session",
        "mode": "flow",
        "initial": "Objet à créer",
        "output": "Ligne enregistrée",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "orm-insert-1",
            "label": "e = Entreprise(nom=\"Test\")",
            "kind": "donnée",
            "payload": "objet transient",
            "why": "Définition en mémoire."
          },
          {
            "id": "orm-insert-2",
            "label": "session.add(e)",
            "kind": "appel",
            "payload": "objet pending",
            "why": "La session suit l’objet."
          },
          {
            "id": "orm-insert-3",
            "label": "session.flush()",
            "kind": "base",
            "payload": "INSERT dans transaction ; id attribué",
            "why": "Le SQL est envoyé, pas encore validé."
          },
          {
            "id": "orm-insert-4",
            "label": "session.commit()",
            "kind": "sortie",
            "payload": "transaction validée",
            "why": "La modification devient durable."
          },
          {
            "id": "orm-insert-x1",
            "label": "session.rollback()",
            "kind": "sortie",
            "payload": "",
            "why": "Annule la transaction : la ligne ne serait pas enregistrée."
          }
        ],
        "slots": [
          {
            "expected": "orm-insert-1",
            "label": "Étape 1"
          },
          {
            "expected": "orm-insert-2",
            "label": "Étape 2"
          },
          {
            "expected": "orm-insert-3",
            "label": "Étape 3"
          },
          {
            "expected": "orm-insert-4",
            "label": "Étape 4"
          }
        ]
      },
      {
        "id": "orm-read",
        "title": "Construire puis exécuter",
        "brief": "Récupère une liste d’objets de la classe Entreprise. La session et les imports sont prêts.",
        "source": "or-select",
        "mode": "code",
        "initial": "Session ouverte",
        "output": "Liste d’objets",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "orm-read-1",
            "label": "req = select(Entreprise)",
            "kind": "code",
            "payload": "requête SQLAlchemy construite",
            "why": "select ne suffit pas à exécuter."
          },
          {
            "id": "orm-read-2",
            "label": "resultat = session.scalars(req)",
            "kind": "appel",
            "payload": "résultat scalaire (objets)",
            "why": "scalars exécute et expose les entités."
          },
          {
            "id": "orm-read-3",
            "label": "liste = resultat.all()",
            "kind": "traitement",
            "payload": "liste des objets",
            "why": "all récupère les valeurs restantes."
          },
          {
            "id": "orm-read-4",
            "label": "print(liste)",
            "kind": "sortie",
            "payload": "liste affichée",
            "why": "On affiche après récupération."
          },
          {
            "id": "orm-read-x1",
            "label": "liste = req.all()",
            "kind": "traitement",
            "payload": "",
            "why": "Une instruction select n’est pas encore un résultat."
          }
        ],
        "slots": [
          {
            "expected": "orm-read-1",
            "label": "Instruction 1"
          },
          {
            "expected": "orm-read-2",
            "label": "Instruction 2"
          },
          {
            "expected": "orm-read-3",
            "label": "Instruction 3"
          },
          {
            "expected": "orm-read-4",
            "label": "Instruction 4"
          }
        ]
      },
      {
        "id": "orm-rel",
        "title": "Relier les bons éléments",
        "brief": "Associe chaque brique à son rôle. Scénario : une entreprise possède plusieurs mesures.",
        "source": "or-rel",
        "mode": "tree",
        "initial": "Modèle 1 → N",
        "output": "Relations cohérentes",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "orm-rel-1",
            "label": "class Entreprise(Base)",
            "kind": "code",
            "payload": "table parent",
            "why": "La classe représente la table parent."
          },
          {
            "id": "orm-rel-2",
            "label": "entreprise_id = mapped_column(ForeignKey(\"entreprise.id\"))",
            "kind": "base",
            "payload": "clé étrangère de Mesure",
            "why": "La FK se place côté plusieurs."
          },
          {
            "id": "orm-rel-3",
            "label": "mesures = relationship(back_populates=\"entreprise\")",
            "kind": "traitement",
            "payload": "navigation parent → enfants",
            "why": "Le parent possède une collection."
          },
          {
            "id": "orm-rel-4",
            "label": "entreprise = relationship(back_populates=\"mesures\")",
            "kind": "traitement",
            "payload": "navigation enfant → parent",
            "why": "L’enfant référence son parent."
          },
          {
            "id": "orm-rel-x1",
            "label": "ForeignKey(\"Mesure.mesures\")",
            "kind": "base",
            "payload": "",
            "why": "La clé étrangère vise une table et une colonne SQL, pas un attribut de relation."
          }
        ],
        "slots": [
          {
            "expected": "orm-rel-1",
            "label": "Classe parent"
          },
          {
            "expected": "orm-rel-2",
            "label": "Colonne SQL côté enfant"
          },
          {
            "expected": "orm-rel-3",
            "label": "Attribut Python côté parent"
          },
          {
            "expected": "orm-rel-4",
            "label": "Attribut Python côté enfant"
          }
        ]
      }
    ]
  },
  {
    "id": "http",
    "title": "HTTP et API REST",
    "desc": "Requêtes, statuts, tokens et validation.",
    "icon": "🌐",
    "missions": [
      {
        "id": "http-request",
        "title": "Construire un message HTTP",
        "brief": "Assemble une requête POST texte HTTP/1.1 vers une API JSON fictive. L’ordre choisi des en-têtes est conventionnel.",
        "source": "ap-msg",
        "mode": "code",
        "initial": "Demande de création",
        "output": "Message HTTP prêt",
        "tip": "Dans ce puzzle, Host puis Content-Type puis longueur ; l’ordre des en-têtes n’est pas une règle générale.",
        "lesson": "",
        "tiles": [
          {
            "id": "http-request-1",
            "label": "POST /api/mesures HTTP/1.1",
            "kind": "requête",
            "payload": "méthode et cible",
            "why": "La ligne de départ vient en premier."
          },
          {
            "id": "http-request-2",
            "label": "Host: exemple.test",
            "kind": "réseau",
            "payload": "hôte identifié",
            "why": "Host identifie l’hôte en HTTP/1.1."
          },
          {
            "id": "http-request-3",
            "label": "Content-Type: application/json",
            "kind": "donnée",
            "payload": "format annoncé",
            "why": "Content-Type décrit le corps."
          },
          {
            "id": "http-request-4",
            "label": "Content-Length: 9",
            "kind": "donnée",
            "payload": "9 octets",
            "why": "Déclare la longueur du corps ASCII {\"nb\": 2}."
          },
          {
            "id": "http-request-5",
            "label": "(ligne vide)",
            "kind": "code",
            "payload": "fin des en-têtes",
            "why": "La ligne vide sépare en-têtes et corps."
          },
          {
            "id": "http-request-6",
            "label": "{\"nb\": 2}",
            "kind": "donnée",
            "payload": "corps JSON",
            "why": "Les données suivent le séparateur."
          },
          {
            "id": "http-request-x1",
            "label": "HTTP/1.1 201 Created",
            "kind": "réponse",
            "payload": "",
            "why": "C’est une ligne de réponse, pas de requête."
          }
        ],
        "slots": [
          {
            "expected": "http-request-1",
            "label": "Instruction 1"
          },
          {
            "expected": "http-request-2",
            "label": "Instruction 2"
          },
          {
            "expected": "http-request-3",
            "label": "Instruction 3"
          },
          {
            "expected": "http-request-4",
            "label": "Instruction 4"
          },
          {
            "expected": "http-request-5",
            "label": "Instruction 5"
          },
          {
            "expected": "http-request-6",
            "label": "Instruction 6"
          }
        ]
      },
      {
        "id": "http-token",
        "title": "Authentification et accès",
        "brief": "Connecte une utilisatrice, puis lis une ressource protégée.",
        "source": "ap-auth",
        "mode": "flow",
        "initial": "Utilisateur non connecté",
        "output": "Profil récupéré",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "http-token-1",
            "label": "POST /api/token/",
            "kind": "requête",
            "payload": "identifiants envoyés via HTTPS",
            "why": "Demander un jeton."
          },
          {
            "id": "http-token-2",
            "label": "Vérifier les identifiants",
            "kind": "sécurité",
            "payload": "identité valide",
            "why": "Le serveur vérifie les identifiants."
          },
          {
            "id": "http-token-3",
            "label": "Retour access token",
            "kind": "réponse",
            "payload": "jeton reçu par client",
            "why": "Le client reçoit une preuve temporaire."
          },
          {
            "id": "http-token-4",
            "label": "GET /api/me + Authorization: Bearer …",
            "kind": "requête",
            "payload": "jeton joint à la demande",
            "why": "La requête protégée inclut le jeton."
          },
          {
            "id": "http-token-5",
            "label": "Vérifier signature, expiration et droits",
            "kind": "sécurité",
            "payload": "accès autorisé",
            "why": "Ne pas confondre authentification et autorisation."
          },
          {
            "id": "http-token-6",
            "label": "200 OK + profil",
            "kind": "sortie",
            "payload": "profil JSON",
            "why": "Retourner les données si autorisé."
          },
          {
            "id": "http-token-x1",
            "label": "Partager SECRET_KEY avec le client",
            "kind": "sécurité",
            "payload": "",
            "why": "La clé de signature secrète ne doit jamais être envoyée au client."
          }
        ],
        "slots": [
          {
            "expected": "http-token-1",
            "label": "Étape 1"
          },
          {
            "expected": "http-token-2",
            "label": "Étape 2"
          },
          {
            "expected": "http-token-3",
            "label": "Étape 3"
          },
          {
            "expected": "http-token-4",
            "label": "Étape 4"
          },
          {
            "expected": "http-token-5",
            "label": "Étape 5"
          },
          {
            "expected": "http-token-6",
            "label": "Étape 6"
          }
        ]
      },
      {
        "id": "http-crud",
        "title": "Choisir les méthodes CRUD",
        "brief": "Associe chaque demande métier à sa méthode HTTP (PUT = remplacement complet).",
        "source": "ap-methods",
        "mode": "tree",
        "initial": "Demandes CRUD",
        "output": "Contrats HTTP corrects",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "http-crud-1",
            "label": "GET /api/produits",
            "kind": "requête",
            "payload": "lecture",
            "why": "GET lit la collection."
          },
          {
            "id": "http-crud-2",
            "label": "POST /api/produits",
            "kind": "requête",
            "payload": "création",
            "why": "POST crée dans la collection."
          },
          {
            "id": "http-crud-3",
            "label": "PUT /api/produits/2",
            "kind": "requête",
            "payload": "remplacement",
            "why": "PUT remplace la représentation ciblée."
          },
          {
            "id": "http-crud-4",
            "label": "PATCH /api/produits/2",
            "kind": "requête",
            "payload": "modification partielle",
            "why": "PATCH modifie certains champs."
          },
          {
            "id": "http-crud-5",
            "label": "DELETE /api/produits/2",
            "kind": "requête",
            "payload": "suppression",
            "why": "DELETE supprime la ressource."
          },
          {
            "id": "http-crud-x1",
            "label": "GET /api/produits/delete/2",
            "kind": "requête",
            "payload": "",
            "why": "GET ne devrait pas demander une suppression."
          }
        ],
        "slots": [
          {
            "expected": "http-crud-1",
            "label": "Lire la liste"
          },
          {
            "expected": "http-crud-2",
            "label": "Créer un produit"
          },
          {
            "expected": "http-crud-3",
            "label": "Remplacer le produit 2"
          },
          {
            "expected": "http-crud-4",
            "label": "Changer seulement le prix"
          },
          {
            "expected": "http-crud-5",
            "label": "Supprimer le produit 2"
          }
        ]
      },
      {
        "id": "http-errors",
        "title": "Trouver le bon statut",
        "brief": "Chaque situation doit recevoir le code le plus adapté.",
        "source": "ap-err",
        "mode": "tree",
        "initial": "5 incidents fictifs",
        "output": "Statuts cohérents",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "http-errors-1",
            "label": "400 Bad Request",
            "kind": "réponse",
            "payload": "données invalides",
            "why": "La requête est invalide."
          },
          {
            "id": "http-errors-2",
            "label": "401 Unauthorized",
            "kind": "réponse",
            "payload": "identité absente/invalide",
            "why": "Authentification requise."
          },
          {
            "id": "http-errors-3",
            "label": "403 Forbidden",
            "kind": "réponse",
            "payload": "droits insuffisants",
            "why": "Accès refusé."
          },
          {
            "id": "http-errors-4",
            "label": "404 Not Found",
            "kind": "réponse",
            "payload": "ressource absente",
            "why": "Ressource introuvable."
          },
          {
            "id": "http-errors-5",
            "label": "409 Conflict",
            "kind": "réponse",
            "payload": "conflit d’état",
            "why": "La demande entre en conflit avec l’état existant."
          },
          {
            "id": "http-errors-x1",
            "label": "200 OK",
            "kind": "réponse",
            "payload": "",
            "why": "Ce code annoncerait un succès malgré une erreur."
          }
        ],
        "slots": [
          {
            "expected": "http-errors-1",
            "label": "JSON mal formé"
          },
          {
            "expected": "http-errors-2",
            "label": "Jeton manquant"
          },
          {
            "expected": "http-errors-3",
            "label": "Connectée sans permission"
          },
          {
            "expected": "http-errors-4",
            "label": "Produit inexistant"
          },
          {
            "expected": "http-errors-5",
            "label": "Clé unique déjà utilisée (conflit)"
          }
        ]
      }
    ]
  },
  {
    "id": "tree",
    "title": "Arborescence d’un projet",
    "desc": "Classe les fichiers et identifie où intervenir.",
    "icon": "📂",
    "missions": [
      {
        "id": "tree-python",
        "title": "Ranger le projet Python",
        "brief": "Dans cette architecture proposée, place les fichiers dans les bons dossiers.",
        "source": "me-arch-tree",
        "mode": "tree",
        "initial": "5 fichiers à ranger",
        "output": "Arborescence complète",
        "tip": "",
        "lesson": "Ce rangement est une architecture proposée, pas une obligation de Python.",
        "tiles": [
          {
            "id": "tree-python-1",
            "label": "main.py",
            "kind": "code",
            "payload": "point d’entrée",
            "why": "Le projet est lancé depuis main.py."
          },
          {
            "id": "tree-python-2",
            "label": "calculs.py",
            "kind": "traitement",
            "payload": "fonctions métier",
            "why": "Les calculs vivent dans services."
          },
          {
            "id": "tree-python-3",
            "label": "entreprise.py",
            "kind": "donnée",
            "payload": "modèle métier",
            "why": "Le modèle décrit les objets."
          },
          {
            "id": "tree-python-4",
            "label": "test_calculs.py",
            "kind": "test",
            "payload": "tests unitaires",
            "why": "Les tests sont isolés dans tests/."
          },
          {
            "id": "tree-python-5",
            "label": "requirements.txt",
            "kind": "config",
            "payload": "dépendances à installer",
            "why": "Le fichier documente les dépendances."
          },
          {
            "id": "tree-python-x1",
            "label": ".venv/",
            "kind": "config",
            "payload": "",
            "why": "C’est un dossier d’environnement, pas un fichier de dépendances."
          }
        ],
        "slots": [
          {
            "expected": "tree-python-1",
            "label": "projet/ • point d’entrée"
          },
          {
            "expected": "tree-python-2",
            "label": "projet/services/"
          },
          {
            "expected": "tree-python-3",
            "label": "projet/models/"
          },
          {
            "expected": "tree-python-4",
            "label": "projet/tests/"
          },
          {
            "expected": "tree-python-5",
            "label": "projet/ • dépendances"
          }
        ]
      },
      {
        "id": "tree-django",
        "title": "Où modifier MediShop ?",
        "brief": "Associe les demandes au fichier correspondant dans une application Django REST de type MediShop.",
        "source": "ap-layers",
        "mode": "tree",
        "initial": "Tickets de développement",
        "output": "Les 5 responsabilités sont localisées",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "tree-django-1",
            "label": "urls.py",
            "kind": "requête",
            "payload": "router",
            "why": "Le routeur associe les chemins aux vues."
          },
          {
            "id": "tree-django-2",
            "label": "views.py",
            "kind": "appel",
            "payload": "contrôleur",
            "why": "La vue orchestre la requête."
          },
          {
            "id": "tree-django-3",
            "label": "serializers.py",
            "kind": "condition",
            "payload": "validation JSON",
            "why": "Le serializer convertit et valide les données."
          },
          {
            "id": "tree-django-4",
            "label": "models.py",
            "kind": "base",
            "payload": "modèle et champs",
            "why": "Le modèle décrit la structure persistée."
          },
          {
            "id": "tree-django-5",
            "label": "services.py",
            "kind": "traitement",
            "payload": "règles métier",
            "why": "Dans l’architecture proposée, le service porte les calculs."
          },
          {
            "id": "tree-django-x1",
            "label": "settings.py",
            "kind": "config",
            "payload": "",
            "why": "Les réglages globaux ne sont pas la meilleure place pour ces changements."
          }
        ],
        "slots": [
          {
            "expected": "tree-django-1",
            "label": "Ajouter une URL"
          },
          {
            "expected": "tree-django-2",
            "label": "Choisir le traitement HTTP"
          },
          {
            "expected": "tree-django-3",
            "label": "Valider le champ quantite"
          },
          {
            "expected": "tree-django-4",
            "label": "Ajouter le champ stock en base"
          },
          {
            "expected": "tree-django-5",
            "label": "Calculer le total métier"
          }
        ]
      },
      {
        "id": "tree-env",
        "title": "Fichiers et environnement",
        "brief": "Associe chaque élément à sa fonction.",
        "source": "me-venv-how",
        "mode": "tree",
        "initial": "Projet reproductible",
        "output": "Rôles identifiés",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "tree-env-1",
            "label": ".venv/",
            "kind": "config",
            "payload": "paquets isolés",
            "why": "Un environnement par projet."
          },
          {
            "id": "tree-env-2",
            "label": "requirements.txt",
            "kind": "config",
            "payload": "liste des dépendances",
            "why": "Permet de reproduire les installations."
          },
          {
            "id": "tree-env-3",
            "label": ".gitignore",
            "kind": "config",
            "payload": "exclusions Git",
            "why": "Évite par exemple de versionner .venv et .env."
          },
          {
            "id": "tree-env-4",
            "label": "__init__.py",
            "kind": "code",
            "payload": "package Python classique",
            "why": "Initialise un package classique et peut être vide."
          },
          {
            "id": "tree-env-5",
            "label": "__main__.py",
            "kind": "code",
            "payload": "point d’entrée du package",
            "why": "python -m package peut lancer ce fichier."
          },
          {
            "id": "tree-env-x1",
            "label": "README.md",
            "kind": "config",
            "payload": "",
            "why": "Documente le projet mais ne joue aucun de ces rôles précis."
          }
        ],
        "slots": [
          {
            "expected": "tree-env-1",
            "label": "Environnement virtuel"
          },
          {
            "expected": "tree-env-2",
            "label": "Liste de bibliothèques"
          },
          {
            "expected": "tree-env-3",
            "label": "Fichiers à ignorer"
          },
          {
            "expected": "tree-env-4",
            "label": "Initialisation package"
          },
          {
            "expected": "tree-env-5",
            "label": "Exécution python -m package"
          }
        ]
      }
    ]
  },
  {
    "id": "architecture",
    "title": "Architecture : couches et flux",
    "desc": "Visualise les échanges et les responsabilités.",
    "icon": "🧩",
    "missions": [
      {
        "id": "arch-post",
        "title": "Mission PréventIA : enregistrer une mesure",
        "brief": "La mesure fictive {\"poste\":\"Scie\",\"nb\":2} part du navigateur. Assemble le flux imposé par cette architecture API en couches.",
        "source": "ap-layers",
        "mode": "flow",
        "initial": "Formulaire rempli (fictif)",
        "output": "201 Created → interface",
        "tip": "Les permissions et la validation doivent être réalisées avant une écriture. Cette architecture est un exemple.",
        "lesson": "",
        "tiles": [
          {
            "id": "arch-post-1",
            "label": "Interface utilisateur",
            "kind": "interface",
            "payload": "formulaire → JSON",
            "why": "Le front collecte les données et envoie la requête."
          },
          {
            "id": "arch-post-2",
            "label": "Router / route URL",
            "kind": "requête",
            "payload": "POST /api/mesures → contrôleur",
            "why": "La route choisit le traitement."
          },
          {
            "id": "arch-post-3",
            "label": "Authentification + guard",
            "kind": "sécurité",
            "payload": "identité et permissions validées",
            "why": "Les accès protégés passent par les contrôles."
          },
          {
            "id": "arch-post-4",
            "label": "Contrôleur / view",
            "kind": "appel",
            "payload": "appel de la validation",
            "why": "Le contrôleur orchestre l’action."
          },
          {
            "id": "arch-post-5",
            "label": "Serializer / DTO",
            "kind": "condition",
            "payload": "données validées : Scie, 2",
            "why": "Le contrat d’entrée est contrôlé."
          },
          {
            "id": "arch-post-6",
            "label": "Service métier",
            "kind": "traitement",
            "payload": "règle métier appliquée",
            "why": "Le métier décide sans dépendre directement du HTTP."
          },
          {
            "id": "arch-post-7",
            "label": "Repository / ORM",
            "kind": "base",
            "payload": "requête INSERT paramétrée",
            "why": "La couche données traduit en SQL."
          },
          {
            "id": "arch-post-8",
            "label": "Base de données",
            "kind": "base",
            "payload": "id = 12 ; écriture validée",
            "why": "La transaction persiste les données."
          },
          {
            "id": "arch-post-9",
            "label": "Réponse HTTP",
            "kind": "sortie",
            "payload": "201 Created + {\"id\":12}",
            "why": "Le contrôleur renvoie la réponse au client."
          },
          {
            "id": "arch-post-x1",
            "label": "Écrire directement depuis le front",
            "kind": "base",
            "payload": "",
            "why": "Contournerait les contrôles et les règles de cette architecture."
          },
          {
            "id": "arch-post-x2",
            "label": "Serializer après INSERT",
            "kind": "condition",
            "payload": "",
            "why": "Une donnée non validée pourrait arriver en base."
          }
        ],
        "slots": [
          {
            "expected": "arch-post-1",
            "label": "Étape 1"
          },
          {
            "expected": "arch-post-2",
            "label": "Étape 2"
          },
          {
            "expected": "arch-post-3",
            "label": "Étape 3"
          },
          {
            "expected": "arch-post-4",
            "label": "Étape 4"
          },
          {
            "expected": "arch-post-5",
            "label": "Étape 5"
          },
          {
            "expected": "arch-post-6",
            "label": "Étape 6"
          },
          {
            "expected": "arch-post-7",
            "label": "Étape 7"
          },
          {
            "expected": "arch-post-8",
            "label": "Étape 8"
          },
          {
            "expected": "arch-post-9",
            "label": "Étape 9"
          }
        ]
      },
      {
        "id": "arch-read",
        "title": "Lire les données en MVC",
        "brief": "Suis le chemin d’une page de liste dans un MVC simplifié.",
        "source": "me-arch-mvc",
        "mode": "flow",
        "initial": "GET /produits",
        "output": "Vue affichée",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "arch-read-1",
            "label": "Utilisateur demande /produits",
            "kind": "interface",
            "payload": "requête entrante",
            "why": "L’utilisateur déclenche l’action."
          },
          {
            "id": "arch-read-2",
            "label": "Routeur",
            "kind": "requête",
            "payload": "route vers action index",
            "why": "Il dirige vers le contrôleur."
          },
          {
            "id": "arch-read-3",
            "label": "Contrôleur",
            "kind": "appel",
            "payload": "demande de données",
            "why": "Le contrôleur déclenche le traitement."
          },
          {
            "id": "arch-read-4",
            "label": "Modèle / accès données",
            "kind": "base",
            "payload": "liste de produits",
            "why": "Le modèle fournit les données."
          },
          {
            "id": "arch-read-5",
            "label": "Vue",
            "kind": "traitement",
            "payload": "HTML généré",
            "why": "La vue met en forme pour l’utilisateur."
          },
          {
            "id": "arch-read-6",
            "label": "Navigateur",
            "kind": "sortie",
            "payload": "liste affichée",
            "why": "Le client reçoit la page."
          },
          {
            "id": "arch-read-x1",
            "label": "Vue écrit la base directement",
            "kind": "base",
            "payload": "",
            "why": "Ce n’est pas la séparation de responsabilités de ce scénario."
          }
        ],
        "slots": [
          {
            "expected": "arch-read-1",
            "label": "Étape 1"
          },
          {
            "expected": "arch-read-2",
            "label": "Étape 2"
          },
          {
            "expected": "arch-read-3",
            "label": "Étape 3"
          },
          {
            "expected": "arch-read-4",
            "label": "Étape 4"
          },
          {
            "expected": "arch-read-5",
            "label": "Étape 5"
          },
          {
            "expected": "arch-read-6",
            "label": "Étape 6"
          }
        ]
      },
      {
        "id": "arch-fail",
        "title": "Une requête invalide doit s’arrêter",
        "brief": "Le JSON contient une quantité invalide. Reconstitue le parcours d’échec attendu : aucune écriture ne doit partir en base.",
        "source": "ap-err",
        "mode": "flow",
        "initial": "POST /api/mesures : quantité \"abc\"",
        "output": "400, aucune écriture",
        "tip": "",
        "lesson": "Le blocage est ici un comportement correct : il protège la cohérence des données.",
        "tiles": [
          {
            "id": "arch-fail-1",
            "label": "Router",
            "kind": "requête",
            "payload": "route trouvée",
            "why": "Le chemin est reconnu."
          },
          {
            "id": "arch-fail-2",
            "label": "Authentification + permission",
            "kind": "sécurité",
            "payload": "accès accepté",
            "why": "Les accès sont contrôlés."
          },
          {
            "id": "arch-fail-3",
            "label": "Parser + serializer",
            "kind": "condition",
            "payload": "quantite = \"abc\" → rejet",
            "why": "La valeur ne respecte pas le contrat."
          },
          {
            "id": "arch-fail-4",
            "label": "Contrôleur → réponse 400",
            "kind": "sortie",
            "payload": "400 Bad Request",
            "why": "Le parcours s’arrête avant service et base."
          },
          {
            "id": "arch-fail-x1",
            "label": "Service puis INSERT",
            "kind": "base",
            "payload": "",
            "why": "La validation a échoué, aucune écriture ne doit avoir lieu."
          },
          {
            "id": "arch-fail-x2",
            "label": "201 Created",
            "kind": "réponse",
            "payload": "",
            "why": "Ne pas annoncer une création réussie."
          }
        ],
        "slots": [
          {
            "expected": "arch-fail-1",
            "label": "Étape 1"
          },
          {
            "expected": "arch-fail-2",
            "label": "Étape 2"
          },
          {
            "expected": "arch-fail-3",
            "label": "Étape 3"
          },
          {
            "expected": "arch-fail-4",
            "label": "Étape 4"
          }
        ]
      }
    ]
  },
  {
    "id": "chronology",
    "title": "Chronologie de projet",
    "desc": "Décompose un projet et les étapes Git/ML.",
    "icon": "🗓️",
    "missions": [
      {
        "id": "chrono-git",
        "title": "Une journée avec Git",
        "brief": "Branche de travail existante, dépôt propre au départ ; récupère les changements, modifie puis publie.",
        "source": "me-git",
        "mode": "flow",
        "initial": "Dépôt à jour à reprendre",
        "output": "Commit publié",
        "tip": "Le scénario présuppose une branche sans conflit et un remote configuré.",
        "lesson": "",
        "tiles": [
          {
            "id": "chrono-git-1",
            "label": "git pull",
            "kind": "config",
            "payload": "branche locale actualisée",
            "why": "Récupérer et intégrer les changements distants (selon configuration)."
          },
          {
            "id": "chrono-git-2",
            "label": "Modifier le code",
            "kind": "code",
            "payload": "fichiers modifiés",
            "why": "Faire un changement."
          },
          {
            "id": "chrono-git-3",
            "label": "Lancer les tests",
            "kind": "test",
            "payload": "tests verts",
            "why": "Vérifier le changement avant le commit."
          },
          {
            "id": "chrono-git-4",
            "label": "git add .",
            "kind": "config",
            "payload": "changements sélectionnés",
            "why": "Préparer l’index."
          },
          {
            "id": "chrono-git-5",
            "label": "git commit -m \"Ajout atelier\"",
            "kind": "config",
            "payload": "commit local",
            "why": "Créer un instantané versionné."
          },
          {
            "id": "chrono-git-6",
            "label": "git push",
            "kind": "sortie",
            "payload": "branche distante mise à jour",
            "why": "Publier les commits."
          },
          {
            "id": "chrono-git-x1",
            "label": "git push avant commit",
            "kind": "config",
            "payload": "",
            "why": "Les modifications non commitées ne sont pas publiées."
          }
        ],
        "slots": [
          {
            "expected": "chrono-git-1",
            "label": "Étape 1"
          },
          {
            "expected": "chrono-git-2",
            "label": "Étape 2"
          },
          {
            "expected": "chrono-git-3",
            "label": "Étape 3"
          },
          {
            "expected": "chrono-git-4",
            "label": "Étape 4"
          },
          {
            "expected": "chrono-git-5",
            "label": "Étape 5"
          },
          {
            "expected": "chrono-git-6",
            "label": "Étape 6"
          }
        ]
      },
      {
        "id": "chrono-project",
        "title": "Construire une application",
        "brief": "Pour un mini projet de prévention, suis une démarche incrémentale : définir un premier besoin, concevoir, construire, tester, livrer.",
        "source": "me-arch-chrono",
        "mode": "flow",
        "initial": "Idée PréventIA",
        "output": "Première version utilisable",
        "tip": "",
        "lesson": "Un projet réel itère : tests et conception peuvent aussi commencer plus tôt.",
        "tiles": [
          {
            "id": "chrono-project-1",
            "label": "Besoin et critères d’acceptation",
            "kind": "interface",
            "payload": "fonction attendue définie",
            "why": "Identifier ce que le produit doit faire."
          },
          {
            "id": "chrono-project-2",
            "label": "Architecture et modèle de données",
            "kind": "config",
            "payload": "couches + tables",
            "why": "Prévoir les responsabilités."
          },
          {
            "id": "chrono-project-3",
            "label": "Implémenter une fonctionnalité",
            "kind": "code",
            "payload": "premier parcours complet",
            "why": "Construire un petit incrément."
          },
          {
            "id": "chrono-project-4",
            "label": "Tester et corriger",
            "kind": "test",
            "payload": "critères vérifiés",
            "why": "Détecter les problèmes."
          },
          {
            "id": "chrono-project-5",
            "label": "Déployer",
            "kind": "sortie",
            "payload": "version accessible",
            "why": "Livrer l’incrément."
          },
          {
            "id": "chrono-project-x1",
            "label": "Déployer avant de vérifier",
            "kind": "sortie",
            "payload": "",
            "why": "Le scénario exige la vérification avant livraison."
          }
        ],
        "slots": [
          {
            "expected": "chrono-project-1",
            "label": "Étape 1"
          },
          {
            "expected": "chrono-project-2",
            "label": "Étape 2"
          },
          {
            "expected": "chrono-project-3",
            "label": "Étape 3"
          },
          {
            "expected": "chrono-project-4",
            "label": "Étape 4"
          },
          {
            "expected": "chrono-project-5",
            "label": "Étape 5"
          }
        ]
      },
      {
        "id": "chrono-ml",
        "title": "Flux d’un projet de machine learning",
        "brief": "Scénario : construire un modèle supervisé sans fuite de données.",
        "source": "me-libs",
        "mode": "flow",
        "initial": "Question prédictive",
        "output": "Modèle évalué et surveillé",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "chrono-ml-1",
            "label": "Définir cible et métrique",
            "kind": "interface",
            "payload": "objectif mesurable",
            "why": "Choisir ce que l’on prédit et comment évaluer."
          },
          {
            "id": "chrono-ml-2",
            "label": "Collecter et explorer les données",
            "kind": "donnée",
            "payload": "jeu de données identifié",
            "why": "Comprendre les variables et leur qualité."
          },
          {
            "id": "chrono-ml-3",
            "label": "Séparer train / test",
            "kind": "condition",
            "payload": "test mis de côté",
            "why": "Isoler le test avant l’ajustement des transformations."
          },
          {
            "id": "chrono-ml-4",
            "label": "Ajuster prétraitement sur train",
            "kind": "traitement",
            "payload": "transformations apprises sur train",
            "why": "Éviter la fuite des statistiques du test."
          },
          {
            "id": "chrono-ml-5",
            "label": "Entraîner le modèle sur train",
            "kind": "traitement",
            "payload": "modèle ajusté",
            "why": "Apprendre avec les données d’entraînement."
          },
          {
            "id": "chrono-ml-6",
            "label": "Évaluer sur test transformé",
            "kind": "test",
            "payload": "score indépendant",
            "why": "Appliquer le prétraitement déjà ajusté au test."
          },
          {
            "id": "chrono-ml-7",
            "label": "Déployer puis surveiller",
            "kind": "sortie",
            "payload": "modèle suivi",
            "why": "Vérifier dérive et performance en usage."
          },
          {
            "id": "chrono-ml-x1",
            "label": "Ajuster scaler sur toutes les données",
            "kind": "traitement",
            "payload": "",
            "why": "Le test influencerait l’entraînement : fuite de données."
          }
        ],
        "slots": [
          {
            "expected": "chrono-ml-1",
            "label": "Étape 1"
          },
          {
            "expected": "chrono-ml-2",
            "label": "Étape 2"
          },
          {
            "expected": "chrono-ml-3",
            "label": "Étape 3"
          },
          {
            "expected": "chrono-ml-4",
            "label": "Étape 4"
          },
          {
            "expected": "chrono-ml-5",
            "label": "Étape 5"
          },
          {
            "expected": "chrono-ml-6",
            "label": "Étape 6"
          },
          {
            "expected": "chrono-ml-7",
            "label": "Étape 7"
          }
        ]
      }
    ]
  },
  {
    "id": "patterns",
    "title": "Design patterns",
    "desc": "Assemble des solutions de conception réutilisables.",
    "icon": "🛠️",
    "missions": [
      {
        "id": "dp-strategy",
        "title": "Strategy : choisir un calcul",
        "brief": "Complète un exemple simplifié : un calcul interchangeable, puis une exécution avec la stratégie double.",
        "source": "dp-comportement",
        "mode": "code",
        "initial": "5 + stratégie double",
        "output": "10",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "dp-strategy-1",
            "label": "def double(x):",
            "kind": "code",
            "payload": "stratégie déclarée",
            "why": "La stratégie est une fonction."
          },
          {
            "id": "dp-strategy-2",
            "label": "    return x * 2",
            "kind": "traitement",
            "payload": "retour de la stratégie",
            "why": "Elle renvoie une valeur."
          },
          {
            "id": "dp-strategy-3",
            "label": "def calculer(x, strategie):",
            "kind": "code",
            "payload": "fonction de contexte",
            "why": "Elle reçoit la stratégie."
          },
          {
            "id": "dp-strategy-4",
            "label": "    return strategie(x)",
            "kind": "appel",
            "payload": "délégation de calcul",
            "why": "Le contexte appelle la fonction fournie."
          },
          {
            "id": "dp-strategy-5",
            "label": "print(calculer(5, double))",
            "kind": "sortie",
            "payload": "10",
            "why": "La stratégie double est injectée."
          },
          {
            "id": "dp-strategy-x1",
            "label": "    return x + 1",
            "kind": "traitement",
            "payload": "",
            "why": "Ne délègue pas à la stratégie dans calculer()."
          }
        ],
        "slots": [
          {
            "expected": "dp-strategy-1",
            "label": "Instruction 1"
          },
          {
            "expected": "dp-strategy-2",
            "label": "Instruction 2"
          },
          {
            "expected": "dp-strategy-3",
            "label": "Instruction 3"
          },
          {
            "expected": "dp-strategy-4",
            "label": "Instruction 4"
          },
          {
            "expected": "dp-strategy-5",
            "label": "Instruction 5"
          }
        ]
      },
      {
        "id": "dp-factory",
        "title": "Factory : créer le bon objet",
        "brief": "Assemble le scénario d’une fabrique de notifications ; la création est centralisée.",
        "source": "dp-creation",
        "mode": "code",
        "initial": "Canal mail ; classes supposées définies",
        "output": "Objet NotificationMail",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "dp-factory-1",
            "label": "def creer_notification(canal):",
            "kind": "code",
            "payload": "factory définie",
            "why": "La fabrique reçoit le type souhaité."
          },
          {
            "id": "dp-factory-2",
            "label": "    if canal == \"mail\":",
            "kind": "condition",
            "payload": "condition mail",
            "why": "La fabrique choisit le type."
          },
          {
            "id": "dp-factory-3",
            "label": "        return NotificationMail()",
            "kind": "traitement",
            "payload": "objet mail",
            "why": "Retourner l’objet adapté."
          },
          {
            "id": "dp-factory-4",
            "label": "    return NotificationSMS()",
            "kind": "traitement",
            "payload": "solution par défaut SMS",
            "why": "Autre canal du scénario."
          },
          {
            "id": "dp-factory-5",
            "label": "notification = creer_notification(\"mail\")",
            "kind": "appel",
            "payload": "NotificationMail",
            "why": "Le client demande la création."
          },
          {
            "id": "dp-factory-x1",
            "label": "    return canal",
            "kind": "sortie",
            "payload": "",
            "why": "La factory doit produire un objet de notification."
          }
        ],
        "slots": [
          {
            "expected": "dp-factory-1",
            "label": "Instruction 1"
          },
          {
            "expected": "dp-factory-2",
            "label": "Instruction 2"
          },
          {
            "expected": "dp-factory-3",
            "label": "Instruction 3"
          },
          {
            "expected": "dp-factory-4",
            "label": "Instruction 4"
          },
          {
            "expected": "dp-factory-5",
            "label": "Instruction 5"
          }
        ]
      },
      {
        "id": "dp-adapter",
        "title": "Adapter : deux interfaces",
        "brief": "Une bibliothèque externe renvoie des décibels sous forme de texte. Le service attend un float. Reconstitue l’adaptation.",
        "source": "dp-structure",
        "mode": "flow",
        "initial": "Texte \"86.5\"",
        "output": "Valeur adaptée",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "dp-adapter-1",
            "label": "Bibliothèque externe",
            "kind": "donnée",
            "payload": "\"86.5\" (str)",
            "why": "Format fourni par la bibliothèque."
          },
          {
            "id": "dp-adapter-2",
            "label": "Adapter : float(valeur)",
            "kind": "traitement",
            "payload": "86.5 (float)",
            "why": "Convertir vers le contrat attendu."
          },
          {
            "id": "dp-adapter-3",
            "label": "Service calculer_score(valeur)",
            "kind": "appel",
            "payload": "entrée float acceptée",
            "why": "Le service utilise son interface habituelle."
          },
          {
            "id": "dp-adapter-4",
            "label": "Retour du score",
            "kind": "sortie",
            "payload": "résultat métier",
            "why": "Le service n’a pas à connaître le format externe."
          },
          {
            "id": "dp-adapter-x1",
            "label": "Modifier toutes les règles métier pour le texte",
            "kind": "traitement",
            "payload": "",
            "why": "L’adaptateur évite de propager le format externe."
          }
        ],
        "slots": [
          {
            "expected": "dp-adapter-1",
            "label": "Étape 1"
          },
          {
            "expected": "dp-adapter-2",
            "label": "Étape 2"
          },
          {
            "expected": "dp-adapter-3",
            "label": "Étape 3"
          },
          {
            "expected": "dp-adapter-4",
            "label": "Étape 4"
          }
        ]
      }
    ]
  },
  {
    "id": "docker",
    "title": "Docker et Kubernetes",
    "desc": "Images, conteneurs, déploiement et orchestration.",
    "icon": "📦",
    "missions": [
      {
        "id": "dk-file",
        "title": "Construire un Dockerfile",
        "brief": "Dans ce Dockerfile Python, utilise le cache des dépendances avant de copier le code.",
        "source": "me-dk-file",
        "mode": "code",
        "initial": "Contexte de build",
        "output": "Dockerfile prêt",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "dk-file-1",
            "label": "FROM python:3.12-slim",
            "kind": "config",
            "payload": "image de base",
            "why": "Choisit l’environnement."
          },
          {
            "id": "dk-file-2",
            "label": "WORKDIR /app",
            "kind": "config",
            "payload": "répertoire de travail",
            "why": "Définit le répertoire des instructions suivantes."
          },
          {
            "id": "dk-file-3",
            "label": "COPY requirements.txt .",
            "kind": "config",
            "payload": "dépendances listées",
            "why": "Copie avant l’installation."
          },
          {
            "id": "dk-file-4",
            "label": "RUN pip install --no-cache-dir -r requirements.txt",
            "kind": "traitement",
            "payload": "paquets installés",
            "why": "Installe lors du build."
          },
          {
            "id": "dk-file-5",
            "label": "COPY . .",
            "kind": "code",
            "payload": "code ajouté",
            "why": "Copie l’application."
          },
          {
            "id": "dk-file-6",
            "label": "CMD [\"python\", \"main.py\"]",
            "kind": "sortie",
            "payload": "commande par défaut",
            "why": "Définit ce qui démarre au lancement."
          },
          {
            "id": "dk-file-x1",
            "label": "RUN python main.py",
            "kind": "appel",
            "payload": "",
            "why": "RUN s’exécute au build, pas à chaque lancement du conteneur."
          }
        ],
        "slots": [
          {
            "expected": "dk-file-1",
            "label": "Instruction 1"
          },
          {
            "expected": "dk-file-2",
            "label": "Instruction 2"
          },
          {
            "expected": "dk-file-3",
            "label": "Instruction 3"
          },
          {
            "expected": "dk-file-4",
            "label": "Instruction 4"
          },
          {
            "expected": "dk-file-5",
            "label": "Instruction 5"
          },
          {
            "expected": "dk-file-6",
            "label": "Instruction 6"
          }
        ]
      },
      {
        "id": "dk-run",
        "title": "Du code au conteneur",
        "brief": "Le Dockerfile est prêt. Assemble build, image et démarrage.",
        "source": "me-dk-base",
        "mode": "flow",
        "initial": "Dockerfile prêt",
        "output": "Conteneur observable",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "dk-run-1",
            "label": "docker build -t atelier .",
            "kind": "config",
            "payload": "image atelier construite",
            "why": "Construire l’image depuis le Dockerfile."
          },
          {
            "id": "dk-run-2",
            "label": "Image atelier",
            "kind": "donnée",
            "payload": "modèle immuable de lancement",
            "why": "Une image n’est pas encore un processus en marche."
          },
          {
            "id": "dk-run-3",
            "label": "docker run --name atelier-local atelier",
            "kind": "appel",
            "payload": "conteneur démarré",
            "why": "Créer et lancer une instance."
          },
          {
            "id": "dk-run-4",
            "label": "docker logs atelier-local",
            "kind": "sortie",
            "payload": "sortie du conteneur",
            "why": "Observer les journaux."
          },
          {
            "id": "dk-run-x1",
            "label": "docker run Dockerfile",
            "kind": "appel",
            "payload": "",
            "why": "docker run attend une image, pas le fichier Dockerfile."
          }
        ],
        "slots": [
          {
            "expected": "dk-run-1",
            "label": "Étape 1"
          },
          {
            "expected": "dk-run-2",
            "label": "Étape 2"
          },
          {
            "expected": "dk-run-3",
            "label": "Étape 3"
          },
          {
            "expected": "dk-run-4",
            "label": "Étape 4"
          }
        ]
      },
      {
        "id": "dk-compose",
        "title": "Services avec Docker Compose",
        "brief": "Associe les objets à leurs fonctions dans un projet web + base.",
        "source": "me-dk-compose",
        "mode": "tree",
        "initial": "Application à deux services",
        "output": "Configuration comprise",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "dk-compose-1",
            "label": "services: web",
            "kind": "config",
            "payload": "application",
            "why": "Service qui expose l’application."
          },
          {
            "id": "dk-compose-2",
            "label": "services: db",
            "kind": "base",
            "payload": "base de données",
            "why": "Service base, sur réseau Compose."
          },
          {
            "id": "dk-compose-3",
            "label": "volumes: db_data",
            "kind": "donnée",
            "payload": "stockage persistant",
            "why": "Conserve les fichiers de base selon le montage."
          },
          {
            "id": "dk-compose-4",
            "label": "ports: [\"8080:80\"]",
            "kind": "réseau",
            "payload": "8080 hôte → 80 conteneur",
            "why": "Expose le web en spécifiant le port interne."
          },
          {
            "id": "dk-compose-x1",
            "label": "depends_on",
            "kind": "config",
            "payload": "",
            "why": "Ordonne certaines dépendances ; ne garantit pas seul que la base est prête."
          }
        ],
        "slots": [
          {
            "expected": "dk-compose-1",
            "label": "Conteneur application"
          },
          {
            "expected": "dk-compose-2",
            "label": "Service de données"
          },
          {
            "expected": "dk-compose-3",
            "label": "Persistance de la base"
          },
          {
            "expected": "dk-compose-4",
            "label": "Accès depuis le PC"
          }
        ]
      },
      {
        "id": "dk-k8s",
        "title": "Réconcilier l’état voulu",
        "brief": "Un Deployment demande 2 réplicas. Un Pod disparaît ; suis la boucle de réconciliation simplifiée.",
        "source": "me-k8s",
        "mode": "flow",
        "initial": "1 Pod actif sur 2 souhaités",
        "output": "2 Pods attendus",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "dk-k8s-1",
            "label": "Deployment déclare replicas: 2",
            "kind": "config",
            "payload": "état désiré : 2",
            "why": "Déclarer ce que l’on souhaite."
          },
          {
            "id": "dk-k8s-2",
            "label": "Contrôleurs constatent 1 Pod",
            "kind": "condition",
            "payload": "écart : il manque 1",
            "why": "Comparer état observé et voulu."
          },
          {
            "id": "dk-k8s-3",
            "label": "ReplicaSet demande un nouveau Pod",
            "kind": "appel",
            "payload": "nouveau Pod planifié",
            "why": "Le contrôleur recrée le Pod manquant."
          },
          {
            "id": "dk-k8s-4",
            "label": "État convergent",
            "kind": "sortie",
            "payload": "2 Pods disponibles si démarrage réussi",
            "why": "Le système tend vers l’état déclaré."
          },
          {
            "id": "dk-k8s-x1",
            "label": "Modifier manuellement le Pod supprimé",
            "kind": "config",
            "payload": "",
            "why": "Le Pod a disparu ; le contrôleur agit à partir de la déclaration."
          }
        ],
        "slots": [
          {
            "expected": "dk-k8s-1",
            "label": "Étape 1"
          },
          {
            "expected": "dk-k8s-2",
            "label": "Étape 2"
          },
          {
            "expected": "dk-k8s-3",
            "label": "Étape 3"
          },
          {
            "expected": "dk-k8s-4",
            "label": "Étape 4"
          }
        ]
      }
    ]
  },
  {
    "id": "tests",
    "title": "Tests et TDD",
    "desc": "Comprendre les tests et la boucle rouge-vert-refactor.",
    "icon": "🧪",
    "missions": [
      {
        "id": "test-tdd",
        "title": "Rouge, vert, refactor",
        "brief": "Suis un cycle TDD pour la fonction doubler(5)=10.",
        "source": "ts-tdd",
        "mode": "flow",
        "initial": "Fonction non encore écrite",
        "output": "Test vert",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "test-tdd-1",
            "label": "Écrire le test du comportement attendu",
            "kind": "test",
            "payload": "assert doubler(5) == 10",
            "why": "Le test exprime le besoin."
          },
          {
            "id": "test-tdd-2",
            "label": "Exécuter : échec attendu",
            "kind": "condition",
            "payload": "🔴 rouge",
            "why": "Le test échoue pour la bonne raison."
          },
          {
            "id": "test-tdd-3",
            "label": "Implémenter le minimum",
            "kind": "code",
            "payload": "return x * 2",
            "why": "Introduire le code nécessaire."
          },
          {
            "id": "test-tdd-4",
            "label": "Exécuter : réussite",
            "kind": "test",
            "payload": "🟢 vert",
            "why": "Le test passe."
          },
          {
            "id": "test-tdd-5",
            "label": "Refactoriser puis relancer",
            "kind": "sortie",
            "payload": "code propre, tests verts",
            "why": "Améliorer sans changer le résultat."
          },
          {
            "id": "test-tdd-x1",
            "label": "Supprimer le test en échec",
            "kind": "test",
            "payload": "",
            "why": "Cela masquerait le problème au lieu de le résoudre."
          }
        ],
        "slots": [
          {
            "expected": "test-tdd-1",
            "label": "Étape 1"
          },
          {
            "expected": "test-tdd-2",
            "label": "Étape 2"
          },
          {
            "expected": "test-tdd-3",
            "label": "Étape 3"
          },
          {
            "expected": "test-tdd-4",
            "label": "Étape 4"
          },
          {
            "expected": "test-tdd-5",
            "label": "Étape 5"
          }
        ]
      },
      {
        "id": "test-pytest",
        "title": "Assembler un test pytest",
        "brief": "Place les lignes d’un test de fonction pure (module outils déjà créé).",
        "source": "ts-unit",
        "mode": "code",
        "initial": "Module outils.py",
        "output": "Test pytest correct",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "test-pytest-1",
            "label": "from outils import doubler",
            "kind": "code",
            "payload": "fonction disponible",
            "why": "Importer le code à tester."
          },
          {
            "id": "test-pytest-2",
            "label": "def test_doubler():",
            "kind": "test",
            "payload": "test déclaré",
            "why": "pytest détecte le préfixe test_."
          },
          {
            "id": "test-pytest-3",
            "label": "    resultat = doubler(5)",
            "kind": "appel",
            "payload": "resultat = 10 attendu",
            "why": "Exécuter la fonction."
          },
          {
            "id": "test-pytest-4",
            "label": "    assert resultat == 10",
            "kind": "condition",
            "payload": "égalité vérifiée",
            "why": "Exprimer le résultat attendu."
          },
          {
            "id": "test-pytest-x1",
            "label": "    print(resultat)",
            "kind": "sortie",
            "payload": "",
            "why": "Un print n’est pas une assertion."
          }
        ],
        "slots": [
          {
            "expected": "test-pytest-1",
            "label": "Instruction 1"
          },
          {
            "expected": "test-pytest-2",
            "label": "Instruction 2"
          },
          {
            "expected": "test-pytest-3",
            "label": "Instruction 3"
          },
          {
            "expected": "test-pytest-4",
            "label": "Instruction 4"
          }
        ]
      },
      {
        "id": "test-types",
        "title": "Choisir le bon test",
        "brief": "Associe chaque scénario au type de vérification le plus approprié.",
        "source": "ts-integ",
        "mode": "tree",
        "initial": "Quatre objectifs",
        "output": "Tests adaptés",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "test-types-1",
            "label": "Test unitaire",
            "kind": "test",
            "payload": "fonction pure",
            "why": "Teste une petite unité isolée."
          },
          {
            "id": "test-types-2",
            "label": "Test d’intégration",
            "kind": "test",
            "payload": "service + vraie base test",
            "why": "Vérifie les interactions entre composants."
          },
          {
            "id": "test-types-3",
            "label": "Test bout en bout (E2E)",
            "kind": "test",
            "payload": "navigateur → API → base",
            "why": "Teste le parcours complet."
          },
          {
            "id": "test-types-4",
            "label": "Test de performance",
            "kind": "test",
            "payload": "temps de réponse sous charge",
            "why": "Mesure le comportement sous charge."
          },
          {
            "id": "test-types-x1",
            "label": "Test de style",
            "kind": "test",
            "payload": "",
            "why": "Le style ne vérifie pas ces comportements."
          }
        ],
        "slots": [
          {
            "expected": "test-types-1",
            "label": "Vérifier une fonction de calcul"
          },
          {
            "expected": "test-types-2",
            "label": "Vérifier ORM avec base de test"
          },
          {
            "expected": "test-types-3",
            "label": "Créer une mesure depuis le navigateur"
          },
          {
            "expected": "test-types-4",
            "label": "Vérifier temps de réponse sous charge"
          }
        ]
      },
      {
        "id": "test-ci",
        "title": "Intégration continue",
        "brief": "Un push arrive sur GitHub. Assemble une pipeline CI simplifiée qui ne publie que si les tests passent.",
        "source": "ts-tdd",
        "mode": "flow",
        "initial": "Nouveau commit",
        "output": "Déploiement après tests",
        "tip": "",
        "lesson": "",
        "tiles": [
          {
            "id": "test-ci-1",
            "label": "git push",
            "kind": "config",
            "payload": "événement push",
            "why": "L’événement déclenche le workflow."
          },
          {
            "id": "test-ci-2",
            "label": "Checkout",
            "kind": "config",
            "payload": "sources récupérées",
            "why": "Le runner récupère la version."
          },
          {
            "id": "test-ci-3",
            "label": "Installer dépendances",
            "kind": "config",
            "payload": "environnement prêt",
            "why": "Reproduire les bibliothèques."
          },
          {
            "id": "test-ci-4",
            "label": "Exécuter pytest",
            "kind": "test",
            "payload": "tests verts (scénario réussi)",
            "why": "La vérification doit réussir."
          },
          {
            "id": "test-ci-5",
            "label": "Déployer si succès",
            "kind": "sortie",
            "payload": "version publiée",
            "why": "La publication dépend du statut des tests."
          },
          {
            "id": "test-ci-x1",
            "label": "Déployer malgré échec",
            "kind": "sortie",
            "payload": "",
            "why": "Le scénario impose que le déploiement soit conditionnel au succès."
          }
        ],
        "slots": [
          {
            "expected": "test-ci-1",
            "label": "Étape 1"
          },
          {
            "expected": "test-ci-2",
            "label": "Étape 2"
          },
          {
            "expected": "test-ci-3",
            "label": "Étape 3"
          },
          {
            "expected": "test-ci-4",
            "label": "Étape 4"
          },
          {
            "expected": "test-ci-5",
            "label": "Étape 5"
          }
        ]
      }
    ]
  }
];
