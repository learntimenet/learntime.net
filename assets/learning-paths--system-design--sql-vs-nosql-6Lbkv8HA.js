import{j as e,t}from"./LoaderHider-DtKCpcmp.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./LearningPathPage-CDPvcA47.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`system-design`,name:`System Design`,description:`A step-by-step path to learn system design: how requests travel, scaling, databases, caching and queues, consistency, then classic design problems and interview practice.`,keywords:`learn system design, system design roadmap, system design learning path, system design interview preparation, how to learn system design, distributed systems for beginners, backend architecture`,level:`Intermediate`,prerequisites:`You can build a small web app with a database.`,accentClassName:`bg-emerald-500`,stages:[{title:`Foundations`,description:`Every design starts with a request from a user and a few numbers. Know each step, and what's fast or slow.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/system-design/what-happens-when-you-type-a-url/`,note:`DNS, TCP, TLS and HTTP: the whole trip of a request, the base of every design.`,minutes:20,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`latency-numbers-every-engineer-should-know`,href:`/blog/architecture/latency-numbers-every-engineer-should-know/`,url:`/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,note:`Memory, disk and network speeds, and how to estimate load on the back of an envelope.`,minutes:30,title:`Latency, Throughput and the Numbers Every Engineer Should Know`,kind:`Article`},{id:`vertical-vs-horizontal-scaling`,href:`/blog/architecture/vertical-vs-horizontal-scaling/`,url:`/learning-paths/system-design/vertical-vs-horizontal-scaling/`,note:`Bigger machines or more machines, and why servers should keep no state.`,minutes:30,title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/system-design/rest-api-design-best-practices/`,note:`The API is the contract of your system: URLs, status codes, errors and pagination.`,minutes:20,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`}]},{title:`Data`,description:`Most systems are slow or wrong because of their data. Learn how to store it, find it fast and spread it over machines.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/learning-paths/system-design/sql-vs-nosql/`,note:`Relational, document, key-value and wide-column stores, and what each is good at.`,minutes:30,title:`SQL vs NoSQL: How to Choose a Database`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/system-design/database-indexes-explained/`,note:`How an index turns a full scan into a lookup, and what it costs on writes.`,minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`replication-and-sharding-explained`,href:`/blog/databases/replication-and-sharding-explained/`,url:`/learning-paths/system-design/replication-and-sharding-explained/`,note:`Copies for reading and safety, partitions for size, and the problems both bring.`,minutes:45,title:`Replication and Sharding Explained`,kind:`Article`},{id:`scale-database-vertically-or-horizontally`,href:`/blog/databases/scale-database-vertically-or-horizontally/`,url:`/learning-paths/system-design/scale-database-vertically-or-horizontally/`,note:`Put it together: when a bigger machine is enough, and when to scale out.`,minutes:20,title:`Should You Scale Your Database Vertically or Horizontally?`,kind:`Article`},{id:`databases-jpa-interview-questions`,href:`/interview/databases-jpa/`,url:`/learning-paths/system-design/databases-jpa-interview-questions/`,note:`Transactions, isolation levels and indexes, with clear answers.`,minutes:45,title:`Databases and JPA interview questions`,kind:`Interview questions`}]},{title:`Building blocks`,description:`Load balancers, caches, queues and rate limits show up in almost every design. Learn what each solves and what it costs.`,steps:[{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/learning-paths/system-design/load-balancers-explained/`,note:`Spread traffic over servers: algorithms, health checks and layer 4 vs layer 7.`,minutes:30,title:`Load Balancers Explained`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/learning-paths/system-design/http-caching-explained/`,note:`Browser and CDN caching: the cheapest request never reaches your server.`,minutes:20,title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/system-design/caching-without-stale-data/`,note:`Cache-aside, invalidation, and how to stop a cache stampede from melting the database.`,minutes:30,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/system-design/message-queues-explained/`,note:`Decouple services and absorb bursts: queues, topics, consumer groups and delivery guarantees.`,minutes:45,title:`Message Queues and Event Streaming Explained`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/system-design/rate-limiter/`,note:`Fixed windows, sliding windows and token buckets, built on Redis.`,minutes:30,title:`Design a Rate Limiter for an API`,kind:`Article`}]},{title:`Consistency and reliability`,description:`With many machines, users and retries, the hard part is staying correct when things fail.`,steps:[{id:`cap-theorem-and-consistency-models`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,url:`/learning-paths/system-design/cap-theorem-and-consistency-models/`,note:`Strong vs eventual consistency, and the trade-off every distributed system makes.`,minutes:30,title:`The CAP Theorem and Consistency Models, Explained`,kind:`Article`},{id:`prevent-overselling`,href:`/blog/system-design/prevent-overselling/`,url:`/learning-paths/system-design/prevent-overselling/`,note:`Thousands of buyers, one last seat: atomic updates, locks and versions.`,minutes:30,title:`Sell the Last Ticket Only Once`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/system-design/idempotent-order-api/`,note:`Retries and double clicks: idempotency keys and the transactional outbox.`,minutes:30,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`}]},{title:`Classic design problems`,description:`Put it together on the problems interviewers ask most. Try each one on paper first, then read the design.`,steps:[{id:`url-shortener`,href:`/blog/system-design/url-shortener/`,url:`/learning-paths/system-design/url-shortener/`,note:`The classic first problem: unique codes, a hot cache and fast redirects.`,minutes:40,title:`Design a URL Shortener`,kind:`Article`},{id:`notification-system`,href:`/blog/system-design/notification-system/`,url:`/learning-paths/system-design/notification-system/`,note:`Queues per channel, retries without duplicates, and bursts of millions.`,minutes:40,title:`Design a Notification System`,kind:`Article`},{id:`news-feed`,href:`/blog/system-design/news-feed/`,url:`/learning-paths/system-design/news-feed/`,note:`Fan-out on write or on read, and the celebrity problem.`,minutes:40,title:`Design a News Feed`,kind:`Article`}]},{title:`Interview practice`,description:`In a system design interview, the reasoning matters more than the boxes. Practice explaining your choices out loud.`,steps:[{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/system-design/how-to-approach-a-system-design-interview/`,note:`A repeatable plan for 45 minutes: requirements, estimates, design, deep dives and trade-offs.`,minutes:30,title:`How to Approach a System Design Interview`,kind:`Article`},{id:`system-design-interview-questions`,href:`/interview/system-design/`,url:`/learning-paths/system-design/system-design-interview-questions/`,note:`The questions asked most, with short and long answers. Answer each out loud before reading.`,minutes:120,title:`System design interview questions`,kind:`Interview questions`}]}]},stepId:`sql-vs-nosql`,html:`<p>&quot;Should we use SQL or NoSQL?&quot; comes up in every design. The honest answer starts with what your data looks like and how you read it, not with what&#39;s popular. Here are the main kinds of databases, what each does well, and how to pick.</p>
<h2 id="relational-sql-databases">Relational (SQL) Databases</h2>
<p>PostgreSQL, MySQL, SQL Server, Oracle. Data lives in <strong>tables with a fixed schema</strong>, linked by keys, and you ask questions in SQL.</p>
<p>They&#39;re good at:</p>
<ul>
<li><strong>Relationships:</strong> customers, orders and products, joined in one query.</li>
<li><strong>Transactions:</strong> move money between two accounts, all or nothing (ACID).</li>
<li><strong>Constraints:</strong> unique emails, foreign keys, <code>NOT NULL</code>. The database refuses bad data.</li>
<li><strong>Questions you didn&#39;t plan for:</strong> any filter, group or join, later, with an index.</li>
</ul>
<p>Their limit: one database server takes all the writes. They scale up well, and reads scale with replicas, but spreading writes over many machines (sharding) is hard work.</p>
<h2 id="nosql-four-different-families">NoSQL: Four Different Families</h2>
<p>&quot;NoSQL&quot; isn&#39;t one thing. It&#39;s four families built for different access patterns.</p>
<h3 id="document-databases">Document Databases</h3>
<p>MongoDB, Couchbase, Firestore. Each record is a <strong>JSON-like document</strong> that can hold nested data, and documents in one collection can have different fields.</p>
<p>Good for data you read as a whole, like a product with its variants and attributes, or a user profile. Less good when you need to join across collections often.</p>
<h3 id="key-value-stores">Key-Value Stores</h3>
<p>Redis, DynamoDB (also more than that), Memcached. A giant dictionary: give a <strong>key</strong>, get a <strong>value</strong>, in a millisecond or less.</p>
<p>Good for caches, sessions, counters, rate limits and shopping carts. You can only look things up by key, so plan your keys carefully.</p>
<h3 id="wide-column-stores">Wide-Column Stores</h3>
<p>Cassandra, ScyllaDB, HBase, Bigtable. Rows are grouped by a <strong>partition key</strong> and sorted within it, spread over many machines.</p>
<p>Good for huge write volumes: sensor data, logs, messages, activity feeds. You design the tables around the exact queries you&#39;ll run, and other queries are slow or impossible.</p>
<h3 id="graph-databases">Graph Databases</h3>
<p>Neo4j, Amazon Neptune. Data is <strong>nodes and the edges between them</strong>.</p>
<p>Good when the relationships are the point: &quot;friends of friends who like this&quot;, fraud rings, recommendations. Overkill for everything else.</p>
<h2 id="side-by-side">Side by Side</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Need</th>
<th>Good fit</th>
</tr>
</thead>
<tbody><tr>
<td>Related data, transactions, flexible queries</td>
<td>Relational (PostgreSQL, MySQL)</td>
</tr>
<tr>
<td>Self-contained records with varying fields</td>
<td>Document (MongoDB)</td>
</tr>
<tr>
<td>Very fast lookups by key, caching, sessions</td>
<td>Key-value (Redis, DynamoDB)</td>
</tr>
<tr>
<td>Massive writes, queries known in advance</td>
<td>Wide-column (Cassandra)</td>
</tr>
<tr>
<td>Deep relationship queries</td>
<td>Graph (Neo4j)</td>
</tr>
</tbody></table>
</div>
<h2 id="how-to-choose">How to Choose</h2>
<p>Ask these questions, in order:</p>
<ol>
<li><strong>Do you need transactions across several records?</strong> Payments, stock, bookings: start relational.</li>
<li><strong>Do you know all your queries in advance?</strong> If not, relational gives you room to change your mind.</li>
<li><strong>Will writes outgrow one big server?</strong> Hundreds of thousands of writes per second, all the time: consider wide-column or a sharded store.</li>
<li><strong>Is it mostly lookups by one key?</strong> A key-value store, often as a cache in front of the main database.</li>
</ol>
<p>For most applications, the answer is <strong>a relational database, plus Redis as a cache</strong>. Modern PostgreSQL also stores and indexes JSON (<code>jsonb</code>), so &quot;my data has some flexible fields&quot; isn&#39;t a reason to leave it.</p>
<p>Many real systems use several: PostgreSQL for orders, Redis for sessions, Elasticsearch for search, and a wide-column store for the activity feed. That&#39;s called <strong>polyglot persistence</strong>: each kind of data in the store that suits it.</p>
<h2 id="myths-to-drop">Myths to Drop</h2>
<ul>
<li><strong>&quot;NoSQL is faster.&quot;</strong> It&#39;s faster for the access pattern it was built for, and slower or impossible for others.</li>
<li><strong>&quot;NoSQL has no schema.&quot;</strong> The schema moves into your code, and you still have to handle old and new shapes of data.</li>
<li><strong>&quot;SQL doesn&#39;t scale.&quot;</strong> Large companies run huge PostgreSQL and MySQL fleets. It scales with more effort for writes.</li>
</ul>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Relational databases give you relationships, transactions, constraints and flexible queries.</li>
<li>NoSQL is four families: document, key-value, wide-column and graph, each for one access pattern.</li>
<li>Choose from your data and your queries: transactions and unknown queries mean SQL; massive writes on known queries can mean wide-column.</li>
<li>The usual default: PostgreSQL plus Redis.</li>
<li>Using several databases for different data is normal.</li>
</ol>
`,headings:[{id:`relational-sql-databases`,text:`Relational (SQL) Databases`},{id:`nosql-four-different-families`,text:`NoSQL: Four Different Families`},{id:`side-by-side`,text:`Side by Side`},{id:`how-to-choose`,text:`How to Choose`},{id:`myths-to-drop`,text:`Myths to Drop`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/databases/sql-vs-nosql/`,date:`2026-11-24`}})})}));