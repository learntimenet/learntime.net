import{j as e,t}from"./LoaderHider-Dn1MeGEQ.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-CPM8ILmR.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Kiro Explained: Specs, Steering, Hooks and MCP on AWS`,description:`Learn how Kiro, AWS's AI coding tool, works: specs with requirements, design and tasks, steering files, hooks, MCP servers, the command line, and how to use it safely on an AWS project.`,date:`2026-12-27`,urlPath:`/blog/aws/kiro-explained/`,html:`<p>Ask an AI tool for &quot;a refund endpoint&quot; and you get one in a minute. Who may ask for a refund? What if it is asked twice? The tool guessed, and you find out in production. <strong>Kiro</strong>, AWS&#39;s AI development tool, has an answer to this: write down what you want first, agree on it, then let the agent write the code.</p>
<p>Kiro is on the list of services for DVA-C03. The exam wants you to know <strong>what it is for</strong> and how to use it with care, not its menus.</p>
<h2 id="two-ways-to-work">Two Ways to Work</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Chat</th>
<th>Spec</th>
</tr>
</thead>
<tbody><tr>
<td>You give</td>
<td>A question or a small request</td>
<td>A feature or a bug to describe</td>
</tr>
<tr>
<td>You get</td>
<td>An answer, a change</td>
<td>Requirements, a design, tasks, then the code</td>
</tr>
<tr>
<td>Good for</td>
<td>Exploring, small fixes, explaining code</td>
<td>Work with rules, edge cases, several files</td>
</tr>
<tr>
<td>Risk</td>
<td>The tool fills the gaps with its guesses</td>
<td>Slower to start</td>
</tr>
</tbody></table>
</div>
<p>Kiro runs as an editor and as a command-line tool (<code>kiro-cli</code>). Both read the same <code>.kiro/</code> folder in your project, so commit it: the whole team then works with the same rules.</p>
<h2 id="specs">Specs</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 221" width="964" style="min-width:694px" role="img" aria-label="Three files, and you read each one before the next step. Your request: &quot;let users ask a refund&quot;. requirements.md: what, for whom. design.md: how. tasks.md: in which order. Code and tests: the agent, task by task. You review: and correct. Your request → requirements.md. requirements.md → design.md. design.md → tasks.md. tasks.md → Code and tests. Code and tests → You review"><defs><marker id="arrow-three-files-and-you-read-each-one-before-the-next-step" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 59H276" data-d="edge" marker-end="url(#arrow-three-files-and-you-read-each-one-before-the-next-step)"/><path d="M436 59H528" data-d="edge" marker-end="url(#arrow-three-files-and-you-read-each-one-before-the-next-step)"/><path d="M688 59H780" data-d="edge" marker-end="url(#arrow-three-files-and-you-read-each-one-before-the-next-step)"/><path d="M860 94V142" data-d="edge" marker-end="url(#arrow-three-files-and-you-read-each-one-before-the-next-step)"/><path d="M780 169.5H688" data-d="edge" marker-end="url(#arrow-three-files-and-you-read-each-one-before-the-next-step)"/><rect x="24" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">Your request</text><text x="104" y="64" data-d="detail">&quot;let users ask a</text><text x="104" y="79" data-d="detail">refund&quot;</text><rect x="276" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="356" y="55.5" data-d="title">requirements.md</text><text x="356" y="71.5" data-d="detail">what, for whom</text><rect x="528" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="608" y="55.5" data-d="title">design.md</text><text x="608" y="71.5" data-d="detail">how</text><rect x="780" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="860" y="55.5" data-d="title">tasks.md</text><text x="860" y="71.5" data-d="detail">in which order</text><rect x="780" y="142" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="860" y="166" data-d="title">Code and tests</text><text x="860" y="182" data-d="detail">the agent, task by task</text><rect x="276" y="142" width="412" height="55" rx="12" data-d="box" data-tone="plain"/><text x="482" y="166" data-d="title">You review</text><text x="482" y="182" data-d="detail">and correct</text></svg></div><figcaption>Three files, and you read each one before the next step</figcaption></figure>
<p>The requirements use a simple form called <strong>EARS</strong>, which is easy to test:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>WHEN a customer asks for a refund within 30 days</span></span>
<span class="line"><span>THE SYSTEM SHALL create the refund and answer 201</span></span>
<span class="line"><span></span></span>
<span class="line"><span>WHEN the same refund is asked twice</span></span>
<span class="line"><span>THE SYSTEM SHALL return the first refund and create nothing</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The second rule is the one a quick prompt forgets. Finding it here costs one line; finding it in production costs money. For a bug, the spec starts from <code>bugfix.md</code>, which describes the wrong behavior and the right one.</p>
<h2 id="steering-files">Steering Files</h2>
<p><strong>Steering</strong> files are your project&#39;s rules, in Markdown, in <code>.kiro/steering/</code>. You write them once instead of in every prompt:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">---</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">inclusion</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">fileMatch</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">fileMatchPattern</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"functions/**/*.py"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">---</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold"># Lambda functions</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Python 3.13, with type hints.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Create SDK clients outside the handler.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Never put a secret in an environment variable: use Secrets Manager.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Write logs as JSON, with the request ID.</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-table-scroll><table>
<thead>
<tr>
<th><code>inclusion</code></th>
<th>The file is used</th>
</tr>
</thead>
<tbody><tr>
<td><code>always</code></td>
<td>In every conversation (this is the default)</td>
</tr>
<tr>
<td><code>fileMatch</code></td>
<td>When you work on files that match the pattern</td>
</tr>
<tr>
<td><code>manual</code></td>
<td>When you ask for it, with <code>#</code> and its name</td>
</tr>
<tr>
<td><code>auto</code></td>
<td>When its description fits the request</td>
</tr>
</tbody></table>
</div>
<p>Keep the <code>always</code> files short: they&#39;re read each time. Kiro also reads an <code>AGENTS.md</code> file, a standard many AI tools share.</p>
<h2 id="hooks">Hooks</h2>
<p>A <strong>hook</strong> starts something when an event happens in your project:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 206" width="712" style="min-width:513px" role="img" aria-label="An event starts an action, with no one asking. File saved: orders.py. Before a tool runs: a shell command. Hook: update its tests. Hook: is it allowed?. Tests changed: you review. Blocked: a dangerous command. File saved → Hook. Hook → Tests changed. Before a tool runs → Hook. Hook → Blocked"><defs><marker id="arrow-an-event-starts-an-action-with-no-one-asking" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-an-event-starts-an-action-with-no-one-asking)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-an-event-starts-an-action-with-no-one-asking)"/><path d="M184 154.5H276" data-d="edge" marker-end="url(#arrow-an-event-starts-an-action-with-no-one-asking)"/><path d="M436 154.5H528" data-d="edge" marker-end="url(#arrow-an-event-starts-an-action-with-no-one-asking)"/><rect x="24" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">File saved</text><text x="104" y="64" data-d="detail">orders.py</text><rect x="24" y="127" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="151" data-d="title">Before a tool runs</text><text x="104" y="167" data-d="detail">a shell command</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Hook</text><text x="356" y="64" data-d="detail">update its tests</text><rect x="276" y="127" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="151" data-d="title">Hook</text><text x="356" y="167" data-d="detail">is it allowed?</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="608" y="48" data-d="title">Tests changed</text><text x="608" y="64" data-d="detail">you review</text><rect x="528" y="127" width="160" height="55" rx="12" data-d="box" data-tone="coral"/><text x="608" y="151" data-d="title">Blocked</text><text x="608" y="167" data-d="detail">a dangerous command</text></svg></div><figcaption>An event starts an action, with no one asking</figcaption></figure>
<p>Events include a file that is created, saved or deleted, a prompt that is sent, the end of the agent&#39;s work, and the moment <strong>before or after</strong> a tool is used. The action is a prompt for the agent or a command to run. Use a command when the result must be the same every time, like a formatter or a secret scanner.</p>
<h2 id="mcp-servers">MCP Servers</h2>
<p>By default, the agent knows your files. An <strong>MCP server</strong> gives it more: AWS&#39;s documentation, a database&#39;s schema, your ticket system. You list servers in <code>.kiro/settings/mcp.json</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "mcpServers"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "aws-docs"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "command"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"uvx"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "args"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"awslabs.aws-documentation-mcp-server@latest"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "disabled"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">false</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "autoApprove"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: []</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Tools in <code>autoApprove</code> run without asking you. Leave it empty for anything that writes. And no secrets in this file: use <code>\${MY_TOKEN}</code>, read from your environment.</p>
<h2 id="kiro-along-the-life-of-a-change">Kiro Along the Life of a Change</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Moment</th>
<th>Ask it to</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Code</strong></td>
<td>Write a SAM template, explain old code, find a missing check</td>
</tr>
<tr>
<td><strong>Test</strong></td>
<td>List the edge cases, write unit tests, make sample events</td>
</tr>
<tr>
<td><strong>Pipeline</strong></td>
<td>Write a <code>buildspec.yml</code>, explain a failed build. The CLI can also run in a pipeline (headless)</td>
</tr>
<tr>
<td><strong>Fix</strong></td>
<td>Read a stack trace and logs, and suggest causes to check</td>
</tr>
<tr>
<td><strong>Optimize</strong></td>
<td>Find <code>Scan</code> calls, clients created in the handler, too many permissions</td>
</tr>
</tbody></table>
</div>
<h2 id="safe-habits">Safe Habits</h2>
<ol>
<li><strong>Read the difference</strong> before you accept it, as for a colleague&#39;s pull request.</li>
<li><strong>Limited credentials.</strong> The agent uses the AWS profile of your terminal. Give it a development account and a small role.</li>
<li><strong>Commands ask first.</strong> Approve the harmless ones for good (<code>npm test</code>), never <code>aws * delete*</code>.</li>
<li><strong>The pipeline still decides</strong>: tests, scans and a human review, whoever wrote the code.</li>
<li><strong>Be careful with what it reads.</strong> A web page or an issue can hold text that tries to give the agent orders.</li>
</ol>
<h2 id="what-about-amazon-q-developer">What About Amazon Q Developer?</h2>
<p>Older courses speak of <strong>Amazon Q Developer</strong>. AWS now moves developers to Kiro: support for the Q Developer plugins for editors ends on <strong>30 April 2027</strong>. Amazon Q in the AWS console stays. If an old practice question says &quot;Amazon Q Developer in the IDE&quot;, think of Kiro.</p>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>&quot;Turn requirements into a design, then into code, with documents to review&quot; → Kiro specs.</li>
<li>&quot;All generated code must follow the team&#39;s standards&quot; → steering files, in the repository.</li>
<li>&quot;Update the tests each time a file is saved&quot; → a hook.</li>
<li>&quot;Give the assistant access to a tool or to documentation&quot; → an MCP server.</li>
<li>&quot;Add AI to <strong>the application</strong>&quot; → Bedrock. Kiro helps the <strong>developer</strong>.</li>
<li>&quot;Generated code is ready to deploy&quot; → not before a review and the tests.</li>
</ul>
`,headings:[{id:`two-ways-to-work`,text:`Two Ways to Work`},{id:`specs`,text:`Specs`},{id:`steering-files`,text:`Steering Files`},{id:`hooks`,text:`Hooks`},{id:`mcp-servers`,text:`MCP Servers`},{id:`kiro-along-the-life-of-a-change`,text:`Kiro Along the Life of a Change`},{id:`safe-habits`,text:`Safe Habits`},{id:`what-about-amazon-q-developer`,text:`What About Amazon Q Developer?`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`AI-Assisted Development on AWS: Code, Tests, Pipelines and Troubleshooting`,description:`Where AI tools help a developer on AWS, from specs and code review to tests, pipelines and incident analysis, how to work with them safely, and what the DVA-C03 exam expects you to know.`,date:`2026-12-25`,urlPath:`/blog/aws/ai-assisted-development-on-aws/`},{title:`Amazon API Gateway Explained: REST, HTTP and WebSocket APIs`,description:`Choose between REST, HTTP and WebSocket APIs, connect them to Lambda, use stages and stage variables, protect them with authorizers and throttling, cache answers, and fix CORS, 502 and 504 errors.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-api-gateway-explained/`},{title:`Amazon CloudWatch for Developers: Structured Logs, Custom Metrics and Alarms`,description:`Write JSON logs you can search with Logs Insights, publish custom metrics with the embedded metric format, choose good alarms, and know the Lambda, SQS, API Gateway and DynamoDB metrics that matter.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-cloudwatch-for-developers/`},{title:`Amazon Cognito Explained: User Pools and Identity Pools`,description:`The difference between Cognito user pools and identity pools, the three tokens, protecting an API Gateway API, federation with Google or SAML, and giving signed-in users temporary AWS credentials.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-cognito-explained/`}],relatedPages:[{title:`AWS AI Services and Kiro Quiz (DVA-C03)`,description:`Exam-style questions on Amazon Bedrock, AgentCore and Kiro: calling models, streaming, knowledge bases, throttling, agents, specs, steering files and hooks.`,urlPath:`/quiz/aws-ai-services/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`ai-engineering`,name:`AI Engineering`,href:`/blog/aws/kiro-explained/`,stepNumber:20,stepCount:32,stageNumber:5,stageTitle:`Agents and Tools`,previous:{href:`/learning-paths/ai-engineering/the-model-context-protocol-mcp-explained/`,title:`The Model Context Protocol (MCP), Explained`},next:{href:`/learning-paths/ai-engineering/amazon-bedrock-agentcore-explained/`,title:`Amazon Bedrock AgentCore Explained: Running AI Agents in Production`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/kiro-explained/`,stepNumber:35,stepCount:67,stageNumber:6,stageTitle:`AI Services: Bedrock, AgentCore and Kiro`,previous:{href:`/learning-paths/aws-developer-associate/amazon-bedrock-agentcore-explained/`,title:`Amazon Bedrock AgentCore Explained: Running AI Agents in Production`},next:{href:`/learning-paths/aws-developer-associate/ai-assisted-development-on-aws/`,title:`AI-Assisted Development on AWS: Code, Tests, Pipelines and Troubleshooting`}}]})})}));