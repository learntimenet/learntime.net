import{j as e,t}from"./LoaderHider-Dzvs5Ya-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C4jjzc5N.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`AWS Networking and Compute Cheat Sheet (DVA-C03)`,description:`One page to review networking, compute, storage and analytics for the Developer Associate exam: VPC endpoints, load balancers, Route 53, Elastic Beanstalk policies, EBS, EFS and S3, Athena and OpenSearch.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-networking-compute-cheat-sheet/`,html:`<p>You don&#39;t design networks in this exam. You must know which piece blocks a request, and which service fits a need.</p>
<h2 id="keywords-and-answers">Keywords and Answers</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Private subnet to the internet</td>
<td>A <strong>NAT gateway</strong></td>
</tr>
<tr>
<td>Private subnet to S3 or DynamoDB, lowest cost</td>
<td>A <strong>gateway endpoint</strong> (free)</td>
</tr>
<tr>
<td>Private access to another AWS service</td>
<td>An <strong>interface endpoint</strong> (PrivateLink)</td>
</tr>
<tr>
<td><code>/api</code> and <code>/images</code> to different services</td>
<td>An <strong>Application</strong> Load Balancer</td>
</tr>
<tr>
<td>One fixed IP address</td>
<td>A <strong>Network</strong> Load Balancer</td>
</tr>
<tr>
<td>Too many requests from a few addresses</td>
<td>A WAF <strong>rate-based rule</strong></td>
</tr>
<tr>
<td>Point <code>example.com</code> to CloudFront</td>
<td>An <strong>alias</strong> record</td>
</tr>
<tr>
<td>5% of users to the new version, with DNS</td>
<td><strong>Weighted</strong> routing</td>
</tr>
<tr>
<td>A web app with little setup</td>
<td><strong>Elastic Beanstalk</strong></td>
</tr>
<tr>
<td>A React site from Git</td>
<td><strong>Amplify</strong> Hosting</td>
</tr>
<tr>
<td><code>Unable to locate credentials</code> on EC2</td>
<td>An <strong>instance profile</strong></td>
</tr>
<tr>
<td>Several instances share files</td>
<td><strong>EFS</strong></td>
</tr>
<tr>
<td>SQL on files in S3</td>
<td><strong>Athena</strong></td>
</tr>
<tr>
<td>Search words in a text</td>
<td><strong>OpenSearch</strong></td>
</tr>
<tr>
<td>Dashboards for managers</td>
<td><strong>Amazon Quick</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="timeout-or-accessdenied">Timeout or AccessDenied?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>You see</th>
<th>Look at</th>
</tr>
</thead>
<tbody><tr>
<td>The call hangs, then times out</td>
<td>The <strong>network</strong>: security group, route, NAT</td>
</tr>
<tr>
<td><code>AccessDenied</code>, fast</td>
<td><strong>IAM</strong>: the network works</td>
</tr>
</tbody></table>
</div>
<h2 id="security-group-or-network-acl">Security Group or Network ACL?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Security group</th>
<th>Network ACL</th>
</tr>
</thead>
<tbody><tr>
<td>Protects</td>
<td>One resource</td>
<td>A whole subnet</td>
</tr>
<tr>
<td>Rules</td>
<td>Allow only</td>
<td>Allow and deny</td>
</tr>
<tr>
<td>Answers</td>
<td>Pass by themselves (<strong>stateful</strong>)</td>
<td>Need a rule (<strong>stateless</strong>)</td>
</tr>
</tbody></table>
</div>
<h2 id="load-balancer-errors">Load Balancer Errors</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Status</th>
<th>It means</th>
</tr>
</thead>
<tbody><tr>
<td><code>502</code></td>
<td>The app closed the connection, or answered badly</td>
</tr>
<tr>
<td><code>503</code></td>
<td>No target, or no capacity</td>
</tr>
<tr>
<td><code>504</code></td>
<td>The app is too slow, or can&#39;t be reached</td>
</tr>
</tbody></table>
</div>
<p>The user&#39;s address is in the <strong><code>X-Forwarded-For</code></strong> header.</p>
<h2 id="route-53">Route 53</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Policy</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td>Weighted</td>
<td>Share the traffic</td>
</tr>
<tr>
<td>Latency</td>
<td>The fastest region for each user</td>
</tr>
<tr>
<td>Failover</td>
<td>A backup when the health check fails</td>
</tr>
<tr>
<td>Geolocation</td>
<td>The user&#39;s country</td>
</tr>
</tbody></table>
</div>
<h2 id="elastic-beanstalk-deployments">Elastic Beanstalk Deployments</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Policy</th>
<th>Capacity</th>
<th>Extra cost</th>
</tr>
</thead>
<tbody><tr>
<td>All at once</td>
<td><strong>None</strong> for a moment</td>
<td>No</td>
</tr>
<tr>
<td>Rolling</td>
<td>Reduced</td>
<td>No</td>
</tr>
<tr>
<td>Rolling with additional batch</td>
<td><strong>Full</strong></td>
<td>A little</td>
</tr>
<tr>
<td>Immutable</td>
<td>Full, the <strong>safest way back</strong></td>
<td>Double, for a moment</td>
</tr>
<tr>
<td>Traffic splitting</td>
<td>Full, some users first</td>
<td>Double, for a moment</td>
</tr>
</tbody></table>
</div>
<p>For <strong>blue/green</strong>, copy the environment, then <strong>swap the URLs</strong>. Settings go in <code>.ebextensions/</code>.</p>
<h2 id="ebs-efs-or-s3">EBS, EFS or S3?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>EBS</th>
<th>EFS</th>
<th>S3</th>
</tr>
</thead>
<tbody><tr>
<td>What</td>
<td>A disk</td>
<td>A shared folder</td>
<td>Objects behind an API</td>
</tr>
<tr>
<td>Who</td>
<td>One instance, <strong>one zone</strong></td>
<td>Many clients, many zones</td>
<td>Anyone who can call it</td>
</tr>
<tr>
<td>For</td>
<td>A system disk, a database</td>
<td>Shared files, also for Lambda</td>
<td>Images, backups, data</td>
</tr>
</tbody></table>
</div>
<h2 id="athena-costs-too-much">Athena Costs Too Much?</h2>
<ol>
<li><strong>Partition</strong> the files, for example by day.</li>
<li>Use <strong>Parquet</strong>.</li>
<li>Compress, and avoid thousands of tiny files.</li>
</ol>
<h2 id="last-minute-traps">Last-Minute Traps</h2>
<ul>
<li>A Lambda function in a <strong>public</strong> subnet still has no internet.</li>
<li>WAF can&#39;t be attached to a Network Load Balancer.</li>
<li><strong>User data</strong> runs only at the first start.</li>
<li>An <strong>instance store</strong> disk is lost when the instance stops.</li>
<li>Keep the production database <strong>outside</strong> the Beanstalk environment.</li>
<li>Scale workers on the <strong>messages per instance</strong>, not on the CPU.</li>
</ul>
`,headings:[{id:`keywords-and-answers`,text:`Keywords and Answers`},{id:`timeout-or-accessdenied`,text:`Timeout or AccessDenied?`},{id:`security-group-or-network-acl`,text:`Security Group or Network ACL?`},{id:`load-balancer-errors`,text:`Load Balancer Errors`},{id:`route-53`,text:`Route 53`},{id:`elastic-beanstalk-deployments`,text:`Elastic Beanstalk Deployments`},{id:`ebs-efs-or-s3`,text:`EBS, EFS or S3?`},{id:`athena-costs-too-much`,text:`Athena Costs Too Much?`},{id:`last-minute-traps`,text:`Last-Minute Traps`}],parents:[],related:[{title:`AWS Troubleshooting and Optimization Cheat Sheet (DVA-C03)`,description:`One page to review troubleshooting for the Developer Associate exam: which tool answers which question, metrics to know, error codes, X-Ray annotations, Lambda concurrency and memory.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-troubleshooting-cheat-sheet/`},{title:`Bedrock, AgentCore and Kiro Cheat Sheet (DVA-C03)`,description:`One page to review the AI services of the Developer Associate exam: which one to choose, the Bedrock APIs and errors, Guardrails, prompt injection, the parts of AgentCore, and Kiro.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-ai-services-cheat-sheet/`},{title:`Cognito, KMS and Secrets Cheat Sheet (DVA-C03)`,description:`One page to review security for the Developer Associate exam: Cognito user pools and identity pools, envelope encryption, S3 encryption options, Secrets Manager or Parameter Store, and certificates.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-security-cheat-sheet/`},{title:`Containers, SAM and CloudFormation Cheat Sheet (DVA-C03)`,description:`One page to review containers, templates and tests for the Developer Associate exam: ECR, the two ECS roles, Fargate, health probes, CloudFormation functions and errors, SAM commands and AppConfig.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-containers-sam-cheat-sheet/`}],relatedPages:[{title:`AWS Networking, Compute and Analytics Quiz (DVA-C03)`,description:`Exam-style questions on VPC endpoints, load balancers, Route 53, WAF, Elastic Beanstalk, EC2, EFS, Amplify, Athena, OpenSearch and Aurora.`,urlPath:`/quiz/aws-networking-and-compute/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-networking-compute-cheat-sheet/`,stepNumber:23,stepCount:67,stageNumber:4,stageTitle:`Networking, Compute and Analytics`,previous:{href:`/learning-paths/aws-developer-associate/aws-search-and-analytics-for-developers/`,title:`Athena, OpenSearch, Aurora and Amazon Quick: Search and Analytics for Developers`},next:{href:`/learning-paths/aws-developer-associate/aws-networking-and-compute-quiz/`,title:`AWS Networking, Compute and Analytics Quiz (DVA-C03)`}}]})})}));