import{j as e,t}from"./LoaderHider-DuYbBkNc.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-CesxvvkD.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Layered vs Hexagonal vs Vertical Slice Architecture: How to Choose`,description:`The three common ways to structure a Spring Boot app, compared on the same feature: how the code is organized, where business rules live, how they're tested, what each costs, and which one to pick for your project.`,date:`2026-12-14`,urlPath:`/blog/architecture/layered-vs-hexagonal-vs-vertical-slice/`,html:`<p>Every Spring Boot project answers the same question early on: how do we organize the code? Three answers come up again and again: <strong>layered</strong> (controller → service → repository), <strong>hexagonal</strong> (ports and adapters) and <strong>vertical slices</strong> (one folder per feature). They&#39;re not rivals as much as tools for different situations. Here they are side by side, on the same feature.</p>
<h2 id="the-three-in-one-sentence-each">The Three in One Sentence Each</h2>
<ul>
<li><strong><a href="/blog/architecture/layered-architecture-explained/">Layered</a></strong>: split the app horizontally by technical role, and let each layer call only the one below.</li>
<li><strong><a href="/blog/architecture/hexagonal-architecture-explained/">Hexagonal</a></strong>: put the business rules in a core that depends on nothing, and plug technology into it through interfaces.</li>
<li><strong><a href="/blog/architecture/vertical-slice-architecture-explained/">Vertical slice</a></strong>: split the app by feature, and let each feature choose how much structure it needs.</li>
</ul>
<h2 id="the-same-feature-three-layouts">The Same Feature, Three Layouts</h2>
<p>The feature: place an order for a product that must be in stock, with 10% off orders over 100.</p>
<p><strong>Layered</strong>: grouped by technical role.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>com.shop</span></span>
<span class="line"><span>├── controller/OrderController.java</span></span>
<span class="line"><span>├── service/OrderService.java</span></span>
<span class="line"><span>├── repository/OrderRepository.java, ProductRepository.java</span></span>
<span class="line"><span>└── entity/Order.java, Product.java</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Hexagonal</strong>: a core in the middle, adapters around it.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>com.shop.order</span></span>
<span class="line"><span>├── domain/Order.java, Product.java</span></span>
<span class="line"><span>├── application/</span></span>
<span class="line"><span>│   ├── port/in/PlaceOrderUseCase.java</span></span>
<span class="line"><span>│   ├── port/out/LoadProductPort.java, SaveOrderPort.java</span></span>
<span class="line"><span>│   └── PlaceOrderService.java</span></span>
<span class="line"><span>└── adapter/</span></span>
<span class="line"><span>    ├── in/web/OrderController.java</span></span>
<span class="line"><span>    └── out/persistence/OrderPersistenceAdapter.java, *JpaEntity.java</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Vertical slice</strong>: grouped by feature.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>com.shop.orders</span></span>
<span class="line"><span>├── placeorder/PlaceOrderController.java, PlaceOrderHandler.java</span></span>
<span class="line"><span>├── getorder/GetOrderController.java, OrderView.java</span></span>
<span class="line"><span>├── Order.java</span></span>
<span class="line"><span>└── OrderRepository.java</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Count the files for &quot;place an order&quot;: about 6 in layered, about 12 in hexagonal (ports, adapters, two models and mappers), about 5 in vertical slice.</p>
<h2 id="side-by-side">Side by Side</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Layered</th>
<th>Hexagonal</th>
<th>Vertical slice</th>
</tr>
</thead>
<tbody><tr>
<td>Code grouped by</td>
<td>Technical layer</td>
<td>Core vs adapters</td>
<td>Feature</td>
</tr>
<tr>
<td>Dependencies point</td>
<td>Down, toward the database</td>
<td>Inward, toward the domain</td>
<td>Inside the slice; slices independent</td>
</tr>
<tr>
<td>Where business rules live</td>
<td>Services (often fat)</td>
<td>Domain model and use cases</td>
<td>Entities, or the slice&#39;s handler</td>
</tr>
<tr>
<td>Core depends on JPA, HTTP?</td>
<td>Yes</td>
<td>No</td>
<td>Usually yes, on purpose</td>
</tr>
<tr>
<td>One feature change touches</td>
<td>Many folders</td>
<td>Several folders in one module</td>
<td>One folder</td>
</tr>
<tr>
<td>Boilerplate</td>
<td>Low, with pass-through services</td>
<td>High: ports, adapters, mappers</td>
<td>Lowest</td>
</tr>
<tr>
<td>Fast unit tests of rules</td>
<td>Need mocks</td>
<td>Easy, with simple fakes</td>
<td>Easy for entity rules; slices tested end to end</td>
</tr>
<tr>
<td>Swapping a technology</td>
<td>Touches services</td>
<td>A new adapter</td>
<td>Touches the slices that use it</td>
</tr>
<tr>
<td>Learning curve</td>
<td>Lowest: everyone knows it</td>
<td>Highest</td>
<td>Low, but needs judgment</td>
</tr>
<tr>
<td>Risk</td>
<td>Fat services, layers leaking</td>
<td>Over-engineering simple features</td>
<td>Logic scattered, duplication</td>
</tr>
</tbody></table>
</div>
<h2 id="how-each-one-handles-a-change">How Each One Handles a Change</h2>
<p>Three common changes show the difference better than any principle.</p>
<p><strong>&quot;Add a discount code to orders.&quot;</strong>
Layered: the request DTO in <code>controller/</code>, the service in <code>service/</code>, the entity in <code>entity/</code>, maybe a new repository. Hexagonal: the command, the use case, the domain, the JPA entity and its mapper. Vertical slice: <code>placeorder/</code> and the <code>Order</code> entity.</p>
<p><strong>&quot;Move product data from our database to a remote catalog service.&quot;</strong>
Layered: every service that uses <code>ProductRepository</code> changes. Hexagonal: write a new adapter for <code>LoadProductPort</code>; the core doesn&#39;t change. Vertical slice: every slice that reads products changes, though you can introduce a port for just this case.</p>
<p><strong>&quot;Add a report: orders per product last month.&quot;</strong>
Layered: a new method in a service that forwards to a repository query, plus a DTO. Hexagonal: an inbound port, a use case, an outbound port and an adapter, all for one query (many teams skip the ports for reads). Vertical slice: one class with one SQL query.</p>
<p>Hexagonal wins when the technology changes. Vertical slices win when features change, which is most days.</p>
<h2 id="they-mix-well">They Mix Well</h2>
<p>These aren&#39;t exclusive choices, and many real projects combine them:</p>
<ul>
<li><strong>Package by feature, layered inside.</strong> <code>orders/</code> with its own controller, service and repository. The smallest step away from plain layered, and often enough.</li>
<li><strong>Vertical slices with a hexagonal core where it matters.</strong> Most slices go straight to the database; the one with complex pricing gets ports and a pure domain model.</li>
<li><strong>Modular monolith.</strong> Top-level modules by business area (orders, payments, catalog), each with whatever inside structure fits. See <a href="/blog/architecture/monolith-vs-microservices/">monolith vs microservices</a> for how modules prepare a split.</li>
</ul>
<h2 id="how-to-choose">How to Choose</h2>
<p>Start from the app you have, not from the architecture you like:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Your app</th>
<th>Start with</th>
</tr>
</thead>
<tbody><tr>
<td>Small, mostly CRUD, small team, short life</td>
<td>Layered (by feature folders if it grows)</td>
</tr>
<tr>
<td>Many features, many developers, uneven complexity</td>
<td>Vertical slices</td>
</tr>
<tr>
<td>Rich business rules, long life, technology likely to change</td>
<td>Hexagonal, at least for the core domain</td>
</tr>
<tr>
<td>Several entry points to the same logic (API, jobs, events)</td>
<td>Hexagonal</td>
</tr>
<tr>
<td>Read-heavy with complex queries and reports</td>
<td>Vertical slices (CQRS-lite)</td>
</tr>
<tr>
<td>Not sure yet</td>
<td>Package by feature, layered inside; refactor later</td>
</tr>
</tbody></table>
</div>
<p>A few rules of thumb:</p>
<ol>
<li><strong>Don&#39;t start with the most complex option.</strong> Hexagonal architecture for a CRUD admin panel is paid for in every feature and protects nothing.</li>
<li><strong>Group by feature as early as possible.</strong> It&#39;s the cheapest change with the biggest payoff, whatever you do inside.</li>
<li><strong>Let pain pick the next step.</strong> Slow tests because every rule needs a database point to hexagonal. Changes spreading across folders point to slices.</li>
<li><strong>Enforce what you choose.</strong> An ArchUnit test or Spring Modulith&#39;s module checks keep the rules from eroding one shortcut at a time.</li>
</ol>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Layered splits by technical role, hexagonal protects a framework-free core, vertical slices split by feature.</li>
<li>Layered is the simplest to start and the best known, but services get fat and features spread across folders.</li>
<li>Hexagonal gives fast tests and swappable technology at the cost of ports, adapters and mappers.</li>
<li>Vertical slices keep each feature in one folder with only the structure it needs, at the cost of some duplication and more judgment.</li>
<li>They combine: feature folders with layers inside, or slices with a hexagonal core for complex parts.</li>
<li>Pick by the app: CRUD → layered, many features → slices, rich long-lived domain → hexagonal.</li>
</ol>
`,headings:[{id:`the-three-in-one-sentence-each`,text:`The Three in One Sentence Each`},{id:`the-same-feature-three-layouts`,text:`The Same Feature, Three Layouts`},{id:`side-by-side`,text:`Side by Side`},{id:`how-each-one-handles-a-change`,text:`How Each One Handles a Change`},{id:`they-mix-well`,text:`They Mix Well`},{id:`how-to-choose`,text:`How to Choose`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Vertical Slice Architecture Explained, with Spring Boot`,description:`What vertical slice architecture is, how grouping code by feature instead of by layer works in a Spring Boot project, how slices share code without coupling, how to test them, and when it beats layered and hexagonal architecture.`,date:`2026-12-14`,urlPath:`/blog/architecture/vertical-slice-architecture-explained/`},{title:`How to Estimate Filesystem Storage for an Application`,description:`A step-by-step way to estimate how much disk an application needs. Count what you store, measure real file sizes, add retention, copies, filesystem overhead and headroom, with worked examples for uploads, logs and databases.`,date:`2026-12-09`,urlPath:`/blog/architecture/how-to-estimate-filesystem-storage/`},{title:`Docker vs Kubernetes: What Each One Does and When You Need Both`,description:`Docker packages and runs containers; Kubernetes runs many of them across many machines and keeps them healthy. Learn what each one does, how they fit together, pods, deployments and services, and when Docker Compose is enough.`,date:`2026-11-30`,urlPath:`/blog/architecture/docker-vs-kubernetes/`},{title:`Monolith vs Microservices: How to Choose, with Spring Boot Examples`,description:`What microservices really cost, when a monolith is the better choice, and how a modular monolith gets you most of the benefits. Data ownership, network failures, sagas, timeouts and circuit breakers, and how to split a monolith safely.`,date:`2026-11-30`,urlPath:`/blog/architecture/monolith-vs-microservices/`}],relatedPages:[{title:`Senior Java Spring developer interview questions`,description:`Practice the questions asked to a senior Java and Spring Boot developer: core Java, Spring Boot and microservices, resilience and rate limiting, JWT authentication, Kafka, databases and JPA, system design, and data structures and algorithms.`,urlPath:`/interview/senior-java-spring-developer/`},{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}]}})})}));