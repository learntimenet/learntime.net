import{j as e,t}from"./LoaderHider-DJ_UegGN.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DR_mOA4m.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`AWS Troubleshooting and Optimization Cheat Sheet (DVA-C03)`,description:`One page to review troubleshooting for the Developer Associate exam: which tool answers which question, metrics to know, error codes, X-Ray annotations, Lambda concurrency and memory.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-troubleshooting-cheat-sheet/`,html:`<p>The exam gives you a symptom and asks for the cause. Start with the right tool.</p>
<h2 id="which-tool">Which Tool?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question</th>
<th>The tool</th>
</tr>
</thead>
<tbody><tr>
<td>How many errors, and since when?</td>
<td>CloudWatch <strong>metrics</strong></td>
</tr>
<tr>
<td>What does the error say?</td>
<td>CloudWatch <strong>Logs Insights</strong></td>
</tr>
<tr>
<td>Which service is slow?</td>
<td><strong>X-Ray</strong></td>
</tr>
<tr>
<td>Who changed or deleted it?</td>
<td><strong>CloudTrail</strong></td>
</tr>
<tr>
<td>Were the packets refused?</td>
<td><strong>VPC Flow Logs</strong></td>
</tr>
<tr>
<td>Is it AWS&#39;s problem?</td>
<td><strong>AWS Health Dashboard</strong></td>
</tr>
<tr>
<td>Does the site work, seen from outside?</td>
<td>CloudWatch <strong>Synthetics</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="keywords-and-answers">Keywords and Answers</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Memory of an EC2 instance</td>
<td>The <strong>CloudWatch agent</strong></td>
</tr>
<tr>
<td>Custom metrics from Lambda, no delay</td>
<td>The <strong>embedded metric format</strong></td>
</tr>
<tr>
<td>An alert on a word in the logs</td>
<td>A <strong>metric filter</strong>, then an alarm</td>
</tr>
<tr>
<td>Logs cost too much</td>
<td>A <strong>retention</strong> period</td>
</tr>
<tr>
<td>Search traces by customer</td>
<td>An <strong>annotation</strong></td>
</tr>
<tr>
<td>Too many traces</td>
<td><strong>Sampling</strong> rules</td>
</tr>
<tr>
<td>Tracing on Fargate</td>
<td>A <strong>sidecar</strong> container</td>
</tr>
<tr>
<td>One bad minute wakes everybody</td>
<td>Several periods in the alarm</td>
</tr>
<tr>
<td>Users suffer since the release</td>
<td><strong>Roll back</strong> first, then search</td>
</tr>
</tbody></table>
</div>
<h2 id="metrics-to-know">Metrics to Know</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Metric</th>
<th>It tells you</th>
</tr>
</thead>
<tbody><tr>
<td>Lambda <code>Throttles</code></td>
<td>A concurrency limit is reached</td>
</tr>
<tr>
<td>Lambda <code>IteratorAge</code></td>
<td>How late you read a stream</td>
</tr>
<tr>
<td>API Gateway <code>Latency</code></td>
<td>The total time</td>
</tr>
<tr>
<td>API Gateway <code>IntegrationLatency</code></td>
<td>The backend&#39;s part</td>
</tr>
<tr>
<td>SQS <code>ApproximateAgeOfOldestMessage</code></td>
<td>The workers are too slow</td>
</tr>
<tr>
<td>DynamoDB <code>ThrottledRequests</code></td>
<td>Too little capacity, or a hot partition</td>
</tr>
</tbody></table>
</div>
<h2 id="read-the-error">Read the Error</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Error</th>
<th>First idea</th>
</tr>
</thead>
<tbody><tr>
<td><code>400</code></td>
<td>The request is wrong. Don&#39;t retry</td>
</tr>
<tr>
<td><code>403 AccessDenied</code></td>
<td>IAM, the resource&#39;s policy, or the <strong>KMS key</strong></td>
</tr>
<tr>
<td><code>403 ExpiredToken</code></td>
<td>Temporary credentials are too old</td>
</tr>
<tr>
<td><code>404 ResourceNotFoundException</code></td>
<td>A wrong name or <strong>region</strong></td>
</tr>
<tr>
<td><code>429</code></td>
<td>Throttled: backoff with jitter</td>
</tr>
<tr>
<td><code>502</code></td>
<td>The code crashed, or answered badly</td>
</tr>
<tr>
<td><code>504</code></td>
<td>Too slow: work in the background</td>
</tr>
<tr>
<td>A silent timeout</td>
<td>The <strong>network</strong>: security group, or no NAT gateway</td>
</tr>
</tbody></table>
</div>
<h2 id="lambda-problems">Lambda Problems</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptom</th>
<th>Cause</th>
</tr>
</thead>
<tbody><tr>
<td><code>Task timed out after 3.00 seconds</code></td>
<td>The default timeout</td>
</tr>
<tr>
<td><code>signal: killed</code></td>
<td>Out of memory</td>
</tr>
<tr>
<td><code>Unable to import module</code></td>
<td>A library is missing, or built for another system</td>
</tr>
<tr>
<td>No logs at all</td>
<td>The role can&#39;t write logs, or no call arrived</td>
</tr>
<tr>
<td>Asynchronous event lost</td>
<td>Look at the DLQ or the destination</td>
</tr>
</tbody></table>
</div>
<h2 id="annotations-or-metadata">Annotations or Metadata?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Annotations</th>
<th>Metadata</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Indexed</strong>: you can search them</td>
<td>Not indexed</td>
</tr>
<tr>
<td>Text, number, true or false</td>
<td>Any object</td>
</tr>
</tbody></table>
</div>
<p>By default, X-Ray keeps the first request each second and <strong>5%</strong> of the others.</p>
<h2 id="concurrency">Concurrency</h2>
<blockquote>
<p>requests per second × seconds per request</p>
</blockquote>
<p>200 requests per second that last 3 seconds need <strong>600</strong>.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Reserved</th>
<th>Provisioned</th>
</tr>
</thead>
<tbody><tr>
<td>It does</td>
<td>Keeps a share, and <strong>limits</strong> it</td>
<td>Keeps environments <strong>ready</strong></td>
</tr>
<tr>
<td>Cold starts</td>
<td>No effect</td>
<td><strong>Removes</strong> them</td>
</tr>
<tr>
<td>Price</td>
<td>Free</td>
<td>You pay while it&#39;s on</td>
</tr>
<tr>
<td>Set on</td>
<td>The function</td>
<td>A version or an alias</td>
</tr>
</tbody></table>
</div>
<h2 id="make-it-faster-or-cheaper">Make It Faster or Cheaper</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptom</th>
<th>Cure</th>
</tr>
</thead>
<tbody><tr>
<td>Heavy computing</td>
<td><strong>More memory</strong>: the CPU grows with it</td>
</tr>
<tr>
<td>Slow start in Java, low cost</td>
<td><strong>SnapStart</strong></td>
</tr>
<tr>
<td>No cold start at 9 am</td>
<td>Provisioned concurrency, on a <strong>schedule</strong></td>
</tr>
<tr>
<td>Too many database connections</td>
<td><strong>RDS Proxy</strong></td>
</tr>
<tr>
<td>A fragile database behind SQS</td>
<td><strong>Maximum concurrency</strong> on the mapping</td>
</tr>
<tr>
<td>A function that waits</td>
<td>Step Functions</td>
</tr>
</tbody></table>
</div>
<h2 id="last-minute-traps">Last-Minute Traps</h2>
<ul>
<li>Logs are kept <strong>forever</strong> by default, and you pay for them.</li>
<li>A metric filter counts only from the day you create it.</li>
<li>An order ID as a <strong>dimension</strong> creates a new metric each time.</li>
<li>A load balancer&#39;s health check that tests the database can stop <strong>every</strong> server.</li>
<li>An average hides slow requests: use <strong>p99</strong>.</li>
</ul>
`,headings:[{id:`which-tool`,text:`Which Tool?`},{id:`keywords-and-answers`,text:`Keywords and Answers`},{id:`metrics-to-know`,text:`Metrics to Know`},{id:`read-the-error`,text:`Read the Error`},{id:`lambda-problems`,text:`Lambda Problems`},{id:`annotations-or-metadata`,text:`Annotations or Metadata?`},{id:`concurrency`,text:`Concurrency`},{id:`make-it-faster-or-cheaper`,text:`Make It Faster or Cheaper`},{id:`last-minute-traps`,text:`Last-Minute Traps`}],parents:[],related:[{title:`Bedrock, AgentCore and Kiro Cheat Sheet (DVA-C03)`,description:`One page to review the AI services of the Developer Associate exam: which one to choose, the Bedrock APIs and errors, Guardrails, prompt injection, the parts of AgentCore, and Kiro.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-ai-services-cheat-sheet/`},{title:`Cognito, KMS and Secrets Cheat Sheet (DVA-C03)`,description:`One page to review security for the Developer Associate exam: Cognito user pools and identity pools, envelope encryption, S3 encryption options, Secrets Manager or Parameter Store, and certificates.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-security-cheat-sheet/`},{title:`Containers, SAM and CloudFormation Cheat Sheet (DVA-C03)`,description:`One page to review containers, templates and tests for the Developer Associate exam: ECR, the two ECS roles, Fargate, health probes, CloudFormation functions and errors, SAM commands and AppConfig.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-containers-sam-cheat-sheet/`},{title:`DynamoDB, S3 and Caching Cheat Sheet (DVA-C03)`,description:`One page to review data stores for the Developer Associate exam: DynamoDB keys, indexes and capacity math, S3 uploads and storage classes, DAX, ElastiCache, RDS and CloudFront.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-data-stores-cheat-sheet/`}],relatedPages:[{title:`AWS Troubleshooting and Optimization Quiz (DVA-C03)`,description:`Exam-style questions on CloudWatch logs, metrics and alarms, X-Ray traces, error codes, health checks, and Lambda memory, concurrency and cold starts.`,urlPath:`/quiz/aws-troubleshooting-and-optimization/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-troubleshooting-cheat-sheet/`,stepNumber:61,stepCount:67,stageNumber:10,stageTitle:`Troubleshooting and Optimization`,previous:{href:`/learning-paths/aws-developer-associate/http-caching-explained/`,title:`HTTP Caching Explained: Cache-Control, ETag and Friends`},next:{href:`/learning-paths/aws-developer-associate/aws-troubleshooting-and-optimization-quiz/`,title:`AWS Troubleshooting and Optimization Quiz (DVA-C03)`}}]})})}));