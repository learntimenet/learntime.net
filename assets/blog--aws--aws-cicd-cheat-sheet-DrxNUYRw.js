import{j as e,t}from"./LoaderHider-Dg2G0-y9.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BL_LHEF-.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`AWS CI/CD and Deployments Cheat Sheet (DVA-C03)`,description:`One page to review CI/CD for the Developer Associate exam: CodePipeline, CodeBuild and CodeDeploy, buildspec and appspec, deployment strategies, Lambda aliases, hooks and rollbacks.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-cicd-cheat-sheet/`,html:`<p>Learn which service does what, which file goes with it, and the word that points to each way of deploying.</p>
<h2 id="which-service-which-file">Which Service, Which File?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Service</th>
<th>Its job</th>
<th>Its file</th>
</tr>
</thead>
<tbody><tr>
<td><strong>CodePipeline</strong></td>
<td>Runs the stages in order</td>
<td>–</td>
</tr>
<tr>
<td><strong>CodeBuild</strong></td>
<td>Compiles, tests, packages</td>
<td><code>buildspec.yml</code></td>
</tr>
<tr>
<td><strong>CodeDeploy</strong></td>
<td>Deploys to EC2, ECS or Lambda</td>
<td><code>appspec.yml</code></td>
</tr>
<tr>
<td><strong>CodeArtifact</strong></td>
<td>Keeps private packages</td>
<td>–</td>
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
<td>Somebody must say yes before production</td>
<td>A <strong>manual approval</strong> action</td>
</tr>
<tr>
<td>Private npm or Maven packages</td>
<td><strong>CodeArtifact</strong></td>
</tr>
<tr>
<td>The build can&#39;t run Docker</td>
<td><strong>Privileged mode</strong></td>
</tr>
<tr>
<td>The build needs a secret</td>
<td><code>env</code>, then <code>secrets-manager</code>, in the buildspec</td>
</tr>
<tr>
<td>The build must reach a private database</td>
<td>A <strong>VPC</strong> configuration</td>
</tr>
<tr>
<td>Slow builds</td>
<td>A <strong>cache</strong>, or a larger machine</td>
</tr>
<tr>
<td>Test the new version before users</td>
<td>The <code>BeforeAllowTraffic</code> hook</td>
</tr>
<tr>
<td>Go back by itself when errors rise</td>
<td>A <strong>CloudWatch alarm</strong> with automatic rollback</td>
</tr>
<tr>
<td>The other account can&#39;t read the artifact</td>
<td>A <strong>customer managed</strong> KMS key</td>
</tr>
</tbody></table>
</div>
<h2 id="the-phases-of-a-buildspec">The Phases of a Buildspec</h2>
<p><code>install</code> → <code>pre_build</code> → <code>build</code> → <code>post_build</code></p>
<p><strong>Trap:</strong> <code>post_build</code> runs even when <code>build</code> failed. Test <code>CODEBUILD_BUILD_SUCCEEDING</code> before you push an image.</p>
<h2 id="which-strategy">Which Strategy?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Strategy</th>
</tr>
</thead>
<tbody><tr>
<td>Quick, a short stop is fine</td>
<td><strong>All at once</strong></td>
</tr>
<tr>
<td>No extra cost, less capacity is fine</td>
<td><strong>Rolling</strong></td>
</tr>
<tr>
<td>New servers in the same environment</td>
<td><strong>Immutable</strong></td>
</tr>
<tr>
<td>Go back at once, two full environments</td>
<td><strong>Blue/green</strong></td>
</tr>
<tr>
<td>A small share first, then all the rest</td>
<td><strong>Canary</strong></td>
</tr>
<tr>
<td>Equal steps at equal times</td>
<td><strong>Linear</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="read-the-name">Read the Name</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Setting</th>
<th>It means</th>
</tr>
</thead>
<tbody><tr>
<td><code>Canary10Percent5Minutes</code></td>
<td>10%, five minutes later 100%</td>
</tr>
<tr>
<td><code>Linear10PercentEvery1Minute</code></td>
<td>10% more each minute</td>
</tr>
<tr>
<td><code>AllAtOnce</code></td>
<td>Everything now</td>
</tr>
</tbody></table>
</div>
<h2 id="lambda-versions-and-aliases">Lambda Versions and Aliases</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Word</th>
<th>Remember</th>
</tr>
</thead>
<tbody><tr>
<td><code>$LATEST</code></td>
<td>The one you edit</td>
</tr>
<tr>
<td>Version</td>
<td>A number; it <strong>never changes</strong></td>
</tr>
<tr>
<td>Alias</td>
<td>A name that points to a version, or shares traffic between <strong>two</strong></td>
</tr>
</tbody></table>
</div>
<p>An alias can&#39;t share traffic with <code>$LATEST</code>: <strong>publish a version</strong> first.</p>
<h2 id="codedeploy-hooks">CodeDeploy Hooks</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Target</th>
<th>Hooks to know</th>
</tr>
</thead>
<tbody><tr>
<td>Lambda</td>
<td><code>BeforeAllowTraffic</code>, <code>AfterAllowTraffic</code></td>
</tr>
<tr>
<td>ECS</td>
<td>The same, and hooks around the <strong>test traffic</strong></td>
</tr>
<tr>
<td>EC2</td>
<td><code>ApplicationStop</code>, <code>BeforeInstall</code>, <code>AfterInstall</code>, <code>ApplicationStart</code>, <code>ValidateService</code></td>
</tr>
</tbody></table>
</div>
<p>EC2 also needs the <strong>CodeDeploy agent</strong>, and a role that can read the artifacts.</p>
<h2 id="change-a-database-safely">Change a Database Safely</h2>
<p>Two versions run together during most deployments. So:</p>
<ol>
<li><strong>Add</strong> the new column.</li>
<li>Release code that supports <strong>both</strong>.</li>
<li>Copy the old data.</li>
<li><strong>Remove</strong> the old column in a later release.</li>
</ol>
<h2 id="last-minute-traps">Last-Minute Traps</h2>
<ul>
<li>A CodeDeploy rollback is a <strong>new deployment</strong> of the last good revision.</li>
<li>With a DNS switch, some users keep the old address until the TTL ends.</li>
<li>In ECS, the <strong>circuit breaker</strong> goes back when new tasks don&#39;t become healthy.</li>
<li>Generated code goes through the same tests, scans and review as yours.</li>
</ul>
`,headings:[{id:`which-service-which-file`,text:`Which Service, Which File?`},{id:`keywords-and-answers`,text:`Keywords and Answers`},{id:`the-phases-of-a-buildspec`,text:`The Phases of a Buildspec`},{id:`which-strategy`,text:`Which Strategy?`},{id:`read-the-name`,text:`Read the Name`},{id:`lambda-versions-and-aliases`,text:`Lambda Versions and Aliases`},{id:`codedeploy-hooks`,text:`CodeDeploy Hooks`},{id:`change-a-database-safely`,text:`Change a Database Safely`},{id:`last-minute-traps`,text:`Last-Minute Traps`}],parents:[],related:[{title:`AWS Developer Associate Cheat Sheet: The Whole Exam (DVA-C03)`,description:`The whole AWS Developer Associate exam on one page: the numbers to know by heart, the pairs people mix up, what each error means, and the word that decides an answer.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-developer-associate-cheat-sheet/`},{title:`AWS IAM and SDK Cheat Sheet (DVA-C03)`,description:`One page to review IAM and the AWS SDK for the Developer Associate exam: roles, policy evaluation, STS calls, the credentials order, retries, pagination and the traps.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-iam-and-sdk-cheat-sheet/`},{title:`AWS Lambda and API Gateway Cheat Sheet (DVA-C03)`,description:`One page to review Lambda and API Gateway for the Developer Associate exam: limits, retries for each kind of call, SQS and stream settings, authorizers, HTTP or REST API, and error codes.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-lambda-api-gateway-cheat-sheet/`},{title:`AWS Networking and Compute Cheat Sheet (DVA-C03)`,description:`One page to review networking, compute, storage and analytics for the Developer Associate exam: VPC endpoints, load balancers, Route 53, Elastic Beanstalk policies, EBS, EFS and S3, Athena and OpenSearch.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-networking-compute-cheat-sheet/`}],relatedPages:[{title:`AWS CI/CD and Deployment Quiz (DVA-C03)`,description:`Exam-style questions on CodePipeline, CodeBuild and CodeDeploy, Lambda aliases, blue/green and canary releases, rollbacks and AI-assisted development.`,urlPath:`/quiz/aws-cicd/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-cicd-cheat-sheet/`,stepNumber:54,stepCount:67,stageNumber:9,stageTitle:`CI/CD and Safe Releases`,previous:{href:`/learning-paths/aws-developer-associate/aws-deployment-strategies/`,title:`Deployment Strategies on AWS: Blue/Green, Canary and Lambda Aliases`},next:{href:`/learning-paths/aws-developer-associate/aws-cicd-quiz/`,title:`AWS CI/CD and Deployment Quiz (DVA-C03)`}}]})})}));