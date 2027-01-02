import{j as e,t}from"./LoaderHider-DtKCpcmp.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CocQyDOo.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`AWS Lambda and API Gateway Cheat Sheet (DVA-C03)`,description:`One page to review Lambda and API Gateway for the Developer Associate exam: limits, retries for each kind of call, SQS and stream settings, authorizers, HTTP or REST API, and error codes.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-lambda-api-gateway-cheat-sheet/`,html:`<p>Lambda is at the center of the largest domain. These are the limits, choices and errors that come up most.</p>
<h2 id="keywords-and-answers">Keywords and Answers</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>The same library in ten functions</td>
<td>A <strong>layer</strong></td>
</tr>
<tr>
<td>A package of 2 GB</td>
<td>A <strong>container image</strong></td>
</tr>
<tr>
<td>A job of 40 minutes</td>
<td>Step Functions or ECS, not one function</td>
</tr>
<tr>
<td>Every warm call opens a connection</td>
<td>Create it <strong>outside the handler</strong></td>
</tr>
<tr>
<td>Reach a database in a private subnet</td>
<td>Attach the function to the <strong>VPC</strong></td>
</tr>
<tr>
<td>In a VPC, an outside API times out</td>
<td>A <strong>NAT gateway</strong></td>
</tr>
<tr>
<td>Keep asynchronous events that failed</td>
<td>An <strong>on-failure destination</strong>, or a DLQ</td>
</tr>
<tr>
<td>Messages of a batch are processed twice</td>
<td><code>ReportBatchItemFailures</code></td>
</tr>
<tr>
<td>One bad record blocks a shard</td>
<td>Bisect on error, a retry limit, a destination</td>
</tr>
<tr>
<td>Different limits for each customer</td>
<td><strong>Usage plans</strong> with API keys</td>
</tr>
<tr>
<td>A custom token format</td>
<td>A <strong>Lambda authorizer</strong></td>
</tr>
<tr>
<td>The same answer thousands of times</td>
<td>Stage <strong>caching</strong></td>
</tr>
<tr>
<td>Refuse bad bodies before the function runs</td>
<td><strong>Request validation</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="lambda-in-numbers">Lambda in Numbers</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Limit</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td>Timeout</td>
<td>3 s by default, <strong>15 min</strong> at most</td>
</tr>
<tr>
<td>Memory</td>
<td>128 MB to 10,240 MB; one full vCPU at 1,769 MB</td>
</tr>
<tr>
<td><code>/tmp</code></td>
<td>512 MB to 10,240 MB</td>
</tr>
<tr>
<td>Package</td>
<td>.zip: 50 MB to upload directly, 250 MB unzipped with layers</td>
</tr>
<tr>
<td>Container image</td>
<td>10 GB</td>
</tr>
<tr>
<td>Layers</td>
<td>5 per function</td>
</tr>
<tr>
<td>Environment variables</td>
<td>4 KB in total</td>
</tr>
<tr>
<td>Synchronous payload</td>
<td>6 MB</td>
</tr>
<tr>
<td>Concurrency</td>
<td>1,000 per region by default</td>
</tr>
</tbody></table>
</div>
<h2 id="who-retries">Who Retries?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Call</th>
<th>Examples</th>
<th>Who retries</th>
<th>Then</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Synchronous</strong></td>
<td>API Gateway, load balancer</td>
<td>The caller</td>
<td>The caller gets the error</td>
</tr>
<tr>
<td><strong>Asynchronous</strong></td>
<td>S3, SNS, EventBridge</td>
<td>Lambda, <strong>2 more times</strong></td>
<td>Destination or DLQ</td>
</tr>
<tr>
<td><strong>Polling</strong></td>
<td>SQS, Kinesis, DynamoDB Streams</td>
<td>The event source mapping</td>
<td>The <strong>queue&#39;s</strong> DLQ, or a destination for streams</td>
</tr>
</tbody></table>
</div>
<p>A service that <strong>pushes</strong> needs the function&#39;s <strong>resource policy</strong>. A source that Lambda <strong>reads</strong> needs rights in the <strong>execution role</strong>.</p>
<h2 id="settings-for-sqs-and-streams">Settings for SQS and Streams</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Source</th>
<th>Remember</th>
</tr>
</thead>
<tbody><tr>
<td>SQS</td>
<td>Visibility timeout: at least <strong>6 times</strong> the function&#39;s timeout</td>
</tr>
<tr>
<td>SQS</td>
<td>The DLQ goes on the <strong>queue</strong>, not on the function</td>
</tr>
<tr>
<td>SQS</td>
<td><strong>Maximum concurrency</strong> protects a small database</td>
</tr>
<tr>
<td>Streams</td>
<td><code>IteratorAge</code> rises: more shards, a higher parallelization factor, or faster code</td>
</tr>
</tbody></table>
</div>
<h2 id="http-api-or-rest-api">HTTP API or REST API?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>HTTP API</th>
<th>REST API</th>
</tr>
</thead>
<tbody><tr>
<td>Cheaper and faster</td>
<td>More features</td>
</tr>
<tr>
<td>JWT authorizer built in</td>
<td>Cognito authorizer</td>
</tr>
<tr>
<td>Simple CORS setting</td>
<td>Caching, usage plans, API keys</td>
</tr>
<tr>
<td></td>
<td>Request validation, mapping templates, WAF</td>
</tr>
</tbody></table>
</div>
<p>Messages pushed by the server, like a chat, need a <strong>WebSocket</strong> API.</p>
<h2 id="who-may-call">Who May Call</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Caller</th>
<th>Authorizer</th>
</tr>
</thead>
<tbody><tr>
<td>An AWS identity</td>
<td>IAM (SigV4)</td>
</tr>
<tr>
<td>Users of a Cognito user pool</td>
<td>Cognito (REST) or JWT (HTTP)</td>
</tr>
<tr>
<td>Tokens with your own rules</td>
<td>Lambda authorizer; its answer can be cached</td>
</tr>
</tbody></table>
</div>
<p>An <strong>API key is not authentication</strong>. It only identifies a client for a usage plan.</p>
<h2 id="read-the-error">Read the Error</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Status</th>
<th>It means</th>
</tr>
</thead>
<tbody><tr>
<td><code>403</code></td>
<td>No API key, refused by the authorizer or WAF, or a wrong path</td>
</tr>
<tr>
<td><code>429</code></td>
<td>Throttled</td>
</tr>
<tr>
<td><code>502</code></td>
<td>The function crashed, or its answer has a bad format</td>
</tr>
<tr>
<td><code>504</code></td>
<td>Too slow: 29 s by default on a REST API. Answer <code>202</code> and work later</td>
</tr>
</tbody></table>
</div>
<h2 id="last-minute-traps">Last-Minute Traps</h2>
<ul>
<li>A change to a REST API is live only after a <strong>deployment</strong> to a stage.</li>
<li>With a Lambda proxy integration, the <strong>function</strong> must send the CORS header too.</li>
<li>The <code>body</code> of a proxy answer must be a <strong>string</strong>: use <code>JSON.stringify</code>.</li>
<li>An alias used by a stage variable needs its own invoke permission.</li>
<li><code>/tmp</code> and global variables may survive. Never keep a user&#39;s data there.</li>
</ul>
`,headings:[{id:`keywords-and-answers`,text:`Keywords and Answers`},{id:`lambda-in-numbers`,text:`Lambda in Numbers`},{id:`who-retries`,text:`Who Retries?`},{id:`settings-for-sqs-and-streams`,text:`Settings for SQS and Streams`},{id:`http-api-or-rest-api`,text:`HTTP API or REST API?`},{id:`who-may-call`,text:`Who May Call`},{id:`read-the-error`,text:`Read the Error`},{id:`last-minute-traps`,text:`Last-Minute Traps`}],parents:[],related:[{title:`AWS Networking and Compute Cheat Sheet (DVA-C03)`,description:`One page to review networking, compute, storage and analytics for the Developer Associate exam: VPC endpoints, load balancers, Route 53, Elastic Beanstalk policies, EBS, EFS and S3, Athena and OpenSearch.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-networking-compute-cheat-sheet/`},{title:`AWS Troubleshooting and Optimization Cheat Sheet (DVA-C03)`,description:`One page to review troubleshooting for the Developer Associate exam: which tool answers which question, metrics to know, error codes, X-Ray annotations, Lambda concurrency and memory.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-troubleshooting-cheat-sheet/`},{title:`Bedrock, AgentCore and Kiro Cheat Sheet (DVA-C03)`,description:`One page to review the AI services of the Developer Associate exam: which one to choose, the Bedrock APIs and errors, Guardrails, prompt injection, the parts of AgentCore, and Kiro.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-ai-services-cheat-sheet/`},{title:`Cognito, KMS and Secrets Cheat Sheet (DVA-C03)`,description:`One page to review security for the Developer Associate exam: Cognito user pools and identity pools, envelope encryption, S3 encryption options, Secrets Manager or Parameter Store, and certificates.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-security-cheat-sheet/`}],relatedPages:[{title:`AWS Lambda and API Gateway Quiz (DVA-C03)`,description:`Exam-style questions on Lambda settings, invocations, layers, VPC access and errors, and on API Gateway stages, authorizers, caching and CORS.`,urlPath:`/quiz/aws-lambda-and-api-gateway/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-lambda-api-gateway-cheat-sheet/`,stepNumber:11,stepCount:69,stageNumber:2,stageTitle:`Serverless APIs With Lambda`,previous:{href:`/learning-paths/aws-developer-associate/cors-explained/`,title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`},next:{href:`/learning-paths/aws-developer-associate/aws-lambda-and-api-gateway-quiz/`,title:`AWS Lambda and API Gateway Quiz (DVA-C03)`}}]})})}));