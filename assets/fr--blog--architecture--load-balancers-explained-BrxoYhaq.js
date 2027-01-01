import{j as e,t}from"./LoaderHider-DcDerVin.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-YR1GBkbk.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Le load balancer expliqué`,description:`Comment un load balancer répartit le trafic entre plusieurs serveurs. Round robin, least connections et hachage, health checks, couche 4 ou couche 7, terminaison TLS, et comment éviter que le load balancer devienne le point de défaillance unique.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/load-balancers-explained/`,html:`<p>Dès que vous avez plus d&#39;un serveur, quelque chose doit décider quel serveur répond à chaque requête. C&#39;est le rôle du load balancer (ou répartiteur de charge). Sur les schémas, il ressemble à une simple boîte, mais ses choix jouent sur la vitesse, la fiabilité et même la sécurité.</p>
<h2 id="ce-qu-il-fait">Ce qu&#39;il fait</h2>
<p>Un load balancer se place entre les utilisateurs et vos serveurs. Les utilisateurs se connectent à une seule adresse, et le load balancer transmet chaque requête à l&#39;un des serveurs en bonne santé derrière lui.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>                           ┌──► serveur 1</span></span>
<span class="line"><span>utilisateurs ──► load ─────┼──► serveur 2</span></span>
<span class="line"><span>                 balancer  └──► serveur 3 (en panne, ignoré)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Il vous apporte trois choses :</p>
<ol>
<li><strong>De la capacité :</strong> la charge est répartie, donc vous ajoutez des serveurs pour absorber plus de trafic.</li>
<li><strong>De la disponibilité :</strong> un serveur mort est retiré de la rotation automatiquement.</li>
<li><strong>Des déploiements sans interruption :</strong> vous mettez à jour les serveurs un par un pendant que les autres répondent.</li>
</ol>
<h2 id="choisir-un-serveur-les-algorithmes">Choisir un serveur : les algorithmes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Algorithme</th>
<th>Comment il choisit</th>
<th>Idéal pour</th>
</tr>
</thead>
<tbody><tr>
<td>Round robin</td>
<td>Chaque serveur à tour de rôle</td>
<td>Serveurs et requêtes similaires</td>
</tr>
<tr>
<td>Weighted round robin</td>
<td>À tour de rôle, plus souvent pour les gros serveurs</td>
<td>Serveurs de tailles différentes</td>
</tr>
<tr>
<td>Least connections</td>
<td>Le serveur qui a le moins de connexions ouvertes</td>
<td>Requêtes de durées très différentes</td>
</tr>
<tr>
<td>Hachage d&#39;IP ou de clé</td>
<td>Toujours le même serveur pour le même client ou la même clé</td>
<td>Cache par serveur, routage « collant »</td>
</tr>
<tr>
<td>Deux au hasard</td>
<td>En tire deux au hasard, prend le moins occupé</td>
<td>Grands parcs de serveurs ; simple et efficace</td>
</tr>
</tbody></table>
</div>
<p>Le round robin est le choix par défaut habituel. Si certaines requêtes prennent 10 ms et d&#39;autres 10 secondes, least connections évite que les requêtes lentes s&#39;empilent sur un seul serveur.</p>
<h2 id="les-health-checks">Les health checks</h2>
<p>Le load balancer appelle régulièrement chaque serveur, par exemple <code>GET /health</code> toutes les 5 secondes. Un serveur qui rate plusieurs vérifications d&#39;affilée est retiré ; quand il les réussit de nouveau, il revient.</p>
<p>Rendez l&#39;endpoint de santé honnête mais léger : vérifiez que l&#39;application tourne et qu&#39;elle joint ce dont elle a absolument besoin. Ne le faites pas échouer parce qu&#39;un service optionnel est lent, sinon une seule dépendance lente peut retirer tous les serveurs d&#39;un coup.</p>
<h2 id="couche-4-ou-couche-7">Couche 4 ou couche 7</h2>
<p>Les load balancers travaillent à l&#39;un de deux niveaux du réseau :</p>
<ul>
<li><strong>Couche 4 (transport) :</strong> il ne voit que les adresses IP et les ports, et transmet des connexions TCP ou UDP. Très rapide, et peu importe le protocole qui circule dedans.</li>
<li><strong>Couche 7 (application) :</strong> il comprend HTTP. Il peut router selon le chemin ou un en-tête (<code>/api/*</code> vers les serveurs d&#39;API, <code>/images/*</code> vers les serveurs d&#39;images), ajouter des en-têtes, réécrire des URL et relancer une requête échouée sur un autre serveur.</li>
</ul>
<p>La plupart des applications web utilisent un load balancer de couche 7, comme Nginx, HAProxy, Envoy, ou un load balancer cloud comme AWS ALB.</p>
<h2 id="la-terminaison-tls">La terminaison TLS</h2>
<p>HTTPS demande du chiffrement et des certificats. En général, le load balancer <strong>termine le TLS</strong> : il déchiffre la requête et la transmet aux serveurs à l&#39;intérieur du réseau privé. Les certificats sont alors au même endroit, et les serveurs n&#39;ont pas ce travail à faire. Quand le réseau interne doit lui aussi être chiffré, il peut ouvrir une nouvelle connexion TLS vers chaque serveur.</p>
<h2 id="sessions-et-affinite">Sessions et affinité</h2>
<p>Si les serveurs gardent les sessions en mémoire, un utilisateur doit toujours tomber sur le même serveur (« sticky sessions »), en général grâce à un cookie. Ça marche, mais la charge devient inégale et les sessions sont perdues quand un serveur tombe. La meilleure solution, ce sont des serveurs sans état, avec les sessions dans un stockage partagé comme Redis.</p>
<h2 id="le-load-balancer-ne-doit-pas-tomber">Le load balancer ne doit pas tomber</h2>
<p>Un seul load balancer devant tout, c&#39;est un nouveau point de défaillance unique. Les réponses courantes :</p>
<ul>
<li><strong>Une paire</strong> de load balancers, avec une IP flottante qui passe sur celui de secours si l&#39;actif tombe.</li>
<li><strong>Un load balancer cloud managé</strong>, redondant entre plusieurs zones par construction.</li>
<li><strong>Un DNS</strong> qui renvoie plusieurs adresses de load balancers, souvent dans plusieurs régions.</li>
</ul>
<h2 id="load-balancer-reverse-proxy-ou-api-gateway">Load balancer, reverse proxy ou API gateway</h2>
<ul>
<li>Un <strong>reverse proxy</strong> transmet les requêtes à la place des serveurs, avec du cache, de la compression ou du TLS. Un load balancer est un reverse proxy qui répartit aussi la charge.</li>
<li>Une <strong>API gateway</strong> est un proxy de couche 7 avec des fonctions propres aux API en plus : authentification, limitation de débit (rate limiting), validation des requêtes et routage vers de nombreux services.</li>
</ul>
<p>En pratique, le même outil, comme Nginx ou Envoy, joue souvent les trois rôles.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Un load balancer répartit les requêtes entre les serveurs et ignore ceux qui sont en mauvaise santé.</li>
<li>Le round robin est le choix par défaut ; least connections aide quand la durée des requêtes varie beaucoup.</li>
<li>Les health checks retirent les serveurs défaillants et les font revenir.</li>
<li>La couche 4 transmet des connexions ; la couche 7 comprend HTTP et peut router selon le chemin.</li>
<li>Terminez le TLS sur le load balancer, gardez des serveurs sans état, et rendez le load balancer lui-même redondant.</li>
</ol>
`,headings:[{id:`ce-qu-il-fait`,text:`Ce qu'il fait`},{id:`choisir-un-serveur-les-algorithmes`,text:`Choisir un serveur : les algorithmes`},{id:`les-health-checks`,text:`Les health checks`},{id:`couche-4-ou-couche-7`,text:`Couche 4 ou couche 7`},{id:`la-terminaison-tls`,text:`La terminaison TLS`},{id:`sessions-et-affinite`,text:`Sessions et affinité`},{id:`le-load-balancer-ne-doit-pas-tomber`,text:`Le load balancer ne doit pas tomber`},{id:`load-balancer-reverse-proxy-ou-api-gateway`,text:`Load balancer, reverse proxy ou API gateway`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Le théorème CAP et les modèles de cohérence, expliqués`,description:`Ce que dit vraiment le théorème CAP, pourquoi « choisir deux sur trois » est trompeur, et les modèles de cohérence entre lesquels vous choisirez vraiment, de la cohérence forte à la cohérence à terme, avec PACELC.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/cap-theorem-and-consistency-models/`},{title:`Monolithe ou microservices\xA0: comment choisir, avec des exemples Spring Boot`,description:`Ce que coûtent vraiment les microservices, quand un monolithe est le meilleur choix, et comment un monolithe modulaire vous donne l'essentiel des avantages. Propriété des données, pannes réseau, sagas, timeouts et circuit breakers, et comment découper un monolithe sans risque.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/monolith-vs-microservices/`},{title:`Forward proxy ou reverse proxy, la différence expliquée simplement`,description:`Ce qu'est un serveur proxy, la différence entre un forward proxy et un reverse proxy, à quoi sert chacun, une configuration Nginx de reverse proxy qui fonctionne, curl à travers un proxy, X-Forwarded-For, et le lien entre un reverse proxy, un load balancer et une API gateway.`,date:`2026-12-22`,urlPath:`/fr/blog/architecture/forward-proxy-vs-reverse-proxy/`},{title:`Architecture en couches, hexagonale ou vertical slices\xA0: comment choisir\xA0?`,description:`Les trois façons courantes de structurer une application Spring Boot, comparées sur la même fonctionnalité : l'organisation du code, la place des règles métier, les tests, ce que coûte chacune, et laquelle choisir pour votre projet.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/layered-vs-hexagonal-vs-vertical-slice/`}],relatedPages:[]},learningPaths:[{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/architecture/load-balancers-explained/`,stepNumber:10,stepCount:22,stageNumber:3,stageTitle:`Les briques de base`,previous:{href:`/fr/learning-paths/system-design/databases-jpa-interview-questions/`,title:`Questions d'entretien Bases de données et JPA`},next:{href:`/fr/learning-paths/system-design/http-caching-explained/`,title:`Le cache HTTP expliqué avec Cache-Control et ETag`}},{slug:`devops`,name:`le DevOps`,href:`/blog/architecture/load-balancers-explained/`,stepNumber:17,stepCount:43,stageNumber:3,stageTitle:`Les bases du réseau`,previous:{href:`/fr/learning-paths/devops/forward-proxy-vs-reverse-proxy/`,title:`Forward proxy ou reverse proxy, la différence expliquée simplement`},next:{href:`/fr/learning-paths/devops/docker-vs-virtual-machines/`,title:`Docker ou machines virtuelles\xA0: quelle différence\xA0?`}}]})})}));