import{j as e,t}from"./LoaderHider-D6mFFCH-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-Dvl7sJTW.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`AWS Developer Associate Cheat Sheet: The Whole Exam (DVA-C03)`,description:`The whole AWS Developer Associate exam on one page: the numbers to know by heart, the pairs people mix up, what each error means, and the word that decides an answer.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-developer-associate-cheat-sheet/`,html:`<p>This page is for the last evening. If a line surprises you, open the cheat sheet of that section.</p>
<h2 id="the-exam">The Exam</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The exam</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Questions</td>
<td>65, in 130 minutes</td>
</tr>
<tr>
<td>To pass</td>
<td>720 out of 1,000</td>
</tr>
<tr>
<td>Development</td>
<td>30%</td>
</tr>
<tr>
<td>Security</td>
<td>26%</td>
</tr>
<tr>
<td>Testing and deployment</td>
<td>22%</td>
</tr>
<tr>
<td>Troubleshooting and optimization</td>
<td>22%</td>
</tr>
</tbody></table>
</div>
<p>A wrong answer costs nothing: answer everything.</p>
<h2 id="the-word-that-decides">The Word That Decides</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Choose</th>
</tr>
</thead>
<tbody><tr>
<td>Least operational overhead</td>
<td>The managed service</td>
</tr>
<tr>
<td>Most secure</td>
<td>A role, least privilege, nothing stored</td>
</tr>
<tr>
<td>Most cost-effective</td>
<td>Nothing that sits idle</td>
</tr>
<tr>
<td>Without changing the code</td>
<td>A setting</td>
</tr>
<tr>
<td>Near real time</td>
<td>A few seconds are fine: Firehose</td>
</tr>
<tr>
<td>Real time</td>
<td>Kinesis Data Streams</td>
</tr>
</tbody></table>
</div>
<h2 id="numbers-to-know-by-heart">Numbers to Know by Heart</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Service</th>
<th>Number</th>
</tr>
</thead>
<tbody><tr>
<td>Lambda</td>
<td>15 min, 10,240 MB, 6 MB synchronous, 1,000 concurrent</td>
</tr>
<tr>
<td>Lambda package</td>
<td>250 MB unzipped, or a 10 GB image</td>
</tr>
<tr>
<td>API Gateway (REST)</td>
<td>29 s by default</td>
</tr>
<tr>
<td>DynamoDB item</td>
<td>400 KB</td>
</tr>
<tr>
<td>DynamoDB units</td>
<td>Read 4 KB, write 1 KB</td>
</tr>
<tr>
<td>DynamoDB partition</td>
<td>3,000 reads and 1,000 writes per second</td>
</tr>
<tr>
<td>S3</td>
<td>5 GB in one <code>PUT</code>; multipart from about 100 MB</td>
</tr>
<tr>
<td>SQS</td>
<td>14 days, 10 messages per batch, 20 s of long polling</td>
</tr>
<tr>
<td>Kinesis shard</td>
<td>In: 1 MB or 1,000 records per second. Out: 2 MB</td>
</tr>
<tr>
<td>Step Functions</td>
<td>Standard 1 year, Express 5 minutes</td>
</tr>
<tr>
<td>KMS <code>Encrypt</code></td>
<td>4 KB</td>
</tr>
<tr>
<td>Parameter Store / Secrets Manager</td>
<td>4 KB / 64 KB</td>
</tr>
</tbody></table>
</div>
<h2 id="pairs-people-mix-up">Pairs People Mix Up</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>This</th>
<th>Or that</th>
</tr>
</thead>
<tbody><tr>
<td><strong>SQS</strong>: one consumer</td>
<td><strong>SNS</strong>: many receivers</td>
</tr>
<tr>
<td><strong>User pool</strong>: sign in</td>
<td><strong>Identity pool</strong>: AWS keys</td>
</tr>
<tr>
<td><strong>Secrets Manager</strong>: rotation</td>
<td><strong>Parameter Store</strong>: low cost</td>
</tr>
<tr>
<td><strong>CloudWatch</strong>: how is it doing?</td>
<td><strong>CloudTrail</strong>: who did it?</td>
</tr>
<tr>
<td><strong>Annotations</strong>: searchable</td>
<td><strong>Metadata</strong>: not searchable</td>
</tr>
<tr>
<td><strong>Reserved</strong>: a limit</td>
<td><strong>Provisioned</strong>: no cold start</td>
</tr>
<tr>
<td><strong>Read replica</strong>: speed</td>
<td><strong>Multi-AZ</strong>: availability</td>
</tr>
<tr>
<td><strong>Query</strong>: one partition</td>
<td><strong>Scan</strong>: the whole table</td>
</tr>
<tr>
<td><strong>GSI</strong>: at any time</td>
<td><strong>LSI</strong>: only with the table</td>
</tr>
<tr>
<td><strong>Task role</strong>: your code</td>
<td><strong>Execution role</strong>: starts the task</td>
</tr>
<tr>
<td><strong><code>buildspec.yml</code></strong>: CodeBuild</td>
<td><strong><code>appspec.yml</code></strong>: CodeDeploy</td>
</tr>
<tr>
<td><strong>Canary</strong>: small, then all</td>
<td><strong>Linear</strong>: equal steps</td>
</tr>
<tr>
<td><strong>Gateway endpoint</strong>: S3, DynamoDB</td>
<td><strong>Interface endpoint</strong>: other services</td>
</tr>
<tr>
<td><strong>Liveness</strong>: restart</td>
<td><strong>Readiness</strong>: no traffic</td>
</tr>
<tr>
<td><strong>Bedrock</strong>: your app</td>
<td><strong>Kiro</strong>: the developer</td>
</tr>
</tbody></table>
</div>
<h2 id="reflexes">Reflexes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>You see</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Throttling</td>
<td>Exponential backoff with jitter</td>
</tr>
<tr>
<td>Processed twice</td>
<td>Idempotent, visibility timeout</td>
</tr>
<tr>
<td>Too many database connections</td>
<td>RDS Proxy</td>
</tr>
<tr>
<td>A timeout in a VPC</td>
<td>Security group, NAT gateway, endpoint</td>
</tr>
<tr>
<td>An encrypted object is denied</td>
<td><code>kms:Decrypt</code></td>
</tr>
<tr>
<td><code>502</code></td>
<td>The code crashed, or a bad answer</td>
</tr>
<tr>
<td><code>504</code></td>
<td>Too slow: make it asynchronous</td>
</tr>
<tr>
<td>A failure with no trace</td>
<td>Destination or dead-letter queue</td>
</tr>
<tr>
<td>A CloudFront certificate</td>
<td><code>us-east-1</code></td>
</tr>
<tr>
<td>A release goes wrong</td>
<td>Roll back, then search</td>
</tr>
</tbody></table>
</div>
<h2 id="each-section-on-one-page">Each Section on One Page</h2>
<ul>
<li><a href="/blog/aws/aws-iam-and-sdk-cheat-sheet/">AWS IAM and SDK</a></li>
<li><a href="/blog/aws/aws-lambda-api-gateway-cheat-sheet/">Lambda and API Gateway</a></li>
<li><a href="/blog/aws/aws-data-stores-cheat-sheet/">DynamoDB, S3 and Caching</a></li>
<li><a href="/blog/aws/aws-networking-compute-cheat-sheet/">Networking and Compute</a></li>
<li><a href="/blog/aws/aws-messaging-cheat-sheet/">SQS, SNS, EventBridge and Kinesis</a></li>
<li><a href="/blog/aws/aws-ai-services-cheat-sheet/">Bedrock, AgentCore and Kiro</a></li>
<li><a href="/blog/aws/aws-security-cheat-sheet/">Cognito, KMS and Secrets</a></li>
<li><a href="/blog/aws/aws-containers-sam-cheat-sheet/">Containers, SAM and CloudFormation</a></li>
<li><a href="/blog/aws/aws-cicd-cheat-sheet/">CI/CD and Deployments</a></li>
<li><a href="/blog/aws/aws-troubleshooting-cheat-sheet/">Troubleshooting and Optimization</a></li>
</ul>
`,headings:[{id:`the-exam`,text:`The Exam`},{id:`the-word-that-decides`,text:`The Word That Decides`},{id:`numbers-to-know-by-heart`,text:`Numbers to Know by Heart`},{id:`pairs-people-mix-up`,text:`Pairs People Mix Up`},{id:`reflexes`,text:`Reflexes`},{id:`each-section-on-one-page`,text:`Each Section on One Page`}],parents:[],related:[{title:`AWS IAM and SDK Cheat Sheet (DVA-C03)`,description:`One page to review IAM and the AWS SDK for the Developer Associate exam: roles, policy evaluation, STS calls, the credentials order, retries, pagination and the traps.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-iam-and-sdk-cheat-sheet/`},{title:`AWS Lambda and API Gateway Cheat Sheet (DVA-C03)`,description:`One page to review Lambda and API Gateway for the Developer Associate exam: limits, retries for each kind of call, SQS and stream settings, authorizers, HTTP or REST API, and error codes.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-lambda-api-gateway-cheat-sheet/`},{title:`AWS Networking and Compute Cheat Sheet (DVA-C03)`,description:`One page to review networking, compute, storage and analytics for the Developer Associate exam: VPC endpoints, load balancers, Route 53, Elastic Beanstalk policies, EBS, EFS and S3, Athena and OpenSearch.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-networking-compute-cheat-sheet/`},{title:`AWS Troubleshooting and Optimization Cheat Sheet (DVA-C03)`,description:`One page to review troubleshooting for the Developer Associate exam: which tool answers which question, metrics to know, error codes, X-Ray annotations, Lambda concurrency and memory.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-troubleshooting-cheat-sheet/`}],relatedPages:[{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-developer-associate-cheat-sheet/`,stepNumber:66,stepCount:67,stageNumber:11,stageTitle:`Exam Practice`,previous:{href:`/learning-paths/aws-developer-associate/aws-developer-associate-study-guide/`,title:`AWS Developer Associate (DVA-C03) Study Guide: Domains, Services and Tips`},next:{href:`/learning-paths/aws-developer-associate/aws-developer-associate-practice-exam/`,title:`AWS Developer Associate Practice Exam (DVA-C03)`}}]})})}));