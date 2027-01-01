import{j as e,t}from"./LoaderHider-DzK_U9Rx.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-DQNT81wX.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`system-design`,name:`la conception de systèmes`,description:`Un parcours pas à pas pour apprendre la conception de systèmes (system design)\xA0: le trajet des requêtes, la montée en charge, les bases de données, le cache et les files de messages, la cohérence, puis des problèmes de conception classiques et la préparation aux entretiens.`,keywords:`apprendre le system design, conception de systèmes, roadmap system design, parcours system design, préparation entretien system design, comment apprendre le system design, systèmes distribués pour débutants, architecture backend`,level:`Intermediate`,prerequisites:`savoir créer une petite application web avec une base de données.`,accentClassName:`bg-emerald-500`,stages:[{title:`Les fondations`,description:`Toute conception part de la requête d'un utilisateur et de quelques chiffres. Connaissez chaque étape, et ce qui est rapide ou lent.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/fr/learning-paths/system-design/what-happens-when-you-type-a-url/`,note:`DNS, TCP, TLS et HTTP\xA0: tout le trajet d'une requête, la base de toute conception.`,minutes:20,title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`,kind:`Article`},{id:`latency-numbers-every-engineer-should-know`,href:`/blog/architecture/latency-numbers-every-engineer-should-know/`,url:`/fr/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,note:`Les vitesses de la mémoire, du disque et du réseau, et comment estimer une charge en quelques calculs rapides.`,minutes:30,title:`Latence, débit et les chiffres que tout développeur devrait connaître`,kind:`Article`},{id:`vertical-vs-horizontal-scaling`,href:`/blog/architecture/vertical-vs-horizontal-scaling/`,url:`/fr/learning-paths/system-design/vertical-vs-horizontal-scaling/`,note:`Des machines plus grosses ou plus de machines, et pourquoi les serveurs ne devraient garder aucun état.`,minutes:30,title:`La montée en charge expliquée\xA0: verticale ou horizontale, et serveurs sans état`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/fr/learning-paths/system-design/rest-api-design-best-practices/`,note:`L'API est le contrat de votre système\xA0: les URL, les codes de statut, les erreurs et la pagination.`,minutes:20,title:`10 règles pour concevoir une API REST qui vieillit bien`,kind:`Article`}]},{title:`Les données`,description:`La plupart des systèmes sont lents ou faux à cause de leurs données. Apprenez à les stocker, à les retrouver vite et à les répartir sur plusieurs machines.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/fr/learning-paths/system-design/sql-vs-nosql/`,note:`Les bases relationnelles, orientées documents, clé-valeur et orientées colonnes, et les points forts de chacune.`,minutes:30,title:`SQL ou NoSQL\xA0: comment choisir sa base de données`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/fr/learning-paths/system-design/database-indexes-explained/`,note:`Comment un index remplace un parcours complet par une recherche rapide, et ce qu'il coûte à l'écriture.`,minutes:30,title:`Les index de base de données expliqués`,kind:`Article`},{id:`replication-and-sharding-explained`,href:`/blog/databases/replication-and-sharding-explained/`,url:`/fr/learning-paths/system-design/replication-and-sharding-explained/`,note:`Des copies pour la lecture et la sécurité, des partitions pour la taille, et les problèmes que les deux apportent.`,minutes:45,title:`La réplication et le sharding expliqués`,kind:`Article`},{id:`scale-database-vertically-or-horizontally`,href:`/blog/databases/scale-database-vertically-or-horizontally/`,url:`/fr/learning-paths/system-design/scale-database-vertically-or-horizontally/`,note:`Faites la synthèse\xA0: quand une machine plus grosse suffit, et quand il faut répartir la charge sur plusieurs.`,minutes:20,title:`Base de données\xA0: monter en charge verticalement ou horizontalement\xA0?`,kind:`Article`},{id:`databases-jpa-interview-questions`,href:`/interview/databases-jpa/`,url:`/fr/learning-paths/system-design/databases-jpa-interview-questions/`,note:`Les transactions, les niveaux d'isolation et les index, avec des réponses claires.`,minutes:45,title:`Questions d'entretien Bases de données et JPA`,kind:`Interview questions`}]},{title:`Les briques de base`,description:`Les load balancers, les caches, les files de messages et les limites de débit apparaissent dans presque toutes les conceptions. Apprenez ce que chacun résout et ce qu'il coûte.`,steps:[{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/fr/learning-paths/system-design/load-balancers-explained/`,note:`Répartissez le trafic entre des serveurs\xA0: les algorithmes, les health checks, et la couche 4 face à la couche 7.`,minutes:30,title:`Le load balancer expliqué`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/fr/learning-paths/system-design/http-caching-explained/`,note:`Le cache du navigateur et du CDN\xA0: la requête la moins chère est celle qui n'atteint jamais votre serveur.`,minutes:20,title:`Le cache HTTP expliqué avec Cache-Control et ETag`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/fr/learning-paths/system-design/caching-without-stale-data/`,note:`Le cache-aside, l'invalidation, et comment empêcher un cache stampede (ruée) de mettre la base de données à genoux.`,minutes:30,title:`Ajouter un cache sans servir de données périmées`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/fr/learning-paths/system-design/message-queues-explained/`,note:`Découplez les services et absorbez les rafales\xA0: les files, les topics, les groupes de consommateurs et les garanties de livraison.`,minutes:45,title:`Files de messages et event streaming expliqués`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/fr/learning-paths/system-design/rate-limiter/`,note:`Les fenêtres fixes, les fenêtres glissantes et les token buckets, construits sur Redis.`,minutes:30,title:`Concevoir un rate limiter pour une API`,kind:`Article`}]},{title:`Cohérence et fiabilité`,description:`Avec beaucoup de machines, d'utilisateurs et de nouvelles tentatives, le plus dur est de rester correct quand quelque chose tombe en panne.`,steps:[{id:`cap-theorem-and-consistency-models`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,url:`/fr/learning-paths/system-design/cap-theorem-and-consistency-models/`,note:`La cohérence forte face à la cohérence à terme, et le compromis que fait chaque système distribué.`,minutes:30,title:`Le théorème CAP et les modèles de cohérence, expliqués`,kind:`Article`},{id:`prevent-overselling`,href:`/blog/system-design/prevent-overselling/`,url:`/fr/learning-paths/system-design/prevent-overselling/`,note:`Des milliers d'acheteurs, une dernière place\xA0: les mises à jour atomiques, les verrous et les versions.`,minutes:30,title:`Ne vendre le dernier billet qu'une seule fois`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/fr/learning-paths/system-design/idempotent-order-api/`,note:`Les nouvelles tentatives et les doubles clics\xA0: les clés d'idempotence et le pattern outbox.`,minutes:30,title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`,kind:`Article`}]},{title:`Les problèmes de conception classiques`,description:`Mettez tout en pratique sur les problèmes les plus posés en entretien. Essayez d'abord chacun sur papier, puis lisez la solution.`,steps:[{id:`url-shortener`,href:`/blog/system-design/url-shortener/`,url:`/fr/learning-paths/system-design/url-shortener/`,note:`Le premier problème classique\xA0: des codes uniques, un cache pour les liens populaires et des redirections rapides.`,minutes:40,title:`Concevoir un raccourcisseur d'URL`,kind:`Article`},{id:`notification-system`,href:`/blog/system-design/notification-system/`,url:`/fr/learning-paths/system-design/notification-system/`,note:`Une file par canal, des nouvelles tentatives sans doublons et des rafales de plusieurs millions de messages.`,minutes:40,title:`Concevoir un système de notifications`,kind:`Article`},{id:`news-feed`,href:`/blog/system-design/news-feed/`,url:`/fr/learning-paths/system-design/news-feed/`,note:`La diffusion (fan-out) à l'écriture ou à la lecture, et le problème des célébrités.`,minutes:40,title:`Concevoir un fil d'actualité`,kind:`Article`}]},{title:`Préparation aux entretiens`,description:`Dans un entretien de system design, le raisonnement compte plus que les boîtes du schéma. Entraînez-vous à expliquer vos choix à voix haute.`,steps:[{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/fr/learning-paths/system-design/how-to-approach-a-system-design-interview/`,note:`Un plan réutilisable pour 45 minutes\xA0: les besoins, les estimations, la conception, les points à approfondir et les compromis.`,minutes:30,title:`Comment aborder un entretien de system design`,kind:`Article`},{id:`system-design-interview-questions`,href:`/interview/system-design/`,url:`/fr/learning-paths/system-design/system-design-interview-questions/`,note:`Les questions les plus posées, avec des réponses courtes et longues. Répondez à chacune à voix haute avant de lire.`,minutes:120,title:`Questions d'entretien System design`,kind:`Interview questions`}]}]},stepId:`news-feed`,html:`<p>Une question de conception classique, avec des lectures, des écritures et un utilisateur très populaire :</p>
<blockquote>
<p>Concevez le fil d&#39;accueil d&#39;un réseau social. Les utilisateurs suivent d&#39;autres utilisateurs et voient leurs derniers posts, du plus récent au plus ancien. <strong>200 millions d&#39;utilisateurs par jour</strong>, qui ouvrent chacun le fil environ <strong>10 fois par jour</strong>. Les utilisateurs publient environ <strong>50 millions de fois par jour</strong>. La plupart suivent quelques centaines de comptes ; quelques comptes ont <strong>50 millions d&#39;abonnés</strong>.</p>
</blockquote>
<h2 id="les-chiffres-d-abord">Les chiffres d&#39;abord</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Quoi</th>
<th>Estimation</th>
</tr>
</thead>
<tbody><tr>
<td>Lectures du fil</td>
<td>200 M × 10 = 2 milliards par jour ≈ <strong>23 000 par seconde</strong>, pics à ~70 000</td>
</tr>
<tr>
<td>Nouveaux posts</td>
<td>50 M par jour ≈ <strong>600 par seconde</strong></td>
</tr>
<tr>
<td>Lectures par écriture</td>
<td>Environ 40 pour 1</td>
</tr>
<tr>
<td>Objectif pour le fil</td>
<td>Moins de 200 ms au 99e percentile</td>
</tr>
</tbody></table>
</div>
<p>Les lectures dominent. La conception doit rendre la lecture d&#39;un fil peu coûteuse, même si écrire un post coûte plus cher.</p>
<h2 id="la-version-naive">La version naïve</h2>
<p>Stockez les posts dans une table, les abonnements dans une autre, et construisez le fil à chaque requête :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> p.</span><span style="color:#CF222E;--shiki-dark:#FF7B72">*</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> posts p</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">JOIN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> follows f </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ON</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> f</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">followee_id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> p</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">author_id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> f</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">follower_id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> :me</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> p</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">created_at</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> DESC</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">LIMIT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 20</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Pour un utilisateur qui suit 500 comptes, la base de données rassemble les posts récents de 500 auteurs, les fusionne et les trie, 70 000 fois par seconde. Les posts sont répartis en shards par auteur : cette requête touche donc beaucoup de shards. Cela ne tient pas.</p>
<h2 id="la-diffusion-a-l-ecriture-fan-out-on-write">La diffusion à l&#39;écriture (fan-out on write)</h2>
<p>Faites le travail quand un post est créé, pas quand le fil est lu. Chaque utilisateur a une <strong>liste de fil</strong> calculée d&#39;avance : les identifiants des derniers posts qui le concernent, gardés dans Redis.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Un post ──▶ Service des posts ──▶ base des posts</span></span>
<span class="line"><span>                    │</span></span>
<span class="line"><span>                    ▼</span></span>
<span class="line"><span>            Kafka "new-posts"</span></span>
<span class="line"><span>                    │</span></span>
<span class="line"><span>                    ▼</span></span>
<span class="line"><span>          Workers de diffusion ──▶ pour chaque abonné :</span></span>
<span class="line"><span>                                   LPUSH feed:&#x3C;abonné> &#x3C;post_id></span></span>
<span class="line"><span>                                   LTRIM feed:&#x3C;abonné> 0 799</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Lire le fil se résume maintenant à un appel Redis pour 20 identifiants de posts, puis à une lecture groupée de ces posts (eux aussi en cache). C&#39;est rapide et simple.</p>
<p>Le coût passe du côté des écritures : un utilisateur avec 300 abonnés provoque 300 ajouts dans des listes. À 600 posts par seconde et quelques centaines d&#39;abonnés chacun, cela fait quelques centaines de milliers d&#39;écritures Redis par seconde, réparties sur un cluster. Aucun problème.</p>
<p>Ne gardez que les ~800 derniers identifiants par utilisateur : peu de gens défilent plus loin, et la mémoire reste bornée. 200 M d&#39;utilisateurs × 800 identifiants × 8 octets ≈ 1,3 To, sur un cluster Redis. Ne gardez que les fils des utilisateurs actifs dans les 30 derniers jours ; reconstruisez les autres à la demande.</p>
<h2 id="le-probleme-des-celebrites">Le problème des célébrités</h2>
<p>Une chanteuse suivie par 50 millions d&#39;abonnés publie un post. Avec la diffusion à l&#39;écriture, cela fait 50 millions d&#39;ajouts pour un seul post. Même à 1 million par seconde, les derniers abonnés le voient près d&#39;une minute plus tard, et les workers prennent du retard sur les posts de tous les autres.</p>
<h2 id="la-diffusion-a-la-lecture-seulement-pour-les-celebrites">La diffusion à la lecture, seulement pour les célébrités</h2>
<p>La solution est <strong>hybride</strong> :</p>
<ul>
<li><strong>Les comptes ordinaires</strong> (disons, moins de 100 000 abonnés) : diffusion à l&#39;écriture, comme ci-dessus.</li>
<li><strong>Les comptes de célébrités</strong> : pas de diffusion. Leurs posts ne sont stockés que dans leur propre liste de posts récents.</li>
</ul>
<p>Quand un utilisateur ouvre le fil :</p>
<ol>
<li>Lire son fil calculé d&#39;avance dans Redis.</li>
<li>Chercher quelles célébrités il suit (en général une poignée) et lire les derniers posts de chacune.</li>
<li>Fusionner par date et prendre les 20 premiers.</li>
</ol>
<p>L&#39;étape 2 coûte peu : quelques petites lectures de listes toujours présentes en cache, parce que des millions de personnes les lisent.</p>
<h2 id="le-classement">Le classement</h2>
<p>Un fil purement chronologique est la réponse simple, et elle convient en entretien si vous le dites. Un fil classé ajoute une étape après la collecte des candidats : donner un score aux quelques centaines de posts candidats, avec des signaux comme la fréquence de vos interactions avec l&#39;auteur, l&#39;âge du post, ses likes et le type de contenu, puis trier par score. Le modèle de classement tourne dans un service séparé, avec un budget de temps strict ; s&#39;il est trop lent, revenez à l&#39;ordre chronologique.</p>
<h2 id="la-pagination">La pagination</h2>
<p>N&#39;utilisez pas <code>OFFSET</code> : de nouveaux posts arrivent en haut pendant que l&#39;utilisateur défile, et la page 2 répéterait des éléments de la page 1. Utilisez un <strong>curseur</strong> : l&#39;identifiant (ou la date) du dernier post affiché.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>GET /feed?limit=20</span></span>
<span class="line"><span>GET /feed?limit=20&#x26;before=post_98123</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le serveur renvoie les posts plus anciens que le curseur, et le curseur suivant.</p>
<h2 id="chaque-panne-et-ce-qui-se-passe">Chaque panne, et ce qui se passe</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Le problème</th>
<th>Ce qui se passe</th>
<th>Résultat</th>
</tr>
</thead>
<tbody><tr>
<td>Les workers de diffusion prennent du retard</td>
<td>Kafka garde les posts ; les workers rattrapent leur retard</td>
<td>Des posts en retard, aucun perdu</td>
</tr>
<tr>
<td>Un nœud Redis tombe</td>
<td>Un réplica prend le relais ; les fils manquants sont reconstruits depuis la base des posts</td>
<td>Un premier chargement plus lent pour certains</td>
</tr>
<tr>
<td>Un utilisateur supprime un post</td>
<td>Il est retiré de la base des posts ; les fils gardent son identifiant</td>
<td>La lecture des posts ignore ceux qui manquent</td>
</tr>
<tr>
<td>Un compte dépasse le seuil de célébrité</td>
<td>Il passe à la diffusion à la lecture</td>
<td>Ses abonnés voient toujours ses posts, par la fusion</td>
</tr>
<tr>
<td>Un utilisateur suit un nouveau compte</td>
<td>Les posts récents de ce compte sont ajoutés à son fil</td>
<td>Les nouveaux posts apparaissent tout de suite</td>
</tr>
<tr>
<td>Le service de classement ne répond pas à temps</td>
<td>Retour à l&#39;ordre chronologique</td>
<td>Le fil se charge quand même</td>
</tr>
</tbody></table>
</div>
<h2 id="les-details-que-demandent-les-recruteurs">Les détails que demandent les recruteurs</h2>
<ul>
<li><strong>Pourquoi stocker des identifiants, et pas les posts entiers, dans les fils ?</strong> Un post modifié serait à mettre à jour dans des millions de fils. Les identifiants restent valables ; les posts sont lus dans un cache de posts.</li>
<li><strong>Et les utilisateurs inactifs ?</strong> Ne diffusez rien vers eux et supprimez leur fil après 30 jours. À leur retour, construisez-le une fois avec la requête naïve.</li>
<li><strong>Et quand on se désabonne ?</strong> Filtrez à la lecture avec la liste des abonnements, et arrêtez les diffusions suivantes. Les anciens identifiants finissent par sortir de la liste.</li>
<li><strong>Et l&#39;ordre entre les shards ?</strong> Utilisez des identifiants triables dans le temps (comme les identifiants Snowflake) : trier par identifiant revient alors à trier par date.</li>
<li><strong>Pourquoi Kafka entre le post et la diffusion ?</strong> Il absorbe les pics, permet de relancer les diffusions ratées, et laisse d&#39;autres consommateurs (les notifications, l&#39;indexation pour la recherche) lire les mêmes événements.</li>
</ul>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Il y a 40 lectures pour une écriture : calculez les fils d&#39;avance.</li>
<li>Diffusez à l&#39;écriture dans une liste Redis d&#39;identifiants de posts, de taille limitée, par utilisateur.</li>
<li>Ne diffusez pas les posts des célébrités ; fusionnez leurs posts récents à la lecture.</li>
<li>Retrouvez les posts à partir des identifiants dans un cache de posts ; ignorez ceux qui sont supprimés.</li>
<li>Paginez avec un curseur, classez avec un budget de temps et un retour possible à l&#39;ordre chronologique.</li>
</ol>
`,headings:[{id:`les-chiffres-d-abord`,text:`Les chiffres d'abord`},{id:`la-version-naive`,text:`La version naïve`},{id:`la-diffusion-a-l-ecriture-fan-out-on-write`,text:`La diffusion à l'écriture (fan-out on write)`},{id:`le-probleme-des-celebrites`,text:`Le problème des célébrités`},{id:`la-diffusion-a-la-lecture-seulement-pour-les-celebrites`,text:`La diffusion à la lecture, seulement pour les célébrités`},{id:`le-classement`,text:`Le classement`},{id:`la-pagination`,text:`La pagination`},{id:`chaque-panne-et-ce-qui-se-passe`,text:`Chaque panne, et ce qui se passe`},{id:`les-details-que-demandent-les-recruteurs`,text:`Les détails que demandent les recruteurs`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],article:{urlPath:`/fr/blog/system-design/news-feed/`,date:`2026-12-21`}})})}));