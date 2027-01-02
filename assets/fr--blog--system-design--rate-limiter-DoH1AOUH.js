import{j as e,t}from"./LoaderHider-ByWmBirg.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BEuKJFa7.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Concevoir un rate limiter pour une API`,description:`Autorisez 100 requêtes par minute à chaque client, sur plusieurs serveurs, sans laisser passer les rafales ni ralentir chaque requête. Comparez fenêtres fixes, fenêtres glissantes et token bucket, puis construisez un rate limiter avec Redis.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/rate-limiter/`,html:`<p>Encore une question de conception classique :</p>
<blockquote>
<p>Votre API publique doit autoriser <strong>100 requêtes par minute</strong> pour chaque clé d&#39;API. Les requêtes en trop reçoivent <code>429 Too Many Requests</code>. L&#39;API tourne sur 10 serveurs derrière un load balancer. Comment concevez-vous le rate limiter ?</p>
</blockquote>
<p>Un rate limiter (limiteur de débit) protège vos serveurs de la surcharge, empêche un client d&#39;accaparer la capacité dont les autres ont besoin, ralentit les attaques par force brute sur les formulaires de connexion et garde les coûts sous contrôle quand chaque requête coûte cher. Il se place devant tout le reste : il doit donc être <strong>correct</strong> (aucun client ne dépasse largement sa limite), <strong>rapide</strong> (il s&#39;exécute à chaque requête) et <strong>fiable</strong> (il ne doit pas entraîner l&#39;API dans sa chute).</p>
<h2 id="la-version-naive">La version naïve</h2>
<p>La première idée est un compteur en mémoire :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Map</span><span style="color:#953800;--shiki-dark:#FFA657">&#x3C;</span><span style="color:#CF222E;--shiki-dark:#FF7B72">String</span><span style="color:#953800;--shiki-dark:#FFA657">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">Integer</span><span style="color:#953800;--shiki-dark:#FFA657">> </span><span style="color:#1F2328;--shiki-dark:#E6EDF3">counts</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ConcurrentHashMap&#x3C;>();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">boolean</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> allow</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String apiKey) {</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">    // Remis à zéro chaque minute par une tâche planifiée.</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> counts.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">merge</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(apiKey, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, Integer</span><span style="color:#CF222E;--shiki-dark:#FF7B72">::</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">sum) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 100</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Elle a deux problèmes.</p>
<p><strong>Chaque serveur compte de son côté.</strong> Le load balancer répartit les requêtes d&#39;un client sur 10 serveurs, et chacun en autorise 100. Le client a donc droit à <strong>1 000 requêtes par minute</strong>. Le compteur doit être partagé.</p>
<p><strong>La fenêtre se remet à zéro d&#39;un seul coup.</strong> Avec un compteur par minute d&#39;horloge, un client peut envoyer 100 requêtes à 12:00:59 et 100 autres à 12:01:00 : <strong>200 requêtes en deux secondes</strong>, et le rate limiter n&#39;y voit rien à redire. C&#39;est la faiblesse de la <strong>fenêtre fixe</strong>.</p>
<p>Il y a donc deux décisions à prendre : quel algorithme compte, et où se trouve le compteur.</p>
<h2 id="les-algorithmes">Les algorithmes</h2>
<h3 id="la-fenetre-fixe">La fenêtre fixe</h3>
<p>Comptez les requêtes par tranche d&#39;horloge (de 12:00 à 12:01, de 12:01 à 12:02…) et rejetez au-delà de la limite.</p>
<ul>
<li><strong>Avantages :</strong> un seul compteur par client, très simple à construire.</li>
<li><strong>Inconvénients :</strong> jusqu&#39;à deux fois la limite autour du passage d&#39;une fenêtre à l&#39;autre.</li>
</ul>
<h3 id="le-journal-a-fenetre-glissante-sliding-window-log">Le journal à fenêtre glissante (sliding window log)</h3>
<p>Gardez l&#39;horodatage de chaque requête. Pour décider, supprimez ceux qui ont plus d&#39;une minute et comptez ceux qui restent.</p>
<ul>
<li><strong>Avantages :</strong> exact. « 100 sur 60 secondes, n&#39;importe lesquelles » veut dire exactement cela.</li>
<li><strong>Inconvénients :</strong> jusqu&#39;à 100 horodatages stockés par client. Avec un million de clients, cela fait beaucoup de mémoire.</li>
</ul>
<h3 id="le-compteur-a-fenetre-glissante-sliding-window-counter">Le compteur à fenêtre glissante (sliding window counter)</h3>
<p>Gardez les compteurs à fenêtre fixe de la minute <strong>en cours</strong> et de la minute <strong>précédente</strong>, et pondérez la précédente selon la part qui se trouve encore dans les 60 dernières secondes :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>estimation = précédente × (1 − temps écoulé / 60 s) + en cours</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>À 12:01:15, 25 % de la minute en cours est passée, donc 75 % de la minute précédente compte encore. Avec 80 requêtes la minute précédente et 30 dans celle-ci : 80 × 0,75 + 30 = 90. C&#39;est autorisé.</p>
<ul>
<li><strong>Avantages :</strong> deux compteurs par client, et pas de rafale au changement de fenêtre.</li>
<li><strong>Inconvénients :</strong> une approximation, qui suppose que les requêtes de la minute précédente étaient réparties de façon régulière. En pratique, elle est très proche de la réalité.</li>
</ul>
<h3 id="le-token-bucket-seau-a-jetons">Le token bucket (seau à jetons)</h3>
<p>Chaque client a un seau qui contient jusqu&#39;à <code>capacity</code> jetons, rempli à un rythme régulier, <code>rate</code>. Chaque requête prend un jeton ; s&#39;il n&#39;en reste plus, elle est rejetée.</p>
<ul>
<li><strong>Avantages :</strong> il autorise de <strong>courtes rafales</strong> (jusqu&#39;à la capacité) tout en respectant le débit <strong>moyen</strong>. Deux nombres par client : les jetons restants et l&#39;heure du dernier remplissage. C&#39;est ce qu&#39;utilisent AWS, Stripe et la plupart des API gateways.</li>
<li><strong>Inconvénients :</strong> deux réglages à ajuster au lieu d&#39;un.</li>
</ul>
<h3 id="le-leaky-bucket-seau-perce">Le leaky bucket (seau percé)</h3>
<p>Les requêtes entrent dans une file traitée à un rythme fixe ; quand la file est pleine, les nouvelles requêtes sont abandonnées.</p>
<ul>
<li><strong>Avantages :</strong> un débit de sortie parfaitement régulier, idéal devant un système fragile en aval.</li>
<li><strong>Inconvénients :</strong> les requêtes attendent au lieu de recevoir une réponse tout de suite, ce qui convient mieux au lissage du trafic qu&#39;à la vérification par oui ou non d&#39;une API.</li>
</ul>
<h3 id="lequel-choisir">Lequel choisir ?</h3>
<div data-table-scroll><table>
<thead>
<tr>
<th>Algorithme</th>
<th>Mémoire par client</th>
<th>Rafales au changement de fenêtre</th>
<th>Autorise des rafales prévues</th>
<th>Exact</th>
</tr>
</thead>
<tbody><tr>
<td>Fenêtre fixe</td>
<td>1 compteur</td>
<td>Oui, jusqu&#39;à 2×</td>
<td>Non</td>
<td>Par fenêtre seulement</td>
</tr>
<tr>
<td>Journal à fenêtre glissante</td>
<td>1 entrée par requête</td>
<td>Non</td>
<td>Non</td>
<td>Oui</td>
</tr>
<tr>
<td>Compteur à fenêtre glissante</td>
<td>2 compteurs</td>
<td>Non</td>
<td>Non</td>
<td>Presque</td>
</tr>
<tr>
<td>Token bucket</td>
<td>2 nombres</td>
<td>Non</td>
<td>Oui, jusqu&#39;à la capacité</td>
<td>Oui, pour sa règle</td>
</tr>
<tr>
<td>Leaky bucket</td>
<td>Une file</td>
<td>Non</td>
<td>Non, il lisse</td>
<td>Oui, pour sa règle</td>
</tr>
</tbody></table>
</div>
<p>Pour une API publique, le <strong>token bucket</strong> est la réponse habituelle : les clients obtiennent le débit régulier pour lequel ils paient, plus un peu de marge pour les rafales, comme le chargement d&#39;une page qui lance 10 requêtes d&#39;un coup. Si l&#39;exigence est vraiment « jamais plus de 100 sur 60 secondes, n&#39;importe lesquelles », utilisez le <strong>compteur à fenêtre glissante</strong>.</p>
<h2 id="ou-se-trouve-le-compteur-un-stockage-partage">Où se trouve le compteur : un stockage partagé</h2>
<p>Tous les serveurs doivent voir le même compte : les compteurs vont donc dans un stockage partagé et rapide. <strong>Redis</strong> est le choix habituel : il est en mémoire, il répond en bien moins d&#39;une milliseconde et il sait faire expirer les clés tout seul.</p>
<h3 id="ne-lisez-pas-pour-ecrire-ensuite">Ne lisez pas pour écrire ensuite</h3>
<p>Le code tentant lit le compteur, le vérifie, puis l&#39;écrit :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// À éviter : deux serveurs peuvent lire 99 en même temps, et tous deux autorisent.</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> count</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> redis.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">get</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (count </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 100</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    redis.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key, count </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> true</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> false</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Deux serveurs peuvent lire 99 au même moment, autoriser tous les deux, et écrire tous les deux 100 : une requête de trop. Sous forte charge, il en passe bien plus. La vérification et la mise à jour doivent former <strong>une seule étape atomique</strong>.</p>
<h3 id="une-fenetre-fixe-avec-incr">Une fenêtre fixe avec INCR</h3>
<p>La commande <code>INCR</code> de Redis ajoute un et renvoie la nouvelle valeur de façon atomique : elle fait donc à la fois la vérification et la mise à jour :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">INCR</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rate:key_abc:202611161201</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">EXPIRE</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rate:key_abc:202611161201</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 60</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> NX</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La minute fait partie de la clé, donc chaque fenêtre a un compteur neuf, et <code>EXPIRE … NX</code> (Redis 7) ne fixe l&#39;expiration que si la clé n&#39;en a pas encore. Si <code>INCR</code> renvoie plus de 100, rejetez. Envoyez les deux commandes en un seul aller-retour, dans une transaction <code>MULTI</code>, pour qu&#39;un crash entre les deux ne puisse pas laisser un compteur sans expiration.</p>
<h3 id="un-token-bucket-avec-un-script-lua">Un token bucket avec un script Lua</h3>
<p>Un token bucket lit deux valeurs, calcule, puis écrit deux valeurs. Cela fait plusieurs commandes : il lui faut donc un <strong>script Lua</strong>, que Redis exécute de façon atomique, sans aucune autre commande au milieu :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>-- KEYS[1] : le seau. ARGV : capacité, jetons ajoutés par seconde, heure actuelle en ms.</span></span>
<span class="line"><span>local capacity = tonumber(ARGV[1])</span></span>
<span class="line"><span>local rate     = tonumber(ARGV[2])</span></span>
<span class="line"><span>local now      = tonumber(ARGV[3])</span></span>
<span class="line"><span></span></span>
<span class="line"><span>local bucket = redis.call("HMGET", KEYS[1], "tokens", "updated")</span></span>
<span class="line"><span>local tokens  = tonumber(bucket[1]) or capacity</span></span>
<span class="line"><span>local updated = tonumber(bucket[2]) or now</span></span>
<span class="line"><span></span></span>
<span class="line"><span>-- Remplir selon le temps écoulé, sans dépasser la capacité.</span></span>
<span class="line"><span>tokens = math.min(capacity, tokens + (now - updated) / 1000 * rate)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>local allowed = tokens >= 1</span></span>
<span class="line"><span>if allowed then tokens = tokens - 1 end</span></span>
<span class="line"><span></span></span>
<span class="line"><span>redis.call("HSET", KEYS[1], "tokens", tokens, "updated", now)</span></span>
<span class="line"><span>redis.call("PEXPIRE", KEYS[1], math.ceil(capacity / rate * 1000))</span></span>
<span class="line"><span>return { allowed and 1 or 0, math.floor(tokens) }</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>L&#39;expiration est le temps qu&#39;il faut à un seau pour se remplir complètement : passé ce délai, un seau absent et un seau plein reviennent au même, donc les clients inactifs ne coûtent aucune mémoire.</p>
<p>Ne passez <code>now</code> depuis les serveurs d&#39;application que si leurs horloges sont synchronisées. Sinon, lisez l&#39;horloge de Redis avec <code>redis.call(&quot;TIME&quot;)</code> dans le script, pour que tous les serveurs soient d&#39;accord sur l&#39;heure.</p>
<h2 id="le-filtre-dans-l-application">Le filtre dans l&#39;application</h2>
<p>Le rate limiter s&#39;exécute avant tout code métier. Avec Spring, un filtre s&#39;en charge :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Component</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> class</span><span style="color:#953800;--shiki-dark:#FFA657"> RateLimitFilter</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> extends</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> OncePerRequestFilter</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> RateLimiter</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> limiter;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    public</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> RateLimitFilter</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(RateLimiter </span><span style="color:#953800;--shiki-dark:#FFA657">limiter</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        this</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.limiter </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> limiter;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Override</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    protected</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> doFilterInternal</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(HttpServletRequest </span><span style="color:#953800;--shiki-dark:#FFA657">request</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                                    HttpServletResponse </span><span style="color:#953800;--shiki-dark:#FFA657">response</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                                    FilterChain </span><span style="color:#953800;--shiki-dark:#FFA657">chain</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            throws</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ServletException, IOException {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> apiKey</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> request.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getHeader</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"X-Api-Key"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        Decision</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> decision</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> limiter.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">tryAcquire</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(apiKey);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        response.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">setHeader</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"RateLimit-Limit"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"100"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        response.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">setHeader</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"RateLimit-Remaining"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                String.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">valueOf</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(decision.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">remaining</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">!</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">decision.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">allowed</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            response.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">setStatus</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">429</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            response.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">setHeader</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Retry-After"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                    String.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">valueOf</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(decision.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">retryAfterSeconds</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        chain.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">doFilter</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(request, response);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Dites aux clients où ils en sont : <code>429 Too Many Requests</code> avec un en-tête <code>Retry-After</code> qui indique combien de secondes attendre, et des en-têtes <code>RateLimit-*</code> sur chaque réponse, pour que les clients bien élevés ralentissent avant de se heurter à la limite.</p>
<h2 id="les-decisions-de-conception-que-demandent-les-recruteurs">Les décisions de conception que demandent les recruteurs</h2>
<p><strong>Sur quoi appliquer la limite ?</strong> Une clé d&#39;API ou un identifiant d&#39;utilisateur est le choix le plus juste. Limiter par adresse IP est la solution de repli pour le trafic anonyme, mais beaucoup d&#39;utilisateurs peuvent partager une adresse derrière le proxy d&#39;une entreprise ou un opérateur mobile, et un seul attaquant peut utiliser beaucoup d&#39;adresses. Souvent, on combine les deux : une limite par clé pour l&#39;usage normal, et une limite par IP sur l&#39;endpoint de connexion contre la force brute.</p>
<p><strong>Où s&#39;exécute-t-il ?</strong> Dans l&#39;<strong>API gateway</strong> ou le load balancer, il arrête les abus avant qu&#39;ils ne vous coûtent quoi que ce soit, et tous les services en profitent sans effort. Dans l&#39;<strong>application</strong>, il peut s&#39;appuyer sur la connaissance du métier, comme une limite plus stricte pour l&#39;offre gratuite ou pour un endpoint coûteux. Les grands systèmes font les deux : une limite large à l&#39;entrée, des limites plus fines à l&#39;intérieur.</p>
<p><strong>Des limites différentes selon les cas.</strong> Les vraies API ont plusieurs règles à la fois : par seconde et par jour, par endpoint, par offre. Chaque règle est un compteur de plus, vérifié dans le même script.</p>
<p><strong>Et si Redis est en panne ?</strong> Il faut choisir :</p>
<ul>
<li><strong>Fail open (laisser passer) :</strong> autoriser toutes les requêtes. L&#39;API reste disponible, sans protection pendant un moment. C&#39;est en général le bon choix pour une API publique.</li>
<li><strong>Fail closed (bloquer) :</strong> rejeter toutes les requêtes. C&#39;est plus sûr pour un endpoint de connexion attaqué, par exemple, mais la panne de Redis devient la vôtre.</li>
</ul>
<p>Quel que soit votre choix, donnez à l&#39;appel Redis un timeout court, de quelques millisecondes, pour qu&#39;un Redis lent ne puisse pas ralentir toutes les requêtes.</p>
<p><strong>La latence à chaque requête.</strong> Un aller-retour vers Redis par requête ne pose en général pas de problème : environ une milliseconde dans le même centre de données. À très fort trafic, chaque serveur peut aussi garder une petite limite locale, ou prendre les jetons dans Redis par lots de 10 : un peu moins de précision, contre beaucoup moins d&#39;appels.</p>
<p><strong>Les clés chaudes.</strong> Un seul très gros client peut beaucoup solliciter une clé Redis. Redis Cluster répartit les clés entre les nœuds, mais une clé donnée se trouve toujours sur un seul nœud. Pour un client géant, répartissez sa limite sur quelques clés et choisissez-en une au hasard.</p>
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
<td>Les requêtes sont réparties sur 10 serveurs</td>
<td>Tous les serveurs comptent dans la même clé Redis</td>
<td>100 par minute au total, pas 1 000</td>
</tr>
<tr>
<td>Deux serveurs vérifient le même client à la fois</td>
<td><code>INCR</code> ou le script Lua est atomique</td>
<td>Aucune requête ne passe entre les mailles</td>
</tr>
<tr>
<td>Une rafale à la fin d&#39;une fenêtre et au début d&#39;une autre</td>
<td>Le token bucket et le compteur à fenêtre glissante n&#39;ont pas de remise à zéro brutale</td>
<td>Pas de rafale à 2×</td>
</tr>
<tr>
<td>Les horloges des serveurs se décalent</td>
<td>Le script lit l&#39;horloge de Redis</td>
<td>Tous les serveurs sont d&#39;accord</td>
</tr>
<tr>
<td>Un client devient inactif</td>
<td>Sa clé expire</td>
<td>Aucune mémoire pour les clients inactifs</td>
</tr>
<tr>
<td>Redis est lent ou en panne</td>
<td>Un timeout court, puis fail open (ou fail closed pour les endpoints sensibles)</td>
<td>L&#39;API reste disponible, ou reste protégée</td>
</tr>
<tr>
<td>Un client atteint la limite</td>
<td><code>429</code> avec les en-têtes <code>Retry-After</code> et <code>RateLimit-*</code></td>
<td>Il sait quand réessayer</td>
</tr>
</tbody></table>
</div>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Choisissez l&#39;algorithme : un <strong>token bucket</strong> pour autoriser de courtes rafales autour d&#39;un débit régulier, ou un <strong>compteur à fenêtre glissante</strong> pour une limite stricte de « N par minute, à tout moment ».</li>
<li>Gardez les compteurs dans <strong>Redis</strong>, partagés par tous les serveurs, avec une expiration pour que les clients inactifs ne coûtent rien.</li>
<li>Rendez la vérification et la mise à jour <strong>atomiques</strong> : <code>INCR</code> pour une fenêtre fixe, un <strong>script Lua</strong> pour un token bucket. Ne lisez jamais pour écrire ensuite.</li>
<li>Exécutez-le <strong>en premier</strong>, dans un filtre ou dans la gateway, et répondez <code>429</code> avec les en-têtes <code>Retry-After</code> et <code>RateLimit-*</code>.</li>
<li>Décidez de ce qui se passe quand Redis tombe, <strong>fail open ou fail closed</strong>, et gardez un timeout court.</li>
</ol>
`,headings:[{id:`la-version-naive`,text:`La version naïve`},{id:`les-algorithmes`,text:`Les algorithmes`},{id:`ou-se-trouve-le-compteur-un-stockage-partage`,text:`Où se trouve le compteur : un stockage partagé`},{id:`le-filtre-dans-l-application`,text:`Le filtre dans l'application`},{id:`les-decisions-de-conception-que-demandent-les-recruteurs`,text:`Les décisions de conception que demandent les recruteurs`},{id:`chaque-panne-et-ce-qui-se-passe`,text:`Chaque panne, et ce qui se passe`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Concevoir un système de notifications`,description:`Envoyez des notifications push, des e-mails et des SMS pour tous les services d'une entreprise, de façon fiable et sans spammer. Une file par canal, nouvelles tentatives sans doublons, préférences des utilisateurs, pics de plusieurs millions et priorités.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/notification-system/`},{title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`,description:`Un client réessaie, un utilisateur double-clique, un serveur plante à mi-chemin. Apprenez à concevoir un endpoint qui crée quand même une seule commande et envoie un seul e-mail, avec les clés d'idempotence et le pattern outbox.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/idempotent-order-api/`},{title:`Concevoir une messagerie comme WhatsApp`,description:`Concevez un chat en temps réel, à deux ou en groupe, pour des centaines de millions d'utilisateurs. Gateways WebSocket, ordre des messages, accusés de réception, utilisateurs hors ligne, diffusion aux groupes, présence et plusieurs appareils.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/chat-system/`},{title:`Ne vendre le dernier billet qu'une seule fois`,description:`Des milliers de personnes veulent acheter les dernières places au même moment. Apprenez à ne jamais vendre plus que votre stock, avec les mises à jour atomiques, les verrous, les versions et les contraintes d'unicité, et à réserver une place pendant le paiement.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/prevent-overselling/`}],relatedPages:[]},learningPaths:[{slug:`ai-engineering`,name:`l'ingénierie IA`,href:`/blog/system-design/rate-limiter/`,stepNumber:13,stepCount:32,stageNumber:3,stageTitle:`Appeler un modèle depuis votre code`,previous:{href:`/fr/learning-paths/ai-engineering/websockets-explained/`,title:`Les WebSockets expliqués étape par étape`},next:{href:`/fr/learning-paths/ai-engineering/embeddings-and-vector-search-explained-with-examples/`,title:`Les embeddings et la recherche vectorielle, expliqués avec des exemples`}},{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/system-design/rate-limiter/`,stepNumber:14,stepCount:22,stageNumber:3,stageTitle:`Les briques de base`,previous:{href:`/fr/learning-paths/system-design/message-queues-explained/`,title:`Files de messages et event streaming expliqués`},next:{href:`/fr/learning-paths/system-design/cap-theorem-and-consistency-models/`,title:`Le théorème CAP et les modèles de cohérence, expliqués`}},{slug:`cyber-security`,name:`la cybersécurité`,href:`/blog/system-design/rate-limiter/`,stepNumber:24,stepCount:32,stageNumber:6,stageTitle:`Protéger, détecter, réagir`,previous:{href:`/fr/learning-paths/cyber-security/build-a-home-security-lab-practice-attacks-safely-and-legally/`,title:`Créer un labo de sécurité chez soi\xA0: s'exercer aux attaques sans danger et en toute légalité`},next:{href:`/fr/learning-paths/cyber-security/git-playground/`,title:`Bac à sable Git`}}]})})}));