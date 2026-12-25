import{A as e,t}from"./LoaderHider-DmUubmjU.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-BaVCBY7n.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Amazon CloudWatch for Developers: Structured Logs, Custom Metrics and Alarms`,description:`Write JSON logs you can search with Logs Insights, publish custom metrics with the embedded metric format, choose good alarms, and know the Lambda, SQS, API Gateway and DynamoDB metrics that matter.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-cloudwatch-for-developers/`,html:`<p>A customer writes: &quot;I couldn&#39;t pay yesterday around 6 pm.&quot; Can you find their request? Do you know how many others had the same problem? Did anyone get an alert? Those are three different questions, for three tools: <strong>logs, metrics and alarms</strong>.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 206" width="964" style="min-width:694px" role="img" aria-label="From your code to an alert. Logs: what happened?. Metrics: how many, how fast?. Logs Insights: search. Alarm: too many errors?. SNS: email, chat, on call. Your app → Logs. Your app → Metrics. Logs → Logs Insights. Metrics → Alarm. Alarm → SNS"><defs><marker id="arrow-from-your-code-to-an-alert" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-from-your-code-to-an-alert)"/><path d="M184 154.5H276" data-d="edge" marker-end="url(#arrow-from-your-code-to-an-alert)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-from-your-code-to-an-alert)"/><path d="M436 154.5H528" data-d="edge" marker-end="url(#arrow-from-your-code-to-an-alert)"/><path d="M688 154.5H780" data-d="edge" marker-end="url(#arrow-from-your-code-to-an-alert)"/><rect x="24" y="24" width="160" height="158" rx="12" data-d="box" data-tone="plain"/><text x="104" y="107" data-d="title">Your app</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Logs</text><text x="356" y="64" data-d="detail">what happened?</text><rect x="276" y="127" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="151" data-d="title">Metrics</text><text x="356" y="167" data-d="detail">how many, how fast?</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="48" data-d="title">Logs Insights</text><text x="608" y="64" data-d="detail">search</text><rect x="528" y="127" width="160" height="55" rx="12" data-d="box" data-tone="coral"/><text x="608" y="151" data-d="title">Alarm</text><text x="608" y="167" data-d="detail">too many errors?</text><rect x="780" y="127" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="860" y="151" data-d="title">SNS</text><text x="860" y="167" data-d="detail">email, chat, on call</text></svg></div><figcaption>From your code to an alert</figcaption></figure>
<p><strong>Traces</strong>, the fourth tool, show where one request spent its time. That&#39;s X-Ray&#39;s job.</p>
<h2 id="logs-you-can-search">Logs You Can Search</h2>
<p><code>print(&quot;payment failed&quot;)</code> helps nobody. Write one JSON object per line, with the IDs you&#39;ll search for:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> json</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> logging</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">logger </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> logging.getLogger()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">logger.setLevel(logging.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">INFO</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> log</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(level, message, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">**</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">fields):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    logger.log(level, json.dumps({</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"message"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: message, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">**</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">fields}))</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> handler</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(event, context):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    log(</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        logging.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">ERROR</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">        "payment failed"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">        requestId</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">context.aws_request_id,</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">        orderId</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">        reason</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"card_declined"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">        durationMs</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF">312</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    )</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The library <strong>Powertools for AWS Lambda</strong> does this better in one line, and Lambda has a JSON log format setting. Never log passwords, tokens or card numbers.</p>
<p>Logs live in <strong>log groups</strong> (one per function), made of <strong>log streams</strong>. By default, a group keeps its logs <strong>forever</strong>, and you pay for them: set a <strong>retention</strong>. A Lambda function needs <code>logs:CreateLogStream</code> and <code>logs:PutLogEvents</code> in its role. If there are no logs at all, look there first.</p>
<h3 id="logs-insights">Logs Insights</h3>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>fields @timestamp, orderId, reason, durationMs</span></span>
<span class="line"><span>| filter message = "payment failed"</span></span>
<span class="line"><span>| stats count(*) as failures by reason</span></span>
<span class="line"><span>| sort failures desc</span></span>
<span class="line"><span>| limit 20</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>It finds the JSON fields by itself. For Lambda, <code>@duration</code>, <code>@maxMemoryUsed</code> and <code>@initDuration</code> are ready to use: the last one gives you the cold starts.</p>
<p>To send logs elsewhere as they arrive, use a <strong>subscription filter</strong> to Lambda, Kinesis or Firehose.</p>
<h2 id="metrics">Metrics</h2>
<p>A metric has a <strong>namespace</strong>, a name, and <strong>dimensions</strong> that split it, such as <code>Service=checkout</code>. These come for free, and you should know them:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Service</th>
<th>Metric</th>
<th>It tells you</th>
</tr>
</thead>
<tbody><tr>
<td>Lambda</td>
<td><code>Errors</code>, <code>Duration</code></td>
<td>Failures; how close you are to the timeout</td>
</tr>
<tr>
<td>Lambda</td>
<td><code>Throttles</code>, <code>ConcurrentExecutions</code></td>
<td>You reached a concurrency limit</td>
</tr>
<tr>
<td>Lambda</td>
<td><code>IteratorAge</code></td>
<td>How late you read a stream</td>
</tr>
<tr>
<td>API Gateway</td>
<td><code>4XXError</code>, <code>5XXError</code></td>
<td>Clients&#39; mistakes; your own</td>
</tr>
<tr>
<td>API Gateway</td>
<td><code>Latency</code>, <code>IntegrationLatency</code></td>
<td>Total time; the backend&#39;s part</td>
</tr>
<tr>
<td>SQS</td>
<td><code>ApproximateAgeOfOldestMessage</code></td>
<td>Consumers are too slow</td>
</tr>
<tr>
<td>DynamoDB</td>
<td><code>ThrottledRequests</code></td>
<td>Too little capacity, or a hot partition</td>
</tr>
</tbody></table>
</div>
<p><strong>EC2 doesn&#39;t send its memory or disk use</strong>: CloudWatch can&#39;t see inside the server. Install the <strong>CloudWatch agent</strong> for them.</p>
<h3 id="your-own-metrics">Your Own Metrics</h3>
<p>&quot;Orders per minute&quot; is worth more than a CPU chart. There are three ways to send it:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 460 327" width="460" style="min-width:331px" role="img" aria-label="Three ways to publish a custom metric. PutMetricData: an API call. Embedded metric format: JSON in a log line. Metric filter: counts words in logs. PutMetricData → CloudWatch metric. Embedded metric format → CloudWatch metric. Metric filter → CloudWatch metric"><defs><marker id="arrow-three-ways-to-publish-a-custom-metric" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H230V163.5H276" data-d="edge" marker-end="url(#arrow-three-ways-to-publish-a-custom-metric)"/><path d="M184 163.5H276" data-d="edge" marker-end="url(#arrow-three-ways-to-publish-a-custom-metric)"/><path d="M184 275.5H230V163.5H276" data-d="edge" marker-end="url(#arrow-three-ways-to-publish-a-custom-metric)"/><rect x="24" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">PutMetricData</text><text x="104" y="64" data-d="detail">an API call</text><rect x="24" y="127" width="160" height="73" rx="12" data-d="box" data-tone="teal"/><text x="104" y="151" data-d="title">Embedded metric</text><text x="104" y="169" data-d="title">format</text><text x="104" y="185" data-d="detail">JSON in a log line</text><rect x="24" y="248" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="272" data-d="title">Metric filter</text><text x="104" y="288" data-d="detail">counts words in logs</text><rect x="276" y="127" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="356" y="167.5" data-d="title">CloudWatch metric</text></svg></div><figcaption>Three ways to publish a custom metric</figcaption></figure>
<ul>
<li><strong><code>PutMetricData</code></strong>: simple, but each call takes time in your function.</li>
<li><strong>Embedded metric format</strong> (EMF): you write a log line in a special JSON, and CloudWatch makes the metric from it. No call, no waiting: the best choice in Lambda.</li>
<li><strong>Metric filter</strong>: makes a metric from logs you can&#39;t change. It counts only from the day you create it.</li>
</ul>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "_aws"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "Timestamp"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1798156800000</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "CloudWatchMetrics"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        "Namespace"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Shop"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        "Dimensions"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [[</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Service"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        "Metrics"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [{ </span><span style="color:#116329;--shiki-dark:#7EE787">"Name"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"OrdersPlaced"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"Unit"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Count"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    ]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  },</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "Service"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"checkout"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "OrdersPlaced"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "orderId"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Don&#39;t use an order ID as a <strong>dimension</strong>: each new value creates a new metric that you pay for. Here it&#39;s only a field of the log.</p>
<p>Custom metrics have a resolution of one minute. For one second, use <strong>high resolution</strong> (<code>StorageResolution</code> of 1).</p>
<h2 id="alarms">Alarms</h2>
<p>An alarm compares a metric with a limit and is in one of three states: <code>OK</code>, <code>ALARM</code> or <code>INSUFFICIENT_DATA</code>. It can notify an SNS topic, scale servers or start a rollback.</p>
<ul>
<li>Ask for <strong>several periods</strong>, such as 3 of the last 5 minutes, so that one bad minute wakes nobody.</li>
<li>Alarm on a <strong>rate</strong> with metric math: <code>errors / invocations * 100</code>. Ten errors in a million calls are fine; ten in twenty aren&#39;t.</li>
<li>For response times, use <strong>percentiles</strong>: with <code>p99</code> you see what the average hides.</li>
<li>When traffic changes with the hour, <strong>anomaly detection</strong> learns the usual range.</li>
<li>A <strong>composite alarm</strong> joins several alarms, so one problem sends one message.</li>
<li>Decide what <strong>missing data</strong> means. For an app with no traffic at night, treat it as <code>notBreaching</code>.</li>
</ul>
<p><strong>Synthetics canaries</strong> call your site on a schedule like a user would, and find the problem before your users do.</p>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>&quot;Memory of an EC2 instance&quot; → CloudWatch agent.</li>
<li>&quot;Custom metrics from Lambda without slowing it down&quot; → EMF.</li>
<li>&quot;Alert on a word in the logs&quot; → metric filter, then an alarm.</li>
<li>&quot;Search the logs of the last hour&quot; → Logs Insights.</li>
<li>&quot;Who deleted the bucket?&quot; → <strong>CloudTrail</strong>, not CloudWatch.</li>
<li>&quot;Logs cost too much&quot; → a retention period.</li>
</ul>
`,headings:[{id:`logs-you-can-search`,text:`Logs You Can Search`},{id:`metrics`,text:`Metrics`},{id:`alarms`,text:`Alarms`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Amazon Cognito Explained: User Pools and Identity Pools`,description:`The difference between Cognito user pools and identity pools, the three tokens, protecting an API Gateway API, federation with Google or SAML, and giving signed-in users temporary AWS credentials.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-cognito-explained/`},{title:`Amazon DynamoDB for Developers: Keys, Indexes, Queries and Capacity`,description:`Design DynamoDB keys that spread the load, choose between GSI and LSI, query instead of scan, compute read and write capacity, and use conditional writes, transactions, TTL and streams, with diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-dynamodb-for-developers/`},{title:`Amazon S3 for Developers: Uploads, Presigned URLs and Events`,description:`Use Amazon S3 from code: single and multipart uploads, presigned URLs for direct browser uploads, storage classes and lifecycle rules, versioning, events that trigger Lambda, and bucket security.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-s3-for-developers/`},{title:`AWS CLI and SDKs: Credentials, Regions, Retries and Pagination`,description:`How the AWS CLI and SDKs find credentials and a region, retry throttled calls with exponential backoff and jitter, and page through long results, with code and diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-cli-and-sdks/`}],relatedPages:[{title:`AWS Troubleshooting and Optimization Quiz (DVA-C03)`,description:`Exam-style questions on CloudWatch logs, metrics and alarms, X-Ray traces, error codes, health checks, and Lambda memory, concurrency and cold starts.`,urlPath:`/quiz/aws-troubleshooting-and-optimization/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`JSON Formatter`,description:`Format, validate and minify JSON online for free. See the line and column of any error, pick the indentation and sort keys. Runs in your browser.`,urlPath:`/tools/json-formatter/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/amazon-cloudwatch-for-developers/`,stepNumber:39,stepCount:48,stageNumber:8,stageTitle:`Troubleshooting and Optimization`,previous:{href:`/learning-paths/aws-developer-associate/aws-cicd-quiz/`,title:`AWS CI/CD and Deployment Quiz (DVA-C03)`},next:{href:`/learning-paths/aws-developer-associate/aws-x-ray-tracing/`,title:`Tracing With AWS X-Ray: Find the Slow Call`}}]})})}));