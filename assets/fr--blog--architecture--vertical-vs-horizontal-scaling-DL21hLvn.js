import{j as e,t}from"./LoaderHider-Dg2G0-y9.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BL_LHEF-.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`La montée en charge expliquée\xA0: verticale ou horizontale, et serveurs sans état`,description:`Votre application ralentit sous la charge. Faut-il un plus gros serveur ou plus de serveurs ? Découvrez la montée en charge verticale et horizontale, pourquoi des serveurs sans état la rendent facile, et où mettre les sessions et les fichiers à la place.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/vertical-vs-horizontal-scaling/`,html:`<p>Votre application marche bien avec 100 utilisateurs. À 10 000, les pages ralentissent et le CPU reste à 100 %. Il y a deux façons d&#39;encaisser plus de charge, et une règle de conception qui rend la meilleure des deux possible.</p>
<h2 id="montee-en-charge-verticale-une-plus-grosse-machine">Montée en charge verticale\xA0: une plus grosse machine</h2>
<p><strong>Scaler verticalement</strong> (scale up), c&#39;est donner au serveur plus de CPU, plus de mémoire ou des disques plus rapides.</p>
<ul>
<li><strong>Simple :</strong> aucun changement de code, souvent juste un redémarrage sur une instance plus grande.</li>
<li><strong>Limitée :</strong> la plus grosse machine du marché a un plafond, et le prix monte plus vite que la puissance.</li>
<li><strong>Fragile :</strong> c&#39;est toujours une seule machine. Quand elle tombe ou redémarre pour une mise à jour, tout est coupé.</li>
</ul>
<p>La montée en charge verticale est une bonne première étape, et souvent la bonne pour les bases de données, difficiles à découper. Mais elle ne vous mène pas loin.</p>
<h2 id="montee-en-charge-horizontale-plus-de-machines">Montée en charge horizontale\xA0: plus de machines</h2>
<p><strong>Scaler horizontalement</strong> (scale out), c&#39;est faire tourner plusieurs copies du serveur derrière un load balancer (répartiteur de charge), qui répartit les requêtes entre elles.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>                  ┌─ serveur 1</span></span>
<span class="line"><span>utilisateurs ─ LB ┼─ serveur 2</span></span>
<span class="line"><span>                  └─ serveur 3</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li><strong>Presque pas de plafond :</strong> besoin de plus de capacité ? Ajoutez des serveurs.</li>
<li><strong>Résiliente :</strong> si un serveur meurt, les autres continuent de répondre.</li>
<li><strong>Élastique :</strong> dans le cloud, l&#39;auto scaling ajoute des serveurs aux heures de pointe et les retire la nuit.</li>
</ul>
<p>Le piège : ça ne marche que si n&#39;importe quel serveur peut répondre à n&#39;importe quelle requête. C&#39;est ce que veut dire « sans état » (stateless).</p>
<h2 id="les-serveurs-sans-etat">Les serveurs sans état</h2>
<p>Un serveur <strong>avec état</strong> (stateful) garde quelque chose sur l&#39;utilisateur dans sa propre mémoire ou sur son disque : une session de connexion, un panier, un fichier envoyé. La requête suivante doit revenir sur le même serveur, sinon ces données manquent.</p>
<p>Un serveur <strong>sans état</strong> (stateless) ne garde rien entre deux requêtes. Tout ce dont il a besoin arrive avec la requête ou vient d&#39;un stockage partagé. Alors :</p>
<ul>
<li>le load balancer peut envoyer chaque requête n&#39;importe où,</li>
<li>on peut ajouter, redémarrer ou retirer un serveur à tout moment,</li>
<li>un crash ne fait perdre que les requêtes en cours.</li>
</ul>
<h3 id="ou-va-l-etat-a-la-place">Où va l&#39;état à la place</h3>
<div data-table-scroll><table>
<thead>
<tr>
<th>État</th>
<th>Avec état (à éviter)</th>
<th>Sans état (à préférer)</th>
</tr>
</thead>
<tbody><tr>
<td>Session</td>
<td>Dans la mémoire du serveur</td>
<td>Dans Redis, ou un jeton signé (comme un JWT)</td>
</tr>
<tr>
<td>Panier</td>
<td>Dans la mémoire du serveur</td>
<td>Dans la base de données ou Redis</td>
</tr>
<tr>
<td>Fichiers envoyés</td>
<td>Sur le disque du serveur</td>
<td>Dans un stockage objet, comme S3</td>
</tr>
<tr>
<td>Cache</td>
<td>Seulement en mémoire locale</td>
<td>Un cache partagé (Redis), le cache local en plus</td>
</tr>
<tr>
<td>Tâches planifiées</td>
<td>Un minuteur dans chaque serveur</td>
<td>Une file de tâches, ou un seul planificateur</td>
</tr>
</tbody></table>
</div>
<h3 id="et-les-sticky-sessions">Et les sticky sessions\xA0?</h3>
<p>Un load balancer peut renvoyer chaque utilisateur vers le même serveur (« sticky sessions »). C&#39;est une solution rapide pour une application avec état, mais elle ramène les problèmes : une charge mal répartie, et des sessions perdues quand ce serveur meurt. Voyez-la comme un pansement, pas comme une conception.</p>
<h2 id="la-ou-ca-se-complique-les-donnees">Là où ça se complique\xA0: les données</h2>
<p>Les serveurs sans état montent facilement en charge parce qu&#39;ils poussent l&#39;état ailleurs, en général dans la base de données. La base devient donc le goulot d&#39;étranglement. Les outils suivants sont :</p>
<ol>
<li><strong>Le cache</strong> des lectures fréquentes en mémoire.</li>
<li><strong>Les réplicas en lecture</strong>, qui servent les lectures pendant qu&#39;un seul primaire reçoit les écritures.</li>
<li><strong>Le sharding</strong>, qui découpe les données sur plusieurs bases.</li>
</ol>
<p>Chacun est plus complexe que le précédent : utilisez-les dans cet ordre, et seulement quand les chiffres disent que vous en avez besoin.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>La montée en charge verticale (une plus grosse machine) est simple mais limitée, et reste un point de défaillance unique.</li>
<li>La montée en charge horizontale (plus de machines derrière un load balancer) n&#39;a presque pas de plafond et survit aux pannes.</li>
<li>La montée en charge horizontale demande des serveurs sans état : pas de sessions, de paniers ni de fichiers gardés sur un seul serveur.</li>
<li>Mettez l&#39;état dans des stockages partagés : Redis, la base de données, le stockage objet.</li>
<li>Après les serveurs, c&#39;est la base de données qui bloque : le cache, puis les réplicas, puis les shards.</li>
</ol>
`,headings:[{id:`montee-en-charge-verticale-une-plus-grosse-machine`,text:`Montée en charge verticale\xA0: une plus grosse machine`},{id:`montee-en-charge-horizontale-plus-de-machines`,text:`Montée en charge horizontale\xA0: plus de machines`},{id:`les-serveurs-sans-etat`,text:`Les serveurs sans état`},{id:`la-ou-ca-se-complique-les-donnees`,text:`Là où ça se complique\xA0: les données`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Latence, débit et les chiffres que tout développeur devrait connaître`,description:`La vraie vitesse de la mémoire, des disques et du réseau, la différence entre latence et débit, et comment estimer la charge d'un système sur un coin de table avant de le concevoir.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/latency-numbers-every-engineer-should-know/`},{title:`Le load balancer expliqué`,description:`Comment un load balancer répartit le trafic entre plusieurs serveurs. Round robin, least connections et hachage, health checks, couche 4 ou couche 7, terminaison TLS, et comment éviter que le load balancer devienne le point de défaillance unique.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/load-balancers-explained/`},{title:`Le théorème CAP et les modèles de cohérence, expliqués`,description:`Ce que dit vraiment le théorème CAP, pourquoi « choisir deux sur trois » est trompeur, et les modèles de cohérence entre lesquels vous choisirez vraiment, de la cohérence forte à la cohérence à terme, avec PACELC.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/cap-theorem-and-consistency-models/`},{title:`Monolithe ou microservices\xA0: comment choisir, avec des exemples Spring Boot`,description:`Ce que coûtent vraiment les microservices, quand un monolithe est le meilleur choix, et comment un monolithe modulaire vous donne l'essentiel des avantages. Propriété des données, pannes réseau, sagas, timeouts et circuit breakers, et comment découper un monolithe sans risque.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/monolith-vs-microservices/`}],relatedPages:[]},learningPaths:[{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/architecture/vertical-vs-horizontal-scaling/`,stepNumber:3,stepCount:22,stageNumber:1,stageTitle:`Les fondations`,previous:{href:`/fr/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,title:`Latence, débit et les chiffres que tout développeur devrait connaître`},next:{href:`/fr/learning-paths/system-design/rest-api-design-best-practices/`,title:`10 règles pour concevoir une API REST qui vieillit bien`}}]})})}));