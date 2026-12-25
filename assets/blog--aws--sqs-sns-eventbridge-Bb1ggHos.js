import{A as e,t}from"./LoaderHider-DmUubmjU.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-BaVCBY7n.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`SQS, SNS and EventBridge: Choosing the Right AWS Messaging Service`,description:`Choose between SQS, SNS and EventBridge: standard and FIFO queues, visibility timeout, long polling, dead-letter queues, fan-out, message filtering, event rules, archives and the scheduler, with diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/sqs-sns-eventbridge/`,html:`<p>An order is placed. Billing, the warehouse and the email service must know. If the order service calls all three and one is down, the order fails. AWS has three services to break that link, and they do different jobs.</p>
<h2 id="which-one">Which One?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>SQS</th>
<th>SNS</th>
<th>EventBridge</th>
</tr>
</thead>
<tbody><tr>
<td>In one word</td>
<td>A <strong>queue</strong></td>
<td>A <strong>megaphone</strong></td>
<td>A <strong>router</strong></td>
</tr>
<tr>
<td>Who gets a message</td>
<td>One consumer</td>
<td>Every subscriber</td>
<td>The targets of each matching rule</td>
</tr>
<tr>
<td>Delivery</td>
<td>Consumers <strong>pull</strong></td>
<td><strong>Push</strong></td>
<td><strong>Push</strong></td>
</tr>
<tr>
<td>Keeps messages</td>
<td>Up to 14 days</td>
<td>No</td>
<td>Only with an archive</td>
</tr>
<tr>
<td>Filtering</td>
<td>No</td>
<td>By attributes or body</td>
<td>By any part of the event</td>
</tr>
<tr>
<td>Typical use</td>
<td>Work to do, at your pace</td>
<td>Same message to many, fast</td>
<td>Events from AWS, SaaS and your own apps</td>
</tr>
</tbody></table>
</div>
<h2 id="sqs-work-to-do">SQS: Work to Do</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 221" width="712" style="min-width:513px" role="img" aria-label="The life of an SQS message. Queue: keeps it up to 14 days. Dead-letter queue: after maxReceiveCount tries. Producer → Queue (send). Queue → Worker (receive). Worker → Queue (delete when done). Queue → Dead-letter queue (keeps failing)"><defs><marker id="arrow-the-life-of-an-sqs-message" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-the-life-of-an-sqs-message)"/><path d="M436 43.5H528" data-d="edge" marker-end="url(#arrow-the-life-of-an-sqs-message)"/><path d="M528 59.5H436" data-d="edge" marker-end="url(#arrow-the-life-of-an-sqs-message)"/><path d="M356 79V127" data-d="edge" marker-end="url(#arrow-the-life-of-an-sqs-message)"/><rect x="24" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="55.5" data-d="title">Producer</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Queue</text><text x="356" y="64" data-d="detail">keeps it up to 14 days</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="55.5" data-d="title">Worker</text><rect x="276" y="127" width="160" height="70" rx="12" data-d="box" data-tone="coral"/><text x="356" y="151" data-d="title">Dead-letter queue</text><text x="356" y="167" data-d="detail">after maxReceiveCount</text><text x="356" y="182" data-d="detail">tries</text><text x="230" y="44.5" data-d="label">send</text><text x="482" y="36.5" data-d="label">receive</text><text x="482" y="74.5" data-d="label">delete when</text><text x="482" y="87.5" data-d="label">done</text><text x="363" y="107" data-d="label-start">keeps failing</text></svg></div><figcaption>The life of an SQS message</figcaption></figure>
<p>When a worker receives a message, the message isn&#39;t removed. It becomes invisible for the <strong>visibility timeout</strong>, 30 seconds by default. If the worker deletes it in time, it&#39;s done. If the worker crashes, the message comes back and another one takes it.</p>
<ul>
<li>Processing takes longer than the timeout → the message is processed <strong>twice</strong>. Raise the timeout, or call <code>ChangeMessageVisibility</code> while you work.</li>
<li><strong>Long polling</strong> (<code>WaitTimeSeconds</code> up to 20) waits for a message instead of returning empty. Fewer calls, lower bill.</li>
<li>A <strong>delay queue</strong> hides new messages for up to 15 minutes.</li>
<li>A message can hold up to 1 MiB (256 KB until 2025). For more, store the payload in S3 and send its key.</li>
<li>After fixing the bug, a <strong>redrive</strong> sends the messages of the dead-letter queue back to the source.</li>
</ul>
<h3 id="standard-or-fifo">Standard or FIFO?</h3>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Standard</th>
<th>FIFO</th>
</tr>
</thead>
<tbody><tr>
<td>Order</td>
<td>Best effort</td>
<td>Strict, inside a <strong>message group</strong></td>
</tr>
<tr>
<td>Duplicates</td>
<td>Possible</td>
<td>Removed within 5 minutes, by <strong>deduplication ID</strong></td>
</tr>
<tr>
<td>Throughput</td>
<td>Nearly unlimited</td>
<td>300 calls per second, 3,000 messages with batches; more in high-throughput mode</td>
</tr>
<tr>
<td>Name</td>
<td>Any</td>
<td>Must end in <code>.fifo</code></td>
</tr>
</tbody></table>
</div>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 221" width="712" style="min-width:513px" role="img" aria-label="In a FIFO queue, order is kept per message group. Group customer-1: paid, shipped, delivered. Group customer-2: paid, cancelled. orders.fifo → Group customer-1. orders.fifo → Group customer-2. Group customer-1 → Worker 1 (in order). Group customer-2 → Worker 2 (in order)"><defs><marker id="arrow-in-a-fifo-queue-order-is-kept-per-message-group" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 59H276" data-d="edge" marker-end="url(#arrow-in-a-fifo-queue-order-is-kept-per-message-group)"/><path d="M184 169.5H276" data-d="edge" marker-end="url(#arrow-in-a-fifo-queue-order-is-kept-per-message-group)"/><path d="M436 59H528" data-d="edge" marker-end="url(#arrow-in-a-fifo-queue-order-is-kept-per-message-group)"/><path d="M436 169.5H528" data-d="edge" marker-end="url(#arrow-in-a-fifo-queue-order-is-kept-per-message-group)"/><rect x="24" y="24" width="160" height="173" rx="12" data-d="box" data-tone="brand"/><text x="104" y="114.5" data-d="title">orders.fifo</text><rect x="276" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="356" y="48" data-d="title">Group customer-1</text><text x="356" y="64" data-d="detail">paid, shipped,</text><text x="356" y="79" data-d="detail">delivered</text><rect x="276" y="142" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="356" y="166" data-d="title">Group customer-2</text><text x="356" y="182" data-d="detail">paid, cancelled</text><rect x="528" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="608" y="63" data-d="title">Worker 1</text><rect x="528" y="142" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="608" y="173.5" data-d="title">Worker 2</text><text x="482" y="52" data-d="label">in order</text><text x="482" y="162.5" data-d="label">in order</text></svg></div><figcaption>In a FIFO queue, order is kept per message group</figcaption></figure>
<p>Use the customer or order ID as the <strong>message group ID</strong>: each customer&#39;s events stay in order, and different customers are handled in parallel. One group for everything means one worker at a time.</p>
<h2 id="sns-tell-everyone">SNS: Tell Everyone</h2>
<p>You publish once to a <strong>topic</strong>, and SNS pushes to all its subscribers: SQS, Lambda, HTTPS, email, SMS, mobile push. The classic pattern is <strong>fan-out</strong>, SNS in front of several queues:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 287" width="712" style="min-width:513px" role="img" aria-label="Fan-out: one topic, one queue per service. SNS topic: order-placed. Order service → SNS topic (publish once). SNS topic → SQS billing. SNS topic → SQS warehouse. SNS topic → SQS email"><defs><marker id="arrow-fan-out-one-topic-one-queue-per-service" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 143.5H276" data-d="edge" marker-end="url(#arrow-fan-out-one-topic-one-queue-per-service)"/><path d="M436 143.5H482V46H528" data-d="edge" marker-end="url(#arrow-fan-out-one-topic-one-queue-per-service)"/><path d="M436 143.5H528" data-d="edge" marker-end="url(#arrow-fan-out-one-topic-one-queue-per-service)"/><path d="M436 143.5H482V241H528" data-d="edge" marker-end="url(#arrow-fan-out-one-topic-one-queue-per-service)"/><rect x="24" y="116" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="147.5" data-d="title">Order service</text><rect x="276" y="116" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="140" data-d="title">SNS topic</text><text x="356" y="156" data-d="detail">order-placed</text><rect x="528" y="24" width="160" height="44" rx="12" data-d="box" data-tone="plain"/><text x="608" y="50" data-d="title">SQS billing</text><rect x="528" y="116" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="147.5" data-d="title">SQS warehouse</text><rect x="528" y="219" width="160" height="44" rx="12" data-d="box" data-tone="plain"/><text x="608" y="245" data-d="title">SQS email</text><text x="230" y="136.5" data-d="label">publish once</text></svg></div><figcaption>Fan-out: one topic, one queue per service</figcaption></figure>
<p>Why the queues, and not the services directly? If the warehouse is down for an hour, its queue keeps the messages, and the others notice nothing. Each queue needs a <strong>resource policy</strong> that allows the topic to send to it.</p>
<p>A <strong>filter policy</strong> on a subscription delivers only what matches, so that the service doesn&#39;t receive and drop the rest:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{ </span><span style="color:#116329;--shiki-dark:#7EE787">"country"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"FR"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"BE"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">], </span><span style="color:#116329;--shiki-dark:#7EE787">"total"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [{ </span><span style="color:#116329;--shiki-dark:#7EE787">"numeric"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">">="</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">100</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">] }] }</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="eventbridge-route-events">EventBridge: Route Events</h2>
<p>An <strong>event bus</strong> receives events, and <strong>rules</strong> match them by content and send them to targets.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 206" width="712" style="min-width:513px" role="img" aria-label="Rules on an event bus choose the targets. AWS services: EC2, S3…. Your apps: PutEvents. Event bus: rules match on content. AWS services → Event bus. Your apps → Event bus. Event bus → Lambda (rule 1). Event bus → Step Functions (rule 2)"><defs><marker id="arrow-rules-on-an-event-bus-choose-the-targets" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-rules-on-an-event-bus-choose-the-targets)"/><path d="M184 154.5H276" data-d="edge" marker-end="url(#arrow-rules-on-an-event-bus-choose-the-targets)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-rules-on-an-event-bus-choose-the-targets)"/><path d="M436 154.5H528" data-d="edge" marker-end="url(#arrow-rules-on-an-event-bus-choose-the-targets)"/><rect x="24" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">AWS services</text><text x="104" y="64" data-d="detail">EC2, S3…</text><rect x="24" y="127" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="151" data-d="title">Your apps</text><text x="104" y="167" data-d="detail">PutEvents</text><rect x="276" y="24" width="160" height="158" rx="12" data-d="box" data-tone="brand"/><text x="356" y="99.5" data-d="title">Event bus</text><text x="356" y="115.5" data-d="detail">rules match on content</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="55.5" data-d="title">Lambda</text><rect x="528" y="127" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="158.5" data-d="title">Step Functions</text><text x="482" y="44.5" data-d="label">rule 1</text><text x="482" y="147.5" data-d="label">rule 2</text></svg></div><figcaption>Rules on an event bus choose the targets</figcaption></figure>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "source"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"shop.orders"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "detail-type"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"OrderPlaced"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "detail"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: { </span><span style="color:#116329;--shiki-dark:#7EE787">"total"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [{ </span><span style="color:#116329;--shiki-dark:#7EE787">"numeric"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">">"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1000</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">] }] }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>It also gives you an <strong>archive</strong> to replay past events after a bug, a <strong>schema registry</strong> that generates code for your events, and <strong>Pipes</strong>, which connect one source to one target with a filter and an enrichment step. For cron jobs and one-time reminders, use <strong>EventBridge Scheduler</strong>.</p>
<p>EventBridge retries a failing target for up to 24 hours by default. Add a dead-letter queue to the target to keep what still fails.</p>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>Decouple and absorb bursts → SQS.</li>
<li>The same event to several systems → SNS fan-out to SQS.</li>
<li>React to an AWS event, or route by content → EventBridge.</li>
<li>Strict order, no duplicates → SQS FIFO.</li>
<li>Processed twice → visibility timeout too short, and make the consumer idempotent.</li>
<li>Replay last week&#39;s events → EventBridge archive, or a Kinesis stream.</li>
</ul>
`,headings:[{id:`which-one`,text:`Which One?`},{id:`sqs-work-to-do`,text:`SQS: Work to Do`},{id:`sns-tell-everyone`,text:`SNS: Tell Everyone`},{id:`eventbridge-route-events`,text:`EventBridge: Route Events`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Testing Applications on AWS: Mocks, Test Events and Environments`,description:`Test serverless apps at each level: unit tests with mocks, sam local with test events, integration tests in real AWS environments, API Gateway stages, and configuration with AppConfig and feature flags.`,date:`2026-12-25`,urlPath:`/blog/aws/testing-applications-on-aws/`},{title:`Tracing With AWS X-Ray: Find the Slow Call`,description:`Follow one request through API Gateway, Lambda and DynamoDB with AWS X-Ray: segments and subsegments, annotations and metadata, sampling, the trace map, OpenTelemetry, and what to do when traces are missing.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-x-ray-tracing/`},{title:`Troubleshooting AWS Applications: Error Codes, Failed Deployments and Health Checks`,description:`A method to find the root cause of a problem on AWS: read HTTP and SDK errors, tell permission from network problems, debug failed deployments and event flows, and design useful health checks.`,date:`2026-12-25`,urlPath:`/blog/aws/troubleshooting-aws-applications/`},{title:`Tuning AWS Lambda: Memory, Concurrency and Cold Starts`,description:`Make AWS Lambda functions faster and cheaper: choose the memory from measurements, calculate concurrency, use reserved and provisioned concurrency, cut cold starts with SnapStart, and reuse connections.`,date:`2026-12-25`,urlPath:`/blog/aws/tuning-aws-lambda/`}],relatedPages:[{title:`AWS Messaging and Events Quiz (DVA-C03)`,description:`Exam-style questions on SQS, SNS, EventBridge, Kinesis, Firehose and Step Functions: which service to choose, and how to handle failures and duplicates.`,urlPath:`/quiz/aws-messaging/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`Kafka and messaging interview questions`,description:`Practice Kafka and messaging interview questions on Kafka vs RabbitMQ, consumer crashes and offsets, message ordering, and idempotency, with clear answers.`,urlPath:`/interview/kafka/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/sqs-sns-eventbridge/`,stepNumber:18,stepCount:48,stageNumber:4,stageTitle:`Messaging and Event-Driven Apps`,previous:{href:`/learning-paths/aws-developer-associate/message-queues-explained/`,title:`Message Queues and Event Streaming Explained`},next:{href:`/learning-paths/aws-developer-associate/kinesis-data-streams-and-firehose/`,title:`Kinesis Data Streams and Firehose: Streaming Data on AWS`}}]})})}));