import{A as e,t}from"./LoaderHider-DmUubmjU.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-BaVCBY7n.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`AI-Assisted Development on AWS: Code, Tests, Pipelines and Troubleshooting`,description:`Where AI tools help a developer on AWS, from specs and code review to tests, pipelines and incident analysis, how to work with them safely, and what the DVA-C03 exam expects you to know.`,date:`2026-12-25`,urlPath:`/blog/aws/ai-assisted-development-on-aws/`,html:`<p>DVA-C03 doesn&#39;t ask you to train a model or to write clever prompts. It asks something closer to daily work: when an AI tool can help with code, tests, pipelines or errors, do you know how to use it, and what to check after it?</p>
<h2 id="where-it-helps">Where It Helps</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 221" width="964" style="min-width:694px" role="img" aria-label="AI tools along the life of a change; a person decides at each step. Code: write, explain, refactor. Review: bugs, security. Test: cases, mocks, events. Pipeline: config, failed builds. Run: errors, slow calls. You: read it, test it, approve it. Code → Review. Review → Test. Test → Pipeline. Pipeline → Run. Run → You (suggests). You → Code (next change)"><defs><marker id="arrow-ai-tools-along-the-life-of-a-change-a-person-decides-at-each-step" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 59H276" data-d="edge" marker-end="url(#arrow-ai-tools-along-the-life-of-a-change-a-person-decides-at-each-step)"/><path d="M436 59H528" data-d="edge" marker-end="url(#arrow-ai-tools-along-the-life-of-a-change-a-person-decides-at-each-step)"/><path d="M688 59H780" data-d="edge" marker-end="url(#arrow-ai-tools-along-the-life-of-a-change-a-person-decides-at-each-step)"/><path d="M860 94V142" data-d="edge" marker-end="url(#arrow-ai-tools-along-the-life-of-a-change-a-person-decides-at-each-step)"/><path d="M780 169.5H688" data-d="edge" marker-end="url(#arrow-ai-tools-along-the-life-of-a-change-a-person-decides-at-each-step)"/><path d="M104 142V94" data-d="edge" marker-end="url(#arrow-ai-tools-along-the-life-of-a-change-a-person-decides-at-each-step)"/><rect x="24" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="104" y="48" data-d="title">Code</text><text x="104" y="64" data-d="detail">write, explain,</text><text x="104" y="79" data-d="detail">refactor</text><rect x="276" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="356" y="55.5" data-d="title">Review</text><text x="356" y="71.5" data-d="detail">bugs, security</text><rect x="528" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="608" y="55.5" data-d="title">Test</text><text x="608" y="71.5" data-d="detail">cases, mocks, events</text><rect x="780" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="860" y="55.5" data-d="title">Pipeline</text><text x="860" y="71.5" data-d="detail">config, failed builds</text><rect x="780" y="142" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="860" y="166" data-d="title">Run</text><text x="860" y="182" data-d="detail">errors, slow calls</text><rect x="24" y="142" width="664" height="55" rx="12" data-d="box" data-tone="teal"/><text x="356" y="166" data-d="title">You</text><text x="356" y="182" data-d="detail">read it, test it, approve it</text><text x="734" y="162.5" data-d="label">suggests</text><text x="111" y="122" data-d="label-start">next change</text></svg></div><figcaption>AI tools along the life of a change; a person decides at each step</figcaption></figure>
<div data-table-scroll><table>
<thead>
<tr>
<th>In the exam guide</th>
<th>For example</th>
</tr>
</thead>
<tbody><tr>
<td>Development</td>
<td>Write and improve code, review it, scan it for security problems</td>
</tr>
<tr>
<td>Testing</td>
<td>Generate tests, automate the boring parts of test work</td>
</tr>
<tr>
<td>CI/CD</td>
<td>Write a <code>buildspec.yml</code>, explain why a build failed</td>
</tr>
<tr>
<td>Troubleshooting</td>
<td>Analyze an error and suggest what to look at</td>
</tr>
<tr>
<td>Optimization</td>
<td>Find what is slow or too expensive</td>
</tr>
</tbody></table>
</div>
<h2 id="kiro">Kiro</h2>
<p><strong>Kiro</strong> is AWS&#39;s development environment built around AI agents, with a command-line version. Three ideas explain it:</p>
<ul>
<li><strong>Specs</strong>: instead of one short prompt, you agree on the requirements, then the design, then a list of tasks. The agent writes code from there, and the documents stay with the project.</li>
<li><strong>Steering files</strong>: the rules of your project, such as &quot;use Python 3.13&quot; or &quot;never call the database from a handler&quot;. You write them once, not in every prompt.</li>
<li><strong>Hooks</strong>: actions that start by themselves, for example &quot;when a file is saved, update its tests&quot;.</li>
</ul>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 103" width="964" style="min-width:694px" role="img" aria-label="Working from a spec. Requirements: you review. Design: you review. Tasks, code, tests: the agent. Your request → Requirements. Requirements → Design. Design → Tasks, code, tests"><defs><marker id="arrow-working-from-a-spec" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-working-from-a-spec)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-working-from-a-spec)"/><path d="M688 51.5H780" data-d="edge" marker-end="url(#arrow-working-from-a-spec)"/><rect x="24" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="55.5" data-d="title">Your request</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="356" y="48" data-d="title">Requirements</text><text x="356" y="64" data-d="detail">you review</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="608" y="48" data-d="title">Design</text><text x="608" y="64" data-d="detail">you review</text><rect x="780" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="860" y="48" data-d="title">Tasks, code, tests</text><text x="860" y="64" data-d="detail">the agent</text></svg></div><figcaption>Working from a spec</figcaption></figure>
<p>Through the <strong>Model Context Protocol</strong> (MCP), an assistant can also use outside tools, such as AWS&#39;s documentation or your account&#39;s data. Each tool you connect can read or change something, so choose them with care.</p>
<h2 id="using-ai-inside-your-app">Using AI Inside Your App</h2>
<p>The exam also covers calling AI services from your code. Choose the simplest one that does the job:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Need</th>
<th>Service</th>
</tr>
</thead>
<tbody><tr>
<td>Write, summarize or answer in free text</td>
<td><strong>Amazon Bedrock</strong></td>
</tr>
<tr>
<td>Agents that use tools, in production</td>
<td><strong>Amazon Bedrock AgentCore</strong></td>
</tr>
<tr>
<td>Feelings or names in a text</td>
<td><strong>Amazon Comprehend</strong></td>
</tr>
<tr>
<td>Text and fields in scanned documents</td>
<td><strong>Amazon Textract</strong></td>
</tr>
<tr>
<td>What is in a picture</td>
<td><strong>Amazon Rekognition</strong></td>
</tr>
<tr>
<td>Speech to text, text to speech</td>
<td><strong>Transcribe</strong>, <strong>Polly</strong></td>
</tr>
</tbody></table>
</div>
<p>Build it like any call to a slow outside service: a timeout, retries with backoff, a limit on the answer&#39;s length, and a plan for when it fails.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 206" width="964" style="min-width:694px" role="img" aria-label="A slow model behind a queue, so that the user doesn't wait. API: answers 202. Lambda: calls the model. DynamoDB: result, by job ID. API → SQS. SQS → Lambda. Lambda → Bedrock. Lambda → DynamoDB"><defs><marker id="arrow-a-slow-model-behind-a-queue-so-that-the-user-doesn-t-wait" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-a-slow-model-behind-a-queue-so-that-the-user-doesn-t-wait)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-a-slow-model-behind-a-queue-so-that-the-user-doesn-t-wait)"/><path d="M688 51.5H780" data-d="edge" marker-end="url(#arrow-a-slow-model-behind-a-queue-so-that-the-user-doesn-t-wait)"/><path d="M608 79V127" data-d="edge" marker-end="url(#arrow-a-slow-model-behind-a-queue-so-that-the-user-doesn-t-wait)"/><rect x="24" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">API</text><text x="104" y="64" data-d="detail">answers 202</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="356" y="55.5" data-d="title">SQS</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="608" y="48" data-d="title">Lambda</text><text x="608" y="64" data-d="detail">calls the model</text><rect x="780" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="860" y="55.5" data-d="title">Bedrock</text><rect x="528" y="127" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="608" y="151" data-d="title">DynamoDB</text><text x="608" y="167" data-d="detail">result, by job ID</text></svg></div><figcaption>A slow model behind a queue, so that the user doesn't wait</figcaption></figure>
<p>For a chat, <strong>stream</strong> the answer instead: the first words appear at once.</p>
<p>If the same questions come back, <strong>cache</strong> the answers. Bedrock&#39;s prompt caching also reduces the cost of a long text sent with every call.</p>
<h2 id="using-these-tools-safely">Using These Tools Safely</h2>
<p>An assistant writes code that looks right. Sometimes it isn&#39;t.</p>
<ol>
<li><strong>Read it before you merge it.</strong> You are the author, as with any other code.</li>
<li><strong>Run tests and scanners</strong> on it, like on everything else. Look for hard-coded secrets, <code>&quot;Action&quot;: &quot;*&quot;</code> in policies, and packages that don&#39;t exist.</li>
<li><strong>Give it few rights.</strong> An agent with your administrator credentials can do all that you can. Use a development account and a limited role.</li>
<li><strong>Never paste</strong> secrets or customers&#39; data.</li>
<li><strong>Check its facts.</strong> Limits and option names are easy to invent. The documentation has the last word.</li>
</ol>
<p>An example: an assistant suggests raising a function&#39;s timeout from 10 seconds to 15 minutes. The error goes away in the test, but the real cause was a missing index. An AI tool suggests; logs, metrics and traces prove.</p>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>&quot;Find security problems in the code before the merge&quot; → an AI-assisted review or scan in the pipeline, <strong>and</strong> a human review.</li>
<li>&quot;Quickly create unit tests for old code&quot; → generate them, then check and run them.</li>
<li>&quot;Pull text out of scanned forms&quot; → Textract, not a general model.</li>
<li>&quot;The assistant&#39;s code needs access to AWS&quot; → least privilege, never administrator.</li>
<li>An answer that lets AI deploy to production with no check is the wrong one.</li>
</ul>
`,headings:[{id:`where-it-helps`,text:`Where It Helps`},{id:`kiro`,text:`Kiro`},{id:`using-ai-inside-your-app`,text:`Using AI Inside Your App`},{id:`using-these-tools-safely`,text:`Using These Tools Safely`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Amazon API Gateway Explained: REST, HTTP and WebSocket APIs`,description:`Choose between REST, HTTP and WebSocket APIs, connect them to Lambda, use stages and stage variables, protect them with authorizers and throttling, cache answers, and fix CORS, 502 and 504 errors.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-api-gateway-explained/`},{title:`Amazon CloudWatch for Developers: Structured Logs, Custom Metrics and Alarms`,description:`Write JSON logs you can search with Logs Insights, publish custom metrics with the embedded metric format, choose good alarms, and know the Lambda, SQS, API Gateway and DynamoDB metrics that matter.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-cloudwatch-for-developers/`},{title:`Amazon Cognito Explained: User Pools and Identity Pools`,description:`The difference between Cognito user pools and identity pools, the three tokens, protecting an API Gateway API, federation with Google or SAML, and giving signed-in users temporary AWS credentials.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-cognito-explained/`},{title:`Amazon DynamoDB for Developers: Keys, Indexes, Queries and Capacity`,description:`Design DynamoDB keys that spread the load, choose between GSI and LSI, query instead of scan, compute read and write capacity, and use conditional writes, transactions, TTL and streams, with diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-dynamodb-for-developers/`}],relatedPages:[{title:`AWS CI/CD and Deployment Quiz (DVA-C03)`,description:`Exam-style questions on CodePipeline, CodeBuild and CodeDeploy, Lambda aliases, blue/green and canary releases, rollbacks and AI-assisted development.`,urlPath:`/quiz/aws-cicd/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/ai-assisted-development-on-aws/`,stepNumber:37,stepCount:48,stageNumber:7,stageTitle:`CI/CD and Safe Releases`,previous:{href:`/learning-paths/aws-developer-associate/aws-deployment-strategies/`,title:`Deployment Strategies on AWS: Blue/Green, Canary and Lambda Aliases`},next:{href:`/learning-paths/aws-developer-associate/aws-cicd-quiz/`,title:`AWS CI/CD and Deployment Quiz (DVA-C03)`}}]})})}));