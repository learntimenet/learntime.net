import{j as e,t}from"./LoaderHider-BuEi95o1.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-9fR-lcqT.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`system-design`,name:`System Design`,description:`A step-by-step path to learn system design: how requests travel, scaling, databases, caching and queues, consistency, then classic design problems and interview practice.`,keywords:`learn system design, system design roadmap, system design learning path, system design interview preparation, how to learn system design, distributed systems for beginners, backend architecture`,level:`Intermediate`,prerequisites:`You can build a small web app with a database.`,accentClassName:`bg-emerald-500`,stages:[{title:`Foundations`,description:`Every design starts with a request from a user and a few numbers. Know each step, and what's fast or slow.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/system-design/what-happens-when-you-type-a-url/`,note:`DNS, TCP, TLS and HTTP: the whole trip of a request, the base of every design.`,minutes:20,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`latency-numbers-every-engineer-should-know`,href:`/blog/architecture/latency-numbers-every-engineer-should-know/`,url:`/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,note:`Memory, disk and network speeds, and how to estimate load on the back of an envelope.`,minutes:30,title:`Latency, Throughput and the Numbers Every Engineer Should Know`,kind:`Article`},{id:`vertical-vs-horizontal-scaling`,href:`/blog/architecture/vertical-vs-horizontal-scaling/`,url:`/learning-paths/system-design/vertical-vs-horizontal-scaling/`,note:`Bigger machines or more machines, and why servers should keep no state.`,minutes:30,title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/system-design/rest-api-design-best-practices/`,note:`The API is the contract of your system: URLs, status codes, errors and pagination.`,minutes:20,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`}]},{title:`Data`,description:`Most systems are slow or wrong because of their data. Learn how to store it, find it fast and spread it over machines.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/learning-paths/system-design/sql-vs-nosql/`,note:`Relational, document, key-value and wide-column stores, and what each is good at.`,minutes:30,title:`SQL vs NoSQL: How to Choose a Database`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/system-design/database-indexes-explained/`,note:`How an index turns a full scan into a lookup, and what it costs on writes.`,minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`replication-and-sharding-explained`,href:`/blog/databases/replication-and-sharding-explained/`,url:`/learning-paths/system-design/replication-and-sharding-explained/`,note:`Copies for reading and safety, partitions for size, and the problems both bring.`,minutes:45,title:`Replication and Sharding Explained`,kind:`Article`},{id:`scale-database-vertically-or-horizontally`,href:`/blog/databases/scale-database-vertically-or-horizontally/`,url:`/learning-paths/system-design/scale-database-vertically-or-horizontally/`,note:`Put it together: when a bigger machine is enough, and when to scale out.`,minutes:20,title:`Should You Scale Your Database Vertically or Horizontally?`,kind:`Article`},{id:`databases-jpa-interview-questions`,href:`/interview/databases-jpa/`,url:`/learning-paths/system-design/databases-jpa-interview-questions/`,note:`Transactions, isolation levels and indexes, with clear answers.`,minutes:45,title:`Databases and JPA interview questions`,kind:`Interview questions`}]},{title:`Building blocks`,description:`Load balancers, caches, queues and rate limits show up in almost every design. Learn what each solves and what it costs.`,steps:[{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/learning-paths/system-design/load-balancers-explained/`,note:`Spread traffic over servers: algorithms, health checks and layer 4 vs layer 7.`,minutes:30,title:`Load Balancers Explained`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/learning-paths/system-design/http-caching-explained/`,note:`Browser and CDN caching: the cheapest request never reaches your server.`,minutes:20,title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/system-design/caching-without-stale-data/`,note:`Cache-aside, invalidation, and how to stop a cache stampede from melting the database.`,minutes:30,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/system-design/message-queues-explained/`,note:`Decouple services and absorb bursts: queues, topics, consumer groups and delivery guarantees.`,minutes:45,title:`Message Queues and Event Streaming Explained`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/system-design/rate-limiter/`,note:`Fixed windows, sliding windows and token buckets, built on Redis.`,minutes:30,title:`Design a Rate Limiter for an API`,kind:`Article`}]},{title:`Consistency and reliability`,description:`With many machines, users and retries, the hard part is staying correct when things fail.`,steps:[{id:`cap-theorem-and-consistency-models`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,url:`/learning-paths/system-design/cap-theorem-and-consistency-models/`,note:`Strong vs eventual consistency, and the trade-off every distributed system makes.`,minutes:30,title:`The CAP Theorem and Consistency Models, Explained`,kind:`Article`},{id:`prevent-overselling`,href:`/blog/system-design/prevent-overselling/`,url:`/learning-paths/system-design/prevent-overselling/`,note:`Thousands of buyers, one last seat: atomic updates, locks and versions.`,minutes:30,title:`Sell the Last Ticket Only Once`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/system-design/idempotent-order-api/`,note:`Retries and double clicks: idempotency keys and the transactional outbox.`,minutes:30,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`}]},{title:`Classic design problems`,description:`Put it together on the problems interviewers ask most. Try each one on paper first, then read the design.`,steps:[{id:`url-shortener`,href:`/blog/system-design/url-shortener/`,url:`/learning-paths/system-design/url-shortener/`,note:`The classic first problem: unique codes, a hot cache and fast redirects.`,minutes:40,title:`Design a URL Shortener`,kind:`Article`},{id:`notification-system`,href:`/blog/system-design/notification-system/`,url:`/learning-paths/system-design/notification-system/`,note:`Queues per channel, retries without duplicates, and bursts of millions.`,minutes:40,title:`Design a Notification System`,kind:`Article`},{id:`news-feed`,href:`/blog/system-design/news-feed/`,url:`/learning-paths/system-design/news-feed/`,note:`Fan-out on write or on read, and the celebrity problem.`,minutes:40,title:`Design a News Feed`,kind:`Article`}]},{title:`Interview practice`,description:`In a system design interview, the reasoning matters more than the boxes. Practice explaining your choices out loud.`,steps:[{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/system-design/how-to-approach-a-system-design-interview/`,note:`A repeatable plan for 45 minutes: requirements, estimates, design, deep dives and trade-offs.`,minutes:30,title:`How to Approach a System Design Interview`,kind:`Article`},{id:`system-design-interview-questions`,href:`/interview/system-design/`,url:`/learning-paths/system-design/system-design-interview-questions/`,note:`The questions asked most, with short and long answers. Answer each out loud before reading.`,minutes:120,title:`System design interview questions`,kind:`Interview questions`}]}]},stepId:`message-queues-explained`,html:`<p>A user signs up, and your app must create the account, send a welcome email, resize their photo and update analytics. If the sign-up request does all of that, it&#39;s slow, and it fails when the email service is down. A message queue lets the request do the essential part and hand the rest off.</p>
<h2 id="what-a-queue-does">What a Queue Does</h2>
<p>A <strong>producer</strong> puts a message on a queue. A <strong>consumer</strong> takes it off and does the work, later and separately.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>sign-up ──► [ queue: "user-created" ] ──► email worker</span></span>
<span class="line"><span>                                     └──► photo worker</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>That gives you:</p>
<ul>
<li><strong>Faster responses:</strong> the sign-up answers as soon as the account exists.</li>
<li><strong>Resilience:</strong> if the email service is down, messages wait in the queue instead of failing the sign-up.</li>
<li><strong>Absorbing bursts:</strong> a flood of 10,000 orders a minute is processed at the pace the workers can handle.</li>
<li><strong>Independent scaling:</strong> add more photo workers without touching anything else.</li>
</ul>
<h2 id="queues-vs-event-streams">Queues vs Event Streams</h2>
<p>There are two main models, and they behave differently.</p>
<h3 id="message-queues-rabbitmq-amazon-sqs">Message Queues (RabbitMQ, Amazon SQS)</h3>
<ul>
<li>A message goes to <strong>one</strong> consumer and is <strong>removed</strong> once it&#39;s acknowledged.</li>
<li>Several workers share the load of one queue.</li>
<li>Good for <strong>tasks</strong>: send this email, resize this image.</li>
</ul>
<h3 id="event-streams-kafka-amazon-kinesis-redis-streams">Event Streams (Kafka, Amazon Kinesis, Redis Streams)</h3>
<ul>
<li>Messages are appended to a <strong>log</strong> and <strong>kept</strong> for a set time, like 7 days.</li>
<li>Each consumer group reads at its own position (offset), and several groups read the same events independently.</li>
<li>A topic is split into <strong>partitions</strong>; order is kept within a partition, and each partition is read by one consumer of a group.</li>
<li>Good for <strong>events</strong> many systems care about, and for replaying history after a bug fix.</li>
</ul>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Queue (RabbitMQ, SQS)</th>
<th>Stream (Kafka)</th>
</tr>
</thead>
<tbody><tr>
<td>After reading, the message is</td>
<td>Removed</td>
<td>Kept, until retention ends</td>
</tr>
<tr>
<td>Several kinds of consumers</td>
<td>One queue each</td>
<td>One topic, many groups</td>
</tr>
<tr>
<td>Replay old messages</td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td>Ordering</td>
<td>Mostly per queue</td>
<td>Per partition</td>
</tr>
</tbody></table>
</div>
<h2 id="delivery-guarantees">Delivery Guarantees</h2>
<p>Networks fail, and consumers crash halfway. So a broker gives one of these promises:</p>
<ul>
<li><strong>At most once:</strong> a message may be lost, but never processed twice.</li>
<li><strong>At least once:</strong> a message is never lost, but may be processed <strong>twice</strong>, for example if the consumer crashes after doing the work but before acknowledging it.</li>
<li><strong>Exactly once:</strong> possible within some systems (like Kafka transactions), but across real side effects, such as sending an email, you still end up needing the next point.</li>
</ul>
<p>Most systems choose <strong>at least once</strong>, and make consumers <strong>idempotent</strong>: processing the same message twice has the same effect as once. Store the IDs of processed messages, or make the operation naturally repeatable, like &quot;set status to paid&quot; instead of &quot;add 10 to the balance&quot;.</p>
<h2 id="retries-and-dead-letter-queues">Retries and Dead-Letter Queues</h2>
<p>When processing fails:</p>
<ol>
<li><strong>Retry</strong> with a growing delay (exponential backoff), since many failures are temporary.</li>
<li>After a few attempts, move the message to a <strong>dead-letter queue</strong> (DLQ), so one bad message doesn&#39;t block everything behind it.</li>
<li><strong>Alert</strong> on the DLQ, fix the cause, and replay the messages.</li>
</ol>
<h2 id="ordering">Ordering</h2>
<p>Strict order across a whole system is expensive. Usually you only need order <strong>per entity</strong>: all events of one order, in sequence. With Kafka, use the order ID as the message key, so all its events land in the same partition, in order.</p>
<h2 id="backpressure">Backpressure</h2>
<p>If producers are faster than consumers, the queue grows. Watch the <strong>queue length</strong> or <strong>consumer lag</strong>: growing all the time means you need more consumers, or faster ones. A queue absorbs bursts; it doesn&#39;t fix a system that&#39;s always too slow.</p>
<h2 id="when-not-to-use-a-queue">When Not to Use a Queue</h2>
<p>If the user needs the result right away, like &quot;is this password correct?&quot;, a queue only adds delay. Queues are for work that can happen a moment later.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A queue decouples producers from consumers: faster responses, resilience and burst absorption.</li>
<li>Queues (RabbitMQ, SQS) remove messages once handled; streams (Kafka) keep them and let many groups read and replay.</li>
<li>Most systems deliver at least once, so make consumers idempotent.</li>
<li>Retry with backoff, then send failing messages to a dead-letter queue.</li>
<li>Keep order per entity with a message key, and watch queue length or consumer lag.</li>
</ol>
`,headings:[{id:`what-a-queue-does`,text:`What a Queue Does`},{id:`queues-vs-event-streams`,text:`Queues vs Event Streams`},{id:`delivery-guarantees`,text:`Delivery Guarantees`},{id:`retries-and-dead-letter-queues`,text:`Retries and Dead-Letter Queues`},{id:`ordering`,text:`Ordering`},{id:`backpressure`,text:`Backpressure`},{id:`when-not-to-use-a-queue`,text:`When Not to Use a Queue`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/architecture/message-queues-explained/`,date:`2026-11-24`}})})}));