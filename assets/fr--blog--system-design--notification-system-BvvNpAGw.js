import{j as e,t}from"./LoaderHider-h-aMd2nE.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BDtRJUDo.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Concevoir un système de notifications`,description:`Envoyez des notifications push, des e-mails et des SMS pour tous les services d'une entreprise, de façon fiable et sans spammer. Une file par canal, nouvelles tentatives sans doublons, préférences des utilisateurs, pics de plusieurs millions et priorités.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/notification-system/`,html:`<p>Une question de conception qui teste les files, les nouvelles tentatives et les bonnes manières :</p>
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
`,headings:[{id:`les-chiffres-d-abord`,text:`Les chiffres d'abord`},{id:`la-version-naive`,text:`La version naïve`},{id:`la-conception`,text:`La conception`},{id:`reessayer-sans-doublons`,text:`Réessayer sans doublons`},{id:`les-priorites`,text:`Les priorités`},{id:`respecter-les-utilisateurs`,text:`Respecter les utilisateurs`},{id:`chaque-panne-et-ce-qui-se-passe`,text:`Chaque panne, et ce qui se passe`},{id:`les-details-que-demandent-les-recruteurs`,text:`Les détails que demandent les recruteurs`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`,description:`Un client réessaie, un utilisateur double-clique, un serveur plante à mi-chemin. Apprenez à concevoir un endpoint qui crée quand même une seule commande et envoie un seul e-mail, avec les clés d'idempotence et le pattern outbox.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/idempotent-order-api/`},{title:`Concevoir une messagerie comme WhatsApp`,description:`Concevez un chat en temps réel, à deux ou en groupe, pour des centaines de millions d'utilisateurs. Gateways WebSocket, ordre des messages, accusés de réception, utilisateurs hors ligne, diffusion aux groupes, présence et plusieurs appareils.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/chat-system/`},{title:`Ne vendre le dernier billet qu'une seule fois`,description:`Des milliers de personnes veulent acheter les dernières places au même moment. Apprenez à ne jamais vendre plus que votre stock, avec les mises à jour atomiques, les verrous, les versions et les contraintes d'unicité, et à réserver une place pendant le paiement.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/prevent-overselling/`},{title:`Shard Manager d'Uber\xA0: équilibrer la charge, pas le nombre de shards`,description:`Donner le même nombre de shards à chaque serveur ne leur donne pas la même charge. Les limites du hachage cohérent, ce que fait un shard manager à la place, et comment celui d'Uber, open source, a réduit le CPU des hôtes les plus chargés et la taille du parc.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/uber-shard-manager/`}],relatedPages:[]},learningPaths:[{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/system-design/notification-system/`,stepNumber:19,stepCount:22,stageNumber:5,stageTitle:`Les problèmes de conception classiques`,previous:{href:`/fr/learning-paths/system-design/url-shortener/`,title:`Concevoir un raccourcisseur d'URL`},next:{href:`/fr/learning-paths/system-design/news-feed/`,title:`Concevoir un fil d'actualité`}}]})})}));