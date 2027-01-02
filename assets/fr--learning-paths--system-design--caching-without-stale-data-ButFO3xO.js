import{j as e,t}from"./LoaderHider-ByWmBirg.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-D58pjqO2.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`system-design`,name:`la conception de systèmes`,description:`Un parcours pas à pas pour apprendre la conception de systèmes (system design)\xA0: le trajet des requêtes, la montée en charge, les bases de données, le cache et les files de messages, la cohérence, puis des problèmes de conception classiques et la préparation aux entretiens.`,keywords:`apprendre le system design, conception de systèmes, roadmap system design, parcours system design, préparation entretien system design, comment apprendre le system design, systèmes distribués pour débutants, architecture backend`,level:`Intermediate`,prerequisites:`savoir créer une petite application web avec une base de données.`,accentClassName:`bg-emerald-500`,stages:[{title:`Les fondations`,description:`Toute conception part de la requête d'un utilisateur et de quelques chiffres. Connaissez chaque étape, et ce qui est rapide ou lent.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/fr/learning-paths/system-design/what-happens-when-you-type-a-url/`,note:`DNS, TCP, TLS et HTTP\xA0: tout le trajet d'une requête, la base de toute conception.`,minutes:20,title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`,kind:`Article`},{id:`latency-numbers-every-engineer-should-know`,href:`/blog/architecture/latency-numbers-every-engineer-should-know/`,url:`/fr/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,note:`Les vitesses de la mémoire, du disque et du réseau, et comment estimer une charge en quelques calculs rapides.`,minutes:30,title:`Latence, débit et les chiffres que tout développeur devrait connaître`,kind:`Article`},{id:`vertical-vs-horizontal-scaling`,href:`/blog/architecture/vertical-vs-horizontal-scaling/`,url:`/fr/learning-paths/system-design/vertical-vs-horizontal-scaling/`,note:`Des machines plus grosses ou plus de machines, et pourquoi les serveurs ne devraient garder aucun état.`,minutes:30,title:`La montée en charge expliquée\xA0: verticale ou horizontale, et serveurs sans état`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/fr/learning-paths/system-design/rest-api-design-best-practices/`,note:`L'API est le contrat de votre système\xA0: les URL, les codes de statut, les erreurs et la pagination.`,minutes:20,title:`10 règles pour concevoir une API REST qui vieillit bien`,kind:`Article`}]},{title:`Les données`,description:`La plupart des systèmes sont lents ou faux à cause de leurs données. Apprenez à les stocker, à les retrouver vite et à les répartir sur plusieurs machines.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/fr/learning-paths/system-design/sql-vs-nosql/`,note:`Les bases relationnelles, orientées documents, clé-valeur et orientées colonnes, et les points forts de chacune.`,minutes:30,title:`SQL ou NoSQL\xA0: comment choisir sa base de données`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/fr/learning-paths/system-design/database-indexes-explained/`,note:`Comment un index remplace un parcours complet par une recherche rapide, et ce qu'il coûte à l'écriture.`,minutes:30,title:`Les index de base de données expliqués`,kind:`Article`},{id:`replication-and-sharding-explained`,href:`/blog/databases/replication-and-sharding-explained/`,url:`/fr/learning-paths/system-design/replication-and-sharding-explained/`,note:`Des copies pour la lecture et la sécurité, des partitions pour la taille, et les problèmes que les deux apportent.`,minutes:45,title:`La réplication et le sharding expliqués`,kind:`Article`},{id:`scale-database-vertically-or-horizontally`,href:`/blog/databases/scale-database-vertically-or-horizontally/`,url:`/fr/learning-paths/system-design/scale-database-vertically-or-horizontally/`,note:`Faites la synthèse\xA0: quand une machine plus grosse suffit, et quand il faut répartir la charge sur plusieurs.`,minutes:20,title:`Base de données\xA0: monter en charge verticalement ou horizontalement\xA0?`,kind:`Article`},{id:`databases-jpa-interview-questions`,href:`/interview/databases-jpa/`,url:`/fr/learning-paths/system-design/databases-jpa-interview-questions/`,note:`Les transactions, les niveaux d'isolation et les index, avec des réponses claires.`,minutes:45,title:`Questions d'entretien Bases de données et JPA`,kind:`Interview questions`}]},{title:`Les briques de base`,description:`Les load balancers, les caches, les files de messages et les limites de débit apparaissent dans presque toutes les conceptions. Apprenez ce que chacun résout et ce qu'il coûte.`,steps:[{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/fr/learning-paths/system-design/load-balancers-explained/`,note:`Répartissez le trafic entre des serveurs\xA0: les algorithmes, les health checks, et la couche 4 face à la couche 7.`,minutes:30,title:`Le load balancer expliqué`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/fr/learning-paths/system-design/http-caching-explained/`,note:`Le cache du navigateur et du CDN\xA0: la requête la moins chère est celle qui n'atteint jamais votre serveur.`,minutes:20,title:`Le cache HTTP expliqué avec Cache-Control et ETag`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/fr/learning-paths/system-design/caching-without-stale-data/`,note:`Le cache-aside, l'invalidation, et comment empêcher un cache stampede (ruée) de mettre la base de données à genoux.`,minutes:30,title:`Ajouter un cache sans servir de données périmées`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/fr/learning-paths/system-design/message-queues-explained/`,note:`Découplez les services et absorbez les rafales\xA0: les files, les topics, les groupes de consommateurs et les garanties de livraison.`,minutes:45,title:`Files de messages et event streaming expliqués`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/fr/learning-paths/system-design/rate-limiter/`,note:`Les fenêtres fixes, les fenêtres glissantes et les token buckets, construits sur Redis.`,minutes:30,title:`Concevoir un rate limiter pour une API`,kind:`Article`}]},{title:`Cohérence et fiabilité`,description:`Avec beaucoup de machines, d'utilisateurs et de nouvelles tentatives, le plus dur est de rester correct quand quelque chose tombe en panne.`,steps:[{id:`cap-theorem-and-consistency-models`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,url:`/fr/learning-paths/system-design/cap-theorem-and-consistency-models/`,note:`La cohérence forte face à la cohérence à terme, et le compromis que fait chaque système distribué.`,minutes:30,title:`Le théorème CAP et les modèles de cohérence, expliqués`,kind:`Article`},{id:`prevent-overselling`,href:`/blog/system-design/prevent-overselling/`,url:`/fr/learning-paths/system-design/prevent-overselling/`,note:`Des milliers d'acheteurs, une dernière place\xA0: les mises à jour atomiques, les verrous et les versions.`,minutes:30,title:`Ne vendre le dernier billet qu'une seule fois`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/fr/learning-paths/system-design/idempotent-order-api/`,note:`Les nouvelles tentatives et les doubles clics\xA0: les clés d'idempotence et le pattern outbox.`,minutes:30,title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`,kind:`Article`}]},{title:`Les problèmes de conception classiques`,description:`Mettez tout en pratique sur les problèmes les plus posés en entretien. Essayez d'abord chacun sur papier, puis lisez la solution.`,steps:[{id:`url-shortener`,href:`/blog/system-design/url-shortener/`,url:`/fr/learning-paths/system-design/url-shortener/`,note:`Le premier problème classique\xA0: des codes uniques, un cache pour les liens populaires et des redirections rapides.`,minutes:40,title:`Concevoir un raccourcisseur d'URL`,kind:`Article`},{id:`notification-system`,href:`/blog/system-design/notification-system/`,url:`/fr/learning-paths/system-design/notification-system/`,note:`Une file par canal, des nouvelles tentatives sans doublons et des rafales de plusieurs millions de messages.`,minutes:40,title:`Concevoir un système de notifications`,kind:`Article`},{id:`news-feed`,href:`/blog/system-design/news-feed/`,url:`/fr/learning-paths/system-design/news-feed/`,note:`La diffusion (fan-out) à l'écriture ou à la lecture, et le problème des célébrités.`,minutes:40,title:`Concevoir un fil d'actualité`,kind:`Article`}]},{title:`Préparation aux entretiens`,description:`Dans un entretien de system design, le raisonnement compte plus que les boîtes du schéma. Entraînez-vous à expliquer vos choix à voix haute.`,steps:[{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/fr/learning-paths/system-design/how-to-approach-a-system-design-interview/`,note:`Un plan réutilisable pour 45 minutes\xA0: les besoins, les estimations, la conception, les points à approfondir et les compromis.`,minutes:30,title:`Comment aborder un entretien de system design`,kind:`Article`},{id:`system-design-interview-questions`,href:`/interview/system-design/`,url:`/fr/learning-paths/system-design/system-design-interview-questions/`,note:`Les questions les plus posées, avec des réponses courtes et longues. Répondez à chacune à voix haute avant de lire.`,minutes:120,title:`Questions d'entretien System design`,kind:`Interview questions`}]}]},stepId:`caching-without-stale-data`,html:`<p>La page produit d&#39;une boutique en ligne reçoit 5 000 requêtes par seconde, et la base de données derrière elle peine à suivre. Tout le monde est d&#39;accord : il faut ajouter un cache. La question de conception :</p>
<blockquote>
<p>Comment ajouter un cache pour que la page reste rapide, <strong>qu&#39;un prix modifié s&#39;affiche en quelques secondes</strong>, et que la base de données <strong>survive quand le cache est vide</strong> ?</p>
</blockquote>
<p>Ajouter un cache prend dix lignes. En ajouter un qui n&#39;affiche jamais un mauvais prix et n&#39;entraîne jamais la base de données dans sa chute demande un peu plus de réflexion. La vieille blague a sa raison d&#39;être : il n&#39;y a que deux choses difficiles en informatique, l&#39;invalidation de cache et le nommage.</p>
<h2 id="le-schema-de-base-le-cache-aside">Le schéma de base : le cache-aside</h2>
<p>Le schéma le plus courant est le <strong>cache-aside</strong>, aussi appelé lazy loading. L&#39;application regarde d&#39;abord dans le cache ; si la donnée n&#39;y est pas (un <em>miss</em>), elle lit la base de données et remplit le cache :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Product </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getProduct</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">long</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> key</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "product:"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> +</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    Product</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cached</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cache.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">get</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (cached </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> null</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cached; </span><span style="color:#6E7781;--shiki-dark:#8B949E">// trouvé (un hit) : aucune requête vers la base</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    Product</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> product</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">findById</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(id);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    cache.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key, product, Duration.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">ofMinutes</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">10</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> product;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Spring fait la même chose avec une seule annotation :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Cacheable</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">value</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "products"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">key</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "#id"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Product </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getProduct</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">long</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">findById</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(id);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Si 99 % des lectures trouvent leur réponse dans le cache, la base passe de 5 000 requêtes par seconde à 50. Le <strong>TTL</strong> (time to live, la durée de vie), ici 10 minutes, finit par faire disparaître chaque entrée : rien ne reste faux pour toujours.</p>
<p>Mais 10 minutes, c&#39;est bien trop long pour un prix. Quand le prix change, le cache doit le savoir.</p>
<h2 id="probleme-1-des-donnees-perimees-apres-une-mise-a-jour">Problème 1 : des données périmées après une mise à jour</h2>
<h3 id="supprimer-l-entree-ne-pas-la-mettre-a-jour">Supprimer l&#39;entrée, ne pas la mettre à jour</h3>
<p>Quand un produit change, il y a deux options : écrire la nouvelle valeur dans le cache, ou supprimer l&#39;entrée et laisser la prochaine lecture la remplir. <strong>Supprimez-la.</strong> La mettre à jour semble plus efficace, mais deux écritures simultanées peuvent se croiser :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Temps</th>
<th>Écriture A</th>
<th>Écriture B</th>
<th>Base</th>
<th>Cache</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Enregistre 10 dans la base</td>
<td></td>
<td>10</td>
<td>8</td>
</tr>
<tr>
<td>2</td>
<td></td>
<td>Enregistre 12 dans la base</td>
<td>12</td>
<td>8</td>
</tr>
<tr>
<td>3</td>
<td></td>
<td>Écrit 12 dans le cache</td>
<td>12</td>
<td>12</td>
</tr>
<tr>
<td>4</td>
<td>Écrit 10 dans le cache</td>
<td></td>
<td>12</td>
<td>10</td>
</tr>
</tbody></table>
</div>
<p>La base dit 12, le cache dit 10, et il reste faux jusqu&#39;à la fin du TTL. La suppression n&#39;a pas ce problème : quel que soit l&#39;ordre des suppressions, l&#39;entrée a disparu, et la lecture suivante charge la dernière valeur. Supprimer coûte aussi moins cher quand une entrée est construite à partir de plusieurs tables : pas besoin de la reconstruire à chaque écriture.</p>
<h3 id="mettre-a-jour-la-base-d-abord-supprimer-ensuite">Mettre à jour la base d&#39;abord, supprimer ensuite</h3>
<p>L&#39;ordre compte aussi. Si vous supprimez d&#39;abord, une lecture peut se glisser entre les deux :</p>
<ol>
<li>L&#39;écriture supprime l&#39;entrée du cache.</li>
<li>Une lecture ne trouve rien, lit l&#39;<strong>ancien</strong> prix dans la base et le met en cache.</li>
<li>L&#39;écriture enregistre le nouveau prix dans la base.</li>
</ol>
<p>Le cache contient maintenant l&#39;ancien prix, jusqu&#39;à la fin du TTL. Donc : <strong>enregistrez dans la base, puis supprimez l&#39;entrée du cache.</strong></p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Transactional</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> updatePrice</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">long</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id, BigDecimal price) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    products.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">updatePrice</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(id, price);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    events.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">publishEvent</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> PriceChanged</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(id));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// S'exécute une fois la transaction committée : aucune lecture ne peut</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// charger l'ancienne valeur à cause d'une transaction pas encore finie.</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">TransactionalEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">phase</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> TransactionPhase.AFTER_COMMIT)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> onPriceChanged</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(PriceChanged event) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    cache.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">delete</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"product:"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> +</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> event.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">productId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">());</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Supprimez <strong>après le commit</strong>. Si vous supprimez pendant la transaction, une lecture peut ne rien trouver dans le cache, lire l&#39;ancienne valeur committée et la mettre en cache avant le commit de votre transaction.</p>
<h3 id="la-race-condition-qui-reste">La race condition qui reste</h3>
<p>Même « mettre à jour, puis supprimer » laisse une race condition, rare. Une lecture ne trouve rien dans le cache et lit l&#39;ancien prix ; l&#39;écriture met à jour la base et supprime l&#39;entrée ; puis la lecture, qui était lente, écrit l&#39;ancien prix dans le cache. Il faut qu&#39;une lecture soit plus lente qu&#39;une écriture entière : c&#39;est rare, mais sous forte charge, cela arrive. Trois façons de s&#39;en protéger :</p>
<ul>
<li><strong>Garder un TTL quand même.</strong> Il limite la durée de toute erreur. C&#39;est pour cela qu&#39;on en met toujours un, même avec une invalidation parfaite.</li>
<li><strong>Supprimer deux fois.</strong> Supprimez juste après le commit, puis encore une fois environ une seconde plus tard, pour rattraper la lecture lente. C&#39;est peu coûteux et très utilisé.</li>
<li><strong>Invalider à partir du journal des modifications de la base.</strong> Un outil comme Debezium lit le flux des modifications de la base (change data capture) et supprime l&#39;entrée du cache à chaque modification committée, depuis un seul endroit, même pour les mises à jour faites en dehors de votre application. Cela demande plus d&#39;infrastructure, mais c&#39;est le plus fiable.</li>
</ul>
<h3 id="quand-plusieurs-serveurs-ont-chacun-leur-cache-local">Quand plusieurs serveurs ont chacun leur cache local</h3>
<p>Un cache dans la mémoire de chaque serveur (comme Caffeine) est encore plus rapide que Redis, mais une suppression sur un serveur laisse les autres périmés. Gardez un TTL local très court (quelques secondes), ou diffusez les invalidations à tous les serveurs, par exemple avec le pub/sub de Redis. Une organisation courante a deux niveaux : un petit cache local avec un TTL court, devant un Redis partagé.</p>
<h2 id="probleme-2-la-ruee-quand-une-entree-populaire-expire">Problème 2 : la ruée quand une entrée populaire expire</h2>
<p>Le produit le plus vendu de la page d&#39;accueil est dans le cache, lu 2 000 fois par seconde. Son entrée expire. Dans les quelques millisecondes qui suivent, des centaines de requêtes ne trouvent rien en même temps, et <strong>toutes</strong> interrogent la base pour le même produit. Si la requête est lente, d&#39;autres s&#39;empilent derrière. C&#39;est un <strong>cache stampede</strong> (une ruée), ou thundering herd.</p>
<p>Les solutions :</p>
<ul>
<li><strong>Laisser une seule requête reconstruire.</strong> Quand l&#39;entrée manque, essayez de prendre un verrou court dans Redis avec <code>SET lock:product:42 1 NX PX 5000</code>. La requête qui l&#39;obtient lit la base et remplit le cache ; les autres attendent quelques millisecondes et relisent le cache, ou reçoivent l&#39;ancienne valeur si vous l&#39;avez gardée.</li>
<li><strong>Regrouper les appels dans un serveur.</strong> Dans un même serveur, les lectures simultanées d&#39;une même clé absente peuvent partager un seul appel à la base. <code>get(key, loader)</code> de Caffeine le fait sans rien configurer.</li>
<li><strong>Servir l&#39;ancienne valeur pendant le rafraîchissement.</strong> Stockez la valeur avec une heure de « rafraîchissement », plus proche que sa vraie expiration. Passé cette heure, renvoyez tout de suite la valeur en cache et rafraîchissez-la en arrière-plan. Les utilisateurs n&#39;attendent jamais, et un seul rafraîchissement s&#39;exécute.</li>
<li><strong>Rafraîchir en avance, au hasard.</strong> Chaque lecture qui trouve une entrée proche de son expiration a une petite chance de la rafraîchir en avance, et cette chance augmente à mesure que l&#39;expiration approche. Les entrées populaires sont ainsi rafraîchies avant d&#39;expirer, par une seule requête, sans aucun verrou. C&#39;est l&#39;expiration anticipée probabiliste (probabilistic early expiration).</li>
</ul>
<h2 id="probleme-3-la-penetration-par-ce-qui-n-existe-pas">Problème 3 : la pénétration par ce qui n&#39;existe pas</h2>
<p>Un bot demande les produits <code>/products/999999901</code>, <code>/products/999999902</code>… Aucun n&#39;existe. Chercher un produit inexistant ne met rien en cache : <strong>chaque requête va donc jusqu&#39;à la base</strong>, et le cache ne protège rien.</p>
<ul>
<li><strong>Mettez aussi en cache le « introuvable »</strong>, avec un TTL court, par exemple une minute : c&#39;est un cache négatif.</li>
<li>Pour de très grands ensembles de clés possibles, placez un <strong>filtre de Bloom</strong> devant : une structure compacte qui répond « absent, c&#39;est sûr » ou « peut-être présent ». Chargez-y tous les identifiants de produits existants, et refusez ceux qu&#39;il n&#39;a jamais vus, sans requête vers la base.</li>
<li><strong>Validez les entrées</strong> et limitez le débit des clients qui demandent beaucoup de clés absentes.</li>
</ul>
<h2 id="probleme-4-l-avalanche-quand-tout-expire-en-meme-temps">Problème 4 : l&#39;avalanche quand tout expire en même temps</h2>
<p>Deux catastrophes voisines :</p>
<ul>
<li><strong>Beaucoup d&#39;entrées expirent au même moment.</strong> Vous avez chargé tout le catalogue à 3 h avec un TTL d&#39;une heure : à 4 h, tout expire ensemble, et la base prend toute la charge d&#39;un coup.</li>
<li><strong>Le cache redémarre vide</strong>, ou le cluster de cache tombe. Plus aucune requête ne trouve sa réponse dans le cache.</li>
</ul>
<p>Les solutions :</p>
<ul>
<li><strong>Ajouter du jitter aux TTL</strong>, c&#39;est-à-dire une part de hasard. Au lieu de 60 minutes exactement, prenez 60 minutes plus ou moins 10 % au hasard. Les expirations s&#39;étalent.</li>
<li><strong>Préchauffer le cache</strong> avant d&#39;envoyer du trafic à un nouveau nœud : chargez d&#39;abord les clés les plus populaires.</li>
<li><strong>Protéger la base.</strong> Limitez le nombre de requêtes qui peuvent l&#39;atteindre en même temps (limite du pool de connexions, bulkhead ou circuit breaker) : un cache froid ralentit alors les requêtes au lieu de faire tomber la base.</li>
<li><strong>Rendre le cache hautement disponible :</strong> des réplicas Redis avec bascule automatique, pour que la perte d&#39;un nœud ne vide pas le cache.</li>
</ul>
<h2 id="d-autres-schemas-qu-on-peut-vous-demander">D&#39;autres schémas qu&#39;on peut vous demander</h2>
<ul>
<li><strong>Read-through :</strong> comme le cache-aside, mais c&#39;est le cache lui-même qui charge les entrées manquantes depuis la base. L&#39;application ne parle qu&#39;au cache.</li>
<li><strong>Write-through :</strong> chaque écriture va dans le cache et dans la base en même temps. Les lectures sont toujours à jour, mais chaque écriture est plus lente, et la race condition entre deux écritures revient.</li>
<li><strong>Write-behind :</strong> les écritures vont dans le cache, puis sont enregistrées plus tard dans la base, par lots. Les écritures sont très rapides, mais des données sont perdues si le cache plante avant de les enregistrer. Très bien pour des compteurs de vues, pas pour des commandes.</li>
<li><strong>Cache HTTP et CDN :</strong> pour les pages publiques, les en-têtes <code>Cache-Control</code> laissent les navigateurs et un CDN garder les réponses près des utilisateurs, avant même qu&#39;elles n&#39;atteignent vos serveurs. Les mêmes règles s&#39;appliquent : un <code>max-age</code> court, ou un moyen de purger à chaque changement.</li>
</ul>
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
<td>Un prix change</td>
<td>L&#39;entrée est supprimée après le commit ; la lecture suivante la charge</td>
<td>Le nouveau prix, en quelques millisecondes</td>
</tr>
<tr>
<td>Deux écritures en même temps</td>
<td>Les deux suppriment au lieu d&#39;écrire des valeurs</td>
<td>Aucune ancienne valeur n&#39;en écrase une nouvelle</td>
</tr>
<tr>
<td>Une lecture lente met une ancienne valeur</td>
<td>Une seconde suppression, différée, et le TTL la retirent</td>
<td>Périmé pendant une seconde, au pire</td>
</tr>
<tr>
<td>Une entrée populaire expire</td>
<td>Une requête la reconstruit ; les autres attendent ou reçoivent l&#39;ancienne valeur</td>
<td>Une requête vers la base, pas des centaines</td>
</tr>
<tr>
<td>Un bot demande des produits inexistants</td>
<td>« Introuvable » est mis en cache brièvement, ou un filtre de Bloom les refuse</td>
<td>La base n&#39;est pas touchée</td>
</tr>
<tr>
<td>Beaucoup d&#39;entrées expirent ensemble</td>
<td>Les TTL ont du jitter, donc cela n&#39;arrive pas</td>
<td>La charge reste étalée</td>
</tr>
<tr>
<td>Le cache redémarre vide</td>
<td>Il est préchauffé d&#39;abord, et une limite protège la base</td>
<td>Plus lent pendant un moment, mais pas en panne</td>
</tr>
</tbody></table>
</div>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Utilisez le <strong>cache-aside</strong> : lisez dans le cache ; si la donnée manque, lisez la base et remplissez le cache, toujours avec un <strong>TTL</strong>.</li>
<li>À chaque changement, <strong>mettez à jour la base, puis supprimez</strong> l&#39;entrée du cache, après le commit. Supprimez, ne mettez pas à jour.</li>
<li>Comblez la faille restante avec une <strong>seconde suppression différée</strong>, ou invalidez à partir du <strong>journal des modifications</strong> de la base.</li>
<li>Évitez les <strong>stampedes</strong> en laissant une seule requête reconstruire l&#39;entrée, ou servez l&#39;ancienne valeur pendant le rafraîchissement.</li>
<li>Mettez en cache les résultats <strong>« introuvable »</strong> et filtrez les clés impossibles, pour que les éléments absents ne contournent pas le cache.</li>
<li>Ajoutez du <strong>jitter</strong> aux TTL, préchauffez les nouveaux caches et <strong>limitez</strong> la charge qui peut atteindre la base.</li>
</ol>
`,headings:[{id:`le-schema-de-base-le-cache-aside`,text:`Le schéma de base : le cache-aside`},{id:`probleme-1-des-donnees-perimees-apres-une-mise-a-jour`,text:`Problème 1 : des données périmées après une mise à jour`},{id:`probleme-2-la-ruee-quand-une-entree-populaire-expire`,text:`Problème 2 : la ruée quand une entrée populaire expire`},{id:`probleme-3-la-penetration-par-ce-qui-n-existe-pas`,text:`Problème 3 : la pénétration par ce qui n'existe pas`},{id:`probleme-4-l-avalanche-quand-tout-expire-en-meme-temps`,text:`Problème 4 : l'avalanche quand tout expire en même temps`},{id:`d-autres-schemas-qu-on-peut-vous-demander`,text:`D'autres schémas qu'on peut vous demander`},{id:`chaque-panne-et-ce-qui-se-passe`,text:`Chaque panne, et ce qui se passe`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],article:{urlPath:`/fr/blog/system-design/caching-without-stale-data/`,date:`2026-12-21`}})})}));