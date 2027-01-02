import{j as e,t}from"./LoaderHider-BeSmDfr_.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CV0oEm_w.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`SQL ou NoSQL\xA0: comment choisir sa base de données`,description:`Bases relationnelles, orientées documents, clé-valeur, orientées colonnes et graphes, ce que chacune fait bien, et une façon simple de choisir. Petit spoiler : PostgreSQL est le bon choix par défaut plus souvent qu'on ne le croit.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/sql-vs-nosql/`,html:`<p>« On prend du SQL ou du NoSQL ? » La question revient dans chaque conception. La réponse honnête part de la forme de vos données et de la façon dont vous les lisez, pas de ce qui est à la mode. Voici les grandes familles de bases de données, ce que chacune fait bien, et comment choisir.</p>
<h2 id="les-bases-relationnelles-sql">Les bases relationnelles (SQL)</h2>
<p>PostgreSQL, MySQL, SQL Server, Oracle. Les données vivent dans des <strong>tables au schéma fixe</strong>, reliées par des clés, et vous posez vos questions en SQL.</p>
<p>Elles sont fortes pour :</p>
<ul>
<li><strong>Les relations :</strong> clients, commandes et produits, joints dans une seule requête.</li>
<li><strong>Les transactions :</strong> transférer de l&#39;argent entre deux comptes, tout ou rien (ACID).</li>
<li><strong>Les contraintes :</strong> e-mails uniques, clés étrangères, <code>NOT NULL</code>. La base refuse les mauvaises données.</li>
<li><strong>Les questions que vous n&#39;aviez pas prévues :</strong> n&#39;importe quel filtre, regroupement ou jointure, plus tard, avec un index.</li>
</ul>
<p>Leur limite : un seul serveur de base de données reçoit toutes les écritures. Elles montent bien en charge verticalement, et les lectures se répartissent sur des réplicas, mais répartir les écritures sur plusieurs machines (le sharding) demande beaucoup de travail.</p>
<h2 id="nosql-quatre-familles-differentes">NoSQL : quatre familles différentes</h2>
<p>« NoSQL » n&#39;est pas une seule chose. Ce sont quatre familles, conçues pour des façons différentes d&#39;accéder aux données.</p>
<h3 id="les-bases-orientees-documents">Les bases orientées documents</h3>
<p>MongoDB, Couchbase, Firestore. Chaque enregistrement est un <strong>document de type JSON</strong> qui peut contenir des données imbriquées, et les documents d&#39;une même collection peuvent avoir des champs différents.</p>
<p>Idéal pour les données que vous lisez d&#39;un bloc, comme un produit avec ses variantes et ses attributs, ou un profil utilisateur. Moins adapté quand vous devez souvent faire des jointures entre collections.</p>
<h3 id="les-bases-cle-valeur">Les bases clé-valeur</h3>
<p>Redis, DynamoDB (qui fait aussi plus que ça), Memcached. Un dictionnaire géant : vous donnez une <strong>clé</strong>, vous obtenez une <strong>valeur</strong>, en une milliseconde ou moins.</p>
<p>Idéal pour les caches, les sessions, les compteurs, les limites de débit et les paniers. Vous ne pouvez chercher que par clé, alors choisissez bien vos clés.</p>
<h3 id="les-bases-orientees-colonnes-wide-column">Les bases orientées colonnes (wide-column)</h3>
<p>Cassandra, ScyllaDB, HBase, Bigtable. Les lignes sont regroupées par <strong>clé de partition</strong> et triées à l&#39;intérieur de celle-ci, réparties sur de nombreuses machines.</p>
<p>Idéal pour d&#39;énormes volumes d&#39;écriture : données de capteurs, logs, messages, fils d&#39;activité. Vous concevez les tables autour des requêtes exactes que vous allez lancer, et les autres requêtes sont lentes, voire impossibles.</p>
<h3 id="les-bases-de-donnees-graphes">Les bases de données graphes</h3>
<p>Neo4j, Amazon Neptune. Les données sont des <strong>nœuds et les arêtes qui les relient</strong>.</p>
<p>Idéal quand les relations sont l&#39;essentiel : « les amis de mes amis qui aiment ceci », les réseaux de fraude, les recommandations. Disproportionné pour tout le reste.</p>
<h2 id="cote-a-cote">Côte à côte</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Besoin</th>
<th>Bon choix</th>
</tr>
</thead>
<tbody><tr>
<td>Données liées, transactions, requêtes flexibles</td>
<td>Relationnelle (PostgreSQL, MySQL)</td>
</tr>
<tr>
<td>Enregistrements autonomes aux champs variables</td>
<td>Documents (MongoDB)</td>
</tr>
<tr>
<td>Recherches très rapides par clé, cache, sessions</td>
<td>Clé-valeur (Redis, DynamoDB)</td>
</tr>
<tr>
<td>Écritures massives, requêtes connues à l&#39;avance</td>
<td>Orientée colonnes (Cassandra)</td>
</tr>
<tr>
<td>Requêtes profondes sur les relations</td>
<td>Graphe (Neo4j)</td>
</tr>
</tbody></table>
</div>
<h2 id="comment-choisir">Comment choisir</h2>
<p>Posez-vous ces questions, dans l&#39;ordre :</p>
<ol>
<li><strong>Avez-vous besoin de transactions sur plusieurs enregistrements ?</strong> Paiements, stock, réservations : partez sur du relationnel.</li>
<li><strong>Connaissez-vous toutes vos requêtes à l&#39;avance ?</strong> Si ce n&#39;est pas le cas, le relationnel vous laisse la place de changer d&#39;avis.</li>
<li><strong>Les écritures vont-elles dépasser ce qu&#39;un gros serveur encaisse ?</strong> Des centaines de milliers d&#39;écritures par seconde, en continu : envisagez une base orientée colonnes ou un stockage shardé.</li>
<li><strong>S&#39;agit-il surtout de recherches par une seule clé ?</strong> Une base clé-valeur, souvent comme cache devant la base principale.</li>
</ol>
<p>Pour la plupart des applications, la réponse est <strong>une base relationnelle, plus Redis comme cache</strong>. Le PostgreSQL moderne stocke et indexe aussi du JSON (<code>jsonb</code>), donc « mes données ont quelques champs flexibles » n&#39;est pas une raison de le quitter.</p>
<p>Beaucoup de vrais systèmes en utilisent plusieurs : PostgreSQL pour les commandes, Redis pour les sessions, Elasticsearch pour la recherche, et une base orientée colonnes pour le fil d&#39;activité. On appelle ça la <strong>persistance polyglotte</strong> : chaque type de données dans le stockage qui lui convient.</p>
<h2 id="les-idees-recues-a-oublier">Les idées reçues à oublier</h2>
<ul>
<li><strong>« NoSQL, c&#39;est plus rapide. »</strong> C&#39;est plus rapide pour la façon d&#39;accéder aux données pour laquelle la base a été conçue, et plus lent, voire impossible, pour les autres.</li>
<li><strong>« NoSQL n&#39;a pas de schéma. »</strong> Le schéma passe dans votre code, et vous devez toujours gérer les anciennes et les nouvelles formes des données.</li>
<li><strong>« SQL ne monte pas en charge. »</strong> De grandes entreprises font tourner d&#39;immenses parcs PostgreSQL et MySQL. Ça monte en charge, avec plus d&#39;efforts pour les écritures.</li>
</ul>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Les bases relationnelles vous donnent les relations, les transactions, les contraintes et des requêtes flexibles.</li>
<li>NoSQL, ce sont quatre familles : documents, clé-valeur, orientée colonnes et graphe, chacune pour une façon d&#39;accéder aux données.</li>
<li>Choisissez à partir de vos données et de vos requêtes : des transactions et des requêtes inconnues, c&#39;est SQL ; des écritures massives sur des requêtes connues, c&#39;est peut-être une base orientée colonnes.</li>
<li>Le choix par défaut habituel : PostgreSQL plus Redis.</li>
<li>Utiliser plusieurs bases de données pour différents types de données, c&#39;est normal.</li>
</ol>
`,headings:[{id:`les-bases-relationnelles-sql`,text:`Les bases relationnelles (SQL)`},{id:`nosql-quatre-familles-differentes`,text:`NoSQL : quatre familles différentes`},{id:`cote-a-cote`,text:`Côte à côte`},{id:`comment-choisir`,text:`Comment choisir`},{id:`les-idees-recues-a-oublier`,text:`Les idées reçues à oublier`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Supprimer les anciens documents et garder seulement le plus récent par type`,description:`Un utilisateur a beaucoup de documents de types différents, et vous ne voulez garder que le plus récent de chaque type. Apprenez à trouver et supprimer les plus anciens sans risque dans PostgreSQL, MySQL et MongoDB, à garder les N derniers, et à empêcher les doublons de revenir.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/delete-old-documents-keep-latest-per-type/`},{title:`Base de données\xA0: monter en charge verticalement ou horizontalement\xA0?`,description:`Votre base de données est le goulot d'étranglement. Faut-il acheter une plus grosse machine ou la répartir sur plusieurs ? Comparez la montée en charge verticale et horizontale d'une base sur les limites, le coût, la complexité et le risque, et suivez un ordre étape par étape qui évite le sharding tant que vous n'en avez pas vraiment besoin.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/scale-database-vertically-or-horizontally/`},{title:`La réplication et le sharding expliqués`,description:`Des copies pour la sécurité et les lectures, des partitions pour la taille. Comment marche la réplication d'une base de données, ce que casse le retard de réplication, comment choisir une clé de sharding, et les problèmes qu'apporte le sharding.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/replication-and-sharding-explained/`},{title:`LEAD et LAG en SQL, expliqués avec des exemples`,description:`LEAD() OVER lit une valeur dans la ligne suivante, et LAG() dans la ligne précédente, sans auto-jointure. La syntaxe, PARTITION BY et ORDER BY, les arguments offset et default, et comment s'en servir pour le temps entre deux commandes, l'évolution d'un mois sur l'autre et la dernière ligne d'un groupe.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/lead-and-lag-in-sql/`}],relatedPages:[]},learningPaths:[{slug:`sql`,name:`SQL`,href:`/blog/databases/sql-vs-nosql/`,stepNumber:16,stepCount:21,stageNumber:6,stageTitle:`Les bases de données dans de vraies applications`,previous:{href:`/fr/learning-paths/sql/sql-injection-and-prepared-statements/`,title:`Injection SQL et requêtes préparées`},next:{href:`/fr/learning-paths/sql/jdbc-and-jpa-basics/`,title:`Les bases de JDBC et JPA\xA0: comment Java parle à une base de données`}},{slug:`data-engineer`,name:`le data engineering`,href:`/blog/databases/sql-vs-nosql/`,stepNumber:11,stepCount:36,stageNumber:3,stageTitle:`Modéliser les données`,previous:{href:`/fr/learning-paths/data-engineer/git-playground/`,title:`Bac à sable Git`},next:{href:`/fr/learning-paths/data-engineer/database-indexes-explained/`,title:`Les index de base de données expliqués`}},{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/databases/sql-vs-nosql/`,stepNumber:5,stepCount:22,stageNumber:2,stageTitle:`Les données`,previous:{href:`/fr/learning-paths/system-design/rest-api-design-best-practices/`,title:`10 règles pour concevoir une API REST qui vieillit bien`},next:{href:`/fr/learning-paths/system-design/database-indexes-explained/`,title:`Les index de base de données expliqués`}},{slug:`full-stack`,name:`le développement full stack`,href:`/blog/databases/sql-vs-nosql/`,stepNumber:28,stepCount:45,stageNumber:5,stageTitle:`La base de données avec SQL`,previous:{href:`/fr/learning-paths/full-stack/database-indexes-explained/`,title:`Les index de base de données expliqués`},next:{href:`/fr/learning-paths/full-stack/postgresql-quiz/`,title:`Quiz PostgreSQL`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/databases/sql-vs-nosql/`,stepNumber:13,stepCount:69,stageNumber:3,stageTitle:`Le stockage des données`,previous:{href:`/fr/learning-paths/aws-developer-associate/aws-lambda-and-api-gateway-quiz/`,title:`Quiz AWS Lambda et API Gateway (DVA-C03)`},next:{href:`/fr/learning-paths/aws-developer-associate/amazon-dynamodb-for-developers/`,title:`Amazon DynamoDB pour les développeurs\xA0: clés, index, requêtes et capacité`}}]})})}));