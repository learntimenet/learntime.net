import{A as e,t}from"./LoaderHider-DmUubmjU.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-BaVCBY7n.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`RDS, ElastiCache, DAX and CloudFront: Data and Caching on AWS`,description:`Choose an AWS data store from the access pattern, use RDS replicas and RDS Proxy, add ElastiCache or DAX with the right caching strategy, and cache at the edge with CloudFront.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-caching-and-relational-databases/`,html:`<p>A product page is read 5,000 times a second and changes twice a day. Asking the database 5,000 times for the same answer is slow and expensive. AWS has a cache for each level, and the exam wants you to choose the right one.</p>
<h2 id="first-the-right-store">First, the Right Store</h2>
<p>Start from the <strong>access pattern</strong>: how the data is written, read and searched.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>You need</th>
<th>Choose</th>
</tr>
</thead>
<tbody><tr>
<td>Joins, transactions, SQL reports</td>
<td><strong>RDS</strong> or <strong>Aurora</strong></td>
</tr>
<tr>
<td>Reads by key at any scale, no joins</td>
<td><strong>DynamoDB</strong></td>
</tr>
<tr>
<td>Files, images, backups</td>
<td><strong>S3</strong></td>
</tr>
<tr>
<td>Sessions, counters, leaderboards, in memory</td>
<td><strong>ElastiCache</strong></td>
</tr>
<tr>
<td>Full-text search and log search</td>
<td><strong>OpenSearch Service</strong></td>
</tr>
<tr>
<td>SQL on files that are already in S3</td>
<td><strong>Athena</strong></td>
</tr>
<tr>
<td>Files shared by many servers</td>
<td><strong>EFS</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="where-each-cache-sits">Where Each Cache Sits</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 221" width="712" style="min-width:513px" role="img" aria-label="A request can be answered at four levels. CloudFront: static files, public pages. API Gateway: stage cache. ElastiCache or DAX: hot data. Database: the source of truth. User → CloudFront. CloudFront → API Gateway (miss). API Gateway → Your app (miss). Your app → ElastiCache or DAX. ElastiCache or DAX → Database (miss)"><defs><marker id="arrow-a-request-can-be-answered-at-four-levels" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 59H276" data-d="edge" marker-end="url(#arrow-a-request-can-be-answered-at-four-levels)"/><path d="M436 59H528" data-d="edge" marker-end="url(#arrow-a-request-can-be-answered-at-four-levels)"/><path d="M608 94V142" data-d="edge" marker-end="url(#arrow-a-request-can-be-answered-at-four-levels)"/><path d="M528 169.5H436" data-d="edge" marker-end="url(#arrow-a-request-can-be-answered-at-four-levels)"/><path d="M276 169.5H184" data-d="edge" marker-end="url(#arrow-a-request-can-be-answered-at-four-levels)"/><rect x="24" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="104" y="63" data-d="title">User</text><rect x="276" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">CloudFront</text><text x="356" y="64" data-d="detail">static files, public</text><text x="356" y="79" data-d="detail">pages</text><rect x="528" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="608" y="55.5" data-d="title">API Gateway</text><text x="608" y="71.5" data-d="detail">stage cache</text><rect x="528" y="142" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="173.5" data-d="title">Your app</text><rect x="276" y="142" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="166" data-d="title">ElastiCache or DAX</text><text x="356" y="182" data-d="detail">hot data</text><rect x="24" y="142" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="104" y="166" data-d="title">Database</text><text x="104" y="182" data-d="detail">the source of truth</text><text x="482" y="52" data-d="label">miss</text><text x="615" y="122" data-d="label-start">miss</text><text x="230" y="162.5" data-d="label">miss</text></svg></div><figcaption>A request can be answered at four levels</figcaption></figure>
<p>The closer to the user the answer is found, the faster it is, and the less work is left for the rest.</p>
<h2 id="elasticache-you-write-the-logic">ElastiCache: You Write the Logic</h2>
<p>ElastiCache runs Valkey, Redis OSS or Memcached. Take <strong>Valkey or Redis</strong> for sorted sets, replication, persistence and pub/sub; <strong>Memcached</strong> only for a simple cache with several threads.</p>
<p><strong>Lazy loading</strong> (or cache-aside) fills the cache on a miss:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> get_product</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(product_id):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    key </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"product:</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">product_id</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    cached </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cache.get(key)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cached:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> json.loads(cached)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    product </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> load_from_database(product_id)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    cache.setex(key, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">300</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, json.dumps(product))  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># 5 minutes</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> product</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 221" width="712" style="min-width:513px" role="img" aria-label="Lazy loading compared with write-through. Cache: lazy: filled on a miss. Cache: write-through: updated on every write. Your app → Cache (read). Cache → Database (on a miss). Your app → Cache (write). Cache → Database (write too)"><defs><marker id="arrow-lazy-loading-compared-with-write-through" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-lazy-loading-compared-with-write-through)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-lazy-loading-compared-with-write-through)"/><path d="M184 162H276" data-d="edge" marker-end="url(#arrow-lazy-loading-compared-with-write-through)"/><path d="M436 162H528" data-d="edge" marker-end="url(#arrow-lazy-loading-compared-with-write-through)"/><rect x="24" y="24" width="160" height="173" rx="12" data-d="box" data-tone="plain"/><text x="104" y="114.5" data-d="title">Your app</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Cache</text><text x="356" y="64" data-d="detail">lazy: filled on a miss</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="55.5" data-d="title">Database</text><rect x="276" y="127" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="356" y="151" data-d="title">Cache</text><text x="356" y="167" data-d="detail">write-through: updated</text><text x="356" y="182" data-d="detail">on every write</text><rect x="528" y="127" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="608" y="166" data-d="title">Database</text><text x="230" y="44.5" data-d="label">read</text><text x="482" y="44.5" data-d="label">on a miss</text><text x="230" y="155" data-d="label">write</text><text x="482" y="155" data-d="label">write too</text></svg></div><figcaption>Lazy loading compared with write-through</figcaption></figure>
<div data-table-scroll><table>
<thead>
<tr>
<th>Strategy</th>
<th>Good</th>
<th>Bad</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Lazy loading</strong></td>
<td>Only what is asked for is cached</td>
<td>The first read is slow; data can be old</td>
</tr>
<tr>
<td><strong>Write-through</strong></td>
<td>The cache is always fresh</td>
<td>Slower writes; caches data nobody reads</td>
</tr>
</tbody></table>
</div>
<p>Most apps use lazy loading, delete the key when the data changes, and set a <strong>TTL</strong> in case they forget one.</p>
<h2 id="dax-a-cache-made-for-dynamodb">DAX: a Cache Made for DynamoDB</h2>
<p><strong>DAX</strong> speaks the DynamoDB API: change the client, not the logic. It answers in microseconds and is write-through. It only serves <strong>eventually consistent</strong> reads from its cache; strongly consistent ones go to the table. Choose ElastiCache instead to cache results your code computes, or data from several sources.</p>
<h2 id="rds-replicas-multi-az-and-proxy">RDS: Replicas, Multi-AZ and Proxy</h2>
<ul>
<li><strong>Multi-AZ</strong> keeps a synchronous standby copy in another zone, for <strong>availability</strong>. In the classic setup you can&#39;t read from it.</li>
<li><strong>Read replicas</strong> are asynchronous copies you can read, for <strong>performance</strong>. They can be a little late, so don&#39;t read there what you just wrote.</li>
<li><strong>RDS Proxy</strong> keeps a pool of open connections and shares it. It&#39;s the answer to &quot;too many connections&quot; when hundreds of Lambda functions call one database, and it makes failover faster.</li>
</ul>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 287" width="964" style="min-width:694px" role="img" aria-label="RDS Proxy shares a few connections between many functions. RDS Proxy: connection pool. Read replica: reports. Lambda → RDS Proxy. Lambda → RDS Proxy. Lambda → RDS Proxy. RDS Proxy → RDS primary (few connections). RDS primary → Read replica (async copy)"><defs><marker id="arrow-rds-proxy-shares-a-few-connections-between-many-functions" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 46H230V143.5H276" data-d="edge" marker-end="url(#arrow-rds-proxy-shares-a-few-connections-between-many-functions)"/><path d="M184 143.5H276" data-d="edge" marker-end="url(#arrow-rds-proxy-shares-a-few-connections-between-many-functions)"/><path d="M184 241H230V143.5H276" data-d="edge" marker-end="url(#arrow-rds-proxy-shares-a-few-connections-between-many-functions)"/><path d="M436 143.5H528" data-d="edge" marker-end="url(#arrow-rds-proxy-shares-a-few-connections-between-many-functions)"/><path d="M688 143.5H780" data-d="edge" stroke-dasharray="5 5" marker-end="url(#arrow-rds-proxy-shares-a-few-connections-between-many-functions)"/><rect x="24" y="24" width="160" height="44" rx="12" data-d="box" data-tone="plain"/><text x="104" y="50" data-d="title">Lambda</text><rect x="24" y="116" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="147.5" data-d="title">Lambda</text><rect x="24" y="219" width="160" height="44" rx="12" data-d="box" data-tone="plain"/><text x="104" y="245" data-d="title">Lambda</text><rect x="276" y="116" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="140" data-d="title">RDS Proxy</text><text x="356" y="156" data-d="detail">connection pool</text><rect x="528" y="116" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="147.5" data-d="title">RDS primary</text><rect x="780" y="116" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="860" y="140" data-d="title">Read replica</text><text x="860" y="156" data-d="detail">reports</text><text x="482" y="123.5" data-d="label">few</text><text x="482" y="136.5" data-d="label">connections</text><text x="734" y="136.5" data-d="label">async copy</text></svg></div><figcaption>RDS Proxy shares a few connections between many functions</figcaption></figure>
<h2 id="cloudfront-cache-at-the-edge">CloudFront: Cache at the Edge</h2>
<p>CloudFront keeps copies in edge locations near users. What you set:</p>
<ul>
<li>The <strong>cache policy</strong> says what is in the cache key: which headers, cookies and query strings make a different answer. Fewer means more hits. Forward <code>Authorization</code> or all cookies, and almost nothing is cached.</li>
<li>The <strong>origin request policy</strong> says what is passed to the origin <strong>without</strong> being in the cache key.</li>
<li>The <strong>TTL</strong> follows your <code>Cache-Control</code> headers, within the policy&#39;s limits.</li>
</ul>
<p>To replace a file before its TTL ends, put a <strong>version in its name</strong> (<code>app.3f9a.js</code>). An <strong>invalidation</strong> works too, but it takes time and costs money past the first 1,000 paths a month.</p>
<p>A custom domain needs a certificate from ACM <strong>in <code>us-east-1</code></strong>, whatever your region. For small changes to requests, such as redirects and headers, use <strong>CloudFront Functions</strong>; for heavier code, <strong>Lambda@Edge</strong>.</p>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>DynamoDB + microseconds → DAX.</li>
<li>Leaderboard → a sorted set in ElastiCache.</li>
<li>Reports slow down production → a read replica.</li>
<li>&quot;Too many connections&quot; with Lambda → RDS Proxy.</li>
<li>Users see different content by language, but the cache mixes them → add that header to the cache key.</li>
<li>Low hit ratio → too many headers, cookies or query strings in the cache key.</li>
</ul>
`,headings:[{id:`first-the-right-store`,text:`First, the Right Store`},{id:`where-each-cache-sits`,text:`Where Each Cache Sits`},{id:`elasticache-you-write-the-logic`,text:`ElastiCache: You Write the Logic`},{id:`dax-a-cache-made-for-dynamodb`,text:`DAX: a Cache Made for DynamoDB`},{id:`rds-replicas-multi-az-and-proxy`,text:`RDS: Replicas, Multi-AZ and Proxy`},{id:`cloudfront-cache-at-the-edge`,text:`CloudFront: Cache at the Edge`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Securing AI Services in Your App: Amazon Bedrock, Guardrails and Prompt Injection`,description:`Call AI models from your app safely: IAM permissions for Amazon Bedrock, private endpoints, Guardrails for content and personal data, prompt injection, safe agents and clean logs, with diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/securing-ai-services-bedrock/`},{title:`SQS, SNS and EventBridge: Choosing the Right AWS Messaging Service`,description:`Choose between SQS, SNS and EventBridge: standard and FIFO queues, visibility timeout, long polling, dead-letter queues, fan-out, message filtering, event rules, archives and the scheduler, with diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/sqs-sns-eventbridge/`},{title:`Testing Applications on AWS: Mocks, Test Events and Environments`,description:`Test serverless apps at each level: unit tests with mocks, sam local with test events, integration tests in real AWS environments, API Gateway stages, and configuration with AppConfig and feature flags.`,date:`2026-12-25`,urlPath:`/blog/aws/testing-applications-on-aws/`},{title:`Tracing With AWS X-Ray: Find the Slow Call`,description:`Follow one request through API Gateway, Lambda and DynamoDB with AWS X-Ray: segments and subsegments, annotations and metadata, sampling, the trace map, OpenTelemetry, and what to do when traces are missing.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-x-ray-tracing/`}],relatedPages:[{title:`AWS Data Stores Quiz (DVA-C03)`,description:`Exam-style questions on DynamoDB keys, indexes and capacity, S3 uploads and lifecycle, RDS, ElastiCache, DAX and CloudFront caching.`,urlPath:`/quiz/aws-data-stores/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`Redis Quiz`,description:`Test your Redis knowledge: data types, expiry, persistence with RDB and AOF, eviction, atomic commands, pub/sub, transactions and caching patterns.`,urlPath:`/quiz/redis/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-caching-and-relational-databases/`,stepNumber:15,stepCount:48,stageNumber:3,stageTitle:`Data Stores`,previous:{href:`/learning-paths/aws-developer-associate/distributed-cache/`,title:`Design a Distributed Cache`},next:{href:`/learning-paths/aws-developer-associate/aws-data-stores-quiz/`,title:`AWS Data Stores Quiz (DVA-C03)`}}]})})}));