import{j as e,t}from"./LoaderHider-Bf4NJRfh.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BzYKHUFl.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`SQS, SNS, EventBridge and Kinesis Cheat Sheet (DVA-C03)`,description:`One page to review messaging for the Developer Associate exam: which service to choose, SQS timeouts and FIFO groups, Kinesis shard math, Firehose, and Standard or Express workflows.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-messaging-cheat-sheet/`,html:`<p>Most questions ask one thing: which service? Find the word that decides.</p>
<h2 id="keywords-and-answers">Keywords and Answers</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Decouple, absorb a peak</td>
<td><strong>SQS</strong></td>
</tr>
<tr>
<td>One message, many receivers</td>
<td><strong>SNS</strong>, with one SQS queue for each</td>
</tr>
<tr>
<td>React to an AWS event, route by content</td>
<td><strong>EventBridge</strong></td>
</tr>
<tr>
<td>Real time, in order, replay</td>
<td><strong>Kinesis Data Streams</strong></td>
</tr>
<tr>
<td>Load a stream into S3, no code</td>
<td><strong>Data Firehose</strong></td>
</tr>
<tr>
<td>You already use Kafka</td>
<td><strong>Amazon MSK</strong></td>
</tr>
<tr>
<td>Steps, retries, an approval</td>
<td><strong>Step Functions</strong></td>
</tr>
<tr>
<td>A task at a fixed time</td>
<td><strong>EventBridge Scheduler</strong></td>
</tr>
<tr>
<td>Replay last week&#39;s events</td>
<td>An EventBridge <strong>archive</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="sqs-sns-or-eventbridge">SQS, SNS or EventBridge?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>SQS</th>
<th>SNS</th>
<th>EventBridge</th>
</tr>
</thead>
<tbody><tr>
<td>It is</td>
<td>A queue</td>
<td>A megaphone</td>
<td>A router</td>
</tr>
<tr>
<td>Delivery</td>
<td>Consumers pull</td>
<td>Push</td>
<td>Push</td>
</tr>
<tr>
<td>Keeps messages</td>
<td>Up to 14 days</td>
<td>No</td>
<td>Only with an archive</td>
</tr>
<tr>
<td>Filters</td>
<td>No</td>
<td>Yes, per subscription</td>
<td>Yes, on any part</td>
</tr>
</tbody></table>
</div>
<h2 id="sqs-symptom-and-cure">SQS: Symptom and Cure</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptom</th>
<th>Cure</th>
</tr>
</thead>
<tbody><tr>
<td>Processed twice, the work is slow</td>
<td>A longer <strong>visibility timeout</strong></td>
</tr>
<tr>
<td>Processed twice, sometimes</td>
<td>Make the worker <strong>idempotent</strong></td>
</tr>
<tr>
<td>A bad message comes back for days</td>
<td>A <strong>dead-letter queue</strong> with <code>maxReceiveCount</code></td>
</tr>
<tr>
<td>Many empty answers</td>
<td><strong>Long polling</strong>: <code>WaitTimeSeconds</code> up to 20</td>
</tr>
<tr>
<td>Messages after a bug fix</td>
<td><strong>Redrive</strong> from the DLQ</td>
</tr>
<tr>
<td>FIFO is slow</td>
<td>More <strong>message group IDs</strong></td>
</tr>
<tr>
<td>The payload is too big</td>
<td>Put it in S3, and send its key</td>
</tr>
</tbody></table>
</div>
<h2 id="sqs-in-numbers">SQS in Numbers</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Setting</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td>Visibility timeout</td>
<td>30 s by default, 12 h at most</td>
</tr>
<tr>
<td>Retention</td>
<td>4 days by default, <strong>14 days</strong> at most</td>
</tr>
<tr>
<td>Delay queue</td>
<td>15 min at most</td>
</tr>
<tr>
<td>Batch</td>
<td>10 messages</td>
</tr>
<tr>
<td>Message size</td>
<td>1 MiB (256 KB until 2025)</td>
</tr>
<tr>
<td>FIFO</td>
<td>300 calls per second, 3,000 messages with batches</td>
</tr>
<tr>
<td>FIFO duplicates</td>
<td>Removed for 5 min</td>
</tr>
</tbody></table>
</div>
<h2 id="kinesis-how-many-shards">Kinesis: How Many Shards?</h2>
<p>One shard takes <strong>1 MB or 1,000 records</strong> per second in, and gives <strong>2 MB</strong> per second out.</p>
<p>Count both ways, and take the larger. 3,000 records per second of 0.5 KB: 1.5 MB needs 2 shards, 3,000 records need <strong>3</strong>. Answer: 3.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptom</th>
<th>Cure</th>
</tr>
</thead>
<tbody><tr>
<td>One shard is throttled</td>
<td>A better <strong>partition key</strong></td>
</tr>
<tr>
<td>Several consumers are slow</td>
<td><strong>Enhanced fan-out</strong></td>
</tr>
<tr>
<td><code>IteratorAge</code> rises</td>
<td>More shards, or a faster consumer</td>
</tr>
<tr>
<td>Capacity is hard to guess</td>
<td><strong>On-demand</strong> mode</td>
</tr>
</tbody></table>
</div>
<p>Records stay 24 hours by default, and up to 365 days.</p>
<h2 id="standard-or-express-workflow">Standard or Express Workflow?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Standard</th>
<th>Express</th>
</tr>
</thead>
<tbody><tr>
<td>Longest run</td>
<td><strong>1 year</strong></td>
<td><strong>5 minutes</strong></td>
</tr>
<tr>
<td>Each step runs</td>
<td>Exactly once</td>
<td>At least once (asynchronous)</td>
</tr>
<tr>
<td>Price</td>
<td>Per transition</td>
<td>Per run, time and memory</td>
</tr>
<tr>
<td>For</td>
<td>Orders, approvals</td>
<td>Many short events</td>
</tr>
</tbody></table>
</div>
<div data-table-scroll><table>
<thead>
<tr>
<th>Need</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td>Wait for a person</td>
<td><code>.waitForTaskToken</code></td>
</tr>
<tr>
<td>Wait for a job to finish</td>
<td><code>.sync</code></td>
</tr>
<tr>
<td>An error that passes</td>
<td><code>Retry</code></td>
</tr>
<tr>
<td>Undo the previous steps</td>
<td><code>Catch</code>, then compensating steps</td>
</tr>
<tr>
<td>The same steps for a list</td>
<td><code>Map</code></td>
</tr>
</tbody></table>
</div>
<h2 id="last-minute-traps">Last-Minute Traps</h2>
<ul>
<li>Each queue behind SNS needs a <strong>resource policy</strong> that allows the topic.</li>
<li>A FIFO queue&#39;s name ends in <strong><code>.fifo</code></strong>.</li>
<li>Firehose is <strong>near</strong> real time, and can&#39;t replay.</li>
<li>More KCL workers than shards is useless.</li>
<li>Lambda receives Kinesis data in <strong>Base64</strong>.</li>
</ul>
`,headings:[{id:`keywords-and-answers`,text:`Keywords and Answers`},{id:`sqs-sns-or-eventbridge`,text:`SQS, SNS or EventBridge?`},{id:`sqs-symptom-and-cure`,text:`SQS: Symptom and Cure`},{id:`sqs-in-numbers`,text:`SQS in Numbers`},{id:`kinesis-how-many-shards`,text:`Kinesis: How Many Shards?`},{id:`standard-or-express-workflow`,text:`Standard or Express Workflow?`},{id:`last-minute-traps`,text:`Last-Minute Traps`}],parents:[],related:[{title:`Amazon Bedrock AgentCore Explained: Running AI Agents in Production`,description:`What Amazon Bedrock AgentCore does for a developer: Runtime, Memory, Gateway, Identity, Policy and Observability, how to deploy an agent, and when a simple Bedrock call or Step Functions is enough.`,date:`2026-12-27`,urlPath:`/blog/aws/amazon-bedrock-agentcore-explained/`},{title:`Amazon Bedrock for Developers: Converse, Streaming, Tools and Knowledge Bases`,description:`Call AI models from your code with Amazon Bedrock: the Converse API, streaming, tool use, knowledge bases, throttling errors, inference profiles, caching and cost, with diagrams and exam tips.`,date:`2026-12-27`,urlPath:`/blog/aws/amazon-bedrock-for-developers/`},{title:`Athena, OpenSearch, Aurora and Amazon Quick: Search and Analytics for Developers`,description:`Pick the right AWS service to search, query and show your data: Athena for SQL on S3, OpenSearch for full-text search, Aurora for relational data, and Amazon Quick for dashboards, with diagrams.`,date:`2026-12-27`,urlPath:`/blog/aws/aws-search-and-analytics-for-developers/`},{title:`AWS Networking for Developers: VPC, Load Balancers, Route 53, PrivateLink and WAF`,description:`The AWS networking a developer needs: public and private subnets, security groups, NAT and VPC endpoints, load balancers and their errors, Route 53 records, CloudFront and WAF, with diagrams.`,date:`2026-12-27`,urlPath:`/blog/aws/aws-networking-for-developers/`}],relatedPages:[{title:`AWS Messaging and Events Quiz (DVA-C03)`,description:`Exam-style questions on SQS, SNS, EventBridge, Kinesis, Firehose and Step Functions: which service to choose, and how to handle failures and duplicates.`,urlPath:`/quiz/aws-messaging/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-messaging-cheat-sheet/`,stepNumber:30,stepCount:69,stageNumber:5,stageTitle:`Messaging and Event-Driven Apps`,previous:{href:`/learning-paths/aws-developer-associate/idempotent-order-api/`,title:`Design an Order API That Saves Once and Emails Once`},next:{href:`/learning-paths/aws-developer-associate/aws-messaging-quiz/`,title:`AWS Messaging and Events Quiz (DVA-C03)`}}]})})}));