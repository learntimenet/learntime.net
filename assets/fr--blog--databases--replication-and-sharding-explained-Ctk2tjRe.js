import{j as e,t}from"./LoaderHider-BvKMzJAP.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C9r6rQ2R.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`La réplication et le sharding expliqués`,description:`Des copies pour la sécurité et les lectures, des partitions pour la taille. Comment marche la réplication d'une base de données, ce que casse le retard de réplication, comment choisir une clé de sharding, et les problèmes qu'apporte le sharding.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/replication-and-sharding-explained/`,html:`<p>Un seul serveur de base de données finit par ne plus suffire : trop de lectures, trop de données, ou trop de risques s&#39;il tombe. Il y a deux réponses, et elles résolvent des problèmes différents. La <strong>réplication</strong> copie les mêmes données sur plusieurs machines. Le <strong>sharding</strong> découpe les données pour que chaque machine en garde une partie.</p>
<h2 id="la-replication-les-memes-donnees-plusieurs-fois">La réplication : les mêmes données, plusieurs fois</h2>
<p>Le montage le plus courant a un <strong>primaire</strong> (aussi appelé leader) qui reçoit toutes les écritures, et plusieurs <strong>réplicas</strong> (followers) qui reçoivent une copie de chaque changement.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>          écritures</span></span>
<span class="line"><span>app ───────────────► primaire</span></span>
<span class="line"><span>  │                   │  │</span></span>
<span class="line"><span>  │ lectures          ▼  ▼</span></span>
<span class="line"><span>  └──────────► réplica  réplica</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Ce qu&#39;elle vous apporte :</p>
<ul>
<li><strong>Plus de capacité en lecture :</strong> répartissez les lectures sur les réplicas.</li>
<li><strong>De la sécurité :</strong> si le primaire tombe, un réplica est promu et prend le relais.</li>
<li><strong>Des données plus proches :</strong> un réplica dans une autre région sert plus vite les utilisateurs locaux.</li>
</ul>
<p>Ce qu&#39;elle ne vous apporte pas : plus de capacité en <strong>écriture</strong>. Chaque écriture passe toujours par un seul primaire.</p>
<h3 id="synchrone-ou-asynchrone">Synchrone ou asynchrone</h3>
<ul>
<li><strong>Synchrone :</strong> le primaire attend qu&#39;un réplica confirme avant de répondre « enregistré ». Aucune donnée n&#39;est perdue si le primaire tombe, mais chaque écriture est plus lente, et un réplica bloqué bloque les écritures.</li>
<li><strong>Asynchrone :</strong> le primaire répond tout de suite et envoie le changement ensuite. C&#39;est rapide, mais les derniers changements peuvent être perdus en cas de crash, et les réplicas ont un léger retard.</li>
</ul>
<p>La plupart des montages sont asynchrones, parfois avec un réplica synchrone comme sauvegarde sûre.</p>
<h3 id="le-retard-de-replication">Le retard de réplication</h3>
<p>Avec des réplicas asynchrones, un réplica peut avoir quelques millisecondes de retard, ou des secondes dans les mauvais moments. Cela cause des bugs classiques :</p>
<ul>
<li>Un utilisateur modifie son profil, la page se recharge depuis un réplica, et l&#39;ancien nom s&#39;affiche. La solution : <strong>lire ses propres écritures</strong> (read your own writes) sur le primaire pendant un court moment après un changement.</li>
<li>Deux lectures tombent sur deux réplicas à des points différents, et les données semblent remonter le temps. La solution : envoyer les lectures d&#39;un utilisateur toujours au même réplica.</li>
</ul>
<h2 id="le-sharding-decouper-les-donnees">Le sharding : découper les données</h2>
<p>Quand les données ou les écritures ne tiennent plus sur un seul primaire, vous faites du <strong>sharding</strong> (ou partitionnement) : chaque shard est une base de données séparée qui garde une partie des lignes.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>user_id 1–1M   ─► shard A</span></span>
<span class="line"><span>user_id 1M–2M  ─► shard B</span></span>
<span class="line"><span>user_id 2M–3M  ─► shard C</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Chaque shard ne prend que sa part des écritures et du stockage, donc la capacité grandit avec le nombre de shards. Chaque shard est en général répliqué lui aussi.</p>
<h3 id="choisir-la-cle-de-sharding">Choisir la clé de sharding</h3>
<p>La <strong>clé de sharding</strong> (shard key) décide où va chaque ligne. C&#39;est la décision la plus importante, et elle est difficile à changer ensuite.</p>
<ul>
<li><strong>Par plages</strong> (les ID d&#39;utilisateur de 1 à 1M sur le shard A…) : les requêtes sur une plage sont faciles, mais les nouveaux utilisateurs arrivent tous sur le dernier shard, un <strong>shard chaud</strong> (hot shard).</li>
<li><strong>Par hachage</strong> (le hash de l&#39;ID d&#39;utilisateur, modulo le nombre de shards) : la charge est bien répartie, mais les requêtes sur une plage doivent interroger chaque shard.</li>
<li>Le <strong>hachage cohérent</strong> (consistent hashing) place les shards sur un anneau, pour qu&#39;ajouter un shard ne déplace qu&#39;une petite partie des données au lieu de presque toutes.</li>
</ul>
<p>Une bonne clé de sharding :</p>
<ul>
<li>répartit les écritures de façon égale, sans un énorme client ou une célébrité seuls sur un shard,</li>
<li>garde sur le même shard les données lues ensemble, comme toutes les commandes d&#39;un utilisateur sous son ID.</li>
</ul>
<h3 id="ce-que-le-sharding-rend-difficile">Ce que le sharding rend difficile</h3>
<ul>
<li><strong>Les requêtes sur plusieurs shards :</strong> « les 10 meilleurs produits de tous les utilisateurs » doit interroger chaque shard et fusionner les résultats.</li>
<li><strong>Les jointures entre shards :</strong> en général faites dans l&#39;application, ou évitées en gardant les données liées ensemble.</li>
<li><strong>Les transactions entre shards :</strong> il faut des transactions distribuées, ou une conception qui les évite, comme le pattern outbox.</li>
<li><strong>Le rééquilibrage :</strong> déplacer les données quand on ajoute des shards, sans interruption de service.</li>
<li><strong>Les ID uniques :</strong> un auto-incrément par shard crée des doublons, donc utilisez des UUID ou un générateur d&#39;ID.</li>
</ul>
<p>C&#39;est pour cela que le sharding est la dernière étape, après le cache, l&#39;optimisation des requêtes, une plus grosse machine et les réplicas en lecture.</p>
<h2 id="replication-ou-sharding">Réplication ou sharding</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Réplication</th>
<th>Sharding</th>
</tr>
</thead>
<tbody><tr>
<td>Chaque machine garde</td>
<td>Toutes les données</td>
<td>Une partie des données</td>
</tr>
<tr>
<td>Plus de capacité en lecture</td>
<td>Oui</td>
<td>Oui</td>
</tr>
<tr>
<td>Plus de capacité en écriture</td>
<td>Non</td>
<td>Oui</td>
</tr>
<tr>
<td>Survit à la panne d&#39;un serveur</td>
<td>Oui</td>
<td>Seulement avec réplication</td>
</tr>
<tr>
<td>Complexité</td>
<td>Moyenne</td>
<td>Élevée</td>
</tr>
</tbody></table>
</div>
<p>Les grands systèmes utilisent les deux : chaque shard est un petit primaire avec ses réplicas.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>La réplication copie toutes les données sur des réplicas : plus de lectures, de la sécurité et des copies proches, mais pas plus d&#39;écritures.</li>
<li>Les réplicas asynchrones ont du retard ; lisez vos propres écritures sur le primaire après un changement.</li>
<li>Le sharding découpe les données sur plusieurs bases : plus d&#39;écritures et de stockage, mais des requêtes, des jointures et des transactions plus difficiles.</li>
<li>Choisissez une clé de sharding qui répartit la charge de façon égale et garde sur un même shard les données lues ensemble.</li>
<li>Faites du sharding en dernier, après le cache, l&#39;optimisation, une plus grosse machine et les réplicas.</li>
</ol>
`,headings:[{id:`la-replication-les-memes-donnees-plusieurs-fois`,text:`La réplication : les mêmes données, plusieurs fois`},{id:`le-sharding-decouper-les-donnees`,text:`Le sharding : découper les données`},{id:`replication-ou-sharding`,text:`Réplication ou sharding`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`LEAD et LAG en SQL, expliqués avec des exemples`,description:`LEAD() OVER lit une valeur dans la ligne suivante, et LAG() dans la ligne précédente, sans auto-jointure. La syntaxe, PARTITION BY et ORDER BY, les arguments offset et default, et comment s'en servir pour le temps entre deux commandes, l'évolution d'un mois sur l'autre et la dernière ligne d'un groupe.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/lead-and-lag-in-sql/`},{title:`Les index de base de données expliqués`,description:`Pourquoi une requête sur un million de lignes prend des secondes sans index et quelques millisecondes avec. Comment fonctionnent les index B-tree, les index composites et l'ordre des colonnes, les index couvrants, et ce que coûtent les index à l'écriture.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/database-indexes-explained/`},{title:`Les jointures SQL expliquées avec un seul petit exemple`,description:`INNER, LEFT, RIGHT, FULL et CROSS JOIN, plus l'auto-jointure et l'anti-jointure, toutes sur les deux mêmes petites tables, pour voir exactement quelles lignes chacune renvoie.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/sql-joins-explained/`},{title:`Partitionnement par plages ou hachage cohérent`,description:`Deux façons de décider quelle machine stocke chaque clé. Comment marchent le partitionnement par plages et le hachage cohérent, pourquoi un hash modulo N déplace presque tout, les nœuds virtuels, les points chauds, et quand choisir l'un ou l'autre.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/range-partitioning-vs-consistent-hashing/`}],relatedPages:[]},learningPaths:[{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/databases/replication-and-sharding-explained/`,stepNumber:7,stepCount:22,stageNumber:2,stageTitle:`Les données`,previous:{href:`/fr/learning-paths/system-design/database-indexes-explained/`,title:`Les index de base de données expliqués`},next:{href:`/fr/learning-paths/system-design/scale-database-vertically-or-horizontally/`,title:`Base de données\xA0: monter en charge verticalement ou horizontalement\xA0?`}}]})})}));