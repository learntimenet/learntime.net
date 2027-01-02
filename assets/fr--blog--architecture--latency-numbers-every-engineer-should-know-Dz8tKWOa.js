import{j as e,t}from"./LoaderHider-Bv2I8lsq.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CGXIm78H.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Latence, débit et les chiffres que tout développeur devrait connaître`,description:`La vraie vitesse de la mémoire, des disques et du réseau, la différence entre latence et débit, et comment estimer la charge d'un système sur un coin de table avant de le concevoir.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/latency-numbers-every-engineer-should-know/`,html:`<p>La plupart des choix de conception reviennent à une question : est-ce assez rapide, et est-ce que ça tient ? Impossible d&#39;y répondre sans une idée du temps que prennent les choses et de la quantité de données qui circule. Ce guide vous donne cette intuition, et une méthode pour estimer la taille d&#39;un système en deux minutes.</p>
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
`,headings:[{id:`latence-ou-debit`,text:`Latence ou débit`},{id:`les-chiffres`,text:`Les chiffres`},{id:`des-percentiles-pas-des-moyennes`,text:`Des percentiles, pas des moyennes`},{id:`les-estimations-sur-un-coin-de-table`,text:`Les estimations sur un coin de table`},{id:`les-erreurs-courantes`,text:`Les erreurs courantes`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Le load balancer expliqué`,description:`Comment un load balancer répartit le trafic entre plusieurs serveurs. Round robin, least connections et hachage, health checks, couche 4 ou couche 7, terminaison TLS, et comment éviter que le load balancer devienne le point de défaillance unique.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/load-balancers-explained/`},{title:`Le théorème CAP et les modèles de cohérence, expliqués`,description:`Ce que dit vraiment le théorème CAP, pourquoi « choisir deux sur trois » est trompeur, et les modèles de cohérence entre lesquels vous choisirez vraiment, de la cohérence forte à la cohérence à terme, avec PACELC.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/cap-theorem-and-consistency-models/`},{title:`Monolithe ou microservices\xA0: comment choisir, avec des exemples Spring Boot`,description:`Ce que coûtent vraiment les microservices, quand un monolithe est le meilleur choix, et comment un monolithe modulaire vous donne l'essentiel des avantages. Propriété des données, pannes réseau, sagas, timeouts et circuit breakers, et comment découper un monolithe sans risque.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/monolith-vs-microservices/`},{title:`Forward proxy ou reverse proxy, la différence expliquée simplement`,description:`Ce qu'est un serveur proxy, la différence entre un forward proxy et un reverse proxy, à quoi sert chacun, une configuration Nginx de reverse proxy qui fonctionne, curl à travers un proxy, X-Forwarded-For, et le lien entre un reverse proxy, un load balancer et une API gateway.`,date:`2026-12-22`,urlPath:`/fr/blog/architecture/forward-proxy-vs-reverse-proxy/`}],relatedPages:[]},learningPaths:[{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/architecture/latency-numbers-every-engineer-should-know/`,stepNumber:2,stepCount:22,stageNumber:1,stageTitle:`Les fondations`,previous:{href:`/fr/learning-paths/system-design/what-happens-when-you-type-a-url/`,title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`},next:{href:`/fr/learning-paths/system-design/vertical-vs-horizontal-scaling/`,title:`La montée en charge expliquée\xA0: verticale ou horizontale, et serveurs sans état`}}]})})}));