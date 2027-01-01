import{j as e,t}from"./LoaderHider-Dg2G0-y9.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BL_LHEF-.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Architecture en couches, hexagonale ou vertical slices\xA0: comment choisir\xA0?`,description:`Les trois façons courantes de structurer une application Spring Boot, comparées sur la même fonctionnalité : l'organisation du code, la place des règles métier, les tests, ce que coûte chacune, et laquelle choisir pour votre projet.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/layered-vs-hexagonal-vs-vertical-slice/`,html:`<p>Chaque projet Spring Boot se pose très tôt la même question : comment organiser le code ? Trois réponses reviennent sans cesse : <strong>en couches</strong> (controller → service → repository), <strong>hexagonale</strong> (ports et adaptateurs) et <strong>en vertical slices</strong> (un dossier par fonctionnalité). Ce sont moins des rivales que des outils pour des situations différentes. Les voici côte à côte, sur la même fonctionnalité.</p>
<h2 id="les-trois-en-une-phrase-chacune">Les trois, en une phrase chacune</h2>
<ul>
<li><strong><a href="/fr/blog/architecture/layered-architecture-explained/">En couches</a></strong> : découpez l&#39;application à l&#39;horizontale par rôle technique, et chaque couche n&#39;appelle que celle du dessous.</li>
<li><strong><a href="/fr/blog/architecture/hexagonal-architecture-explained/">Hexagonale</a></strong> : placez les règles métier dans un cœur qui ne dépend de rien, et branchez-y la technique à travers des interfaces.</li>
<li><strong><a href="/fr/blog/architecture/vertical-slice-architecture-explained/">Vertical slice</a></strong> : découpez l&#39;application par fonctionnalité, et laissez chaque fonctionnalité choisir la structure dont elle a besoin.</li>
</ul>
<h2 id="la-meme-fonctionnalite-trois-organisations">La même fonctionnalité, trois organisations</h2>
<p>La fonctionnalité : passer une commande pour un produit qui doit être en stock, avec 10 % de remise au-delà de 100.</p>
<p><strong>En couches</strong> : regroupé par rôle technique.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>com.shop</span></span>
<span class="line"><span>├── controller/OrderController.java</span></span>
<span class="line"><span>├── service/OrderService.java</span></span>
<span class="line"><span>├── repository/OrderRepository.java, ProductRepository.java</span></span>
<span class="line"><span>└── entity/Order.java, Product.java</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Hexagonale</strong> : un cœur au milieu, des adaptateurs autour.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>com.shop.order</span></span>
<span class="line"><span>├── domain/Order.java, Product.java</span></span>
<span class="line"><span>├── application/</span></span>
<span class="line"><span>│   ├── port/in/PlaceOrderUseCase.java</span></span>
<span class="line"><span>│   ├── port/out/LoadProductPort.java, SaveOrderPort.java</span></span>
<span class="line"><span>│   └── PlaceOrderService.java</span></span>
<span class="line"><span>└── adapter/</span></span>
<span class="line"><span>    ├── in/web/OrderController.java</span></span>
<span class="line"><span>    └── out/persistence/OrderPersistenceAdapter.java, *JpaEntity.java</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Vertical slice</strong> : regroupé par fonctionnalité.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>com.shop.orders</span></span>
<span class="line"><span>├── placeorder/PlaceOrderController.java, PlaceOrderHandler.java</span></span>
<span class="line"><span>├── getorder/GetOrderController.java, OrderView.java</span></span>
<span class="line"><span>├── Order.java</span></span>
<span class="line"><span>└── OrderRepository.java</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Comptez les fichiers pour « passer une commande » : environ 6 en couches, environ 12 en hexagonale (ports, adaptateurs, deux modèles et des mappers), environ 5 en vertical slice.</p>
<h2 id="cote-a-cote">Côte à côte</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>En couches</th>
<th>Hexagonale</th>
<th>Vertical slice</th>
</tr>
</thead>
<tbody><tr>
<td>Code regroupé par</td>
<td>Couche technique</td>
<td>Cœur ou adaptateurs</td>
<td>Fonctionnalité</td>
</tr>
<tr>
<td>Sens des dépendances</td>
<td>Vers le bas, vers la base</td>
<td>Vers l&#39;intérieur, vers le domaine</td>
<td>À l&#39;intérieur de la slice ; slices indépendantes</td>
</tr>
<tr>
<td>Place des règles métier</td>
<td>Services (souvent obèses)</td>
<td>Modèle du domaine et cas d&#39;usage</td>
<td>Entités, ou le handler de la slice</td>
</tr>
<tr>
<td>Le cœur dépend de JPA, de HTTP ?</td>
<td>Oui</td>
<td>Non</td>
<td>En général oui, volontairement</td>
</tr>
<tr>
<td>Une fonctionnalité qui change touche</td>
<td>Beaucoup de dossiers</td>
<td>Plusieurs dossiers d&#39;un même module</td>
<td>Un seul dossier</td>
</tr>
<tr>
<td>Code répétitif</td>
<td>Faible, avec des services passe-plats</td>
<td>Élevé : ports, adaptateurs, mappers</td>
<td>Le plus faible</td>
</tr>
<tr>
<td>Tests unitaires rapides des règles</td>
<td>Demandent des mocks</td>
<td>Faciles, avec de simples fakes</td>
<td>Faciles pour les règles des entités ; slices testées de bout en bout</td>
</tr>
<tr>
<td>Changer de technologie</td>
<td>Touche les services</td>
<td>Un nouvel adaptateur</td>
<td>Touche les slices qui l&#39;utilisent</td>
</tr>
<tr>
<td>Courbe d&#39;apprentissage</td>
<td>La plus douce : tout le monde connaît</td>
<td>La plus raide</td>
<td>Douce, mais demande du jugement</td>
</tr>
<tr>
<td>Risque</td>
<td>Services obèses, couches qui fuient</td>
<td>Sur-ingénierie des fonctionnalités simples</td>
<td>Logique éparpillée, duplication</td>
</tr>
</tbody></table>
</div>
<h2 id="comment-chacune-encaisse-un-changement">Comment chacune encaisse un changement</h2>
<p>Trois changements courants montrent mieux la différence que n&#39;importe quel principe.</p>
<p><strong>« Ajouter un code de réduction aux commandes. »</strong>
En couches : le DTO de la requête dans <code>controller/</code>, le service dans <code>service/</code>, l&#39;entité dans <code>entity/</code>, peut-être un nouveau repository. Hexagonale : la commande, le cas d&#39;usage, le domaine, l&#39;entité JPA et son mapper. Vertical slice : <code>placeorder/</code> et l&#39;entité <code>Order</code>.</p>
<p><strong>« Déplacer les données produit de notre base vers un service de catalogue distant. »</strong>
En couches : chaque service qui utilise <code>ProductRepository</code> change. Hexagonale : écrivez un nouvel adaptateur pour <code>LoadProductPort</code> ; le cœur ne change pas. Vertical slice : chaque slice qui lit des produits change, mais vous pouvez introduire un port juste pour ce cas.</p>
<p><strong>« Ajouter un rapport : commandes par produit le mois dernier. »</strong>
En couches : une nouvelle méthode dans un service qui délègue à une requête du repository, plus un DTO. Hexagonale : un port entrant, un cas d&#39;usage, un port sortant et un adaptateur, tout ça pour une seule requête (beaucoup d&#39;équipes sautent les ports pour les lectures). Vertical slice : une classe avec une requête SQL.</p>
<p>L&#39;hexagonale gagne quand la technique change. Les vertical slices gagnent quand les fonctionnalités changent, c&#39;est-à-dire presque tous les jours.</p>
<h2 id="elles-se-combinent-bien">Elles se combinent bien</h2>
<p>Ce ne sont pas des choix exclusifs, et beaucoup de vrais projets les combinent :</p>
<ul>
<li><strong>Package by feature, avec des couches à l&#39;intérieur.</strong> <code>orders/</code> avec son propre controller, son service et son repository. C&#39;est le plus petit pas pour sortir des couches classiques, et c&#39;est souvent suffisant.</li>
<li><strong>Des vertical slices, avec un cœur hexagonal là où ça compte.</strong> La plupart des slices vont directement à la base ; celle qui a une tarification complexe reçoit des ports et un modèle de domaine pur.</li>
<li><strong>Monolithe modulaire.</strong> Des modules de premier niveau par domaine métier (commandes, paiements, catalogue), chacun avec la structure interne qui lui convient. Voir <a href="/fr/blog/architecture/monolith-vs-microservices/">monolithe ou microservices</a> pour savoir comment les modules préparent un découpage.</li>
</ul>
<h2 id="comment-choisir">Comment choisir</h2>
<p>Partez de l&#39;application que vous avez, pas de l&#39;architecture que vous aimez :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Votre application</th>
<th>Commencez par</th>
</tr>
</thead>
<tbody><tr>
<td>Petite, surtout du CRUD, petite équipe, courte durée de vie</td>
<td>En couches (avec des dossiers par fonctionnalité si elle grandit)</td>
</tr>
<tr>
<td>Beaucoup de fonctionnalités, beaucoup de développeurs, complexité inégale</td>
<td>Vertical slices</td>
</tr>
<tr>
<td>Règles métier riches, longue durée de vie, technique susceptible de changer</td>
<td>Hexagonale, au moins pour le domaine principal</td>
</tr>
<tr>
<td>Plusieurs points d&#39;entrée vers la même logique (API, jobs, événements)</td>
<td>Hexagonale</td>
</tr>
<tr>
<td>Beaucoup de lectures, avec des requêtes et des rapports complexes</td>
<td>Vertical slices (CQRS léger)</td>
</tr>
<tr>
<td>Pas encore sûr</td>
<td>Package by feature avec des couches à l&#39;intérieur ; refactorez plus tard</td>
</tr>
</tbody></table>
</div>
<p>Quelques règles empiriques :</p>
<ol>
<li><strong>Ne commencez pas par l&#39;option la plus complexe.</strong> Une architecture hexagonale pour un back-office CRUD se paie à chaque fonctionnalité et ne protège rien.</li>
<li><strong>Regroupez par fonctionnalité le plus tôt possible.</strong> C&#39;est le changement le moins cher et celui qui rapporte le plus, quoi que vous fassiez à l&#39;intérieur.</li>
<li><strong>Laissez la douleur choisir l&#39;étape suivante.</strong> Des tests lents parce que chaque règle a besoin d&#39;une base de données : c&#39;est le signe qu&#39;il faut de l&#39;hexagonale. Des changements qui s&#39;étalent sur plusieurs dossiers : c&#39;est le signe qu&#39;il faut des slices.</li>
<li><strong>Faites respecter ce que vous choisissez.</strong> Un test ArchUnit ou les vérifications de modules de Spring Modulith empêchent les règles de s&#39;éroder, un raccourci après l&#39;autre.</li>
</ol>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>L&#39;architecture en couches découpe par rôle technique, l&#39;hexagonale protège un cœur sans framework, les vertical slices découpent par fonctionnalité.</li>
<li>L&#39;architecture en couches est la plus simple pour démarrer et la plus connue, mais les services grossissent et les fonctionnalités s&#39;étalent sur plusieurs dossiers.</li>
<li>L&#39;hexagonale offre des tests rapides et une technique remplaçable, au prix des ports, des adaptateurs et des mappers.</li>
<li>Les vertical slices gardent chaque fonctionnalité dans un seul dossier avec juste la structure nécessaire, au prix d&#39;un peu de duplication et de plus de jugement.</li>
<li>Elles se combinent : des dossiers par fonctionnalité avec des couches à l&#39;intérieur, ou des slices avec un cœur hexagonal pour les parties complexes.</li>
<li>Choisissez selon l&#39;application : CRUD → en couches, beaucoup de fonctionnalités → slices, domaine riche et durable → hexagonale.</li>
</ol>
`,headings:[{id:`les-trois-en-une-phrase-chacune`,text:`Les trois, en une phrase chacune`},{id:`la-meme-fonctionnalite-trois-organisations`,text:`La même fonctionnalité, trois organisations`},{id:`cote-a-cote`,text:`Côte à côte`},{id:`comment-chacune-encaisse-un-changement`,text:`Comment chacune encaisse un changement`},{id:`elles-se-combinent-bien`,text:`Elles se combinent bien`},{id:`comment-choisir`,text:`Comment choisir`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Comment aborder un entretien de system design`,description:`Un plan à réutiliser pour un entretien de system design de 45 minutes, des exigences et des estimations jusqu'à l'architecture générale, aux points approfondis et aux compromis, avec les erreurs qui coûtent le plus cher aux candidats.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/how-to-approach-a-system-design-interview/`},{title:`Comment estimer l'espace disque d'une application`,description:`Une méthode pas à pas pour estimer l'espace disque dont une application a besoin. Comptez ce que vous stockez, mesurez la taille réelle des fichiers, ajoutez la durée de conservation, les copies, le surcoût du système de fichiers et une marge, avec des exemples détaillés pour les uploads, les logs et les bases de données.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/how-to-estimate-filesystem-storage/`},{title:`Docker ou Kubernetes\xA0: ce que fait chacun et quand il vous faut les deux`,description:`Docker crée et lance des conteneurs ; Kubernetes en fait tourner beaucoup sur plusieurs machines et les garde en bonne santé. Voyez ce que fait chacun, comment ils s'assemblent, les pods, deployments et services, et quand Docker Compose suffit.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/docker-vs-kubernetes/`},{title:`Docker ou machines virtuelles\xA0: quelle différence\xA0?`,description:`Une machine virtuelle fait tourner un système d'exploitation complet sur un hyperviseur ; un conteneur Docker est un processus qui partage le noyau de l'hôte. Découvrez comment chacun fonctionne, comment ils se comparent en taille, en vitesse et en isolation, et quand choisir l'un ou l'autre.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/docker-vs-virtual-machines/`}],relatedPages:[]}})})}));