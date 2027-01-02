import{j as e,t}from"./LoaderHider-DtKCpcmp.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./LearningPathPage-CDPvcA47.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`system-design`,name:`la conception de systèmes`,description:`Un parcours pas à pas pour apprendre la conception de systèmes (system design)\xA0: le trajet des requêtes, la montée en charge, les bases de données, le cache et les files de messages, la cohérence, puis des problèmes de conception classiques et la préparation aux entretiens.`,keywords:`apprendre le system design, conception de systèmes, roadmap system design, parcours system design, préparation entretien system design, comment apprendre le system design, systèmes distribués pour débutants, architecture backend`,level:`Intermediate`,prerequisites:`savoir créer une petite application web avec une base de données.`,accentClassName:`bg-emerald-500`,stages:[{title:`Les fondations`,description:`Toute conception part de la requête d'un utilisateur et de quelques chiffres. Connaissez chaque étape, et ce qui est rapide ou lent.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/fr/learning-paths/system-design/what-happens-when-you-type-a-url/`,note:`DNS, TCP, TLS et HTTP\xA0: tout le trajet d'une requête, la base de toute conception.`,minutes:20,title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`,kind:`Article`},{id:`latency-numbers-every-engineer-should-know`,href:`/blog/architecture/latency-numbers-every-engineer-should-know/`,url:`/fr/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,note:`Les vitesses de la mémoire, du disque et du réseau, et comment estimer une charge en quelques calculs rapides.`,minutes:30,title:`Latence, débit et les chiffres que tout développeur devrait connaître`,kind:`Article`},{id:`vertical-vs-horizontal-scaling`,href:`/blog/architecture/vertical-vs-horizontal-scaling/`,url:`/fr/learning-paths/system-design/vertical-vs-horizontal-scaling/`,note:`Des machines plus grosses ou plus de machines, et pourquoi les serveurs ne devraient garder aucun état.`,minutes:30,title:`La montée en charge expliquée\xA0: verticale ou horizontale, et serveurs sans état`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/fr/learning-paths/system-design/rest-api-design-best-practices/`,note:`L'API est le contrat de votre système\xA0: les URL, les codes de statut, les erreurs et la pagination.`,minutes:20,title:`10 règles pour concevoir une API REST qui vieillit bien`,kind:`Article`}]},{title:`Les données`,description:`La plupart des systèmes sont lents ou faux à cause de leurs données. Apprenez à les stocker, à les retrouver vite et à les répartir sur plusieurs machines.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/fr/learning-paths/system-design/sql-vs-nosql/`,note:`Les bases relationnelles, orientées documents, clé-valeur et orientées colonnes, et les points forts de chacune.`,minutes:30,title:`SQL ou NoSQL\xA0: comment choisir sa base de données`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/fr/learning-paths/system-design/database-indexes-explained/`,note:`Comment un index remplace un parcours complet par une recherche rapide, et ce qu'il coûte à l'écriture.`,minutes:30,title:`Les index de base de données expliqués`,kind:`Article`},{id:`replication-and-sharding-explained`,href:`/blog/databases/replication-and-sharding-explained/`,url:`/fr/learning-paths/system-design/replication-and-sharding-explained/`,note:`Des copies pour la lecture et la sécurité, des partitions pour la taille, et les problèmes que les deux apportent.`,minutes:45,title:`La réplication et le sharding expliqués`,kind:`Article`},{id:`scale-database-vertically-or-horizontally`,href:`/blog/databases/scale-database-vertically-or-horizontally/`,url:`/fr/learning-paths/system-design/scale-database-vertically-or-horizontally/`,note:`Faites la synthèse\xA0: quand une machine plus grosse suffit, et quand il faut répartir la charge sur plusieurs.`,minutes:20,title:`Base de données\xA0: monter en charge verticalement ou horizontalement\xA0?`,kind:`Article`},{id:`databases-jpa-interview-questions`,href:`/interview/databases-jpa/`,url:`/fr/learning-paths/system-design/databases-jpa-interview-questions/`,note:`Les transactions, les niveaux d'isolation et les index, avec des réponses claires.`,minutes:45,title:`Questions d'entretien Bases de données et JPA`,kind:`Interview questions`}]},{title:`Les briques de base`,description:`Les load balancers, les caches, les files de messages et les limites de débit apparaissent dans presque toutes les conceptions. Apprenez ce que chacun résout et ce qu'il coûte.`,steps:[{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/fr/learning-paths/system-design/load-balancers-explained/`,note:`Répartissez le trafic entre des serveurs\xA0: les algorithmes, les health checks, et la couche 4 face à la couche 7.`,minutes:30,title:`Le load balancer expliqué`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/fr/learning-paths/system-design/http-caching-explained/`,note:`Le cache du navigateur et du CDN\xA0: la requête la moins chère est celle qui n'atteint jamais votre serveur.`,minutes:20,title:`Le cache HTTP expliqué avec Cache-Control et ETag`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/fr/learning-paths/system-design/caching-without-stale-data/`,note:`Le cache-aside, l'invalidation, et comment empêcher un cache stampede (ruée) de mettre la base de données à genoux.`,minutes:30,title:`Ajouter un cache sans servir de données périmées`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/fr/learning-paths/system-design/message-queues-explained/`,note:`Découplez les services et absorbez les rafales\xA0: les files, les topics, les groupes de consommateurs et les garanties de livraison.`,minutes:45,title:`Files de messages et event streaming expliqués`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/fr/learning-paths/system-design/rate-limiter/`,note:`Les fenêtres fixes, les fenêtres glissantes et les token buckets, construits sur Redis.`,minutes:30,title:`Concevoir un rate limiter pour une API`,kind:`Article`}]},{title:`Cohérence et fiabilité`,description:`Avec beaucoup de machines, d'utilisateurs et de nouvelles tentatives, le plus dur est de rester correct quand quelque chose tombe en panne.`,steps:[{id:`cap-theorem-and-consistency-models`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,url:`/fr/learning-paths/system-design/cap-theorem-and-consistency-models/`,note:`La cohérence forte face à la cohérence à terme, et le compromis que fait chaque système distribué.`,minutes:30,title:`Le théorème CAP et les modèles de cohérence, expliqués`,kind:`Article`},{id:`prevent-overselling`,href:`/blog/system-design/prevent-overselling/`,url:`/fr/learning-paths/system-design/prevent-overselling/`,note:`Des milliers d'acheteurs, une dernière place\xA0: les mises à jour atomiques, les verrous et les versions.`,minutes:30,title:`Ne vendre le dernier billet qu'une seule fois`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/fr/learning-paths/system-design/idempotent-order-api/`,note:`Les nouvelles tentatives et les doubles clics\xA0: les clés d'idempotence et le pattern outbox.`,minutes:30,title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`,kind:`Article`}]},{title:`Les problèmes de conception classiques`,description:`Mettez tout en pratique sur les problèmes les plus posés en entretien. Essayez d'abord chacun sur papier, puis lisez la solution.`,steps:[{id:`url-shortener`,href:`/blog/system-design/url-shortener/`,url:`/fr/learning-paths/system-design/url-shortener/`,note:`Le premier problème classique\xA0: des codes uniques, un cache pour les liens populaires et des redirections rapides.`,minutes:40,title:`Concevoir un raccourcisseur d'URL`,kind:`Article`},{id:`notification-system`,href:`/blog/system-design/notification-system/`,url:`/fr/learning-paths/system-design/notification-system/`,note:`Une file par canal, des nouvelles tentatives sans doublons et des rafales de plusieurs millions de messages.`,minutes:40,title:`Concevoir un système de notifications`,kind:`Article`},{id:`news-feed`,href:`/blog/system-design/news-feed/`,url:`/fr/learning-paths/system-design/news-feed/`,note:`La diffusion (fan-out) à l'écriture ou à la lecture, et le problème des célébrités.`,minutes:40,title:`Concevoir un fil d'actualité`,kind:`Article`}]},{title:`Préparation aux entretiens`,description:`Dans un entretien de system design, le raisonnement compte plus que les boîtes du schéma. Entraînez-vous à expliquer vos choix à voix haute.`,steps:[{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/fr/learning-paths/system-design/how-to-approach-a-system-design-interview/`,note:`Un plan réutilisable pour 45 minutes\xA0: les besoins, les estimations, la conception, les points à approfondir et les compromis.`,minutes:30,title:`Comment aborder un entretien de system design`,kind:`Article`},{id:`system-design-interview-questions`,href:`/interview/system-design/`,url:`/fr/learning-paths/system-design/system-design-interview-questions/`,note:`Les questions les plus posées, avec des réponses courtes et longues. Répondez à chacune à voix haute avant de lire.`,minutes:120,title:`Questions d'entretien System design`,kind:`Interview questions`}]}]},stepId:`latency-numbers-every-engineer-should-know`,html:`<p>La plupart des choix de conception reviennent à une question : est-ce assez rapide, et est-ce que ça tient ? Impossible d&#39;y répondre sans une idée du temps que prennent les choses et de la quantité de données qui circule. Ce guide vous donne cette intuition, et une méthode pour estimer la taille d&#39;un système en deux minutes.</p>
<h2 id="latence-ou-debit">Latence ou débit</h2>
<ul>
<li>La <strong>latence</strong>, c&#39;est le temps que prend une seule chose : une requête servie en 80 ms.</li>
<li>Le <strong>débit</strong> (throughput), c&#39;est le nombre de choses faites par seconde : 5 000 requêtes par seconde.</li>
</ul>
<p>Les deux sont liés mais différents. Une autoroute a le même temps de trajet (latence) avec une voie ou six, mais six voies font passer plus de voitures (débit). Ajouter des serveurs augmente en général le débit ; rendre une requête plus rapide demande moins de travail par requête, un cache ou une distance plus courte.</p>
<h2 id="les-chiffres">Les chiffres</h2>
<p>Les valeurs exactes dépendent du matériel : retenez les <strong>ordres de grandeur</strong>, pas les chiffres précis.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Opération</th>
<th>Environ</th>
</tr>
</thead>
<tbody><tr>
<td>Lecture dans le cache du CPU</td>
<td>1 ns</td>
</tr>
<tr>
<td>Lecture en mémoire vive (RAM)</td>
<td>100 ns</td>
</tr>
<tr>
<td>Lecture séquentielle de 1 Mo en mémoire</td>
<td>10 µs</td>
</tr>
<tr>
<td>Lecture aléatoire sur un SSD</td>
<td>20–100 µs</td>
</tr>
<tr>
<td>Aller-retour dans un même data center</td>
<td>0,5 ms</td>
</tr>
<tr>
<td>Lecture séquentielle de 1 Mo sur un SSD</td>
<td>0,5–1 ms</td>
</tr>
<tr>
<td>Déplacement de la tête d&#39;un disque dur</td>
<td>5–10 ms</td>
</tr>
<tr>
<td>Aller-retour entre deux continents</td>
<td>100–150 ms</td>
</tr>
</tbody></table>
</div>
<p>Ce qu&#39;ils vous disent :</p>
<ul>
<li><strong>La mémoire est environ 1 000 fois plus rapide qu&#39;un SSD</strong>, et un SSD est bien plus rapide qu&#39;un appel réseau vers un autre continent. C&#39;est pour ça que les caches vivent en mémoire.</li>
<li><strong>Un appel dans le data center coûte environ une demi-milliseconde.</strong> Une page qui fait 50 appels successifs à d&#39;autres services passe 25 ms à attendre, avant tout travail.</li>
<li><strong>La distance, c&#39;est de la physique.</strong> La lumière dans la fibre met environ 70 ms pour traverser l&#39;Atlantique et revenir. Seul le fait de rapprocher les données, avec un CDN ou une deuxième région, accélère les choses.</li>
</ul>
<h2 id="des-percentiles-pas-des-moyennes">Des percentiles, pas des moyennes</h2>
<p>Une moyenne cache les requêtes lentes. Mesurez plutôt des <strong>percentiles</strong> :</p>
<ul>
<li><strong>p50</strong> (médiane) : la moitié des requêtes sont plus rapides.</li>
<li><strong>p99</strong> : 99 % sont plus rapides, 1 % sont plus lentes.</li>
</ul>
<p>Si une page appelle 100 backends en parallèle, elle attend le plus lent, donc presque chaque affichage de page tombe sur le p99 d&#39;un backend. C&#39;est pour ça que les gros systèmes surveillent la <strong>latence de queue</strong> (tail latency), et que « rapide en moyenne » ne suffit pas.</p>
<h2 id="les-estimations-sur-un-coin-de-table">Les estimations sur un coin de table</h2>
<p>Avant de concevoir quoi que ce soit, estimez la charge. Arrondissez franchement : vous cherchez l&#39;ordre de grandeur.</p>
<p>Quelques raccourcis utiles :</p>
<ul>
<li>Une journée compte environ <strong>100 000 secondes</strong> (86 400).</li>
<li>1 requête par seconde, c&#39;est environ 100 000 par jour, et <strong>2,5 millions par mois</strong>.</li>
<li>Le pic de trafic vaut souvent <strong>2 à 3 fois</strong> la moyenne.</li>
</ul>
<h3 id="exemple-une-application-de-partage-de-photos">Exemple : une application de partage de photos</h3>
<p>Disons 10 millions d&#39;utilisateurs actifs par jour, qui regardent chacun 50 photos et en publient 1 par jour.</p>
<ul>
<li><strong>Lectures :</strong> 10 M × 50 = 500 M vues par jour ÷ 100 000 s = <strong>5 000 lectures par seconde</strong>, environ 15 000 au pic.</li>
<li><strong>Écritures :</strong> 10 M envois par jour = <strong>100 écritures par seconde</strong>. Un système dominé par les lectures : le cache comptera plus que la vitesse d&#39;écriture.</li>
<li><strong>Stockage :</strong> 10 M photos × 500 Ko = <strong>5 To par jour</strong>, environ <strong>1,8 Po par an</strong>. C&#39;est du stockage objet, pas une colonne de base de données.</li>
<li><strong>Bande passante :</strong> 5 000 vues/s × 500 Ko = <strong>2,5 Go/s</strong> en sortie. Un CDN doit en servir la plus grande partie.</li>
</ul>
<p>Quatre lignes de calcul, et vous savez déjà que la conception a besoin d&#39;un CDN, d&#39;un stockage objet et de caches.</p>
<h2 id="les-erreurs-courantes">Les erreurs courantes</h2>
<ul>
<li><strong>Ignorer les pics.</strong> Les systèmes tombent au pic du lundi 9 h, pas à la moyenne de la journée.</li>
<li><strong>Confondre bits et octets.</strong> Les débits réseau sont en bits : un lien à 1 Gbit/s transfère environ 125 Mo/s.</li>
<li><strong>Oublier la réplication.</strong> Trois copies des données triplent le stockage.</li>
<li><strong>Être trop précis.</strong> « Environ 5 000 par seconde » est la bonne réponse ; « 5 787 » fait perdre du temps en entretien.</li>
</ul>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>La latence est le temps d&#39;une opération ; le débit, le nombre d&#39;opérations par seconde.</li>
<li>La mémoire se compte en nanosecondes, les SSD en microsecondes, le réseau en millisecondes, les autres continents en centaines de millisecondes.</li>
<li>Mesurez le p99, pas la moyenne : les utilisateurs ressentent la queue lente.</li>
<li>Estimez avec des chiffres ronds : 100 000 secondes par jour, des pics à 2–3 fois la moyenne.</li>
<li>Laissez l&#39;estimation guider la conception : lectures ou écritures, taille du stockage et bande passante.</li>
</ol>
`,headings:[{id:`latence-ou-debit`,text:`Latence ou débit`},{id:`les-chiffres`,text:`Les chiffres`},{id:`des-percentiles-pas-des-moyennes`,text:`Des percentiles, pas des moyennes`},{id:`les-estimations-sur-un-coin-de-table`,text:`Les estimations sur un coin de table`},{id:`les-erreurs-courantes`,text:`Les erreurs courantes`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],article:{urlPath:`/fr/blog/architecture/latency-numbers-every-engineer-should-know/`,date:`2026-12-17`}})})}));