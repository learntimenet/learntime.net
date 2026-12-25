import{A as e,t}from"./LoaderHider-DmUubmjU.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-BaVCBY7n.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Troubleshooting AWS Applications: Error Codes, Failed Deployments and Health Checks`,description:`A method to find the root cause of a problem on AWS: read HTTP and SDK errors, tell permission from network problems, debug failed deployments and event flows, and design useful health checks.`,date:`2026-12-25`,urlPath:`/blog/aws/troubleshooting-aws-applications/`,html:`<p>Something is broken in production. The worst thing to do is to change three settings and see. A quarter of the exam&#39;s questions look like this, so learn a method: start from the symptom, let the error tell you where to look, change one thing.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 221" width="964" style="min-width:694px" role="img" aria-label="From the symptom to the cause. What changed?: deployment, traffic, config. Where?: metrics, trace map. Why?: logs of that service. Roll back first: if users suffer. What changed? → Where?. Where? → Why?. Why? → Fix, then add an alarm. What changed? → Roll back first (just deployed)"><defs><marker id="arrow-from-the-symptom-to-the-cause" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 59H276" data-d="edge" marker-end="url(#arrow-from-the-symptom-to-the-cause)"/><path d="M436 59H528" data-d="edge" marker-end="url(#arrow-from-the-symptom-to-the-cause)"/><path d="M688 59H780" data-d="edge" marker-end="url(#arrow-from-the-symptom-to-the-cause)"/><path d="M104 94V142" data-d="edge" marker-end="url(#arrow-from-the-symptom-to-the-cause)"/><rect x="24" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">What changed?</text><text x="104" y="64" data-d="detail">deployment, traffic,</text><text x="104" y="79" data-d="detail">config</text><rect x="276" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="356" y="55.5" data-d="title">Where?</text><text x="356" y="71.5" data-d="detail">metrics, trace map</text><rect x="528" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="608" y="55.5" data-d="title">Why?</text><text x="608" y="71.5" data-d="detail">logs of that service</text><rect x="780" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="860" y="54" data-d="title">Fix, then add an</text><text x="860" y="72" data-d="title">alarm</text><rect x="24" y="142" width="160" height="55" rx="12" data-d="box" data-tone="coral"/><text x="104" y="166" data-d="title">Roll back first</text><text x="104" y="182" data-d="detail">if users suffer</text><text x="111" y="122" data-d="label-start">just deployed</text></svg></div><figcaption>From the symptom to the cause</figcaption></figure>
<h2 id="read-the-error-first">Read the Error First</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Error</th>
<th>Usual cause</th>
<th>Look at</th>
</tr>
</thead>
<tbody><tr>
<td><code>400 ValidationException</code></td>
<td>A bad request</td>
<td>The parameters you send</td>
</tr>
<tr>
<td><code>403 AccessDenied</code></td>
<td>A permission is missing, or a deny</td>
<td>IAM, resource policy, KMS key policy</td>
</tr>
<tr>
<td><code>403 SignatureDoesNotMatch</code></td>
<td>A wrong secret key, or a changed request</td>
<td>Credentials, presigned URL headers</td>
</tr>
<tr>
<td><code>403 ExpiredToken</code></td>
<td>Temporary credentials are too old</td>
<td>How the app refreshes them</td>
</tr>
<tr>
<td><code>404 ResourceNotFoundException</code></td>
<td>A wrong name, <strong>region</strong> or account</td>
<td>Client&#39;s region</td>
</tr>
<tr>
<td><code>429</code>, <code>ThrottlingException</code></td>
<td>Too many calls</td>
<td>Backoff, quotas</td>
</tr>
<tr>
<td><code>500</code>, <code>503</code></td>
<td>A problem on the service&#39;s side</td>
<td>Retry, AWS Health Dashboard</td>
</tr>
<tr>
<td><code>502</code> from API Gateway or ALB</td>
<td>The backend crashed or answered badly</td>
<td>The function&#39;s logs</td>
</tr>
<tr>
<td><code>504</code></td>
<td>The backend is too slow</td>
<td>Trace; integration timeout</td>
</tr>
</tbody></table>
</div>
<p>A rule that saves hours: <strong>an error that arrives fast is often a permission; a timeout is often the network.</strong></p>
<h2 id="permission-or-network">Permission or Network?</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 236" width="712" style="min-width:513px" role="img" aria-label="A Lambda function can't reach the database: which one is it?. At once: AccessDenied. After a long wait: timeout. IAM: role, resource policy, KMS. Network: security groups, routes, NAT. Call fails → At once. Call fails → After a long wait. At once → IAM. After a long wait → Network"><defs><marker id="arrow-a-lambda-function-can-t-reach-the-database-which-one-is-it-" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 59H276" data-d="edge" marker-end="url(#arrow-a-lambda-function-can-t-reach-the-database-which-one-is-it-)"/><path d="M184 59H230V177H276" data-d="edge" marker-end="url(#arrow-a-lambda-function-can-t-reach-the-database-which-one-is-it-)"/><path d="M436 59H528" data-d="edge" marker-end="url(#arrow-a-lambda-function-can-t-reach-the-database-which-one-is-it-)"/><path d="M436 177H528" data-d="edge" marker-end="url(#arrow-a-lambda-function-can-t-reach-the-database-which-one-is-it-)"/><rect x="24" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="104" y="63" data-d="title">Call fails</text><rect x="276" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="356" y="55.5" data-d="title">At once</text><text x="356" y="71.5" data-d="detail">AccessDenied</text><rect x="276" y="142" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="356" y="173.5" data-d="title">After a long wait</text><text x="356" y="189.5" data-d="detail">timeout</text><rect x="528" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="608" y="48" data-d="title">IAM</text><text x="608" y="64" data-d="detail">role, resource policy,</text><text x="608" y="79" data-d="detail">KMS</text><rect x="528" y="142" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="608" y="166" data-d="title">Network</text><text x="608" y="182" data-d="detail">security groups,</text><text x="608" y="197" data-d="detail">routes, NAT</text></svg></div><figcaption>A Lambda function can't reach the database: which one is it?</figcaption></figure>
<p>For the network, follow the path in order:</p>
<ol>
<li>Is the function in the VPC, and in the right subnets?</li>
<li>Does the <strong>security group</strong> of the database accept the function&#39;s security group on this port? Security groups are stateful: the answer goes back by itself.</li>
<li>Do the <strong>network ACLs</strong> allow both directions? They are stateless, so the answer&#39;s ports must be open too.</li>
<li>For the internet: is there a route to a <strong>NAT gateway</strong>?</li>
</ol>
<p><strong>VPC Flow Logs</strong> show if packets were accepted or rejected, and <strong>Reachability Analyzer</strong> tells you what blocks a path.</p>
<h2 id="lambda">Lambda</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptom</th>
<th>Cause and cure</th>
</tr>
</thead>
<tbody><tr>
<td><code>Task timed out after 3.00 seconds</code></td>
<td>The default timeout is short; find the slow call, then raise it</td>
</tr>
<tr>
<td><code>Runtime exited … signal: killed</code></td>
<td>Out of memory: raise it</td>
</tr>
<tr>
<td><code>Unable to import module</code></td>
<td>A library is missing, or was built for another system or processor</td>
</tr>
<tr>
<td><code>429 TooManyRequestsException</code></td>
<td>Concurrency limit reached</td>
</tr>
<tr>
<td>No logs at all</td>
<td>The role can&#39;t write to CloudWatch Logs, or it was never invoked</td>
</tr>
<tr>
<td>It runs, but nobody gets the result</td>
<td>Asynchronous call failed: look at the DLQ or destination</td>
</tr>
</tbody></table>
</div>
<h2 id="events-that-disappear">Events That Disappear</h2>
<p>In an event-driven app, there&#39;s no error on a screen. Go through the chain and find the last step that worked:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 206" width="964" style="min-width:694px" role="img" aria-label="Where did the event stop?. Source: was it sent?. Rule or filter: did it match?. Queue: age, in-flight count. Function: invoked? errors?. Dead-letter queue: look here. Source → Rule or filter. Rule or filter → Queue. Queue → Function. Queue → Dead-letter queue"><defs><marker id="arrow-where-did-the-event-stop-" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-where-did-the-event-stop-)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-where-did-the-event-stop-)"/><path d="M688 51.5H780" data-d="edge" marker-end="url(#arrow-where-did-the-event-stop-)"/><path d="M608 79V127" data-d="edge" marker-end="url(#arrow-where-did-the-event-stop-)"/><rect x="24" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">Source</text><text x="104" y="64" data-d="detail">was it sent?</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Rule or filter</text><text x="356" y="64" data-d="detail">did it match?</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="608" y="48" data-d="title">Queue</text><text x="608" y="64" data-d="detail">age, in-flight count</text><rect x="780" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="860" y="48" data-d="title">Function</text><text x="860" y="64" data-d="detail">invoked? errors?</text><rect x="528" y="127" width="160" height="55" rx="12" data-d="box" data-tone="coral"/><text x="608" y="151" data-d="title">Dead-letter queue</text><text x="608" y="167" data-d="detail">look here</text></svg></div><figcaption>Where did the event stop?</figcaption></figure>
<ul>
<li><code>MatchedEvents</code> or <code>Invocations</code> at zero on EventBridge → the pattern doesn&#39;t match. Test it in the console: it&#39;s case-sensitive.</li>
<li><code>FailedInvocations</code> above zero → the target&#39;s resource policy doesn&#39;t allow EventBridge.</li>
<li>Messages come back again and again → visibility timeout too short, or the worker doesn&#39;t delete them.</li>
<li>An encrypted queue gets nothing from SNS or S3 → the KMS key&#39;s policy must allow that service.</li>
</ul>
<h2 id="failed-deployments">Failed Deployments</h2>
<ul>
<li><strong>CloudFormation</strong>: read the events from the oldest, and find the first <code>FAILED</code>. Turn on &quot;preserve successfully provisioned resources&quot; to look around before the rollback.</li>
<li><strong>CodeDeploy on EC2</strong>: the agent isn&#39;t running, or a hook&#39;s script failed. Its logs are in <code>/opt/codedeploy-agent/deployment-root/</code>.</li>
<li><strong>CodeBuild</strong>: open the phase that failed. &quot;Works on my machine&quot; often means another runtime version.</li>
<li><strong>ECS</strong>: read the task&#39;s <strong>stopped reason</strong>. <code>CannotPullContainerError</code> is about the image or the network; <code>OutOfMemoryError</code> or exit code <code>137</code> is about memory; &quot;failed ELB health checks&quot; often means that the app starts too slowly: use a health check <strong>grace period</strong>.</li>
<li><strong>API Gateway</strong>: the change was never deployed to the stage.</li>
</ul>
<p>After a deployment, run a <strong>smoke test</strong>: a few calls that prove the main path works.</p>
<h2 id="health-checks">Health Checks</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Check</th>
<th>Question</th>
<th>If it fails</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Liveness</strong></td>
<td>Is the process alive?</td>
<td>Restart it</td>
</tr>
<tr>
<td><strong>Readiness</strong></td>
<td>Can it serve requests now?</td>
<td>Send it no traffic for a while</td>
</tr>
<tr>
<td><strong>Deep</strong></td>
<td>Do the database and other services work?</td>
<td>Alert people</td>
</tr>
</tbody></table>
</div>
<p>Keep the first one very light. If a load balancer&#39;s check tests the database, one database problem makes it remove <strong>every</strong> server, and a small problem becomes a total outage.</p>
<h2 id="tools-that-help">Tools That Help</h2>
<ul>
<li><strong>CloudWatch Logs Insights</strong>: search across log groups.</li>
<li><strong>X-Ray</strong>: which call is slow or fails.</li>
<li><strong>CloudTrail</strong>: who changed what, and when.</li>
<li><strong>AWS Health Dashboard</strong>: is it AWS?</li>
<li><strong>AI assistants</strong> can read an error and logs, and suggest causes. Check each idea against the data before you change production.</li>
</ul>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>&quot;After adding the function to a VPC, calls to an outside API time out&quot; → no NAT gateway.</li>
<li>&quot;<code>AccessDenied</code> on an encrypted object, though S3 is allowed&quot; → <code>kms:Decrypt</code> is missing.</li>
<li>&quot;<code>504</code> after 29 seconds&quot; → make the work asynchronous.</li>
<li>&quot;New tasks are killed before they&#39;re ready&quot; → a grace period.</li>
<li>&quot;Users suffer since the last release&quot; → roll back first, then investigate.</li>
</ul>
`,headings:[{id:`read-the-error-first`,text:`Read the Error First`},{id:`permission-or-network`,text:`Permission or Network?`},{id:`lambda`,text:`Lambda`},{id:`events-that-disappear`,text:`Events That Disappear`},{id:`failed-deployments`,text:`Failed Deployments`},{id:`health-checks`,text:`Health Checks`},{id:`tools-that-help`,text:`Tools That Help`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Tuning AWS Lambda: Memory, Concurrency and Cold Starts`,description:`Make AWS Lambda functions faster and cheaper: choose the memory from measurements, calculate concurrency, use reserved and provisioned concurrency, cut cold starts with SnapStart, and reuse connections.`,date:`2026-12-25`,urlPath:`/blog/aws/tuning-aws-lambda/`},{title:`AI-Assisted Development on AWS: Code, Tests, Pipelines and Troubleshooting`,description:`Where AI tools help a developer on AWS, from specs and code review to tests, pipelines and incident analysis, how to work with them safely, and what the DVA-C03 exam expects you to know.`,date:`2026-12-25`,urlPath:`/blog/aws/ai-assisted-development-on-aws/`},{title:`Amazon API Gateway Explained: REST, HTTP and WebSocket APIs`,description:`Choose between REST, HTTP and WebSocket APIs, connect them to Lambda, use stages and stage variables, protect them with authorizers and throttling, cache answers, and fix CORS, 502 and 504 errors.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-api-gateway-explained/`},{title:`Amazon CloudWatch for Developers: Structured Logs, Custom Metrics and Alarms`,description:`Write JSON logs you can search with Logs Insights, publish custom metrics with the embedded metric format, choose good alarms, and know the Lambda, SQS, API Gateway and DynamoDB metrics that matter.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-cloudwatch-for-developers/`}],relatedPages:[{title:`AWS Troubleshooting and Optimization Quiz (DVA-C03)`,description:`Exam-style questions on CloudWatch logs, metrics and alarms, X-Ray traces, error codes, health checks, and Lambda memory, concurrency and cold starts.`,urlPath:`/quiz/aws-troubleshooting-and-optimization/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`HTTP Status Codes`,description:`Look up any HTTP status code, from 100 to 505: what it means, when to use it, and the ones people mix up, like 401 vs 403 or 400 vs 422. Search by number or word.`,urlPath:`/tools/http-status-codes/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/troubleshooting-aws-applications/`,stepNumber:41,stepCount:48,stageNumber:8,stageTitle:`Troubleshooting and Optimization`,previous:{href:`/learning-paths/aws-developer-associate/aws-x-ray-tracing/`,title:`Tracing With AWS X-Ray: Find the Slow Call`},next:{href:`/learning-paths/aws-developer-associate/tuning-aws-lambda/`,title:`Tuning AWS Lambda: Memory, Concurrency and Cold Starts`}}]})})}));