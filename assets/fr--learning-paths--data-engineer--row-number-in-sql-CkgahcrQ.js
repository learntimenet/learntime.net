import{j as e,t}from"./LoaderHider-BeSmDfr_.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./LearningPathPage-BIGTlkhW.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`data-engineer`,name:`le data engineering`,description:`Une roadmap de data engineer pas à pas pour débutants\xA0: SQL, Python et Linux, entrepôts de données et schémas en étoile, pipelines ETL et ELT, dbt, Airflow, contrôles de qualité, data lakes, Spark, streaming avec Kafka et questions d'entretien.`,keywords:`roadmap data engineer, devenir data engineer, apprendre le data engineering, ingénierie des données, ingénieur data, formation data engineer gratuite, compétences data engineer, parcours data engineer, pipeline etl, airflow débutant, spark débutant, entretien data engineer`,level:`Beginner`,prerequisites:`être à l'aise avec un ordinateur, et patient avec les messages d'erreur. Si vous n'avez jamais programmé, prenez votre temps sur la partie Python\xA0: la suite du parcours en a besoin.`,accentClassName:`bg-slate-500`,stages:[{title:`SQL, votre outil principal`,description:`Un data engineer transporte les données des applications qui les créent vers les personnes qui s'en servent, sans les abîmer en route. SQL est le langage que vous écrirez le plus\xA0: commencez par lui.`,steps:[{id:`sql`,href:`/blog/cheatsheet/sql/`,url:`/fr/learning-paths/data-engineer/sql/`,note:`Lisez-le une fois pour voir ce que SQL sait faire. Inutile de l'apprendre par cœur\xA0: gardez-le ouvert à côté de vos requêtes.`,minutes:15,title:`Aide-mémoire SQL`,kind:`Cheat sheet`},{id:`sql-playground`,href:`/playgrounds/sql/`,url:`/fr/learning-paths/data-engineer/sql-playground/`,note:"Interrogez la base d'une petite boutique dans votre navigateur. Faites tous les exercices jusqu'à `Au-dessus de la moyenne`\xA0: les filtres, les groupes et les jointures sont dans presque tous les pipelines.",minutes:75,title:`Bac à sable SQL`,kind:`Playground`},{id:`sql-joins-explained`,href:`/blog/databases/sql-joins-explained/`,url:`/fr/learning-paths/data-engineer/sql-joins-explained/`,note:`Mettez côte à côte les commandes, les clients et les produits. Une condition oubliée ou un filtre mal placé ajoute ou perd des lignes, sans aucune erreur.`,minutes:30,title:`Les jointures SQL expliquées avec un seul petit exemple`,kind:`Article`},{id:`row-number-in-sql`,href:`/blog/databases/row-number-in-sql/`,url:`/fr/learning-paths/data-engineer/row-number-in-sql/`,note:`La même commande arrive souvent deux fois. Numérotez ses lignes de la plus récente à la plus ancienne, gardez le numéro 1, et les doublons disparaissent.`,minutes:30,title:`ROW_NUMBER en SQL, expliqué avec des exemples`,kind:`Article`},{id:`sql-quiz`,href:`/quiz/sql/`,url:`/fr/learning-paths/data-engineer/sql-quiz/`,note:`Un petit contrôle avant Python. Relisez l'explication de chaque question ratée\xA0: la plupart de ces erreurs donnent un chiffre faux sans aucun message.`,minutes:10,title:`Quiz SQL`,kind:`Quiz`}]},{title:`Python et la ligne de commande`,description:`Python récupère les fichiers et appelle les API que SQL ne peut pas atteindre. Votre code tournera sur un serveur Linux, et votre équipe le relira dans Git.`,steps:[{id:`python`,href:`/blog/cheatsheet/python/`,url:`/fr/learning-paths/data-engineer/python/`,note:`Prenez votre temps sur les dictionnaires, les fichiers et les exceptions\xA0: un pipeline lit des enregistrements, écrit des fichiers et doit survivre à une ligne invalide.`,minutes:30,title:`Aide-mémoire Python`,kind:`Cheat sheet`},{id:`python-playground`,href:`/playgrounds/python/`,url:`/fr/learning-paths/data-engineer/python-playground/`,note:"Exécutez du Python dans votre navigateur, sans rien installer. `Supprimer les doublons`, `Compter les mots` et `Aplatir une liste` sont de petites versions du vrai travail d'un pipeline.",minutes:60,title:`Bac à sable Python`,kind:`Playground`},{id:`calling-web-apis-from-python-with-requests`,href:`#coming-soon-appeler-des-api-web-en-python-avec-requests`,url:`/fr/learning-paths/data-engineer/calling-web-apis-from-python-with-requests/`,note:`Une bonne partie des données utiles se trouve derrière une API. Lisez-la page par page, et attendez avant de réessayer quand le serveur refuse.`,minutes:45,title:`Appeler des API web en Python avec requests`,kind:`Coming soon`,comingSoon:!0},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/fr/learning-paths/data-engineer/linux-playground/`,note:"Faites `Chercher dans un log`, `Lancer un script` et `Trouver le visiteur le plus actif`. Quand un job échoue la nuit, c'est d'abord dans le log du serveur qu'on regarde.",minutes:45,title:`Bac à sable terminal Linux`,kind:`Playground`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/fr/learning-paths/data-engineer/git-playground/`,note:`Les requêtes et les pipelines vivent dans Git comme n'importe quel code. Créez une branche, fusionnez-la, et apprenez à annuler un commit.`,minutes:45,title:`Bac à sable Git`,kind:`Playground`}]},{title:`Modéliser les données`,description:`La base d'une application est faite pour enregistrer vite une commande. Un entrepôt de données est fait pour en additionner dix millions. Leurs tables ne se ressemblent pas.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/fr/learning-paths/data-engineer/sql-vs-nosql/`,note:`Vos sources seront des deux sortes. Voyez ce que chacune stocke, et pourquoi un document souple vous demande plus de travail quand il faut le charger dans une table.`,minutes:20,title:`SQL ou NoSQL\xA0: comment choisir sa base de données`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/fr/learning-paths/data-engineer/database-indexes-explained/`,note:`Un index trouve vite quelques lignes, mais n'aide pas beaucoup quand un rapport lit toute la table. C'est une des raisons pour lesquelles les entrepôts rangent les données par colonne.`,minutes:25,title:`Les index de base de données expliqués`,kind:`Article`},{id:`data-warehouse-data-lake-and-lakehouse-what-s-the-difference`,href:`#coming-soon-entrep-t-de-donn-es-data-lake-et-lakehouse-quelles-diff-rences-`,url:`/fr/learning-paths/data-engineer/data-warehouse-data-lake-and-lakehouse-what-s-the-difference/`,note:`Des tables prêtes pour les rapports, des fichiers bruts gardés à bas coût, ou un mélange des deux. BigQuery, Snowflake et Databricks vous paraîtront ensuite plus clairs.`,minutes:30,title:`Entrepôt de données, data lake et lakehouse\xA0: quelles différences\xA0?`,kind:`Coming soon`,comingSoon:!0},{id:`star-schema-explained-facts-dimensions-and-grain`,href:`#coming-soon-le-sch-ma-en-toile-expliqu-faits-dimensions-et-grain`,url:`/fr/learning-paths/data-engineer/star-schema-explained-facts-dimensions-and-grain/`,note:`Une grande table d'événements, et de petites tables qui les décrivent. Dites ce que représente une ligne avant de créer la table.`,minutes:45,title:`Le schéma en étoile expliqué\xA0: faits, dimensions et grain`,kind:`Coming soon`,comingSoon:!0}]},{title:`Construire votre premier pipeline`,description:`Un pipeline est un programme qui prend des données à une source, les nettoie et les charge là où elles serviront. Construisez-en un petit à la main avant d'apprendre les gros outils.`,steps:[{id:`etl-vs-elt-clean-the-data-before-or-after-loading-it`,href:`#coming-soon-etl-ou-elt-nettoyer-les-donn-es-avant-ou-apr-s-le-chargement-`,url:`/fr/learning-paths/data-engineer/etl-vs-elt-clean-the-data-before-or-after-loading-it/`,note:`Avec l'ETL, on nettoie d'abord et on charge ensuite. Avec l'ELT, on charge les données brutes et on les nettoie dans l'entrepôt\xA0: on peut donc tout recalculer quand une règle change.`,minutes:25,title:`ETL ou ELT\xA0: nettoyer les données avant ou après le chargement\xA0?`,kind:`Coming soon`,comingSoon:!0},{id:`docker-playground`,href:`/playgrounds/docker/`,url:`/fr/learning-paths/data-engineer/docker-playground/`,note:"Apprenez à lancer des outils sans les installer sur votre machine. Faites `Des fichiers qui survivent` et `Des conteneurs qui se parlent`\xA0: une base et le script qui la remplit ont besoin des deux.",minutes:60,title:`Bac à sable Docker`,kind:`Playground`},{id:`your-first-data-pipeline-from-an-api-to-postgresql-in-python`,href:`#coming-soon-votre-premier-pipeline-de-donn-es-d-une-api-postgresql-en-python`,url:`/fr/learning-paths/data-engineer/your-first-data-pipeline-from-an-api-to-postgresql-in-python/`,note:`Récupérez chaque jour la météo de quelques villes, nettoyez-la et enregistrez-la dans une table. C'est petit, mais toutes les parties d'un vrai pipeline y sont.`,minutes:120,title:`Votre premier pipeline de données\xA0: d'une API à PostgreSQL en Python`,kind:`Coming soon`,comingSoon:!0},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/fr/learning-paths/data-engineer/idempotent-order-api/`,note:`Un job qui a échoué est relancé, et ses lignes ne doivent pas être ajoutées deux fois. L'article parle de commandes, mais l'idée est la même\xA0: une clé unique rend le deuxième essai sans danger.`,minutes:40,title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`,kind:`Article`}]},{title:`Le faire tourner tous les jours`,description:`Un script qui marche une fois, c'est facile. Le métier, c'est qu'il marche tous les matins, et de savoir avant tout le monde quand ce n'est pas le cas.`,steps:[{id:`dbt-for-beginners-models-tests-and-documentation`,href:`#coming-soon-dbt-pour-d-butants-mod-les-tests-et-documentation`,url:`/fr/learning-paths/data-engineer/dbt-for-beginners-models-tests-and-documentation/`,note:"Écrivez chaque table comme un `SELECT` dans un fichier. dbt trouve l'ordre, construit les tables et lance vos tests dessus.",minutes:60,title:`dbt pour débutants\xA0: modèles, tests et documentation`,kind:`Coming soon`,comingSoon:!0},{id:`apache-airflow-for-beginners-dags-retries-and-backfills`,href:`#coming-soon-apache-airflow-pour-d-butants-dag-nouvelles-tentatives-et-rattrapages`,url:`/fr/learning-paths/data-engineer/apache-airflow-for-beginners-dags-retries-and-backfills/`,note:`Airflow lance chaque tâche quand les précédentes sont finies, réessaie après un échec, et peut relancer les jours de la semaine passée.`,minutes:90,title:`Apache Airflow pour débutants\xA0: DAG, nouvelles tentatives et rattrapages`,kind:`Coming soon`,comingSoon:!0},{id:`aws-step-functions-explained`,href:`/blog/aws/aws-step-functions-explained/`,url:`/fr/learning-paths/data-engineer/aws-step-functions-explained/`,note:"AWS a son propre service pour ce travail. Lisez la partie sur `Retry` et `Catch`\xA0: que faire quand une étape échoue est la même question dans tous les outils.",minutes:20,title:`AWS Step Functions expliqué\xA0: orchestrer des workflows Lambda`,kind:`Article`},{id:`data-quality-checks-freshness-row-counts-duplicates-and-nulls`,href:`#coming-soon-contr-les-de-qualit-des-donn-es-fra-cheur-nombre-de-lignes-doublons-et-valeurs-nulles`,url:`/fr/learning-paths/data-engineer/data-quality-checks-freshness-row-counts-duplicates-and-nulls/`,note:`Un pipeline peut finir sans erreur et charger une table vide. Quatre contrôles simples repèrent la plupart de ces pannes silencieuses.`,minutes:40,title:`Contrôles de qualité des données\xA0: fraîcheur, nombre de lignes, doublons et valeurs nulles`,kind:`Coming soon`,comingSoon:!0},{id:`amazon-cloudwatch-for-developers`,href:`/blog/aws/amazon-cloudwatch-for-developers/`,url:`/fr/learning-paths/data-engineer/amazon-cloudwatch-for-developers/`,note:`Lisez les parties sur les logs, les métriques et les alarmes. Une alarme qui se déclenche quand aucune ligne n'est arrivée vaut mieux qu'une page de graphiques que personne n'ouvre.`,minutes:25,title:`Amazon CloudWatch pour les développeurs\xA0: logs structurés, métriques et alarmes`,kind:`Article`}]},{title:`Des fichiers dans le cloud, et Spark`,description:`Quand les données ne tiennent plus sur une seule machine, on les stocke en fichiers dans le cloud et on partage le travail entre plusieurs ordinateurs.`,steps:[{id:`amazon-s3-for-developers`,href:`/blog/aws/amazon-s3-for-developers/`,url:`/fr/learning-paths/data-engineer/amazon-s3-for-developers/`,note:`Beaucoup de data lakes sont des fichiers dans S3, ou dans son équivalent chez Google ou Microsoft. Lisez la partie sur les clés, qui nomment vos fichiers, et celle sur les classes de stockage, qui changent ce que vous payez.`,minutes:25,title:`Amazon S3 pour les développeurs\xA0: envois, URL présignées et événements`,kind:`Article`},{id:`parquet-vs-csv-columns-compression-and-partitions`,href:`#coming-soon-parquet-ou-csv-colonnes-compression-et-partitions`,url:`/fr/learning-paths/data-engineer/parquet-vs-csv-columns-compression-and-partitions/`,note:`Les mêmes données, dans un fichier plus léger et plus rapide à interroger. Apprenez à choisir la colonne de partitionnement, et à éviter des milliers de fichiers minuscules.`,minutes:35,title:`Parquet ou CSV\xA0: colonnes, compression et partitions`,kind:`Coming soon`,comingSoon:!0},{id:`aws-search-and-analytics-for-developers`,href:`/blog/aws/aws-search-and-analytics-for-developers/`,url:`/fr/learning-paths/data-engineer/aws-search-and-analytics-for-developers/`,note:`Lisez la partie sur Athena\xA0: il exécute du SQL directement sur des fichiers, et vous payez les données lues. BigQuery, chez Google, peut facturer de la même façon.`,minutes:20,title:`Athena, OpenSearch, Aurora et Amazon Quick\xA0: recherche et analyse pour les développeurs`,kind:`Article`},{id:`apache-spark-for-beginners-dataframes-partitions-and-shuffles`,href:`#coming-soon-apache-spark-pour-d-butants-dataframes-partitions-et-shuffles`,url:`/fr/learning-paths/data-engineer/apache-spark-for-beginners-dataframes-partitions-and-shuffles/`,note:`Spark découpe un gros job en morceaux et les confie à plusieurs machines. Apprenez ce qui le ralentit\xA0: déplacer des lignes d'une machine à l'autre.`,minutes:90,title:`Apache Spark pour débutants\xA0: DataFrames, partitions et shuffles`,kind:`Coming soon`,comingSoon:!0}]},{title:`Des données qui n'arrêtent jamais d'arriver`,description:`Pour la plupart des rapports, les données d'hier suffisent. Pour une alerte de fraude ou une carte en direct, il faut traiter chaque événement dès son arrivée. C'est le streaming.`,steps:[{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/fr/learning-paths/data-engineer/message-queues-explained/`,note:`Commencez par la différence entre une file et un flux. Un flux garde ses événements\xA0: vous pouvez les relire après avoir corrigé un bug.`,minutes:25,title:`Files de messages et event streaming expliqués`,kind:`Article`},{id:`range-partitioning-vs-consistent-hashing`,href:`/blog/databases/range-partitioning-vs-consistent-hashing/`,url:`/fr/learning-paths/data-engineer/range-partitioning-vs-consistent-hashing/`,note:`Un flux est découpé en partitions, tout comme un job Spark. Voyez comment une seule clé très demandée peut surcharger une machine pendant que les autres attendent.`,minutes:40,title:`Partitionnement par plages ou hachage cohérent`,kind:`Article`},{id:`kafka-quiz`,href:`/quiz/kafka/`,url:`/fr/learning-paths/data-engineer/kafka-quiz/`,note:`Kafka est l'outil de streaming que vous verrez le plus dans les offres d'emploi. Ordre, clés, offsets et groupes de consommateurs\xA0: cherchez chaque réponse que vous ne connaissiez pas.`,minutes:10,title:`Quiz Kafka`,kind:`Quiz`},{id:`kinesis-data-streams-and-firehose`,href:`/blog/aws/kinesis-data-streams-and-firehose/`,url:`/fr/learning-paths/data-engineer/kinesis-data-streams-and-firehose/`,note:`Les mêmes idées dans un service AWS. Regardez Firehose\xA0: il écrit un flux dans des fichiers S3 à votre place, et souvent cela suffit.`,minutes:20,title:`Kinesis Data Streams et Firehose\xA0: les données en streaming sur AWS`,kind:`Article`}]},{title:`Préparer les entretiens`,description:`Attendez-vous à du SQL à écrire en direct, à un peu de Python et à un pipeline à concevoir au tableau. Mettez votre petit pipeline en ligne\xA0: vous aurez une histoire vraie à raconter.`,steps:[{id:`data-engineer-interview-questions`,href:`/interview/data-engineer/`,url:`/fr/learning-paths/data-engineer/data-engineer-interview-questions/`,note:`Commencez ici. Ces questions expliquent aussi les sujets marqués «\xA0Bientôt disponible\xA0» plus haut\xA0: schéma en étoile, données en retard, Parquet, Spark, Airflow et dbt.`,minutes:90,title:`Questions d'entretien Data engineer`,kind:`Interview questions`},{id:`sql-interview-questions`,href:`/interview/sql/`,url:`/fr/learning-paths/data-engineer/sql-interview-questions/`,note:`Écrivez chaque requête vous-même avant d'ouvrir la réponse. Pour ce métier, l'exercice de SQL est souvent le premier.`,minutes:60,title:`Questions d'entretien SQL`,kind:`Interview questions`},{id:`python-interview-questions`,href:`/interview/python/`,url:`/fr/learning-paths/data-engineer/python-interview-questions/`,note:`Faites d'abord les questions pour juniors, puis celles de niveau intermédiaire. Passez un peu plus de temps sur les générateurs\xA0: ils lisent un énorme fichier sans remplir la mémoire.`,minutes:60,title:`Questions d'entretien Python`,kind:`Interview questions`},{id:`kafka-interview-questions`,href:`/interview/kafka/`,url:`/fr/learning-paths/data-engineer/kafka-interview-questions/`,note:`Utile si l'offre parle de streaming ou de données en temps réel. Sinon, gardez-les pour plus tard.`,minutes:45,title:`Questions d'entretien Kafka et messagerie`,kind:`Interview questions`},{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/fr/learning-paths/data-engineer/how-to-approach-a-system-design-interview/`,note:`On vous demandera peut-être de concevoir un pipeline à partir d'une page blanche. Suivez la même méthode\xA0: demandez d'abord le volume et le délai, puis dessinez.`,minutes:30,title:`Comment aborder un entretien de system design`,kind:`Article`}]}]},stepId:`row-number-in-sql`,html:`<p>Vous voulez les deux produits les plus chers de chaque catégorie, la dernière commande de chaque client, ou une seule ligne de chaque groupe de doublons. <code>GROUP BY</code> ne sait pas le faire : il écrase chaque groupe en une seule ligne et perd les autres colonnes. <code>ROW_NUMBER()</code> garde chaque ligne et lui donne un numéro dans son groupe : 1, 2, 3, puis de nouveau 1 pour le groupe suivant. Ensuite, vous gardez les lignes voulues grâce à leur numéro.</p>
<p><code>ROW_NUMBER()</code> est une fonction de fenêtrage (window function) : elle regarde un ensemble de lignes autour de la ligne courante, la « fenêtre », sans les fusionner. Elle marche dans PostgreSQL 8.4 et plus, MySQL 8.0 et plus, MariaDB 10.2 et plus, SQLite 3.25 et plus, SQL Server et Oracle.</p>
<h2 id="la-base-d-exemple">La base d&#39;exemple</h2>
<p>Tous les exemples utilisent la petite boutique en ligne du <a href="/fr/playgrounds/sql/">bac à sable SQL</a> : <code>products</code> (avec une <code>category</code> et un <code>price</code>), <code>customers</code> et <code>orders</code>. Chaque requête a un lien qui l&#39;ouvre là-bas, pour que vous puissiez l&#39;exécuter et la modifier.</p>
<h2 id="la-syntaxe">La syntaxe</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> column_a   </span><span style="color:#6E7781;--shiki-dark:#8B949E">-- facultatif : repart de 1 pour chaque valeur</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> column_b       </span><span style="color:#6E7781;--shiki-dark:#8B949E">-- quelle ligne reçoit 1, puis 2, puis 3</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les parenthèses après <code>ROW_NUMBER</code> restent vides. Tout se passe dans <code>OVER (…)</code>, qui décrit la fenêtre. Commencez par le cas le plus simple, les produits numérotés du plus cher au moins cher :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/fr/playgrounds/sql/#query=SELECT%20name%2C%20price%2C%0A%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28ORDER%20BY%20price%20DESC%29%20AS%20rn%0AFROM%20products%3B">Exécuter dans le bac à sable SQL</a></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>name</th>
<th>price</th>
<th>rn</th>
</tr>
</thead>
<tbody><tr>
<td>Ergonomic chair</td>
<td>249</td>
<td>1</td>
</tr>
<tr>
<td>27-inch monitor</td>
<td>219</td>
<td>2</td>
</tr>
<tr>
<td>Mechanical keyboard</td>
<td>89.9</td>
<td>3</td>
</tr>
<tr>
<td>Desk lamp</td>
<td>45</td>
<td>4</td>
</tr>
<tr>
<td>The Pragmatic Programmer</td>
<td>40</td>
<td>5</td>
</tr>
<tr>
<td>Clean Code</td>
<td>35</td>
<td>6</td>
</tr>
<tr>
<td>Wireless mouse</td>
<td>24.5</td>
<td>7</td>
</tr>
<tr>
<td>SQL in 10 Minutes</td>
<td>20</td>
<td>8</td>
</tr>
</tbody></table>
</div>
<p>PostgreSQL, MySQL et SQLite acceptent <code>OVER ()</code> sans <code>ORDER BY</code>, mais les numéros suivent alors l&#39;ordre dans lequel les lignes arrivent, qui peut changer d&#39;une exécution à l&#39;autre. SQL Server et Oracle refusent <code>ROW_NUMBER</code> sans <code>ORDER BY</code>. Donnez-en toujours un.</p>
<h2 id="repartir-de-1-pour-chaque-groupe">Repartir de 1 pour chaque groupe</h2>
<p><code>PARTITION BY</code> découpe les lignes en groupes, les partitions, et la numérotation repart de 1 dans chacune. Ici, les produits sont numérotés par prix dans leur catégorie :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">         PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">         ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">       ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/fr/playgrounds/sql/#query=SELECT%20category%2C%20name%2C%20price%2C%0A%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28%0A%20%20%20%20%20%20%20%20%20PARTITION%20BY%20category%0A%20%20%20%20%20%20%20%20%20ORDER%20BY%20price%20DESC%0A%20%20%20%20%20%20%20%29%20AS%20rn%0AFROM%20products%3B">Exécuter dans le bac à sable SQL</a></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>category</th>
<th>name</th>
<th>price</th>
<th>rn</th>
</tr>
</thead>
<tbody><tr>
<td>Books</td>
<td>The Pragmatic Programmer</td>
<td>40</td>
<td>1</td>
</tr>
<tr>
<td>Books</td>
<td>Clean Code</td>
<td>35</td>
<td>2</td>
</tr>
<tr>
<td>Books</td>
<td>SQL in 10 Minutes</td>
<td>20</td>
<td>3</td>
</tr>
<tr>
<td>Electronics</td>
<td>27-inch monitor</td>
<td>219</td>
<td>1</td>
</tr>
<tr>
<td>Electronics</td>
<td>Mechanical keyboard</td>
<td>89.9</td>
<td>2</td>
</tr>
<tr>
<td>Electronics</td>
<td>Wireless mouse</td>
<td>24.5</td>
<td>3</td>
</tr>
<tr>
<td>Home office</td>
<td>Ergonomic chair</td>
<td>249</td>
<td>1</td>
</tr>
<tr>
<td>Home office</td>
<td>Desk lamp</td>
<td>45</td>
<td>2</td>
</tr>
</tbody></table>
</div>
<p>Vous pouvez partitionner sur plusieurs colonnes, comme <code>PARTITION BY customer_id, status</code>, et trier sur plusieurs, comme <code>ORDER BY ordered_on DESC, id DESC</code>.</p>
<p>Le <code>ORDER BY</code> à l&#39;intérieur de <code>OVER</code> décide seulement des numéros. Il ne trie pas le résultat : ajoutez pour cela un <code>ORDER BY</code> à la fin de la requête. Les lignes ci-dessus sortent regroupées par hasard, ne comptez pas dessus.</p>
<h2 id="row-number-rank-et-dense-rank">ROW_NUMBER, RANK et DENSE_RANK</h2>
<p>Les trois fonctions numérotent les lignes de la même façon tant que deux lignes ne sont pas à égalité. Ici, les clients sont numérotés selon leur nombre de commandes. Ben et Chloé ont tous les deux 2 commandes ; Diego, Emma et Farid en ont 1. (Les colonnes ne s&#39;appellent pas <code>rank</code> ni <code>row_number</code> : ce sont des mots réservés dans MySQL 8.)</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       COUNT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> COUNT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> row_num,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       RANK</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()       </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> COUNT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rank_num,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       DENSE_RANK</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> COUNT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> dense_num</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> customers</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">LEFT JOIN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ON</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">customer_id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">GROUP BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> row_num;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/fr/playgrounds/sql/#query=SELECT%20customers.name%2C%0A%20%20%20%20%20%20%20COUNT%28orders.id%29%20AS%20orders%2C%0A%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28ORDER%20BY%20COUNT%28orders.id%29%20DESC%2C%20customers.name%29%20AS%20row_num%2C%0A%20%20%20%20%20%20%20RANK%28%29%20%20%20%20%20%20%20OVER%20%28ORDER%20BY%20COUNT%28orders.id%29%20DESC%29%20AS%20rank_num%2C%0A%20%20%20%20%20%20%20DENSE_RANK%28%29%20OVER%20%28ORDER%20BY%20COUNT%28orders.id%29%20DESC%29%20AS%20dense_num%0AFROM%20customers%0ALEFT%20JOIN%20orders%20ON%20orders.customer_id%20%3D%20customers.id%0AGROUP%20BY%20customers.id%2C%20customers.name%0AORDER%20BY%20row_num%3B">Exécuter dans le bac à sable SQL</a></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>name</th>
<th>orders</th>
<th>row_num</th>
<th>rank_num</th>
<th>dense_num</th>
</tr>
</thead>
<tbody><tr>
<td>Alice Martin</td>
<td>3</td>
<td>1</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>Ben Carter</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td>2</td>
</tr>
<tr>
<td>Chloé Dubois</td>
<td>2</td>
<td>3</td>
<td>2</td>
<td>2</td>
</tr>
<tr>
<td>Diego Ramos</td>
<td>1</td>
<td>4</td>
<td>4</td>
<td>3</td>
</tr>
<tr>
<td>Emma Schmidt</td>
<td>1</td>
<td>5</td>
<td>4</td>
<td>3</td>
</tr>
<tr>
<td>Farid Haddad</td>
<td>1</td>
<td>6</td>
<td>4</td>
<td>3</td>
</tr>
<tr>
<td>Grace Lee</td>
<td>0</td>
<td>7</td>
<td>7</td>
<td>4</td>
</tr>
<tr>
<td>Hugo Rossi</td>
<td>0</td>
<td>8</td>
<td>7</td>
<td>4</td>
</tr>
</tbody></table>
</div>
<ul>
<li><code>ROW_NUMBER()</code> ne répète jamais un numéro : chaque ligne a le sien, même à égalité. La ligne qui passe en premier dépend du reste du <code>ORDER BY</code>, ici le nom.</li>
<li><code>RANK()</code> donne le même numéro aux lignes à égalité, puis saute : 2, 2, puis 4. Comme une course où deux coureurs partagent la deuxième place et où personne n&#39;est troisième.</li>
<li><code>DENSE_RANK()</code> donne le même numéro aux lignes à égalité sans sauter : 2, 2, puis 3.</li>
</ul>
<p>Utilisez <code>ROW_NUMBER()</code> quand il vous faut exactement une ligne par position, comme « la dernière commande ». Utilisez <code>RANK()</code> ou <code>DENSE_RANK()</code> quand les égalités doivent partager une place, comme « chaque produit parmi les 3 prix les plus hauts, égalités comprises ».</p>
<h2 id="filtrer-sur-le-numero">Filtrer sur le numéro</h2>
<p>La première idée qui vient ne marche pas :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La base échoue avec une erreur comme <code>column &quot;rn&quot; does not exist</code>. La raison, c&#39;est l&#39;ordre dans lequel SQL exécute une requête : <code>FROM</code>, puis <code>WHERE</code>, <code>GROUP BY</code> et <code>HAVING</code>, puis les fonctions de fenêtrage, puis <code>ORDER BY</code> et <code>LIMIT</code>. Quand <code>WHERE</code> s&#39;exécute, <code>rn</code> n&#39;existe pas encore.</p>
<p>Calculez donc le numéro dans une sous-requête, et filtrez à l&#39;extérieur. Voici les deux produits les plus chers de chaque catégorie :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">         ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">         ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) ranked</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, rn;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/fr/playgrounds/sql/#query=SELECT%20category%2C%20name%2C%20price%0AFROM%20%28%0A%20%20SELECT%20category%2C%20name%2C%20price%2C%0A%20%20%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28%0A%20%20%20%20%20%20%20%20%20%20%20PARTITION%20BY%20category%0A%20%20%20%20%20%20%20%20%20%20%20ORDER%20BY%20price%20DESC%0A%20%20%20%20%20%20%20%20%20%29%20AS%20rn%0A%20%20FROM%20products%0A%29%20ranked%0AWHERE%20rn%20%3C%3D%202%0AORDER%20BY%20category%2C%20rn%3B">Exécuter dans le bac à sable SQL</a></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>category</th>
<th>name</th>
<th>price</th>
</tr>
</thead>
<tbody><tr>
<td>Books</td>
<td>The Pragmatic Programmer</td>
<td>40</td>
</tr>
<tr>
<td>Books</td>
<td>Clean Code</td>
<td>35</td>
</tr>
<tr>
<td>Electronics</td>
<td>27-inch monitor</td>
<td>219</td>
</tr>
<tr>
<td>Electronics</td>
<td>Mechanical keyboard</td>
<td>89.9</td>
</tr>
<tr>
<td>Home office</td>
<td>Ergonomic chair</td>
<td>249</td>
</tr>
<tr>
<td>Home office</td>
<td>Desk lamp</td>
<td>45</td>
</tr>
</tbody></table>
</div>
<p>Une expression de table commune (CTE, une clause <code>WITH</code>, c&#39;est-à-dire une sous-requête nommée) dit la même chose et se lit de haut en bas, ce qui aide quand les requêtes grandissent :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WITH</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ranked </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">         ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">         ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ranked</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, rn;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/fr/playgrounds/sql/#query=WITH%20ranked%20AS%20%28%0A%20%20SELECT%20category%2C%20name%2C%20price%2C%0A%20%20%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28%0A%20%20%20%20%20%20%20%20%20%20%20PARTITION%20BY%20category%0A%20%20%20%20%20%20%20%20%20%20%20ORDER%20BY%20price%20DESC%0A%20%20%20%20%20%20%20%20%20%29%20AS%20rn%0A%20%20FROM%20products%0A%29%0ASELECT%20category%2C%20name%2C%20price%0AFROM%20ranked%0AWHERE%20rn%20%3C%3D%202%0AORDER%20BY%20category%2C%20rn%3B">Exécuter dans le bac à sable SQL</a></p>
<p>Certaines bases, comme Snowflake, BigQuery, Databricks et DuckDB, ont une clause <code>QUALIFY</code> : un <code>WHERE</code> pour les fonctions de fenêtrage, donc sans sous-requête. PostgreSQL, MySQL, SQL Server et SQLite ne l&#39;ont pas.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">QUALIFY </span><span style="color:#0550AE;--shiki-dark:#79C0FF">ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="la-derniere-ligne-de-chaque-groupe">La dernière ligne de chaque groupe</h2>
<p>C&#39;est l&#39;usage le plus courant de <code>ROW_NUMBER()</code> : la dernière commande de chaque client, le prix actuel de chaque produit, la dernière connexion de chaque utilisateur. Numérotez les lignes de chaque groupe à partir de la plus récente, et gardez le numéro 1 :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WITH</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ranked </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">ordered_on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">status</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">         ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">customer_id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           ORDER BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">ordered_on</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> DESC</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">         ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  JOIN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> customers </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ON</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">customer_id</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, ordered_on, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">status</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ranked</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ordered_on </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/fr/playgrounds/sql/#query=WITH%20ranked%20AS%20%28%0A%20%20SELECT%20customers.name%2C%20orders.ordered_on%2C%20orders.status%2C%0A%20%20%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28%0A%20%20%20%20%20%20%20%20%20%20%20PARTITION%20BY%20orders.customer_id%0A%20%20%20%20%20%20%20%20%20%20%20ORDER%20BY%20orders.ordered_on%20DESC%2C%20orders.id%20DESC%0A%20%20%20%20%20%20%20%20%20%29%20AS%20rn%0A%20%20FROM%20orders%0A%20%20JOIN%20customers%20ON%20customers.id%20%3D%20orders.customer_id%0A%29%0ASELECT%20name%2C%20ordered_on%2C%20status%0AFROM%20ranked%0AWHERE%20rn%20%3D%201%0AORDER%20BY%20ordered_on%20DESC%3B">Exécuter dans le bac à sable SQL</a></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>name</th>
<th>ordered_on</th>
<th>status</th>
</tr>
</thead>
<tbody><tr>
<td>Alice Martin</td>
<td>2025-06-12</td>
<td>shipped</td>
</tr>
<tr>
<td>Chloé Dubois</td>
<td>2025-06-01</td>
<td>pending</td>
</tr>
<tr>
<td>Ben Carter</td>
<td>2025-05-20</td>
<td>pending</td>
</tr>
<tr>
<td>Farid Haddad</td>
<td>2025-05-05</td>
<td>shipped</td>
</tr>
<tr>
<td>Emma Schmidt</td>
<td>2025-04-18</td>
<td>cancelled</td>
</tr>
<tr>
<td>Diego Ramos</td>
<td>2025-04-10</td>
<td>delivered</td>
</tr>
</tbody></table>
</div>
<p>Les clients sans commande n&#39;apparaissent pas, car la requête part de <code>orders</code>. Le <code>orders.id DESC</code> après la date départage les égalités : si un client a passé deux commandes le même jour, celle qui a le plus grand id compte comme la plus récente, à chaque exécution. Garder <code>rn &gt; 1</code> à la place donne toutes les commandes plus anciennes ; c&#39;est comme cela que vous <a href="/fr/blog/databases/delete-old-documents-keep-latest-per-type/">supprimez les anciennes lignes en gardant la plus récente de chaque type</a>.</p>
<h2 id="numeroter-les-lignes-de-chaque-groupe">Numéroter les lignes de chaque groupe</h2>
<p>Parfois, c&#39;est le numéro lui-même qui vous intéresse : « c&#39;est la 3e commande d&#39;Alice ». Triez de la plus ancienne et affichez le numéro :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">ordered_on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">         PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">customer_id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">         ORDER BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">ordered_on</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">       ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> order_number</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">JOIN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> customers </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ON</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">customer_id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, order_number;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/fr/playgrounds/sql/#query=SELECT%20customers.name%2C%20orders.ordered_on%2C%0A%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28%0A%20%20%20%20%20%20%20%20%20PARTITION%20BY%20orders.customer_id%0A%20%20%20%20%20%20%20%20%20ORDER%20BY%20orders.ordered_on%0A%20%20%20%20%20%20%20%29%20AS%20order_number%0AFROM%20orders%0AJOIN%20customers%20ON%20customers.id%20%3D%20orders.customer_id%0AORDER%20BY%20customers.name%2C%20order_number%3B">Exécuter dans le bac à sable SQL</a></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>name</th>
<th>ordered_on</th>
<th>order_number</th>
</tr>
</thead>
<tbody><tr>
<td>Alice Martin</td>
<td>2025-03-01</td>
<td>1</td>
</tr>
<tr>
<td>Alice Martin</td>
<td>2025-03-15</td>
<td>2</td>
</tr>
<tr>
<td>Alice Martin</td>
<td>2025-06-12</td>
<td>3</td>
</tr>
<tr>
<td>Ben Carter</td>
<td>2025-03-04</td>
<td>1</td>
</tr>
<tr>
<td>Ben Carter</td>
<td>2025-05-20</td>
<td>2</td>
</tr>
<tr>
<td>Chloé Dubois</td>
<td>2025-04-02</td>
<td>1</td>
</tr>
<tr>
<td>Chloé Dubois</td>
<td>2025-06-01</td>
<td>2</td>
</tr>
<tr>
<td>Diego Ramos</td>
<td>2025-04-10</td>
<td>1</td>
</tr>
<tr>
<td>Emma Schmidt</td>
<td>2025-04-18</td>
<td>1</td>
</tr>
<tr>
<td>Farid Haddad</td>
<td>2025-05-05</td>
<td>1</td>
</tr>
</tbody></table>
</div>
<p>En l&#39;entourant d&#39;un <code>WHERE order_number = 1</code>, vous obtenez la première commande de chaque client : pratique pour compter les nouveaux clients par mois.</p>
<h2 id="supprimer-les-doublons">Supprimer les doublons</h2>
<p>Imaginez qu&#39;une table <code>subscribers</code> (<code>id</code>, <code>email</code>, <code>created_at</code>) ait reçu deux fois le même e-mail, une fois en <code>Ana@mail.com</code> et une fois en <code>ana@mail.com</code>. Numérotez les lignes de chaque e-mail, sans tenir compte de la casse, à partir de la première inscription : chaque ligne après la première est un doublon. Regardez-les d&#39;abord :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id, email, created_at</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id, email, created_at,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">         ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> LOWER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(email)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> created_at, id</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">         ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> subscribers</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) ranked</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Puis supprimez-les, en gardant la première inscription de chaque e-mail :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">DELETE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> subscribers</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">IN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">           ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">             PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> LOWER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(email)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">             ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> created_at, id</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">           ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> subscribers</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  ) ranked</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Cela marche dans PostgreSQL, SQL Server, Oracle et SQLite. MySQL refuse une sous-requête sur la table dont vous supprimez (erreur 1093) ; faites plutôt une jointure sur les lignes numérotées, comme dans <a href="/fr/blog/databases/delete-old-documents-keep-latest-per-type/">Supprimer les anciens documents et garder seulement le plus récent par type</a>. Lancez la suppression dans une transaction, vérifiez le nombre de lignes supprimées, et ajoutez ensuite un index unique sur <code>LOWER(email)</code>, pour que les doublons ne reviennent pas.</p>
<h2 id="la-pagination">La pagination</h2>
<p>Avant que <code>LIMIT</code> et <code>OFFSET</code> soient partout, <code>ROW_NUMBER()</code> était le moyen d&#39;obtenir « la page 2 » dans SQL Server et Oracle. Les produits 4 à 6 par prix :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">         ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) numbered</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">BETWEEN</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 4</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> AND</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 6</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/fr/playgrounds/sql/#query=SELECT%20name%2C%20price%0AFROM%20%28%0A%20%20SELECT%20name%2C%20price%2C%0A%20%20%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28ORDER%20BY%20price%20DESC%2C%20id%29%20AS%20rn%0A%20%20FROM%20products%0A%29%20numbered%0AWHERE%20rn%20BETWEEN%204%20AND%206%3B">Exécuter dans le bac à sable SQL</a></p>
<p>Aujourd&#39;hui, <code>LIMIT … OFFSET</code> (PostgreSQL, MySQL, SQLite) ou <code>OFFSET … FETCH NEXT</code> (SQL Server 2012+, Oracle 12c+) est plus court et fait la même chose :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">LIMIT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 3</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> OFFSET </span><span style="color:#0550AE;--shiki-dark:#79C0FF">3</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/fr/playgrounds/sql/#query=SELECT%20name%2C%20price%0AFROM%20products%0AORDER%20BY%20price%20DESC%2C%20id%0ALIMIT%203%20OFFSET%203%3B">Exécuter dans le bac à sable SQL</a></p>
<p>Les deux ralentissent sur les pages lointaines : pour afficher les lignes 100 001 à 100 020, la base lit quand même les 100 000 premières et les jette. Pour les grosses tables, utilisez la pagination par clé (keyset pagination) : retenez la dernière ligne de la page précédente (ici le Mechanical keyboard, à 89,90 avec l&#39;id 1) et demandez les lignes qui la suivent. Vous obtenez la même page que ci-dessus :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 89</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">90</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> OR</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 89</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">90</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> AND</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">LIMIT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 3</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/fr/playgrounds/sql/#query=SELECT%20name%2C%20price%0AFROM%20products%0AWHERE%20price%20%3C%2089.90%20OR%20%28price%20%3D%2089.90%20AND%20id%20%3E%201%29%0AORDER%20BY%20price%20DESC%2C%20id%0ALIMIT%203%3B">Exécuter dans le bac à sable SQL</a></p>
<p>Avec un index sur les colonnes de tri, cela reste rapide sur n&#39;importe quelle page.</p>
<h2 id="rendre-les-numeros-reproductibles">Rendre les numéros reproductibles</h2>
<p>Si le <code>ORDER BY</code> à l&#39;intérieur de <code>OVER</code> peut avoir des égalités, la base peut numéroter les lignes à égalité dans n&#39;importe quel ordre, et cet ordre peut changer d&#39;une exécution à l&#39;autre, après une mise à jour ou après un nouvel index. Avec « garder la ligne numéro 1 », cela veut dire garder une ligne différente à chaque fois. Terminez toujours le <code>ORDER BY</code> par une colonne unique, en général la clé primaire :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> customer_id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ordered_on </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="les-performances">Les performances</h2>
<p>Pour numéroter les lignes, la base trie chaque partition selon le <code>ORDER BY</code> de la fenêtre. Sur une grosse table, ce tri représente l&#39;essentiel du coût. Un index sur les colonnes de partition suivies des colonnes de tri, comme <code>(customer_id, ordered_on DESC, id DESC)</code>, peut permettre à la base de lire les lignes déjà dans l&#39;ordre au lieu de les trier.</p>
<p>Filtrez tôt, aussi : un <code>WHERE</code> dans la sous-requête (comme <code>WHERE ordered_on &gt;= &#39;2025-01-01&#39;</code>) s&#39;exécute avant la numérotation, donc moins de lignes sont triées. Un filtre sur <code>rn</code> à l&#39;extérieur n&#39;y change rien.</p>
<h2 id="ce-qui-peut-mal-tourner">Ce qui peut mal tourner</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Erreur</th>
<th>Ce qui se passe</th>
<th>Solution</th>
</tr>
</thead>
<tbody><tr>
<td><code>WHERE rn = 1</code> dans la même requête</td>
<td>Erreur : la colonne n&#39;existe pas encore</td>
<td>Filtrer dans une requête externe ou un <code>WITH</code></td>
</tr>
<tr>
<td>Pas de colonne unique à la fin du ORDER BY</td>
<td>Les égalités sont numérotées au hasard, les lignes changent</td>
<td>Terminer par la clé primaire : <code>…, id DESC</code></td>
</tr>
<tr>
<td>Oublier <code>PARTITION BY</code></td>
<td>Une seule numérotation pour toute la table</td>
<td>Partitionner par le groupe : <code>PARTITION BY user_id</code></td>
</tr>
<tr>
<td><code>ORDER BY</code> seulement dans <code>OVER</code></td>
<td>Le résultat n&#39;est pas trié</td>
<td>Ajouter un <code>ORDER BY</code> à la fin de la requête</td>
</tr>
<tr>
<td><code>ROW_NUMBER</code> quand les égalités doivent partager</td>
<td>L&#39;une de deux lignes égales sort d&#39;un top N</td>
<td>Utiliser <code>RANK()</code> ou <code>DENSE_RANK()</code></td>
</tr>
<tr>
<td>L&#39;utiliser sur MySQL 5.7</td>
<td>Erreur de syntaxe : pas de fonctions de fenêtrage avant 8.0</td>
<td>Mettre à jour, ou utiliser une auto-jointure</td>
</tr>
</tbody></table>
</div>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li><code>ROW_NUMBER() OVER (PARTITION BY groupe ORDER BY tri)</code> numérote les lignes de chaque groupe 1, 2, 3, sans les fusionner.</li>
<li>Le <code>ORDER BY</code> dans <code>OVER</code> décide qui reçoit 1 ; terminez-le par une colonne unique pour que les numéros soient toujours les mêmes.</li>
<li>Vous ne pouvez pas filtrer sur le numéro dans le <code>WHERE</code> de la même requête : calculez-le dans une sous-requête ou un <code>WITH</code>, puis filtrez, ou utilisez <code>QUALIFY</code> là où il existe.</li>
<li><code>rn = 1</code> donne la dernière (ou la première) ligne de chaque groupe, <code>rn &lt;= N</code> le top N, et <code>rn &gt; 1</code> les doublons ou les anciennes lignes à supprimer.</li>
<li>En cas d&#39;égalité, <code>ROW_NUMBER</code> donne quand même des numéros différents ; <code>RANK</code> répète et saute, <code>DENSE_RANK</code> répète sans sauter.</li>
<li>Indexez les colonnes de partition et de tri, et filtrez avant de numéroter, pour que cela reste rapide sur les grosses tables.</li>
</ol>
`,headings:[{id:`la-base-d-exemple`,text:`La base d'exemple`},{id:`la-syntaxe`,text:`La syntaxe`},{id:`repartir-de-1-pour-chaque-groupe`,text:`Repartir de 1 pour chaque groupe`},{id:`row-number-rank-et-dense-rank`,text:`ROW_NUMBER, RANK et DENSE_RANK`},{id:`filtrer-sur-le-numero`,text:`Filtrer sur le numéro`},{id:`la-derniere-ligne-de-chaque-groupe`,text:`La dernière ligne de chaque groupe`},{id:`numeroter-les-lignes-de-chaque-groupe`,text:`Numéroter les lignes de chaque groupe`},{id:`supprimer-les-doublons`,text:`Supprimer les doublons`},{id:`la-pagination`,text:`La pagination`},{id:`rendre-les-numeros-reproductibles`,text:`Rendre les numéros reproductibles`},{id:`les-performances`,text:`Les performances`},{id:`ce-qui-peut-mal-tourner`,text:`Ce qui peut mal tourner`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],article:{urlPath:`/fr/blog/databases/row-number-in-sql/`,date:`2026-12-18`}})})}));