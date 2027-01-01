import{j as e,t}from"./LoaderHider-BvKMzJAP.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-mVvdQvEF.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`system-design`,name:`System Design`,description:`A step-by-step path to learn system design: how requests travel, scaling, databases, caching and queues, consistency, then classic design problems and interview practice.`,keywords:`learn system design, system design roadmap, system design learning path, system design interview preparation, how to learn system design, distributed systems for beginners, backend architecture`,level:`Intermediate`,prerequisites:`You can build a small web app with a database.`,accentClassName:`bg-emerald-500`,stages:[{title:`Foundations`,description:`Every design starts with a request from a user and a few numbers. Know each step, and what's fast or slow.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/system-design/what-happens-when-you-type-a-url/`,note:`DNS, TCP, TLS and HTTP: the whole trip of a request, the base of every design.`,minutes:20,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`latency-numbers-every-engineer-should-know`,href:`/blog/architecture/latency-numbers-every-engineer-should-know/`,url:`/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,note:`Memory, disk and network speeds, and how to estimate load on the back of an envelope.`,minutes:30,title:`Latency, Throughput and the Numbers Every Engineer Should Know`,kind:`Article`},{id:`vertical-vs-horizontal-scaling`,href:`/blog/architecture/vertical-vs-horizontal-scaling/`,url:`/learning-paths/system-design/vertical-vs-horizontal-scaling/`,note:`Bigger machines or more machines, and why servers should keep no state.`,minutes:30,title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/system-design/rest-api-design-best-practices/`,note:`The API is the contract of your system: URLs, status codes, errors and pagination.`,minutes:20,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`}]},{title:`Data`,description:`Most systems are slow or wrong because of their data. Learn how to store it, find it fast and spread it over machines.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/learning-paths/system-design/sql-vs-nosql/`,note:`Relational, document, key-value and wide-column stores, and what each is good at.`,minutes:30,title:`SQL vs NoSQL: How to Choose a Database`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/system-design/database-indexes-explained/`,note:`How an index turns a full scan into a lookup, and what it costs on writes.`,minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`replication-and-sharding-explained`,href:`/blog/databases/replication-and-sharding-explained/`,url:`/learning-paths/system-design/replication-and-sharding-explained/`,note:`Copies for reading and safety, partitions for size, and the problems both bring.`,minutes:45,title:`Replication and Sharding Explained`,kind:`Article`},{id:`scale-database-vertically-or-horizontally`,href:`/blog/databases/scale-database-vertically-or-horizontally/`,url:`/learning-paths/system-design/scale-database-vertically-or-horizontally/`,note:`Put it together: when a bigger machine is enough, and when to scale out.`,minutes:20,title:`Should You Scale Your Database Vertically or Horizontally?`,kind:`Article`},{id:`databases-jpa-interview-questions`,href:`/interview/databases-jpa/`,url:`/learning-paths/system-design/databases-jpa-interview-questions/`,note:`Transactions, isolation levels and indexes, with clear answers.`,minutes:45,title:`Databases and JPA interview questions`,kind:`Interview questions`}]},{title:`Building blocks`,description:`Load balancers, caches, queues and rate limits show up in almost every design. Learn what each solves and what it costs.`,steps:[{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/learning-paths/system-design/load-balancers-explained/`,note:`Spread traffic over servers: algorithms, health checks and layer 4 vs layer 7.`,minutes:30,title:`Load Balancers Explained`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/learning-paths/system-design/http-caching-explained/`,note:`Browser and CDN caching: the cheapest request never reaches your server.`,minutes:20,title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/system-design/caching-without-stale-data/`,note:`Cache-aside, invalidation, and how to stop a cache stampede from melting the database.`,minutes:30,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/system-design/message-queues-explained/`,note:`Decouple services and absorb bursts: queues, topics, consumer groups and delivery guarantees.`,minutes:45,title:`Message Queues and Event Streaming Explained`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/system-design/rate-limiter/`,note:`Fixed windows, sliding windows and token buckets, built on Redis.`,minutes:30,title:`Design a Rate Limiter for an API`,kind:`Article`}]},{title:`Consistency and reliability`,description:`With many machines, users and retries, the hard part is staying correct when things fail.`,steps:[{id:`cap-theorem-and-consistency-models`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,url:`/learning-paths/system-design/cap-theorem-and-consistency-models/`,note:`Strong vs eventual consistency, and the trade-off every distributed system makes.`,minutes:30,title:`The CAP Theorem and Consistency Models, Explained`,kind:`Article`},{id:`prevent-overselling`,href:`/blog/system-design/prevent-overselling/`,url:`/learning-paths/system-design/prevent-overselling/`,note:`Thousands of buyers, one last seat: atomic updates, locks and versions.`,minutes:30,title:`Sell the Last Ticket Only Once`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/system-design/idempotent-order-api/`,note:`Retries and double clicks: idempotency keys and the transactional outbox.`,minutes:30,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`}]},{title:`Classic design problems`,description:`Put it together on the problems interviewers ask most. Try each one on paper first, then read the design.`,steps:[{id:`url-shortener`,href:`/blog/system-design/url-shortener/`,url:`/learning-paths/system-design/url-shortener/`,note:`The classic first problem: unique codes, a hot cache and fast redirects.`,minutes:40,title:`Design a URL Shortener`,kind:`Article`},{id:`notification-system`,href:`/blog/system-design/notification-system/`,url:`/learning-paths/system-design/notification-system/`,note:`Queues per channel, retries without duplicates, and bursts of millions.`,minutes:40,title:`Design a Notification System`,kind:`Article`},{id:`news-feed`,href:`/blog/system-design/news-feed/`,url:`/learning-paths/system-design/news-feed/`,note:`Fan-out on write or on read, and the celebrity problem.`,minutes:40,title:`Design a News Feed`,kind:`Article`}]},{title:`Interview practice`,description:`In a system design interview, the reasoning matters more than the boxes. Practice explaining your choices out loud.`,steps:[{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/system-design/how-to-approach-a-system-design-interview/`,note:`A repeatable plan for 45 minutes: requirements, estimates, design, deep dives and trade-offs.`,minutes:30,title:`How to Approach a System Design Interview`,kind:`Article`},{id:`system-design-interview-questions`,href:`/interview/system-design/`,url:`/learning-paths/system-design/system-design-interview-questions/`,note:`The questions asked most, with short and long answers. Answer each out loud before reading.`,minutes:120,title:`System design interview questions`,kind:`Interview questions`}]}]},stepId:`cap-theorem-and-consistency-models`,html:`<p>Store data on more than one machine and you face a question a single database never asks: when machines disagree, which answer is right? The CAP theorem names the trade-off, and consistency models describe the choices.</p>
<h2 id="the-cap-theorem">The CAP Theorem</h2>
<p>The three letters:</p>
<ul>
<li><strong>Consistency (C):</strong> every read sees the latest write, as if there were one copy of the data.</li>
<li><strong>Availability (A):</strong> every request to a working node gets an answer, not an error.</li>
<li><strong>Partition tolerance (P):</strong> the system keeps working when the network between nodes breaks.</li>
</ul>
<p>The theorem says: <strong>when the network is partitioned, you must choose between consistency and availability.</strong></p>
<h3 id="why-pick-two-is-misleading">Why &quot;Pick Two&quot; Is Misleading</h3>
<p>You can&#39;t choose to skip partitions: networks do fail, so every distributed system must tolerate them. The real choice is only about <strong>what happens during a partition</strong>:</p>
<ul>
<li><strong>CP:</strong> refuse some requests (return an error or wait) rather than risk stale or conflicting data.</li>
<li><strong>AP:</strong> keep answering on both sides, accepting that the answers may be stale or conflict, and reconcile later.</li>
</ul>
<p>When the network is fine, a good system gives you both.</p>
<h3 id="an-example">An Example</h3>
<p>Two data centers, each with a copy of an account balance of $100. The link between them breaks. A withdrawal of $80 arrives in each one.</p>
<ul>
<li>A <strong>CP</strong> bank refuses the withdrawal in one data center (or both) until the link is back. Some users see errors, but the account never goes below zero.</li>
<li>An <strong>AP</strong> shopping cart accepts additions on both sides and merges the carts later. Nobody sees an error; a removed item might reappear.</li>
</ul>
<p>Money, stock and bookings usually want CP. Carts, likes, view counts and feeds are usually fine with AP.</p>
<h2 id="pacelc-the-trade-off-without-failures">PACELC: The Trade-Off Without Failures</h2>
<p>CAP only talks about partitions. <strong>PACELC</strong> adds the everyday case:</p>
<blockquote>
<p>If there is a <strong>P</strong>artition, choose <strong>A</strong> or <strong>C</strong>. <strong>E</strong>lse, choose <strong>L</strong>atency or <strong>C</strong>onsistency.</p>
</blockquote>
<p>Even with a healthy network, keeping replicas strongly consistent means waiting for other machines on each write. So systems that favor low latency often accept weaker consistency all the time, not just during failures.</p>
<h2 id="consistency-models">Consistency Models</h2>
<p>&quot;Consistent&quot; isn&#39;t on or off. From strongest to weakest:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Model</th>
<th>What a read guarantees</th>
</tr>
</thead>
<tbody><tr>
<td>Strong (linearizable)</td>
<td>The latest write, as if there were one copy</td>
</tr>
<tr>
<td>Sequential</td>
<td>Everyone sees writes in the same order, maybe a bit late</td>
</tr>
<tr>
<td>Causal</td>
<td>If B was caused by A (a reply to a post), everyone sees A first</td>
</tr>
<tr>
<td>Read your own writes</td>
<td>You always see your own changes, others may see them later</td>
</tr>
<tr>
<td>Monotonic reads</td>
<td>You never see data go back in time</td>
</tr>
<tr>
<td>Eventual</td>
<td>If writes stop, all copies end up the same, some time later</td>
</tr>
</tbody></table>
</div>
<p>The weaker models are cheaper and faster. Many apps mix them: strong consistency for payments, read-your-own-writes for profiles, eventual consistency for like counts.</p>
<h2 id="how-systems-get-strong-consistency">How Systems Get Strong Consistency</h2>
<ul>
<li><strong>A single leader</strong> for each piece of data: all writes go through it, in order.</li>
<li><strong>Quorums:</strong> with N copies, a write waits for W of them and a read asks R of them. If <strong>W + R &gt; N</strong>, every read overlaps at least one copy with the latest write. With N = 3, W = 2 and R = 2 is a common choice.</li>
<li><strong>Consensus protocols</strong> like Raft or Paxos, used by etcd, ZooKeeper and many distributed databases, to agree on one order of writes even when machines fail.</li>
</ul>
<h2 id="what-to-say-in-an-interview">What to Say in an Interview</h2>
<p>Don&#39;t just say &quot;we choose AP&quot;. Say which data needs which guarantee, and why:</p>
<blockquote>
<p>&quot;Orders and payments go to a strongly consistent database. The product catalog and the review counts are served from caches and replicas, eventually consistent, because a few seconds of staleness is fine there.&quot;</p>
</blockquote>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>CAP: during a network partition, a system must choose consistency or availability.</li>
<li>Partitions are unavoidable, so the real choice is CP or AP, and only while the network is broken.</li>
<li>PACELC adds the normal case: without failures, choose between latency and consistency.</li>
<li>Consistency is a range, from strong to eventual; read-your-own-writes and causal sit in between.</li>
<li>Choose per kind of data: strong for money and stock, eventual for counts and feeds.</li>
</ol>
`,headings:[{id:`the-cap-theorem`,text:`The CAP Theorem`},{id:`pacelc-the-trade-off-without-failures`,text:`PACELC: The Trade-Off Without Failures`},{id:`consistency-models`,text:`Consistency Models`},{id:`how-systems-get-strong-consistency`,text:`How Systems Get Strong Consistency`},{id:`what-to-say-in-an-interview`,text:`What to Say in an Interview`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/architecture/cap-theorem-and-consistency-models/`,date:`2026-11-24`}})})}));