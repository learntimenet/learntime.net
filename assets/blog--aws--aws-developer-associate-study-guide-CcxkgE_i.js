import{j as e,t}from"./LoaderHider-BydkUP_d.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-qjOzS6iE.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`AWS Developer Associate (DVA-C03) Study Guide: Domains, Services and Tips`,description:`Prepare the AWS Certified Developer – Associate exam (DVA-C03): the four domains and their weights, what changed from DVA-C02, which service answers which question, a six-week plan and exam-day tips.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-developer-associate-study-guide/`,html:`<p>The AWS Certified Developer – Associate exam checks that you can build, secure, ship and repair an application on AWS. Its current version, <strong>DVA-C03</strong>, replaced DVA-C02 on 1 December 2026. This guide tells you what is in it, how to prepare, and how to read its questions.</p>
<h2 id="the-exam-at-a-glance">The Exam at a Glance</h2>
<ul>
<li><strong>65 questions in 130 minutes</strong>: two minutes each. 50 count, and 15 are being tried out for later exams; you can&#39;t tell which.</li>
<li>A score from 100 to 1,000. You pass with <strong>720</strong>.</li>
<li>You don&#39;t need to pass each domain, only the whole.</li>
<li>A wrong answer costs nothing more than an empty one, so answer everything.</li>
</ul>
<p>Check the price, the languages and the full list of services in <a href="https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html">AWS&#39;s official exam guide</a> before you book: they can change.</p>
<h2 id="the-four-domains">The Four Domains</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 121" width="964" style="min-width:694px" role="img" aria-label="The four domains follow the life of an application. 1. Development: 30%. 2. Security: 26%. 3. Testing and deployment: 22%. 4. Troubleshooting and optimization: 22%. 1. Development → 2. Security (build). 2. Security → 3. Testing and deployment (protect). 3. Testing and deployment → 4. Troubleshooting and optimization (ship)"><defs><marker id="arrow-the-four-domains-follow-the-life-of-an-application" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 60.5H276" data-d="edge" marker-end="url(#arrow-the-four-domains-follow-the-life-of-an-application)"/><path d="M436 60.5H528" data-d="edge" marker-end="url(#arrow-the-four-domains-follow-the-life-of-an-application)"/><path d="M688 60.5H780" data-d="edge" marker-end="url(#arrow-the-four-domains-follow-the-life-of-an-application)"/><rect x="24" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="104" y="57" data-d="title">1. Development</text><text x="104" y="73" data-d="detail">30%</text><rect x="276" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="356" y="57" data-d="title">2. Security</text><text x="356" y="73" data-d="detail">26%</text><rect x="528" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="608" y="48" data-d="title">3. Testing and</text><text x="608" y="66" data-d="title">deployment</text><text x="608" y="82" data-d="detail">22%</text><rect x="780" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="860" y="48" data-d="title">4. Troubleshooting</text><text x="860" y="66" data-d="title">and optimization</text><text x="860" y="82" data-d="detail">22%</text><text x="230" y="53.5" data-d="label">build</text><text x="482" y="53.5" data-d="label">protect</text><text x="734" y="53.5" data-d="label">ship</text></svg></div><figcaption>The four domains follow the life of an application</figcaption></figure>
<div data-table-scroll><table>
<thead>
<tr>
<th>Domain</th>
<th>What you must be able to do</th>
</tr>
</thead>
<tbody><tr>
<td><strong>1. Development</strong></td>
<td>Write apps that call AWS; use Lambda; choose and use data stores, messages, streams and AI services</td>
</tr>
<tr>
<td><strong>2. Security</strong></td>
<td>Sign users in; give the right permissions; encrypt; protect secrets and personal data; secure AI services</td>
</tr>
<tr>
<td><strong>3. Testing and deployment</strong></td>
<td>Prepare packages and container images; test in AWS; automate with templates and CI/CD</td>
</tr>
<tr>
<td><strong>4. Troubleshooting and optimization</strong></td>
<td>Find the root cause; add logs, metrics and traces; tune speed and cost</td>
</tr>
</tbody></table>
</div>
<h2 id="what-changed-from-dva-c02">What Changed From DVA-C02</h2>
<ul>
<li><strong>Securing AI services</strong> is a new task: access to models, private data, guardrails, safe agents, clean logs.</li>
<li><strong>AI tools</strong> for developers appear in several places: code, tests, pipelines, troubleshooting.</li>
<li><strong>Containers</strong> count more: building images, ECR, ECS and EKS.</li>
<li><strong>Troubleshooting</strong> went from 18% to 22%, while Development and Deployment each lost two points.</li>
<li>Some subjects moved. For instance, tuning Lambda is now in domain 4.</li>
<li><strong>New services</strong> on the list include Amazon Bedrock, Bedrock AgentCore, Kiro, Data Firehose and PrivateLink. Training models, designing prompts and choosing between models are <strong>not</strong> in the exam.</li>
</ul>
<p>A good DVA-C02 course is still useful for most of the content. Add the AI and container parts.</p>
<h2 id="which-service-for-which-words">Which Service for Which Words?</h2>
<p>Most questions describe a need and hide the service&#39;s name. Learn these pairs:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Decouple, absorb a burst</td>
<td>SQS</td>
</tr>
<tr>
<td>One message, many receivers</td>
<td>SNS, with SQS behind it</td>
</tr>
<tr>
<td>React to an AWS event, route by content</td>
<td>EventBridge</td>
</tr>
<tr>
<td>Real time, in order, replay</td>
<td>Kinesis Data Streams</td>
</tr>
<tr>
<td>Load a stream into S3 with little work</td>
<td>Data Firehose</td>
</tr>
<tr>
<td>Several steps with retries, or an approval</td>
<td>Step Functions</td>
</tr>
<tr>
<td>Microseconds in front of DynamoDB</td>
<td>DAX</td>
</tr>
<tr>
<td>Too many database connections</td>
<td>RDS Proxy</td>
</tr>
<tr>
<td>Rotate a password by itself</td>
<td>Secrets Manager</td>
</tr>
<tr>
<td>Sign in users / give them AWS credentials</td>
<td>User pool / identity pool</td>
</tr>
<tr>
<td>A limited link to one file</td>
<td>Presigned URL</td>
</tr>
<tr>
<td>Encrypt a large file with KMS</td>
<td><code>GenerateDataKey</code></td>
</tr>
<tr>
<td>Personal data in S3 / in a model&#39;s answers</td>
<td>Macie / Bedrock Guardrails</td>
</tr>
<tr>
<td>Change a setting without a deployment</td>
<td>AppConfig</td>
</tr>
<tr>
<td>Containers without servers</td>
<td>Fargate</td>
</tr>
<tr>
<td>A small share of traffic first</td>
<td>Canary</td>
</tr>
<tr>
<td>Which call is slow? / Who did it?</td>
<td>X-Ray / CloudTrail</td>
</tr>
<tr>
<td>Text answers from a model, one API</td>
<td>Bedrock (<code>Converse</code>)</td>
</tr>
<tr>
<td>Answers from the company&#39;s documents</td>
<td>Bedrock knowledge base</td>
</tr>
<tr>
<td>Run an AI agent, sessions kept apart</td>
<td>Bedrock AgentCore</td>
</tr>
<tr>
<td>An AI tool that helps the developer</td>
<td>Kiro</td>
</tr>
<tr>
<td>Private access to an AWS service</td>
<td>VPC endpoint (PrivateLink)</td>
</tr>
<tr>
<td>A web app online, with little setup</td>
<td>Elastic Beanstalk</td>
</tr>
<tr>
<td>Files shared by several instances</td>
<td>EFS</td>
</tr>
<tr>
<td>SQL on files in S3 / search in text</td>
<td>Athena / OpenSearch</td>
</tr>
</tbody></table>
</div>
<h2 id="how-to-read-a-question">How to Read a Question</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 121" width="964" style="min-width:694px" role="img" aria-label="Four steps for a scenario question. Read the last sentence: what do they ask?. Find the constraint: cheapest? least work?. Remove the wrong ones: usually two. Choose: the simplest that fits. Read the last sentence → Find the constraint. Find the constraint → Remove the wrong ones. Remove the wrong ones → Choose"><defs><marker id="arrow-four-steps-for-a-scenario-question" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 60.5H276" data-d="edge" marker-end="url(#arrow-four-steps-for-a-scenario-question)"/><path d="M436 60.5H528" data-d="edge" marker-end="url(#arrow-four-steps-for-a-scenario-question)"/><path d="M688 60.5H780" data-d="edge" marker-end="url(#arrow-four-steps-for-a-scenario-question)"/><rect x="24" y="24" width="160" height="73" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">Read the last</text><text x="104" y="66" data-d="title">sentence</text><text x="104" y="82" data-d="detail">what do they ask?</text><rect x="276" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Find the</text><text x="356" y="66" data-d="title">constraint</text><text x="356" y="82" data-d="detail">cheapest? least work?</text><rect x="528" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="608" y="48" data-d="title">Remove the wrong</text><text x="608" y="66" data-d="title">ones</text><text x="608" y="82" data-d="detail">usually two</text><rect x="780" y="24" width="160" height="73" rx="12" data-d="box" data-tone="teal"/><text x="860" y="57" data-d="title">Choose</text><text x="860" y="73" data-d="detail">the simplest that fits</text></svg></div><figcaption>Four steps for a scenario question</figcaption></figure>
<p>Often, several answers would work. The <strong>constraint</strong> decides:</p>
<ul>
<li><strong>&quot;Least operational overhead&quot;</strong> → the managed or serverless option, not a script on EC2.</li>
<li><strong>&quot;Most cost-effective&quot;</strong> → watch for provisioned capacity that sits idle.</li>
<li><strong>&quot;Without changing the code&quot;</strong> → a setting, not a library.</li>
<li><strong>&quot;Most secure&quot;</strong> → a role, least privilege, nothing stored.</li>
<li><strong>&quot;Near real time&quot;</strong> → a few seconds are acceptable.</li>
</ul>
<p>For questions with several answers, the text says how many to choose. You need all of them.</p>
<h2 id="a-six-week-plan">A Six-Week Plan</h2>
<p>For about eight hours a week, if you already write code:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Week</th>
<th>Learn</th>
<th>Build</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>IAM, SDK, Lambda</td>
<td>A function that reads a table, with a role limited to it</td>
</tr>
<tr>
<td>2</td>
<td>API Gateway, DynamoDB, S3</td>
<td>An API with a list, a detail and an upload by presigned URL</td>
</tr>
<tr>
<td>3</td>
<td>SQS, SNS, EventBridge, Kinesis, Step Functions</td>
<td>Orders sent through a topic to two queues, with a DLQ</td>
</tr>
<tr>
<td>4</td>
<td>Networking, Bedrock and Kiro, Cognito, KMS</td>
<td>A sign-in in front of your API, and a summary made by a model</td>
</tr>
<tr>
<td>5</td>
<td>SAM, containers, CI/CD, deployments</td>
<td>The same app from a template, with a canary and an alarm</td>
</tr>
<tr>
<td>6</td>
<td>CloudWatch, X-Ray, tuning</td>
<td>Find a slow call you added on purpose; then practice exams</td>
</tr>
</tbody></table>
</div>
<p>Build with your hands: you remember a <code>502</code> you repaired much better than one you read about. Set a <strong>budget alert</strong> on your account first, and delete the stacks when you finish.</p>
<p>Take a practice exam in week 5, not on the last day. Go over <strong>every</strong> question, also those you got right by luck, and go back to the weakest domain.</p>
<h2 id="on-the-day">On the Day</h2>
<ul>
<li>Two minutes per question. If you&#39;re stuck, choose, <strong>flag</strong> it, and go on.</li>
<li>Don&#39;t change an answer without a real reason.</li>
<li>English isn&#39;t your first language? You can ask AWS for 30 more minutes. Do it <strong>before</strong> you book.</li>
<li>For an online exam, test your computer and clear your desk the day before.</li>
</ul>
<p>You&#39;re ready when you score 75 to 80% on practice exams you haven&#39;t seen before, and can say why the other answers are wrong.</p>
`,headings:[{id:`the-exam-at-a-glance`,text:`The Exam at a Glance`},{id:`the-four-domains`,text:`The Four Domains`},{id:`what-changed-from-dva-c02`,text:`What Changed From DVA-C02`},{id:`which-service-for-which-words`,text:`Which Service for Which Words?`},{id:`how-to-read-a-question`,text:`How to Read a Question`},{id:`a-six-week-plan`,text:`A Six-Week Plan`},{id:`on-the-day`,text:`On the Day`}],parents:[],related:[{title:`AWS IAM Explained: Users, Roles and Policies for Developers`,description:`How AWS decides if a call is allowed: users, roles, identity and resource policies, explicit deny, STS temporary credentials and cross-account access, with diagrams and least-privilege examples.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-iam-explained/`},{title:`AWS Lambda Explained: Handlers, Events, Layers and Environment Variables`,description:`How a Lambda function runs: the handler and event, the execution environment and cold starts, configuration limits, layers, container images, and reaching private resources in a VPC, with diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-lambda-explained/`},{title:`AWS SAM and CloudFormation for Developers: Infrastructure as Code`,description:`Describe your AWS app in a template: CloudFormation parameters, functions, outputs, change sets and rollbacks, what AWS SAM adds for serverless apps, how CDK compares, and one template for several environments.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-sam-and-cloudformation/`},{title:`AWS Step Functions Explained: Orchestrating Lambda Workflows`,description:`Build reliable workflows with AWS Step Functions: state types, retries and catches, the saga pattern, waiting for a human with a task token, Map for parallel work, and Standard compared with Express.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-step-functions-explained/`}],relatedPages:[{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Quiz`,description:`Test your AWS knowledge: regions and availability zones, EC2, S3, IAM, Lambda, VPC, databases and the shared responsibility model.`,urlPath:`/quiz/aws/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-developer-associate-study-guide/`,stepNumber:65,stepCount:67,stageNumber:11,stageTitle:`Exam Practice`,previous:{href:`/learning-paths/aws-developer-associate/aws-interview-questions/`,title:`AWS interview questions`},next:{href:`/learning-paths/aws-developer-associate/aws-developer-associate-cheat-sheet/`,title:`AWS Developer Associate Cheat Sheet: The Whole Exam (DVA-C03)`}}]})})}));