import{j as e,t}from"./LoaderHider-BZd0pg-V.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-D7AL8xC2.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Monolithe ou microservices\xA0: comment choisir, avec des exemples Spring Boot`,description:`Ce que coûtent vraiment les microservices, quand un monolithe est le meilleur choix, et comment un monolithe modulaire vous donne l'essentiel des avantages. Propriété des données, pannes réseau, sagas, timeouts et circuit breakers, et comment découper un monolithe sans risque.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/monolith-vs-microservices/`,html:`<p>Une boutique en ligne démarre comme une seule application Spring Boot : catalogue, panier, commandes, paiements et comptes dans un seul code, une seule base de données, un seul déploiement. Deux ans et 40 développeurs plus tard, les déploiements font peur, le build prend 20 minutes et chaque changement touche le code de quelqu&#39;un d&#39;autre. Quelqu&#39;un dit : « Il faudrait passer aux microservices. » Parfois, c&#39;est vrai. Souvent, les problèmes viennent d&#39;un code mal rangé, pas du fait de le déployer d&#39;un bloc, et les microservices ajouteraient une nouvelle série de problèmes par-dessus.</p>
<h2 id="les-deux-styles">Les deux styles</h2>
<p>Un <strong>monolithe</strong> est une seule application, déployée d&#39;un bloc. À l&#39;intérieur, elle peut être bien organisée ou en désordre ; « monolithe » décrit seulement la façon dont elle est déployée.</p>
<p>Les <strong>microservices</strong> découpent l&#39;application en petits services, chacun <strong>déployé seul</strong>, chacun <strong>propriétaire de ses données</strong>, qui parlent aux autres par le réseau (HTTP ou messages). Le service catalogue a sa propre base ; le service commandes ne peut pas lire les tables du catalogue, il doit lui demander.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Sujet</th>
<th>Monolithe</th>
<th>Microservices</th>
</tr>
</thead>
<tbody><tr>
<td>Déploiement</td>
<td>Tout en même temps</td>
<td>Chaque service à son rythme</td>
</tr>
<tr>
<td>Un appel entre deux fonctionnalités</td>
<td>Un appel de méthode : des nanosecondes, sans échec</td>
<td>Un appel réseau : des millisecondes, peut échouer ou bloquer</td>
</tr>
<tr>
<td>Transactions</td>
<td>Une transaction de base de données</td>
<td>Sagas et événements entre services</td>
</tr>
<tr>
<td>Montée en charge</td>
<td>Toute l&#39;application</td>
<td>Seulement le service chargé</td>
</tr>
<tr>
<td>Choix techniques</td>
<td>Une seule stack</td>
<td>Chaque service peut différer (en théorie)</td>
</tr>
<tr>
<td>Débogage</td>
<td>Un log, une stack trace</td>
<td>Les requêtes traversent les services : il faut du tracing</td>
</tr>
<tr>
<td>Équipes</td>
<td>Code partagé</td>
<td>Une équipe par service</td>
</tr>
<tr>
<td>Coût d&#39;exploitation</td>
<td>Une application à faire tourner et surveiller</td>
<td>Beaucoup d&#39;applis, de pipelines, de tableaux de bord et d&#39;alertes</td>
</tr>
</tbody></table>
</div>
<h2 id="ce-que-coutent-vraiment-les-microservices">Ce que coûtent vraiment les microservices</h2>
<p>Les avantages sont bien connus. Les coûts arrivent plus tard :</p>
<p><strong>Chaque appel peut échouer.</strong> Dans un monolithe, un appel de méthode revient toujours. Un appel à un autre service peut être lent, dépasser son délai ou échouer à mi-chemin : chaque appel a donc besoin d&#39;un timeout, d&#39;une décision sur les nouvelles tentatives (retries) et d&#39;un plan pour quand l&#39;autre service est en panne. Sans timeouts, un seul service lent bloque les threads de tous les services qui l&#39;appellent, et tout le système se fige.</p>
<p><strong>Les transactions s&#39;arrêtent à la frontière du service.</strong> Dans un monolithe, « créer la commande et réserver le stock » est une seule méthode <code>@Transactional</code>. Entre deux services avec deux bases, il n&#39;y a pas de transaction commune. Il vous faut une <strong>saga</strong> : une suite d&#39;étapes locales, chacune avec une étape d&#39;annulation (comme « libérer le stock ») si une étape suivante échoue. Publier un événement de façon fiable après une écriture en base demande le <strong>pattern outbox</strong> : écrire l&#39;événement dans une table, dans la même transaction, et laisser un processus séparé l&#39;envoyer.</p>
<p><strong>Les données sont copiées.</strong> Le service commandes a besoin des noms des produits pour ses e-mails. Soit il interroge le service catalogue à chaque fois (lent, et couplé), soit il garde sa propre copie mise à jour par des événements (plus rapide, mais cohérent seulement à terme). Les rapports qui croisent les données de cinq services deviennent un projet à part entière.</p>
<p><strong>L&#39;exploitation se multiplie.</strong> Vingt services, ce sont vingt pipelines, vingt séries de tableaux de bord et d&#39;alertes, de la découverte de services, une API gateway, du tracing distribué, et en général Kubernetes. Il faut souvent une équipe plateforme rien que pour faire tourner tout ça.</p>
<h2 id="quand-un-monolithe-est-le-meilleur-choix">Quand un monolithe est le meilleur choix</h2>
<ul>
<li>Un nouveau produit, qui cherche encore ce qu&#39;il doit être. Les frontières bougent tous les mois, et les déplacer dans un seul code est un refactoring, pas une migration.</li>
<li>Une petite équipe (disons moins de 15 à 20 développeurs). Les microservices règlent le problème de nombreuses équipes qui se marchent dessus ; une seule équipe n&#39;a pas ce problème.</li>
<li>Aucune raison claire de faire monter en charge ou de déployer des parties séparément.</li>
</ul>
<p>Beaucoup de produits à succès tournent sur un monolithe pendant des années. Un monolithe bien structuré, sur quelques serveurs derrière un load balancer, encaisse beaucoup de trafic.</p>
<h2 id="quand-les-microservices-sont-rentables">Quand les microservices sont rentables</h2>
<ul>
<li><strong>Beaucoup d&#39;équipes</strong> doivent livrer de façon indépendante, sans coordonner chaque mise en production. C&#39;est la raison principale, et elle est organisationnelle. (Loi de Conway : les systèmes finissent par ressembler aux équipes qui les construisent.)</li>
<li><strong>Une charge très différente</strong> selon les parties : le service de recherche a besoin de 50 instances, le back-office d&#39;administration d&#39;une seule.</li>
<li><strong>Des besoins de fiabilité ou de sécurité différents :</strong> les paiements isolés, avec des accès plus stricts et leurs propres déploiements, pour qu&#39;un bug dans les recommandations ne puisse pas les faire tomber.</li>
<li><strong>Des frontières claires et stables</strong>, qui changent rarement, pour que les services n&#39;aient pas à changer ensemble.</li>
</ul>
<p>Si chaque fonctionnalité demande encore des changements dans quatre services déployés dans le bon ordre, vous avez un <strong>monolithe distribué</strong> : tous les coûts des microservices, aucune indépendance.</p>
<h2 id="le-juste-milieu-un-monolithe-modulaire">Le juste milieu\xA0: un monolithe modulaire</h2>
<p>Un monolithe modulaire est une seule application déployable, découpée en <strong>modules aux frontières strictes</strong> : chaque module a une API publique, garde ses détails internes privés et possède ses tables. Les modules communiquent par leurs API ou par des événements dans le même processus, jamais en allant fouiller dans les classes ou les tables des autres.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>com.example.shop</span></span>
<span class="line"><span>├── catalog      (public : CatalogApi ; interne : tout le reste)</span></span>
<span class="line"><span>├── orders       (public : OrderApi, événement OrderPlaced)</span></span>
<span class="line"><span>├── payments</span></span>
<span class="line"><span>└── accounts</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Avec Spring, <strong>Spring Modulith</strong> aide : il traite chaque package de premier niveau comme un module, et un test échoue quand un module utilise les classes internes d&#39;un autre :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> ModularityTests</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Test</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> modulesRespectTheirBoundaries</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        ApplicationModules.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">of</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(ShopApplication.class).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">verify</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les modules peuvent communiquer par événements, ce qui les garde découplés et correspond exactement à la façon dont ils se parleraient plus tard en services séparés :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Service</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> OrderService</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ApplicationEventPublisher</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> events;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#8250DF;--shiki-dark:#D2A8FF">    OrderService</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(ApplicationEventPublisher </span><span style="color:#953800;--shiki-dark:#FFA657">events</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) { </span><span style="color:#0550AE;--shiki-dark:#79C0FF">this</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.events </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> events; }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Transactional</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> place</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(Order </span><span style="color:#953800;--shiki-dark:#FFA657">order</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">        // ... enregistrer la commande</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        events.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">publishEvent</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> OrderPlaced</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(order.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Service</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> PaymentListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ApplicationModuleListener</span><span style="color:#6E7781;--shiki-dark:#8B949E">   // asynchrone, après le commit, dans sa propre transaction</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(OrderPlaced </span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">        // lancer le paiement</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Vous gardez un seul déploiement, des appels de méthode et de vraies transactions là où il en faut, et vous obtenez des frontières propres. Si un module doit plus tard devenir un service, il a déjà une API claire et ses propres données : l&#39;extraire reste un travail circonscrit.</p>
<h2 id="si-vous-appelez-d-autres-services">Si vous appelez d&#39;autres services</h2>
<p>Chaque appel distant a besoin au minimum d&#39;un <strong>timeout</strong>, et en général d&#39;un <strong>circuit breaker</strong> (disjoncteur), qui arrête d&#39;appeler un service qui échoue sans cesse, pour ne pas gaspiller des threads à l&#39;attendre. Avec Spring Boot 3.2+ et Resilience4j :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Configuration</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> InventoryClientConfig</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Bean</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    RestClient </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">inventoryClient</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(RestClient.Builder </span><span style="color:#953800;--shiki-dark:#FFA657">builder</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        var</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> factory</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> SimpleClientHttpRequestFactory</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        factory.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">setConnectTimeout</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(Duration.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">ofSeconds</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        factory.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">setReadTimeout</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(Duration.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">ofSeconds</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> builder.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">baseUrl</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"http://inventory"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">requestFactory</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(factory).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">build</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Service</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> StockChecker</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> RestClient</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> inventory;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#8250DF;--shiki-dark:#D2A8FF">    StockChecker</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(RestClient </span><span style="color:#953800;--shiki-dark:#FFA657">inventoryClient</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) { </span><span style="color:#0550AE;--shiki-dark:#79C0FF">this</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.inventory </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> inventoryClient; }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">CircuitBreaker</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "inventory"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">fallbackMethod</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "unknownStock"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    public</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Stock </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">check</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String </span><span style="color:#953800;--shiki-dark:#FFA657">productId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> inventory.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">get</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">uri</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/stock/{id}"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, productId).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">retrieve</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">body</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(Stock.class);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Stock </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">unknownStock</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String </span><span style="color:#953800;--shiki-dark:#FFA657">productId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, Throwable </span><span style="color:#953800;--shiki-dark:#FFA657">error</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Stock.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">unknown</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(productId); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// la page affiche « vérifier la disponibilité »</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Ne relancez que les opérations qu&#39;on peut répéter sans risque (les lectures, ou les écritures avec une clé d&#39;idempotence), avec un délai croissant entre les tentatives (backoff), et moins de tentatives que vous ne le pensez : trois couches de services qui réessaient chacune trois fois transforment un échec en 27 appels. Ajoutez du tracing distribué (Micrometer Tracing avec OpenTelemetry, par exemple) pour suivre une requête d&#39;un service à l&#39;autre.</p>
<h2 id="sortir-d-un-monolithe-etape-par-etape">Sortir d&#39;un monolithe, étape par étape</h2>
<p>Ne réécrivez pas tout d&#39;un coup. L&#39;approche <strong>strangler fig</strong> (le figuier étrangleur) remplace le monolithe morceau par morceau :</p>
<ol>
<li><strong>Modularisez d&#39;abord.</strong> Tracez les frontières dans le monolithe et faites-les respecter. Beaucoup d&#39;équipes s&#39;arrêtent là, satisfaites.</li>
<li><strong>Choisissez un module</strong> avec une frontière claire et une vraie raison d&#39;être séparé (une charge différente, une autre équipe).</li>
<li><strong>Donnez-lui ses propres données :</strong> déplacez ses tables dans son propre schéma, et remplacez les requêtes directes des autres modules par des appels d&#39;API ou des événements.</li>
<li><strong>Extrayez-le</strong> en service. Une gateway ou le load balancer envoie ses routes vers le nouveau service ; tout le reste va toujours au monolithe.</li>
<li><strong>Mesurez</strong> ce qui s&#39;est amélioré et ce qui est devenu plus difficile avant d&#39;extraire le suivant.</li>
</ol>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Un monolithe se déploie d&#39;un bloc ; les microservices sont des services déployés indépendamment, chacun propriétaire de ses données, qui communiquent par le réseau.</li>
<li>Les microservices coûtent des pannes réseau, l&#39;absence de transactions entre services (sagas, outbox), des données copiées et beaucoup plus de travail d&#39;exploitation.</li>
<li>Commencez par un monolithe pour un nouveau produit et une petite équipe : c&#39;est plus simple, plus rapide à faire évoluer, et ça monte en charge plus loin qu&#39;on ne le croit.</li>
<li>Les microservices sont rentables surtout quand beaucoup d&#39;équipes doivent livrer indépendamment, ou quand des parties ont des besoins de charge ou de sécurité très différents.</li>
<li>Un monolithe modulaire (Spring Modulith avec Spring) donne des frontières propres sans le réseau, et facilite une extraction plus tard.</li>
<li>Chaque appel distant a besoin d&#39;un timeout, de nouvelles tentatives prudentes et d&#39;un circuit breaker ; ajoutez du tracing distribué.</li>
<li>Migrez avec le strangler fig : modularisez, séparez les données d&#39;un module, extrayez-le, mesurez, recommencez.</li>
</ol>
`,headings:[{id:`les-deux-styles`,text:`Les deux styles`},{id:`ce-que-coutent-vraiment-les-microservices`,text:`Ce que coûtent vraiment les microservices`},{id:`quand-un-monolithe-est-le-meilleur-choix`,text:`Quand un monolithe est le meilleur choix`},{id:`quand-les-microservices-sont-rentables`,text:`Quand les microservices sont rentables`},{id:`le-juste-milieu-un-monolithe-modulaire`,text:`Le juste milieu\xA0: un monolithe modulaire`},{id:`si-vous-appelez-d-autres-services`,text:`Si vous appelez d'autres services`},{id:`sortir-d-un-monolithe-etape-par-etape`,text:`Sortir d'un monolithe, étape par étape`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Forward proxy ou reverse proxy, la différence expliquée simplement`,description:`Ce qu'est un serveur proxy, la différence entre un forward proxy et un reverse proxy, à quoi sert chacun, une configuration Nginx de reverse proxy qui fonctionne, curl à travers un proxy, X-Forwarded-For, et le lien entre un reverse proxy, un load balancer et une API gateway.`,date:`2026-12-22`,urlPath:`/fr/blog/architecture/forward-proxy-vs-reverse-proxy/`},{title:`Architecture en couches, hexagonale ou vertical slices\xA0: comment choisir\xA0?`,description:`Les trois façons courantes de structurer une application Spring Boot, comparées sur la même fonctionnalité : l'organisation du code, la place des règles métier, les tests, ce que coûte chacune, et laquelle choisir pour votre projet.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/layered-vs-hexagonal-vs-vertical-slice/`},{title:`Comment aborder un entretien de system design`,description:`Un plan à réutiliser pour un entretien de system design de 45 minutes, des exigences et des estimations jusqu'à l'architecture générale, aux points approfondis et aux compromis, avec les erreurs qui coûtent le plus cher aux candidats.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/how-to-approach-a-system-design-interview/`},{title:`Comment estimer l'espace disque d'une application`,description:`Une méthode pas à pas pour estimer l'espace disque dont une application a besoin. Comptez ce que vous stockez, mesurez la taille réelle des fichiers, ajoutez la durée de conservation, les copies, le surcoût du système de fichiers et une marge, avec des exemples détaillés pour les uploads, les logs et les bases de données.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/how-to-estimate-filesystem-storage/`}],relatedPages:[]}})})}));