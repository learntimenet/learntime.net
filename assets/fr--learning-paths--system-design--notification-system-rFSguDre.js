import{j as e,t}from"./LoaderHider-D6mFFCH-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-CKZ5NUFt.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`system-design`,name:`la conception de systèmes`,description:`Un parcours pas à pas pour apprendre la conception de systèmes (system design)\xA0: le trajet des requêtes, la montée en charge, les bases de données, le cache et les files de messages, la cohérence, puis des problèmes de conception classiques et la préparation aux entretiens.`,keywords:`apprendre le system design, conception de systèmes, roadmap system design, parcours system design, préparation entretien system design, comment apprendre le system design, systèmes distribués pour débutants, architecture backend`,level:`Intermediate`,prerequisites:`savoir créer une petite application web avec une base de données.`,accentClassName:`bg-emerald-500`,stages:[{title:`Les fondations`,description:`Toute conception part de la requête d'un utilisateur et de quelques chiffres. Connaissez chaque étape, et ce qui est rapide ou lent.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/fr/learning-paths/system-design/what-happens-when-you-type-a-url/`,note:`DNS, TCP, TLS et HTTP\xA0: tout le trajet d'une requête, la base de toute conception.`,minutes:20,title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`,kind:`Article`},{id:`latency-numbers-every-engineer-should-know`,href:`/blog/architecture/latency-numbers-every-engineer-should-know/`,url:`/fr/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,note:`Les vitesses de la mémoire, du disque et du réseau, et comment estimer une charge en quelques calculs rapides.`,minutes:30,title:`Latence, débit et les chiffres que tout développeur devrait connaître`,kind:`Article`},{id:`vertical-vs-horizontal-scaling`,href:`/blog/architecture/vertical-vs-horizontal-scaling/`,url:`/fr/learning-paths/system-design/vertical-vs-horizontal-scaling/`,note:`Des machines plus grosses ou plus de machines, et pourquoi les serveurs ne devraient garder aucun état.`,minutes:30,title:`La montée en charge expliquée\xA0: verticale ou horizontale, et serveurs sans état`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/fr/learning-paths/system-design/rest-api-design-best-practices/`,note:`L'API est le contrat de votre système\xA0: les URL, les codes de statut, les erreurs et la pagination.`,minutes:20,title:`10 règles pour concevoir une API REST qui vieillit bien`,kind:`Article`}]},{title:`Les données`,description:`La plupart des systèmes sont lents ou faux à cause de leurs données. Apprenez à les stocker, à les retrouver vite et à les répartir sur plusieurs machines.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/fr/learning-paths/system-design/sql-vs-nosql/`,note:`Les bases relationnelles, orientées documents, clé-valeur et orientées colonnes, et les points forts de chacune.`,minutes:30,title:`SQL ou NoSQL\xA0: comment choisir sa base de données`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/fr/learning-paths/system-design/database-indexes-explained/`,note:`Comment un index remplace un parcours complet par une recherche rapide, et ce qu'il coûte à l'écriture.`,minutes:30,title:`Les index de base de données expliqués`,kind:`Article`},{id:`replication-and-sharding-explained`,href:`/blog/databases/replication-and-sharding-explained/`,url:`/fr/learning-paths/system-design/replication-and-sharding-explained/`,note:`Des copies pour la lecture et la sécurité, des partitions pour la taille, et les problèmes que les deux apportent.`,minutes:45,title:`La réplication et le sharding expliqués`,kind:`Article`},{id:`scale-database-vertically-or-horizontally`,href:`/blog/databases/scale-database-vertically-or-horizontally/`,url:`/fr/learning-paths/system-design/scale-database-vertically-or-horizontally/`,note:`Faites la synthèse\xA0: quand une machine plus grosse suffit, et quand il faut répartir la charge sur plusieurs.`,minutes:20,title:`Base de données\xA0: monter en charge verticalement ou horizontalement\xA0?`,kind:`Article`},{id:`databases-jpa-interview-questions`,href:`/interview/databases-jpa/`,url:`/fr/learning-paths/system-design/databases-jpa-interview-questions/`,note:`Les transactions, les niveaux d'isolation et les index, avec des réponses claires.`,minutes:45,title:`Questions d'entretien Bases de données et JPA`,kind:`Interview questions`}]},{title:`Les briques de base`,description:`Les load balancers, les caches, les files de messages et les limites de débit apparaissent dans presque toutes les conceptions. Apprenez ce que chacun résout et ce qu'il coûte.`,steps:[{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/fr/learning-paths/system-design/load-balancers-explained/`,note:`Répartissez le trafic entre des serveurs\xA0: les algorithmes, les health checks, et la couche 4 face à la couche 7.`,minutes:30,title:`Le load balancer expliqué`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/fr/learning-paths/system-design/http-caching-explained/`,note:`Le cache du navigateur et du CDN\xA0: la requête la moins chère est celle qui n'atteint jamais votre serveur.`,minutes:20,title:`Le cache HTTP expliqué avec Cache-Control et ETag`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/fr/learning-paths/system-design/caching-without-stale-data/`,note:`Le cache-aside, l'invalidation, et comment empêcher un cache stampede (ruée) de mettre la base de données à genoux.`,minutes:30,title:`Ajouter un cache sans servir de données périmées`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/fr/learning-paths/system-design/message-queues-explained/`,note:`Découplez les services et absorbez les rafales\xA0: les files, les topics, les groupes de consommateurs et les garanties de livraison.`,minutes:45,title:`Files de messages et event streaming expliqués`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/fr/learning-paths/system-design/rate-limiter/`,note:`Les fenêtres fixes, les fenêtres glissantes et les token buckets, construits sur Redis.`,minutes:30,title:`Concevoir un rate limiter pour une API`,kind:`Article`}]},{title:`Cohérence et fiabilité`,description:`Avec beaucoup de machines, d'utilisateurs et de nouvelles tentatives, le plus dur est de rester correct quand quelque chose tombe en panne.`,steps:[{id:`cap-theorem-and-consistency-models`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,url:`/fr/learning-paths/system-design/cap-theorem-and-consistency-models/`,note:`La cohérence forte face à la cohérence à terme, et le compromis que fait chaque système distribué.`,minutes:30,title:`Le théorème CAP et les modèles de cohérence, expliqués`,kind:`Article`},{id:`prevent-overselling`,href:`/blog/system-design/prevent-overselling/`,url:`/fr/learning-paths/system-design/prevent-overselling/`,note:`Des milliers d'acheteurs, une dernière place\xA0: les mises à jour atomiques, les verrous et les versions.`,minutes:30,title:`Ne vendre le dernier billet qu'une seule fois`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/fr/learning-paths/system-design/idempotent-order-api/`,note:`Les nouvelles tentatives et les doubles clics\xA0: les clés d'idempotence et le pattern outbox.`,minutes:30,title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`,kind:`Article`}]},{title:`Les problèmes de conception classiques`,description:`Mettez tout en pratique sur les problèmes les plus posés en entretien. Essayez d'abord chacun sur papier, puis lisez la solution.`,steps:[{id:`url-shortener`,href:`/blog/system-design/url-shortener/`,url:`/fr/learning-paths/system-design/url-shortener/`,note:`Le premier problème classique\xA0: des codes uniques, un cache pour les liens populaires et des redirections rapides.`,minutes:40,title:`Concevoir un raccourcisseur d'URL`,kind:`Article`},{id:`notification-system`,href:`/blog/system-design/notification-system/`,url:`/fr/learning-paths/system-design/notification-system/`,note:`Une file par canal, des nouvelles tentatives sans doublons et des rafales de plusieurs millions de messages.`,minutes:40,title:`Concevoir un système de notifications`,kind:`Article`},{id:`news-feed`,href:`/blog/system-design/news-feed/`,url:`/fr/learning-paths/system-design/news-feed/`,note:`La diffusion (fan-out) à l'écriture ou à la lecture, et le problème des célébrités.`,minutes:40,title:`Concevoir un fil d'actualité`,kind:`Article`}]},{title:`Préparation aux entretiens`,description:`Dans un entretien de system design, le raisonnement compte plus que les boîtes du schéma. Entraînez-vous à expliquer vos choix à voix haute.`,steps:[{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/fr/learning-paths/system-design/how-to-approach-a-system-design-interview/`,note:`Un plan réutilisable pour 45 minutes\xA0: les besoins, les estimations, la conception, les points à approfondir et les compromis.`,minutes:30,title:`Comment aborder un entretien de system design`,kind:`Article`},{id:`system-design-interview-questions`,href:`/interview/system-design/`,url:`/fr/learning-paths/system-design/system-design-interview-questions/`,note:`Les questions les plus posées, avec des réponses courtes et longues. Répondez à chacune à voix haute avant de lire.`,minutes:120,title:`Questions d'entretien System design`,kind:`Interview questions`}]}]},stepId:`notification-system`,html:`<p>Une question de conception qui teste les files, les nouvelles tentatives et les bonnes manières :</p>
<blockquote>
<p>Beaucoup de services de votre entreprise doivent prévenir les utilisateurs : « Votre commande est expédiée », « Nouvelle connexion depuis Chrome », « Les soldes commencent ». Concevez un seul système qui envoie des <strong>notifications push, des e-mails et des SMS</strong> pour tous. Environ <strong>50 millions de notifications par jour</strong>, avec des pics marketing vers <strong>10 millions d&#39;utilisateurs</strong> d&#39;un coup.</p>
</blockquote>
<h2 id="les-chiffres-d-abord">Les chiffres d&#39;abord</h2>
<ul>
<li>50 millions par jour, cela fait environ <strong>600 par seconde</strong> en moyenne.</li>
<li>Un pic marketing de 10 millions en quelques minutes, ce sont <strong>des dizaines de milliers par seconde</strong>.</li>
<li>Ce sont les fournisseurs qui fixent les vraies limites : les services push, les fournisseurs d&#39;e-mails et les passerelles SMS n&#39;acceptent chacun qu&#39;un certain nombre de requêtes par seconde, et chaque SMS coûte de l&#39;argent.</li>
</ul>
<p>Le système doit donc absorber les pics et envoyer au rythme que chaque fournisseur autorise.</p>
<h2 id="la-version-naive">La version naïve</h2>
<p>Chaque service appelle directement le fournisseur d&#39;e-mails ou de push, dans sa propre requête :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> ship_order</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(order):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    mark_as_shipped(order)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    email_provider.send(order.customer.email, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Votre commande est expédiée"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Cela casse vite :</p>
<ul>
<li><strong>Un fournisseur lent ralentit le service des commandes.</strong> Si l&#39;appel pour l&#39;e-mail reste bloqué, l&#39;expédition de la commande aussi.</li>
<li><strong>Un appel raté est perdu.</strong> Personne ne le relance.</li>
<li><strong>Aucune règle commune.</strong> Chaque équipe doit gérer à nouveau les désabonnements, les heures calmes et les modèles de messages, à sa façon.</li>
<li><strong>Aucune limite.</strong> Un script marketing peut envoyer dix messages à un utilisateur en une heure.</li>
</ul>
<h2 id="la-conception">La conception</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Services → API de notification → Files (push / e-mail / SMS) → Workers par canal → Fournisseurs</span></span>
<span class="line"><span>                    ↓</span></span>
<span class="line"><span>       Préférences, modèles, limites</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ol>
<li><strong>Les services appellent une seule API</strong>, avec un utilisateur, un type de notification et des données : <code>{ userId, type: &quot;order_shipped&quot;, data: { orderId } }</code>.</li>
<li><strong>L&#39;API applique les règles :</strong> ce type est-il activé pour cet utilisateur et ce canal ? Sommes-nous dans ses heures calmes ? A-t-il déjà trop reçu aujourd&#39;hui ? Puis elle génère le message à partir du modèle, dans la langue de l&#39;utilisateur.</li>
<li><strong>Elle place un message par canal dans une file</strong> et répond tout de suite. Le service appelant a terminé.</li>
<li><strong>Des workers par canal</strong> lisent leur file et appellent le fournisseur. Chaque tentative met à jour le statut de la notification.</li>
</ol>
<p>La file découple les services des fournisseurs : les pics attendent dans la file, et une passerelle SMS lente ne ralentit que les SMS.</p>
<h2 id="reessayer-sans-doublons">Réessayer sans doublons</h2>
<p>Les fournisseurs échouent et ne répondent pas toujours à temps. Les workers réessaient avec un <strong>backoff exponentiel</strong> : après 1 seconde, puis 2, 4, 8… jusqu&#39;à une limite. Après la dernière tentative, le message va dans une <strong>dead-letter queue</strong> (une file des messages en échec), où quelqu&#39;un pourra l&#39;examiner.</p>
<p>Un timeout est délicat : le fournisseur a peut-être envoyé le message avant la coupure de la connexion. Réessayer pourrait l&#39;envoyer deux fois. Deux défenses :</p>
<ul>
<li>Donnez à chaque notification une <strong>clé d&#39;idempotence</strong>, et passez-la aux fournisseurs qui en acceptent une.</li>
<li>Enregistrez ce qui a été envoyé, et ignorez une notification dont la clé est déjà marquée comme livrée.</li>
</ul>
<p>Une livraison exactement une fois est impossible de bout en bout. Le but est donc <strong>au moins une fois, avec dédoublonnage</strong> pour les messages qui comptent.</p>
<h2 id="les-priorites">Les priorités</h2>
<p>Une réinitialisation de mot de passe ne doit pas attendre derrière 10 millions d&#39;annonces de soldes. Utilisez des files séparées, ou des niveaux de priorité, pour :</p>
<ul>
<li>Les messages <strong>transactionnels</strong> : réinitialisations de mot de passe, alertes de sécurité, reçus. Petit volume, envoyés en premier.</li>
<li>Les messages <strong>marketing</strong> : campagnes et newsletters. Volume énorme, envoyés à un rythme régulier.</li>
</ul>
<h2 id="respecter-les-utilisateurs">Respecter les utilisateurs</h2>
<ul>
<li><strong>Des préférences</strong> par type et par canal : quelqu&#39;un peut vouloir le suivi de ses commandes par push, mais jamais par SMS.</li>
<li><strong>Des heures calmes</strong> dans le fuseau horaire de l&#39;utilisateur, sauf pour les alertes de sécurité urgentes.</li>
<li><strong>Des plafonds de fréquence :</strong> quelques messages marketing par jour au maximum.</li>
<li><strong>Des résumés :</strong> regroupez beaucoup d&#39;événements semblables, comme dix nouveaux commentaires, dans une seule notification.</li>
<li><strong>Des liens de désabonnement</strong> dans chaque e-mail, comme la loi l&#39;exige dans beaucoup de pays.</li>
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
<td>Le fournisseur d&#39;e-mails est en panne</td>
<td>Les workers d&#39;e-mail réessaient avec un backoff</td>
<td>E-mails en retard, push et SMS non touchés</td>
</tr>
<tr>
<td>Un worker plante pendant un envoi</td>
<td>La file donne le message à un autre worker</td>
<td>Peut-être envoyé deux fois ; la clé le dédoublonne</td>
</tr>
<tr>
<td>Un pic de 10 millions d&#39;utilisateurs arrive</td>
<td>Les messages attendent dans la file marketing</td>
<td>Envoyés en quelques minutes ; les transactionnels passent d&#39;abord</td>
</tr>
<tr>
<td>Le jeton d&#39;un appareil a expiré</td>
<td>Le fournisseur push le refuse</td>
<td>Supprimer le jeton ; ne plus rien lui envoyer</td>
</tr>
<tr>
<td>Un bug envoie deux fois la même campagne</td>
<td>La clé d&#39;idempotence correspond au premier envoi</td>
<td>La répétition est ignorée</td>
</tr>
</tbody></table>
</div>
<h2 id="les-details-que-demandent-les-recruteurs">Les détails que demandent les recruteurs</h2>
<ul>
<li><strong>La planification.</strong> « Envoyer à 9 h, heure locale » veut dire stocker l&#39;heure d&#39;envoi de chaque utilisateur, et ne placer les messages dans la file qu&#39;au moment voulu.</li>
<li><strong>Le suivi.</strong> Enregistrez les messages envoyés, livrés, ouverts et cliqués, grâce aux callbacks des fournisseurs et aux liens de suivi, pour mesurer les campagnes.</li>
<li><strong>Les modèles.</strong> Versionnez-les, avec un aperçu, pour repérer une faute de frappe avant que 10 millions de personnes la voient.</li>
<li><strong>Plusieurs fournisseurs.</strong> Un deuxième fournisseur d&#39;e-mails ou de SMS sert de secours quand le premier tombe.</li>
</ul>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Placez une seule API de notification devant tous les services, pour que les règles vivent à un seul endroit.</li>
<li>Vérifiez les préférences, les heures calmes et les plafonds, puis générez le message à partir du modèle.</li>
<li>Mettez un message par canal en file, et répondez immédiatement.</li>
<li>Envoyez avec des workers par canal, au rythme de chaque fournisseur.</li>
<li>Réessayez avec un backoff et une dead-letter queue ; dédoublonnez avec des clés d&#39;idempotence.</li>
<li>Faites passer les messages transactionnels avant les messages marketing.</li>
</ol>
`,headings:[{id:`les-chiffres-d-abord`,text:`Les chiffres d'abord`},{id:`la-version-naive`,text:`La version naïve`},{id:`la-conception`,text:`La conception`},{id:`reessayer-sans-doublons`,text:`Réessayer sans doublons`},{id:`les-priorites`,text:`Les priorités`},{id:`respecter-les-utilisateurs`,text:`Respecter les utilisateurs`},{id:`chaque-panne-et-ce-qui-se-passe`,text:`Chaque panne, et ce qui se passe`},{id:`les-details-que-demandent-les-recruteurs`,text:`Les détails que demandent les recruteurs`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],article:{urlPath:`/fr/blog/system-design/notification-system/`,date:`2026-12-21`}})})}));