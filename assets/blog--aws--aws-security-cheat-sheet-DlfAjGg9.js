import{j as e,t}from"./LoaderHider-D6mFFCH-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-Dvl7sJTW.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Cognito, KMS and Secrets Cheat Sheet (DVA-C03)`,description:`One page to review security for the Developer Associate exam: Cognito user pools and identity pools, envelope encryption, S3 encryption options, Secrets Manager or Parameter Store, and certificates.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-security-cheat-sheet/`,html:`<p>Security is 26% of the exam. Three pairs bring most of the points: the two Cognito pools, the kinds of encryption, and the two places for secrets.</p>
<h2 id="keywords-and-answers">Keywords and Answers</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Sign up and sign in</td>
<td>A Cognito <strong>user pool</strong></td>
</tr>
<tr>
<td>Temporary AWS access, guests</td>
<td>A Cognito <strong>identity pool</strong></td>
</tr>
<tr>
<td>Sign in, then upload to S3</td>
<td>User pool, <strong>then</strong> identity pool</td>
</tr>
<tr>
<td>Add a claim to the token</td>
<td>The <strong>pre token generation</strong> trigger</td>
</tr>
<tr>
<td>Each user sees only their own files</td>
<td>A <strong>policy variable</strong> with the user&#39;s identity ID</td>
</tr>
<tr>
<td>Encrypt a large file with KMS</td>
<td><code>GenerateDataKey</code></td>
</tr>
<tr>
<td>Rotate a password by itself</td>
<td><strong>Secrets Manager</strong></td>
</tr>
<tr>
<td>Lowest cost, no rotation</td>
<td><strong>Parameter Store</strong> <code>SecureString</code></td>
</tr>
<tr>
<td>See who used the key</td>
<td><strong>SSE-KMS</strong> and CloudTrail</td>
</tr>
<tr>
<td>Encrypted before it leaves the app</td>
<td><strong>Client-side</strong> encryption</td>
</tr>
<tr>
<td>Find personal data in S3</td>
<td><strong>Macie</strong></td>
</tr>
<tr>
<td>Hide personal data in logs</td>
<td>A CloudWatch Logs <strong>data protection policy</strong></td>
</tr>
<tr>
<td>Refuse HTTP on a bucket</td>
<td>Deny when <code>aws:SecureTransport</code> is <code>false</code></td>
</tr>
</tbody></table>
</div>
<h2 id="user-pool-or-identity-pool">User Pool or Identity Pool?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>User pool</th>
<th>Identity pool</th>
</tr>
</thead>
<tbody><tr>
<td>Question</td>
<td>Who are you?</td>
<td>What may you use in AWS?</td>
</tr>
<tr>
<td>Gives</td>
<td><strong>Tokens</strong> (JWT)</td>
<td><strong>Temporary AWS keys</strong></td>
</tr>
<tr>
<td>For</td>
<td>Your own API</td>
<td>S3 or DynamoDB, straight from the app</td>
</tr>
<tr>
<td>Guests</td>
<td>No</td>
<td><strong>Yes</strong></td>
</tr>
</tbody></table>
</div>
<div data-table-scroll><table>
<thead>
<tr>
<th>Token</th>
<th>Use it to</th>
</tr>
</thead>
<tbody><tr>
<td>ID token</td>
<td>Know who the user is</td>
</tr>
<tr>
<td><strong>Access token</strong></td>
<td>Call an API, with scopes</td>
</tr>
<tr>
<td>Refresh token</td>
<td>Get new ones</td>
</tr>
</tbody></table>
</div>
<p>Employees who need the console → <strong>IAM Identity Center</strong>, not Cognito.</p>
<h2 id="cognito-triggers">Cognito Triggers</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Trigger</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Pre sign-up</td>
<td>Accept only your company&#39;s addresses</td>
</tr>
<tr>
<td>Post confirmation</td>
<td>Create the user in your table</td>
</tr>
<tr>
<td>Pre token generation</td>
<td>Add or remove claims</td>
</tr>
<tr>
<td>User migration</td>
<td>Move users from an old system when they sign in</td>
</tr>
</tbody></table>
</div>
<h2 id="envelope-encryption">Envelope Encryption</h2>
<p><code>Encrypt</code> takes <strong>4 KB</strong> at most. For more:</p>
<ol>
<li>Call <code>GenerateDataKey</code>: you get a plain key and an encrypted one.</li>
<li>Encrypt the file with the <strong>plain</strong> key, then forget it.</li>
<li>Store the <strong>encrypted</strong> key next to the file.</li>
<li>To read: <code>Decrypt</code> the key, then decrypt the file.</li>
</ol>
<h2 id="encryption-in-s3">Encryption in S3</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Option</th>
<th>Choose it when</th>
</tr>
</thead>
<tbody><tr>
<td><strong>SSE-S3</strong></td>
<td>You just want encryption (the default)</td>
</tr>
<tr>
<td><strong>SSE-KMS</strong></td>
<td>You need to control the key and see its use</td>
</tr>
<tr>
<td><strong>DSSE-KMS</strong></td>
<td>A rule asks for two layers</td>
</tr>
<tr>
<td><strong>SSE-C</strong></td>
<td>You keep the key, and send it each time</td>
</tr>
<tr>
<td><strong>Client-side</strong></td>
<td>AWS must never see the data</td>
</tr>
</tbody></table>
</div>
<h2 id="which-kms-key">Which KMS Key?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Key</th>
<th>Remember</th>
</tr>
</thead>
<tbody><tr>
<td>AWS managed</td>
<td>You can&#39;t change its policy, so <strong>no other account</strong></td>
</tr>
<tr>
<td>Customer managed</td>
<td>Your policy, your rotation, cross-account use</td>
</tr>
</tbody></table>
</div>
<h2 id="secrets-manager-or-parameter-store">Secrets Manager or Parameter Store?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Secrets Manager</th>
<th>Parameter Store</th>
</tr>
</thead>
<tbody><tr>
<td>Rotation</td>
<td><strong>Automatic</strong></td>
<td>No</td>
</tr>
<tr>
<td>Price</td>
<td>Per secret and per call</td>
<td><strong>Free</strong> for standard parameters</td>
</tr>
<tr>
<td>Size</td>
<td>64 KB</td>
<td>4 KB, or 8 KB (advanced)</td>
</tr>
<tr>
<td>Other regions</td>
<td>Can be copied</td>
<td>No</td>
</tr>
<tr>
<td>Good for</td>
<td>Passwords, API keys</td>
<td>Settings, with paths like <code>/shop/prod/</code></td>
</tr>
</tbody></table>
</div>
<h2 id="symptom-and-cause">Symptom and Cause</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptom</th>
<th>Cause</th>
</tr>
</thead>
<tbody><tr>
<td>S3 allowed, encrypted object denied</td>
<td><code>kms:Decrypt</code> is missing</td>
</tr>
<tr>
<td>KMS throttles, busy bucket</td>
<td>Turn on <strong>S3 Bucket Keys</strong></td>
</tr>
<tr>
<td>KMS throttles, busy app</td>
<td><strong>Cache</strong> the data keys</td>
</tr>
<tr>
<td>Another account can&#39;t decrypt</td>
<td>Use a <strong>customer managed key</strong></td>
</tr>
<tr>
<td>SNS can&#39;t write to an encrypted queue</td>
<td>The key&#39;s policy must allow SNS</td>
</tr>
</tbody></table>
</div>
<h2 id="last-minute-traps">Last-Minute Traps</h2>
<ul>
<li>A certificate for CloudFront must be in <strong><code>us-east-1</code></strong>.</li>
<li>The <strong>key policy</strong> decides first: without it, an IAM policy isn&#39;t enough.</li>
<li>An <strong>encryption context</strong> isn&#39;t secret, and shows in CloudTrail.</li>
<li>Deleting a KMS key takes <strong>7 to 30 days</strong>.</li>
<li>Read a secret once and <strong>cache</strong> it, not on each request.</li>
</ul>
`,headings:[{id:`keywords-and-answers`,text:`Keywords and Answers`},{id:`user-pool-or-identity-pool`,text:`User Pool or Identity Pool?`},{id:`cognito-triggers`,text:`Cognito Triggers`},{id:`envelope-encryption`,text:`Envelope Encryption`},{id:`encryption-in-s3`,text:`Encryption in S3`},{id:`which-kms-key`,text:`Which KMS Key?`},{id:`secrets-manager-or-parameter-store`,text:`Secrets Manager or Parameter Store?`},{id:`symptom-and-cause`,text:`Symptom and Cause`},{id:`last-minute-traps`,text:`Last-Minute Traps`}],parents:[],related:[{title:`Containers, SAM and CloudFormation Cheat Sheet (DVA-C03)`,description:`One page to review containers, templates and tests for the Developer Associate exam: ECR, the two ECS roles, Fargate, health probes, CloudFormation functions and errors, SAM commands and AppConfig.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-containers-sam-cheat-sheet/`},{title:`DynamoDB, S3 and Caching Cheat Sheet (DVA-C03)`,description:`One page to review data stores for the Developer Associate exam: DynamoDB keys, indexes and capacity math, S3 uploads and storage classes, DAX, ElastiCache, RDS and CloudFront.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-data-stores-cheat-sheet/`},{title:`SQS, SNS, EventBridge and Kinesis Cheat Sheet (DVA-C03)`,description:`One page to review messaging for the Developer Associate exam: which service to choose, SQS timeouts and FIFO groups, Kinesis shard math, Firehose, and Standard or Express workflows.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-messaging-cheat-sheet/`},{title:`Amazon Bedrock AgentCore Explained: Running AI Agents in Production`,description:`What Amazon Bedrock AgentCore does for a developer: Runtime, Memory, Gateway, Identity, Policy and Observability, how to deploy an agent, and when a simple Bedrock call or Step Functions is enough.`,date:`2026-12-27`,urlPath:`/blog/aws/amazon-bedrock-agentcore-explained/`}],relatedPages:[{title:`AWS Security Quiz (DVA-C03)`,description:`Exam-style questions on Cognito, KMS and envelope encryption, Secrets Manager, certificates, personal data, and securing AI services with Amazon Bedrock.`,urlPath:`/quiz/aws-security/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-security-cheat-sheet/`,stepNumber:43,stepCount:67,stageNumber:7,stageTitle:`Security`,previous:{href:`/learning-paths/aws-developer-associate/aws-encryption-and-secrets/`,title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`},next:{href:`/learning-paths/aws-developer-associate/aws-security-quiz/`,title:`AWS Security Quiz (DVA-C03)`}}]})})}));