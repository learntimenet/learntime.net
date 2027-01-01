import{j as e,t}from"./LoaderHider-Dzvs5Ya-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C4jjzc5N.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Base de données\xA0: monter en charge verticalement ou horizontalement\xA0?`,description:`Votre base de données est le goulot d'étranglement. Faut-il acheter une plus grosse machine ou la répartir sur plusieurs ? Comparez la montée en charge verticale et horizontale d'une base sur les limites, le coût, la complexité et le risque, et suivez un ordre étape par étape qui évite le sharding tant que vous n'en avez pas vraiment besoin.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/scale-database-vertically-or-horizontally/`,html:`<p>Vos serveurs d&#39;application montent en charge facilement : vous en ajoutez un derrière le load balancer. La base de données, c&#39;est différent. Elle garde l&#39;état, chaque serveur lui parle, et c&#39;est en général la première chose qui ralentit. Quand cela arrive, vous avez un vrai choix à faire : un <strong>plus gros serveur de base de données</strong> (vertical) ou <strong>plus de serveurs de base de données</strong> (horizontal).</p>
<p>La réponse courte : <strong>montez en charge verticalement aussi longtemps que c&#39;est raisonnable, ajoutez des réplicas pour les lectures, et ne faites du sharding que quand les écritures ou la taille des données dépassent vraiment une seule machine.</strong> Voici pourquoi, et comment savoir quand vous avez atteint chaque étape.</p>
<h2 id="les-deux-options">Les deux options</h2>
<p><strong>La montée en charge verticale (scale up) :</strong> vous déplacez la base sur une machine avec plus de CPU, de mémoire et des disques plus rapides. Même base, même code, mêmes requêtes.</p>
<p><strong>La montée en charge horizontale (scale out) :</strong> vous répartissez la base sur plusieurs machines, soit comme des <strong>copies</strong> (réplicas) qui se partagent les lectures, soit comme des <strong>morceaux</strong> (shards) qui gardent chacun une partie des données. Le <a href="/fr/blog/databases/replication-and-sharding-explained/">guide sur la réplication et le sharding</a> explique comment chacun fonctionne.</p>
<p>Pour des serveurs d&#39;application sans état, l&#39;horizontal gagne presque à chaque fois, comme le montre le <a href="/fr/blog/architecture/vertical-vs-horizontal-scaling/">guide sur la montée en charge</a>. Les bases de données sont l&#39;exception, car découper des données est bien plus difficile que découper du trafic.</p>
<h2 id="cote-a-cote">Côte à côte</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Vertical</th>
<th>Horizontal</th>
</tr>
</thead>
<tbody><tr>
<td>Changements de code</td>
<td>Aucun</td>
<td>Réplicas : quelques-uns ; sharding : beaucoup</td>
</tr>
<tr>
<td>Jointures et transactions</td>
<td>Marchent comme avant</td>
<td>Difficiles ou impossibles entre shards</td>
</tr>
<tr>
<td>Plafond</td>
<td>La plus grosse machine que vous pouvez avoir</td>
<td>Presque aucun</td>
</tr>
<tr>
<td>Coût quand vous grandissez</td>
<td>Monte plus vite que la puissance gagnée</td>
<td>À peu près linéaire, plus le coût de la complexité</td>
</tr>
<tr>
<td>Une machine tombe en panne</td>
<td>Bascule vers un serveur de secours</td>
<td>Seule une partie des données ou de la charge est touchée</td>
</tr>
<tr>
<td>Capacité en écriture</td>
<td>Grandit avec la machine</td>
<td>Grandit avec le nombre de shards</td>
</tr>
<tr>
<td>Exploitation</td>
<td>Une base à sauvegarder et mettre à jour</td>
<td>Plusieurs : rééquilibrage, requêtes entre shards, ID</td>
</tr>
<tr>
<td>Temps pour le faire</td>
<td>De quelques minutes à quelques heures</td>
<td>Réplicas : des jours ; sharding : des semaines à des mois</td>
</tr>
</tbody></table>
</div>
<h2 id="pourquoi-le-vertical-va-plus-loin-que-vous-ne-le-pensez">Pourquoi le vertical va plus loin que vous ne le pensez</h2>
<p>Les machines modernes sont énormes. Les instances de bases de données managées courantes montent jusqu&#39;à environ 100 à 200 CPU virtuels et d&#39;un à quelques téraoctets de mémoire, avec un stockage NVMe rapide. Une base PostgreSQL ou MySQL bien indexée sur une telle machine traite des dizaines de milliers de transactions par seconde, et garde entièrement en mémoire un jeu de données actif de centaines de gigaoctets.</p>
<p>La plupart des applications n&#39;en approchent jamais. Et monter en charge verticalement garde tout ce qui rend une base relationnelle agréable : les jointures, les transactions, les clés étrangères, et n&#39;importe quelle requête que vous n&#39;aviez pas prévue.</p>
<p>Ce que la montée en charge verticale ne règle pas :</p>
<ul>
<li><strong>Le plafond :</strong> à un moment, il n&#39;y a plus de machine plus grosse.</li>
<li><strong>Le coût :</strong> les plus grosses instances coûtent bien plus cher par unité de puissance que les moyennes.</li>
<li><strong>Le temps de bascule :</strong> un gros primaire a toujours besoin d&#39;un réplica de secours, et basculer prend de quelques secondes à quelques minutes.</li>
<li><strong>La maintenance :</strong> une plus grosse base prend plus de temps à sauvegarder, restaurer et mettre à jour.</li>
</ul>
<h2 id="pourquoi-l-horizontal-est-plus-difficile-qu-il-n-y-parait">Pourquoi l&#39;horizontal est plus difficile qu&#39;il n&#39;y paraît</h2>
<p>Les réplicas en lecture sont une étape modérée. Le sharding est une grande étape : il transforme une base de données en système distribué. Tout à coup, vous devez répondre à ces questions :</p>
<ul>
<li><strong>Quel shard garde cette ligne ?</strong> Chaque requête a besoin de la clé de sharding, sinon elle doit interroger chaque shard.</li>
<li><strong>Comment faire une jointure ou un rapport sur plusieurs shards ?</strong> Dans l&#39;application, ou dans un entrepôt d&#39;analytique séparé.</li>
<li><strong>Et une transaction qui touche deux shards ?</strong> L&#39;éviter par la conception, ou utiliser des patterns comme l&#39;outbox et les sagas.</li>
<li><strong>Comment ajouter un shard ?</strong> Déplacer les données pendant que l&#39;application continue de tourner.</li>
<li><strong>Comment générer des ID uniques ?</strong> Pas avec un seul compteur auto-incrémenté.</li>
</ul>
<p>Chaque réponse, c&#39;est du code à écrire, tester et faire tourner pour toujours. C&#39;est le vrai coût de la montée en charge horizontale.</p>
<h2 id="l-ordre-qui-marche">L&#39;ordre qui marche</h2>
<p>Avant toute grande étape, assurez-vous que la base ne fait pas simplement trop de travail.</p>
<h3 id="1-lui-faire-faire-moins">1. Lui faire faire moins</h3>
<ul>
<li><strong>Trouvez les requêtes lentes</strong> (<code>pg_stat_statements</code> dans PostgreSQL, le slow query log dans MySQL) et corrigez les premières. En général, une poignée d&#39;entre elles cause l&#39;essentiel de la charge.</li>
<li><strong>Ajoutez les bons index.</strong> Un index manquant peut rendre une requête des milliers de fois plus lente ; voir <a href="/fr/blog/databases/database-indexes-explained/">Les index de base de données expliqués</a>.</li>
<li><strong>Corrigez les requêtes N+1</strong> dans l&#39;ORM : une page qui fait 200 requêtes, c&#39;est courant et facile à corriger.</li>
<li><strong>Mutualisez les connexions</strong> (connection pooling) avec PgBouncer ou le pool de l&#39;application, pour que des milliers de threads applicatifs n&#39;ouvrent pas des milliers de connexions.</li>
</ul>
<p>Cette étape coûte peu et fait souvent gagner des années.</p>
<h3 id="2-mettre-en-cache-les-lectures-frequentes">2. Mettre en cache les lectures fréquentes</h3>
<p>Placez Redis ou un cache en mémoire devant les données lues souvent et rarement modifiées : pages produit, paramètres, sessions. Un cache qui répond à 90 % des lectures retire 90 % de cette charge à la base.</p>
<h3 id="3-monter-en-charge-verticalement">3. Monter en charge verticalement</h3>
<p>Passez à une plus grosse instance. Sur une base managée, c&#39;est souvent quelques clics et une courte bascule. Surveillez le CPU, la mémoire (le jeu de données actif tient-il en RAM ?) et les E/S disque pour savoir quelle ressource vous manque.</p>
<h3 id="4-ajouter-des-replicas-en-lecture">4. Ajouter des réplicas en lecture</h3>
<p>Quand les lectures dominent, ce qui est le cas de la plupart des applications, envoyez-les aux réplicas et gardez les écritures sur le primaire. Prévoyez le <strong>retard de réplication</strong> : un utilisateur qui vient d&#39;enregistrer quelque chose doit le relire depuis le primaire.</p>
<h3 id="5-decouper-par-fonction">5. Découper par fonction</h3>
<p>Avant de découper une table en shards, déplacez les <strong>données sans lien</strong> vers des bases séparées : événements d&#39;analytique, logs, recherche, sessions. Chacune reçoit le stockage qui lui convient, et la base principale rétrécit.</p>
<h3 id="6-faire-du-sharding-ou-utiliser-une-base-distribuee">6. Faire du sharding, ou utiliser une base distribuée</h3>
<p>Quand les <strong>écritures</strong> ou la <strong>taille des données</strong> dépassent vraiment la plus grosse machine raisonnable, répartissez les écritures :</p>
<ul>
<li><strong>Faites le sharding vous-même</strong> avec une clé qui garde ensemble les données liées, souvent l&#39;ID du client ou du tenant.</li>
<li><strong>Utilisez une couche de sharding</strong> sur une base que vous connaissez : Citus pour PostgreSQL, Vitess pour MySQL.</li>
<li><strong>Utilisez une base SQL distribuée</strong> : CockroachDB, YugabyteDB, Google Spanner. Elles font le sharding et la réplication automatiquement et gardent SQL et les transactions, au prix d&#39;une latence plus haute par écriture et de nouvelles connaissances d&#39;exploitation.</li>
<li><strong>Utilisez un stockage NoSQL</strong> conçu pour la montée en charge horizontale, comme Cassandra ou DynamoDB, quand les façons d&#39;accéder aux données sont simples et connues à l&#39;avance. Voir <a href="/fr/blog/databases/sql-vs-nosql/">SQL ou NoSQL</a>.</li>
</ul>
<h2 id="les-signes-qu-il-faut-vraiment-passer-a-l-horizontal">Les signes qu&#39;il faut vraiment passer à l&#39;horizontal</h2>
<ul>
<li>Le CPU ou le disque du primaire reste proche de sa limite sur la <strong>plus grosse instance</strong> que vous êtes prêt à payer, après optimisation.</li>
<li>C&#39;est le volume d&#39;<strong>écritures</strong>, et non les lectures, qui bloque : les réplicas n&#39;aident pas les écritures.</li>
<li>Les données sont si volumineuses que les sauvegardes, les restaurations ou les changements de schéma prennent trop de temps pour être sûrs.</li>
<li>Vous avez besoin de données proches des utilisateurs dans plusieurs régions, ou la loi impose de garder certaines données dans un pays donné.</li>
<li>Un client ou un tenant est assez gros pour nuire aux performances de tous les autres.</li>
</ul>
<p>Si rien de cela ne s&#39;applique, passer à l&#39;horizontal est sans doute prématuré.</p>
<h2 id="un-exemple-rapide">Un exemple rapide</h2>
<p>Une application SaaS sur PostgreSQL ralentit à 2 000 requêtes par seconde.</p>
<ol>
<li><code>pg_stat_statements</code> montre qu&#39;une requête de tableau de bord représente 40 % de la charge ; un index la fait passer de 300 ms à 3 ms.</li>
<li>Les paramètres et les limites des formules passent dans Redis.</li>
<li>L&#39;instance passe de 8 à 32 vCPU.</li>
<li>Deux réplicas en lecture prennent les pages de rapports et de recherche.</li>
</ol>
<p>La base tourne maintenant à 30 % de CPU, avec de quoi grandir plusieurs fois, et le code a à peine changé. Le sharding par tenant ne vaut la peine d&#39;être prévu que quand les plus gros tenants commencent à dominer les écritures.</p>
<h2 id="que-dire-en-entretien">Que dire en entretien</h2>
<p>Montrez que vous connaissez l&#39;ordre et le compromis :</p>
<blockquote>
<p>« Je commencerais avec un seul primaire, monté en charge verticalement, avec un serveur de secours pour la bascule. Les lectures vont aux réplicas et les données fréquentes dans un cache. Si les écritures dépassent la plus grosse instance, je ferais du sharding par ID de tenant, pour que les données et les transactions de chaque tenant restent sur un seul shard. »</p>
</blockquote>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Pour les bases de données, montez d&#39;abord en charge verticalement : aucun changement de code, et les jointures et les transactions continuent de marcher.</li>
<li>Avant même de monter en charge, optimisez les requêtes, ajoutez des index, corrigez les requêtes N+1 et mutualisez les connexions.</li>
<li>Mettez en cache les lectures fréquentes, puis ajoutez des réplicas en lecture ; ils font monter en charge les lectures, pas les écritures.</li>
<li>Séparez les données sans lien dans des stockages distincts avant de découper une seule base en shards.</li>
<li>Faites du sharding, ou passez à une base distribuée, seulement quand les écritures ou la taille des données dépassent vraiment une machine.</li>
</ol>
`,headings:[{id:`les-deux-options`,text:`Les deux options`},{id:`cote-a-cote`,text:`Côte à côte`},{id:`pourquoi-le-vertical-va-plus-loin-que-vous-ne-le-pensez`,text:`Pourquoi le vertical va plus loin que vous ne le pensez`},{id:`pourquoi-l-horizontal-est-plus-difficile-qu-il-n-y-parait`,text:`Pourquoi l'horizontal est plus difficile qu'il n'y paraît`},{id:`l-ordre-qui-marche`,text:`L'ordre qui marche`},{id:`les-signes-qu-il-faut-vraiment-passer-a-l-horizontal`,text:`Les signes qu'il faut vraiment passer à l'horizontal`},{id:`un-exemple-rapide`,text:`Un exemple rapide`},{id:`que-dire-en-entretien`,text:`Que dire en entretien`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`La réplication et le sharding expliqués`,description:`Des copies pour la sécurité et les lectures, des partitions pour la taille. Comment marche la réplication d'une base de données, ce que casse le retard de réplication, comment choisir une clé de sharding, et les problèmes qu'apporte le sharding.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/replication-and-sharding-explained/`},{title:`LEAD et LAG en SQL, expliqués avec des exemples`,description:`LEAD() OVER lit une valeur dans la ligne suivante, et LAG() dans la ligne précédente, sans auto-jointure. La syntaxe, PARTITION BY et ORDER BY, les arguments offset et default, et comment s'en servir pour le temps entre deux commandes, l'évolution d'un mois sur l'autre et la dernière ligne d'un groupe.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/lead-and-lag-in-sql/`},{title:`Les index de base de données expliqués`,description:`Pourquoi une requête sur un million de lignes prend des secondes sans index et quelques millisecondes avec. Comment fonctionnent les index B-tree, les index composites et l'ordre des colonnes, les index couvrants, et ce que coûtent les index à l'écriture.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/database-indexes-explained/`},{title:`Les jointures SQL expliquées avec un seul petit exemple`,description:`INNER, LEFT, RIGHT, FULL et CROSS JOIN, plus l'auto-jointure et l'anti-jointure, toutes sur les deux mêmes petites tables, pour voir exactement quelles lignes chacune renvoie.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/sql-joins-explained/`}],relatedPages:[]},learningPaths:[{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/databases/scale-database-vertically-or-horizontally/`,stepNumber:8,stepCount:22,stageNumber:2,stageTitle:`Les données`,previous:{href:`/fr/learning-paths/system-design/replication-and-sharding-explained/`,title:`La réplication et le sharding expliqués`},next:{href:`/fr/learning-paths/system-design/databases-jpa-interview-questions/`,title:`Questions d'entretien Bases de données et JPA`}}]})})}));