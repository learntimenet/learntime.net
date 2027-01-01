import{j as e,t}from"./LoaderHider-iuDbayVh.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C4qTSGRl.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Spring Modulith Explained: Build a Modular Monolith With Spring Boot`,description:`Spring Modulith helps you split a Spring Boot app into modules with clear borders, check those borders in a test, let modules talk through events that are never lost, test one module at a time and draw diagrams of the whole app.`,date:`2026-12-21`,urlPath:`/blog/java/spring-modulith-explained/`,html:`<p>Most Spring Boot apps start clean: a few packages, a few services. Two years later, the order code calls the inventory repository directly, the inventory code reads order entities, and changing one table breaks three features. Nothing in Java stopped it, because every <code>public</code> class can be used from anywhere. <strong>Spring Modulith</strong> gives your app borders: it lets you split one Spring Boot app into modules, checks in a test that no module reaches into another&#39;s internals, and gives modules a safe way to talk to each other through events.</p>
<p>You keep one app, one build and one deployment. That&#39;s called a <strong>modular monolith</strong>: a single app, cut inside into parts that could later become separate services if you ever need them (see <a href="/blog/architecture/monolith-vs-microservices/">Monolith vs Microservices</a>).</p>
<h2 id="what-spring-modulith-gives-you">What Spring Modulith Gives You</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Feature</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td>Module detection</td>
<td>Every package directly under your main package is a module</td>
</tr>
<tr>
<td><code>verify()</code></td>
<td>A test fails when a module uses another module&#39;s internal code, or on a cycle</td>
</tr>
<tr>
<td><code>@ApplicationModuleListener</code></td>
<td>Modules react to each other&#39;s events after the transaction commits</td>
</tr>
<tr>
<td>Event publication registry</td>
<td>Saves each event in the database until every listener has finished</td>
</tr>
<tr>
<td><code>@ApplicationModuleTest</code></td>
<td>Starts only one module in a test, not the whole app</td>
</tr>
<tr>
<td><code>Documenter</code></td>
<td>Writes diagrams and docs of your modules and how they depend on each other</td>
</tr>
</tbody></table>
</div>
<p>The examples below use <strong>Spring Boot 4.2</strong> and <strong>Spring Modulith 2.2</strong>, with Java 21. Spring Modulith 2.x is the line for Spring Boot 4; if you&#39;re still on Spring Boot 3, use Spring Modulith 1.x, which has the same main ideas.</p>
<h2 id="add-it-to-a-project">Add It to a Project</h2>
<p>Spring Modulith is a set of small libraries with a BOM (a &quot;bill of materials&quot; that keeps their versions in step). In a Maven project:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">spring-modulith.version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>2.2.0&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">spring-modulith.version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependencies</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>org.springframework.modulith&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>spring-modulith-starter-core&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>org.springframework.modulith&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>spring-modulith-starter-jpa&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>org.springframework.modulith&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>spring-modulith-starter-test&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>test&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependencies</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependencyManagement</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependencies</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>org.springframework.modulith&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>spring-modulith-bom&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>\${spring-modulith.version}&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>pom&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>import&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependencies</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependencyManagement</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li><code>spring-modulith-starter-core</code>: module detection, the event listener annotation and the core API.</li>
<li><code>spring-modulith-starter-jpa</code>: stores events in your database with JPA (there are JDBC, MongoDB and Neo4j versions too).</li>
<li><code>spring-modulith-starter-test</code>: the <code>@ApplicationModuleTest</code> and <code>Scenario</code> testing tools.</li>
</ul>
<p>You can also tick <strong>Spring Modulith</strong> on <a href="https://start.spring.io/">start.spring.io</a> when you create the project.</p>
<h2 id="how-a-module-is-defined">How a Module Is Defined</h2>
<p>There&#39;s no new annotation to learn at first: <strong>a module is a package directly under the package of your <code>@SpringBootApplication</code> class.</strong> Take a small shop:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>com.example.shop</span></span>
<span class="line"><span>├── ShopApplication.java        ← @SpringBootApplication</span></span>
<span class="line"><span>├── order                       ← module "order"</span></span>
<span class="line"><span>│   ├── OrderService.java       ← public API of the module</span></span>
<span class="line"><span>│   ├── OrderPlaced.java        ← public API (an event)</span></span>
<span class="line"><span>│   └── internal</span></span>
<span class="line"><span>│       ├── Order.java          ← hidden from other modules</span></span>
<span class="line"><span>│       └── OrderRepository.java</span></span>
<span class="line"><span>└── inventory                   ← module "inventory"</span></span>
<span class="line"><span>    └── InventoryService.java</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The rule is simple:</p>
<ul>
<li>Public types in the module&#39;s <strong>top package</strong> (<code>com.example.shop.order</code>) are its API. Other modules may use them.</li>
<li>Everything in a <strong>sub-package</strong> (<code>com.example.shop.order.internal</code>) is internal, even if the class is <code>public</code> in Java. Other modules must not touch it.</li>
</ul>
<p>So <code>inventory</code> may call <code>OrderService</code> or listen to <code>OrderPlaced</code>, but it may not inject <code>OrderRepository</code> or load an <code>Order</code> entity.</p>
<h2 id="check-the-borders-with-a-test">Check the Borders With a Test</h2>
<p>Borders only help if something enforces them. Add one test:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.junit.jupiter.api.Test;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.modulith.core.ApplicationModules;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> ModularityTests</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    ApplicationModules</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> modules</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ApplicationModules.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">of</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(ShopApplication.class);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Test</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> verifiesModularStructure</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        modules.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">verify</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>ApplicationModules.of(...)</code> reads your compiled classes (it doesn&#39;t start Spring, so it&#39;s fast) and finds the modules. <code>verify()</code> fails when:</p>
<ul>
<li>a module uses an internal type of another module,</li>
<li>modules depend on each other in a cycle (<code>order</code> → <code>inventory</code> → <code>order</code>),</li>
<li>a module uses a module it&#39;s not allowed to (see the next section).</li>
</ul>
<p>Let&#39;s break the rule on purpose. This class in <code>inventory</code> injects the order module&#39;s repository:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.inventory;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order.internal.OrderRepository;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.stereotype.Component;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Component</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> Report</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> OrderRepository</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#8250DF;--shiki-dark:#D2A8FF">    Report</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(OrderRepository </span><span style="color:#953800;--shiki-dark:#FFA657">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        this</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.orders </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The code compiles and the app starts, but the test fails with a clear message:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>org.springframework.modulith.core.Violations:</span></span>
<span class="line"><span>- Module 'inventory' depends on non-exposed type com.example.shop.order.internal.OrderRepository within module 'order'!</span></span>
<span class="line"><span>Report declares constructor Report(OrderRepository) in (Report.java:0)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Run this test in your build and the borders stay in place, whoever joins the team. To see what Spring Modulith found, print the modules with <code>modules.forEach(System.out::println)</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span># Order</span></span>
<span class="line"><span>> Logical name: order</span></span>
<span class="line"><span>> Base package: com.example.shop.order</span></span>
<span class="line"><span>> Spring beans:</span></span>
<span class="line"><span>  + ….OrderService</span></span>
<span class="line"><span>  o ….internal.OrderRepository</span></span>
<span class="line"><span># Inventory</span></span>
<span class="line"><span>> Logical name: inventory</span></span>
<span class="line"><span>> Base package: com.example.shop.inventory</span></span>
<span class="line"><span>> Spring beans:</span></span>
<span class="line"><span>  + ….InventoryService</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>+</code> marks a bean other modules can use, <code>o</code> a bean that&#39;s internal.</p>
<h2 id="control-who-may-depend-on-whom">Control Who May Depend on Whom</h2>
<p>By default a module may use the API of any other module. To be stricter, put an <code>@ApplicationModule</code> annotation on the module&#39;s <code>package-info.java</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ApplicationModule</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">allowedDependencies</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "order"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.inventory;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.modulith.ApplicationModule;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Now <code>inventory</code> may use <code>order</code>, and <code>verify()</code> fails if it starts using any other module, like <code>payment</code>.</p>
<p>When a module wants to open a sub-package to others, mark that package with <code>@NamedInterface(&quot;name&quot;)</code> in its <code>package-info.java</code>. Other modules can then use it, and <code>allowedDependencies</code> can name it as <code>&quot;order :: name&quot;</code>.</p>
<h2 id="let-modules-talk-with-events">Let Modules Talk With Events</h2>
<p>Calling another module&#39;s service directly is allowed, but it ties the two together: <code>OrderService</code> would have to know about inventory, shipping, emails, points… Every new feature means changing the order code. Events turn this around. The order module only says &quot;an order was placed&quot;, and any module that cares reacts.</p>
<p>The event is a plain record in the order module&#39;s API:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> record</span><span style="color:#953800;--shiki-dark:#FFA657"> OrderPlaced</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(Long orderId, String productCode, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> quantity) {}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The service saves the order and publishes the event with Spring&#39;s <code>ApplicationEventPublisher</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order.internal.Order;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order.internal.OrderRepository;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.context.ApplicationEventPublisher;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.stereotype.Service;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.transaction.annotation.Transactional;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Service</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> class</span><span style="color:#953800;--shiki-dark:#FFA657"> OrderService</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> OrderRepository</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ApplicationEventPublisher</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> events;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#8250DF;--shiki-dark:#D2A8FF">    OrderService</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(OrderRepository </span><span style="color:#953800;--shiki-dark:#FFA657">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, ApplicationEventPublisher </span><span style="color:#953800;--shiki-dark:#FFA657">events</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        this</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.orders </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders;</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        this</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.events </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> events;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Transactional</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    public</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Long </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">placeOrder</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String </span><span style="color:#953800;--shiki-dark:#FFA657">productCode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">int</span><span style="color:#953800;--shiki-dark:#FFA657"> quantity</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        Order</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> order</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">save</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Order</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(productCode, quantity));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        events.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">publishEvent</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> OrderPlaced</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(order.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(), productCode, quantity));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> order.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The inventory module listens with <code>@ApplicationModuleListener</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.inventory;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order.OrderPlaced;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> java.util.Map;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> java.util.concurrent.ConcurrentHashMap;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.modulith.events.ApplicationModuleListener;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.stereotype.Service;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Service</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> class</span><span style="color:#953800;--shiki-dark:#FFA657"> InventoryService</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Map</span><span style="color:#953800;--shiki-dark:#FFA657">&#x3C;</span><span style="color:#CF222E;--shiki-dark:#FF7B72">String</span><span style="color:#953800;--shiki-dark:#FFA657">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">Integer</span><span style="color:#953800;--shiki-dark:#FFA657">> </span><span style="color:#1F2328;--shiki-dark:#E6EDF3">stock</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ConcurrentHashMap&#x3C;>(Map.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">of</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"BOOK-1"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">10</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ApplicationModuleListener</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(OrderPlaced </span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        stock.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">merge</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(event.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">productCode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(), </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">event.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">quantity</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(), Integer</span><span style="color:#CF222E;--shiki-dark:#FF7B72">::</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">sum);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> int</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> stockOf</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String </span><span style="color:#953800;--shiki-dark:#FFA657">productCode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> stock.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getOrDefault</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(productCode, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>OrderService</code> doesn&#39;t know that <code>InventoryService</code> exists. Adding a shipping module later means adding a new listener, without touching the order code.</p>
<p><code>@ApplicationModuleListener</code> is a shortcut for three Spring annotations:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Annotation</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td><code>@TransactionalEventListener</code></td>
<td>Runs only <strong>after</strong> the order&#39;s transaction commits, never on a rollback</td>
</tr>
<tr>
<td><code>@Async</code></td>
<td>Runs on another thread, so placing the order doesn&#39;t wait for it</td>
</tr>
<tr>
<td><code>@Transactional(propagation = REQUIRES_NEW)</code></td>
<td>The listener gets its own transaction</td>
</tr>
</tbody></table>
</div>
<p>So if saving the order fails, inventory never hears about it, and if the inventory update fails, the order is still saved. (See <a href="/blog/java/spring-transactional-explained/">Spring @Transactional Explained</a> for what <code>REQUIRES_NEW</code> means.)</p>
<h2 id="never-lose-an-event-the-publication-registry">Never Lose an Event: The Publication Registry</h2>
<p>The listener runs after the commit, in the same app. What if the app crashes between the order commit and the end of the listener? Without help, the event is gone and the stock is wrong.</p>
<p>With <code>spring-modulith-starter-jpa</code> on the classpath, Spring Modulith keeps an <strong>event publication registry</strong>:</p>
<ol>
<li>When the event is published, it saves one row per listener in an event publication table, <strong>in the same transaction</strong> as the order. Both are saved, or neither.</li>
<li>When a listener finishes without an error, its row is marked as completed.</li>
<li>If the listener throws an exception or the app dies, the row stays incomplete.</li>
</ol>
<p>To send incomplete events again when the app starts, add this to <code>application.properties</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>spring.modulith.events.republish-outstanding-events-on-restart=true</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>You can also resend them yourself, for example from a scheduled job, with the <code>IncompleteEventPublications</code> bean. Because an event may be delivered more than once, write listeners so that running them twice does no harm (they should be <strong>idempotent</strong>).</p>
<p>When another system needs the events, like a Kafka topic, add the matching <code>spring-modulith-events-*</code> library (Kafka, AMQP, JMS and others) and mark the event with <code>@Externalized(&quot;orders&quot;)</code>. The same registry makes sure the message is sent after the commit.</p>
<h2 id="test-one-module-at-a-time">Test One Module at a Time</h2>
<p>A <code>@SpringBootTest</code> starts the whole app. <code>@ApplicationModuleTest</code> starts only the module the test class lives in:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> static</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.assertj.core.api.Assertions.assertThat;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.junit.jupiter.api.Test;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.beans.factory.annotation.Autowired;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.modulith.test.ApplicationModuleTest;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.modulith.test.Scenario;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ApplicationModuleTest</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> OrderModuleTests</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Autowired</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    OrderService</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orderService;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Test</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> publishesOrderPlaced</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(Scenario </span><span style="color:#953800;--shiki-dark:#FFA657">scenario</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        scenario.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">stimulate</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orderService.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">placeOrder</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"BOOK-1"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">))</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">andWaitForEventOfType</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(OrderPlaced.class)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">toArriveAndVerify</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(event </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-></span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> assertThat</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(event.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">quantity</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">isEqualTo</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li>The test is in the <code>com.example.shop.order</code> package, so only the order module&#39;s beans are started. The inventory module isn&#39;t, which keeps the test fast and proves <code>order</code> works on its own.</li>
<li><code>Scenario</code> runs an action (<code>stimulate</code>), waits for an event, then checks it. It also waits for async listeners, so you don&#39;t need <code>Thread.sleep</code>.</li>
</ul>
<p>If a module needs another module&#39;s beans, either mock them with <code>@MockitoBean</code>, or start its dependencies too with <code>@ApplicationModuleTest(mode = ApplicationModuleTest.BootstrapMode.DIRECT_DEPENDENCIES)</code>.</p>
<h2 id="draw-your-architecture">Draw Your Architecture</h2>
<p>The same <code>ApplicationModules</code> object can write documentation:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Test</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> writesDocumentation</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Documenter</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(modules).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">writeDocumentation</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>This writes files to <code>target/spring-modulith-docs</code>: a <code>components.puml</code> diagram of all modules and their dependencies, one diagram per module (<code>module-order.puml</code>, <code>module-inventory.puml</code>) and AsciiDoc pages that list each module&#39;s beans, events and listeners. The diagrams use PlantUML with the C4 model style. Because they&#39;re built from the code, they never go out of date.</p>
<h2 id="when-to-use-spring-modulith">When to Use Spring Modulith</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Use it when</th>
<th>Skip it when</th>
</tr>
</thead>
<tbody><tr>
<td>One team or a few teams share one Spring Boot app</td>
<td>The app is tiny, with one or two features</td>
</tr>
<tr>
<td>The code is growing and borders are getting blurry</td>
<td>Parts must scale or deploy separately today</td>
</tr>
<tr>
<td>You might split into microservices later, but not yet</td>
<td>Teams already own separate services with separate databases</td>
</tr>
<tr>
<td>You want events between features without running a broker</td>
<td>You don&#39;t use Spring</td>
</tr>
</tbody></table>
</div>
<p>A good way to start on an existing app: add the <code>verify()</code> test, see how many violations it reports, then move packages and fix them one by one. Each fix makes the code easier to change, and if a module ever needs to become its own service, its borders and events are already in place.</p>
<h2 id="spring-modulith-in-short">Spring Modulith in Short</h2>
<ol>
<li>A module is a package directly under your main package. Its top package is its API; sub-packages are internal.</li>
<li><code>ApplicationModules.of(App.class).verify()</code> in a test fails on internal access, cycles and forbidden dependencies.</li>
<li><code>@ApplicationModule(allowedDependencies = …)</code> and <code>@NamedInterface</code> make the rules stricter or open a sub-package.</li>
<li>Modules talk through events. <code>@ApplicationModuleListener</code> runs after the commit, in its own transaction, on another thread.</li>
<li>The event publication registry stores each event with the business data, so a crash doesn&#39;t lose it. Listeners should be idempotent.</li>
<li><code>@ApplicationModuleTest</code> and <code>Scenario</code> test one module at a time; <code>Documenter</code> draws the architecture from the code.</li>
</ol>
`,headings:[{id:`what-spring-modulith-gives-you`,text:`What Spring Modulith Gives You`},{id:`add-it-to-a-project`,text:`Add It to a Project`},{id:`how-a-module-is-defined`,text:`How a Module Is Defined`},{id:`check-the-borders-with-a-test`,text:`Check the Borders With a Test`},{id:`control-who-may-depend-on-whom`,text:`Control Who May Depend on Whom`},{id:`let-modules-talk-with-events`,text:`Let Modules Talk With Events`},{id:`never-lose-an-event-the-publication-registry`,text:`Never Lose an Event: The Publication Registry`},{id:`test-one-module-at-a-time`,text:`Test One Module at a Time`},{id:`draw-your-architecture`,text:`Draw Your Architecture`},{id:`when-to-use-spring-modulith`,text:`When to Use Spring Modulith`},{id:`spring-modulith-in-short`,text:`Spring Modulith in Short`}],parents:[],related:[{title:`JOIN FETCH and Pagination in JPA: The In-Memory Problem`,description:`Why a JPA query with JOIN FETCH on a collection and setMaxResults or a Pageable loads every row and pages in memory, why Spring Data's Page count is wrong too, and four fixes, with the SQL Hibernate really runs.`,date:`2026-12-15`,urlPath:`/blog/java/join-fetch-with-pagination/`},{title:`Java ScopedValue Explained: A Better ThreadLocal`,description:`What ScopedValue is, how to bind and read one, how it differs from ThreadLocal, how it passes context to virtual threads and structured concurrency, and when to use it in Java 25.`,date:`2026-12-13`,urlPath:`/blog/java/java-scoped-values-explained/`},{title:`Hibernate @Encrypted: Encrypt Database Columns with One Annotation`,description:`Hibernate ORM 8.1 adds @Encrypted, which stores a String or byte[] field as AES-256 ciphertext using the database's own encryption functions. How to set the key, what lands in the column, blind indexes for fast lookups, database setup and the limits to know.`,date:`2026-12-12`,urlPath:`/blog/java/hibernate-encrypted-annotation/`},{title:`SOLID Principles, Explained with Java Examples`,description:`The five SOLID principles of object-oriented design in plain English. Single responsibility, open/closed, Liskov substitution, interface segregation and dependency inversion, each with a Java example that breaks it and a fix, plus when not to apply them.`,date:`2026-12-04`,urlPath:`/blog/java/solid-principles-explained/`}],relatedPages:[{title:`Spring interview questions`,description:`Practice Spring Boot and microservices interview questions on dependency injection, startup, transactions, error handling, HTTP clients, and REST or Kafka, with clear answers.`,urlPath:`/interview/spring/`},{title:`Spring Boot Quiz`,description:`Test your Spring and Spring Boot knowledge: dependency injection, beans and scopes, auto-configuration, REST controllers, transactions and profiles.`,urlPath:`/quiz/spring/`},{title:`Senior Java Spring developer interview questions`,description:`Practice the questions asked to a senior Java and Spring Boot developer: core Java, Spring Boot and microservices, resilience and rate limiting, JWT authentication, Kafka, databases and JPA, system design, and data structures and algorithms.`,urlPath:`/interview/senior-java-spring-developer/`}]}})})}));