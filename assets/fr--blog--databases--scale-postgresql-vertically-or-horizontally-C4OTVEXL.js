import{j as e,t}from"./LoaderHider-BuEi95o1.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-B2RdBKVH.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`PostgreSQL\xA0: monter en charge verticalement ou horizontalement\xA0?`,description:`Votre base PostgreSQL ralentit. Trouvez ce qui lui manque, montez en charge verticalement avec les paramètres qui comptent, ajoutez PgBouncer et des réplicas en lecture, partitionnez les grosses tables, et sachez quand Citus ou le sharding en valent la peine, avec le SQL et la configuration de chaque étape.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/scale-postgresql-vertically-or-horizontally/`,html:`<p>Votre application tourne sur PostgreSQL et elle devient lente : les pages expirent aux heures de pointe, le CPU reste à 90 %, ou vous tombez sur « too many clients ». Faut-il passer à un plus gros serveur, ou répartir la base sur plusieurs ?</p>
<p>Pour PostgreSQL, la réponse est claire : <strong>montez d&#39;abord en charge verticalement, mutualisez les connexions, ajoutez des réplicas pour les lectures, et ne faites du sharding que quand les écritures ou la taille des données dépassent un seul primaire.</strong> PostgreSQL n&#39;a qu&#39;un seul serveur qui écrit, par conception, donc l&#39;essentiel du travail consiste à tirer le maximum de cette machine. Le <a href="/fr/blog/databases/scale-database-vertically-or-horizontally/">guide général sur la montée en charge des bases de données</a> explique les compromis pour n&#39;importe quelle base ; celui-ci montre à quoi ressemble chaque étape dans PostgreSQL.</p>
<h2 id="comment-postgresql-utilise-une-machine">Comment PostgreSQL utilise une machine</h2>
<p>Trois faits guident chaque décision de montée en charge :</p>
<ul>
<li><strong>Un processus par connexion.</strong> Chaque connexion d&#39;un client est un processus séparé du système d&#39;exploitation, avec sa propre mémoire. Des milliers de connexions coûtent cher, même inactives.</li>
<li><strong>Deux caches.</strong> PostgreSQL garde des pages dans son propre <code>shared_buffers</code>, et compte sur le cache de fichiers du système d&#39;exploitation pour le reste. La RAM, c&#39;est la vitesse : un jeu de données actif qui tient en mémoire évite les lectures sur disque.</li>
<li><strong>Un seul primaire pour les écritures.</strong> Chaque écriture passe par le primaire et son journal d&#39;écriture anticipée (WAL, write-ahead log). Les réplicas copient le WAL ; ils peuvent servir des lectures, jamais des écritures.</li>
</ul>
<h2 id="etape-1-trouver-ce-qui-lui-manque">Étape 1 : trouver ce qui lui manque</h2>
<p>Avant d&#39;acheter quoi que ce soit, trouvez le goulot d&#39;étranglement. Activez <code>pg_stat_statements</code>, qui enregistre le temps passé par requête :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">-- postgresql.conf : shared_preload_libraries = 'pg_stat_statements' (demande un redémarrage)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">CREATE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> EXTENSION </span><span style="color:#CF222E;--shiki-dark:#FF7B72">IF</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> NOT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> EXISTS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> pg_stat_statements;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> left</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(query, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">60</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> query,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">       calls,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       round</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(total_exec_time) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> total_ms,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       round</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(mean_exec_time::</span><span style="color:#CF222E;--shiki-dark:#FF7B72">numeric</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> avg_ms</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> pg_stat_statements</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> total_exec_time </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">LIMIT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 10</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>En général, une poignée de requêtes prend l&#39;essentiel du temps, et un index ou une réécriture les corrige. Vérifiez ensuite la mémoire et les connexions :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">-- Part des lectures de tables servies par shared_buffers : visez 99 % en OLTP</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> round</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">100</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> *</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> sum</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(heap_blks_hit) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">/</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> nullif</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">sum</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(heap_blks_hit </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> heap_blks_read), </span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">), </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">       AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cache_hit_pct</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> pg_statio_user_tables;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">-- Ce que font les connexions</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> state</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">count</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">*</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> pg_stat_activity </span><span style="color:#CF222E;--shiki-dark:#FF7B72">GROUP BY</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> state</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-table-scroll><table>
<thead>
<tr>
<th>Ce que vous voyez</th>
<th>Ce que cela veut dire</th>
<th>Étape suivante</th>
</tr>
</thead>
<tbody><tr>
<td>Quelques requêtes dominent <code>total_exec_time</code></td>
<td>Index manquant ou mauvaise requête</td>
<td>Les corriger d&#39;abord</td>
</tr>
<tr>
<td>Taux de succès du cache bien en dessous de 99 %</td>
<td>Le jeu de données actif ne tient pas en RAM</td>
<td>Plus de mémoire (vertical)</td>
</tr>
<tr>
<td>CPU proche de 100 % après les corrections de requêtes</td>
<td>Pas assez de cœurs</td>
<td>Monter en charge verticalement</td>
</tr>
<tr>
<td>Beaucoup de connexions <code>idle</code>, « too many clients »</td>
<td>Le coût des connexions</td>
<td>PgBouncer</td>
</tr>
<tr>
<td>Bien plus de lectures que d&#39;écritures, primaire encore chargé</td>
<td>Charge en lecture</td>
<td>Réplicas en lecture</td>
</tr>
<tr>
<td>Le WAL et les écritures saturent la plus grosse machine</td>
<td>Charge en écriture</td>
<td>Partitionner, puis sharding</td>
</tr>
</tbody></table>
</div>
<h2 id="etape-2-monter-en-charge-verticalement-et-reajuster">Étape 2 : monter en charge verticalement, et réajuster</h2>
<p>Sur un service managé (Amazon RDS, Cloud SQL, Azure Database for PostgreSQL), une plus grosse instance, c&#39;est souvent quelques clics et une bascule. Mais PostgreSQL n&#39;utilisera pas bien la nouvelle RAM avec les anciens paramètres. Ceux à revoir :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Paramètre</th>
<th>Ce qu&#39;il contrôle</th>
<th>Point de départ courant</th>
</tr>
</thead>
<tbody><tr>
<td><code>shared_buffers</code></td>
<td>Le cache de pages propre à PostgreSQL</td>
<td>Environ 25 % de la RAM (demande un redémarrage)</td>
</tr>
<tr>
<td><code>effective_cache_size</code></td>
<td>Combien de cache le planificateur peut supposer</td>
<td>50 à 75 % de la RAM</td>
</tr>
<tr>
<td><code>work_mem</code></td>
<td>La mémoire par tri ou hachage, par opération</td>
<td>À augmenter prudemment : elle se multiplie par requête</td>
</tr>
<tr>
<td><code>maintenance_work_mem</code></td>
<td>La mémoire pour <code>VACUUM</code> et la création d&#39;index</td>
<td>1 à 2 Go sur les grosses machines</td>
</tr>
<tr>
<td><code>max_parallel_workers</code></td>
<td>Les cœurs pour les requêtes parallèles</td>
<td>Jusqu&#39;au nombre de cœurs</td>
</tr>
<tr>
<td><code>max_wal_size</code></td>
<td>Le WAL entre deux checkpoints</td>
<td>Plus grand veut dire des checkpoints plus rares et plus doux</td>
</tr>
</tbody></table>
</div>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ALTER</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> SYSTEM</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> SET</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> effective_cache_size </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> '48GB'</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ALTER</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> SYSTEM</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> SET</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> maintenance_work_mem </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> '2GB'</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> pg_reload_conf();  </span><span style="color:#6E7781;--shiki-dark:#8B949E">-- shared_buffers demande quand même un redémarrage</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les services managés règlent souvent ces paramètres pour vous selon la taille de l&#39;instance : vérifiez avant de les changer.</p>
<h2 id="etape-3-mutualiser-les-connexions-avec-pgbouncer">Étape 3 : mutualiser les connexions avec PgBouncer</h2>
<p>Monter <code>max_connections</code> à plusieurs milliers est l&#39;erreur classique : chaque connexion est un processus, et ils se disputent le CPU et la mémoire. Placez plutôt <strong>PgBouncer</strong> entre l&#39;application et la base. Des milliers de connexions de l&#39;application se partagent quelques dizaines de vraies connexions.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>[databases]</span></span>
<span class="line"><span>app = host=10.0.0.5 port=5432 dbname=app</span></span>
<span class="line"><span></span></span>
<span class="line"><span>[pgbouncer]</span></span>
<span class="line"><span>pool_mode = transaction</span></span>
<span class="line"><span>default_pool_size = 40</span></span>
<span class="line"><span>max_client_conn = 5000</span></span>
<span class="line"><span>max_prepared_statements = 200</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>En <strong>mode transaction</strong>, un client ne garde une connexion au serveur que pendant une transaction. C&#39;est le mode qui tient la charge, avec des limites : l&#39;état de session comme <code>SET</code>, les advisory locks ou <code>LISTEN</code> ne survit pas d&#39;une transaction à l&#39;autre. Les requêtes préparées au niveau du protocole marchent en mode transaction avec <code>max_prepared_statements</code>, depuis PgBouncer 1.21.</p>
<h2 id="etape-4-ajouter-des-replicas-en-lecture">Étape 4 : ajouter des réplicas en lecture</h2>
<p>Quand les lectures dominent, ajoutez des <strong>réplicas en streaming</strong> : des copies qui appliquent le WAL du primaire et acceptent les requêtes en lecture seule. Envoyez-y les rapports, la recherche et les autres lectures, et gardez les écritures sur le primaire.</p>
<p>Les réplicas ont un peu de retard. Mesurez-le sur le primaire :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> application_name, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">state</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, replay_lag</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> pg_stat_replication;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Prévoyez ce retard dans l&#39;application :</p>
<ul>
<li><strong>Lisez vos propres écritures</strong> sur le primaire : après qu&#39;un utilisateur a enregistré quelque chose, relisez-le depuis le primaire pendant quelques secondes.</li>
<li><strong>Les longues requêtes sur un réplica</strong> peuvent être annulées quand elles entrent en conflit avec les changements du primaire. <code>hot_standby_feedback = on</code> l&#39;évite, au prix de plus de gonflement des tables (bloat) sur le primaire.</li>
<li><strong>Les réplicas n&#39;ajoutent pas de capacité en écriture</strong> : chaque réplica rejoue chaque écriture.</li>
</ul>
<h2 id="etape-5-partitionner-les-grosses-tables">Étape 5 : partitionner les grosses tables</h2>
<p>Le <strong>partitionnement</strong> découpe une grosse table en tables plus petites, sur le même serveur. Il n&#39;ajoute pas de capacité, mais il rend les tables énormes faciles à gérer :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">CREATE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> TABLE</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> events</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  id         </span><span style="color:#CF222E;--shiki-dark:#FF7B72">bigint</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> GENERATED</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ALWAYS</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> AS</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> IDENTITY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">timestamptz</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> NOT NULL</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  payload    jsonb</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> RANGE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (created_at);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">CREATE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> TABLE</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> events_2026_11</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> PARTITION</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> OF events</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FOR</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> VALUES</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">'2026-11-01'</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">TO</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">'2026-12-01'</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">CREATE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> TABLE</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> events_2026_12</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> PARTITION</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> OF events</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FOR</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> VALUES</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">'2026-12-01'</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">TO</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">'2027-01-01'</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">-- Les requêtes sur une plage de dates ne lisent que les partitions concernées</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">EXPLAIN </span><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> count</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">*</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> events </span><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">>=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> '2026-12-05'</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">-- Supprimer un mois d'anciennes données est instantané, sans énorme DELETE</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">DROP</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> TABLE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> events_2026_11;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Il aide surtout avec les données liées au temps : logs, événements, métriques. Les index restent petits, <code>VACUUM</code> travaille sur une partition à la fois, et les anciennes données partent avec un <code>DROP</code>.</p>
<h2 id="etape-6-le-sharding-quand-un-seul-primaire-ne-suffit-plus">Étape 6 : le sharding, quand un seul primaire ne suffit plus</h2>
<p>Quand les écritures ou la taille des données dépassent le plus gros primaire que vous êtes prêt à faire tourner, il vous faut plusieurs serveurs qui écrivent :</p>
<ul>
<li><strong>Citus</strong>, une extension PostgreSQL, répartit les tables sur des nœuds workers selon une colonne de distribution, souvent l&#39;ID du tenant, et garde SQL fonctionnel : <code>SELECT create_distributed_table(&#39;orders&#39;, &#39;tenant_id&#39;);</code></li>
<li><strong>Le sharding dans l&#39;application</strong> : une base PostgreSQL par groupe de tenants, et l&#39;application choisit la bonne. Simple pour commencer, plus de travail pour les rapports sur plusieurs shards.</li>
<li><strong>Les bases distribuées qui parlent le protocole de PostgreSQL</strong>, comme YugabyteDB ou CockroachDB : la montée en charge horizontale est intégrée, mais toutes les fonctionnalités et extensions de PostgreSQL ne se comportent pas pareil.</li>
</ul>
<p>Choisissez une clé de sharding qui garde ensemble les données et les transactions liées, comme le tenant : une transaction qui s&#39;étend sur plusieurs shards, c&#39;est la partie coûteuse.</p>
<h2 id="un-exemple-rapide">Un exemple rapide</h2>
<p>Une application B2B sur PostgreSQL ralentit chaque lundi matin.</p>
<ol>
<li><code>pg_stat_statements</code> montre qu&#39;une requête de rapport prend 35 % du temps ; un index composite la fait passer de 2 s à 20 ms.</li>
<li><code>pg_stat_activity</code> montre 1 800 connexions, la plupart <code>idle</code> : PgBouncer en mode transaction les ramène à 60 vraies connexions.</li>
<li>Le taux de succès du cache est de 91 % : passer de 64 à 256 Go de RAM, et réajuster <code>shared_buffers</code> et <code>effective_cache_size</code>, le fait monter à 99,6 %.</li>
<li>Deux réplicas en lecture prennent les tableaux de bord.</li>
</ol>
<p>Le primaire tourne maintenant à 35 % de CPU le lundi. Le sharding par tenant peut attendre que les plus gros tenants dominent les écritures.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Trouvez d&#39;abord le goulot d&#39;étranglement : <code>pg_stat_statements</code>, le taux de succès du cache et <code>pg_stat_activity</code>.</li>
<li>Montez en charge verticalement pour le CPU et la mémoire, et réajustez <code>shared_buffers</code>, <code>effective_cache_size</code> et <code>work_mem</code>.</li>
<li>Ne réglez jamais les limites de connexions avec un énorme <code>max_connections</code> : utilisez PgBouncer en mode transaction.</li>
<li>Ajoutez des réplicas pour les lectures, et gérez le retard de réplication dans l&#39;application.</li>
<li>Partitionnez les grosses tables liées au temps ; faites du sharding avec Citus ou par tenant seulement quand un seul primaire ne suit plus les écritures.</li>
</ol>
`,headings:[{id:`comment-postgresql-utilise-une-machine`,text:`Comment PostgreSQL utilise une machine`},{id:`etape-1-trouver-ce-qui-lui-manque`,text:`Étape 1 : trouver ce qui lui manque`},{id:`etape-2-monter-en-charge-verticalement-et-reajuster`,text:`Étape 2 : monter en charge verticalement, et réajuster`},{id:`etape-3-mutualiser-les-connexions-avec-pgbouncer`,text:`Étape 3 : mutualiser les connexions avec PgBouncer`},{id:`etape-4-ajouter-des-replicas-en-lecture`,text:`Étape 4 : ajouter des réplicas en lecture`},{id:`etape-5-partitionner-les-grosses-tables`,text:`Étape 5 : partitionner les grosses tables`},{id:`etape-6-le-sharding-quand-un-seul-primaire-ne-suffit-plus`,text:`Étape 6 : le sharding, quand un seul primaire ne suffit plus`},{id:`un-exemple-rapide`,text:`Un exemple rapide`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`ROW_NUMBER en SQL, expliqué avec des exemples`,description:`ROW_NUMBER donne un numéro à chaque ligne, 1, 2, 3, en repartant de 1 pour chaque groupe. Sa syntaxe, PARTITION BY et ORDER BY, la différence avec RANK et DENSE_RANK, et comment s'en servir pour le top N par groupe, la dernière ligne, les doublons et la pagination.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/row-number-in-sql/`},{title:`SQL ou NoSQL\xA0: comment choisir sa base de données`,description:`Bases relationnelles, orientées documents, clé-valeur, orientées colonnes et graphes, ce que chacune fait bien, et une façon simple de choisir. Petit spoiler : PostgreSQL est le bon choix par défaut plus souvent qu'on ne le croit.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/sql-vs-nosql/`},{title:`Supprimer les anciens documents et garder seulement le plus récent par type`,description:`Un utilisateur a beaucoup de documents de types différents, et vous ne voulez garder que le plus récent de chaque type. Apprenez à trouver et supprimer les plus anciens sans risque dans PostgreSQL, MySQL et MongoDB, à garder les N derniers, et à empêcher les doublons de revenir.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/delete-old-documents-keep-latest-per-type/`},{title:`Base de données\xA0: monter en charge verticalement ou horizontalement\xA0?`,description:`Votre base de données est le goulot d'étranglement. Faut-il acheter une plus grosse machine ou la répartir sur plusieurs ? Comparez la montée en charge verticale et horizontale d'une base sur les limites, le coût, la complexité et le risque, et suivez un ordre étape par étape qui évite le sharding tant que vous n'en avez pas vraiment besoin.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/scale-database-vertically-or-horizontally/`}],relatedPages:[]}})})}));