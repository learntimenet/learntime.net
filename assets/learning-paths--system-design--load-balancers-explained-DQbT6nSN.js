import{j as e,t}from"./LoaderHider-DuYbBkNc.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-tkthJVNC.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`system-design`,name:`System Design`,description:`A step-by-step path to learn system design: how requests travel, scaling, databases, caching and queues, consistency, then classic design problems and interview practice.`,keywords:`learn system design, system design roadmap, system design learning path, system design interview preparation, how to learn system design, distributed systems for beginners, backend architecture`,level:`Intermediate`,prerequisites:`You can build a small web app with a database.`,accentClassName:`bg-emerald-500`,stages:[{title:`Foundations`,description:`Every design starts with a request from a user and a few numbers. Know each step, and what's fast or slow.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/system-design/what-happens-when-you-type-a-url/`,note:`DNS, TCP, TLS and HTTP: the whole trip of a request, the base of every design.`,minutes:20,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`latency-numbers-every-engineer-should-know`,href:`/blog/architecture/latency-numbers-every-engineer-should-know/`,url:`/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,note:`Memory, disk and network speeds, and how to estimate load on the back of an envelope.`,minutes:30,title:`Latency, Throughput and the Numbers Every Engineer Should Know`,kind:`Article`},{id:`vertical-vs-horizontal-scaling`,href:`/blog/architecture/vertical-vs-horizontal-scaling/`,url:`/learning-paths/system-design/vertical-vs-horizontal-scaling/`,note:`Bigger machines or more machines, and why servers should keep no state.`,minutes:30,title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/system-design/rest-api-design-best-practices/`,note:`The API is the contract of your system: URLs, status codes, errors and pagination.`,minutes:20,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`}]},{title:`Data`,description:`Most systems are slow or wrong because of their data. Learn how to store it, find it fast and spread it over machines.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/learning-paths/system-design/sql-vs-nosql/`,note:`Relational, document, key-value and wide-column stores, and what each is good at.`,minutes:30,title:`SQL vs NoSQL: How to Choose a Database`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/system-design/database-indexes-explained/`,note:`How an index turns a full scan into a lookup, and what it costs on writes.`,minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`replication-and-sharding-explained`,href:`/blog/databases/replication-and-sharding-explained/`,url:`/learning-paths/system-design/replication-and-sharding-explained/`,note:`Copies for reading and safety, partitions for size, and the problems both bring.`,minutes:45,title:`Replication and Sharding Explained`,kind:`Article`},{id:`scale-database-vertically-or-horizontally`,href:`/blog/databases/scale-database-vertically-or-horizontally/`,url:`/learning-paths/system-design/scale-database-vertically-or-horizontally/`,note:`Put it together: when a bigger machine is enough, and when to scale out.`,minutes:20,title:`Should You Scale Your Database Vertically or Horizontally?`,kind:`Article`},{id:`databases-jpa-interview-questions`,href:`/interview/databases-jpa/`,url:`/learning-paths/system-design/databases-jpa-interview-questions/`,note:`Transactions, isolation levels and indexes, with clear answers.`,minutes:45,title:`Databases and JPA interview questions`,kind:`Interview questions`}]},{title:`Building blocks`,description:`Load balancers, caches, queues and rate limits show up in almost every design. Learn what each solves and what it costs.`,steps:[{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/learning-paths/system-design/load-balancers-explained/`,note:`Spread traffic over servers: algorithms, health checks and layer 4 vs layer 7.`,minutes:30,title:`Load Balancers Explained`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/learning-paths/system-design/http-caching-explained/`,note:`Browser and CDN caching: the cheapest request never reaches your server.`,minutes:20,title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/system-design/caching-without-stale-data/`,note:`Cache-aside, invalidation, and how to stop a cache stampede from melting the database.`,minutes:30,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/system-design/message-queues-explained/`,note:`Decouple services and absorb bursts: queues, topics, consumer groups and delivery guarantees.`,minutes:45,title:`Message Queues and Event Streaming Explained`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/system-design/rate-limiter/`,note:`Fixed windows, sliding windows and token buckets, built on Redis.`,minutes:30,title:`Design a Rate Limiter for an API`,kind:`Article`}]},{title:`Consistency and reliability`,description:`With many machines, users and retries, the hard part is staying correct when things fail.`,steps:[{id:`cap-theorem-and-consistency-models`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,url:`/learning-paths/system-design/cap-theorem-and-consistency-models/`,note:`Strong vs eventual consistency, and the trade-off every distributed system makes.`,minutes:30,title:`The CAP Theorem and Consistency Models, Explained`,kind:`Article`},{id:`prevent-overselling`,href:`/blog/system-design/prevent-overselling/`,url:`/learning-paths/system-design/prevent-overselling/`,note:`Thousands of buyers, one last seat: atomic updates, locks and versions.`,minutes:30,title:`Sell the Last Ticket Only Once`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/system-design/idempotent-order-api/`,note:`Retries and double clicks: idempotency keys and the transactional outbox.`,minutes:30,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`}]},{title:`Classic design problems`,description:`Put it together on the problems interviewers ask most. Try each one on paper first, then read the design.`,steps:[{id:`url-shortener`,href:`/blog/system-design/url-shortener/`,url:`/learning-paths/system-design/url-shortener/`,note:`The classic first problem: unique codes, a hot cache and fast redirects.`,minutes:40,title:`Design a URL Shortener`,kind:`Article`},{id:`notification-system`,href:`/blog/system-design/notification-system/`,url:`/learning-paths/system-design/notification-system/`,note:`Queues per channel, retries without duplicates, and bursts of millions.`,minutes:40,title:`Design a Notification System`,kind:`Article`},{id:`news-feed`,href:`/blog/system-design/news-feed/`,url:`/learning-paths/system-design/news-feed/`,note:`Fan-out on write or on read, and the celebrity problem.`,minutes:40,title:`Design a News Feed`,kind:`Article`}]},{title:`Interview practice`,description:`In a system design interview, the reasoning matters more than the boxes. Practice explaining your choices out loud.`,steps:[{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/system-design/how-to-approach-a-system-design-interview/`,note:`A repeatable plan for 45 minutes: requirements, estimates, design, deep dives and trade-offs.`,minutes:30,title:`How to Approach a System Design Interview`,kind:`Article`},{id:`system-design-interview-questions`,href:`/interview/system-design/`,url:`/learning-paths/system-design/system-design-interview-questions/`,note:`The questions asked most, with short and long answers. Answer each out loud before reading.`,minutes:120,title:`System design interview questions`,kind:`Interview questions`}]}]},stepId:`load-balancers-explained`,html:`<p>Once you run more than one server, something has to decide which server answers each request. That&#39;s the load balancer. It looks like a simple box in diagrams, but its choices affect speed, reliability and even security.</p>
<h2 id="what-it-does">What It Does</h2>
<p>A load balancer sits between users and your servers. Users connect to one address, and the load balancer forwards each request to one of the healthy servers behind it.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>                    ┌──► server 1</span></span>
<span class="line"><span>users ──► load ─────┼──► server 2</span></span>
<span class="line"><span>          balancer  └──► server 3 (down, skipped)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>It gives you three things:</p>
<ol>
<li><strong>Capacity:</strong> the load is spread, so you add servers to handle more traffic.</li>
<li><strong>Availability:</strong> a dead server is taken out of rotation automatically.</li>
<li><strong>Zero-downtime deploys:</strong> update servers one at a time while the others serve.</li>
</ol>
<h2 id="choosing-a-server-the-algorithms">Choosing a Server: The Algorithms</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Algorithm</th>
<th>How it picks</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td>Round robin</td>
<td>Each server in turn</td>
<td>Similar servers, similar requests</td>
</tr>
<tr>
<td>Weighted round robin</td>
<td>In turn, more often for bigger servers</td>
<td>Servers of different sizes</td>
</tr>
<tr>
<td>Least connections</td>
<td>The server with the fewest open connections</td>
<td>Requests of very different lengths</td>
</tr>
<tr>
<td>IP or key hash</td>
<td>Always the same server for the same client/key</td>
<td>Caches per server, sticky routing</td>
</tr>
<tr>
<td>Random of two</td>
<td>Pick two at random, use the less busy one</td>
<td>Large fleets; simple and effective</td>
</tr>
</tbody></table>
</div>
<p>Round robin is the usual default. If some requests take 10 ms and others 10 seconds, least connections keeps slow requests from piling up on one server.</p>
<h2 id="health-checks">Health Checks</h2>
<p>The load balancer regularly calls each server, for example <code>GET /health</code> every 5 seconds. A server that fails a few checks in a row is taken out; when it passes again, it comes back.</p>
<p>Make the health endpoint honest but cheap: check that the app runs and can reach what it can&#39;t work without. Don&#39;t fail it because an optional service is slow, or one slow dependency can take every server out at once.</p>
<h2 id="layer-4-vs-layer-7">Layer 4 vs Layer 7</h2>
<p>Load balancers work at one of two levels of the network:</p>
<ul>
<li><strong>Layer 4 (transport):</strong> sees only IP addresses and ports, and forwards TCP or UDP connections. Very fast, and it doesn&#39;t care what protocol runs inside.</li>
<li><strong>Layer 7 (application):</strong> understands HTTP. It can route by path or header (<code>/api/*</code> to the API servers, <code>/images/*</code> to the image servers), add headers, rewrite URLs, and retry a failed request on another server.</li>
</ul>
<p>Most web apps use a layer 7 load balancer, like Nginx, HAProxy, Envoy, or a cloud load balancer such as AWS ALB.</p>
<h2 id="tls-termination">TLS Termination</h2>
<p>HTTPS needs encryption and certificates. The load balancer usually <strong>terminates TLS</strong>: it decrypts the request, and forwards it to the servers inside the private network. That puts certificates in one place and saves the servers the work. When the internal network must also be encrypted, it can open a new TLS connection to each server.</p>
<h2 id="sessions-and-stickiness">Sessions and Stickiness</h2>
<p>If servers keep sessions in memory, a user must always reach the same server (&quot;sticky sessions&quot;), usually with a cookie. It works, but uneven load and lost sessions when a server dies follow. The better fix is stateless servers, with sessions in a shared store like Redis.</p>
<h2 id="the-load-balancer-must-not-fail">The Load Balancer Must Not Fail</h2>
<p>One load balancer in front of everything is a new single point of failure. Common answers:</p>
<ul>
<li><strong>A pair</strong> of load balancers, with a floating IP that moves to the standby if the active one dies.</li>
<li><strong>A managed cloud load balancer</strong>, which is redundant across zones by design.</li>
<li><strong>DNS</strong> that returns several load balancer addresses, often in several regions.</li>
</ul>
<h2 id="load-balancer-vs-reverse-proxy-vs-api-gateway">Load Balancer vs Reverse Proxy vs API Gateway</h2>
<ul>
<li>A <strong>reverse proxy</strong> forwards requests for servers, with caching, compression or TLS. A load balancer is a reverse proxy that also spreads load.</li>
<li>An <strong>API gateway</strong> is a layer 7 proxy with API concerns on top: authentication, rate limiting, request validation and routing to many services.</li>
</ul>
<p>In practice the same tool, like Nginx or Envoy, often plays all three roles.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A load balancer spreads requests over servers and skips the unhealthy ones.</li>
<li>Round robin is the default; least connections helps when request times vary a lot.</li>
<li>Health checks take failing servers out and bring them back.</li>
<li>Layer 4 forwards connections; layer 7 understands HTTP and can route by path.</li>
<li>Terminate TLS at the load balancer, keep servers stateless, and make the load balancer itself redundant.</li>
</ol>
`,headings:[{id:`what-it-does`,text:`What It Does`},{id:`choosing-a-server-the-algorithms`,text:`Choosing a Server: The Algorithms`},{id:`health-checks`,text:`Health Checks`},{id:`layer-4-vs-layer-7`,text:`Layer 4 vs Layer 7`},{id:`tls-termination`,text:`TLS Termination`},{id:`sessions-and-stickiness`,text:`Sessions and Stickiness`},{id:`the-load-balancer-must-not-fail`,text:`The Load Balancer Must Not Fail`},{id:`load-balancer-vs-reverse-proxy-vs-api-gateway`,text:`Load Balancer vs Reverse Proxy vs API Gateway`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/architecture/load-balancers-explained/`,date:`2026-11-24`}})})}));