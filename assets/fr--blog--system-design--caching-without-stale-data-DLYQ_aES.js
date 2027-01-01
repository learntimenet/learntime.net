import{j as e,t}from"./LoaderHider-B4wmAPww.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-sLR2deIf.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Ajouter un cache sans servir de données périmées`,description:`Un cache rend rapide un endpoint lent, jusqu'au jour où il sert un ancien prix ou fait tomber la base de données en se vidant. Découvrez le cache-aside, pourquoi supprimer plutôt que mettre à jour, et comment éviter le stampede, la pénétration et l'avalanche.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/caching-without-stale-data/`,html:`<p>La page produit d&#39;une boutique en ligne reçoit 5 000 requêtes par seconde, et la base de données derrière elle peine à suivre. Tout le monde est d&#39;accord : il faut ajouter un cache. La question de conception :</p>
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
`,headings:[{id:`le-schema-de-base-le-cache-aside`,text:`Le schéma de base : le cache-aside`},{id:`probleme-1-des-donnees-perimees-apres-une-mise-a-jour`,text:`Problème 1 : des données périmées après une mise à jour`},{id:`probleme-2-la-ruee-quand-une-entree-populaire-expire`,text:`Problème 2 : la ruée quand une entrée populaire expire`},{id:`probleme-3-la-penetration-par-ce-qui-n-existe-pas`,text:`Problème 3 : la pénétration par ce qui n'existe pas`},{id:`probleme-4-l-avalanche-quand-tout-expire-en-meme-temps`,text:`Problème 4 : l'avalanche quand tout expire en même temps`},{id:`d-autres-schemas-qu-on-peut-vous-demander`,text:`D'autres schémas qu'on peut vous demander`},{id:`chaque-panne-et-ce-qui-se-passe`,text:`Chaque panne, et ce qui se passe`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Concevoir un cache distribué`,description:`Répartissez 500 Go de données en cache sur plusieurs serveurs, avec des lectures en une milliseconde, sans vider le cache quand on ajoute un serveur ni souffrir quand on en perd un. Hachage cohérent, nœuds virtuels, réplication, éviction LRU et clés chaudes.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/distributed-cache/`},{title:`Concevoir un fil d'actualité`,description:`Affichez à chaque utilisateur les derniers posts des personnes qu'il suit, en quelques millisecondes, pour 200 millions d'utilisateurs. Diffusion à l'écriture ou à la lecture, le problème des célébrités, caches de fils dans Redis, classement et pagination.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/news-feed/`},{title:`Concevoir un raccourcisseur d'URL`,description:`Transformez de longs liens en codes courts et redirigez des millions de clics par jour, vite. Générez des codes uniques sans collision, mettez en cache les liens populaires, comptez les clics sans ralentir les redirections et choisissez entre 301 et 302.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/url-shortener/`},{title:`Concevoir un rate limiter pour une API`,description:`Autorisez 100 requêtes par minute à chaque client, sur plusieurs serveurs, sans laisser passer les rafales ni ralentir chaque requête. Comparez fenêtres fixes, fenêtres glissantes et token bucket, puis construisez un rate limiter avec Redis.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/rate-limiter/`}],relatedPages:[]},learningPaths:[{slug:`ai-engineering`,name:`l'ingénierie IA`,href:`/blog/system-design/caching-without-stale-data/`,stepNumber:26,stepCount:32,stageNumber:6,stageTitle:`Tester, sécuriser et mettre en ligne`,previous:{href:`/fr/learning-paths/ai-engineering/gitleaks-explained/`,title:`Gitleaks expliqué\xA0: trouver les secrets dans votre dépôt Git`},next:{href:`/fr/learning-paths/ai-engineering/docker-quiz/`,title:`Quiz Docker`}},{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/system-design/caching-without-stale-data/`,stepNumber:12,stepCount:22,stageNumber:3,stageTitle:`Les briques de base`,previous:{href:`/fr/learning-paths/system-design/http-caching-explained/`,title:`Le cache HTTP expliqué avec Cache-Control et ETag`},next:{href:`/fr/learning-paths/system-design/message-queues-explained/`,title:`Files de messages et event streaming expliqués`}},{slug:`backend`,name:`le développement backend`,href:`/blog/system-design/caching-without-stale-data/`,stepNumber:36,stepCount:42,stageNumber:7,stageTitle:`Mettre en ligne et tenir la charge`,previous:{href:`/fr/learning-paths/backend/github-actions-explained-workflows-jobs-caches-and-secrets/`,title:`GitHub Actions expliqué\xA0: workflows, jobs, caches et secrets`},next:{href:`/fr/learning-paths/backend/message-queues-explained/`,title:`Files de messages et event streaming expliqués`}}]})})}));