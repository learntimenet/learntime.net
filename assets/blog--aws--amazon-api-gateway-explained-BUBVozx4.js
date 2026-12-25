import{A as e,t}from"./LoaderHider-DmUubmjU.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-BaVCBY7n.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Amazon API Gateway Explained: REST, HTTP and WebSocket APIs`,description:`Choose between REST, HTTP and WebSocket APIs, connect them to Lambda, use stages and stage variables, protect them with authorizers and throttling, cache answers, and fix CORS, 502 and 504 errors.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-api-gateway-explained/`,html:`<p>A Lambda function has no public address and doesn&#39;t know who calls it. API Gateway gives it a URL, and does the work every API needs before your code runs: check the caller, limit the traffic, validate the request, answer from a cache.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 120" width="964" style="min-width:694px" role="img" aria-label="What a request goes through before it reaches your code. Authorizer: who is it?. Throttling: too many calls?. Client → Authorizer (HTTPS). Authorizer → Throttling. Throttling → Lambda or HTTP backend"><defs><marker id="arrow-what-a-request-goes-through-before-it-reaches-your-code" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><rect x="262" y="14" width="440" height="94" rx="14" data-d="group"/><text x="274" y="29" data-d="group-title">API Gateway</text><path d="M184 67H276" data-d="edge" marker-end="url(#arrow-what-a-request-goes-through-before-it-reaches-your-code)"/><path d="M436 67H528" data-d="edge" marker-end="url(#arrow-what-a-request-goes-through-before-it-reaches-your-code)"/><path d="M688 67H780" data-d="edge" marker-end="url(#arrow-what-a-request-goes-through-before-it-reaches-your-code)"/><rect x="24" y="38" width="160" height="58" rx="12" data-d="box" data-tone="plain"/><text x="104" y="71" data-d="title">Client</text><rect x="276" y="38" width="160" height="58" rx="12" data-d="box" data-tone="brand"/><text x="356" y="63.5" data-d="title">Authorizer</text><text x="356" y="79.5" data-d="detail">who is it?</text><rect x="528" y="38" width="160" height="58" rx="12" data-d="box" data-tone="brand"/><text x="608" y="63.5" data-d="title">Throttling</text><text x="608" y="79.5" data-d="detail">too many calls?</text><rect x="780" y="38" width="160" height="58" rx="12" data-d="box" data-tone="teal"/><text x="860" y="62" data-d="title">Lambda or HTTP</text><text x="860" y="80" data-d="title">backend</text><text x="230" y="60" data-d="label">HTTPS</text></svg></div><figcaption>What a request goes through before it reaches your code</figcaption></figure>
<h2 id="three-kinds-of-api">Three Kinds of API</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Type</th>
<th>Choose it for</th>
</tr>
</thead>
<tbody><tr>
<td><strong>HTTP API</strong></td>
<td>Most new APIs: cheaper and faster, with JWT authorizers and simple CORS</td>
</tr>
<tr>
<td><strong>REST API</strong></td>
<td>API keys, usage plans, caching, request validation, WAF, mapping templates, private endpoints</td>
</tr>
<tr>
<td><strong>WebSocket</strong></td>
<td>Messages pushed by the server: chat, live dashboards</td>
</tr>
</tbody></table>
</div>
<p>If a question mentions <strong>caching, usage plans or request validation</strong>, it means a REST API.</p>
<p>With a WebSocket API, the routes <code>$connect</code>, <code>$disconnect</code> and <code>$default</code> call your functions. You save each connection ID, often in DynamoDB, and send messages through the <code>@connections</code> endpoint.</p>
<h2 id="integrations">Integrations</h2>
<ul>
<li><strong>Lambda proxy</strong> (<code>AWS_PROXY</code>): the whole request goes to the function, which must return a <code>statusCode</code>, <code>headers</code> and a string <code>body</code>. It&#39;s the usual choice.</li>
<li><strong>Lambda non-proxy</strong> (<code>AWS</code>): <strong>mapping templates</strong> change the request and the response. The function stays simple, the API does the translation.</li>
<li><strong>HTTP proxy</strong>: passes the request to a URL.</li>
<li><strong>AWS service</strong>: calls a service directly, like <code>SendMessage</code> on SQS, with no function at all.</li>
<li><strong>Mock</strong>: returns a fixed answer, useful for tests and for frontend teams who can&#39;t wait.</li>
</ul>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">export</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> const</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> handler</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> async</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { </span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> event.pathParameters;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    statusCode: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">200</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    headers: { </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Content-Type"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"application/json"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    body: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">JSON</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">stringify</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ id, status: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"shipped"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }),</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  };</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">};</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>If you return an object as <code>body</code>, or forget <code>JSON.stringify</code>, the client gets <code>502 Bad Gateway</code>.</p>
<h2 id="stages-and-deployments">Stages and Deployments</h2>
<p>Changes to a REST API are not live until you make a <strong>deployment</strong> to a <strong>stage</strong>, like <code>dev</code> or <code>prod</code>. Forgetting it is the usual reason for &quot;my change doesn&#39;t show&quot;.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 206" width="712" style="min-width:513px" role="img" aria-label="One API, two stages, two versions of the function. REST API: orders. Stage dev: alias = dev. Stage prod: alias = live. REST API → Stage dev. REST API → Stage prod. Stage dev → Lambda $LATEST. Stage prod → Lambda version 7"><defs><marker id="arrow-one-api-two-stages-two-versions-of-the-function" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-one-api-two-stages-two-versions-of-the-function)"/><path d="M184 51.5H230V154.5H276" data-d="edge" marker-end="url(#arrow-one-api-two-stages-two-versions-of-the-function)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-one-api-two-stages-two-versions-of-the-function)"/><path d="M436 154.5H528" data-d="edge" marker-end="url(#arrow-one-api-two-stages-two-versions-of-the-function)"/><rect x="24" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">REST API</text><text x="104" y="64" data-d="detail">orders</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="356" y="48" data-d="title">Stage dev</text><text x="356" y="64" data-d="detail">alias = dev</text><rect x="276" y="127" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="151" data-d="title">Stage prod</text><text x="356" y="167" data-d="detail">alias = live</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="55.5" data-d="title">Lambda $LATEST</text><rect x="528" y="127" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="608" y="158.5" data-d="title">Lambda version 7</text></svg></div><figcaption>One API, two stages, two versions of the function</figcaption></figure>
<p><strong>Stage variables</strong> are the settings of a stage. Here, the integration calls <code>orders:\${stageVariables.alias}</code>, so each stage uses its own Lambda alias. Each alias needs its own invoke permission.</p>
<p>A <strong>canary release</strong> sends part of a stage&#39;s traffic, say 5%, to the new deployment. And a <strong>custom domain</strong> with base path mappings gives clients <code>api.example.com/v1</code>, and lets you change the stage behind it without telling them.</p>
<h2 id="who-can-call">Who Can Call</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Authorizer</th>
<th>Use it when</th>
</tr>
</thead>
<tbody><tr>
<td><strong>IAM</strong></td>
<td>The caller is an AWS identity; it signs with SigV4</td>
</tr>
<tr>
<td><strong>Cognito user pool</strong></td>
<td>Your users sign in with Cognito (REST API)</td>
</tr>
<tr>
<td><strong>JWT</strong></td>
<td>Tokens from any OpenID Connect provider, Cognito included (HTTP API)</td>
</tr>
<tr>
<td><strong>Lambda authorizer</strong></td>
<td>You have your own rules or tokens; it returns a policy, which can be cached</td>
</tr>
</tbody></table>
</div>
<p>An <strong>API key is not authentication</strong>. It identifies a client for a <strong>usage plan</strong>, which sets its rate and its monthly quota.</p>
<h2 id="throttling-and-caching">Throttling and Caching</h2>
<p>By default, an account gets 10,000 requests per second per region, with a burst of 5,000. You can set lower limits per stage, per method, and per client with usage plans. Past them, callers get <code>429 Too Many Requests</code>.</p>
<p>A REST stage can <strong>cache</strong> responses for 300 seconds by default, up to 3,600. Add to the cache key the parameters that change the answer, or everyone gets the first visitor&#39;s page. A client with the right permission can force a refresh with <code>Cache-Control: max-age=0</code>.</p>
<h2 id="cors">CORS</h2>
<p>A page on <code>https://shop.example.com</code> calls your API on another domain, and the browser blocks it. The API must answer the <code>OPTIONS</code> preflight and send <code>Access-Control-Allow-Origin</code>.</p>
<p>With a <strong>Lambda proxy</strong> integration, turning on CORS in the console only handles <code>OPTIONS</code>: your <strong>function</strong> must also return the header, even on errors.</p>
<h2 id="reading-the-errors">Reading the Errors</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Status</th>
<th>Usual reason</th>
</tr>
</thead>
<tbody><tr>
<td><code>403</code></td>
<td>Missing API key, denied by the authorizer or WAF, or a wrong path</td>
</tr>
<tr>
<td><code>429</code></td>
<td>Throttled</td>
</tr>
<tr>
<td><code>502</code></td>
<td>The function returned a bad format or crashed</td>
</tr>
<tr>
<td><code>504</code></td>
<td>The backend took longer than the integration timeout (29 s by default on REST)</td>
</tr>
</tbody></table>
</div>
<p>For work that takes longer, answer <code>202 Accepted</code> with a job ID, do the work behind a queue, and let the client ask for the result.</p>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>Different limits per customer → usage plans with API keys, plus a real authorizer.</li>
<li>Custom token format → Lambda authorizer.</li>
<li>The same GET answer thousands of times → stage caching.</li>
<li>Reject bad bodies before the function is billed → request validation with a model.</li>
<li>Cheapest simple proxy to Lambda with JWT → HTTP API.</li>
</ul>
`,headings:[{id:`three-kinds-of-api`,text:`Three Kinds of API`},{id:`integrations`,text:`Integrations`},{id:`stages-and-deployments`,text:`Stages and Deployments`},{id:`who-can-call`,text:`Who Can Call`},{id:`throttling-and-caching`,text:`Throttling and Caching`},{id:`cors`,text:`CORS`},{id:`reading-the-errors`,text:`Reading the Errors`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Amazon CloudWatch for Developers: Structured Logs, Custom Metrics and Alarms`,description:`Write JSON logs you can search with Logs Insights, publish custom metrics with the embedded metric format, choose good alarms, and know the Lambda, SQS, API Gateway and DynamoDB metrics that matter.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-cloudwatch-for-developers/`},{title:`Amazon Cognito Explained: User Pools and Identity Pools`,description:`The difference between Cognito user pools and identity pools, the three tokens, protecting an API Gateway API, federation with Google or SAML, and giving signed-in users temporary AWS credentials.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-cognito-explained/`},{title:`Amazon DynamoDB for Developers: Keys, Indexes, Queries and Capacity`,description:`Design DynamoDB keys that spread the load, choose between GSI and LSI, query instead of scan, compute read and write capacity, and use conditional writes, transactions, TTL and streams, with diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-dynamodb-for-developers/`},{title:`Amazon S3 for Developers: Uploads, Presigned URLs and Events`,description:`Use Amazon S3 from code: single and multipart uploads, presigned URLs for direct browser uploads, storage classes and lifecycle rules, versioning, events that trigger Lambda, and bucket security.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-s3-for-developers/`}],relatedPages:[{title:`AWS Lambda and API Gateway Quiz (DVA-C03)`,description:`Exam-style questions on Lambda settings, invocations, layers, VPC access and errors, and on API Gateway stages, authorizers, caching and CORS.`,urlPath:`/quiz/aws-lambda-and-api-gateway/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`REST API Quiz`,description:`Test your REST API knowledge: HTTP methods, status codes, idempotency, caching, versioning and authentication.`,urlPath:`/quiz/rest-api/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/amazon-api-gateway-explained/`,stepNumber:8,stepCount:48,stageNumber:2,stageTitle:`Serverless APIs With Lambda`,previous:{href:`/learning-paths/aws-developer-associate/rest-api-design-best-practices/`,title:`REST API Design: 10 Rules That Age Well`},next:{href:`/learning-paths/aws-developer-associate/cors-explained/`,title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`}}]})})}));