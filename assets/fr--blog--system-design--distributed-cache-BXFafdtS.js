import{j as e,t}from"./LoaderHider-DJ_UegGN.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DR_mOA4m.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Concevoir un cache distribué`,description:`Répartissez 500 Go de données en cache sur plusieurs serveurs, avec des lectures en une milliseconde, sans vider le cache quand on ajoute un serveur ni souffrir quand on en perd un. Hachage cohérent, nœuds virtuels, réplication, éviction LRU et clés chaudes.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/distributed-cache/`,html:`<p>Une question classique, proche de « concevez Memcached » ou « concevez Redis Cluster » :</p>
<blockquote>
<p>Construisez un service de cache qui contient <strong>500 Go</strong> de données clé-valeur, répond à <strong>1 million de lectures par seconde</strong> en une milliseconde environ, et continue de marcher quand un serveur est <strong>ajouté ou perdu</strong>. Les valeurs font jusqu&#39;à 1 Mo, et chaque entrée peut avoir un TTL.</p>
</blockquote>
<p>Un seul serveur n&#39;y arrive pas : 500 Go ne tiennent pas à l&#39;aise dans la mémoire d&#39;une machine de cache habituelle, et 1 million de requêtes par seconde dépasse ce qu&#39;un processus traite avec de la marge. Il faut donc <strong>répartir les données sur plusieurs serveurs</strong>, et c&#39;est là que se trouvent les problèmes intéressants. (Comment l&#39;application garde le cache synchronisé avec la base de données est une autre question, traitée dans <a href="/fr/blog/system-design/caching-without-stale-data/">Ajouter un cache sans servir de données périmées</a>.)</p>
<h2 id="la-version-naive">La version naïve</h2>
<p>Prenez 10 serveurs de 64 Go chacun, et choisissez le serveur d&#39;une clé avec un modulo :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> server</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Math.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">floorMod</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">hashCode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(), servers.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">size</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">());</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les clés sont bien réparties et aucune coordination n&#39;est nécessaire : tous les clients calculent la même réponse. Puis le trafic augmente et vous ajoutez un 11e serveur. Maintenant, <code>hash % 11</code> donne une autre réponse que <code>hash % 10</code> pour presque toutes les clés : environ <strong>91 % des clés changent</strong> de serveur. Pour les clients, le cache est soudain vide, aucune requête ne trouve sa réponse, et toute la charge de lecture frappe la base de données d&#39;un coup. Perdre un serveur a le même effet. Avec le modulo, le contenu du cache dépend du <strong>nombre</strong> de serveurs : ce nombre ne peut donc jamais changer sans risque.</p>
<h2 id="etape-1-le-hachage-coherent">Étape 1 : le hachage cohérent</h2>
<p>Placez les serveurs et les clés sur un <strong>anneau</strong> de valeurs de hash, de 0 à 2³² − 1, qui boucle sur lui-même. Chaque serveur reçoit une position (le hash de son nom). Une clé appartient au <strong>premier serveur dans le sens des aiguilles d&#39;une montre</strong> à partir de son propre hash.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>              0</span></span>
<span class="line"><span>         S1 ●     ● k1 → S2</span></span>
<span class="line"><span>      k3 ●           ● S2</span></span>
<span class="line"><span>         S3 ●     ● k2 → S3</span></span>
<span class="line"><span>            (l'anneau boucle)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Quand un serveur arrive, il ne prend que les clés situées entre sa position et le serveur précédent. Quand un serveur part, seules ses clés se déplacent, vers le serveur suivant. Avec N serveurs, en ajouter un déplace environ <strong>1/(N+1)</strong> des clés au lieu de presque toutes : passer de 10 à 11 serveurs en déplace environ 9 %, pas 91 %.</p>
<p>Trouver le serveur est une recherche dichotomique dans une map triée des positions :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> HashRing</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> TreeMap</span><span style="color:#953800;--shiki-dark:#FFA657">&#x3C;</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Long</span><span style="color:#953800;--shiki-dark:#FFA657">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">String</span><span style="color:#953800;--shiki-dark:#FFA657">> </span><span style="color:#1F2328;--shiki-dark:#E6EDF3">ring</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> TreeMap&#x3C;>();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String </span><span style="color:#953800;--shiki-dark:#FFA657">server</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 150</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i</span><span style="color:#CF222E;--shiki-dark:#FF7B72">++</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {          </span><span style="color:#6E7781;--shiki-dark:#8B949E">// nœuds virtuels, voir plus bas</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            ring.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">put</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">hash</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(server </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "#"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> +</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i), server);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> remove</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String </span><span style="color:#953800;--shiki-dark:#FFA657">server</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 150</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i</span><span style="color:#CF222E;--shiki-dark:#FF7B72">++</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) ring.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">remove</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">hash</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(server </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "#"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> +</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    String </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">serverFor</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String </span><span style="color:#953800;--shiki-dark:#FFA657">key</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        var</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> entry</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ring.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">ceilingEntry</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">hash</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (entry </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> null</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ?</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> entry </span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ring.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">firstEntry</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getValue</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>hash</code> doit être une fonction rapide et qui répartit bien, comme MurmurHash ou xxHash, pas <code>String.hashCode()</code>.</p>
<h2 id="etape-2-les-n-uds-virtuels">Étape 2 : les nœuds virtuels</h2>
<p>Avec une seule position par serveur, les arcs entre les serveurs sont inégaux, par hasard : un serveur peut posséder 25 % de l&#39;anneau et un autre 4 %. Et quand un serveur meurt, <strong>toutes</strong> ses clés vont à un seul voisin, qui risque alors de tomber aussi.</p>
<p>La solution est de donner à chaque serveur beaucoup de positions, appelées <strong>nœuds virtuels</strong> : 100 à 200 par serveur, en général. Chaque serveur possède alors de nombreux petits arcs dispersés sur l&#39;anneau : la charge s&#39;équilibre, et les clés d&#39;un serveur mort se répartissent sur tous les autres. Les nœuds virtuels gèrent aussi des machines de tailles différentes : un serveur avec deux fois plus de mémoire reçoit deux fois plus de nœuds virtuels.</p>
<h2 id="etape-3-qui-connait-l-anneau">Étape 3 : qui connaît l&#39;anneau ?</h2>
<p>Tous les clients doivent être d&#39;accord sur l&#39;anneau, sinon ils liront et écriront la même clé sur des serveurs différents. Deux conceptions courantes :</p>
<ul>
<li><strong>Des clients intelligents</strong> (à la Memcached) : la librairie cliente garde la liste des serveurs et calcule elle-même le hash des clés. Un seul saut réseau, pas de proxy. La liste des serveurs vient de la configuration, ou d&#39;un service comme ZooKeeper ou etcd qui prévient les clients quand elle change.</li>
<li><strong>Une couche de proxy</strong> (comme Twemproxy ou Envoy) : les clients parlent à un proxy, qui fait le routage. Les clients sont plus simples, dans n&#39;importe quel langage, au prix d&#39;un saut de plus.</li>
</ul>
<p><strong>Redis Cluster</strong> utilise une variante : au lieu d&#39;un anneau, il découpe les clés en <strong>16 384 hash slots</strong> (<code>CRC16(key) mod 16384</code>) et attribue des plages de slots aux serveurs. Ajouter un serveur revient à lui déplacer quelques slots. Un client qui interroge le mauvais serveur reçoit une redirection <code>MOVED</code> et met à jour sa table des slots. L&#39;idée est la même, et le rééquilibrage est plus facile à faire avec précision.</p>
<h2 id="etape-4-a-l-interieur-d-un-serveur">Étape 4 : à l&#39;intérieur d&#39;un serveur</h2>
<p>Chaque serveur est une table de hachage en mémoire, avec une limite de mémoire. Quand il est plein et qu&#39;une nouvelle clé arrive, quelque chose doit partir : c&#39;est l&#39;<strong>éviction</strong>.</p>
<ul>
<li><strong>LRU (least recently used, la moins récemment utilisée)</strong> est le choix habituel : une table de hachage pour les recherches, plus une liste doublement chaînée triée par dernier accès. Une lecture déplace l&#39;entrée en tête ; l&#39;éviction retire celle de la fin. Les deux sont en O(1).</li>
<li><strong>LFU (least frequently used, la moins souvent utilisée)</strong> garde les clés populaires même si elles n&#39;ont pas été lues ces dernières secondes ; elle résiste mieux aux parcours ponctuels de nombreuses clés.</li>
<li>Redis fait une approximation de LRU et LFU : il <strong>échantillonne</strong> quelques clés et évince la meilleure candidate, ce qui économise la mémoire d&#39;une liste chaînée complète.</li>
</ul>
<p>Le <strong>TTL</strong> est vérifié à la lecture (une entrée expirée est traitée comme absente et supprimée), et une tâche de fond échantillonne des clés et retire celles qui ont expiré, pour que les clés oubliées ne restent pas en mémoire pour toujours.</p>
<p>Pour aller vite, un serveur gère beaucoup de connexions avec des entrées-sorties non bloquantes. Redis utilise un seul thread pour les commandes, ce qui évite les verrous ; Memcached utilise plusieurs threads avec des verrous fins. Les deux dépassent largement 100 000 opérations par seconde et par serveur.</p>
<h2 id="etape-5-la-replication">Étape 5 : la réplication</h2>
<p>Un cache peut perdre des données, puisque la base les a toujours, mais perdre un serveur provoque quand même une rafale de lectures sans réponse sur sa part des clés. Dans un grand cluster, cette rafale peut faire mal à la base. Chaque shard reçoit donc un <strong>réplica</strong> :</p>
<ul>
<li>Les écritures vont au primaire, qui les copie vers un ou deux réplicas de façon <strong>asynchrone</strong>. Attendre les réplicas ralentirait chaque écriture.</li>
<li>Si le primaire meurt, un réplica est <strong>promu</strong>. Quelques-unes des dernières écritures peuvent être perdues ; pour un cache, c&#39;est acceptable.</li>
<li>Les réplicas peuvent aussi servir des lectures, ce qui soulage les shards très sollicités, au prix de valeurs parfois légèrement périmées.</li>
</ul>
<p>La détection des pannes utilise des heartbeats (des signaux de vie) : les serveurs s&#39;interrogent entre eux, et quand une majorité s&#39;accorde à dire qu&#39;un primaire est injoignable, un réplica prend le relais (Redis Cluster et Redis Sentinel marchent tous les deux ainsi). Exiger une majorité évite le « split brain », où une courte coupure réseau crée deux primaires.</p>
<h2 id="etape-6-les-cles-chaudes">Étape 6 : les clés chaudes</h2>
<p>Le hachage cohérent répartit bien les <strong>clés</strong>, pas le <strong>trafic</strong>. Si une clé, comme la page d&#39;accueil ou le profil d&#39;une célébrité, reçoit 200 000 lectures par seconde, elles vont toutes au même serveur, et il sature.</p>
<ul>
<li><strong>Un cache local dans l&#39;application :</strong> gardez les clés les plus chaudes dans la mémoire de chaque serveur applicatif (par exemple avec Caffeine) pendant quelques secondes. La plupart des lectures n&#39;atteignent jamais le cluster de cache.</li>
<li><strong>Répliquer la clé chaude :</strong> stockez des copies sous <code>home#1</code> … <code>home#10</code>, réparties sur des serveurs différents, et faites choisir une copie au hasard à chaque lecture. Les écritures mettent à jour toutes les copies.</li>
<li><strong>Lire depuis les réplicas</strong> de ce shard.</li>
</ul>
<p>Pour trouver les clés chaudes, échantillonnez les requêtes sur les clients ou les serveurs et comptez les clés les plus demandées sur une courte période.</p>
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
<td>Un serveur est ajouté</td>
<td>Le hachage cohérent ne déplace que les clés de ses arcs</td>
<td>Environ 1/N des clés manquent une fois, pas toutes</td>
</tr>
<tr>
<td>Un serveur plante</td>
<td>Son réplica est promu ; avec les nœuds virtuels, sa charge se répartit bien</td>
<td>Une courte perturbation, pas de réaction en chaîne</td>
</tr>
<tr>
<td>Le primaire meurt avant de répliquer</td>
<td>Les dernières écritures de ce shard sont perdues</td>
<td>Quelques lectures de plus dans la base</td>
</tr>
<tr>
<td>Les clients ont des listes différentes</td>
<td>La même clé est lue et écrite sur des serveurs différents</td>
<td>Lectures périmées jusqu&#39;à ce que les listes concordent</td>
</tr>
<tr>
<td>Une coupure réseau isole un primaire</td>
<td>La bascule exige un vote à la majorité</td>
<td>Pas de split brain</td>
</tr>
<tr>
<td>La mémoire est pleine</td>
<td>LRU ou LFU évince les entrées les moins utiles</td>
<td>Un peu moins de réponses en cache, aucune erreur</td>
</tr>
<tr>
<td>Une clé reçoit un trafic énorme</td>
<td>Le cache local ou des copies de la clé répartissent les lectures</td>
<td>Aucun serveur surchargé à lui seul</td>
</tr>
<tr>
<td>Une valeur fait 50 Mo</td>
<td>Refusée au-delà d&#39;une taille limite</td>
<td>Aucun serveur bloqué par l&#39;envoi d&#39;une seule valeur</td>
</tr>
</tbody></table>
</div>
<h2 id="les-details-que-demandent-les-recruteurs">Les détails que demandent les recruteurs</h2>
<p><strong>Pourquoi ne pas utiliser simplement le cache de la base de données ?</strong> Il est sur la même machine que la base et partage ses limites. Une couche de cache séparée monte en charge indépendamment et décharge complètement la base de ces lectures.</p>
<p><strong>Pourquoi une réplication asynchrone ?</strong> Parce qu&#39;un cache échange un peu de durabilité contre de la vitesse. Si perdre quelques écritures récentes était inacceptable, ce ne serait pas un cache ; ce serait une base de données.</p>
<p><strong>Combien de nœuds virtuels ?</strong> Assez pour garder les écarts à quelques pour cent : 100 à 200 par serveur, en général. Plus de nœuds donnent un anneau plus gros à stocker et à parcourir, mais il reste minuscule.</p>
<p><strong>Hachage cohérent ou hash slots ?</strong> Les deux déplacent peu de clés quand les serveurs changent. Les hash slots rendent les déplacements explicites et faciles à contrôler (déplacer le slot 1 000 vers le serveur 7) ; un anneau n&#39;a pas besoin d&#39;attribution centrale. Redis Cluster utilise des slots ; beaucoup de clients Memcached utilisent un anneau.</p>
<p><strong>Comment un client obtient-il la dernière liste des serveurs ?</strong> Il s&#39;abonne à un service de coordination (ZooKeeper, etcd, Consul) ou la rafraîchit auprès du cluster, comme avec les redirections <code>MOVED</code> et la commande <code>CLUSTER SHARDS</code> de Redis Cluster.</p>
<p><strong>Et avec plusieurs centres de données ?</strong> En général, un cluster de cache par région, chacun rempli depuis le réplica local de la base. Garder les caches synchronisés entre régions en vaut rarement la peine ; l&#39;approche habituelle est d&#39;envoyer des messages d&#39;invalidation dans chaque région.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Répartissez les données sur plusieurs serveurs ; un simple <code>hash % N</code> déplace presque toutes les clés quand N change, il est donc inutilisable.</li>
<li>Utilisez le hachage cohérent : serveurs et clés sur un anneau, chaque clé appartenant au serveur suivant dans le sens des aiguilles d&#39;une montre. Un changement ne déplace qu&#39;environ 1/N des clés.</li>
<li>Donnez à chaque serveur 100 à 200 nœuds virtuels, pour équilibrer la charge et répartir les clés d&#39;un serveur mort sur tous les autres.</li>
<li>Routez avec des clients intelligents ou un proxy, qui partagent la même liste de serveurs venue d&#39;un service de coordination ; ou utilisez des hash slots comme Redis Cluster.</li>
<li>Chaque serveur est une table en mémoire avec une éviction LRU ou LFU, et une expiration des TTL à la lecture et en tâche de fond.</li>
<li>Répliquez chaque shard de façon asynchrone et promouvez un réplica en cas de panne, par décision d&#39;une majorité, pour éviter le split brain.</li>
<li>Gérez les clés chaudes avec un cache local court dans l&#39;application, des copies de la clé sur plusieurs serveurs, ou des lectures sur les réplicas.</li>
</ol>
`,headings:[{id:`la-version-naive`,text:`La version naïve`},{id:`etape-1-le-hachage-coherent`,text:`Étape 1 : le hachage cohérent`},{id:`etape-2-les-n-uds-virtuels`,text:`Étape 2 : les nœuds virtuels`},{id:`etape-3-qui-connait-l-anneau`,text:`Étape 3 : qui connaît l'anneau ?`},{id:`etape-4-a-l-interieur-d-un-serveur`,text:`Étape 4 : à l'intérieur d'un serveur`},{id:`etape-5-la-replication`,text:`Étape 5 : la réplication`},{id:`etape-6-les-cles-chaudes`,text:`Étape 6 : les clés chaudes`},{id:`chaque-panne-et-ce-qui-se-passe`,text:`Chaque panne, et ce qui se passe`},{id:`les-details-que-demandent-les-recruteurs`,text:`Les détails que demandent les recruteurs`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Concevoir un fil d'actualité`,description:`Affichez à chaque utilisateur les derniers posts des personnes qu'il suit, en quelques millisecondes, pour 200 millions d'utilisateurs. Diffusion à l'écriture ou à la lecture, le problème des célébrités, caches de fils dans Redis, classement et pagination.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/news-feed/`},{title:`Concevoir un raccourcisseur d'URL`,description:`Transformez de longs liens en codes courts et redirigez des millions de clics par jour, vite. Générez des codes uniques sans collision, mettez en cache les liens populaires, comptez les clics sans ralentir les redirections et choisissez entre 301 et 302.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/url-shortener/`},{title:`Concevoir un rate limiter pour une API`,description:`Autorisez 100 requêtes par minute à chaque client, sur plusieurs serveurs, sans laisser passer les rafales ni ralentir chaque requête. Comparez fenêtres fixes, fenêtres glissantes et token bucket, puis construisez un rate limiter avec Redis.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/rate-limiter/`},{title:`Concevoir un système de notifications`,description:`Envoyez des notifications push, des e-mails et des SMS pour tous les services d'une entreprise, de façon fiable et sans spammer. Une file par canal, nouvelles tentatives sans doublons, préférences des utilisateurs, pics de plusieurs millions et priorités.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/notification-system/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/system-design/distributed-cache/`,stepNumber:16,stepCount:67,stageNumber:3,stageTitle:`Le stockage des données`,previous:{href:`/fr/learning-paths/aws-developer-associate/amazon-s3-for-developers/`,title:`Amazon S3 pour les développeurs\xA0: envois, URL présignées et événements`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-caching-and-relational-databases/`,title:`RDS, ElastiCache, DAX et CloudFront\xA0: données et cache sur AWS`}}]})})}));