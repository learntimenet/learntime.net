import{j as e,t}from"./LoaderHider-CAFZ8yDv.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-DQFRGD5y.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`AWS Step Functions Explained: Orchestrating Lambda Workflows`,description:`Build reliable workflows with AWS Step Functions: state types, retries and catches, the saga pattern, waiting for a human with a task token, Map for parallel work, and Standard compared with Express.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-step-functions-explained/`,html:`<p>An order needs four steps: check the stock, charge the card, book the delivery, send an email. If one Lambda function calls the next, who retries? Who refunds the card when the delivery fails? And you pay for a function that only waits. Step Functions moves that logic out of your code, into a <strong>state machine</strong>.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 195" width="964" style="min-width:694px" role="img" aria-label="An order as a state machine. Charge card: retries 3 times. Check stock → Charge card. Charge card → Book delivery. Book delivery → Done. Book delivery → Refund card (catch). Refund card → Fail"><defs><marker id="arrow-an-order-as-a-state-machine" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-an-order-as-a-state-machine)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-an-order-as-a-state-machine)"/><path d="M688 51.5H780" data-d="edge" marker-end="url(#arrow-an-order-as-a-state-machine)"/><path d="M608 79V127" data-d="edge" marker-end="url(#arrow-an-order-as-a-state-machine)"/><path d="M688 149H780" data-d="edge" marker-end="url(#arrow-an-order-as-a-state-machine)"/><rect x="24" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="55.5" data-d="title">Check stock</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Charge card</text><text x="356" y="64" data-d="detail">retries 3 times</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="55.5" data-d="title">Book delivery</text><rect x="780" y="24" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="860" y="55.5" data-d="title">Done</text><rect x="528" y="127" width="160" height="44" rx="12" data-d="box" data-tone="coral"/><text x="608" y="153" data-d="title">Refund card</text><rect x="780" y="127" width="160" height="44" rx="12" data-d="box" data-tone="coral"/><text x="860" y="153" data-d="title">Fail</text><text x="615" y="107" data-d="label-start">catch</text></svg></div><figcaption>An order as a state machine</figcaption></figure>
<h2 id="the-states">The States</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>State</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Task</code></td>
<td>Calls a Lambda function or an AWS service directly</td>
</tr>
<tr>
<td><code>Choice</code></td>
<td>Takes a branch, like an <code>if</code></td>
</tr>
<tr>
<td><code>Parallel</code></td>
<td>Runs different branches at the same time</td>
</tr>
<tr>
<td><code>Map</code></td>
<td>Runs the same steps for each item of a list</td>
</tr>
<tr>
<td><code>Wait</code></td>
<td>Waits for a time or until a date; a Standard workflow pays nothing for it</td>
</tr>
<tr>
<td><code>Pass</code></td>
<td>Passes or changes data, useful for tests</td>
</tr>
<tr>
<td><code>Succeed</code>, <code>Fail</code></td>
<td>Ends the execution</td>
</tr>
</tbody></table>
</div>
<p>You write it in JSON, in <strong>Amazon States Language</strong>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "StartAt"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"ChargeCard"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "States"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "ChargeCard"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "Type"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Task"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "Resource"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"arn:aws:states:::lambda:invoke"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "Parameters"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        "FunctionName"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"charge-card"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        "Payload.$"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"$"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      },</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "Retry"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          "ErrorEquals"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Lambda.TooManyRequestsException"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"PaymentTimeout"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          "IntervalSeconds"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          "BackoffRate"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          "MaxAttempts"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">3</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      ],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "Catch"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [{ </span><span style="color:#116329;--shiki-dark:#7EE787">"ErrorEquals"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"States.ALL"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">], </span><span style="color:#116329;--shiki-dark:#7EE787">"Next"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"NotifyFailure"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "End"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">true</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    },</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "NotifyFailure"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: { </span><span style="color:#116329;--shiki-dark:#7EE787">"Type"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Fail"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"Error"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"PaymentFailed"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="retry-and-catch">Retry and Catch</h2>
<ul>
<li><strong><code>Retry</code></strong> is for errors that pass: wait 2 seconds, then 4, then 8.</li>
<li><strong><code>Catch</code></strong> is for what remains: go to another state, with the error in the input.</li>
</ul>
<p><code>States.ALL</code> matches almost every error, so it goes last in the list. To keep the original input next to the error, set <code>ResultPath</code> to something like <code>$.error</code>.</p>
<p>When a step fails after others succeeded, undo them one by one with <strong>compensating</strong> steps, like the refund above. That&#39;s the <strong>saga pattern</strong>: there&#39;s no single transaction across services.</p>
<h2 id="calling-services-without-lambda">Calling Services Without Lambda</h2>
<p>A <code>Task</code> can call AWS services by itself: put an item in DynamoDB, send an SQS message, start an ECS task, invoke a Bedrock model. If a function only forwards a call, remove it: less code, and no cold start.</p>
<p>A task can wait in three ways:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 248" width="712" style="min-width:513px" role="img" aria-label="Waiting for a human with a task token. Step Functions: paused, no compute cost. Email with a link: holds the token. Manager: clicks Approve. API: SendTaskSuccess. Step Functions → Email with a link (sends a token). Email with a link → Manager. Manager → API. API → Step Functions (token back)"><defs><marker id="arrow-waiting-for-a-human-with-a-task-token" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-waiting-for-a-human-with-a-task-token)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-waiting-for-a-human-with-a-task-token)"/><path d="M528 175.5H436" data-d="edge" marker-end="url(#arrow-waiting-for-a-human-with-a-task-token)"/><path d="M276 175.5H184" data-d="edge" marker-end="url(#arrow-waiting-for-a-human-with-a-task-token)"/><rect x="24" y="24" width="160" height="200" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="87" y="86.5" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#e7157b" d="M0 0h64v64H0z"/><path fill="#fff" d="M37 34h15v-4H37zm16-6H36a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h17a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1M34.5 49.5c0 1.378-1.121 2.5-2.5 2.5a2.503 2.503 0 0 1-2.5-2.5c0-1.378 1.121-2.5 2.5-2.5s2.5 1.122 2.5 2.5M12 38v-3h13v3H12m0-9v-3h13v3zm17.5-14.5c0-1.378 1.121-2.5 2.5-2.5s2.5 1.122 2.5 2.5S33.379 17 32 17a2.503 2.503 0 0 1-2.5-2.5M44 42H20v-2h6a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1h-6v-2h6a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1h-6v-2h24v4h2v-5a1 1 0 0 0-1-1H33v-1.121c2-.457 3.5-2.242 3.5-4.379 0-2.481-2.019-4.5-4.5-4.5a4.505 4.505 0 0 0-4.5 4.5c0 2.137 1.5 3.922 3.5 4.379V20H19a1 1 0 0 0-1 1v3h-7a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h7v2h-7a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h7v3a1 1 0 0 0 1 1h12v1.121c-2 .457-3.5 2.242-3.5 4.379 0 2.481 2.019 4.5 4.5 4.5s4.5-2.019 4.5-4.5c0-2.137-1.5-3.922-3.5-4.379V44h12a1 1 0 0 0 1-1v-5h-2z"/></g></svg><text x="104" y="141.5" data-d="title">Step Functions</text><text x="104" y="157.5" data-d="detail">paused, no compute cost</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="356" y="48" data-d="title">Email with a link</text><text x="356" y="64" data-d="detail">holds the token</text><rect x="528" y="24" width="160" height="200" rx="12" data-d="box" data-tone="plain"/><text x="608" y="120.5" data-d="title">Manager</text><text x="608" y="136.5" data-d="detail">clicks Approve</text><rect x="276" y="127" width="160" height="97" rx="12" data-d="box" data-tone="teal"/><svg data-d="icon" x="339" y="138" width="34" height="34" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64"><path fill="#8c4fff" d="M0 0h64v64H0z"/><path fill="#fff" fill-rule="evenodd" d="M28 44h3v-2h-3zm5 0h3v-2h-3zm-5-22h3v-2h-3zm5 0h3v-2h-3zm-11-9.26-10 5.834v27.808l10 5zM24 20h2v2h-2v20h2v2h-2v9a1 1 0 0 1-1.447.895l-12-6A1 1 0 0 1 10 47V18a1 1 0 0 1 .496-.864l12-7A1.002 1.002 0 0 1 24 11zm28-1.426L42 12.74v38.641l10-5zM54 18v29c0 .379-.214.725-.553.895l-12 6a1 1 0 0 1-.972-.044A1 1 0 0 1 40 53v-9h-2v-2h2V22h-2v-2h2v-9a.998.998 0 0 1 1.504-.864l12 7A1 1 0 0 1 54 18m-19.061 9.342-1.878-.684-4 11 1.878.684zm4.768 5.365a1 1 0 0 0 0-1.414l-3-3-1.414 1.414L37.586 32l-2.293 2.293 1.414 1.414zm-12.414 3-3-3a1 1 0 0 1 0-1.414l3-3 1.414 1.414L26.414 32l2.293 2.293z" clip-rule="evenodd"/></svg><text x="356" y="193" data-d="title">API</text><text x="356" y="209" data-d="detail">SendTaskSuccess</text><text x="230" y="44.5" data-d="label">sends a token</text><text x="230" y="168.5" data-d="label">token back</text></svg></div><figcaption>Waiting for a human with a task token</figcaption></figure>
<ul>
<li><strong>Request response</strong> (default): call and go on.</li>
<li><strong><code>.sync</code></strong>: wait until the job is finished, like a CodeBuild build.</li>
<li><strong><code>.waitForTaskToken</code></strong>: wait until someone calls back with the token. It fits approvals and outside systems. Set a <code>HeartbeatSeconds</code> or a timeout, or a lost token waits for a very long time.</li>
</ul>
<h2 id="standard-or-express">Standard or Express?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Standard</th>
<th>Express</th>
</tr>
</thead>
<tbody><tr>
<td>Longest run</td>
<td>1 year</td>
<td>5 minutes</td>
</tr>
<tr>
<td>Execution</td>
<td>Exactly once</td>
<td>At least once (asynchronous)</td>
</tr>
<tr>
<td>Price</td>
<td>Per state transition</td>
<td>Per run, duration and memory</td>
</tr>
<tr>
<td>History</td>
<td>In the console, step by step</td>
<td>In CloudWatch Logs, if you turn it on</td>
</tr>
<tr>
<td>Fits</td>
<td>Orders, approvals, long jobs</td>
<td>Many short events, like IoT or streams</td>
</tr>
</tbody></table>
</div>
<p><code>.sync</code> and <code>.waitForTaskToken</code> need Standard. With Express, steps can run twice, so they must be idempotent.</p>
<p>For thousands of items, such as every file of a bucket, a <strong>Distributed Map</strong> runs up to 10,000 child executions in parallel.</p>
<h2 id="orchestration-or-choreography">Orchestration or Choreography?</h2>
<ul>
<li><strong>Orchestration</strong> (Step Functions): one place knows the whole process. Easy to follow and to undo.</li>
<li><strong>Choreography</strong> (EventBridge, SNS): each service reacts to events and knows only its part. Looser, but the whole process is written nowhere.</li>
</ul>
<p>Many systems use both: events between teams, a state machine inside each one.</p>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>&quot;Coordinate several functions with retries and error handling&quot; → Step Functions.</li>
<li>&quot;Wait for approval, up to several days&quot; → Standard with a task token.</li>
<li>&quot;100,000 short events per second, low cost&quot; → Express.</li>
<li>&quot;Lambda function that waits for another job&quot; → a <code>Wait</code> state or <code>.sync</code>.</li>
<li>&quot;Undo the previous steps&quot; → <code>Catch</code> and compensating tasks.</li>
</ul>
`,headings:[{id:`the-states`,text:`The States`},{id:`retry-and-catch`,text:`Retry and Catch`},{id:`calling-services-without-lambda`,text:`Calling Services Without Lambda`},{id:`standard-or-express`,text:`Standard or Express?`},{id:`orchestration-or-choreography`,text:`Orchestration or Choreography?`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`CI/CD on AWS: CodePipeline, CodeBuild and CodeDeploy`,description:`Build a pipeline on AWS: CodePipeline stages and artifacts, the buildspec.yml of CodeBuild, the appspec.yml and hooks of CodeDeploy, approvals, tests and rollbacks, with diagrams and examples.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-cicd-codepipeline-codebuild-codedeploy/`},{title:`Containers on AWS: ECR, ECS, Fargate and EKS for Developers`,description:`Build an image, store it in Amazon ECR and run it on ECS or EKS: task definitions, services, task roles, Fargate or EC2, health checks, rolling updates and image tags, with diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/containers-on-aws/`},{title:`Deployment Strategies on AWS: Blue/Green, Canary and Lambda Aliases`,description:`Compare all-at-once, rolling, immutable, blue/green, canary and linear deployments, shift traffic between Lambda versions with an alias, choose on ECS and Elastic Beanstalk, and roll back fast.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-deployment-strategies/`},{title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`,description:`How KMS and envelope encryption work, the S3 encryption options, certificates with ACM and AWS Private CA, Secrets Manager compared with Parameter Store, and how to find and mask personal data.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-encryption-and-secrets/`}],relatedPages:[{title:`AWS Messaging and Events Quiz (DVA-C03)`,description:`Exam-style questions on SQS, SNS, EventBridge, Kinesis, Firehose and Step Functions: which service to choose, and how to handle failures and duplicates.`,urlPath:`/quiz/aws-messaging/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`Microservices Quiz`,description:`Test your microservices knowledge: database per service, API gateways, service discovery, circuit breakers, retries, sagas, tracing and moving away from a monolith.`,urlPath:`/quiz/microservices/`}]},learningPaths:[{slug:`data-engineer`,name:`Data Engineering`,href:`/blog/aws/aws-step-functions-explained/`,stepNumber:21,stepCount:36,stageNumber:5,stageTitle:`Run It Every Day`,previous:{href:`/learning-paths/data-engineer/apache-airflow-for-beginners-dags-retries-and-backfills/`,title:`Apache Airflow for Beginners: DAGs, Retries and Backfills`},next:{href:`/learning-paths/data-engineer/data-quality-checks-freshness-row-counts-duplicates-and-nulls/`,title:`Data Quality Checks: Freshness, Row Counts, Duplicates and Nulls`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-step-functions-explained/`,stepNumber:28,stepCount:69,stageNumber:5,stageTitle:`Messaging and Event-Driven Apps`,previous:{href:`/learning-paths/aws-developer-associate/kinesis-data-streams-and-firehose/`,title:`Kinesis Data Streams and Firehose: Streaming Data on AWS`},next:{href:`/learning-paths/aws-developer-associate/idempotent-order-api/`,title:`Design an Order API That Saves Once and Emails Once`}}]})})}));