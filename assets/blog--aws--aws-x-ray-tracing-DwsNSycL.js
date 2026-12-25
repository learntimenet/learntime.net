import{A as e,t}from"./LoaderHider-DmUubmjU.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-BaVCBY7n.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Tracing With AWS X-Ray: Find the Slow Call`,description:`Follow one request through API Gateway, Lambda and DynamoDB with AWS X-Ray: segments and subsegments, annotations and metadata, sampling, the trace map, OpenTelemetry, and what to do when traces are missing.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-x-ray-tracing/`,html:`<p>A request takes four seconds. It goes through API Gateway, two Lambda functions, DynamoDB and a payment provider. Each has its own logs, and each says it&#39;s fine. A <strong>trace</strong> follows that one request everywhere and shows you where the four seconds went.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 309" width="964" style="min-width:694px" role="img" aria-label="One trace: 4.0 seconds, and one guilty call. API Gateway: 4.0 s. Lambda checkout: 3.9 s. DynamoDB: 0.02 s. Payment provider: 3.7 s. API Gateway → Lambda checkout. Lambda checkout → DynamoDB. Lambda checkout → Payment provider"><defs><marker id="arrow-one-trace-4-0-seconds-and-one-guilty-call" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M482 79V127" data-d="edge" marker-end="url(#arrow-one-trace-4-0-seconds-and-one-guilty-call)"/><path d="M104 182V230" data-d="edge" marker-end="url(#arrow-one-trace-4-0-seconds-and-one-guilty-call)"/><path d="M608 182V230" data-d="edge" marker-end="url(#arrow-one-trace-4-0-seconds-and-one-guilty-call)"/><rect x="24" y="24" width="916" height="55" rx="12" data-d="box" data-tone="plain"/><text x="482" y="48" data-d="title">API Gateway</text><text x="482" y="64" data-d="detail">4.0 s</text><rect x="24" y="127" width="916" height="55" rx="12" data-d="box" data-tone="brand"/><text x="482" y="151" data-d="title">Lambda checkout</text><text x="482" y="167" data-d="detail">3.9 s</text><rect x="24" y="230" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="254" data-d="title">DynamoDB</text><text x="104" y="270" data-d="detail">0.02 s</text><rect x="276" y="230" width="664" height="55" rx="12" data-d="box" data-tone="coral"/><text x="608" y="254" data-d="title">Payment provider</text><text x="608" y="270" data-d="detail">3.7 s</text></svg></div><figcaption>One trace: 4.0 seconds, and one guilty call</figcaption></figure>
<h2 id="the-words">The Words</h2>
<ul>
<li>A <strong>trace</strong> is the whole journey of one request. It has an ID.</li>
<li>A <strong>segment</strong> is the work of one service.</li>
<li>A <strong>subsegment</strong> is a part of it: a call to DynamoDB, an HTTP request, or a piece of your own code.</li>
<li>The <strong>trace map</strong> draws the services and the calls between them, with their times and errors.</li>
</ul>
<p>The ID travels in an HTTP header, <code>X-Amzn-Trace-Id</code>. If a service doesn&#39;t pass it on, the trace is cut in two.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 118" width="964" style="min-width:694px" role="img" aria-label="How traces reach X-Ray. Your code: instrumented. Collector: CloudWatch agent, ADOT or daemon. Trace map: and search. Your code → Collector (segments). Collector → X-Ray (in batches). X-Ray → Trace map"><defs><marker id="arrow-how-traces-reach-x-ray" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 59H276" data-d="edge" marker-end="url(#arrow-how-traces-reach-x-ray)"/><path d="M436 59H528" data-d="edge" marker-end="url(#arrow-how-traces-reach-x-ray)"/><path d="M688 59H780" data-d="edge" marker-end="url(#arrow-how-traces-reach-x-ray)"/><rect x="24" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="104" y="55.5" data-d="title">Your code</text><text x="104" y="71.5" data-d="detail">instrumented</text><rect x="276" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="356" y="48" data-d="title">Collector</text><text x="356" y="64" data-d="detail">CloudWatch agent, ADOT</text><text x="356" y="79" data-d="detail">or daemon</text><rect x="528" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="608" y="63" data-d="title">X-Ray</text><rect x="780" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="860" y="55.5" data-d="title">Trace map</text><text x="860" y="71.5" data-d="detail">and search</text><text x="230" y="52" data-d="label">segments</text><text x="482" y="52" data-d="label">in batches</text></svg></div><figcaption>How traces reach X-Ray</figcaption></figure>
<h2 id="turning-it-on">Turning It On</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Where</th>
<th>What to do</th>
</tr>
</thead>
<tbody><tr>
<td>Lambda</td>
<td>Turn on <strong>active tracing</strong>; there&#39;s no daemon to run</td>
</tr>
<tr>
<td>API Gateway</td>
<td>Turn on tracing on the stage</td>
</tr>
<tr>
<td>ECS</td>
<td>Add the collector as a <strong>sidecar</strong> container in the task</td>
</tr>
<tr>
<td>EC2</td>
<td>Run the collector as a service on the machine</td>
</tr>
</tbody></table>
</div>
<p>Everywhere, the role needs <code>xray:PutTraceSegments</code> and <code>xray:PutTelemetryRecords</code> (the managed policy <code>AWSXRayDaemonWriteAccess</code> has both).</p>
<p>In SAM, one line does it: <code>Tracing: Active</code>. To see calls to AWS and your own steps, add a library. With Powertools for Python:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> aws_lambda_powertools </span><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Tracer</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">tracer </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Tracer(</span><span style="color:#953800;--shiki-dark:#FFA657">service</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"checkout"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#8250DF;--shiki-dark:#D2A8FF">@tracer.capture_method</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> charge</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(order):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    tracer.put_annotation(</span><span style="color:#953800;--shiki-dark:#FFA657">key</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"customerId"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">value</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">order[</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"customerId"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">])</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    tracer.put_metadata(</span><span style="color:#953800;--shiki-dark:#FFA657">key</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"cart"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">value</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">order[</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"items"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">])</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> call_payment_provider(order)</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#8250DF;--shiki-dark:#D2A8FF">@tracer.capture_lambda_handler</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> handler</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(event, context):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> charge(event[</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"order"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">])</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h3 id="x-ray-sdk-or-opentelemetry">X-Ray SDK or OpenTelemetry?</h3>
<p>The X-Ray SDKs and daemon have been in <strong>maintenance mode since February 2026</strong>: they still work, but only get security fixes. For new code, AWS recommends <strong>OpenTelemetry</strong>, an open standard, with the <strong>AWS Distro for OpenTelemetry</strong> (ADOT). The X-Ray <em>service</em> continues, and shows traces from both. Exam questions may still use the older words, so know them.</p>
<h2 id="annotations-or-metadata">Annotations or Metadata?</h2>
<p>This question comes up often:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Annotations</th>
<th>Metadata</th>
</tr>
</thead>
<tbody><tr>
<td>Indexed</td>
<td><strong>Yes</strong>: you can search them</td>
<td>No</td>
</tr>
<tr>
<td>Content</td>
<td>Text, number, true or false</td>
<td>Any object</td>
</tr>
<tr>
<td>Example</td>
<td><code>customerId</code>, <code>plan</code>, <code>country</code></td>
<td>The whole cart, a response</td>
</tr>
</tbody></table>
</div>
<p>With an annotation, you can ask for the slow requests of one customer:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>annotation[customerId] = "c42" AND responsetime > 2</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Other useful filters: <code>error = true</code> (4xx), <code>fault = true</code> (5xx), <code>throttle = true</code> (429).</p>
<h2 id="sampling">Sampling</h2>
<p>Recording every request would be slow and expensive. By default, X-Ray keeps the <strong>first request each second, and 5% of the others</strong>. You can write rules in the console, without a deployment:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 309" width="712" style="min-width:513px" role="img" aria-label="Sampling rules: keep more of what matters. POST /pay: keep 100%. GET /health: keep 0%. The rest: 1 per second + 5%. Requests → POST /pay. Requests → GET /health. Requests → The rest. POST /pay → X-Ray. The rest → X-Ray"><defs><marker id="arrow-sampling-rules-keep-more-of-what-matters" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-sampling-rules-keep-more-of-what-matters)"/><path d="M184 154.5H276" data-d="edge" marker-end="url(#arrow-sampling-rules-keep-more-of-what-matters)"/><path d="M184 257.5H276" data-d="edge" marker-end="url(#arrow-sampling-rules-keep-more-of-what-matters)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-sampling-rules-keep-more-of-what-matters)"/><path d="M436 257.5H528" data-d="edge" marker-end="url(#arrow-sampling-rules-keep-more-of-what-matters)"/><rect x="24" y="24" width="160" height="261" rx="12" data-d="box" data-tone="plain"/><text x="104" y="158.5" data-d="title">Requests</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">POST /pay</text><text x="356" y="64" data-d="detail">keep 100%</text><rect x="276" y="127" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="356" y="151" data-d="title">GET /health</text><text x="356" y="167" data-d="detail">keep 0%</text><rect x="276" y="230" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="356" y="254" data-d="title">The rest</text><text x="356" y="270" data-d="detail">1 per second + 5%</text><rect x="528" y="24" width="160" height="261" rx="12" data-d="box" data-tone="teal"/><text x="608" y="158.5" data-d="title">X-Ray</text></svg></div><figcaption>Sampling rules: keep more of what matters</figcaption></figure>
<p>So if one precise request isn&#39;t there, it was probably not sampled. Its logs are complete, though: put the trace ID in them to go from one to the other.</p>
<h2 id="reading-a-trace">Reading a Trace</h2>
<ol>
<li>On the trace map, find the service with errors or a high time.</li>
<li>Open a slow trace, and find the longest bar.</li>
<li>Ask why:<ul>
<li>An <code>Initialization</code> part → a cold start.</li>
<li>The same call twenty times → a loop that should be a batch.</li>
<li>A long bar with nothing inside → your own code; add a subsegment.</li>
<li>Calls one after the other → could they run together?</li>
</ul>
</li>
</ol>
<h2 id="when-traces-are-missing">When Traces Are Missing</h2>
<ul>
<li>Works on your laptop but not on EC2 → the instance&#39;s role has no X-Ray rights, or the collector isn&#39;t running.</li>
<li>On ECS, nothing arrives → no sidecar, or its port (UDP 2000 for the daemon) isn&#39;t open.</li>
<li>The Lambda function shows, but not DynamoDB → active tracing is on, but the SDK client isn&#39;t instrumented.</li>
</ul>
<p><strong>CloudWatch Application Signals</strong> goes further with the same data: it follows each service&#39;s response times and errors, and compares them with the goals you set.</p>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>&quot;Which service is slow?&quot; → X-Ray.</li>
<li>&quot;Search traces by customer&quot; → an <strong>annotation</strong>.</li>
<li>&quot;Keep data in the trace without searching it&quot; → metadata.</li>
<li>&quot;Too many traces, too expensive&quot; → sampling rules.</li>
<li>&quot;Tracing on Fargate&quot; → a sidecar container.</li>
</ul>
`,headings:[{id:`the-words`,text:`The Words`},{id:`turning-it-on`,text:`Turning It On`},{id:`annotations-or-metadata`,text:`Annotations or Metadata?`},{id:`sampling`,text:`Sampling`},{id:`reading-a-trace`,text:`Reading a Trace`},{id:`when-traces-are-missing`,text:`When Traces Are Missing`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Troubleshooting AWS Applications: Error Codes, Failed Deployments and Health Checks`,description:`A method to find the root cause of a problem on AWS: read HTTP and SDK errors, tell permission from network problems, debug failed deployments and event flows, and design useful health checks.`,date:`2026-12-25`,urlPath:`/blog/aws/troubleshooting-aws-applications/`},{title:`Tuning AWS Lambda: Memory, Concurrency and Cold Starts`,description:`Make AWS Lambda functions faster and cheaper: choose the memory from measurements, calculate concurrency, use reserved and provisioned concurrency, cut cold starts with SnapStart, and reuse connections.`,date:`2026-12-25`,urlPath:`/blog/aws/tuning-aws-lambda/`},{title:`AI-Assisted Development on AWS: Code, Tests, Pipelines and Troubleshooting`,description:`Where AI tools help a developer on AWS, from specs and code review to tests, pipelines and incident analysis, how to work with them safely, and what the DVA-C03 exam expects you to know.`,date:`2026-12-25`,urlPath:`/blog/aws/ai-assisted-development-on-aws/`},{title:`Amazon API Gateway Explained: REST, HTTP and WebSocket APIs`,description:`Choose between REST, HTTP and WebSocket APIs, connect them to Lambda, use stages and stage variables, protect them with authorizers and throttling, cache answers, and fix CORS, 502 and 504 errors.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-api-gateway-explained/`}],relatedPages:[{title:`AWS Troubleshooting and Optimization Quiz (DVA-C03)`,description:`Exam-style questions on CloudWatch logs, metrics and alarms, X-Ray traces, error codes, health checks, and Lambda memory, concurrency and cold starts.`,urlPath:`/quiz/aws-troubleshooting-and-optimization/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`Microservices Quiz`,description:`Test your microservices knowledge: database per service, API gateways, service discovery, circuit breakers, retries, sagas, tracing and moving away from a monolith.`,urlPath:`/quiz/microservices/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-x-ray-tracing/`,stepNumber:40,stepCount:48,stageNumber:8,stageTitle:`Troubleshooting and Optimization`,previous:{href:`/learning-paths/aws-developer-associate/amazon-cloudwatch-for-developers/`,title:`Amazon CloudWatch for Developers: Structured Logs, Custom Metrics and Alarms`},next:{href:`/learning-paths/aws-developer-associate/troubleshooting-aws-applications/`,title:`Troubleshooting AWS Applications: Error Codes, Failed Deployments and Health Checks`}}]})})}));