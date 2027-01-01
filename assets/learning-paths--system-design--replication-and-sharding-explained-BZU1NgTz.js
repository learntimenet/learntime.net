import{j as e,t}from"./LoaderHider-BvKMzJAP.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-CBmALJ5K.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`system-design`,name:`System Design`,description:`A step-by-step path to learn system design: how requests travel, scaling, databases, caching and queues, consistency, then classic design problems and interview practice.`,keywords:`learn system design, system design roadmap, system design learning path, system design interview preparation, how to learn system design, distributed systems for beginners, backend architecture`,level:`Intermediate`,prerequisites:`You can build a small web app with a database.`,accentClassName:`bg-emerald-500`,stages:[{title:`Foundations`,description:`Every design starts with a request from a user and a few numbers. Know each step, and what's fast or slow.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/system-design/what-happens-when-you-type-a-url/`,note:`DNS, TCP, TLS and HTTP: the whole trip of a request, the base of every design.`,minutes:20,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`latency-numbers-every-engineer-should-know`,href:`/blog/architecture/latency-numbers-every-engineer-should-know/`,url:`/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,note:`Memory, disk and network speeds, and how to estimate load on the back of an envelope.`,minutes:30,title:`Latency, Throughput and the Numbers Every Engineer Should Know`,kind:`Article`},{id:`vertical-vs-horizontal-scaling`,href:`/blog/architecture/vertical-vs-horizontal-scaling/`,url:`/learning-paths/system-design/vertical-vs-horizontal-scaling/`,note:`Bigger machines or more machines, and why servers should keep no state.`,minutes:30,title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/system-design/rest-api-design-best-practices/`,note:`The API is the contract of your system: URLs, status codes, errors and pagination.`,minutes:20,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`}]},{title:`Data`,description:`Most systems are slow or wrong because of their data. Learn how to store it, find it fast and spread it over machines.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/learning-paths/system-design/sql-vs-nosql/`,note:`Relational, document, key-value and wide-column stores, and what each is good at.`,minutes:30,title:`SQL vs NoSQL: How to Choose a Database`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/system-design/database-indexes-explained/`,note:`How an index turns a full scan into a lookup, and what it costs on writes.`,minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`replication-and-sharding-explained`,href:`/blog/databases/replication-and-sharding-explained/`,url:`/learning-paths/system-design/replication-and-sharding-explained/`,note:`Copies for reading and safety, partitions for size, and the problems both bring.`,minutes:45,title:`Replication and Sharding Explained`,kind:`Article`},{id:`scale-database-vertically-or-horizontally`,href:`/blog/databases/scale-database-vertically-or-horizontally/`,url:`/learning-paths/system-design/scale-database-vertically-or-horizontally/`,note:`Put it together: when a bigger machine is enough, and when to scale out.`,minutes:20,title:`Should You Scale Your Database Vertically or Horizontally?`,kind:`Article`},{id:`databases-jpa-interview-questions`,href:`/interview/databases-jpa/`,url:`/learning-paths/system-design/databases-jpa-interview-questions/`,note:`Transactions, isolation levels and indexes, with clear answers.`,minutes:45,title:`Databases and JPA interview questions`,kind:`Interview questions`}]},{title:`Building blocks`,description:`Load balancers, caches, queues and rate limits show up in almost every design. Learn what each solves and what it costs.`,steps:[{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/learning-paths/system-design/load-balancers-explained/`,note:`Spread traffic over servers: algorithms, health checks and layer 4 vs layer 7.`,minutes:30,title:`Load Balancers Explained`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/learning-paths/system-design/http-caching-explained/`,note:`Browser and CDN caching: the cheapest request never reaches your server.`,minutes:20,title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/system-design/caching-without-stale-data/`,note:`Cache-aside, invalidation, and how to stop a cache stampede from melting the database.`,minutes:30,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/system-design/message-queues-explained/`,note:`Decouple services and absorb bursts: queues, topics, consumer groups and delivery guarantees.`,minutes:45,title:`Message Queues and Event Streaming Explained`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/system-design/rate-limiter/`,note:`Fixed windows, sliding windows and token buckets, built on Redis.`,minutes:30,title:`Design a Rate Limiter for an API`,kind:`Article`}]},{title:`Consistency and reliability`,description:`With many machines, users and retries, the hard part is staying correct when things fail.`,steps:[{id:`cap-theorem-and-consistency-models`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,url:`/learning-paths/system-design/cap-theorem-and-consistency-models/`,note:`Strong vs eventual consistency, and the trade-off every distributed system makes.`,minutes:30,title:`The CAP Theorem and Consistency Models, Explained`,kind:`Article`},{id:`prevent-overselling`,href:`/blog/system-design/prevent-overselling/`,url:`/learning-paths/system-design/prevent-overselling/`,note:`Thousands of buyers, one last seat: atomic updates, locks and versions.`,minutes:30,title:`Sell the Last Ticket Only Once`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/system-design/idempotent-order-api/`,note:`Retries and double clicks: idempotency keys and the transactional outbox.`,minutes:30,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`}]},{title:`Classic design problems`,description:`Put it together on the problems interviewers ask most. Try each one on paper first, then read the design.`,steps:[{id:`url-shortener`,href:`/blog/system-design/url-shortener/`,url:`/learning-paths/system-design/url-shortener/`,note:`The classic first problem: unique codes, a hot cache and fast redirects.`,minutes:40,title:`Design a URL Shortener`,kind:`Article`},{id:`notification-system`,href:`/blog/system-design/notification-system/`,url:`/learning-paths/system-design/notification-system/`,note:`Queues per channel, retries without duplicates, and bursts of millions.`,minutes:40,title:`Design a Notification System`,kind:`Article`},{id:`news-feed`,href:`/blog/system-design/news-feed/`,url:`/learning-paths/system-design/news-feed/`,note:`Fan-out on write or on read, and the celebrity problem.`,minutes:40,title:`Design a News Feed`,kind:`Article`}]},{title:`Interview practice`,description:`In a system design interview, the reasoning matters more than the boxes. Practice explaining your choices out loud.`,steps:[{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/system-design/how-to-approach-a-system-design-interview/`,note:`A repeatable plan for 45 minutes: requirements, estimates, design, deep dives and trade-offs.`,minutes:30,title:`How to Approach a System Design Interview`,kind:`Article`},{id:`system-design-interview-questions`,href:`/interview/system-design/`,url:`/learning-paths/system-design/system-design-interview-questions/`,note:`The questions asked most, with short and long answers. Answer each out loud before reading.`,minutes:120,title:`System design interview questions`,kind:`Interview questions`}]}]},stepId:`replication-and-sharding-explained`,html:`<p>One database server eventually isn&#39;t enough: too many reads, too much data, or too much risk if it dies. There are two answers, and they solve different problems. <strong>Replication</strong> copies the same data to several machines. <strong>Sharding</strong> splits the data so each machine holds a part.</p>
<h2 id="replication-the-same-data-several-times">Replication: The Same Data, Several Times</h2>
<p>The most common setup has one <strong>primary</strong> (also called leader) that takes all writes, and several <strong>replicas</strong> (followers) that receive a copy of every change.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>          writes</span></span>
<span class="line"><span>app ───────────────► primary</span></span>
<span class="line"><span>  │                   │  │</span></span>
<span class="line"><span>  │ reads             ▼  ▼</span></span>
<span class="line"><span>  └──────────► replica  replica</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>What it gives you:</p>
<ul>
<li><strong>More read capacity:</strong> spread reads over the replicas.</li>
<li><strong>Safety:</strong> if the primary dies, a replica is promoted and takes over.</li>
<li><strong>Closer data:</strong> a replica in another region serves local users faster.</li>
</ul>
<p>What it doesn&#39;t give you: more <strong>write</strong> capacity. Every write still goes through one primary.</p>
<h3 id="synchronous-or-asynchronous">Synchronous or Asynchronous</h3>
<ul>
<li><strong>Synchronous:</strong> the primary waits until a replica confirms before answering &quot;saved&quot;. No data is lost if the primary dies, but every write is slower, and a stuck replica blocks writes.</li>
<li><strong>Asynchronous:</strong> the primary answers at once and sends the change afterward. Fast, but the last changes can be lost in a crash, and replicas are slightly behind.</li>
</ul>
<p>Most setups are asynchronous, sometimes with one synchronous replica as a safe backup.</p>
<h3 id="replication-lag">Replication Lag</h3>
<p>With asynchronous replicas, a replica can be a few milliseconds, or in bad moments seconds, behind. That causes classic bugs:</p>
<ul>
<li>A user edits their profile, the page reloads from a replica, and the old name shows. Fix: <strong>read your own writes</strong> from the primary for a short time after a change.</li>
<li>Two reads hit two replicas at different points, and data seems to go back in time. Fix: send a user&#39;s reads to the same replica.</li>
</ul>
<h2 id="sharding-splitting-the-data">Sharding: Splitting the Data</h2>
<p>When the data or the writes don&#39;t fit on one primary, you <strong>shard</strong> (or partition): each shard is a separate database holding some of the rows.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>user_id 1–1M   ─► shard A</span></span>
<span class="line"><span>user_id 1M–2M  ─► shard B</span></span>
<span class="line"><span>user_id 2M–3M  ─► shard C</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Each shard takes only its part of the writes and storage, so capacity grows with the number of shards. Each shard is usually replicated too.</p>
<h3 id="choosing-the-shard-key">Choosing the Shard Key</h3>
<p>The <strong>shard key</strong> decides where each row goes. It&#39;s the most important decision, and hard to change later.</p>
<ul>
<li><strong>Range-based</strong> (user IDs 1–1M on shard A…): easy range queries, but new users all land on the last shard, a <strong>hot shard</strong>.</li>
<li><strong>Hash-based</strong> (hash of the user ID, modulo the number of shards): spreads load evenly, but range queries must ask every shard.</li>
<li><strong>Consistent hashing</strong> places shards on a ring, so adding a shard moves only a small part of the data instead of almost all of it.</li>
</ul>
<p>A good shard key:</p>
<ul>
<li>spreads writes evenly, with no single huge customer or celebrity on one shard,</li>
<li>keeps data read together on the same shard, like all of a user&#39;s orders under the user ID.</li>
</ul>
<h3 id="what-sharding-makes-hard">What Sharding Makes Hard</h3>
<ul>
<li><strong>Queries across shards:</strong> &quot;top 10 products of all users&quot; must ask every shard and merge the results.</li>
<li><strong>Joins across shards:</strong> usually done in the application, or avoided by keeping related data together.</li>
<li><strong>Transactions across shards:</strong> need distributed transactions, or a design that avoids them, like the outbox pattern.</li>
<li><strong>Rebalancing:</strong> moving data when adding shards, without downtime.</li>
<li><strong>Unique IDs:</strong> auto-increment per shard collides, so use UUIDs or an ID generator.</li>
</ul>
<p>That&#39;s why sharding is the last step, after caching, query tuning, a bigger machine and read replicas.</p>
<h2 id="replication-vs-sharding">Replication vs Sharding</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Replication</th>
<th>Sharding</th>
</tr>
</thead>
<tbody><tr>
<td>Each machine holds</td>
<td>All the data</td>
<td>Part of the data</td>
</tr>
<tr>
<td>More read capacity</td>
<td>Yes</td>
<td>Yes</td>
</tr>
<tr>
<td>More write capacity</td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td>Survives a machine failure</td>
<td>Yes</td>
<td>Only with replication</td>
</tr>
<tr>
<td>Complexity</td>
<td>Moderate</td>
<td>High</td>
</tr>
</tbody></table>
</div>
<p>Large systems use both: each shard is a small primary with its replicas.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Replication copies all data to replicas: more reads, safety, and nearby copies, but not more writes.</li>
<li>Asynchronous replicas lag; read your own writes from the primary after a change.</li>
<li>Sharding splits data across databases: more writes and storage, but harder queries, joins and transactions.</li>
<li>Choose a shard key that spreads load evenly and keeps data read together on one shard.</li>
<li>Shard last, after caching, tuning, scaling up and replicas.</li>
</ol>
`,headings:[{id:`replication-the-same-data-several-times`,text:`Replication: The Same Data, Several Times`},{id:`sharding-splitting-the-data`,text:`Sharding: Splitting the Data`},{id:`replication-vs-sharding`,text:`Replication vs Sharding`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/databases/replication-and-sharding-explained/`,date:`2026-11-24`}})})}));