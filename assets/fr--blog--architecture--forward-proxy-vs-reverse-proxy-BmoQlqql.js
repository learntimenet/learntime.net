import{j as e,t}from"./LoaderHider-BLLmzri8.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-BRVIPYL5.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Forward proxy ou reverse proxy, la différence expliquée simplement`,description:`Ce qu'est un serveur proxy, la différence entre un forward proxy et un reverse proxy, à quoi sert chacun, une configuration Nginx de reverse proxy qui fonctionne, curl à travers un proxy, X-Forwarded-For, et le lien entre un reverse proxy, un load balancer et une API gateway.`,date:`2026-12-22`,urlPath:`/fr/blog/architecture/forward-proxy-vs-reverse-proxy/`,html:`<p>On entend le mot « proxy » partout : le proxy de l&#39;entreprise qui bloque certains sites, le reverse proxy Nginx devant votre application, les « paramètres du proxy » de votre navigateur. Ce sont tous des proxys, mais ils se placent de part et d&#39;autre d&#39;internet et résolvent des problèmes opposés. Ce guide explique ce qu&#39;est un proxy, ce qui distingue un <strong>forward proxy</strong> (proxy direct) d&#39;un <strong>reverse proxy</strong> (proxy inverse), et comment mettre en place et utiliser chacun, avec de vraies commandes et une configuration Nginx à copier.</p>
<h2 id="qu-est-ce-qu-un-proxy">Qu&#39;est-ce qu&#39;un proxy</h2>
<p>Un <strong>proxy</strong> est un serveur placé au milieu d&#39;une conversation. Au lieu de parler directement à un serveur, vous parlez au proxy, et le proxy parle au serveur pour vous. La réponse revient par le même chemin.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Sans proxy :  Client  ----------------------->  Serveur</span></span>
<span class="line"><span>Avec proxy :  Client  ---->  Proxy  ---------->  Serveur</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>En anglais, le mot vient de la vie courante : « voter par proxy », c&#39;est voter par procuration. Si vous ne pouvez pas venir à une réunion, un collègue vote à votre place. Il agit en votre nom.</p>
<p>Comme chaque requête passe par lui, un proxy peut la lire, la modifier, la bloquer, mettre la réponse en cache ou l&#39;envoyer ailleurs. La seule question est : <strong>pour qui le proxy travaille-t-il ?</strong> Toute la différence entre les deux types est là.</p>
<h2 id="le-forward-proxy-travaille-pour-le-client">Le forward proxy travaille pour le client</h2>
<p>Un <strong>forward proxy</strong> se place devant les <strong>clients</strong>, le plus souvent dans une entreprise, une école ou votre propre réseau. Les clients savent qu&#39;il existe et lui envoient volontairement leurs requêtes. Le proxy va ensuite sur internet à leur place.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>  Votre réseau                      Internet</span></span>
<span class="line"><span>┌──────────────────┐</span></span>
<span class="line"><span>│ Portable  ──┐    │</span></span>
<span class="line"><span>│ Téléphone ──┼──> Forward proxy ──────> example.com</span></span>
<span class="line"><span>│ Serveur   ──┘    │                   (voit l'IP du proxy)</span></span>
<span class="line"><span>└──────────────────┘</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>À quoi il sert :</p>
<ul>
<li><strong>Contrôler et filtrer</strong> : une entreprise bloque certains sites, ou enregistre les sites visités.</li>
<li><strong>Protéger la vie privée</strong> : le site voit l&#39;adresse IP du proxy, pas la vôtre.</li>
<li><strong>Contourner des restrictions</strong> : accéder à un site bloqué sur votre réseau, ou qui ne répond que depuis un autre pays.</li>
<li><strong>Mettre en cache</strong> : quand cent ordinateurs téléchargent la même mise à jour, elle n&#39;est récupérée qu&#39;une fois.</li>
<li><strong>Avoir un seul point de sortie</strong> : les serveurs d&#39;un réseau privé n&#39;accèdent à internet que par le proxy, et le pare-feu n&#39;a qu&#39;une porte à surveiller.</li>
</ul>
<p>Le point clé : <strong>le serveur ne sait pas qui est le vrai client</strong>. Il ne voit que le proxy.</p>
<h2 id="le-reverse-proxy-travaille-pour-le-serveur">Le reverse proxy travaille pour le serveur</h2>
<p>Un <strong>reverse proxy</strong> se place devant les <strong>serveurs</strong>. Les visiteurs ne savent pas qu&#39;il est là : ils pensent parler à <code>example.com</code>, et le reverse proxy transmet discrètement chaque requête à l&#39;un des serveurs placés derrière lui.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span> Internet                       Vos serveurs</span></span>
<span class="line"><span>                                ┌────────────────────┐</span></span>
<span class="line"><span>Navigateur ──┐                  │      ┌──> App 1    │</span></span>
<span class="line"><span>Téléphone  ──┼──> Reverse proxy ┼──────┼──> App 2    │</span></span>
<span class="line"><span>Bot        ──┘   (example.com)  │      └──> API      │</span></span>
<span class="line"><span>                                └────────────────────┘</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>À quoi il sert :</p>
<ul>
<li><strong>Une seule adresse publique</strong> : seul le proxy est accessible depuis internet. Vos applications écoutent sur des ports privés, comme <code>localhost:3000</code>.</li>
<li><strong>La terminaison TLS</strong> : le proxy gère HTTPS et le certificat, et parle en HTTP simple aux applications sur le réseau privé. Les certificats se renouvellent à un seul endroit.</li>
<li><strong>La répartition de charge</strong> : il distribue les requêtes entre plusieurs copies de l&#39;application, et évite celle qui est en panne.</li>
<li><strong>Le routage</strong> : <code>/api/</code> va vers l&#39;API, tout le reste vers le frontend, le tout sur un seul domaine.</li>
<li><strong>Le cache et la compression</strong> : il sert les fichiers statiques et les pages en cache sans solliciter l&#39;application, et compresse les réponses en gzip ou Brotli.</li>
<li><strong>La protection</strong> : il limite le débit, bloque les mauvaises requêtes, et masque quels logiciels et combien de serveurs vous utilisez.</li>
</ul>
<p>Ici, le point clé est l&#39;image inversée du précédent : <strong>le client ne sait pas quel serveur a vraiment répondu</strong>. Il ne voit que le proxy.</p>
<h2 id="la-difference-en-un-tableau">La différence en un tableau</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Forward proxy</th>
<th>Reverse proxy</th>
</tr>
</thead>
<tbody><tr>
<td>Se place devant</td>
<td>Les clients</td>
<td>Les serveurs</td>
</tr>
<tr>
<td>Travaille pour</td>
<td>Ceux qui naviguent</td>
<td>Ceux qui gèrent le site</td>
</tr>
<tr>
<td>Qui le met en place</td>
<td>Le client (ou son entreprise)</td>
<td>Le propriétaire du site</td>
</tr>
<tr>
<td>Qui sait qu&#39;il est là</td>
<td>Le client</td>
<td>Seulement le propriétaire du site</td>
</tr>
<tr>
<td>Masque</td>
<td>Le client au serveur</td>
<td>Les serveurs au client</td>
</tr>
<tr>
<td>Rôles typiques</td>
<td>Filtrage, vie privée, téléchargements mis en cache</td>
<td>HTTPS, répartition de charge, routage, cache</td>
</tr>
<tr>
<td>Logiciels typiques</td>
<td>Squid, proxys d&#39;entreprise</td>
<td>Nginx, HAProxy, Caddy, Traefik, Envoy</td>
</tr>
<tr>
<td>Exemple</td>
<td>Le proxy web de votre bureau</td>
<td>Nginx devant une application Node ou Java</td>
</tr>
</tbody></table>
</div>
<p>Une façon simple de s&#39;en souvenir : un forward proxy est <strong>votre</strong> assistant, qui passe des appels en votre nom. Un reverse proxy est le standardiste <strong>de l&#39;entreprise</strong>, qui décroche et vous met en relation avec la bonne personne.</p>
<h2 id="un-reverse-proxy-avec-nginx">Un reverse proxy avec Nginx</h2>
<p>Voici le montage le plus courant : une application Node, Python ou Java écoute sur <code>localhost:3000</code>, et Nginx répond sur le port 80 et lui transmet chaque requête.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>server {</span></span>
<span class="line"><span>    listen 80;</span></span>
<span class="line"><span>    server_name example.com;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    location / {</span></span>
<span class="line"><span>        proxy_pass http://127.0.0.1:3000;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        proxy_set_header Host              $host;</span></span>
<span class="line"><span>        proxy_set_header X-Real-IP         $remote_addr;</span></span>
<span class="line"><span>        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;</span></span>
<span class="line"><span>        proxy_set_header X-Forwarded-Proto $scheme;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li><code>proxy_pass</code> est la ligne qui fait de Nginx un reverse proxy : elle envoie la requête à l&#39;application.</li>
<li>Les lignes <code>proxy_set_header</code> comptent, car du point de vue de l&#39;application, <strong>toutes les requêtes viennent maintenant de Nginx</strong>, à l&#39;adresse <code>127.0.0.1</code>. Sans elles, vos logs affichent la même IP pour tous les visiteurs, et l&#39;application ne peut pas savoir si le visiteur utilisait HTTPS.</li>
<li><code>X-Forwarded-For</code> transporte l&#39;IP du vrai client. Chaque proxy traversé ajoute l&#39;adresse dont il a reçu la requête : ce peut donc être une liste, comme <code>203.0.113.7, 198.51.100.2</code>.</li>
<li><code>X-Forwarded-Proto</code> indique si le visiteur utilisait <code>http</code> ou <code>https</code>, pour que l&#39;application construise les bons liens et les bonnes redirections.</li>
</ul>
<p>(<code>203.0.113.7</code> et <code>198.51.100.2</code> sont des adresses réservées à la documentation, utilisées ici comme simples exemples.)</p>
<p>Pour router selon le chemin, ajoutez d&#39;autres blocs <code>location</code>. Nginx choisit le préfixe correspondant le plus long :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>location /api/ {</span></span>
<span class="line"><span>    proxy_pass http://127.0.0.1:8080;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>location / {</span></span>
<span class="line"><span>    proxy_pass http://127.0.0.1:3000;</span></span>
<span class="line"><span>}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Et pour répartir la charge entre plusieurs copies de l&#39;application, listez-les dans un <code>upstream</code> et faites pointer <code>proxy_pass</code> dessus :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>upstream app {</span></span>
<span class="line"><span>    server 127.0.0.1:3000;</span></span>
<span class="line"><span>    server 127.0.0.1:3001;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>server {</span></span>
<span class="line"><span>    listen 80;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    location / {</span></span>
<span class="line"><span>        proxy_pass http://app;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Par défaut, Nginx envoie les requêtes à chaque serveur à tour de rôle (round robin). Lancez <code>sudo nginx -t</code> pour vérifier la configuration, puis <code>sudo nginx -s reload</code> pour l&#39;appliquer sans couper les connexions.</p>
<h2 id="utiliser-un-forward-proxy-avec-curl">Utiliser un forward proxy avec curl</h2>
<p>Côté client, c&#39;est à vous de dire à vos outils d&#39;utiliser le proxy. Avec <code>curl</code>, c&#39;est l&#39;option <code>-x</code>. Si vous faites tourner Squid, un forward proxy très répandu, sur votre machine, il écoute par défaut sur le port 3128 :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -x</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> http://localhost:3128</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://example.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La plupart des outils en ligne de commande, dont <code>curl</code>, <code>pip</code>, <code>npm</code> et <code>git</code>, lisent aussi le proxy dans des variables d&#39;environnement :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">export</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> HTTPS_PROXY</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">http://localhost:3128</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">export</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> NO_PROXY</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">localhost,127.0.0.1</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://example.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>NO_PROXY</code> liste les hôtes à joindre directement. Certains outils ne lisent que les noms en minuscules (<code>https_proxy</code>) : on définit donc souvent les deux.</p>
<p>Et HTTPS ? Le proxy ne peut pas lire le trafic chiffré. Le client envoie donc <code>CONNECT example.com:443</code>, le proxy ouvre une connexion TCP vers le site et, à partir de là, il ne fait que passer des octets dans les deux sens : c&#39;est un tunnel. Le handshake TLS a lieu entre votre client et le vrai site : le proxy voit donc quel site vous visitez, mais ni les pages ni les mots de passe. Les entreprises qui doivent lire le trafic HTTPS installent leur propre certificat sur chaque ordinateur professionnel et déchiffrent le trafic dans le proxy. C&#39;est pourquoi cela ne marche que sur les machines qu&#39;elles contrôlent.</p>
<h2 id="reverse-proxy-load-balancer-ou-api-gateway">Reverse proxy, load balancer ou API gateway</h2>
<p>Ces trois notions se recoupent beaucoup, et un même programme joue souvent les trois rôles :</p>
<ul>
<li>Un <strong>reverse proxy</strong> est l&#39;idée générale : un serveur devant d&#39;autres, qui leur transmet les requêtes.</li>
<li>Un <strong>load balancer</strong> est un reverse proxy dont le rôle principal est de répartir le trafic entre plusieurs copies de la même application, et de ne plus en envoyer à celles qui sont en mauvaise santé. Certains load balancers travaillent plus bas, avec des connexions TCP plutôt que des requêtes HTTP. Voir <a href="/fr/blog/architecture/load-balancers-explained/">Le load balancer expliqué</a>.</li>
<li>Une <strong>API gateway</strong> est un reverse proxy pour les API, avec plus de fonctions : vérifier les clés d&#39;API ou les jetons, limiter le débit par client, transformer une requête en appels à plusieurs services, et fournir des statistiques d&#39;utilisation. Kong, AWS API Gateway et Apigee en sont des exemples.</li>
</ul>
<p>Tout load balancer et toute API gateway sont donc des sortes de reverse proxy, mais un reverse proxy n&#39;a pas forcément de charge à répartir : Nginx devant une seule application reste un reverse proxy.</p>
<p>Les CDN comme Cloudflare ou CloudFront sont aussi des reverse proxys, répartis dans des centaines de villes : les visiteurs parlent au plus proche, qui sert des fichiers en cache ou interroge votre serveur.</p>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<ul>
<li><strong>Faire aveuglément confiance à X-Forwarded-For.</strong> N&#39;importe qui peut envoyer cet en-tête. Ne vous fiez qu&#39;aux adresses ajoutées par vos propres proxys : dans Nginx avec <code>set_real_ip_from</code>, dans Express avec <code>app.set(&quot;trust proxy&quot;, 1)</code>, dans Spring Boot avec <code>server.forward-headers-strategy</code>.</li>
<li><strong>Les boucles de redirection derrière HTTPS.</strong> Le proxy parle en HTTP simple à l&#39;application, l&#39;application croit que le visiteur utilisait HTTP et le redirige vers HTTPS, sans fin. Transmettez <code>X-Forwarded-Proto</code> et dites à l&#39;application de le lire.</li>
<li><strong>Les WebSockets qui ne se connectent pas.</strong> Un WebSocket commence par une requête HTTP avec <code>Upgrade: websocket</code>, et Nginx ne transmet pas cet en-tête par défaut. Ajoutez <code>proxy_http_version 1.1;</code>, <code>proxy_set_header Upgrade $http_upgrade;</code> et <code>proxy_set_header Connection &quot;upgrade&quot;;</code>.</li>
<li><strong>Les délais d&#39;attente.</strong> Par défaut, Nginx attend l&#39;application 60 secondes (<code>proxy_read_timeout</code>). Un rapport lent ou une connexion longue est coupé avec une erreur 504 Gateway Timeout.</li>
<li><strong>Les envois de fichiers refusés.</strong> Par défaut, Nginx accepte des corps de requête jusqu&#39;à 1 Mo et répond 413 au-delà. Augmentez <code>client_max_body_size</code> si votre application reçoit des fichiers.</li>
<li><strong>Un point de défaillance unique.</strong> Si toutes les requêtes passent par un seul proxy, sa panne entraîne celle de tout le site. Les grands sites en font tourner plusieurs, derrière une IP flottante ou le DNS.</li>
</ul>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Un proxy est un serveur au milieu, qui fait des requêtes pour quelqu&#39;un d&#39;autre.</li>
<li>Un <strong>forward proxy</strong> travaille pour les clients : ils choisissent de l&#39;utiliser, et les sites voient le proxy à leur place. Il sert au filtrage, à la vie privée et au cache.</li>
<li>Un <strong>reverse proxy</strong> travaille pour les serveurs : les visiteurs ne savent pas qu&#39;il est là, et voient une seule adresse au lieu des serveurs placés derrière. Il sert à HTTPS, à la répartition de charge, au routage, au cache et à la protection.</li>
<li>Avec Nginx, <code>proxy_pass</code> crée un reverse proxy ; transmettez <code>Host</code>, <code>X-Forwarded-For</code> et <code>X-Forwarded-Proto</code> pour que l&#39;application sache qui l&#39;a vraiment appelée.</li>
<li>Avec <code>curl</code>, <code>-x</code> ou <code>HTTPS_PROXY</code> envoie les requêtes à travers un forward proxy ; HTTPS y passe dans un tunnel <code>CONNECT</code>.</li>
<li>Les load balancers, les API gateways et les CDN sont tous des reverse proxys avec des rôles en plus.</li>
</ol>
`,headings:[{id:`qu-est-ce-qu-un-proxy`,text:`Qu'est-ce qu'un proxy`},{id:`le-forward-proxy-travaille-pour-le-client`,text:`Le forward proxy travaille pour le client`},{id:`le-reverse-proxy-travaille-pour-le-serveur`,text:`Le reverse proxy travaille pour le serveur`},{id:`la-difference-en-un-tableau`,text:`La différence en un tableau`},{id:`un-reverse-proxy-avec-nginx`,text:`Un reverse proxy avec Nginx`},{id:`utiliser-un-forward-proxy-avec-curl`,text:`Utiliser un forward proxy avec curl`},{id:`reverse-proxy-load-balancer-ou-api-gateway`,text:`Reverse proxy, load balancer ou API gateway`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Architecture en couches, hexagonale ou vertical slices\xA0: comment choisir\xA0?`,description:`Les trois façons courantes de structurer une application Spring Boot, comparées sur la même fonctionnalité : l'organisation du code, la place des règles métier, les tests, ce que coûte chacune, et laquelle choisir pour votre projet.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/layered-vs-hexagonal-vs-vertical-slice/`},{title:`Comment aborder un entretien de system design`,description:`Un plan à réutiliser pour un entretien de system design de 45 minutes, des exigences et des estimations jusqu'à l'architecture générale, aux points approfondis et aux compromis, avec les erreurs qui coûtent le plus cher aux candidats.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/how-to-approach-a-system-design-interview/`},{title:`Comment estimer l'espace disque d'une application`,description:`Une méthode pas à pas pour estimer l'espace disque dont une application a besoin. Comptez ce que vous stockez, mesurez la taille réelle des fichiers, ajoutez la durée de conservation, les copies, le surcoût du système de fichiers et une marge, avec des exemples détaillés pour les uploads, les logs et les bases de données.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/how-to-estimate-filesystem-storage/`},{title:`Docker ou Kubernetes\xA0: ce que fait chacun et quand il vous faut les deux`,description:`Docker crée et lance des conteneurs ; Kubernetes en fait tourner beaucoup sur plusieurs machines et les garde en bonne santé. Voyez ce que fait chacun, comment ils s'assemblent, les pods, deployments et services, et quand Docker Compose suffit.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/docker-vs-kubernetes/`}],relatedPages:[]},learningPaths:[{slug:`full-stack`,name:`le développement full stack`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,stepNumber:37,stepCount:45,stageNumber:7,stageTitle:`Mettre l'application en ligne`,previous:{href:`/fr/learning-paths/full-stack/how-to-write-a-dockerfile-from-copy-run-cmd-and-layer-caching/`,title:`Écrire un Dockerfile\xA0: FROM, COPY, RUN, CMD et le cache des couches`},next:{href:`/fr/learning-paths/full-stack/how-dns-works/`,title:`Comment fonctionne le DNS, expliqué étape par étape`}},{slug:`devops`,name:`le DevOps`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,stepNumber:16,stepCount:44,stageNumber:3,stageTitle:`Les bases du réseau`,previous:{href:`/fr/learning-paths/devops/how-ssh-works/`,title:`Comment fonctionne SSH, expliqué étape par étape`},next:{href:`/fr/learning-paths/devops/load-balancers-explained/`,title:`Le load balancer expliqué`}},{slug:`cyber-security`,name:`la cybersécurité`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,stepNumber:4,stepCount:32,stageNumber:1,stageTitle:`Comment les ordinateurs communiquent`,previous:{href:`/fr/learning-paths/cyber-security/how-dns-works/`,title:`Comment fonctionne le DNS, expliqué étape par étape`},next:{href:`/fr/learning-paths/cyber-security/computer-networks-quiz/`,title:`Quiz Réseaux informatiques`}}]})})}));