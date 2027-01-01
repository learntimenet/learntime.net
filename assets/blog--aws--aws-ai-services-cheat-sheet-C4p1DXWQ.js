import{j as e,t}from"./LoaderHider-D6mFFCH-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-Dvl7sJTW.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Bedrock, AgentCore and Kiro Cheat Sheet (DVA-C03)`,description:`One page to review the AI services of the Developer Associate exam: which one to choose, the Bedrock APIs and errors, Guardrails, prompt injection, the parts of AgentCore, and Kiro.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-ai-services-cheat-sheet/`,html:`<p>These services are new in DVA-C03. You don&#39;t train models: you choose the right service, call it well, and keep it safe.</p>
<h2 id="which-service">Which Service?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The need</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Add AI to <strong>your application</strong></td>
<td><strong>Amazon Bedrock</strong></td>
</tr>
<tr>
<td>Run an <strong>agent</strong> in production</td>
<td><strong>Bedrock AgentCore</strong></td>
</tr>
<tr>
<td>Help the <strong>developer</strong></td>
<td><strong>Kiro</strong></td>
</tr>
<tr>
<td>Help <strong>employees</strong>, with dashboards</td>
<td><strong>Amazon Quick</strong></td>
</tr>
<tr>
<td>Steps you know in advance</td>
<td><strong>Step Functions</strong>, not an agent</td>
</tr>
<tr>
<td>Text and fields in a scanned form</td>
<td><strong>Textract</strong></td>
</tr>
<tr>
<td>Feelings or names in a text</td>
<td><strong>Comprehend</strong></td>
</tr>
<tr>
<td>What is in a picture</td>
<td><strong>Rekognition</strong></td>
</tr>
<tr>
<td>Speech to text, text to speech</td>
<td><strong>Transcribe</strong>, <strong>Polly</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="bedrock-keywords-and-answers">Bedrock: Keywords and Answers</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Change models with little code</td>
<td><code>Converse</code></td>
</tr>
<tr>
<td>The first words come too late</td>
<td><code>ConverseStream</code></td>
</tr>
<tr>
<td>Answers from the company&#39;s documents</td>
<td>A <strong>knowledge base</strong></td>
</tr>
<tr>
<td>New documents are ignored</td>
<td>Start a <strong>sync</strong></td>
</tr>
<tr>
<td>Thousands of prompts, no hurry, low cost</td>
<td><strong>Batch inference</strong></td>
</tr>
<tr>
<td>The same long text starts every prompt</td>
<td><strong>Prompt caching</strong></td>
</tr>
<tr>
<td>The model needs live data</td>
<td><strong>Tool use</strong>: your code runs the tool</td>
</tr>
<tr>
<td>More capacity at busy times</td>
<td>An <strong>inference profile</strong></td>
</tr>
<tr>
<td>Data must stay in the EU</td>
<td>A <strong>geographic</strong> inference profile</td>
</tr>
</tbody></table>
</div>
<h2 id="converse-or-invokemodel">Converse or InvokeModel?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th><code>Converse</code></th>
<th><code>InvokeModel</code></th>
</tr>
</thead>
<tbody><tr>
<td>Format</td>
<td>The same for every chat model</td>
<td>Each model has its own</td>
</tr>
<tr>
<td>For</td>
<td>Chat, summaries, tools</td>
<td>Embeddings, images, special options</td>
</tr>
<tr>
<td>IAM action</td>
<td><code>bedrock:InvokeModel</code></td>
<td><code>bedrock:InvokeModel</code></td>
</tr>
<tr>
<td>Streaming needs</td>
<td><code>bedrock:InvokeModelWithResponseStream</code></td>
<td>The same</td>
</tr>
</tbody></table>
</div>
<div data-table-scroll><table>
<thead>
<tr>
<th>Knowledge base call</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>Retrieve</code></td>
<td>The passages only</td>
</tr>
<tr>
<td><code>RetrieveAndGenerate</code></td>
<td>An answer, with citations</td>
</tr>
</tbody></table>
</div>
<h2 id="read-the-error">Read the Error</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Error</th>
<th>What to do</th>
</tr>
</thead>
<tbody><tr>
<td><code>ThrottlingException</code></td>
<td>Backoff with jitter, then a profile or a higher quota</td>
</tr>
<tr>
<td><code>AccessDeniedException</code></td>
<td>Check the action <strong>and</strong> the model&#39;s ARN</td>
</tr>
<tr>
<td><code>ValidationException</code></td>
<td>Fix the request, or shorten the text</td>
</tr>
<tr>
<td><code>ModelTimeoutException</code></td>
<td>A shorter answer, or streaming</td>
</tr>
<tr>
<td>Lambda stops after 3 s</td>
<td>Raise the function&#39;s timeout</td>
</tr>
</tbody></table>
</div>
<p>Quotas count <strong>tokens</strong> per minute, not only requests.</p>
<h2 id="keep-it-safe">Keep It Safe</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The risk</th>
<th>The protection</th>
</tr>
</thead>
<tbody><tr>
<td>Personal data in answers</td>
<td>Guardrails: <strong>sensitive information filters</strong></td>
</tr>
<tr>
<td>A subject to avoid</td>
<td>Guardrails: <strong>denied topics</strong></td>
</tr>
<tr>
<td>Hate, violence, prompt attacks</td>
<td>Guardrails: <strong>content filters</strong></td>
</tr>
<tr>
<td>Answers the documents don&#39;t support</td>
<td>Guardrails: <strong>contextual grounding</strong></td>
</tr>
<tr>
<td>Traffic on the public internet</td>
<td>A <strong>VPC interface endpoint</strong></td>
</tr>
<tr>
<td>Any model can be called</td>
<td>IAM on the <strong>exact model ARNs</strong></td>
</tr>
<tr>
<td>A user tricks the bot</td>
<td>Check rights <strong>in your code</strong>, never in the prompt</td>
</tr>
<tr>
<td>An agent that can pay or delete</td>
<td>Least privilege and a <strong>human approval</strong></td>
</tr>
<tr>
<td>Personal data in the logs</td>
<td>A data protection policy, a KMS key, a retention</td>
</tr>
</tbody></table>
</div>
<h2 id="the-parts-of-agentcore">The Parts of AgentCore</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Part</th>
<th>It does</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Runtime</strong></td>
<td>Runs the agent, one isolated machine per session</td>
</tr>
<tr>
<td><strong>Memory</strong></td>
<td>Short term: the conversation. Long term: the user</td>
</tr>
<tr>
<td><strong>Gateway</strong></td>
<td>Turns Lambda functions and APIs into tools</td>
</tr>
<tr>
<td><strong>Identity</strong></td>
<td>Who may call, and access to outside services</td>
</tr>
<tr>
<td><strong>Policy</strong></td>
<td>Rules on tool calls, checked outside the model</td>
</tr>
<tr>
<td><strong>Observability</strong></td>
<td>Traces of each step, in CloudWatch</td>
</tr>
</tbody></table>
</div>
<p>A session lasts up to 8 hours by default. It ends after 15 minutes without a call.</p>
<h2 id="kiro">Kiro</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Requirements and a design to review first</td>
<td>A <strong>spec</strong></td>
</tr>
<tr>
<td>All generated code follows the team&#39;s rules</td>
<td><strong>Steering files</strong> in <code>.kiro/steering/</code></td>
</tr>
<tr>
<td>Do something each time a file is saved</td>
<td>A <strong>hook</strong></td>
</tr>
<tr>
<td>Give the assistant a tool or documentation</td>
<td>An <strong>MCP server</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="last-minute-traps">Last-Minute Traps</h2>
<ul>
<li>The model remembers <strong>nothing</strong> between calls. Send the messages again.</li>
<li>Bedrock doesn&#39;t use your prompts to train its base models.</li>
<li>Model invocation logging is <strong>off</strong> by default.</li>
<li>Generated code always needs a <strong>review and tests</strong>.</li>
<li>Never call a model from the browser with keys.</li>
</ul>
`,headings:[{id:`which-service`,text:`Which Service?`},{id:`bedrock-keywords-and-answers`,text:`Bedrock: Keywords and Answers`},{id:`converse-or-invokemodel`,text:`Converse or InvokeModel?`},{id:`read-the-error`,text:`Read the Error`},{id:`keep-it-safe`,text:`Keep It Safe`},{id:`the-parts-of-agentcore`,text:`The Parts of AgentCore`},{id:`kiro`,text:`Kiro`},{id:`last-minute-traps`,text:`Last-Minute Traps`}],parents:[],related:[{title:`Cognito, KMS and Secrets Cheat Sheet (DVA-C03)`,description:`One page to review security for the Developer Associate exam: Cognito user pools and identity pools, envelope encryption, S3 encryption options, Secrets Manager or Parameter Store, and certificates.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-security-cheat-sheet/`},{title:`Containers, SAM and CloudFormation Cheat Sheet (DVA-C03)`,description:`One page to review containers, templates and tests for the Developer Associate exam: ECR, the two ECS roles, Fargate, health probes, CloudFormation functions and errors, SAM commands and AppConfig.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-containers-sam-cheat-sheet/`},{title:`DynamoDB, S3 and Caching Cheat Sheet (DVA-C03)`,description:`One page to review data stores for the Developer Associate exam: DynamoDB keys, indexes and capacity math, S3 uploads and storage classes, DAX, ElastiCache, RDS and CloudFront.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-data-stores-cheat-sheet/`},{title:`SQS, SNS, EventBridge and Kinesis Cheat Sheet (DVA-C03)`,description:`One page to review messaging for the Developer Associate exam: which service to choose, SQS timeouts and FIFO groups, Kinesis shard math, Firehose, and Standard or Express workflows.`,date:`2026-12-28`,urlPath:`/blog/aws/aws-messaging-cheat-sheet/`}],relatedPages:[{title:`AWS AI Services and Kiro Quiz (DVA-C03)`,description:`Exam-style questions on Amazon Bedrock, AgentCore and Kiro: calling models, streaming, knowledge bases, throttling, agents, specs, steering files and hooks.`,urlPath:`/quiz/aws-ai-services/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-ai-services-cheat-sheet/`,stepNumber:37,stepCount:67,stageNumber:6,stageTitle:`AI Services: Bedrock, AgentCore and Kiro`,previous:{href:`/learning-paths/aws-developer-associate/ai-assisted-development-on-aws/`,title:`AI-Assisted Development on AWS: Code, Tests, Pipelines and Troubleshooting`},next:{href:`/learning-paths/aws-developer-associate/aws-ai-services-quiz/`,title:`AWS AI Services and Kiro Quiz (DVA-C03)`}}]})})}));