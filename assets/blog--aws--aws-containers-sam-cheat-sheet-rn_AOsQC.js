import{j as e,t}from"./LoaderHider-BczCAS_E.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BjbJTDFS.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Containers, SAM and CloudFormation Cheat Sheet (DVA-C03)`,description:`One page to review containers, templates and tests for the Developer Associate exam: ECR, the two ECS roles, Fargate, health probes, CloudFormation functions and errors, SAM commands and AppConfig.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-containers-sam-cheat-sheet/`,html:`<p>Containers count more in DVA-C03 than before. Learn the two ECS roles first: they come back in many questions.</p>
<h2 id="keywords-and-answers">Keywords and Answers</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Containers without servers</td>
<td><strong>Fargate</strong></td>
</tr>
<tr>
<td>The team already uses Kubernetes</td>
<td><strong>EKS</strong></td>
</tr>
<tr>
<td>Somebody replaced an image&#39;s tag</td>
<td><strong>Tag immutability</strong></td>
</tr>
<tr>
<td>Old images cost too much</td>
<td>An ECR <strong>lifecycle policy</strong></td>
</tr>
<tr>
<td>See the changes before the update</td>
<td>A <strong>change set</strong></td>
</tr>
<tr>
<td>Keep the database when the stack goes</td>
<td><code>DeletionPolicy: Retain</code></td>
</tr>
<tr>
<td>Use a value from another stack</td>
<td><code>Export</code> and <code>!ImportValue</code></td>
</tr>
<tr>
<td>The same stack in many accounts</td>
<td><strong>StackSets</strong></td>
</tr>
<tr>
<td>Somebody changed a resource by hand</td>
<td><strong>Drift detection</strong></td>
</tr>
<tr>
<td>Infrastructure in Python or TypeScript</td>
<td>The <strong>CDK</strong></td>
</tr>
<tr>
<td>Run a function on your machine</td>
<td><code>sam local invoke</code></td>
</tr>
<tr>
<td>The front end waits for the API</td>
<td>A <strong>mock integration</strong></td>
</tr>
<tr>
<td>Turn on a feature without a deployment</td>
<td><strong>AppConfig</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="the-two-ecs-roles">The Two ECS Roles</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Execution role</th>
<th>Task role</th>
</tr>
</thead>
<tbody><tr>
<td>Used by</td>
<td><strong>ECS</strong>, to start the task</td>
<td><strong>Your code</strong></td>
</tr>
<tr>
<td>For</td>
<td>Pull the image, read secrets, send logs</td>
<td>Call S3, DynamoDB, SQS</td>
</tr>
<tr>
<td>When it&#39;s wrong</td>
<td>The task doesn&#39;t start</td>
<td>The app gets <code>AccessDenied</code></td>
</tr>
</tbody></table>
</div>
<h2 id="ecs-words">ECS Words</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Word</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>Task definition</td>
<td>The recipe; each change makes a <strong>revision</strong></td>
</tr>
<tr>
<td>Task</td>
<td>A running copy</td>
</tr>
<tr>
<td>Service</td>
<td>Keeps the right number of tasks</td>
</tr>
<tr>
<td>Cluster</td>
<td>Where the tasks run</td>
</tr>
</tbody></table>
</div>
<h2 id="a-container-fails-why">A Container Fails: Why?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptom</th>
<th>Cause</th>
</tr>
</thead>
<tbody><tr>
<td><code>CannotPullContainerError</code></td>
<td>Execution role, or no network path to ECR</td>
</tr>
<tr>
<td><code>exec format error</code></td>
<td>Built for another processor: use <code>--platform linux/amd64</code></td>
</tr>
<tr>
<td>Exit code <code>137</code></td>
<td>Out of <strong>memory</strong></td>
</tr>
<tr>
<td>Killed while it starts</td>
<td>Add a health check <strong>grace period</strong></td>
</tr>
<tr>
<td>Requests reach a pod too early</td>
<td>Add a <strong>readiness</strong> probe</td>
</tr>
</tbody></table>
</div>
<div data-table-scroll><table>
<thead>
<tr>
<th>Probe fails</th>
<th>Then</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Liveness</strong></td>
<td>The container is <strong>restarted</strong></td>
</tr>
<tr>
<td><strong>Readiness</strong></td>
<td>It gets <strong>no traffic</strong>, and keeps running</td>
</tr>
</tbody></table>
</div>
<h2 id="cloudformation-functions">CloudFormation Functions</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Function</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>!Ref</code></td>
<td>A parameter, or a resource&#39;s main ID</td>
</tr>
<tr>
<td><code>!GetAtt</code></td>
<td>Another attribute, like an ARN</td>
</tr>
<tr>
<td><code>!Sub</code></td>
<td>A text with variables</td>
</tr>
<tr>
<td><code>!FindInMap</code></td>
<td>A value from <code>Mappings</code></td>
</tr>
<tr>
<td><code>!ImportValue</code></td>
<td>A value another stack exports</td>
</tr>
</tbody></table>
</div>
<p>Only the <code>Resources</code> section is required.</p>
<h2 id="a-stack-fails-what-now">A Stack Fails: What Now?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Status or error</th>
<th>Do this</th>
</tr>
</thead>
<tbody><tr>
<td><code>CREATE_FAILED</code></td>
<td>Read the <strong>first</strong> failure in the events</td>
</tr>
<tr>
<td><code>ROLLBACK_COMPLETE</code> after a creation</td>
<td><strong>Delete</strong> the stack, and create it again</td>
</tr>
<tr>
<td><code>UPDATE_ROLLBACK_FAILED</code></td>
<td>Fix the cause, then continue the rollback</td>
</tr>
<tr>
<td><code>InsufficientCapabilitiesException</code></td>
<td>Add <code>--capabilities CAPABILITY_NAMED_IAM</code></td>
</tr>
<tr>
<td>Unknown type <code>AWS::Serverless::Function</code></td>
<td>Add the <strong><code>Transform</code></strong> line</td>
</tr>
</tbody></table>
</div>
<h2 id="sam-commands">SAM Commands</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Command</th>
<th>It does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sam build</code></td>
<td>Prepares the code and its libraries</td>
</tr>
<tr>
<td><code>sam local generate-event s3 put</code></td>
<td>Makes a sample event</td>
</tr>
<tr>
<td><code>sam local invoke</code></td>
<td>Runs one function, once</td>
</tr>
<tr>
<td><code>sam local start-api</code></td>
<td>Runs the API on your machine</td>
</tr>
<tr>
<td><code>sam deploy --guided</code></td>
<td>Deploys, and saves your answers</td>
</tr>
<tr>
<td><code>sam logs --tail</code></td>
<td>Shows the logs as they arrive</td>
</tr>
</tbody></table>
</div>
<h2 id="where-does-the-setting-go">Where Does the Setting Go?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Setting</th>
<th>Place</th>
</tr>
</thead>
<tbody><tr>
<td>Changes with a deployment</td>
<td>An environment variable</td>
</tr>
<tr>
<td>Shared by several apps</td>
<td>Parameter Store</td>
</tr>
<tr>
<td>A secret</td>
<td>Secrets Manager</td>
</tr>
<tr>
<td>Changes while the app runs</td>
<td><strong>AppConfig</strong>: checked, gradual, with rollback</td>
</tr>
</tbody></table>
</div>
<h2 id="last-minute-traps">Last-Minute Traps</h2>
<ul>
<li><code>sam local</code> uses <strong>your</strong> rights, not those of the function&#39;s role.</li>
<li>Changing a table&#39;s key <strong>replaces</strong> the table: the new one is empty.</li>
<li>A stack can&#39;t be deleted while another one imports its value.</li>
<li>Don&#39;t test the database in a liveness probe.</li>
<li>Build <strong>once</strong>, and send the same package from test to production.</li>
</ul>
`,headings:[{id:`keywords-and-answers`,text:`Keywords and Answers`},{id:`the-two-ecs-roles`,text:`The Two ECS Roles`},{id:`ecs-words`,text:`ECS Words`},{id:`a-container-fails-why`,text:`A Container Fails: Why?`},{id:`cloudformation-functions`,text:`CloudFormation Functions`},{id:`a-stack-fails-what-now`,text:`A Stack Fails: What Now?`},{id:`sam-commands`,text:`SAM Commands`},{id:`where-does-the-setting-go`,text:`Where Does the Setting Go?`},{id:`last-minute-traps`,text:`Last-Minute Traps`}],parents:[],related:[{title:`DynamoDB, S3 and Caching Cheat Sheet (DVA-C03)`,description:`One page to review data stores for the Developer Associate exam: DynamoDB keys, indexes and capacity math, S3 uploads and storage classes, DAX, ElastiCache, RDS and CloudFront.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-data-stores-cheat-sheet/`},{title:`SQS, SNS, EventBridge and Kinesis Cheat Sheet (DVA-C03)`,description:`One page to review messaging for the Developer Associate exam: which service to choose, SQS timeouts and FIFO groups, Kinesis shard math, Firehose, and Standard or Express workflows.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-messaging-cheat-sheet/`},{title:`Amazon Bedrock AgentCore Explained: Running AI Agents in Production`,description:`What Amazon Bedrock AgentCore does for a developer: Runtime, Memory, Gateway, Identity, Policy and Observability, how to deploy an agent, and when a simple Bedrock call or Step Functions is enough.`,date:`2026-12-27`,urlPath:`/blog/aws/amazon-bedrock-agentcore-explained/`},{title:`Amazon Bedrock for Developers: Converse, Streaming, Tools and Knowledge Bases`,description:`Call AI models from your code with Amazon Bedrock: the Converse API, streaming, tool use, knowledge bases, throttling errors, inference profiles, caching and cost, with diagrams and exam tips.`,date:`2026-12-27`,urlPath:`/blog/aws/amazon-bedrock-for-developers/`}],relatedPages:[{title:`AWS Containers, SAM and Testing Quiz (DVA-C03)`,description:`Exam-style questions on ECR, ECS, Fargate and EKS, CloudFormation and AWS SAM templates, local tests, test events and AppConfig.`,urlPath:`/quiz/aws-containers-and-testing/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-containers-sam-cheat-sheet/`,stepNumber:50,stepCount:67,stageNumber:8,stageTitle:`Containers, Templates and Tests`,previous:{href:`/learning-paths/aws-developer-associate/testing-applications-on-aws/`,title:`Testing Applications on AWS: Mocks, Test Events and Environments`},next:{href:`/learning-paths/aws-developer-associate/aws-containers-and-testing-quiz/`,title:`AWS Containers, SAM and Testing Quiz (DVA-C03)`}}]})})}));