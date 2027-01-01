import{j as e,t}from"./LoaderHider-Dzvs5Ya-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-DCFLYLGa.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`system-design`,name:`System Design`,description:`A step-by-step path to learn system design: how requests travel, scaling, databases, caching and queues, consistency, then classic design problems and interview practice.`,keywords:`learn system design, system design roadmap, system design learning path, system design interview preparation, how to learn system design, distributed systems for beginners, backend architecture`,level:`Intermediate`,prerequisites:`You can build a small web app with a database.`,accentClassName:`bg-emerald-500`,stages:[{title:`Foundations`,description:`Every design starts with a request from a user and a few numbers. Know each step, and what's fast or slow.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/system-design/what-happens-when-you-type-a-url/`,note:`DNS, TCP, TLS and HTTP: the whole trip of a request, the base of every design.`,minutes:20,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`latency-numbers-every-engineer-should-know`,href:`/blog/architecture/latency-numbers-every-engineer-should-know/`,url:`/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,note:`Memory, disk and network speeds, and how to estimate load on the back of an envelope.`,minutes:30,title:`Latency, Throughput and the Numbers Every Engineer Should Know`,kind:`Article`},{id:`vertical-vs-horizontal-scaling`,href:`/blog/architecture/vertical-vs-horizontal-scaling/`,url:`/learning-paths/system-design/vertical-vs-horizontal-scaling/`,note:`Bigger machines or more machines, and why servers should keep no state.`,minutes:30,title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/system-design/rest-api-design-best-practices/`,note:`The API is the contract of your system: URLs, status codes, errors and pagination.`,minutes:20,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`}]},{title:`Data`,description:`Most systems are slow or wrong because of their data. Learn how to store it, find it fast and spread it over machines.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/learning-paths/system-design/sql-vs-nosql/`,note:`Relational, document, key-value and wide-column stores, and what each is good at.`,minutes:30,title:`SQL vs NoSQL: How to Choose a Database`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/system-design/database-indexes-explained/`,note:`How an index turns a full scan into a lookup, and what it costs on writes.`,minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`replication-and-sharding-explained`,href:`/blog/databases/replication-and-sharding-explained/`,url:`/learning-paths/system-design/replication-and-sharding-explained/`,note:`Copies for reading and safety, partitions for size, and the problems both bring.`,minutes:45,title:`Replication and Sharding Explained`,kind:`Article`},{id:`scale-database-vertically-or-horizontally`,href:`/blog/databases/scale-database-vertically-or-horizontally/`,url:`/learning-paths/system-design/scale-database-vertically-or-horizontally/`,note:`Put it together: when a bigger machine is enough, and when to scale out.`,minutes:20,title:`Should You Scale Your Database Vertically or Horizontally?`,kind:`Article`},{id:`databases-jpa-interview-questions`,href:`/interview/databases-jpa/`,url:`/learning-paths/system-design/databases-jpa-interview-questions/`,note:`Transactions, isolation levels and indexes, with clear answers.`,minutes:45,title:`Databases and JPA interview questions`,kind:`Interview questions`}]},{title:`Building blocks`,description:`Load balancers, caches, queues and rate limits show up in almost every design. Learn what each solves and what it costs.`,steps:[{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/learning-paths/system-design/load-balancers-explained/`,note:`Spread traffic over servers: algorithms, health checks and layer 4 vs layer 7.`,minutes:30,title:`Load Balancers Explained`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/learning-paths/system-design/http-caching-explained/`,note:`Browser and CDN caching: the cheapest request never reaches your server.`,minutes:20,title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/system-design/caching-without-stale-data/`,note:`Cache-aside, invalidation, and how to stop a cache stampede from melting the database.`,minutes:30,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/system-design/message-queues-explained/`,note:`Decouple services and absorb bursts: queues, topics, consumer groups and delivery guarantees.`,minutes:45,title:`Message Queues and Event Streaming Explained`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/system-design/rate-limiter/`,note:`Fixed windows, sliding windows and token buckets, built on Redis.`,minutes:30,title:`Design a Rate Limiter for an API`,kind:`Article`}]},{title:`Consistency and reliability`,description:`With many machines, users and retries, the hard part is staying correct when things fail.`,steps:[{id:`cap-theorem-and-consistency-models`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,url:`/learning-paths/system-design/cap-theorem-and-consistency-models/`,note:`Strong vs eventual consistency, and the trade-off every distributed system makes.`,minutes:30,title:`The CAP Theorem and Consistency Models, Explained`,kind:`Article`},{id:`prevent-overselling`,href:`/blog/system-design/prevent-overselling/`,url:`/learning-paths/system-design/prevent-overselling/`,note:`Thousands of buyers, one last seat: atomic updates, locks and versions.`,minutes:30,title:`Sell the Last Ticket Only Once`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/system-design/idempotent-order-api/`,note:`Retries and double clicks: idempotency keys and the transactional outbox.`,minutes:30,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`}]},{title:`Classic design problems`,description:`Put it together on the problems interviewers ask most. Try each one on paper first, then read the design.`,steps:[{id:`url-shortener`,href:`/blog/system-design/url-shortener/`,url:`/learning-paths/system-design/url-shortener/`,note:`The classic first problem: unique codes, a hot cache and fast redirects.`,minutes:40,title:`Design a URL Shortener`,kind:`Article`},{id:`notification-system`,href:`/blog/system-design/notification-system/`,url:`/learning-paths/system-design/notification-system/`,note:`Queues per channel, retries without duplicates, and bursts of millions.`,minutes:40,title:`Design a Notification System`,kind:`Article`},{id:`news-feed`,href:`/blog/system-design/news-feed/`,url:`/learning-paths/system-design/news-feed/`,note:`Fan-out on write or on read, and the celebrity problem.`,minutes:40,title:`Design a News Feed`,kind:`Article`}]},{title:`Interview practice`,description:`In a system design interview, the reasoning matters more than the boxes. Practice explaining your choices out loud.`,steps:[{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/system-design/how-to-approach-a-system-design-interview/`,note:`A repeatable plan for 45 minutes: requirements, estimates, design, deep dives and trade-offs.`,minutes:30,title:`How to Approach a System Design Interview`,kind:`Article`},{id:`system-design-interview-questions`,href:`/interview/system-design/`,url:`/learning-paths/system-design/system-design-interview-questions/`,note:`The questions asked most, with short and long answers. Answer each out loud before reading.`,minutes:120,title:`System design interview questions`,kind:`Interview questions`}]}]},stepId:`url-shortener`,html:`<p>One of the most common warm-up questions in system design interviews:</p>
<blockquote>
<p>Design a service like bit.ly. Users submit a long URL and get a short one, like <code>lt.io/aZ3k9Q</code>. Anyone opening the short link is redirected to the original. Expect <strong>100 million new links a month</strong> and <strong>100 times more clicks than new links</strong>.</p>
</blockquote>
<h2 id="the-numbers-first">The Numbers First</h2>
<ul>
<li>100 million links a month is about <strong>40 writes per second</strong>.</li>
<li>100 times more reads: about <strong>4,000 redirects per second</strong>, more at peak.</li>
<li>At 500 bytes per link, a year of links is 100 M × 12 × 500 B = <strong>600 GB</strong>: one database can hold that.</li>
<li>Base62 codes (<code>a-z</code>, <code>A-Z</code>, <code>0-9</code>) of 7 characters give 62⁷ ≈ <strong>3.5 trillion</strong> possible codes.</li>
</ul>
<p>So this is a read-heavy system with modest storage. The hard parts are generating unique codes and serving redirects fast.</p>
<h2 id="the-naive-version">The Naive Version</h2>
<p>Hash the long URL and keep the first 7 characters:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> hashlib</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> short_code</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(long_url):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    digest </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> hashlib.md5(long_url.encode()).hexdigest()</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> digest[:</span><span style="color:#0550AE;--shiki-dark:#79C0FF">7</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>It breaks in two ways:</p>
<ul>
<li><strong>Collisions.</strong> Two different URLs can share the first 7 characters. You must check the database on every create, and pick another code when it&#39;s taken.</li>
<li><strong>Same URL, same code.</strong> Two users shortening the same link get the same code, so one user&#39;s expiry date or statistics affect the other.</li>
</ul>
<h2 id="generating-unique-codes">Generating Unique Codes</h2>
<p>Give each link a unique number, then encode the number in base62:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">ALPHABET</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> base62</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(number):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    code </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> ""</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    while</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> number </span><span style="color:#CF222E;--shiki-dark:#FF7B72">></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        number, rest </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> divmod</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(number, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">62</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        code </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> ALPHABET</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">[rest] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> code</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> code </span><span style="color:#CF222E;--shiki-dark:#FF7B72">or</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "0"</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>A unique number can&#39;t collide, so no check is needed. Where do the numbers come from?</p>
<ul>
<li><strong>A database sequence.</strong> Simple, but a single counter is a bottleneck and a single point of failure.</li>
<li><strong>Ranges.</strong> A small coordination service hands each app server a block, like 1 to 1,000,000. The server uses its block from memory, then asks for the next one. Losing a server only wastes the rest of its block.</li>
<li><strong>Snowflake-style IDs.</strong> Each server builds 64-bit IDs from a timestamp, its worker number and a counter, with no coordination at all.</li>
</ul>
<p>Sequential codes are easy to guess: someone can walk through <code>aZ3k9Q</code>, <code>aZ3k9R</code>… and find private links. If that matters, shuffle the bits of the number with a reversible function before encoding, or add a few random characters.</p>
<h2 id="the-design">The Design</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Client → Load balancer → Link service → Cache (Redis) → Database</span></span>
<span class="line"><span>                              ↓</span></span>
<span class="line"><span>                       ID ranges service</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Creating a link:</strong> the link service takes the next number from its range, encodes it, stores <code>code → long_url</code> in the database and returns the short URL.</p>
<p><strong>Following a link:</strong> the service looks the code up in the cache, then in the database on a miss, and answers with a redirect. A few popular links get most of the clicks, so a cache of the hottest links absorbs most of the reads.</p>
<p>The servers keep no state, so you add servers behind the load balancer as traffic grows.</p>
<h2 id="301-or-302">301 or 302?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Redirect</th>
<th>Browser behavior</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td><code>301</code></td>
<td>Cached: later clicks may skip your server</td>
<td>Less load, permanent links</td>
</tr>
<tr>
<td><code>302</code></td>
<td>Every click comes back to your server</td>
<td>Click counts, editable links</td>
</tr>
</tbody></table>
</div>
<p>Most shorteners use <code>302</code> (or <code>307</code>), because statistics and the ability to change or disable a link matter more than the saved requests.</p>
<h2 id="counting-clicks-without-slowing-redirects">Counting Clicks Without Slowing Redirects</h2>
<p>Updating a counter row on every click puts a write in the hot path, and popular links turn one row into a bottleneck. Instead, the redirect sends a small click event to a queue and returns immediately. Workers read the queue and update counts in batches, every few seconds.</p>
<h2 id="every-failure-and-what-happens">Every Failure, and What Happens</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>What goes wrong</th>
<th>What happens</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td>Cache is down</td>
<td>Every redirect reads the database</td>
<td>Slower, but works if the database can take the load</td>
</tr>
<tr>
<td>A link server crashes</td>
<td>The load balancer stops sending it traffic</td>
<td>Its unused ID range is skipped; no duplicates</td>
</tr>
<tr>
<td>ID ranges service is down</td>
<td>Servers keep using the ranges they hold</td>
<td>New ranges wait; existing ones last a while</td>
</tr>
<tr>
<td>Click queue is slow</td>
<td>Events wait in the queue</td>
<td>Counts lag; redirects stay fast</td>
</tr>
<tr>
<td>A link is deleted</td>
<td>The cache may still hold it</td>
<td>Delete the cache key too, or wait for its TTL</td>
</tr>
</tbody></table>
</div>
<h2 id="details-interviewers-ask-about">Details Interviewers Ask About</h2>
<ul>
<li><strong>Custom aliases.</strong> <code>lt.io/summer-sale</code> must be checked for uniqueness on create, and kept apart from generated codes, for example with a reserved prefix or a minimum length.</li>
<li><strong>Expiry.</strong> Store <code>expires_at</code>, check it on every redirect, and delete expired links in the background.</li>
<li><strong>Abuse.</strong> Check new URLs against lists of malware and phishing sites, and rate limit creation per user or IP.</li>
<li><strong>Several regions.</strong> Replicate links to read replicas near users; writes can go to one primary, since they&#39;re rare.</li>
<li><strong>Sharding.</strong> Not needed at 600 GB a year. If it grows, shard by code: every redirect knows its code, so it knows its shard.</li>
</ul>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Estimate first: about 40 writes and 4,000 reads per second, 600 GB a year.</li>
<li>Give each link a unique number from pre-allocated ranges, and encode it in base62.</li>
<li>Store <code>code → long_url</code> in a database, with the code as the key.</li>
<li>Serve redirects through a cache, from stateless servers behind a load balancer.</li>
<li>Use <code>302</code> to keep click statistics, and count clicks through a queue, in batches.</li>
<li>Add custom aliases, expiry and abuse checks as extras.</li>
</ol>
`,headings:[{id:`the-numbers-first`,text:`The Numbers First`},{id:`the-naive-version`,text:`The Naive Version`},{id:`generating-unique-codes`,text:`Generating Unique Codes`},{id:`the-design`,text:`The Design`},{id:`301-or-302`,text:`301 or 302?`},{id:`counting-clicks-without-slowing-redirects`,text:`Counting Clicks Without Slowing Redirects`},{id:`every-failure-and-what-happens`,text:`Every Failure, and What Happens`},{id:`details-interviewers-ask-about`,text:`Details Interviewers Ask About`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/system-design/url-shortener/`,date:`2026-11-21`}})})}));