import{A as e,t}from"./LoaderHider-DmUubmjU.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-BaVCBY7n.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Amazon DynamoDB for Developers: Keys, Indexes, Queries and Capacity`,description:`Design DynamoDB keys that spread the load, choose between GSI and LSI, query instead of scan, compute read and write capacity, and use conditional writes, transactions, TTL and streams, with diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-dynamodb-for-developers/`,html:`<p>With SQL, you store data first and invent queries later. With DynamoDB you do the opposite: list the questions your app asks, then design the keys that answer them. Get the keys right and reads take a few milliseconds at any size. Get them wrong and you scan the whole table.</p>
<h2 id="keys-and-partitions">Keys and Partitions</h2>
<p>An <strong>item</strong> is a row of up to 400 KB. Its <strong>primary key</strong> is either:</p>
<ul>
<li>a <strong>partition key</strong> alone, which must be unique, or</li>
<li>a <strong>partition key plus a sort key</strong>: the pair must be unique, and items with the same partition key are stored together, ordered by the sort key.</li>
</ul>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 302" width="712" style="min-width:513px" role="img" aria-label="The partition key decides where an item lives. PutItem: customerId = c42. Partition 2: c42: all its orders, sorted by date. PutItem → Hash of the partition key. Hash of the partition key → Partition 1. Hash of the partition key → Partition 2. Hash of the partition key → Partition 3"><defs><marker id="arrow-the-partition-key-decides-where-an-item-lives" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 151H276" data-d="edge" marker-end="url(#arrow-the-partition-key-decides-where-an-item-lives)"/><path d="M436 151H482V46H528" data-d="edge" stroke-dasharray="5 5" marker-end="url(#arrow-the-partition-key-decides-where-an-item-lives)"/><path d="M436 151H528" data-d="edge" marker-end="url(#arrow-the-partition-key-decides-where-an-item-lives)"/><path d="M436 151H482V256H528" data-d="edge" stroke-dasharray="5 5" marker-end="url(#arrow-the-partition-key-decides-where-an-item-lives)"/><rect x="24" y="116" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="104" y="147.5" data-d="title">PutItem</text><text x="104" y="163.5" data-d="detail">customerId = c42</text><rect x="276" y="116" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="356" y="146" data-d="title">Hash of the</text><text x="356" y="164" data-d="title">partition key</text><rect x="528" y="24" width="160" height="44" rx="12" data-d="box" data-tone="plain"/><text x="608" y="50" data-d="title">Partition 1</text><rect x="528" y="116" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="608" y="140" data-d="title">Partition 2</text><text x="608" y="156" data-d="detail">c42: all its orders,</text><text x="608" y="171" data-d="detail">sorted by date</text><rect x="528" y="234" width="160" height="44" rx="12" data-d="box" data-tone="plain"/><text x="608" y="260" data-d="title">Partition 3</text></svg></div><figcaption>The partition key decides where an item lives</figcaption></figure>
<p>One partition serves at most <strong>3,000 read units and 1,000 write units per second</strong>. So choose a key with many values that are used evenly: a customer ID or an order ID. A status (<code>OPEN</code>, <code>CLOSED</code>) or today&#39;s date sends everyone to the same <strong>hot partition</strong>. If you must use one, add a suffix (<code>2026-12-25#7</code>) to spread the writes: that is <strong>write sharding</strong>.</p>
<h2 id="query-scan-and-getitem">Query, Scan and GetItem</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Call</th>
<th>Reads</th>
<th>Use it</th>
</tr>
</thead>
<tbody><tr>
<td><code>GetItem</code></td>
<td>One item, by its full key</td>
<td>Whenever you know the key</td>
</tr>
<tr>
<td><code>Query</code></td>
<td>Items of <strong>one partition</strong>, with a condition on the sort key</td>
<td>For lists: &quot;orders of c42 in 2026&quot;</td>
</tr>
<tr>
<td><code>Scan</code></td>
<td><strong>The whole table</strong></td>
<td>Exports and rare jobs</td>
</tr>
</tbody></table>
</div>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> boto3.dynamodb.conditions </span><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Key</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">response </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> table.query(</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">    KeyConditionExpression</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">Key(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"customerId"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).eq(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"c42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    &#x26;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Key(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orderDate"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).begins_with(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"2026-"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">),</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">    ProjectionExpression</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orderId, amount"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">    ScanIndexForward</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF">False</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># newest first</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">    Limit</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF">20</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>A <code>FilterExpression</code> is applied <strong>after</strong> the read: you pay for the items it removes. It never turns a scan into a cheap call. When a scan is right, a <strong>parallel scan</strong> (<code>Segment</code> and <code>TotalSegments</code>) goes faster.</p>
<h2 id="secondary-indexes">Secondary Indexes</h2>
<p>&quot;Orders of a customer&quot; is easy with the key above. &quot;Orders with status <code>SHIPPED</code>&quot; isn&#39;t: <code>status</code> is not in the key. An index adds a second way in.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 460 206" width="460" style="min-width:331px" role="img" aria-label="A global secondary index is a copy with another key. Table orders: customerId + orderDate. GSI by-status: status + orderDate. App → Table orders (by customer). App → GSI by-status (by status). Table orders → GSI by-status (async copy)"><defs><marker id="arrow-a-global-secondary-index-is-a-copy-with-another-key" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-a-global-secondary-index-is-a-copy-with-another-key)"/><path d="M184 154.5H276" data-d="edge" marker-end="url(#arrow-a-global-secondary-index-is-a-copy-with-another-key)"/><path d="M356 79V127" data-d="edge" stroke-dasharray="5 5" marker-end="url(#arrow-a-global-secondary-index-is-a-copy-with-another-key)"/><rect x="24" y="24" width="160" height="158" rx="12" data-d="box" data-tone="plain"/><text x="104" y="107" data-d="title">App</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Table orders</text><text x="356" y="64" data-d="detail">customerId + orderDate</text><rect x="276" y="127" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="356" y="151" data-d="title">GSI by-status</text><text x="356" y="167" data-d="detail">status + orderDate</text><text x="230" y="44.5" data-d="label">by customer</text><text x="230" y="147.5" data-d="label">by status</text><text x="363" y="107" data-d="label-start">async copy</text></svg></div><figcaption>A global secondary index is a copy with another key</figcaption></figure>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Global (GSI)</th>
<th>Local (LSI)</th>
</tr>
</thead>
<tbody><tr>
<td>Partition key</td>
<td>Any attribute</td>
<td>Same as the table</td>
</tr>
<tr>
<td>Sort key</td>
<td>Any attribute</td>
<td>Another attribute</td>
</tr>
<tr>
<td>When to create it</td>
<td>At any time</td>
<td>Only with the table</td>
</tr>
<tr>
<td>Capacity</td>
<td>Its own</td>
<td>The table&#39;s</td>
</tr>
<tr>
<td>Consistent reads</td>
<td>Eventual only</td>
<td>Eventual or strong</td>
</tr>
<tr>
<td>Limit</td>
<td>20 per table by default</td>
<td>5 per table</td>
</tr>
</tbody></table>
</div>
<p>If a provisioned GSI has too little write capacity, writes to the <strong>table</strong> are throttled too. <strong>Project</strong> into the index only the attributes the query returns.</p>
<h2 id="consistency">Consistency</h2>
<p>Reads are <strong>eventually consistent</strong> by default: they may miss a write made a moment ago. Pass <code>ConsistentRead=True</code> for a <strong>strongly consistent</strong> read, which costs twice as much and works on tables and LSIs, not GSIs.</p>
<h2 id="counting-capacity">Counting Capacity</h2>
<ul>
<li>1 <strong>read unit</strong> = one strongly consistent read per second of up to <strong>4 KB</strong>, or two eventually consistent ones.</li>
<li>1 <strong>write unit</strong> = one write per second of up to <strong>1 KB</strong>.</li>
<li>Transactions cost double.</li>
</ul>
<p>Example: 100 reads per second of 6 KB items. 6 KB rounds up to 8 KB, so 2 units each: <strong>200 units</strong> for strong reads, <strong>100</strong> for eventual ones. And 50 writes per second of 1.5 KB items cost 2 units each: <strong>100 units</strong>.</p>
<p>Two modes:</p>
<ul>
<li><strong>On-demand</strong>: pay per request, for unknown or irregular traffic.</li>
<li><strong>Provisioned</strong>, with auto scaling: cheaper when the traffic is steady and predictable.</li>
</ul>
<p>Past the capacity you get <code>ProvisionedThroughputExceededException</code>; the SDK retries with backoff. If it goes on while the table has capacity to spare, suspect a hot partition.</p>
<h2 id="writing-safely">Writing Safely</h2>
<p>A <strong>conditional write</strong> checks and writes in one step. This is <strong>optimistic locking</strong>: it fails if someone changed the item since you read it.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">table.update_item(</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">    Key</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"productId"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"p7"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">},</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">    UpdateExpression</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"SET stock = stock - :one, version = version + :one"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">    ConditionExpression</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"version = :seen AND stock > :zero"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">    ExpressionAttributeValues</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">":one"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">":seen"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">12</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">":zero"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">},</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li><code>attribute_not_exists(orderId)</code> avoids overwriting an existing item: an easy idempotent create.</li>
<li><code>TransactWriteItems</code> writes up to 100 items, all or nothing.</li>
<li><code>BatchWriteItem</code> writes up to 25 items, <strong>not</strong> as a transaction. Send the <code>UnprocessedItems</code> again, with backoff.</li>
</ul>
<h2 id="ttl-streams-and-dax">TTL, Streams and DAX</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 118" width="964" style="min-width:694px" role="img" aria-label="DynamoDB Streams turns changes into events. Stream: kept 24 hours. Lambda: email, search index, totals. Write, or TTL delete → Table. Table → Stream (old and new images). Stream → Lambda (batches)"><defs><marker id="arrow-dynamodb-streams-turns-changes-into-events" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 59H276" data-d="edge" marker-end="url(#arrow-dynamodb-streams-turns-changes-into-events)"/><path d="M436 59H528" data-d="edge" marker-end="url(#arrow-dynamodb-streams-turns-changes-into-events)"/><path d="M688 59H780" data-d="edge" marker-end="url(#arrow-dynamodb-streams-turns-changes-into-events)"/><rect x="24" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="104" y="54" data-d="title">Write, or TTL</text><text x="104" y="72" data-d="title">delete</text><rect x="276" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="356" y="63" data-d="title">Table</text><rect x="528" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="608" y="55.5" data-d="title">Stream</text><text x="608" y="71.5" data-d="detail">kept 24 hours</text><rect x="780" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="860" y="48" data-d="title">Lambda</text><text x="860" y="64" data-d="detail">email, search index,</text><text x="860" y="79" data-d="detail">totals</text><text x="482" y="39" data-d="label">old and new</text><text x="482" y="52" data-d="label">images</text><text x="734" y="52" data-d="label">batches</text></svg></div><figcaption>DynamoDB Streams turns changes into events</figcaption></figure>
<ul>
<li><strong>TTL</strong> deletes expired items for free. The attribute holds a time in <strong>epoch seconds</strong>. Deletion can take a few days, so filter out expired items when you read.</li>
<li><strong>Streams</strong> record every change, in order per item, for 24 hours.</li>
<li><strong>DAX</strong> is a cache in front of DynamoDB that speaks the same API and answers in microseconds, for reads that accept eventual consistency.</li>
</ul>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>&quot;Without reading the whole table&quot; → <code>Query</code>, with a GSI if needed.</li>
<li>LSI on an existing table → impossible; use a GSI.</li>
<li>Two users overwrite each other → a condition on a version attribute.</li>
<li>Sessions that must expire → TTL.</li>
<li>Microsecond reads with few code changes → DAX.</li>
</ul>
`,headings:[{id:`keys-and-partitions`,text:`Keys and Partitions`},{id:`query-scan-and-getitem`,text:`Query, Scan and GetItem`},{id:`secondary-indexes`,text:`Secondary Indexes`},{id:`consistency`,text:`Consistency`},{id:`counting-capacity`,text:`Counting Capacity`},{id:`writing-safely`,text:`Writing Safely`},{id:`ttl-streams-and-dax`,text:`TTL, Streams and DAX`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Amazon S3 for Developers: Uploads, Presigned URLs and Events`,description:`Use Amazon S3 from code: single and multipart uploads, presigned URLs for direct browser uploads, storage classes and lifecycle rules, versioning, events that trigger Lambda, and bucket security.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-s3-for-developers/`},{title:`AWS CLI and SDKs: Credentials, Regions, Retries and Pagination`,description:`How the AWS CLI and SDKs find credentials and a region, retry throttled calls with exponential backoff and jitter, and page through long results, with code and diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-cli-and-sdks/`},{title:`AWS Developer Associate (DVA-C03) Study Guide: Domains, Services and Tips`,description:`Prepare the AWS Certified Developer – Associate exam (DVA-C03): the four domains and their weights, what changed from DVA-C02, which service answers which question, a six-week plan and exam-day tips.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-developer-associate-study-guide/`},{title:`AWS IAM Explained: Users, Roles and Policies for Developers`,description:`How AWS decides if a call is allowed: users, roles, identity and resource policies, explicit deny, STS temporary credentials and cross-account access, with diagrams and least-privilege examples.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-iam-explained/`}],relatedPages:[{title:`AWS Data Stores Quiz (DVA-C03)`,description:`Exam-style questions on DynamoDB keys, indexes and capacity, S3 uploads and lifecycle, RDS, ElastiCache, DAX and CloudFront caching.`,urlPath:`/quiz/aws-data-stores/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`SQL Quiz`,description:`Test your SQL: filtering with WHERE and HAVING, NULL, COUNT, joins, UNION, keys, indexes, and the order a query really runs in.`,urlPath:`/quiz/sql/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/amazon-dynamodb-for-developers/`,stepNumber:12,stepCount:48,stageNumber:3,stageTitle:`Data Stores`,previous:{href:`/learning-paths/aws-developer-associate/sql-vs-nosql/`,title:`SQL vs NoSQL: How to Choose a Database`},next:{href:`/learning-paths/aws-developer-associate/amazon-s3-for-developers/`,title:`Amazon S3 for Developers: Uploads, Presigned URLs and Events`}}]})})}));