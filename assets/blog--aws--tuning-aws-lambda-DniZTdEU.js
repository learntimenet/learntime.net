import{A as e,t}from"./LoaderHider-DmUubmjU.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-BaVCBY7n.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Tuning AWS Lambda: Memory, Concurrency and Cold Starts`,description:`Make AWS Lambda functions faster and cheaper: choose the memory from measurements, calculate concurrency, use reserved and provisioned concurrency, cut cold starts with SnapStart, and reuse connections.`,date:`2026-12-25`,urlPath:`/blog/aws/tuning-aws-lambda/`,html:`<p>&quot;Give it less memory, it&#39;ll be cheaper.&quot; With Lambda, that&#39;s often wrong: less memory also means less CPU, so the function runs longer, and you pay for time. Tuning Lambda starts with measuring.</p>
<h2 id="memory-is-also-cpu">Memory Is Also CPU</h2>
<p>You choose the memory, from 128 MB to 10,240 MB, and the CPU follows: one full vCPU at <strong>1,769 MB</strong>, six at the top. The price is memory × duration.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Memory</th>
<th>Duration</th>
<th>GB-seconds per call</th>
</tr>
</thead>
<tbody><tr>
<td>128 MB</td>
<td>8.0 s</td>
<td>1.00</td>
</tr>
<tr>
<td>512 MB</td>
<td>1.9 s</td>
<td>0.95</td>
</tr>
<tr>
<td>1,024 MB</td>
<td>0.9 s</td>
<td>0.90</td>
</tr>
<tr>
<td>2,048 MB</td>
<td>0.8 s</td>
<td>1.60</td>
</tr>
</tbody></table>
</div>
<p>In this example, 1,024 MB is nine times faster than 128 MB, <strong>and</strong> cheaper. After that, the function can&#39;t use more CPU, and you pay for nothing.</p>
<ul>
<li>Work that <strong>computes</strong> (images, JSON, encryption) gains from more memory.</li>
<li>Work that <strong>waits</strong> (a call to an API) doesn&#39;t.</li>
</ul>
<p>The open source tool <strong>AWS Lambda Power Tuning</strong> runs your function with several sizes and draws the curve. <strong>AWS Compute Optimizer</strong> suggests sizes from past use. In the logs, compare <code>Max Memory Used</code> with <code>Memory Size</code>.</p>
<p>Arm processors (<strong>Graviton</strong>, <code>arm64</code>) cost less per millisecond, and fit most code without a change.</p>
<h2 id="concurrency">Concurrency</h2>
<p>Concurrency is how many copies run at the same time:</p>
<blockquote>
<p>concurrency = requests per second × average duration in seconds</p>
</blockquote>
<p>100 requests per second that last 0.5 second need <strong>50</strong> environments. If the duration goes up to 2 seconds, they need 200.</p>
<p>An account has <strong>1,000</strong> per region by default, shared by all its functions. Past the limit, calls are <strong>throttled</strong>: synchronous callers get a <code>429</code>, and asynchronous events are retried for up to six hours.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 206" width="712" style="min-width:513px" role="img" aria-label="The account's concurrency, shared between functions. 1,000 per region: the account's limit. Reserved: 200: for payments only. Unreserved: 800: all the other functions. payments: never more than 200. 1,000 per region → Reserved: 200. 1,000 per region → Unreserved: 800. Reserved: 200 → payments. Unreserved: 800 → reports, emails…"><defs><marker id="arrow-the-account-s-concurrency-shared-between-functions" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-the-account-s-concurrency-shared-between-functions)"/><path d="M184 154.5H276" data-d="edge" marker-end="url(#arrow-the-account-s-concurrency-shared-between-functions)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-the-account-s-concurrency-shared-between-functions)"/><path d="M436 154.5H528" data-d="edge" marker-end="url(#arrow-the-account-s-concurrency-shared-between-functions)"/><rect x="24" y="24" width="160" height="158" rx="12" data-d="box" data-tone="plain"/><text x="104" y="99.5" data-d="title">1,000 per region</text><text x="104" y="115.5" data-d="detail">the account's limit</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Reserved: 200</text><text x="356" y="64" data-d="detail">for payments only</text><rect x="276" y="127" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="356" y="151" data-d="title">Unreserved: 800</text><text x="356" y="167" data-d="detail">all the other functions</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="608" y="48" data-d="title">payments</text><text x="608" y="64" data-d="detail">never more than 200</text><rect x="528" y="127" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="158.5" data-d="title">reports, emails…</text></svg></div><figcaption>The account's concurrency, shared between functions</figcaption></figure>
<p>Two settings with similar names, and very different jobs:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Reserved</th>
<th>Provisioned</th>
</tr>
</thead>
<tbody><tr>
<td>What it does</td>
<td>Guarantees <strong>and limits</strong> a function&#39;s share</td>
<td>Keeps environments <strong>ready</strong>, already started</td>
</tr>
<tr>
<td>Cold starts</td>
<td>No effect</td>
<td>Removes them, up to the number you set</td>
</tr>
<tr>
<td>Price</td>
<td>Free</td>
<td>You pay while it&#39;s on</td>
</tr>
<tr>
<td>Use it to</td>
<td>Protect a small database, or an important function</td>
<td>Answer fast, always</td>
</tr>
<tr>
<td>Set on</td>
<td>The function</td>
<td>A version or an alias, never <code>$LATEST</code></td>
</tr>
</tbody></table>
</div>
<p>Reserved at <code>0</code> stops a function at once: useful in an emergency. Provisioned concurrency can follow the clock or the load with <strong>Application Auto Scaling</strong>.</p>
<h2 id="cold-starts">Cold Starts</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 118" width="964" style="min-width:694px" role="img" aria-label="What makes a cold start long, and what to do. Get the code: smaller package. Start the runtime: SnapStart, lighter language. Init code: fewer libraries, lazy loading. Get the code → Start the runtime. Start the runtime → Init code. Init code → Handler"><defs><marker id="arrow-what-makes-a-cold-start-long-and-what-to-do" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 59H276" data-d="edge" marker-end="url(#arrow-what-makes-a-cold-start-long-and-what-to-do)"/><path d="M436 59H528" data-d="edge" marker-end="url(#arrow-what-makes-a-cold-start-long-and-what-to-do)"/><path d="M688 59H780" data-d="edge" marker-end="url(#arrow-what-makes-a-cold-start-long-and-what-to-do)"/><rect x="24" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="104" y="55.5" data-d="title">Get the code</text><text x="104" y="71.5" data-d="detail">smaller package</text><rect x="276" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="356" y="48" data-d="title">Start the runtime</text><text x="356" y="64" data-d="detail">SnapStart, lighter</text><text x="356" y="79" data-d="detail">language</text><rect x="528" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="608" y="48" data-d="title">Init code</text><text x="608" y="64" data-d="detail">fewer libraries, lazy</text><text x="608" y="79" data-d="detail">loading</text><rect x="780" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="860" y="63" data-d="title">Handler</text></svg></div><figcaption>What makes a cold start long, and what to do</figcaption></figure>
<p>From the cheapest cure to the most expensive:</p>
<ol>
<li><strong>Load less.</strong> Import only the parts you need, and bundle JavaScript.</li>
<li><strong>More memory</strong> makes the init of your code faster too.</li>
<li><strong>SnapStart</strong> takes a picture of the started function and restores it. It exists for Java, and for recent Python and .NET versions. Anything unique, such as a random seed or a connection, must be made again after the restore.</li>
<li><strong>Provisioned concurrency</strong> when every request must be fast.</li>
</ol>
<p>Being in a VPC no longer adds seconds to a cold start, as it did years ago. And calling a function every five minutes to keep it warm only keeps <strong>one</strong> environment warm.</p>
<h2 id="do-less-work-per-call">Do Less Work per Call</h2>
<ul>
<li><strong>Reuse</strong> clients and connections: create them outside the handler.</li>
<li><strong>Cache</strong> configuration and secrets for a few minutes.</li>
<li><strong>Work in parallel</strong>: three independent calls of 200 ms should take 200 ms, not 600.</li>
<li><strong>Use batches</strong>: a larger SQS batch with a <strong>batching window</strong> means fewer invocations.</li>
<li><strong>Filter early</strong>: event filtering, or an SNS filter policy, so the function isn&#39;t called for nothing.</li>
<li><strong>Don&#39;t wait inside a function</strong>: let Step Functions wait.</li>
</ul>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> concurrent.futures </span><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ThreadPoolExecutor</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> boto3</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">s3 </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> boto3.client(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"s3"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># reused by warm calls</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> read</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> s3.get_object(</span><span style="color:#953800;--shiki-dark:#FFA657">Bucket</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"my-reports"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">Key</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">key)[</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Body"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">].read()</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> handler</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(event, context):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    with</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ThreadPoolExecutor(</span><span style="color:#953800;--shiki-dark:#FFA657">max_workers</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF">8</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">as</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> pool:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        files </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> list</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(pool.map(read, event[</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"keys"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]))</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"files"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(files)}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="don-t-break-what-comes-after">Don&#39;t Break What Comes After</h2>
<p>Lambda grows quickly; your database doesn&#39;t. To protect it, use:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 106" width="964" style="min-width:694px" role="img" aria-label="A queue and a limit protect a small database. Burst: 5,000 orders. SQS: keeps them safe. Lambda: maximum concurrency 20. Burst → SQS. SQS → Lambda. Lambda → RDS Proxy + database"><defs><marker id="arrow-a-queue-and-a-limit-protect-a-small-database" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 53H276" data-d="edge" marker-end="url(#arrow-a-queue-and-a-limit-protect-a-small-database)"/><path d="M436 53H528" data-d="edge" marker-end="url(#arrow-a-queue-and-a-limit-protect-a-small-database)"/><path d="M688 53H780" data-d="edge" marker-end="url(#arrow-a-queue-and-a-limit-protect-a-small-database)"/><rect x="24" y="24" width="160" height="58" rx="12" data-d="box" data-tone="plain"/><text x="104" y="49.5" data-d="title">Burst</text><text x="104" y="65.5" data-d="detail">5,000 orders</text><rect x="276" y="24" width="160" height="58" rx="12" data-d="box" data-tone="brand"/><text x="356" y="49.5" data-d="title">SQS</text><text x="356" y="65.5" data-d="detail">keeps them safe</text><rect x="528" y="24" width="160" height="58" rx="12" data-d="box" data-tone="brand"/><text x="608" y="49.5" data-d="title">Lambda</text><text x="608" y="65.5" data-d="detail">maximum concurrency 20</text><rect x="780" y="24" width="160" height="58" rx="12" data-d="box" data-tone="teal"/><text x="860" y="48" data-d="title">RDS Proxy +</text><text x="860" y="66" data-d="title">database</text></svg></div><figcaption>A queue and a limit protect a small database</figcaption></figure>
<ul>
<li>a <strong>queue</strong> in front, to flatten the bursts;</li>
<li>a <strong>maximum concurrency</strong> on the SQS mapping. It&#39;s better than reserved concurrency here: messages wait in the queue instead of being throttled and counted as failed tries;</li>
<li><strong>RDS Proxy</strong>, to share the connections.</li>
</ul>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>&quot;Heavy computing, slow function&quot; → more memory.</li>
<li>&quot;No cold starts for a known peak at 9 am&quot; → scheduled provisioned concurrency.</li>
<li>&quot;One function takes all the concurrency&quot; → reserved concurrency.</li>
<li>&quot;Java function, slow start, lowest cost&quot; → SnapStart.</li>
<li>&quot;200 requests per second × 3 seconds&quot; → 600 concurrent executions.</li>
<li>&quot;Too many database connections&quot; → RDS Proxy.</li>
</ul>
`,headings:[{id:`memory-is-also-cpu`,text:`Memory Is Also CPU`},{id:`concurrency`,text:`Concurrency`},{id:`cold-starts`,text:`Cold Starts`},{id:`do-less-work-per-call`,text:`Do Less Work per Call`},{id:`don-t-break-what-comes-after`,text:`Don't Break What Comes After`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`AI-Assisted Development on AWS: Code, Tests, Pipelines and Troubleshooting`,description:`Where AI tools help a developer on AWS, from specs and code review to tests, pipelines and incident analysis, how to work with them safely, and what the DVA-C03 exam expects you to know.`,date:`2026-12-25`,urlPath:`/blog/aws/ai-assisted-development-on-aws/`},{title:`Amazon API Gateway Explained: REST, HTTP and WebSocket APIs`,description:`Choose between REST, HTTP and WebSocket APIs, connect them to Lambda, use stages and stage variables, protect them with authorizers and throttling, cache answers, and fix CORS, 502 and 504 errors.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-api-gateway-explained/`},{title:`Amazon CloudWatch for Developers: Structured Logs, Custom Metrics and Alarms`,description:`Write JSON logs you can search with Logs Insights, publish custom metrics with the embedded metric format, choose good alarms, and know the Lambda, SQS, API Gateway and DynamoDB metrics that matter.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-cloudwatch-for-developers/`},{title:`Amazon Cognito Explained: User Pools and Identity Pools`,description:`The difference between Cognito user pools and identity pools, the three tokens, protecting an API Gateway API, federation with Google or SAML, and giving signed-in users temporary AWS credentials.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-cognito-explained/`}],relatedPages:[{title:`AWS Troubleshooting and Optimization Quiz (DVA-C03)`,description:`Exam-style questions on CloudWatch logs, metrics and alarms, X-Ray traces, error codes, health checks, and Lambda memory, concurrency and cold starts.`,urlPath:`/quiz/aws-troubleshooting-and-optimization/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS interview questions`,description:`Practice AWS interview questions on EC2, Lambda, S3, IAM, VPC networking, RDS, DynamoDB, SQS and high-availability design, with clear answers.`,urlPath:`/interview/aws/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/tuning-aws-lambda/`,stepNumber:42,stepCount:48,stageNumber:8,stageTitle:`Troubleshooting and Optimization`,previous:{href:`/learning-paths/aws-developer-associate/troubleshooting-aws-applications/`,title:`Troubleshooting AWS Applications: Error Codes, Failed Deployments and Health Checks`},next:{href:`/learning-paths/aws-developer-associate/http-caching-explained/`,title:`HTTP Caching Explained: Cache-Control, ETag and Friends`}}]})})}));