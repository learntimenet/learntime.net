import{j as e,t}from"./LoaderHider-BeSmDfr_.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CV0oEm_w.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Partitionnement par plages ou hachage cohérent`,description:`Deux façons de décider quelle machine stocke chaque clé. Comment marchent le partitionnement par plages et le hachage cohérent, pourquoi un hash modulo N déplace presque tout, les nœuds virtuels, les points chauds, et quand choisir l'un ou l'autre.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/range-partitioning-vs-consistent-hashing/`,html:`<p>Dès que vos données sont réparties sur plusieurs machines, chaque lecture et chaque écriture commence par la même question\xA0: <strong>quelle machine stocke cette clé\xA0?</strong> Il existe deux réponses classiques. Le <strong>partitionnement par plages</strong> (range partitioning) donne à chaque machine une tranche des clés triées, comme les volumes d&#39;une encyclopédie. Le <strong>hachage cohérent</strong> (consistent hashing) mélange les clés avec une fonction de hachage et les place sur un anneau. Les deux marchent\xA0; ils échouent de façons différentes.</p>
<h2 id="le-partitionnement-par-plages">Le partitionnement par plages</h2>
<p>Triez les clés et découpez-les en plages. Chaque plage, souvent appelée <em>partition</em>, <em>range</em> ou <em>tablet</em>, vit sur une machine\xA0:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>clés  a… à f…   ─► nœud 1</span></span>
<span class="line"><span>clés  g… à m…   ─► nœud 2</span></span>
<span class="line"><span>clés  n… à s…   ─► nœud 3</span></span>
<span class="line"><span>clés  t… à z…   ─► nœud 4</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Une petite table des points de coupure, gardée par un coordinateur ou dans chaque client, indique où commence chaque plage. Pour trouver <code>&quot;maria&quot;</code>, cherchez la plage qui la contient\xA0: le nœud 2.</p>
<h3 id="ses-points-forts">Ses points forts</h3>
<ul>
<li><strong>Les requêtes par plage coûtent peu.</strong> «\xA0Toutes les commandes de mars\xA0» ou «\xA0les utilisateurs dont le nom commence par <code>ma</code>\xA0» ne touchent qu&#39;une ou quelques partitions voisines, car les clés voisines sont rangées ensemble.</li>
<li><strong>Les données restent triées</strong>, donc les parcours, la pagination et «\xA0les 20 derniers\xA0» sont rapides.</li>
<li><strong>Découper est facile.</strong> Quand une plage devient trop grosse ou trop sollicitée, coupez-la en deux et déplacez une moitié sur une autre machine. Beaucoup de bases le font automatiquement.</li>
</ul>
<p>Parmi les bases qui partitionnent par plages, on trouve Google Bigtable, HBase, CockroachDB, TiDB et Spanner, et MongoDB le propose sous le nom de «\xA0ranged sharding\xA0».</p>
<h3 id="la-ou-ca-coince-les-points-chauds">Là où ça coince\xA0: les points chauds</h3>
<p>Les plages suivent les données, pas la charge. Si les clés grandissent toujours dans le même sens, toutes les nouvelles écritures vont dans la dernière plage\xA0:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>order_id 1–1M          ─► nœud 1   (calme, anciennes commandes)</span></span>
<span class="line"><span>order_id 1M–2M         ─► nœud 2   (calme)</span></span>
<span class="line"><span>order_id 2M–…          ─► nœud 3   ◄── chaque nouvelle commande arrive ici</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les ID auto-incrémentés, les timestamps et les clés basées sur une date font tous ça. Couper la dernière plage n&#39;aide pas beaucoup\xA0: la nouvelle moitié de droite reprend toutes les écritures. Les solutions courantes\xA0:</p>
<ul>
<li><strong>Préfixer la clé</strong> avec quelque chose de bien réparti, comme <code>region#timestamp</code> ou <code>user_id#timestamp</code>, pour que les écritures aillent dans plusieurs plages à la fois.</li>
<li><strong>Saler la clé</strong>\xA0: ajouter devant un petit numéro de bucket (<code>hash(id) % 8</code>). Les écritures se répartissent sur 8 plages, mais lire une période oblige maintenant à interroger les 8.</li>
<li><strong>Utiliser une clé aléatoire</strong>, comme un UUID v4, quand vous n&#39;avez jamais besoin de plages dessus.</li>
</ul>
<h2 id="pourquoi-pas-un-simple-hash-modulo-n">Pourquoi pas un simple hash modulo N\xA0?</h2>
<p>La façon la plus simple de répartir les clés uniformément, c&#39;est <code>node = hash(key) % N</code>. Un bon hash envoie des clés semblables à des endroits très différents, donc il n&#39;y a pas de plage chaude.</p>
<p>Le problème arrive quand N change. Passer de 4 à 5 nœuds transforme <code>hash % 4</code> en <code>hash % 5</code>, et les deux ne tombent d&#39;accord que pour environ 1 clé sur 5. Les <strong>80\xA0% de clés restants changent</strong> de nœud, tous en même temps, juste pour ajouter une machine. Pour un cache, c&#39;est une vague soudaine de cache misses\xA0; pour une base de données, c&#39;est copier la plupart des données.</p>
<h2 id="le-hachage-coherent">Le hachage cohérent</h2>
<p>Le hachage cohérent garde la répartition uniforme d&#39;un hash et corrige ce grand mélange\xA0:</p>
<ol>
<li>Imaginez toute la plage de sortie du hash courbée en <strong>anneau</strong>\xA0: après la plus grande valeur, on revient à 0.</li>
<li>Hachez le <strong>nom de chaque nœud</strong> pour le placer en un point de l&#39;anneau.</li>
<li>Hachez aussi chaque <strong>clé</strong> pour la placer sur l&#39;anneau, puis avancez dans le sens horaire\xA0: le premier nœud rencontré possède la clé.</li>
</ol>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>              0</span></span>
<span class="line"><span>         D ●     ● A</span></span>
<span class="line"><span>       /             \\</span></span>
<span class="line"><span>      ●  clé "maria"   ●  ← "maria" avance dans le sens horaire jusqu'à B</span></span>
<span class="line"><span>       \\             /</span></span>
<span class="line"><span>         C ●     ● B</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Chaque nœud possède l&#39;arc entre le nœud précédent et lui-même. Quand un nouveau nœud E arrive, il se pose quelque part sur l&#39;anneau et reprend <strong>seulement une partie d&#39;un arc</strong>, à son voisin dans le sens horaire. Toutes les autres clés restent où elles sont. Ajouter un nœud ne déplace que <strong>la part du nouveau nœud</strong>, environ 1 clé sur 5 quand on passe de 4 à 5 nœuds, et toutes vont vers le nouveau nœud. Retirer un nœud donne son arc à son voisin dans le sens horaire, là encore sans toucher au reste.</p>
<h3 id="les-n-uds-virtuels">Les nœuds virtuels</h3>
<p>Avec un seul point par nœud, les arcs sont inégaux\xA0: certains nœuds reçoivent une toute petite tranche de l&#39;anneau, d&#39;autres une énorme. La solution, ce sont les <strong>nœuds virtuels</strong>\xA0: placez chaque machine plusieurs fois sur l&#39;anneau, sous des noms comme <code>A#0</code>, <code>A#1</code>… <code>A#99</code>. Beaucoup de petits arcs finissent par s&#39;équilibrer, et quand un nœud part, sa charge se répartit sur de nombreux voisins au lieu de tomber sur un seul.</p>
<p>Les nœuds virtuels gèrent aussi les machines de tailles différentes\xA0: donnez deux fois plus de points à une machine et elle recevra environ deux fois plus de clés.</p>
<h3 id="un-petit-anneau-en-python">Un petit anneau en Python</h3>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> bisect</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> hashlib</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> h</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(value: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">str</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) -> </span><span style="color:#0550AE;--shiki-dark:#79C0FF">int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    """Un hash stable sur 64 bits (le hash() de Python change d'une exécution à l'autre)."""</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.from_bytes(hashlib.md5(value.encode()).digest()[:</span><span style="color:#0550AE;--shiki-dark:#79C0FF">8</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">], </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"big"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> Ring</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    def</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> __init__</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(self, nodes, vnodes</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF">100</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">):</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.vnodes </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> vnodes</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.points </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> []  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># paires (hash, node) triées</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> node </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> nodes:</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">            self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.add(node)</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(self, node):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> range</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.vnodes):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            bisect.insort(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.points, (h(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">node</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">#</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">i</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">), node))</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> node_for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(self, key):</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">        # Le premier point dans le sens horaire après le hash de la clé, en bouclant.</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> bisect.bisect(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.points, (h(key), </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">""</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">))</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.points[i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">%</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.points)][</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>MD5 convient ici\xA0: il sert à répartir les clés, pas à la sécurité. Placez maintenant 100\xA0000 clés sur 4 nœuds, ajoutez-en un cinquième, et comptez ce qui bouge, à côté d&#39;un simple <code>hash % N</code>\xA0:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">keys </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#CF222E;--shiki-dark:#FF7B72">f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"user:</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">n</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> range</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">100_000</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)]</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">before </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {k: h(k) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">%</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 4</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> k </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> keys}</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">moved </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> sum</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(before[k] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> h(k) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">%</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 5</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> k </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> keys)</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">print</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hash mod N, 4 -> 5 nodes: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">moved </span><span style="color:#CF222E;--shiki-dark:#FF7B72">/</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(keys)</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:.0%}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> of keys move"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">ring </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Ring([</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"A"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"B"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"C"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"D"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">])</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">before </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {k: ring.node_for(k) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> k </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> keys}</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">ring.add(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"E"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">after </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {k: ring.node_for(k) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> k </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> keys}</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">moved </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> sum</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(before[k] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> after[k] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> k </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> keys)</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">print</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"consistent hashing, 4 -> 5 nodes: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">moved </span><span style="color:#CF222E;--shiki-dark:#FF7B72">/</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(keys)</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:.0%}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> of keys move"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>hash mod N, 4 -> 5 nodes: 80% of keys move</span></span>
<span class="line"><span>consistent hashing, 4 -> 5 nodes: 20% of keys move</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Et l&#39;effet des nœuds virtuels, avec les mêmes 100\xA0000 clés sur 4 nœuds\xA0:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Points par nœud</th>
<th>A</th>
<th>B</th>
<th>C</th>
<th>D</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>3\xA0057</td>
<td>1\xA0332</td>
<td>40\xA0206</td>
<td>55\xA0405</td>
</tr>
<tr>
<td>100</td>
<td>25\xA0720</td>
<td>24\xA0845</td>
<td>25\xA0154</td>
<td>24\xA0281</td>
</tr>
</tbody></table>
</div>
<p>Avec un point chacun, le nœud D contient 40 fois plus de clés que le nœud B. Avec 100 points chacun, chaque nœud est à quelques pour cent près d&#39;un quart.</p>
<h3 id="ce-que-ca-coute">Ce que ça coûte</h3>
<ul>
<li><strong>Pas de requêtes par plage.</strong> Les clés voisines atterrissent sur des nœuds sans rapport, donc «\xA0toutes les commandes de mars\xA0» doit interroger tous les nœuds.</li>
<li><strong>Les clés chaudes restent chaudes.</strong> Le hachage répartit bien beaucoup de clés, mais une seule clé très sollicitée, comme le profil d&#39;une célébrité, vit toujours sur un seul nœud. Il faut alors un cache ou découper la clé elle-même.</li>
<li><strong>Plus de pièces mobiles</strong>\xA0: l&#39;anneau doit être le même sur chaque client, ou connu d&#39;un routeur, et les changements de membres doivent parvenir à tout le monde.</li>
</ul>
<p>Le hachage cohérent vient des caches web de la fin des années 1990. L&#39;article Dynamo d&#39;Amazon l&#39;a rendu célèbre pour les bases de données\xA0; Apache Cassandra et Riak utilisent un anneau de tokens avec des nœuds virtuels, et beaucoup de clients memcached s&#39;en servent pour choisir un serveur.</p>
<h2 id="une-voie-intermediaire-des-hash-slots-fixes">Une voie intermédiaire\xA0: des hash slots fixes</h2>
<p>Beaucoup de systèmes hachent la clé sans utiliser d&#39;anneau. Ils découpent dès le départ l&#39;espace de hachage en un <strong>nombre fixe de slots</strong>, bien plus que de machines, et attribuent les slots aux nœuds\xA0:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>slot = hash(key) % 16384     ─► le slot ne change jamais</span></span>
<span class="line"><span>slot 0–5460      ─► nœud A</span></span>
<span class="line"><span>slot 5461–10922  ─► nœud B</span></span>
<span class="line"><span>slot 10923–16383 ─► nœud C</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Ajouter un nœud revient à lui déplacer quelques slots entiers, et le slot d&#39;une clé ne change jamais. Redis Cluster fonctionne ainsi avec 16\xA0384 slots, et un index Elasticsearch a un nombre fixe de shards primaires. Vous obtenez la répartition uniforme et le rééquilibrage peu coûteux du hachage cohérent avec une simple table de correspondance, à condition de prévoir assez de slots au départ.</p>
<h2 id="combiner-les-deux-hacher-la-premiere-partie-trier-le-reste">Combiner les deux\xA0: hacher la première partie, trier le reste</h2>
<p>Vous voulez souvent une répartition uniforme <strong>et</strong> des données triées. Une clé composée vous donne les deux\xA0: hachez la première partie pour choisir le nœud, et gardez les lignes triées par la seconde partie à l&#39;intérieur.</p>
<p>Dans Cassandra, la <strong>partition key</strong> est hachée sur l&#39;anneau, et les <strong>clustering columns</strong> gardent les lignes triées dans chaque partition\xA0:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">CREATE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> TABLE</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> orders_by_user</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  user_id    uuid,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">timestamp</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  order_id   uuid,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  total      </span><span style="color:#CF222E;--shiki-dark:#FF7B72">decimal</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  PRIMARY KEY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ((user_id), created_at, order_id)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">WITH</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> CLUSTERING </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, order_id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ASC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les utilisateurs se répartissent uniformément dans le cluster, et «\xA0les 20 dernières commandes de cet utilisateur\xA0» est une seule lecture triée sur un seul nœud. Ce que vous perdez, ce sont les plages qui traversent les utilisateurs, comme toutes les commandes passées en mars. CockroachDB propose une astuce proche pour les tables partitionnées par plages\xA0: les hash-sharded indexes ajoutent un bucket haché devant une clé séquentielle, pour que la dernière plage ne reçoive plus toutes les écritures.</p>
<h2 id="partitionnement-par-plages-ou-hachage-coherent">Partitionnement par plages ou hachage cohérent</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Partitionnement par plages</th>
<th>Hachage cohérent</th>
</tr>
</thead>
<tbody><tr>
<td>Où va une clé</td>
<td>Dans la plage qui la contient</td>
<td>Au nœud suivant dans le sens horaire sur l&#39;anneau</td>
</tr>
<tr>
<td>Requêtes par plage et parcours triés</td>
<td>Peu coûteux, sur un ou quelques nœuds</td>
<td>Interroger tous les nœuds</td>
</tr>
<tr>
<td>Répartition uniforme de clés aléatoires</td>
<td>Seulement une fois les découpes faites</td>
<td>Oui, avec des nœuds virtuels</td>
</tr>
<tr>
<td>Clés séquentielles (timestamps, ID auto)</td>
<td>Point chaud sur la dernière plage</td>
<td>Réparties uniformément</td>
</tr>
<tr>
<td>Ajouter un nœud</td>
<td>Lui déplacer des plages entières</td>
<td>Seule la part du nouveau nœud bouge</td>
</tr>
<tr>
<td>Une seule clé très sollicitée</td>
<td>Chaude</td>
<td>Chaude</td>
</tr>
<tr>
<td>Métadonnées</td>
<td>Une table des points de coupure</td>
<td>Positions des nœuds sur l&#39;anneau</td>
</tr>
<tr>
<td>Utilisateurs typiques</td>
<td>Bigtable, HBase, CockroachDB</td>
<td>Cassandra, Riak, clients de cache</td>
</tr>
</tbody></table>
</div>
<h2 id="lequel-choisir">Lequel choisir</h2>
<ul>
<li><strong>Choisissez le partitionnement par plages</strong> quand vous interrogez par plages ou avez besoin d&#39;un ordre trié\xA0: séries temporelles, logs, «\xA0les N derniers\xA0», listes alphabétiques. Concevez la clé pour que les écritures ne tombent pas toutes à la fin, par exemple en mettant un ID d&#39;utilisateur ou d&#39;appareil devant le timestamp.</li>
<li><strong>Choisissez le hachage</strong> (un anneau ou des slots fixes) quand vous lisez et écrivez surtout par clé exacte\xA0: sessions, paniers, profils utilisateur, entrées de cache. Vous obtenez une répartition uniforme sans vous soucier de l&#39;ordre des clés.</li>
<li><strong>Combinez-les</strong> quand vous avez besoin des deux\xA0: hachez une clé grossière pour choisir le nœud, triez par une clé fine à l&#39;intérieur.</li>
</ul>
<p>Dans tous les cas, choisissez la clé avec autant de soin que la méthode\xA0: aucun schéma de partitionnement ne sauve une clé qui envoie la plus grande partie du trafic vers une seule valeur.</p>
<h2 id="en-bref">En bref</h2>
<ol>
<li>Le partitionnement par plages donne à chaque nœud une tranche des clés triées\xA0: les requêtes par plage et les parcours triés coûtent peu.</li>
<li>Son point faible, ce sont les points chauds\xA0: les clés qui ne font que croître, comme les timestamps et les ID auto-incrémentés, envoient toutes les écritures vers la dernière plage.</li>
<li>Le hachage répartit les clés uniformément, mais <code>hash(key) % N</code> déplace environ 80\xA0% des clés quand on passe de 4 à 5 nœuds.</li>
<li>Le hachage cohérent place les nœuds et les clés sur un anneau\xA0; ajouter un nœud ne déplace que sa propre part des clés (environ 20\xA0% de 4 à 5 nœuds), toutes vers le nouveau nœud.</li>
<li>Les nœuds virtuels, plusieurs points par machine, équilibrent la charge et permettent aux grosses machines d&#39;en prendre davantage.</li>
<li>Les hash slots fixes (les 16\xA0384 de Redis Cluster) sont une voie intermédiaire plus simple, avec le même rééquilibrage peu coûteux.</li>
<li>Choisissez les plages pour les requêtes par plage, le hachage pour les accès par clé, ou une clé composée pour les deux\xA0; une seule clé chaude reste chaude dans tous les cas.</li>
</ol>
`,headings:[{id:`le-partitionnement-par-plages`,text:`Le partitionnement par plages`},{id:`pourquoi-pas-un-simple-hash-modulo-n`,text:`Pourquoi pas un simple hash modulo N\xA0?`},{id:`le-hachage-coherent`,text:`Le hachage cohérent`},{id:`une-voie-intermediaire-des-hash-slots-fixes`,text:`Une voie intermédiaire\xA0: des hash slots fixes`},{id:`combiner-les-deux-hacher-la-premiere-partie-trier-le-reste`,text:`Combiner les deux\xA0: hacher la première partie, trier le reste`},{id:`partitionnement-par-plages-ou-hachage-coherent`,text:`Partitionnement par plages ou hachage cohérent`},{id:`lequel-choisir`,text:`Lequel choisir`},{id:`en-bref`,text:`En bref`}],parents:[],related:[{title:`PostgreSQL\xA0: monter en charge verticalement ou horizontalement\xA0?`,description:`Votre base PostgreSQL ralentit. Trouvez ce qui lui manque, montez en charge verticalement avec les paramètres qui comptent, ajoutez PgBouncer et des réplicas en lecture, partitionnez les grosses tables, et sachez quand Citus ou le sharding en valent la peine, avec le SQL et la configuration de chaque étape.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/scale-postgresql-vertically-or-horizontally/`},{title:`ROW_NUMBER en SQL, expliqué avec des exemples`,description:`ROW_NUMBER donne un numéro à chaque ligne, 1, 2, 3, en repartant de 1 pour chaque groupe. Sa syntaxe, PARTITION BY et ORDER BY, la différence avec RANK et DENSE_RANK, et comment s'en servir pour le top N par groupe, la dernière ligne, les doublons et la pagination.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/row-number-in-sql/`},{title:`SQL ou NoSQL\xA0: comment choisir sa base de données`,description:`Bases relationnelles, orientées documents, clé-valeur, orientées colonnes et graphes, ce que chacune fait bien, et une façon simple de choisir. Petit spoiler : PostgreSQL est le bon choix par défaut plus souvent qu'on ne le croit.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/sql-vs-nosql/`},{title:`Supprimer les anciens documents et garder seulement le plus récent par type`,description:`Un utilisateur a beaucoup de documents de types différents, et vous ne voulez garder que le plus récent de chaque type. Apprenez à trouver et supprimer les plus anciens sans risque dans PostgreSQL, MySQL et MongoDB, à garder les N derniers, et à empêcher les doublons de revenir.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/delete-old-documents-keep-latest-per-type/`}],relatedPages:[]},learningPaths:[{slug:`data-engineer`,name:`le data engineering`,href:`/blog/databases/range-partitioning-vs-consistent-hashing/`,stepNumber:29,stepCount:36,stageNumber:7,stageTitle:`Des données qui n'arrêtent jamais d'arriver`,previous:{href:`/fr/learning-paths/data-engineer/message-queues-explained/`,title:`Files de messages et event streaming expliqués`},next:{href:`/fr/learning-paths/data-engineer/kafka-quiz/`,title:`Quiz Kafka`}}]})})}));