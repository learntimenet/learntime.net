import{j as e,t}from"./LoaderHider-V1FelGKi.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DEn3X9F9.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`AWS IAM and SDK Cheat Sheet (DVA-C03)`,description:`One page to review IAM and the AWS SDK for the Developer Associate exam: roles, policy evaluation, STS calls, the credentials order, retries, pagination and the traps.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-iam-and-sdk-cheat-sheet/`,html:`<p>Every domain of the exam uses IAM. Read this page the day before, and cover the right column to test yourself.</p>
<h2 id="keywords-and-answers">Keywords and Answers</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Most secure, no stored credentials</td>
<td>An IAM <strong>role</strong></td>
</tr>
<tr>
<td>Code on EC2 needs S3</td>
<td>An <strong>instance profile</strong></td>
</tr>
<tr>
<td>Code in a container needs DynamoDB</td>
<td>The ECS <strong>task role</strong></td>
</tr>
<tr>
<td>Another account must read your data</td>
<td>A role in your account, and <code>sts:AssumeRole</code></td>
</tr>
<tr>
<td>A third party assumes your role</td>
<td>An <strong>external ID</strong> in the trust policy</td>
</tr>
<tr>
<td>GitHub Actions deploys to AWS</td>
<td>An <strong>OIDC provider</strong>, <code>AssumeRoleWithWebIdentity</code></td>
</tr>
<tr>
<td>Employees sign in to several accounts</td>
<td>IAM Identity Center</td>
</tr>
<tr>
<td>Which identity is my code using?</td>
<td><code>aws sts get-caller-identity</code></td>
</tr>
<tr>
<td>Test a policy without making the call</td>
<td>The IAM policy simulator</td>
</tr>
<tr>
<td>Find permissions nobody uses</td>
<td>IAM Access Analyzer</td>
</tr>
<tr>
<td>Who made this call?</td>
<td>CloudTrail</td>
</tr>
</tbody></table>
</div>
<h2 id="which-policy-wins">Which Policy Wins</h2>
<ol>
<li>Nothing says yes → <strong>denied</strong>.</li>
<li>One <code>Allow</code> → allowed.</li>
<li>One explicit <code>Deny</code>, anywhere → <strong>denied</strong>, whatever else allows it.</li>
</ol>
<p>A <strong>permissions boundary</strong> and an <strong>SCP</strong> only set a ceiling. They never give a right.</p>
<h2 id="don-t-mix-them-up">Don&#39;t Mix Them Up</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>This</th>
<th>Or that</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Trust policy</strong>: who may assume the role</td>
<td><strong>Permissions policy</strong>: what the role may do</td>
</tr>
<tr>
<td><strong>Identity policy</strong>: attached to a user or role</td>
<td><strong>Resource policy</strong>: attached to a bucket or queue, has a <code>Principal</code></td>
</tr>
<tr>
<td><strong>Execution role</strong> (Lambda): what the function may call</td>
<td><strong>Resource policy</strong> (Lambda): who may call the function</td>
</tr>
<tr>
<td><strong><code>AssumeRole</code></strong>: become another role</td>
<td><strong><code>PassRole</code></strong>: give a role to a service</td>
</tr>
</tbody></table>
</div>
<h2 id="sts-calls">STS Calls</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Call</th>
<th>Use it for</th>
</tr>
</thead>
<tbody><tr>
<td><code>AssumeRole</code></td>
<td>Another role, often in another account</td>
</tr>
<tr>
<td><code>AssumeRoleWithWebIdentity</code></td>
<td>A token from an OpenID Connect provider</td>
</tr>
<tr>
<td><code>AssumeRoleWithSAML</code></td>
<td>A company directory</td>
</tr>
<tr>
<td><code>GetSessionToken</code></td>
<td>A user who must give an <strong>MFA</strong> code</td>
</tr>
<tr>
<td><code>DecodeAuthorizationMessage</code></td>
<td>Read an encoded error, for example from EC2</td>
</tr>
</tbody></table>
</div>
<p>Temporary credentials have <strong>three</strong> parts: an access key ID, a secret key and a <strong>session token</strong>. They last one hour by default with <code>AssumeRole</code>.</p>
<h2 id="where-the-sdk-finds-credentials">Where the SDK Finds Credentials</h2>
<p>The first place that has some wins. The order is roughly:</p>
<ol>
<li>The code itself</li>
<li>Environment variables</li>
<li>Profiles in <code>~/.aws</code></li>
<li>The container&#39;s role</li>
<li>The instance&#39;s role</li>
</ol>
<p><strong>Trap:</strong> an old <code>AWS_ACCESS_KEY_ID</code> on an EC2 instance wins over the right role. Remove it.</p>
<h2 id="retry-or-not">Retry or Not?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Error</th>
<th>Retry?</th>
</tr>
</thead>
<tbody><tr>
<td><code>429</code>, <code>ThrottlingException</code></td>
<td>Yes: <strong>exponential backoff with jitter</strong></td>
</tr>
<tr>
<td><code>500</code>, <code>503</code></td>
<td>Yes</td>
</tr>
<tr>
<td><code>400 ValidationException</code></td>
<td>No: fix the request</td>
</tr>
<tr>
<td><code>403 AccessDenied</code></td>
<td>No: fix the policy</td>
</tr>
<tr>
<td><code>ConditionalCheckFailedException</code></td>
<td>No: read the item again</td>
</tr>
</tbody></table>
</div>
<h2 id="cli-and-pages-of-results">CLI and Pages of Results</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Need</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td>A long list times out</td>
<td><code>--page-size</code>: smaller calls, same result</td>
</tr>
<tr>
<td>Only the first results</td>
<td><code>--max-items</code></td>
</tr>
<tr>
<td>Choose fields in the output</td>
<td><code>--query</code></td>
</tr>
<tr>
<td>Check your EC2 rights without acting</td>
<td><code>--dry-run</code></td>
</tr>
<tr>
<td>All the results, in code</td>
<td>A <strong>paginator</strong></td>
</tr>
</tbody></table>
</div>
<p><code>Query</code> and <code>Scan</code> stop at 1 MB, and <code>ListObjectsV2</code> at 1,000 keys. If you ignore the token, you lose data without any error.</p>
<h2 id="last-minute-traps">Last-Minute Traps</h2>
<ul>
<li><code>&quot;Action&quot;: &quot;*&quot;</code> works, and is never the best answer.</li>
<li>A wrong region gives <code>ResourceNotFoundException</code>, not a permission error.</li>
<li>A deployment that fails on <code>iam:PassRole</code> needs that right on the <strong>deployer</strong>, not on the function.</li>
</ul>
`,headings:[{id:`keywords-and-answers`,text:`Keywords and Answers`},{id:`which-policy-wins`,text:`Which Policy Wins`},{id:`don-t-mix-them-up`,text:`Don't Mix Them Up`},{id:`sts-calls`,text:`STS Calls`},{id:`where-the-sdk-finds-credentials`,text:`Where the SDK Finds Credentials`},{id:`retry-or-not`,text:`Retry or Not?`},{id:`cli-and-pages-of-results`,text:`CLI and Pages of Results`},{id:`last-minute-traps`,text:`Last-Minute Traps`}],parents:[],related:[{title:`AWS Lambda and API Gateway Cheat Sheet (DVA-C03)`,description:`One page to review Lambda and API Gateway for the Developer Associate exam: limits, retries for each kind of call, SQS and stream settings, authorizers, HTTP or REST API, and error codes.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-lambda-api-gateway-cheat-sheet/`},{title:`AWS Networking and Compute Cheat Sheet (DVA-C03)`,description:`One page to review networking, compute, storage and analytics for the Developer Associate exam: VPC endpoints, load balancers, Route 53, Elastic Beanstalk policies, EBS, EFS and S3, Athena and OpenSearch.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-networking-compute-cheat-sheet/`},{title:`AWS Troubleshooting and Optimization Cheat Sheet (DVA-C03)`,description:`One page to review troubleshooting for the Developer Associate exam: which tool answers which question, metrics to know, error codes, X-Ray annotations, Lambda concurrency and memory.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-troubleshooting-cheat-sheet/`},{title:`Bedrock, AgentCore and Kiro Cheat Sheet (DVA-C03)`,description:`One page to review the AI services of the Developer Associate exam: which one to choose, the Bedrock APIs and errors, Guardrails, prompt injection, the parts of AgentCore, and Kiro.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-ai-services-cheat-sheet/`}],relatedPages:[{title:`AWS IAM and SDK Quiz (DVA-C03)`,description:`Exam-style questions on IAM roles and policies, STS, cross-account access, SDK credentials, retries and pagination, for the AWS Developer Associate exam.`,urlPath:`/quiz/aws-iam-and-sdk/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-iam-and-sdk-cheat-sheet/`,stepNumber:4,stepCount:69,stageNumber:1,stageTitle:`AWS Foundations`,previous:{href:`/learning-paths/aws-developer-associate/aws-cli-and-sdks/`,title:`AWS CLI and SDKs: Credentials, Regions, Retries and Pagination`},next:{href:`/learning-paths/aws-developer-associate/aws-iam-and-sdk-quiz/`,title:`AWS IAM and SDK Quiz (DVA-C03)`}}]})})}));