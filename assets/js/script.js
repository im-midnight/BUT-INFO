// =====================================================================
// DONNÉES DU SITE
// C'est le seul fichier à modifier pour ajouter une matière ou une page.
// =====================================================================

// ── Matières : une carte sur l'accueil pour chacune ──────────────────
const matieres = [
  {
    id: "dev-web",
    titre: "R301 - Développement web",
    description: "JDK, Servlet, JSP, JPA, Spring Boot.",
    lien: "pages/r301-web/indexWeb.html",
    semestre: "S3",
  },
  {
    id: "dev-efficace",
    titre: "R302 - Algos corrects et efficaces",
    description: "Complexité, triplets de Hoare, invariants de boucle.",
    lien: "pages/r302-algos/cours.html",
    semestre: "S3",
  },
  {
    id: "analyse",
    titre: "R303 - Analyse",
    description: "Résumé du cours + TD 1 à 5 : énoncés et corrigés",
    lien: "pages/r303-analyse/indexAnalyse.html",
    semestre: "S3",
  },
  {
    id: "qualite-dev",
    titre: "R304 - Qualité de développement",
    description: "Design patterns en Kotlin, avec leurs diagrammes UML.",
    lien: "pages/r304-qualite-dev/DP.html",
    semestre: "S3",
  },
  {
    id: "prog-systeme",
    titre: "R305 - Programmation système",
    description: "Processus et goroutines, ordonnancement, accès concurrents et verrous.",
    lien: "pages/r305-prog-systeme/indexProgSysteme.html",
    semestre: "S3",
  },
  {
    id: "reseaux",
    titre: "R306 - Architecture des réseaux",
    description: "Modèles OSI/TCP-IP, IPv4 et routage, TCP/UDP, Web, Firewall, NAT et DNS.",
    lien: "pages/r306-reseaux/indexReseaux.html",
    semestre: "S3",
  },
  {
    id: "sql",
    titre: "R307 - SQL dans un langage de programmation",
    description: "Contraintes d'intégrité, triggers, PL/SQL, packages, JDBC et métadonnées en Kotlin.",
    lien: "pages/r307-sql/indexSql.html",
    semestre: "S3",
  },
  {
    id: "probabilites",
    titre: "R308 - Probabilités",
    description: "Dénombrement, probabilités conditionnelles, lois usuelles.",
    lien: "pages/r308-probabilites/indexProba.html",
    semestre: "S3",
  },
  {
    id: "crypto",
    titre: "R309 - Cryptographie et sécurité",
    description: "Arithmétique modulaire et TP de chiffrement.",
    lien: "pages/r309-crypto/indexCrypto.html",
    semestre: "S3",
  },
  {
    id: "ia-generative",
    titre: "R310 - Initiation à l'IA générative",
    description: "LLM, enjeux et éthique, ingénierie du prompt, anthropomorphisme, et une page de révision de l'éval.",
    lien: "pages/r310-ia-generative/indexIaGenerative.html",
    semestre: "S3",
  },
];

// ── Semestres affichés dans le filtre ───────────────────────────────
// Un semestre sans aucune matière affiche « pas encore commencé ».
const semestres = ["S3", "S4"];

// ── Pages : servent à la recherche, au fil d'Ariane et à « précédent / suivant »
// matiere   : l'id d'une matière ci-dessus
// type      : "Cours", "TD" ou "TP"
// parent    : (facultatif) page sommaire au-dessus, par exemple la liste des TP
// sommaire  : (facultatif) true si la page ne fait que lister d'autres pages
// sections  : (facultatif) titres des <h2> de la page, dans l'ordre, pour la recherche
// L'ordre du tableau donne l'ordre « précédent / suivant » dans une matière.
const pages = [
  // R301
  { titre: "Cours", lien: "pages/r301-web/cours.html", matiere: "dev-web", type: "Cours", sommaire: true },
  {
    titre: "1. JDK",
    lien: "pages/r301-web/syntaxe_java.html",
    matiere: "dev-web",
    type: "Cours",
    parent: "pages/r301-web/cours.html",
    sections: [
      "Le cycle de vie d'un programme", "La structure minimale",
      "Les variables et le typage statique", "Boucles et conditions",
      "Programmation orientée objet, classes, héritage et interfaces",
      "Les structures de données et leurs méthodes", "Parcourir des structures de données",
      "La gestion des erreurs (exceptions)",
    ],
  },
  {
    titre: "2. Servlet",
    lien: "pages/r301-web/servlet.html",
    matiere: "dev-web",
    type: "Cours",
    parent: "pages/r301-web/cours.html",
    sections: [
      "Qu'est-ce qu'une servlet ?", "Pourquoi la servlet ne parle pas directement au client ?",
      "Le cycle de vie d'une servlet", "Que produit une servlet ?",
    ],
  },
  {
    titre: "3. JSP",
    lien: "pages/r301-web/jsp.html",
    matiere: "dev-web",
    type: "Cours",
    parent: "pages/r301-web/cours.html",
    sections: [
      "Pourquoi les JSP ?", "Cycle de vie : une JSP est une servlet",
      "Les balises JSP essentielles", "Objets implicites et portées (scopes)",
      "Relier Servlet et JSP en MVC (Forward vs Redirect)",
      "Écrire des vues propres : EL, JSTL et JavaBeans",
      "Synthèse",
    ],
  },
  {
    titre: "4. JPA",
    lien: "pages/r301-web/jpa.html",
    matiere: "dev-web",
    type: "Cours",
    parent: "pages/r301-web/cours.html",
    sections: [
      "Persistance, JDBC et approche ORM", "Architecture et configuration (persistence.xml)",
      "Définir une Entité JPA", "Les relations (cardinalités) et Lazy vs Eager",
      "Manipuler les données : EntityManager et JPQL",
      "Synthèse",
    ],
  },
  {
    titre: "5. Spring Boot",
    lien: "pages/r301-web/springboot.html",
    matiere: "dev-web",
    type: "Cours",
    parent: "pages/r301-web/cours.html",
    sections: [
      "Pourquoi Spring Boot ?", "Injection de dépendances et architecture en couches",
      "Créer une API web avec @RestController", "Persistance sans effort : Spring Data JPA",
      "Configuration, DTO et bonnes pratiques",
      "Synthèse",
    ],
  },
  { titre: "TD", lien: "pages/r301-web/TD/td.html", matiere: "dev-web", type: "TD", sommaire: true },
  {
    titre: "Révision Java et pattern DAO",
    lien: "pages/r301-web/TD/Java/td-java.html",
    matiere: "dev-web",
    type: "TD",
    parent: "pages/r301-web/TD/td.html",
    sections: [
      "Gestion des étudiants", "Pattern DAO : approche classique",
      "Pattern DAO : approche Optional", "Synthèse",
    ],
  },
  {
    titre: "Les servlets",
    lien: "pages/r301-web/TD/servelet/td-servelet.html",
    matiere: "dev-web",
    type: "TD",
    parent: "pages/r301-web/TD/td.html",
    sections: [
      "Les annotations @WebServlet et @WebInitParam", "Où ranger quoi : l'arborescence du projet",
      "Le cycle de vie : CycleServlet", "Les annotations : TestWebServlet",
      "Un formulaire", "Une redirection", "Les cookies : pré-remplir le login",
      "Les sessions : garder l'utilisateur connecté", "Synthèse",
    ],
  },
  {
    titre: "Les JSP",
    lien: "pages/r301-web/TD/Jsp/td-jsp.html",
    matiere: "dev-web",
    type: "TD",
    parent: "pages/r301-web/TD/td.html",
    sections: [
      "Toutes les balises d'une page JSP", "Les objets implicites utilisables dans les scriptlets",
    ],
  },
  {
    titre: "Java Persistence API",
    lien: "pages/r301-web/TD/Jpa/td-jpa.html",
    matiere: "dev-web",
    type: "TD",
    parent: "pages/r301-web/TD/td.html",
    sections: [
      "La structure du projet", "Une première découverte", "Un dépôt simple",
      "Associations OneToMany", "Associations ManyToMany", "ManyToMany avec des paramètres",
    ],
  },

  // R302
  {
    titre: "Conception d'algorithmes corrects et efficaces",
    lien: "pages/r302-algos/cours.html",
    matiere: "dev-efficace",
    type: "Cours",
    sections: [
      "Introduction et étapes de développement", "Complexité et ordres de grandeur",
      "Spécification et triplet de Hoare", "Preuve de terminaison",
      "Construction des boucles et invariant", "Choix des structures de données",
      "Synthèse des notions clés",
    ],
  },



  // R303
  {
    titre: "Analyse et diagrammes UML",
    lien: "pages/r303-analyse/Revision-cours-et-TD/Cours-Analyse-UML.html",
    matiere: "analyse",
    type: "Cours",
    sections: [
      "Les 3 types de diagrammes",
      "1. Diagramme de cas d'utilisation",
      "2. Diagramme de séquences",
      "3. Diagramme d'activités",
      "4. Diagramme de classes du domaine",
      "5. Agrégation et composition",
      "6. Workflow des exigences et de l'analyse",
      "7. Design patterns à connaître",
    ],
  },
  {
    titre: "TD 1 : Trois diagrammes UML",
    lien: "pages/r303-analyse/Revision-cours-et-TD/TD1-Trois-diagrammes-UML.html",
    matiere: "analyse",
    type: "TD",
    sections: [
      "Le principe",
      "Ex. 1.1 : choix d'une lumière ambiante",
      "Ex. 1.2 : inscription à un séminaire",
      "Ex. 2.1 : cas d'utilisation de la formation",
      "Ex. 2.2 : séquences « Mettre à jour le catalogue »",
      "Ex. 3 : bibliothèque, diagramme de classes d'analyse",
    ],
  },
  {
    titre: "TD 2 : Modèles fonctionnels et dynamiques",
    lien: "pages/r303-analyse/Revision-cours-et-TD/TD2-Modeles-fonctionnels-et-dynamiques.html",
    matiere: "analyse",
    type: "TD",
    sections: [
      "Le principe",
      "Ex. 1 : passage en caisse",
      "Ex. 2 : processus de formation, diagramme d'activité",
    ],
  },
  {
    titre: "TD 3 : Diagrammes de classes",
    lien: "pages/r303-analyse/Revision-cours-et-TD/TD3-Diagrammes-de-classes.html",
    matiere: "analyse",
    type: "TD",
    sections: [
      "Le principe",
      "1. Répertoire et fichiers",
      "2. Pièce, mur et brique",
      "3. Employés et clients d'un hôtel",
      "4. Une personne et les pays",
      "5. Adhésion aux clubs",
      "6. Banque centrale, agences et comptes",
      "7. Périphériques et transactions boursières",
      "8. Compte bancaire : personne physique ou morale",
      "9. Mariage",
      "10. Vols, aéroports et escales",
      "11. Structure d'arbre",
      "Synthèse",
    ],
  },
  {
    titre: "TD 4 : Évolution du système de bibliothèque",
    lien: "pages/r303-analyse/Revision-cours-et-TD/TD4-Evolution-bibliotheque.html",
    matiere: "analyse",
    type: "TD",
    sections: [
      "Le principe",
      "Énoncé",
      "1. Repérer les changements",
      "2. Cas d'utilisation",
      "3. Types d'adhérents (8 points)",
      "4. Exemplaires (6 points)",
      "5. Catégories (4 points)",
      "Barème du corrigé",
    ],
  },
  {
    titre: "TD 5 : Diagrammes de classes complets",
    lien: "pages/r303-analyse/Revision-cours-et-TD/TD5-Diagrammes-de-classes-complets.html",
    matiere: "analyse",
    type: "TD",
    sections: [
      "Le principe",
      "1. Propriétés d'une classe",
      "2. Relations entre classes",
      "3. Diagramme de classes d'analyse du SGU",
      "4. Héritage multiple",
      "5. Organisation de classes (banque)",
      "6. Composition et agrégation (expressions)",
      "7. Station de carburants (cas d'utilisation)",
    ],
  },

  

  // R304
  {
    titre: "Design patterns en Kotlin",
    lien: "pages/r304-qualite-dev/DP.html",
    matiere: "qualite-dev",
    type: "Cours",
    sections: [
      "Qu'est-ce qu'un design pattern ?", "Fabrique (Factory)", "Singleton",
      "DAO (Data Access Object)", "Patron de méthode (Template method)", "Stratégie (Strategy)",
      "Itérateur (Iterator)", "Observateur (Observer)", "Composite", "Délégation (Delegate)",
      "Adaptateur (Adapter)", "Entrepôt de données (Repository)", "Modèle-Vue-Contrôleur (MVC)",
      "Design patterns combinés dans les TP", "Composite + Délégation : les salaires (TP5)",
      "Singleton + Entrepôt : le spatioport (TP5)", "DAO + Entrepôt : NetPrime (TP6)",
      "DAO + Entrepôt : les fruits (TP8)", "Fabrique + Composite + Stratégie : tarification des vols (TP7)",
      "Composite : recettes de cocktails (TP7)", "Stratégie + Itérateur : tables de hachage (TP9)",
      "Itérateur : deux implémentations de File (TP1)", "Synthèse",
    ],
  },

  // R305
  { titre: "Cours", lien: "pages/r305-prog-systeme/cours.html", matiere: "prog-systeme", type: "Cours", sommaire: true },
  {
    titre: "Processus, threads et goroutines",
    lien: "pages/r305-prog-systeme/processus.html",
    matiere: "prog-systeme",
    type: "Cours",
    parent: "pages/r305-prog-systeme/cours.html",
    sections: [
      "Séquentiel ou concurrent", "Concurrence ou parallélisme ?", "Le processus",
      "L'organisation des processus", "Les threads", "Les goroutines",
      "Comment Go répartit les goroutines", "Synthèse",
    ],
  },
  {
    titre: "Ordonnancement",
    lien: "pages/r305-prog-systeme/ordonnancement.html",
    matiere: "prog-systeme",
    type: "Cours",
    parent: "pages/r305-prog-systeme/cours.html",
    sections: [
      "Le principe", "Les familles d'algorithmes", "Premier arrivé, premier servi (FCFS)",
      "Le plus court d'abord (SJF)", "Le plus court temps restant (SRT)", "Le tourniquet (Round Robin)",
      "Les priorités statiques", "Synthèse",
    ],
  },
  {
    titre: "Accès concurrents et blocages",
    lien: "pages/r305-prog-systeme/concurrence.html",
    matiere: "prog-systeme",
    type: "Cours",
    parent: "pages/r305-prog-systeme/cours.html",
    sections: [
      "Deux goroutines, deux variables", "Les entrelacements", "Section critique et exclusion mutuelle",
      "La famine", "Les sémaphores", "Les erreurs classiques avec les verrous",
      "L'interblocage (deadlock)", "Et les map de Go ?", "Synthèse",
    ],
  },
  { titre: "TD", lien: "pages/r305-prog-systeme/TD/td.html", matiere: "prog-systeme", type: "TD", sommaire: true },
  {
    titre: "TD1 : accès concurrents aux ressources",
    lien: "pages/r305-prog-systeme/TD/td1.html",
    matiere: "prog-systeme",
    type: "TD",
    parent: "pages/r305-prog-systeme/TD/td.html",
    sections: [
      "Principe général et questions du TD1", "Analyse des codes ex0.go et ex1-1.go à ex1-5.go",
      "ex2.go : producteur, transmetteur, consommateur",
    ],
  },
  {
    titre: "TD3 : ordonnancement des tâches en Go",
    lien: "pages/r305-prog-systeme/TD/td3.html",
    matiere: "prog-systeme",
    type: "TD",
    parent: "pages/r305-prog-systeme/TD/td.html",
    sections: [
      "Principe général et architecture du projet", "Le moteur de simulation (ordo.go) et les données (tasks.json)",
      "Les cinq fonctions d'ordonnancement implémentées", "Visualisation interactive des histogrammes (sur tasks.json)",
      "Synthèse des techniques d'ordonnancement",
    ],
  },

  // R306
  { titre: "CM", lien: "pages/r306-reseaux/CM/cours.html", matiere: "reseaux", type: "Cours", sommaire: true },
  {
    titre: "1. Modèles",
    lien: "pages/r306-reseaux/CM/modeles.html",
    matiere: "reseaux",
    type: "Cours",
    parent: "pages/r306-reseaux/CM/cours.html",
    sections: [
      "1. Le modèle OSI (7 couches)", "2. Le modèle TCP/IP",
      "3. Encapsulation et désencapsulation", "4. Couche physique : canal, signal et transmission",
      "5. Couche liaison et sous-couche MAC", "Synthèse",
    ],
  },
  {
    titre: "2. Couches basses",
    lien: "pages/r306-reseaux/CM/couches-basses.html",
    matiere: "reseaux",
    type: "Cours",
    parent: "pages/r306-reseaux/CM/cours.html",
    sections: [
      "1. Équipements d'interconnexion par couche", "2. Le protocole ARP",
      "3. Configuration et lecture de l'adresse MAC", "Synthèse",
    ],
  },
  {
    titre: "3. Couche réseau",
    lien: "pages/r306-reseaux/CM/couche-reseau.html",
    matiere: "reseaux",
    type: "Cours",
    parent: "pages/r306-reseaux/CM/cours.html",
    sections: [
      "1. Adressage IPv4 et plages privées (RFC 1918)", "2. Notation CIDR et utilisation du masque",
      "3. Découpage en sous-réseaux (subnetting) et méthode du nombre magique",
      "4. Configuration IP sous Linux et paquet IPv4",
      "5. Routage : principe, table et mécanisme",
      "6. Routage statique et routage dynamique (RIP, OSPF)", "Synthèse",
    ],
  },
  {
    titre: "4. Couche transport",
    lien: "pages/r306-reseaux/CM/couche-transport.html",
    matiere: "reseaux",
    type: "Cours",
    parent: "pages/r306-reseaux/CM/cours.html",
    sections: [
      "1. Rôle de la couche transport et modes de communication",
      "2. Transfert fiable (ARQ), contrôle de flux et contrôle de congestion",
      "3. Ports et sockets (RFC 1700)", "4. Le protocole TCP (RFC 793)",
      "5. Le protocole UDP (RFC 768)", "Synthèse : TCP vs UDP",
    ],
  },
  {
    titre: "5. Services réseaux",
    lien: "pages/r306-reseaux/CM/services-reseaux/index.html",
    matiere: "reseaux",
    type: "Cours",
    parent: "pages/r306-reseaux/CM/cours.html",
    sommaire: true,
  },
  {
    titre: "5.1 Web",
    lien: "pages/r306-reseaux/CM/services-reseaux/web.html",
    matiere: "reseaux",
    type: "Cours",
    parent: "pages/r306-reseaux/CM/services-reseaux/index.html",
    sections: [
      "1. Architecture du Web et format des URL", "2. Le protocole HTTP",
      "3. Dialogues HTTP : succès, cache, redirection et erreurs",
      "4. Proxy HTTP et serveurs web (Apache2)",
      "5. VirtualHosts, alias, logs et .htaccess", "Synthèse",
    ],
  },
  {
    titre: "5.2 Firewall",
    lien: "pages/r306-reseaux/CM/services-reseaux/firewall.html",
    matiere: "reseaux",
    type: "Cours",
    parent: "pages/r306-reseaux/CM/services-reseaux/index.html",
    sections: [
      "1. Rôle du pare-feu et inspection des paquets", "2. Catégories de pare-feux",
      "3. Architectures réseau, DMZ et attaques",
      "4. Netfilter et iptables : tables et chaînes",
      "5. Règles iptables et suivi de connexion (conntrack)", "Synthèse",
    ],
  },
  {
    titre: "5.3 NAT",
    lien: "pages/r306-reseaux/CM/services-reseaux/nat.html",
    matiere: "reseaux",
    type: "Cours",
    parent: "pages/r306-reseaux/CM/services-reseaux/index.html",
    sections: [
      "1. Principe et rôle du NAT (RFC 1631)", "2. NAT statique, NAT dynamique, SNAT et DNAT",
      "3. PAT (Port Address Translation)", "4. Port forwarding et port mapping", "Synthèse",
    ],
  },
  {
    titre: "5.4 DNS",
    lien: "pages/r306-reseaux/CM/services-reseaux/dns.html",
    matiere: "reseaux",
    type: "Cours",
    parent: "pages/r306-reseaux/CM/services-reseaux/index.html",
    sections: [
      "1. Rôle et espace de nommage hiérarchique", "2. Principe de résolution : récursive et itérative",
      "3. Zones, enregistrements (RR) et messages DNS",
      "4. Configuration client DNS sous Linux",
      "5. Configuration d'un serveur BIND (named)",
      "6. Configuration avancée (ACL, vues, cache) et outils", "Synthèse",
    ],
  },
  { titre: "TP", lien: "pages/r306-reseaux/TP/tp.html", matiere: "reseaux", type: "TP", sommaire: true },
  {
    titre: "TP0 : Routage statique et dynamique",
    lien: "pages/r306-reseaux/TP/tp0.html",
    matiere: "reseaux",
    type: "TP",
    parent: "pages/r306-reseaux/TP/tp.html",
    sections: [
      "Préambule : créer les machines",
      "1. Rappels",
      "2. Configuration réseau de S1",
      "3.1 Situation 1 : un routeur entre deux réseaux",
      "3.2 Situation 2 : trois routeurs en ligne",
      "4. Routage dynamique avec OSPF",
    ],
  },
  {
    titre: "TP1 : Serveur web Apache",
    lien: "pages/r306-reseaux/TP/tp1.html",
    matiere: "reseaux",
    type: "TP",
    parent: "pages/r306-reseaux/TP/tp.html",
    sections: [
      "Préambule : VM, DNS et connectivité",
      "Organisation de la configuration d'Apache",
      "3.1 Premier site : www1.fai.com",
      "3.2 Serveurs virtuels : par nom, par adresse, par port",
      "3.3 Répertoires virtuels",
      "3.4 PHP",
      "3.5 .htaccess et 3.6 pages d'erreur",
      "3.7 Réécriture d'URL (subsidiaire)",
    ],
  },
  {
    titre: "TP2 : Firewall, nmap et iptables",
    lien: "pages/r306-reseaux/TP/tp2.html",
    matiere: "reseaux",
    type: "TP",
    parent: "pages/r306-reseaux/TP/tp.html",
    sections: [
      "Préambule : les machines",
      "1. Découvrir la cible avec nmap",
      "2. Résultats sur mon réseau",
      "3. Netfilter et iptables",
      "4. Construire le pare-feu de fw",
      "5. Un pare-feu à états avec conntrack",
    ],
  },
  {
    titre: "TP3 : DNS avec BIND",
    lien: "pages/r306-reseaux/TP/tp3.html",
    matiere: "reseaux",
    type: "TP",
    parent: "pages/r306-reseaux/TP/tp.html",
    sections: [
      "Préambule : les machines",
      "1. Principes du DNS",
      "2. Configurer le client",
      "3. Serveur maître de fai1.com",
      "4. Serveur esclave",
      "5. Délégation d'un sous-domaine",
    ],
  },

  // R307
  { titre: "CM", lien: "pages/r307-sql/CM/cours.html", matiere: "sql", type: "Cours", sommaire: true },
  {
    titre: "1. Contraintes et Triggers",
    lien: "pages/r307-sql/CM/triggers.html",
    matiere: "sql",
    type: "Cours",
    parent: "pages/r307-sql/CM/cours.html",
    sections: [
      "1. Généralités et schéma fil rouge BASETD",
      "2. Description des contraintes et vérification différée",
      "3. Déclencheurs (Triggers) : rôle et syntaxe",
      "4. Les 4 modèles de triggers à maîtriser",
      "Synthèse",
    ],
  },
  {
    titre: "2. PL/SQL, Procédures et Packages",
    lien: "pages/r307-sql/CM/procedures-packages.html",
    matiere: "sql",
    type: "Cours",
    parent: "pages/r307-sql/CM/cours.html",
    sections: [
      "1. Les transactions",
      "2. Architecture en couches (3 tiers)",
      "3. Le langage PL/SQL",
      "4. Lever et traiter les exceptions",
      "5. Procédures, Packages et concurrence",
      "Synthèse",
    ],
  },
  {
    titre: "3. JDBC en Kotlin et Pattern DAO",
    lien: "pages/r307-sql/CM/jdbc-dao.html",
    matiere: "sql",
    type: "Cours",
    parent: "pages/r307-sql/CM/cours.html",
    sections: [
      "1. Principe et architecture de JDBC",
      "2. Connexion à Oracle (SessionOracle)",
      "3. Les 3 types de Statement",
      "4. Exploitation d'un ResultSet et valeurs NULL",
      "5. Transactions côté Kotlin et Pattern DAO",
      "Synthèse",
    ],
  },
  {
    titre: "4. Métadonnées JDBC et Réflexion",
    lien: "pages/r307-sql/CM/metadonnees.html",
    matiere: "sql",
    type: "Cours",
    parent: "pages/r307-sql/CM/cours.html",
    sections: [
      "1. Pourquoi un DAO générique ?",
      "2. Explorer un résultat avec ResultSetMetaData",
      "3. Découvrir les clés primaires avec DatabaseMetaData",
      "4. Réflexion Kotlin sur un Bean (obj: Any)",
      "5. Générer CREATE, UPDATE et DELETE dynamiquement",
      "Synthèse",
    ],
  },
  { titre: "TD", lien: "pages/r307-sql/TD/td.html", matiere: "sql", type: "TD", sommaire: true },
  {
    titre: "TD 1 : Contraintes d'intégrité",
    lien: "pages/r307-sql/TD/td1.html",
    matiere: "sql",
    type: "TD",
    parent: "pages/r307-sql/TD/td.html",
    sections: [
      "1. Principe et copie du schéma basetd",
      "2. Exercice 1 : Contraintes d'intégrité et contraintes différées",
      "3. Exercice 2 : Mise à jour des salaires et nettoyage des données",
      "Synthèse",
    ],
  },
  {
    titre: "TD 2 : Triggers PL/SQL",
    lien: "pages/r307-sql/TD/td2.html",
    matiere: "sql",
    type: "TD",
    parent: "pages/r307-sql/TD/td.html",
    sections: [
      "1. Tableau récapitulatif des triggers",
      "2. Exercice 1 : Triggers ligne (:NEW et :OLD)",
      "3. Exercice 2 : Triggers d'opération induite (NOT IN)",
      "4. Exercice 3 : Contraintes dynamiques (SELECT ... INTO)",
      "5. Exercice 4 : Trigger d'alerte (EMPLOYE_ALERTE)",
      "Synthèse",
    ],
  },
  {
    titre: "TD 3 : Procédures et Packages",
    lien: "pages/r307-sql/TD/td3.html",
    matiere: "sql",
    type: "TD",
    parent: "pages/r307-sql/TD/td.html",
    sections: [
      "1. Exercice 1 : MAJ.CREER_EMPLOYE et table des erreurs",
      "2. Exercice 2 : Package MAJ complet (les 6 procédures)",
      "3. Exercice 3 : Package LECTURE (REF CURSOR)",
      "Synthèse",
    ],
  },
  {
    titre: "TD 4 : JDBC et Pattern DAO",
    lien: "pages/r307-sql/TD/td4.html",
    matiere: "sql",
    type: "TD",
    parent: "pages/r307-sql/TD/td.html",
    sections: [
      "1. Configuration du projet, SessionOracle et Beans",
      "2. DAOProjet avec Statement et transactions",
      "3. DAOProjetBis avec PreparedStatement",
      "4. DAOMaj et DAOLecture (CallableStatement)",
      "5. Programme de test (Main.kt)",
      "Synthèse",
    ],
  },
  {
    titre: "TD 5 : JDBC et Métadonnées",
    lien: "pages/r307-sql/TD/td5.html",
    matiere: "sql",
    type: "TD",
    parent: "pages/r307-sql/TD/td.html",
    sections: [
      "1. Les 5 Beans et les règles de correspondance",
      "2. DAOStatement complet (avec update et PK composites)",
      "3. DAOPreparedStatement complet",
      "4. Tests dans Main.kt (PK simple et PK composite)",
      "Synthèse",
    ],
  },
  {
    titre: "Révision : triggers, procédures, Kotlin",
    lien: "pages/r307-sql/pratique.html",
    matiere: "sql",
    type: "TD",
    sections: [
      "a) Requêtes à trous", "b) Requêtes à écrire", "c) Triggers",
      "d) Procédures et packages (DAO du TD 4)", "e) Kotlin : create, delete, update pour chaque DAO (9 exos)",
    ],
  },

  // R308
  {
    titre: "Les 4 lois de probabilité",
    lien: "pages/r308-probabilites/cours.html",
    matiere: "probabilites",
    type: "Cours",
    sections: [
      "La loi binomiale", "La loi de Poisson", "La loi exponentielle", "La loi uniforme", "Synthèse",
    ],
  },
  {
    titre: "Quelle loi pour quel problème ?",
    lien: "pages/r308-probabilites/application.html",
    matiere: "probabilites",
    type: "TD",
  },
  {
    titre: "Dénombrement",
    lien: "pages/r308-probabilites/Dénombrement.html",
    matiere: "probabilites",
    type: "Cours",
    sections: [
      "Logique des ensembles et règles de comptage", "Les 3 modèles de tirages",
      "Espace probabilisé et équiprobabilité", "Variables aléatoires discrètes et fonction de répartition",
      "Espérance, variance et écart-type",
    ],
  },
  {
    titre: "Probabilités conditionnelles",
    lien: "pages/r308-probabilites/PobaCondi.html",
    matiere: "probabilites",
    type: "Cours",
    sections: [
      "Approche intuitive : population et sous-population", "Définition de la probabilité conditionnelle",
      "Représentation par un arbre", "Indépendance et incompatibilité",
      "Théorème des probabilités composées", "Théorème des probabilités totales",
      "Synthèse : quel outil selon le problème ?",
    ],
  },

  // R309
  {
    titre: "Arithmétique et cryptographie",
    lien: "pages/r309-crypto/cours.html",
    matiere: "crypto",
    type: "Cours",
    sections: [
      "La division euclidienne", "Le PGCD", "L'algorithme d'Euclide", "Le PPCM",
      "Bézout et l'algorithme d'Euclide étendu", "Lemme de Gauss, lemme d'Euclide et nombres premiers",
      "Les congruences et le modulo", "L'inverse modulaire",
      "Compléments sur les congruences", "Les générateurs de Z/nZ", "Le petit théorème de Fermat",
      "Chiffrements classiques : César, affine, Vigenère", "Le logarithme discret", "L'indicatrice d'Euler",
      "Le protocole Diffie-Hellman", "Le chiffrement RSA", "Les fonctions de hachage", "La signature numérique",
      "Détecter des erreurs : XOR, distance de Hamming, parité", "Le code de Hamming",
      "Exercices de fin de cours", "Synthèse",
    ],
  },
  {
    titre: "À connaître avant l'évaluation : le code des TP",
    lien: "pages/r309-crypto/a-connaitre.html",
    matiere: "crypto",
    type: "TP",
    sommaire: true,
  },
  {
    titre: "Corrigé de l'exercice 1 : nombres premiers",
    lien: "pages/r309-crypto/a-connaitre/exercice-1.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/a-connaitre.html",
    sections: ["L'essentiel", "Le corrigé", "Entraîne-toi", "Besoin d'aide ?"],
  },
  {
    titre: "Corrigé de l'exercice 2 : Euclide et Bézout",
    lien: "pages/r309-crypto/a-connaitre/exercice-2.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/a-connaitre.html",
    sections: ["L'essentiel", "Le corrigé", "Entraîne-toi", "Besoin d'aide ?"],
  },
  {
    titre: "Corrigé de l'exercice 3 : congruences",
    lien: "pages/r309-crypto/a-connaitre/exercice-3.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/a-connaitre.html",
    sections: ["L'essentiel", "Le corrigé", "Entraîne-toi", "Besoin d'aide ?"],
  },
  {
    titre: "Corrigé de l'exercice 4 : chiffrement affine dans ℤ/31ℤ",
    lien: "pages/r309-crypto/a-connaitre/exercice-4.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/a-connaitre.html",
    sections: ["L'essentiel", "Le corrigé", "Entraîne-toi", "Besoin d'aide ?"],
  },
  {
    titre: "Corrigé de l'exercice 5 : générateur et logarithme discret",
    lien: "pages/r309-crypto/a-connaitre/exercice-5.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/a-connaitre.html",
    sections: ["L'essentiel", "Le corrigé", "Entraîne-toi", "Besoin d'aide ?"],
  },
  {
    titre: "Corrigé de l'exercice 6 : RSA et signature",
    lien: "pages/r309-crypto/a-connaitre/exercice-6.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/a-connaitre.html",
    sections: ["L'essentiel", "Le corrigé", "Entraîne-toi", "Besoin d'aide ?"],
  },
  {
    titre: "Corrigé de l'exercice 7 : code de Hamming sur papier",
    lien: "pages/r309-crypto/a-connaitre/exercice-7.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/a-connaitre.html",
    sections: ["L'essentiel", "Le corrigé", "Entraîne-toi", "Besoin d'aide ?"],
  },
  {
    titre: "Corrigé de l'exercice 8 : code de Hamming en Python",
    lien: "pages/r309-crypto/a-connaitre/exercice-8.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/a-connaitre.html",
    sections: ["L'essentiel", "Le corrigé", "Entraîne-toi", "Besoin d'aide ?"],
  },
  {
    titre: "Code complet des TP (exercices 1 à 9)",
    lien: "pages/r309-crypto/a-connaitre/code-complet.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/a-connaitre.html",
    sections: ["Le fichier"],
  },
  { titre: "TP", lien: "pages/r309-crypto/tp.html", matiere: "crypto", type: "TP", sommaire: true },
  {
    titre: "Exercice 1 : nombres premiers",
    lien: "pages/r309-crypto/tp/ex1.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/tp.html",
    sections: ["Le test de primalité et la borne racine de n", "Liste, proportion et raréfaction", "Synthèse des méthodes"],
  },
  {
    titre: "Exercice 2 : Euclide et Bézout",
    lien: "pages/r309-crypto/tp/ex2.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/tp.html",
    sections: [
      "Algorithme d'Euclide et remontée de Bézout", "Inversibilité dans Z/3315Z",
      "Résolution de l'équation de congruence", "Algorithme d'Euclide étendu en Python", "Synthèse",
    ],
  },
  {
    titre: "Exercice 3 : congruences",
    lien: "pages/r309-crypto/tp/ex3.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/tp.html",
    sections: ["Divisibilité de 7^n + 1 par 8", "Reste de la division de 100^1000 par 13", "Synthèse"],
  },
  {
    titre: "Exercice 4 : chiffrement affine",
    lien: "pages/r309-crypto/tp/ex4.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/tp.html",
    sections: [
      "Dictionnaire de correspondance dans Z/31Z", "Fonction de chiffrement chiff_affine",
      "Fonction de déchiffrement dechiff_affine", "Échange de clé : Diffie-Hellman", "Synthèse",
    ],
  },
  {
    titre: "Exercice 5 : logarithme discret",
    lien: "pages/r309-crypto/tp/ex5.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/tp.html",
    sections: [
      "Principe général", "Trouver un générateur aléatoire", "Fonction log_discret",
      "Algorithme de Shanks : pas de bébé, pas de géant", "Exemple détaillé : bsgs(3, 11, 43)", "Synthèse",
    ],
  },
  {
    titre: "Exercice 6 : RSA et signature numérique",
    lien: "pages/r309-crypto/tp/ex6.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/tp.html",
    sections: [
      "Principe général", "Génération de la clé : key_creation()", "Les fonctions mathématiques de rsa_math.py",
      "Chiffrer et déchiffrer un entier", "Message long : découpage en paquets de 4 chiffres",
      "Message signé", "Démo : signer et vérifier", "Synthèse",
    ],
  },
  {
    titre: "Exercice 7 : code de Hamming, méthode sur papier",
    lien: "pages/r309-crypto/tp/ex7.html",
    matiere: "crypto",
    type: "TP",
    parent: "pages/r309-crypto/tp.html",
    sections: [
      "Principe général (rappel du cours)", "Ajouter les bits de parité au message",
      "Analyser un message reçu", "Démo : coder et contrôler", "Synthèse",
    ],
  },
  {
  titre: "Exercice 8 : implémentation du code de Hamming",
  lien: "pages/r309-crypto/tp/ex8.html",
  matiere: "crypto",
  type: "TP",
  parent: "pages/r309-crypto/tp.html",
  sections: [
    "Principe : le codage comme produit matriciel", "Conversion en binaire",
    "Nombre de bits de parité", "Matrice génératrice de Hamming",
    "Démo : générer la matrice pour un message", "Synthèse",
  ],
},

  // R310
  { titre: "Cours", lien: "pages/r310-ia-generative/cours.html", matiere: "ia-generative", type: "Cours", sommaire: true },
  {
    titre: "1. Fondamentaux de l'IA générative",
    lien: "pages/r310-ia-generative/fondamentaux.html",
    matiere: "ia-generative",
    type: "Cours",
    parent: "pages/r310-ia-generative/cours.html",
    sections: [
      "1. Qu'est-ce que l'intelligence artificielle ?", "2. Brève histoire de l'IA",
      "3. Comment ça marche : du neurone au réseau", "4. Du modèle de langue à ChatGPT",
      "5. Une aptitude des LLM : juger", "6. Une aptitude des LLM : raisonner",
      "7. Vers un monde d'agents IA", "Synthèse",
    ],
  },
  {
    titre: "2. Enjeux et défis",
    lien: "pages/r310-ia-generative/enjeux.html",
    matiere: "ia-generative",
    type: "Cours",
    parent: "pages/r310-ia-generative/cours.html",
    sections: [
      "Les 7 défis à connaître", "1. Qualité et validité du contenu généré", "2. Équité et inclusion",
      "3. Coût et développement durable", "4. Transparence et explicabilité",
      "5. Agentivité de l'IA et des humains",
      "6. Sécurité des personnes, données personnelles et droit d'auteur",
      "7. Ouverture et souveraineté", "Comment se comporter : éthique et démarche CRISTAL", "Synthèse",
    ],
  },
  {
    titre: "3. Ingénierie du prompt",
    lien: "pages/r310-ia-generative/prompt.html",
    matiere: "ia-generative",
    type: "Cours",
    parent: "pages/r310-ia-generative/cours.html",
    sections: [
      "1. Le contenu et la structure", "2. L'anatomie d'un prompt", "3. Zero-shot, one-shot, few-shot",
      "4. Du prompt design au prompt engineering", "5. Déboguer un prompt",
      "6. Chaîner des prompts et passer au workflow", "Synthèse",
    ],
  },
  {
    titre: "4. Agents conversationnels et anthropomorphisme",
    lien: "pages/r310-ia-generative/anthropomorphisme.html",
    matiere: "ia-generative",
    type: "Cours",
    parent: "pages/r310-ia-generative/cours.html",
    sections: [
      "1. De quoi parle l'article ?", "2. Les 3 déterminants de l'anthropomorphisme",
      "3. Les indices anthropomorphes", "4. Les hypothèses et les résultats", "5. Pourquoi c'est utile pour nous",
    ],
  },
  { titre: "TD", lien: "pages/r310-ia-generative/TD/td.html", matiere: "ia-generative", type: "TD", sommaire: true },
  {
    titre: "Analyser les productions d'un agent conversationnel",
    lien: "pages/r310-ia-generative/TD/td-analyser.html",
    matiere: "ia-generative",
    type: "TD",
    parent: "pages/r310-ia-generative/TD/td.html",
    sections: [
      "Le principe", "Exercice 0 : définir les termes", "Exercice 1 : observer les biais des modèles de langue",
      "Exercice 2 : de l'anthropomorphisme ?", "Exercice 3 : questionner l'intégrité d'une pratique",
    ],
  },
  {
    titre: "Produire du contenu avec une IA générative",
    lien: "pages/r310-ia-generative/TD/td-produire.html",
    matiere: "ia-generative",
    type: "TD",
    parent: "pages/r310-ia-generative/TD/td.html",
    sections: [
      "Le principe", "Exercice 1 : questionner l'intégrité d'une pratique",
      "Exercice 2 : appliquer la démarche CRISTAL", "Exercice 3 : comparer des modèles avec compar:IA",
      "Exercice 4 : le coût selon le type de requête", "Exercice 5 : exploiter un RAG avec NotebookLM",
      "Exercice 6 : peut-on duper son monde avec une IA ?",
    ],
  },
  {
    titre: "Révision de l'éval",
    lien: "pages/r310-ia-generative/eval.html",
    matiere: "ia-generative",
    type: "Cours",
    sections: [
      "Comment réviser avec cette page", "Priorité 1 : indispensable", "Priorité 2 : important",
      "Priorité 3 : pour aller plus loin", "Mini-éval : QCM corrigé",
    ],
  },
];


// =====================================================================
// ACCUEIL : grille des matières, recherche et filtres
// (ne s'exécute que sur index.html)
// =====================================================================

document.addEventListener("DOMContentLoaded", () => {
  const grille = document.getElementById("liste-matieres");
  if (!grille) return;

  const champ = document.getElementById("recherche-champ");
  const formulaire = document.getElementById("recherche");
  const listeSuggestions = document.getElementById("suggestions");
  const boutonEffacer = document.getElementById("recherche-effacer");
  const zoneResultats = document.getElementById("resultats");
  const filtresSemestre = document.getElementById("filtre-semestre");
  const filtresType = document.getElementById("filtre-type");

  const nomMatiere = Object.fromEntries(matieres.map((m) => [m.id, m.titre]));
  const semestreMatiere = Object.fromEntries(matieres.map((m) => [m.id, m.semestre]));

  // ── Grille ────────────────────────────────────────────────────────
  // Une ligne par matière : code (R301), nom, résumé et nombre de pages
  function creerCarte({ id, titre, description, lien }) {
    const [, code = "", nomCourt = titre] = titre.match(/^(R\d+)\s*-\s*(.*)$/) || [];
    const nbPages = pages.filter((p) => p.matiere === id && !p.sommaire).length;

    const item = document.createElement("li");
    const carte = document.createElement("a");
    carte.className = nbPages ? "carte" : "carte carte--vide";
    carte.id = `matiere-${id}`;
    carte.href = lien;

    const numero = document.createElement("span");
    numero.className = "carte__code";
    numero.textContent = code;

    const nom = document.createElement("h2");
    nom.className = "carte__titre";
    nom.textContent = nomCourt;

    const resume = document.createElement("p");
    resume.className = "carte__texte";
    resume.textContent = description;

    const compte = document.createElement("span");
    compte.className = "carte__compte";
    compte.textContent = nbPages ? `${nbPages} page${nbPages > 1 ? "s" : ""}` : "";

    carte.append(numero, nom, resume, compte);
    item.append(carte);
    return item;
  }

  grille.replaceChildren(...matieres.map(creerCarte));

  // ── Filtres (générés à partir des données) ────────────────────────
  function creerPuce(nom, valeur, texte, coche) {
    const label = document.createElement("label");
    label.className = "puce";
    label.innerHTML = `<input type="radio" name="${nom}" value="${valeur}"${coche ? " checked" : ""}><span>${texte}</span>`;
    return label;
  }

  // Les puces sont déjà écrites dans index.html (pour que la page ne saute pas
  // au chargement) : on les recrée seulement si elles ne correspondent plus aux données.
  function remplir(fieldset, nom, valeurs) {
    const attendu = ["", ...valeurs].join("|");
    const present = [...fieldset.querySelectorAll("input")].map((i) => i.value).join("|");
    if (present === attendu) return;
    fieldset.querySelectorAll(".puce").forEach((p) => p.remove());
    fieldset.append(creerPuce(nom, "", "Tous", true));
    valeurs.forEach((v) => fieldset.append(creerPuce(nom, v, v, false)));
  }

  remplir(filtresSemestre, "semestre", semestres);
  remplir(filtresType, "type", ["Cours", "TD", "TP"]);

  const filtreActif = (nom) => document.querySelector(`input[name="${nom}"]:checked`).value;

  // ── Index de recherche ────────────────────────────────────────────
  const normaliser = (texte) =>
    texte.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  const index = [];
  pages.filter((p) => !p.sommaire).forEach((p) => {
    const lieu = nomMatiere[p.matiere] || "";
    index.push({ titre: p.titre, lieu, lien: p.lien, type: p.type, matiere: p.matiere, poids: 3 });
    (p.sections || []).forEach((section, i) => {
      index.push({
        titre: section,
        lieu: `${p.titre}, ${lieu.split(" - ")[0]}`,
        lien: `${p.lien}#section-${i + 1}`,
        type: p.type,
        matiere: p.matiere,
        poids: 1,
      });
    });
  });
  index.forEach((e) => {
    e.cleTitre = normaliser(e.titre);
    e.cleLieu = normaliser(e.lieu);
  });

  function chercher(requete) {
    const mots = normaliser(requete).split(/[\s,;:'’]+/).filter(Boolean);
    const semestre = filtreActif("semestre");
    const type = filtreActif("type");

    return index
      .filter((e) => (!type || e.type === type) && (!semestre || semestreMatiere[e.matiere] === semestre))
      .map((e) => {
        if (!mots.length) return { e, score: e.poids };
        let score = 0;
        for (const mot of mots) {
          const debutMot = new RegExp(`(^|[^a-z0-9])${mot.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`);
          if (e.cleTitre.startsWith(mot)) score += 6;
          else if (debutMot.test(e.cleTitre)) score += 4;
          else if (e.cleTitre.includes(mot)) score += 2;
          else if (e.cleLieu.includes(mot)) score += 1;
          else return null;
        }
        return { e, score: score + e.poids };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.e);
  }

  // Met en évidence les mots tapés, sans tenir compte des accents
  function surligner(texte, requete) {
    const mots = normaliser(requete).split(/[\s,;:'’]+/).filter(Boolean);
    const cle = normaliser(texte);
    const zones = [];
    mots.forEach((mot) => {
      let i = cle.indexOf(mot);
      while (i !== -1) {
        zones.push([i, i + mot.length]);
        i = cle.indexOf(mot, i + mot.length);
      }
    });
    zones.sort((a, b) => a[0] - b[0]);
    let html = "";
    let pos = 0;
    zones.forEach(([debut, fin]) => {
      if (debut < pos) return;
      html += echapper(texte.slice(pos, debut)) + "<mark>" + echapper(texte.slice(debut, fin)) + "</mark>";
      pos = fin;
    });
    return html + echapper(texte.slice(pos));
  }

  function echapper(texte) {
    return texte.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  // ── Suggestions pendant la frappe ─────────────────────────────────
  let selection = -1;

  function fermerSuggestions() {
    listeSuggestions.hidden = true;
    champ.setAttribute("aria-expanded", "false");
    champ.removeAttribute("aria-activedescendant");
    selection = -1;
  }

  function afficherSuggestions() {
    const requete = champ.value.trim();
    boutonEffacer.hidden = !champ.value;
    if (!requete) {
      fermerSuggestions();
      return;
    }

    const trouves = chercher(requete);
    listeSuggestions.innerHTML = "";

    if (!trouves.length) {
      listeSuggestions.innerHTML = `<li class="suggestions__vide" role="presentation">Aucun cours ne correspond à « ${echapper(requete)} ».</li>`;
    } else {
      trouves.slice(0, 7).forEach((e, i) => {
        const li = document.createElement("li");
        li.className = "suggestion";
        li.id = `suggestion-${i}`;
        li.setAttribute("role", "option");
        li.dataset.lien = e.lien;
        li.innerHTML = `<span><span class="suggestion__titre">${surligner(e.titre, requete)}</span><span class="suggestion__lieu">${echapper(e.lieu)}</span></span><span class="type">${e.type}</span>`;
        listeSuggestions.append(li);
      });
      if (trouves.length > 7) {
        const li = document.createElement("li");
        li.className = "suggestion suggestions__tout";
        li.id = "suggestion-tout";
        li.setAttribute("role", "option");
        li.dataset.tout = "1";
        li.textContent = `Voir les ${trouves.length} résultats`;
        listeSuggestions.append(li);
      }
    }

    listeSuggestions.hidden = false;
    champ.setAttribute("aria-expanded", "true");
    selection = -1;
  }

  function choisirSuggestion(li) {
    if (!li) return;
    if (li.dataset.tout) {
      afficherResultats();
      return;
    }
    window.location.href = li.dataset.lien;
  }

  function deplacerSelection(sens) {
    const options = [...listeSuggestions.querySelectorAll('[role="option"]')];
    if (!options.length) return;
    selection = (selection + sens + options.length) % options.length;
    options.forEach((o, i) => o.setAttribute("aria-selected", i === selection ? "true" : "false"));
    champ.setAttribute("aria-activedescendant", options[selection].id);
    options[selection].scrollIntoView({ block: "nearest" });
  }

  // ── Liste complète des résultats ──────────────────────────────────
  function afficherResultats() {
    fermerSuggestions();
    const requete = champ.value.trim();
    const semestre = filtreActif("semestre");

    // Semestre sans aucune matière : il n'a pas encore commencé
    if (semestre && !matieres.some((m) => m.semestre === semestre)) {
      afficherSemestreAVenir(semestre);
      return;
    }
    semestrePrecedent = semestre;

    // Sans recherche ni type : on garde la grille des matières, filtrée par semestre
    if (!requete && !filtreActif("type")) {
      zoneResultats.hidden = true;
      grille.hidden = false;
      matieres.forEach((m) => {
        document.getElementById(`matiere-${m.id}`).parentElement.hidden = Boolean(semestre) && m.semestre !== semestre;
      });
      return;
    }

    const trouves = requete ? chercher(requete) : chercher("").filter((e) => e.poids > 1);
    grille.hidden = true;
    zoneResultats.hidden = false;
    zoneResultats.innerHTML = "";

    const compte = document.createElement("p");
    compte.className = "resultats__compte";
    compte.setAttribute("role", "status");
    const pluriel = trouves.length > 1 ? "s" : "";
    compte.textContent = requete
      ? `${trouves.length} résultat${pluriel} pour « ${requete} »`
      : `${trouves.length} page${pluriel}`;
    zoneResultats.append(compte);

    if (!trouves.length) {
      const vide = document.createElement("div");
      vide.className = "resultats__vide";
      vide.innerHTML = `<p>Rien trouvé. Vérifie l'orthographe, essaie un mot plus court ou retire un filtre.</p>`;
      const bouton = document.createElement("button");
      bouton.type = "button";
      bouton.className = "lien-bouton";
      bouton.textContent = "Tout réinitialiser";
      bouton.addEventListener("click", reinitialiser);
      vide.append(bouton);
      zoneResultats.append(vide);
      return;
    }

    const liste = document.createElement("ol");
    trouves.forEach((e) => {
      const li = document.createElement("li");
      li.innerHTML = `<a class="resultat" href="${encodeURI(e.lien)}"><span><span class="resultat__titre">${requete ? surligner(e.titre, requete) : echapper(e.titre)}</span><span class="resultat__lieu">${echapper(e.lieu)}</span></span><span class="type">${e.type}</span></a>`;
      liste.append(li);
    });
    zoneResultats.append(liste);
  }

  // Mémorise le dernier semestre valide pour pouvoir y revenir
  let semestrePrecedent = "";

  function afficherSemestreAVenir(semestre) {
    grille.hidden = true;
    zoneResultats.hidden = false;
    zoneResultats.innerHTML = "";

    const vide = document.createElement("div");
    vide.className = "resultats__vide";
    vide.setAttribute("role", "status");
    const texte = document.createElement("p");
    texte.textContent = `Le ${semestre} n'a pas encore commencé. On ajoutera les cours dès qu'ils seront prêts.`;

    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "lien-bouton";
    bouton.textContent = "Revenir en arrière";
    bouton.addEventListener("click", () => {
      document.querySelector(`input[name="semestre"][value="${semestrePrecedent}"]`).checked = true;
      afficherResultats();
      document.querySelector('input[name="semestre"]:checked').focus();
    });

    vide.append(texte, bouton);
    zoneResultats.append(vide);
  }

  function reinitialiser() {
    champ.value = "";
    document.querySelectorAll('.filtres input[value=""]').forEach((i) => (i.checked = true));
    boutonEffacer.hidden = true;
    afficherResultats();
    champ.focus();
  }

  // ── Événements ────────────────────────────────────────────────────
  champ.addEventListener("input", afficherSuggestions);
  champ.addEventListener("focus", () => champ.value.trim() && afficherSuggestions());

  champ.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowDown") {
      ev.preventDefault();
      if (listeSuggestions.hidden) afficherSuggestions();
      deplacerSelection(1);
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      deplacerSelection(-1);
    } else if (ev.key === "Escape") {
      if (!listeSuggestions.hidden) fermerSuggestions();
      else reinitialiser();
    } else if (ev.key === "Enter" && selection >= 0) {
      ev.preventDefault();
      choisirSuggestion(listeSuggestions.querySelectorAll('[role="option"]')[selection]);
    }
  });

  listeSuggestions.addEventListener("mousedown", (ev) => {
    ev.preventDefault();
    choisirSuggestion(ev.target.closest('[role="option"]'));
  });

  formulaire.addEventListener("submit", (ev) => {
    ev.preventDefault();
    afficherResultats();
  });

  boutonEffacer.addEventListener("click", reinitialiser);

  document.querySelectorAll(".filtres input").forEach((input) =>
    input.addEventListener("change", afficherResultats)
  );

  document.addEventListener("click", (ev) => {
    if (!formulaire.contains(ev.target)) fermerSuggestions();
  });

  // « / » pour aller directement dans la recherche
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "/" && document.activeElement !== champ && !/input|textarea/i.test(document.activeElement.tagName)) {
      ev.preventDefault();
      champ.focus();
    }
  });
});