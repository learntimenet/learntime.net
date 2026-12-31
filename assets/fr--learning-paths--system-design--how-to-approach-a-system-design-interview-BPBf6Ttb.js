import{j as e,t}from"./LoaderHider-2tAVcjwp.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-DuwOwsAX.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`system-design`,name:`la conception de systèmes`,description:`Un parcours pas à pas pour apprendre la conception de systèmes (system design)\xA0: le trajet des requêtes, la montée en charge, les bases de données, le cache et les files de messages, la cohérence, puis des problèmes de conception classiques et la préparation aux entretiens.`,keywords:`apprendre le system design, conception de systèmes, roadmap system design, parcours system design, préparation entretien system design, comment apprendre le system design, systèmes distribués pour débutants, architecture backend`,level:`Intermediate`,prerequisites:`savoir créer une petite application web avec une base de données.`,accentClassName:`bg-emerald-500`,stages:[{title:`Les fondations`,description:`Toute conception part de la requête d'un utilisateur et de quelques chiffres. Connaissez chaque étape, et ce qui est rapide ou lent.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/fr/learning-paths/system-design/what-happens-when-you-type-a-url/`,note:`DNS, TCP, TLS et HTTP\xA0: tout le trajet d'une requête, la base de toute conception.`,minutes:20,title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`,kind:`Article`},{id:`latency-numbers-every-engineer-should-know`,href:`/blog/architecture/latency-numbers-every-engineer-should-know/`,url:`/fr/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,note:`Les vitesses de la mémoire, du disque et du réseau, et comment estimer une charge en quelques calculs rapides.`,minutes:30,title:`Latence, débit et les chiffres que tout développeur devrait connaître`,kind:`Article`},{id:`vertical-vs-horizontal-scaling`,href:`/blog/architecture/vertical-vs-horizontal-scaling/`,url:`/fr/learning-paths/system-design/vertical-vs-horizontal-scaling/`,note:`Des machines plus grosses ou plus de machines, et pourquoi les serveurs ne devraient garder aucun état.`,minutes:30,title:`La montée en charge expliquée\xA0: verticale ou horizontale, et serveurs sans état`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/fr/learning-paths/system-design/rest-api-design-best-practices/`,note:`L'API est le contrat de votre système\xA0: les URL, les codes de statut, les erreurs et la pagination.`,minutes:20,title:`10 règles pour concevoir une API REST qui vieillit bien`,kind:`Article`}]},{title:`Les données`,description:`La plupart des systèmes sont lents ou faux à cause de leurs données. Apprenez à les stocker, à les retrouver vite et à les répartir sur plusieurs machines.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/fr/learning-paths/system-design/sql-vs-nosql/`,note:`Les bases relationnelles, orientées documents, clé-valeur et orientées colonnes, et les points forts de chacune.`,minutes:30,title:`SQL ou NoSQL\xA0: comment choisir sa base de données`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/fr/learning-paths/system-design/database-indexes-explained/`,note:`Comment un index remplace un parcours complet par une recherche rapide, et ce qu'il coûte à l'écriture.`,minutes:30,title:`Les index de base de données expliqués`,kind:`Article`},{id:`replication-and-sharding-explained`,href:`/blog/databases/replication-and-sharding-explained/`,url:`/fr/learning-paths/system-design/replication-and-sharding-explained/`,note:`Des copies pour la lecture et la sécurité, des partitions pour la taille, et les problèmes que les deux apportent.`,minutes:45,title:`La réplication et le sharding expliqués`,kind:`Article`},{id:`scale-database-vertically-or-horizontally`,href:`/blog/databases/scale-database-vertically-or-horizontally/`,url:`/fr/learning-paths/system-design/scale-database-vertically-or-horizontally/`,note:`Faites la synthèse\xA0: quand une machine plus grosse suffit, et quand il faut répartir la charge sur plusieurs.`,minutes:20,title:`Base de données\xA0: monter en charge verticalement ou horizontalement\xA0?`,kind:`Article`},{id:`databases-jpa-interview-questions`,href:`/interview/databases-jpa/`,url:`/fr/learning-paths/system-design/databases-jpa-interview-questions/`,note:`Les transactions, les niveaux d'isolation et les index, avec des réponses claires.`,minutes:45,title:`Questions d'entretien Bases de données et JPA`,kind:`Interview questions`}]},{title:`Les briques de base`,description:`Les load balancers, les caches, les files de messages et les limites de débit apparaissent dans presque toutes les conceptions. Apprenez ce que chacun résout et ce qu'il coûte.`,steps:[{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/fr/learning-paths/system-design/load-balancers-explained/`,note:`Répartissez le trafic entre des serveurs\xA0: les algorithmes, les health checks, et la couche 4 face à la couche 7.`,minutes:30,title:`Le load balancer expliqué`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/fr/learning-paths/system-design/http-caching-explained/`,note:`Le cache du navigateur et du CDN\xA0: la requête la moins chère est celle qui n'atteint jamais votre serveur.`,minutes:20,title:`Le cache HTTP expliqué avec Cache-Control et ETag`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/fr/learning-paths/system-design/caching-without-stale-data/`,note:`Le cache-aside, l'invalidation, et comment empêcher un cache stampede (ruée) de mettre la base de données à genoux.`,minutes:30,title:`Ajouter un cache sans servir de données périmées`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/fr/learning-paths/system-design/message-queues-explained/`,note:`Découplez les services et absorbez les rafales\xA0: les files, les topics, les groupes de consommateurs et les garanties de livraison.`,minutes:45,title:`Files de messages et event streaming expliqués`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/fr/learning-paths/system-design/rate-limiter/`,note:`Les fenêtres fixes, les fenêtres glissantes et les token buckets, construits sur Redis.`,minutes:30,title:`Concevoir un rate limiter pour une API`,kind:`Article`}]},{title:`Cohérence et fiabilité`,description:`Avec beaucoup de machines, d'utilisateurs et de nouvelles tentatives, le plus dur est de rester correct quand quelque chose tombe en panne.`,steps:[{id:`cap-theorem-and-consistency-models`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,url:`/fr/learning-paths/system-design/cap-theorem-and-consistency-models/`,note:`La cohérence forte face à la cohérence à terme, et le compromis que fait chaque système distribué.`,minutes:30,title:`Le théorème CAP et les modèles de cohérence, expliqués`,kind:`Article`},{id:`prevent-overselling`,href:`/blog/system-design/prevent-overselling/`,url:`/fr/learning-paths/system-design/prevent-overselling/`,note:`Des milliers d'acheteurs, une dernière place\xA0: les mises à jour atomiques, les verrous et les versions.`,minutes:30,title:`Ne vendre le dernier billet qu'une seule fois`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/fr/learning-paths/system-design/idempotent-order-api/`,note:`Les nouvelles tentatives et les doubles clics\xA0: les clés d'idempotence et le pattern outbox.`,minutes:30,title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`,kind:`Article`}]},{title:`Les problèmes de conception classiques`,description:`Mettez tout en pratique sur les problèmes les plus posés en entretien. Essayez d'abord chacun sur papier, puis lisez la solution.`,steps:[{id:`url-shortener`,href:`/blog/system-design/url-shortener/`,url:`/fr/learning-paths/system-design/url-shortener/`,note:`Le premier problème classique\xA0: des codes uniques, un cache pour les liens populaires et des redirections rapides.`,minutes:40,title:`Concevoir un raccourcisseur d'URL`,kind:`Article`},{id:`notification-system`,href:`/blog/system-design/notification-system/`,url:`/fr/learning-paths/system-design/notification-system/`,note:`Une file par canal, des nouvelles tentatives sans doublons et des rafales de plusieurs millions de messages.`,minutes:40,title:`Concevoir un système de notifications`,kind:`Article`},{id:`news-feed`,href:`/blog/system-design/news-feed/`,url:`/fr/learning-paths/system-design/news-feed/`,note:`La diffusion (fan-out) à l'écriture ou à la lecture, et le problème des célébrités.`,minutes:40,title:`Concevoir un fil d'actualité`,kind:`Article`}]},{title:`Préparation aux entretiens`,description:`Dans un entretien de system design, le raisonnement compte plus que les boîtes du schéma. Entraînez-vous à expliquer vos choix à voix haute.`,steps:[{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/fr/learning-paths/system-design/how-to-approach-a-system-design-interview/`,note:`Un plan réutilisable pour 45 minutes\xA0: les besoins, les estimations, la conception, les points à approfondir et les compromis.`,minutes:30,title:`Comment aborder un entretien de system design`,kind:`Article`},{id:`system-design-interview-questions`,href:`/interview/system-design/`,url:`/fr/learning-paths/system-design/system-design-interview-questions/`,note:`Les questions les plus posées, avec des réponses courtes et longues. Répondez à chacune à voix haute avant de lire.`,minutes:120,title:`Questions d'entretien System design`,kind:`Interview questions`}]}]},stepId:`how-to-approach-a-system-design-interview`,html:`<p>« Concevez un raccourcisseur d&#39;URL. » Vous avez 45 minutes et un tableau blanc vide. Le recruteur ne cherche pas une seule bonne réponse : il veut voir comment vous réfléchissez, choisissez et expliquez. Un plan simple et réutilisable vous garde calme et vous assure de montrer tout cela.</p>
<h2 id="le-plan-en-un-coup-d-il">Le plan en un coup d&#39;œil</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Étape</th>
<th>Durée</th>
</tr>
</thead>
<tbody><tr>
<td>1. Clarifier les exigences</td>
<td>5 min</td>
</tr>
<tr>
<td>2. Estimer l&#39;échelle</td>
<td>3–5 min</td>
</tr>
<tr>
<td>3. Définir l&#39;API et les données</td>
<td>5 min</td>
</tr>
<tr>
<td>4. Dessiner l&#39;architecture générale</td>
<td>10 min</td>
</tr>
<tr>
<td>5. Approfondir les parties difficiles</td>
<td>15 min</td>
</tr>
<tr>
<td>6. Conclure : compromis, pannes</td>
<td>5 min</td>
</tr>
</tbody></table>
</div>
<h2 id="1-clarifier-les-exigences">1. Clarifier les exigences</h2>
<p>Ne commencez jamais à dessiner tout de suite. Posez des questions, et notez les réponses.</p>
<p><strong>Exigences fonctionnelles :</strong> ce que fait le système.</p>
<blockquote>
<p>« Les utilisateurs créent un lien court à partir d&#39;une URL longue, et visiter le lien court redirige. Les liens expirent-ils ? Les utilisateurs peuvent-ils choisir un alias personnalisé ? A-t-on besoin de statistiques de clics ? »</p>
</blockquote>
<p><strong>Exigences non fonctionnelles :</strong> avec quelle qualité il doit le faire.</p>
<blockquote>
<p>« Combien d&#39;utilisateurs ? Y a-t-il beaucoup plus de lectures que d&#39;écritures ? À quelle vitesse doit se faire une redirection ? Peut-on perdre un lien ? »</p>
</blockquote>
<p>Puis mettez-vous d&#39;accord sur le périmètre : « Je vais me concentrer sur la création et la redirection, et garder les statistiques pour la fin s&#39;il reste du temps. »</p>
<h2 id="2-estimer-l-echelle">2. Estimer l&#39;échelle</h2>
<p>Des chiffres rapides et ronds vous disent ce que l&#39;architecture doit supporter :</p>
<blockquote>
<p>« 100 millions de nouveaux liens par mois, c&#39;est environ 40 par seconde. Il y a 100 fois plus de lectures : 4 000 par seconde, peut-être 10 000 en pic. Chaque lien fait environ 500 octets, donc 50 Go par mois, 3 To sur 5 ans. »</p>
</blockquote>
<p>Puis dites ce que cela implique : « Les lectures dominent, donc le cache est essentiel. Les données tiennent dans une seule base pendant des années. »</p>
<h2 id="3-definir-l-api-et-les-donnees">3. Définir l&#39;API et les données</h2>
<p>Quelques lignes rendent concret tout ce qui suit :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /links        { url, alias? }  → { code }</span></span>
<span class="line"><span>GET  /{code}       → 302 redirect to the long URL</span></span>
<span class="line"><span></span></span>
<span class="line"><span>links(code PK, long_url, created_at, expires_at)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="4-dessiner-l-architecture-generale">4. Dessiner l&#39;architecture générale</h2>
<p>Dessinez le chemin principal de bout en bout, avec des boîtes simples : clients, load balancer, serveurs d&#39;application, cache, base de données. Déroulez une requête à voix haute :</p>
<blockquote>
<p>« Une redirection arrive sur le load balancer, puis sur un serveur d&#39;application sans état. Il cherche le code dans Redis ; s&#39;il ne le trouve pas, il lit la base de données et remplit le cache. Puis il renvoie un 302. »</p>
</blockquote>
<p>Faites d&#39;abord quelque chose de simple qui fonctionne. Le recruteur vous poussera vers les parties intéressantes.</p>
<h2 id="5-approfondir-les-parties-difficiles">5. Approfondir les parties difficiles</h2>
<p>Choisissez, ou laissez le recruteur choisir, les deux ou trois parties qui rendent ce problème difficile. Pour un raccourcisseur d&#39;URL : générer des codes uniques, mettre en cache les liens très demandés, et absorber les pics de trafic.</p>
<p>Pour chacune :</p>
<ol>
<li><strong>Posez le problème :</strong> « Deux serveurs pourraient générer le même code aléatoire. »</li>
<li><strong>Donnez des options :</strong> « Vérifier et réessayer, un compteur encodé en base 62, ou des plages pré-générées par serveur. »</li>
<li><strong>Choisissez, et dites pourquoi :</strong> « Des plages par serveur : pas de collision et pas d&#39;appel central à chaque lien. Le prix, ce sont des codes inutilisés quand un serveur redémarre, et ce n&#39;est pas grave. »</li>
</ol>
<p>Cette forme en trois temps, problème, options, choix justifié, c&#39;est ce que les recruteurs guettent.</p>
<h2 id="6-conclure">6. Conclure</h2>
<p>Terminez par ce qui pourrait mal tourner et la façon dont l&#39;architecture y fait face :</p>
<ul>
<li>Et si le cache ou la base de données tombe en panne ?</li>
<li>Où est le goulot d&#39;étranglement avec 10 fois plus de trafic ?</li>
<li>Que surveilleriez-vous ? Que construiriez-vous ensuite ?</li>
</ul>
<h2 id="les-erreurs-qui-coutent-le-plus-cher">Les erreurs qui coûtent le plus cher</h2>
<ul>
<li><strong>Concevoir avant de demander.</strong> Vous risquez de résoudre le mauvais problème.</li>
<li><strong>Rester silencieux.</strong> Réfléchissez à voix haute : c&#39;est le raisonnement qui est évalué.</li>
<li><strong>Les boîtes à la mode.</strong> N&#39;ajoutez pas Kafka, des microservices et du sharding si les chiffres ne le demandent pas. Dites <em>pourquoi</em> chaque boîte existe.</li>
<li><strong>Une seule réponse parfaite.</strong> Chaque choix a un coût. Nommez-le avant que le recruteur ne le fasse.</li>
<li><strong>Ignorer les indices.</strong> Quand le recruteur demande « et si… ? », c&#39;est là qu&#39;il veut vous emmener.</li>
</ul>
<h2 id="comment-s-entrainer">Comment s&#39;entraîner</h2>
<ol>
<li>Apprenez les briques de base : load balancers, caches, bases de données, réplication, sharding, files de messages.</li>
<li>Faites les problèmes classiques sur papier, à voix haute, avec un minuteur de 45 minutes, avant de lire une solution.</li>
<li>Lisez des architectures, puis refaites-les une semaine plus tard sans regarder.</li>
</ol>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Clarifiez les exigences fonctionnelles et non fonctionnelles, et mettez-vous d&#39;accord sur le périmètre.</li>
<li>Estimez l&#39;échelle avec des chiffres ronds, et dites ce qu&#39;ils impliquent pour l&#39;architecture.</li>
<li>Écrivez l&#39;API et le modèle de données, puis dessinez et déroulez une architecture simple.</li>
<li>Approfondissez les parties difficiles : problème, options, choix justifié.</li>
<li>Concluez avec les pannes, les goulots d&#39;étranglement et la supervision, et réfléchissez à voix haute du début à la fin.</li>
</ol>
`,headings:[{id:`le-plan-en-un-coup-d-il`,text:`Le plan en un coup d'œil`},{id:`1-clarifier-les-exigences`,text:`1. Clarifier les exigences`},{id:`2-estimer-l-echelle`,text:`2. Estimer l'échelle`},{id:`3-definir-l-api-et-les-donnees`,text:`3. Définir l'API et les données`},{id:`4-dessiner-l-architecture-generale`,text:`4. Dessiner l'architecture générale`},{id:`5-approfondir-les-parties-difficiles`,text:`5. Approfondir les parties difficiles`},{id:`6-conclure`,text:`6. Conclure`},{id:`les-erreurs-qui-coutent-le-plus-cher`,text:`Les erreurs qui coûtent le plus cher`},{id:`comment-s-entrainer`,text:`Comment s'entraîner`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],article:{urlPath:`/fr/blog/architecture/how-to-approach-a-system-design-interview/`,date:`2026-12-17`}})})}));