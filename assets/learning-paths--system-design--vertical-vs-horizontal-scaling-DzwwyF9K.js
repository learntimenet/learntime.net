import{j as e,t}from"./LoaderHider-D6mFFCH-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-CKZ5NUFt.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`system-design`,name:`System Design`,description:`A step-by-step path to learn system design: how requests travel, scaling, databases, caching and queues, consistency, then classic design problems and interview practice.`,keywords:`learn system design, system design roadmap, system design learning path, system design interview preparation, how to learn system design, distributed systems for beginners, backend architecture`,level:`Intermediate`,prerequisites:`You can build a small web app with a database.`,accentClassName:`bg-emerald-500`,stages:[{title:`Foundations`,description:`Every design starts with a request from a user and a few numbers. Know each step, and what's fast or slow.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/system-design/what-happens-when-you-type-a-url/`,note:`DNS, TCP, TLS and HTTP: the whole trip of a request, the base of every design.`,minutes:20,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`latency-numbers-every-engineer-should-know`,href:`/blog/architecture/latency-numbers-every-engineer-should-know/`,url:`/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,note:`Memory, disk and network speeds, and how to estimate load on the back of an envelope.`,minutes:30,title:`Latency, Throughput and the Numbers Every Engineer Should Know`,kind:`Article`},{id:`vertical-vs-horizontal-scaling`,href:`/blog/architecture/vertical-vs-horizontal-scaling/`,url:`/learning-paths/system-design/vertical-vs-horizontal-scaling/`,note:`Bigger machines or more machines, and why servers should keep no state.`,minutes:30,title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/system-design/rest-api-design-best-practices/`,note:`The API is the contract of your system: URLs, status codes, errors and pagination.`,minutes:20,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`}]},{title:`Data`,description:`Most systems are slow or wrong because of their data. Learn how to store it, find it fast and spread it over machines.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/learning-paths/system-design/sql-vs-nosql/`,note:`Relational, document, key-value and wide-column stores, and what each is good at.`,minutes:30,title:`SQL vs NoSQL: How to Choose a Database`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/system-design/database-indexes-explained/`,note:`How an index turns a full scan into a lookup, and what it costs on writes.`,minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`replication-and-sharding-explained`,href:`/blog/databases/replication-and-sharding-explained/`,url:`/learning-paths/system-design/replication-and-sharding-explained/`,note:`Copies for reading and safety, partitions for size, and the problems both bring.`,minutes:45,title:`Replication and Sharding Explained`,kind:`Article`},{id:`scale-database-vertically-or-horizontally`,href:`/blog/databases/scale-database-vertically-or-horizontally/`,url:`/learning-paths/system-design/scale-database-vertically-or-horizontally/`,note:`Put it together: when a bigger machine is enough, and when to scale out.`,minutes:20,title:`Should You Scale Your Database Vertically or Horizontally?`,kind:`Article`},{id:`databases-jpa-interview-questions`,href:`/interview/databases-jpa/`,url:`/learning-paths/system-design/databases-jpa-interview-questions/`,note:`Transactions, isolation levels and indexes, with clear answers.`,minutes:45,title:`Databases and JPA interview questions`,kind:`Interview questions`}]},{title:`Building blocks`,description:`Load balancers, caches, queues and rate limits show up in almost every design. Learn what each solves and what it costs.`,steps:[{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/learning-paths/system-design/load-balancers-explained/`,note:`Spread traffic over servers: algorithms, health checks and layer 4 vs layer 7.`,minutes:30,title:`Load Balancers Explained`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/learning-paths/system-design/http-caching-explained/`,note:`Browser and CDN caching: the cheapest request never reaches your server.`,minutes:20,title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/system-design/caching-without-stale-data/`,note:`Cache-aside, invalidation, and how to stop a cache stampede from melting the database.`,minutes:30,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/system-design/message-queues-explained/`,note:`Decouple services and absorb bursts: queues, topics, consumer groups and delivery guarantees.`,minutes:45,title:`Message Queues and Event Streaming Explained`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/system-design/rate-limiter/`,note:`Fixed windows, sliding windows and token buckets, built on Redis.`,minutes:30,title:`Design a Rate Limiter for an API`,kind:`Article`}]},{title:`Consistency and reliability`,description:`With many machines, users and retries, the hard part is staying correct when things fail.`,steps:[{id:`cap-theorem-and-consistency-models`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,url:`/learning-paths/system-design/cap-theorem-and-consistency-models/`,note:`Strong vs eventual consistency, and the trade-off every distributed system makes.`,minutes:30,title:`The CAP Theorem and Consistency Models, Explained`,kind:`Article`},{id:`prevent-overselling`,href:`/blog/system-design/prevent-overselling/`,url:`/learning-paths/system-design/prevent-overselling/`,note:`Thousands of buyers, one last seat: atomic updates, locks and versions.`,minutes:30,title:`Sell the Last Ticket Only Once`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/system-design/idempotent-order-api/`,note:`Retries and double clicks: idempotency keys and the transactional outbox.`,minutes:30,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`}]},{title:`Classic design problems`,description:`Put it together on the problems interviewers ask most. Try each one on paper first, then read the design.`,steps:[{id:`url-shortener`,href:`/blog/system-design/url-shortener/`,url:`/learning-paths/system-design/url-shortener/`,note:`The classic first problem: unique codes, a hot cache and fast redirects.`,minutes:40,title:`Design a URL Shortener`,kind:`Article`},{id:`notification-system`,href:`/blog/system-design/notification-system/`,url:`/learning-paths/system-design/notification-system/`,note:`Queues per channel, retries without duplicates, and bursts of millions.`,minutes:40,title:`Design a Notification System`,kind:`Article`},{id:`news-feed`,href:`/blog/system-design/news-feed/`,url:`/learning-paths/system-design/news-feed/`,note:`Fan-out on write or on read, and the celebrity problem.`,minutes:40,title:`Design a News Feed`,kind:`Article`}]},{title:`Interview practice`,description:`In a system design interview, the reasoning matters more than the boxes. Practice explaining your choices out loud.`,steps:[{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/system-design/how-to-approach-a-system-design-interview/`,note:`A repeatable plan for 45 minutes: requirements, estimates, design, deep dives and trade-offs.`,minutes:30,title:`How to Approach a System Design Interview`,kind:`Article`},{id:`system-design-interview-questions`,href:`/interview/system-design/`,url:`/learning-paths/system-design/system-design-interview-questions/`,note:`The questions asked most, with short and long answers. Answer each out loud before reading.`,minutes:120,title:`System design interview questions`,kind:`Interview questions`}]}]},stepId:`vertical-vs-horizontal-scaling`,html:`<p>Your app works fine for 100 users. At 10,000, pages slow down and the CPU sits at 100%. There are two ways to handle more load, and one design rule that makes the better way possible.</p>
<h2 id="vertical-scaling-a-bigger-machine">Vertical Scaling: A Bigger Machine</h2>
<p><strong>Scaling up</strong> means giving the server more CPU, memory or faster disks.</p>
<ul>
<li><strong>Simple:</strong> no code changes, often just a restart on a larger instance.</li>
<li><strong>Limited:</strong> the biggest machine you can buy has a ceiling, and the price grows faster than the power.</li>
<li><strong>Fragile:</strong> it&#39;s still one machine. When it fails or restarts for an update, everything is down.</li>
</ul>
<p>Vertical scaling is a good first step, and often the right one for databases, which are hard to split. But it doesn&#39;t take you far.</p>
<h2 id="horizontal-scaling-more-machines">Horizontal Scaling: More Machines</h2>
<p><strong>Scaling out</strong> means running several copies of the server behind a load balancer, which spreads the requests between them.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>              ┌─ server 1</span></span>
<span class="line"><span>users ─ load ─┼─ server 2</span></span>
<span class="line"><span>      balancer└─ server 3</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li><strong>Nearly no ceiling:</strong> need more capacity? Add servers.</li>
<li><strong>Resilient:</strong> if one server dies, the others keep serving.</li>
<li><strong>Elastic:</strong> in the cloud, auto scaling adds servers at peak and removes them at night.</li>
</ul>
<p>The catch: it only works if any server can answer any request. That&#39;s what &quot;stateless&quot; means.</p>
<h2 id="stateless-servers">Stateless Servers</h2>
<p>A <strong>stateful</strong> server keeps something about the user in its own memory or disk: a login session, a shopping cart, an uploaded file. The next request has to come back to the same server, or that data is missing.</p>
<p>A <strong>stateless</strong> server keeps nothing between requests. Everything it needs comes with the request or from a shared store. Then:</p>
<ul>
<li>the load balancer can send each request anywhere,</li>
<li>a server can be added, restarted or removed at any time,</li>
<li>a crash loses nothing but the requests in progress.</li>
</ul>
<h3 id="where-the-state-goes-instead">Where the State Goes Instead</h3>
<div data-table-scroll><table>
<thead>
<tr>
<th>State</th>
<th>Stateful (avoid)</th>
<th>Stateless (prefer)</th>
</tr>
</thead>
<tbody><tr>
<td>Login session</td>
<td>In the server&#39;s memory</td>
<td>In Redis, or a signed token (like a JWT)</td>
</tr>
<tr>
<td>Shopping cart</td>
<td>In the server&#39;s memory</td>
<td>In the database or Redis</td>
</tr>
<tr>
<td>Uploaded files</td>
<td>On the server&#39;s disk</td>
<td>In object storage, like S3</td>
</tr>
<tr>
<td>Cache</td>
<td>Only in local memory</td>
<td>A shared cache (Redis), local cache as extra</td>
</tr>
<tr>
<td>Scheduled jobs</td>
<td>A timer in every server</td>
<td>A job queue, or one scheduler</td>
</tr>
</tbody></table>
</div>
<h3 id="what-about-sticky-sessions">What About Sticky Sessions?</h3>
<p>A load balancer can send each user back to the same server (&quot;sticky sessions&quot;). It&#39;s a quick fix for a stateful app, but it brings the problems back: uneven load, and lost sessions when that server dies. Treat it as a stopgap, not a design.</p>
<h2 id="where-scaling-gets-hard-the-data">Where Scaling Gets Hard: The Data</h2>
<p>Stateless servers scale easily because they push the state elsewhere, usually to the database. So the database becomes the bottleneck. The next tools are:</p>
<ol>
<li><strong>Caching</strong> frequent reads in memory.</li>
<li><strong>Read replicas</strong> that serve reads while one primary takes writes.</li>
<li><strong>Sharding</strong> that splits the data over several databases.</li>
</ol>
<p>Each one is more complex than the last, so use them in that order and only when the numbers say you need to.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Vertical scaling (a bigger machine) is simple but limited and still a single point of failure.</li>
<li>Horizontal scaling (more machines behind a load balancer) has almost no ceiling and survives failures.</li>
<li>Horizontal scaling needs stateless servers: no sessions, carts or files kept on one server.</li>
<li>Put state in shared stores: Redis, the database, object storage.</li>
<li>After the servers, the database is the bottleneck: cache, then replicas, then shards.</li>
</ol>
`,headings:[{id:`vertical-scaling-a-bigger-machine`,text:`Vertical Scaling: A Bigger Machine`},{id:`horizontal-scaling-more-machines`,text:`Horizontal Scaling: More Machines`},{id:`stateless-servers`,text:`Stateless Servers`},{id:`where-scaling-gets-hard-the-data`,text:`Where Scaling Gets Hard: The Data`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/architecture/vertical-vs-horizontal-scaling/`,date:`2026-11-24`}})})}));