import{j as e,t}from"./LoaderHider-v6nYwEk9.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DzXQCTs0.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`DynamoDB, S3 and Caching Cheat Sheet (DVA-C03)`,description:`One page to review data stores for the Developer Associate exam: DynamoDB keys, indexes and capacity math, S3 uploads and storage classes, DAX, ElastiCache, RDS and CloudFront.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-data-stores-cheat-sheet/`,html:`<p>DynamoDB is the most tested store, then S3. Learn the capacity math: it gives sure points.</p>
<h2 id="keywords-and-answers">Keywords and Answers</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Without reading the whole table</td>
<td><code>Query</code>, with a <strong>GSI</strong> if needed</td>
</tr>
<tr>
<td>Throttled, with capacity to spare</td>
<td>A <strong>hot partition</strong>: a better key</td>
</tr>
<tr>
<td>Two users overwrite each other</td>
<td>A <strong>condition</strong> on a version attribute</td>
</tr>
<tr>
<td>Several items, all or nothing</td>
<td><code>TransactWriteItems</code></td>
</tr>
<tr>
<td>Sessions that must expire</td>
<td><strong>TTL</strong></td>
</tr>
<tr>
<td>Run code on each change</td>
<td><strong>DynamoDB Streams</strong> and Lambda</td>
</tr>
<tr>
<td>Microseconds, few code changes</td>
<td><strong>DAX</strong></td>
</tr>
<tr>
<td>Leaderboard, sessions, counters</td>
<td><strong>ElastiCache</strong></td>
</tr>
<tr>
<td>Upload without passing by the server</td>
<td>A <strong>presigned URL</strong></td>
</tr>
<tr>
<td>Large files on a bad network</td>
<td><strong>Multipart upload</strong></td>
</tr>
<tr>
<td>Unknown access pattern</td>
<td><strong>Intelligent-Tiering</strong></td>
</tr>
<tr>
<td>Objects deleted by mistake</td>
<td><strong>Versioning</strong></td>
</tr>
<tr>
<td>Too many connections from Lambda</td>
<td><strong>RDS Proxy</strong></td>
</tr>
<tr>
<td>Reports slow down the database</td>
<td>A <strong>read replica</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="capacity-math">Capacity Math</h2>
<p>Round each item <strong>up</strong>, then multiply.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Operation</th>
<th>One unit covers</th>
</tr>
</thead>
<tbody><tr>
<td>Strongly consistent read</td>
<td>4 KB</td>
</tr>
<tr>
<td>Eventually consistent read</td>
<td>8 KB (half the price)</td>
</tr>
<tr>
<td>Write</td>
<td>1 KB</td>
</tr>
<tr>
<td>Transaction</td>
<td>Twice the units</td>
</tr>
</tbody></table>
</div>
<p>Example: 100 reads per second of 6 KB items. 6 KB becomes 8 KB, so 2 units each: <strong>200</strong> for strong reads, <strong>100</strong> for eventual ones.</p>
<h2 id="gsi-or-lsi">GSI or LSI?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>GSI</th>
<th>LSI</th>
</tr>
</thead>
<tbody><tr>
<td>Partition key</td>
<td>Any attribute</td>
<td>The table&#39;s</td>
</tr>
<tr>
<td>When</td>
<td>At any time</td>
<td><strong>Only with the table</strong></td>
</tr>
<tr>
<td>Strong reads</td>
<td><strong>No</strong></td>
<td>Yes</td>
</tr>
<tr>
<td>Capacity</td>
<td>Its own</td>
<td>The table&#39;s</td>
</tr>
<tr>
<td>Per table</td>
<td>20 by default</td>
<td>5</td>
</tr>
</tbody></table>
</div>
<p>A GSI with too little write capacity throttles the <strong>table</strong> too.</p>
<h2 id="dynamodb-in-numbers">DynamoDB in Numbers</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Limit</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td>Item</td>
<td>400 KB</td>
</tr>
<tr>
<td>One partition</td>
<td>3,000 read units and 1,000 write units per second</td>
</tr>
<tr>
<td><code>Query</code> or <code>Scan</code> page</td>
<td>1 MB</td>
</tr>
<tr>
<td><code>BatchWriteItem</code></td>
<td>25 items, not a transaction</td>
</tr>
<tr>
<td><code>TransactWriteItems</code></td>
<td>100 items</td>
</tr>
<tr>
<td>Streams</td>
<td>Kept 24 hours</td>
</tr>
</tbody></table>
</div>
<h2 id="s3-storage-classes">S3 Storage Classes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Class</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td>Standard</td>
<td>Data read often</td>
</tr>
<tr>
<td>Intelligent-Tiering</td>
<td>Unknown or changing access</td>
</tr>
<tr>
<td>Standard-IA</td>
<td>Read rarely, needed at once</td>
</tr>
<tr>
<td>One Zone-IA</td>
<td>The same, for data you can build again</td>
</tr>
<tr>
<td>Glacier Instant Retrieval</td>
<td>Archives, read in milliseconds</td>
</tr>
<tr>
<td>Glacier Flexible Retrieval</td>
<td>Archives, read in minutes or hours</td>
</tr>
<tr>
<td>Glacier Deep Archive</td>
<td>The cheapest, read in hours</td>
</tr>
</tbody></table>
</div>
<p>A <strong>lifecycle rule</strong> moves and deletes objects with age. It also aborts uploads that never finished.</p>
<h2 id="don-t-mix-them-up">Don&#39;t Mix Them Up</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>This</th>
<th>Or that</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Read replica</strong>: speed, a little late</td>
<td><strong>Multi-AZ</strong>: availability</td>
</tr>
<tr>
<td><strong>Lazy loading</strong>: fills on a miss, can be old</td>
<td><strong>Write-through</strong>: always fresh, stores unused data</td>
</tr>
<tr>
<td><strong>Signed URL</strong>: one file</td>
<td><strong>Signed cookies</strong>: many files</td>
</tr>
<tr>
<td><strong>DAX</strong>: only DynamoDB</td>
<td><strong>ElastiCache</strong>: any data</td>
</tr>
<tr>
<td><strong>Cache policy</strong>: what is in the cache key</td>
<td><strong>Origin request policy</strong>: what the origin receives</td>
</tr>
</tbody></table>
</div>
<h2 id="last-minute-traps">Last-Minute Traps</h2>
<ul>
<li>A <code>FilterExpression</code> works <strong>after</strong> the read: you pay for what it removes.</li>
<li>TTL is in epoch <strong>seconds</strong>, and the deletion can take a few days.</li>
<li>A presigned URL stops with the <strong>credentials</strong> that signed it, even if it should last longer.</li>
<li>An upload from a browser needs <strong>CORS</strong> on the bucket.</li>
<li>A function that writes to the bucket that triggers it can loop forever.</li>
<li>A certificate for CloudFront must be in <code>us-east-1</code>.</li>
</ul>
`,headings:[{id:`keywords-and-answers`,text:`Keywords and Answers`},{id:`capacity-math`,text:`Capacity Math`},{id:`gsi-or-lsi`,text:`GSI or LSI?`},{id:`dynamodb-in-numbers`,text:`DynamoDB in Numbers`},{id:`s3-storage-classes`,text:`S3 Storage Classes`},{id:`don-t-mix-them-up`,text:`Don't Mix Them Up`},{id:`last-minute-traps`,text:`Last-Minute Traps`}],parents:[],related:[{title:`SQS, SNS, EventBridge and Kinesis Cheat Sheet (DVA-C03)`,description:`One page to review messaging for the Developer Associate exam: which service to choose, SQS timeouts and FIFO groups, Kinesis shard math, Firehose, and Standard or Express workflows.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-messaging-cheat-sheet/`},{title:`Amazon Bedrock AgentCore Explained: Running AI Agents in Production`,description:`What Amazon Bedrock AgentCore does for a developer: Runtime, Memory, Gateway, Identity, Policy and Observability, how to deploy an agent, and when a simple Bedrock call or Step Functions is enough.`,date:`2026-12-27`,urlPath:`/blog/aws/amazon-bedrock-agentcore-explained/`},{title:`Amazon Bedrock for Developers: Converse, Streaming, Tools and Knowledge Bases`,description:`Call AI models from your code with Amazon Bedrock: the Converse API, streaming, tool use, knowledge bases, throttling errors, inference profiles, caching and cost, with diagrams and exam tips.`,date:`2026-12-27`,urlPath:`/blog/aws/amazon-bedrock-for-developers/`},{title:`Athena, OpenSearch, Aurora and Amazon Quick: Search and Analytics for Developers`,description:`Pick the right AWS service to search, query and show your data: Athena for SQL on S3, OpenSearch for full-text search, Aurora for relational data, and Amazon Quick for dashboards, with diagrams.`,date:`2026-12-27`,urlPath:`/blog/aws/aws-search-and-analytics-for-developers/`}],relatedPages:[{title:`AWS Data Stores Quiz (DVA-C03)`,description:`Exam-style questions on DynamoDB keys, indexes and capacity, S3 uploads and lifecycle, RDS, ElastiCache, DAX and CloudFront caching.`,urlPath:`/quiz/aws-data-stores/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-data-stores-cheat-sheet/`,stepNumber:18,stepCount:67,stageNumber:3,stageTitle:`Data Stores`,previous:{href:`/learning-paths/aws-developer-associate/aws-caching-and-relational-databases/`,title:`RDS, ElastiCache, DAX and CloudFront: Data and Caching on AWS`},next:{href:`/learning-paths/aws-developer-associate/aws-data-stores-quiz/`,title:`AWS Data Stores Quiz (DVA-C03)`}}]})})}));