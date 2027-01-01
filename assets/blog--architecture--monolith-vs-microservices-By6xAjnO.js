import{j as e,t}from"./LoaderHider-BOXMkhFM.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BDuFYSw8.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Monolith vs Microservices: How to Choose, with Spring Boot Examples`,description:`What microservices really cost, when a monolith is the better choice, and how a modular monolith gets you most of the benefits. Data ownership, network failures, sagas, timeouts and circuit breakers, and how to split a monolith safely.`,date:`2026-11-30`,urlPath:`/blog/architecture/monolith-vs-microservices/`,html:`<p>A shop starts as one Spring Boot app: catalog, cart, orders, payments and accounts in one codebase, one database, one deploy. Two years and 40 developers later, deploys are scary, the build takes 20 minutes and every change touches someone else&#39;s code. Someone says &quot;we should move to microservices&quot;. Sometimes that&#39;s right. Often, the problems come from a messy codebase, not from deploying it as one unit, and microservices would add a new set of problems on top.</p>
<h2 id="the-two-styles">The Two Styles</h2>
<p>A <strong>monolith</strong> is one application, deployed as one unit. Inside, it can be well organized or a mess; &quot;monolith&quot; only describes how it&#39;s deployed.</p>
<p><strong>Microservices</strong> split the application into small services, each <strong>deployed on its own</strong>, each <strong>owning its data</strong>, and talking to the others over the network (HTTP or messages). The catalog service has its own database; the order service can&#39;t read the catalog&#39;s tables, it has to ask.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Topic</th>
<th>Monolith</th>
<th>Microservices</th>
</tr>
</thead>
<tbody><tr>
<td>Deploy</td>
<td>Everything at once</td>
<td>Each service on its own schedule</td>
</tr>
<tr>
<td>A call between features</td>
<td>A method call: nanoseconds, never fails</td>
<td>A network call: milliseconds, can fail or hang</td>
</tr>
<tr>
<td>Transactions</td>
<td>One database transaction</td>
<td>Sagas and events across services</td>
</tr>
<tr>
<td>Scaling</td>
<td>Scale the whole app</td>
<td>Scale only the busy service</td>
</tr>
<tr>
<td>Tech choices</td>
<td>One stack</td>
<td>Each service can differ (in theory)</td>
</tr>
<tr>
<td>Debugging</td>
<td>One log, one stack trace</td>
<td>Requests cross services: tracing needed</td>
</tr>
<tr>
<td>Team ownership</td>
<td>Shared codebase</td>
<td>One team per service</td>
</tr>
<tr>
<td>Ops cost</td>
<td>One app to run and monitor</td>
<td>Many apps, pipelines, dashboards and alerts</td>
</tr>
</tbody></table>
</div>
<h2 id="what-microservices-really-cost">What Microservices Really Cost</h2>
<p>The benefits are well advertised. The costs show up later:</p>
<p><strong>Every call can fail.</strong> A method call in a monolith always returns. A call to another service can be slow, time out, or fail halfway, so every call needs a timeout, a decision about retries, and a plan for when the other service is down. Without timeouts, one slow service ties up the threads of every service that calls it, and the whole system stalls.</p>
<p><strong>Transactions stop at the service boundary.</strong> In a monolith, &quot;create the order and reserve the stock&quot; is one <code>@Transactional</code> method. Across two services with two databases, there&#39;s no shared transaction. You need a <strong>saga</strong>: a sequence of local steps, each with an undo step (like &quot;release the stock&quot;) if a later step fails. Publishing an event reliably after a database write needs the <strong>outbox pattern</strong>: write the event to a table in the same transaction, and have a separate process send it.</p>
<p><strong>Data gets copied.</strong> The order service needs product names for its emails. It either asks the catalog service every time (slow, and coupled) or keeps its own copy updated by events (faster, but eventually consistent). Reports that join data from five services become a project of their own.</p>
<p><strong>Operations multiply.</strong> Twenty services mean twenty pipelines, twenty sets of dashboards and alerts, service discovery, an API gateway, distributed tracing, and usually Kubernetes. A platform team is often needed just to keep this running.</p>
<h2 id="when-a-monolith-is-the-better-choice">When a Monolith Is the Better Choice</h2>
<ul>
<li>A new product, still finding what it should be. Boundaries move every month, and moving them inside one codebase is a refactoring, not a migration.</li>
<li>A small team (say, under 15 to 20 developers). Microservices solve the problems of many teams stepping on each other; one team doesn&#39;t have that problem.</li>
<li>No clear reason to scale or deploy parts separately.</li>
</ul>
<p>Many successful products run on monoliths for years. A well-structured monolith on a few servers behind a load balancer handles a lot of traffic.</p>
<h2 id="when-microservices-pay-off">When Microservices Pay Off</h2>
<ul>
<li><strong>Many teams</strong> need to ship independently, without coordinating every release. This is the main reason, and it&#39;s an organizational one. (Conway&#39;s law: systems end up shaped like the teams that build them.)</li>
<li><strong>Very different load</strong> between parts: the search service needs 50 instances, the admin back office needs one.</li>
<li><strong>Different reliability or security needs:</strong> payments isolated with stricter access and its own deploys, so a bug in recommendations can&#39;t take it down.</li>
<li><strong>Clear, stable boundaries</strong> that rarely change, so services don&#39;t need to change together.</li>
</ul>
<p>If every feature still needs changes in four services deployed in the right order, you have a <strong>distributed monolith</strong>: all the costs of microservices, none of the independence.</p>
<h2 id="the-middle-ground-a-modular-monolith">The Middle Ground: A Modular Monolith</h2>
<p>A modular monolith is one deployable app split into <strong>modules with strict boundaries</strong>: each module has a public API, keeps its internals private, and owns its tables. Modules talk through their APIs or through in-process events, never by reaching into each other&#39;s classes or tables.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>com.example.shop</span></span>
<span class="line"><span>├── catalog      (public: CatalogApi; internal: everything else)</span></span>
<span class="line"><span>├── orders       (public: OrderApi, OrderPlaced event)</span></span>
<span class="line"><span>├── payments</span></span>
<span class="line"><span>└── accounts</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>In Spring, <strong>Spring Modulith</strong> helps: it treats each top-level package as a module, and a test fails when one module uses another&#39;s internal classes:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> ModularityTests</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Test</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> modulesRespectTheirBoundaries</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        ApplicationModules.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">of</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(ShopApplication.class).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">verify</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Modules can communicate with events, which keeps them decoupled and is exactly how they&#39;d talk as separate services later:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Service</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> OrderService</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ApplicationEventPublisher</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> events;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#8250DF;--shiki-dark:#D2A8FF">    OrderService</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(ApplicationEventPublisher </span><span style="color:#953800;--shiki-dark:#FFA657">events</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) { </span><span style="color:#0550AE;--shiki-dark:#79C0FF">this</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.events </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> events; }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Transactional</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> place</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(Order </span><span style="color:#953800;--shiki-dark:#FFA657">order</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">        // ... save the order</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        events.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">publishEvent</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> OrderPlaced</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(order.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Service</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> PaymentListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ApplicationModuleListener</span><span style="color:#6E7781;--shiki-dark:#8B949E">   // async, after the commit, in its own transaction</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(OrderPlaced </span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">        // start the payment</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>You keep one deploy, method calls, and real transactions where you need them, and you get clean boundaries. If one module later needs to become a service, it already has a clear API and its own data, so extracting it is a contained job.</p>
<h2 id="if-you-do-call-other-services">If You Do Call Other Services</h2>
<p>Each remote call needs at least a <strong>timeout</strong>, and usually a <strong>circuit breaker</strong> that stops calling a service that keeps failing, so threads aren&#39;t wasted waiting on it. With Spring Boot 3.2+ and Resilience4j:</p>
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
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Stock.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">unknown</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(productId); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// the page shows "check availability"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Retry only operations that are safe to repeat (reads, or writes with an idempotency key), with backoff, and fewer retries than you&#39;d think: three layers of services each retrying three times turn one failure into 27 calls. Add distributed tracing (Micrometer Tracing with OpenTelemetry, for example) so you can follow one request across services.</p>
<h2 id="moving-from-a-monolith-step-by-step">Moving From a Monolith, Step by Step</h2>
<p>Don&#39;t rewrite everything at once. The <strong>strangler fig</strong> approach replaces the monolith piece by piece:</p>
<ol>
<li><strong>Modularize first.</strong> Draw the boundaries inside the monolith and enforce them. Many teams stop here, happy.</li>
<li><strong>Pick one module</strong> with a clear boundary and a real reason to be separate (a different load, a different team).</li>
<li><strong>Give it its own data:</strong> move its tables to its own schema, and replace the other modules&#39; direct queries with API calls or events.</li>
<li><strong>Extract it</strong> as a service. A gateway or the load balancer sends its routes to the new service; everything else still goes to the monolith.</li>
<li><strong>Measure</strong> what got better and what got harder before extracting the next one.</li>
</ol>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A monolith deploys as one unit; microservices are services deployed independently, each owning its data, talking over the network.</li>
<li>Microservices cost network failures, no cross-service transactions (sagas, outbox), copied data and much more operations work.</li>
<li>Start with a monolith for new products and small teams; it&#39;s simpler, faster to change, and scales further than people think.</li>
<li>Microservices pay off mainly when many teams need to ship independently, or parts have very different load or security needs.</li>
<li>A modular monolith (Spring Modulith in Spring) gives clean boundaries without the network, and makes later extraction easy.</li>
<li>Every remote call needs a timeout, careful retries and a circuit breaker; add distributed tracing.</li>
<li>Migrate with the strangler fig: modularize, separate one module&#39;s data, extract it, measure, repeat.</li>
</ol>
`,headings:[{id:`the-two-styles`,text:`The Two Styles`},{id:`what-microservices-really-cost`,text:`What Microservices Really Cost`},{id:`when-a-monolith-is-the-better-choice`,text:`When a Monolith Is the Better Choice`},{id:`when-microservices-pay-off`,text:`When Microservices Pay Off`},{id:`the-middle-ground-a-modular-monolith`,text:`The Middle Ground: A Modular Monolith`},{id:`if-you-do-call-other-services`,text:`If You Do Call Other Services`},{id:`moving-from-a-monolith-step-by-step`,text:`Moving From a Monolith, Step by Step`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`How to Approach a System Design Interview`,description:`A repeatable plan for a 45-minute system design interview, from requirements and estimates to the high-level design, deep dives and trade-offs, with the mistakes that cost candidates the most.`,date:`2026-11-24`,urlPath:`/blog/architecture/how-to-approach-a-system-design-interview/`},{title:`Latency, Throughput and the Numbers Every Engineer Should Know`,description:`How fast memory, disks and networks really are, the difference between latency and throughput, and how to estimate the load of a system on the back of an envelope before you design it.`,date:`2026-11-24`,urlPath:`/blog/architecture/latency-numbers-every-engineer-should-know/`},{title:`Load Balancers Explained`,description:`How a load balancer spreads traffic over servers. Round robin, least connections and hashing, health checks, layer 4 vs layer 7, TLS termination, and how to avoid making the load balancer the single point of failure.`,date:`2026-11-24`,urlPath:`/blog/architecture/load-balancers-explained/`},{title:`Message Queues and Event Streaming Explained`,description:`Why systems put a queue between services. Queues vs event streams like Kafka, at-least-once delivery and idempotent consumers, retries and dead-letter queues, ordering, and backpressure.`,date:`2026-11-24`,urlPath:`/blog/architecture/message-queues-explained/`}],relatedPages:[{title:`Senior Java Spring developer interview questions`,description:`Practice the questions asked to a senior Java and Spring Boot developer: core Java, Spring Boot and microservices, resilience and rate limiting, JWT authentication, Kafka, databases and JPA, system design, and data structures and algorithms.`,urlPath:`/interview/senior-java-spring-developer/`},{title:`Spring interview questions`,description:`Practice Spring Boot and microservices interview questions on dependency injection, startup, transactions, error handling, HTTP clients, and REST or Kafka, with clear answers.`,urlPath:`/interview/spring/`},{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}]}})})}));