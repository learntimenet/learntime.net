import{A as e,t}from"./LoaderHider-DmUubmjU.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-BaVCBY7n.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`AWS SAM and CloudFormation for Developers: Infrastructure as Code`,description:`Describe your AWS app in a template: CloudFormation parameters, functions, outputs, change sets and rollbacks, what AWS SAM adds for serverless apps, how CDK compares, and one template for several environments.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-sam-and-cloudformation/`,html:`<p>You built an app by clicking in the console: a table, two functions, an API. Now you need the same in production, and nobody remembers every click. <strong>Infrastructure as code</strong> puts it all in a file: you read it, review it, and create it again as many times as you want.</p>
<h2 id="cloudformation-in-one-picture">CloudFormation in One Picture</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 206" width="712" style="min-width:513px" role="img" aria-label="A template becomes a stack. Template: YAML in Git. Change set: what will change?. Stack: the real resources. Rollback: to the last good state. Template → Change set. Change set → Stack (execute). Stack → Rollback (on failure)"><defs><marker id="arrow-a-template-becomes-a-stack" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-a-template-becomes-a-stack)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-a-template-becomes-a-stack)"/><path d="M608 79V127" data-d="edge" stroke-dasharray="5 5" marker-end="url(#arrow-a-template-becomes-a-stack)"/><rect x="24" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">Template</text><text x="104" y="64" data-d="detail">YAML in Git</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Change set</text><text x="356" y="64" data-d="detail">what will change?</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="608" y="48" data-d="title">Stack</text><text x="608" y="64" data-d="detail">the real resources</text><rect x="528" y="127" width="160" height="55" rx="12" data-d="box" data-tone="coral"/><text x="608" y="151" data-d="title">Rollback</text><text x="608" y="167" data-d="detail">to the last good state</text><text x="482" y="44.5" data-d="label">execute</text><text x="615" y="107" data-d="label-start">on failure</text></svg></div><figcaption>A template becomes a stack</figcaption></figure>
<ul>
<li>A <strong>template</strong> describes resources. A <strong>stack</strong> is what CloudFormation creates from it and keeps together: delete the stack, and its resources go too.</li>
<li>A <strong>change set</strong> shows the changes before you make them. Look for <strong>replacement</strong>: changing a table&#39;s key creates a new, empty table.</li>
<li>If one step fails, everything is <strong>rolled back</strong>.</li>
</ul>
<h2 id="the-parts-of-a-template">The Parts of a Template</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">AWSTemplateFormatVersion</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"2010-09-09"</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">Parameters</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  Stage</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">String</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    AllowedValues</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">dev</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">prod</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">Mappings</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  Capacity</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    dev</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: { </span><span style="color:#116329;--shiki-dark:#7EE787">Days</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    prod</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: { </span><span style="color:#116329;--shiki-dark:#7EE787">Days</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">35</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">Conditions</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  IsProd</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!Equals</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#CF222E;--shiki-dark:#FF7B72">!Ref</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> Stage</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">prod</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">Resources</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  Orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">AWS::DynamoDB::Table</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    DeletionPolicy</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">Retain</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      TableName</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!Sub</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "orders-\${Stage}"</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      BillingMode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">PAY_PER_REQUEST</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      AttributeDefinitions</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [{ </span><span style="color:#116329;--shiki-dark:#7EE787">AttributeName</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">AttributeType</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">S</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }]</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      KeySchema</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [{ </span><span style="color:#116329;--shiki-dark:#7EE787">AttributeName</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">KeyType</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">HASH</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }]</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      PointInTimeRecoverySpecification</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        PointInTimeRecoveryEnabled</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!If</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">IsProd</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">true</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">false</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">Outputs</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  OrdersArn</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Value</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!GetAtt</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> Orders.Arn</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Export</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: { </span><span style="color:#116329;--shiki-dark:#7EE787">Name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!Sub</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "orders-arn-\${Stage}"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Only <code>Resources</code> is required. The functions you&#39;ll meet:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Function</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>!Ref</code></td>
<td>A parameter&#39;s value, or a resource&#39;s main ID</td>
</tr>
<tr>
<td><code>!GetAtt</code></td>
<td>Another attribute, like an ARN</td>
</tr>
<tr>
<td><code>!Sub</code></td>
<td>A text with variables in it</td>
</tr>
<tr>
<td><code>!FindInMap</code></td>
<td>A value from <code>Mappings</code></td>
</tr>
<tr>
<td><code>!ImportValue</code></td>
<td>A value that another stack exports</td>
</tr>
<tr>
<td><code>!If</code>, <code>!Equals</code></td>
<td>A choice</td>
</tr>
</tbody></table>
</div>
<p>A stack that exports a value can&#39;t be deleted while another one uses it. For a password, use a <strong>dynamic reference</strong>, <code>{{resolve:secretsmanager:shop-db}}</code>, not a parameter.</p>
<p><code>DeletionPolicy: Retain</code> keeps a resource when the stack goes; <code>Snapshot</code> makes a last backup of a database.</p>
<h2 id="what-sam-adds">What SAM Adds</h2>
<p><strong>AWS SAM</strong> is CloudFormation with short forms for serverless apps. The <code>Transform</code> line makes the difference:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">AWSTemplateFormatVersion</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"2010-09-09"</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">Transform</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">AWS::Serverless-2016-10-31</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">Globals</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  Function</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Runtime</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">python3.13</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Timeout</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">10</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">Resources</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  GetOrder</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">AWS::Serverless::Function</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      CodeUri</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">src/</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      Handler</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">app.handler</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      Policies</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        - </span><span style="color:#116329;--shiki-dark:#7EE787">DynamoDBReadPolicy</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: { </span><span style="color:#116329;--shiki-dark:#7EE787">TableName</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!Ref</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> Orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      Environment</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        Variables</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: { </span><span style="color:#116329;--shiki-dark:#7EE787">TABLE_NAME</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!Ref</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> Orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      Events</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        Api</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          Type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">HttpApi</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          Properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: { </span><span style="color:#116329;--shiki-dark:#7EE787">Path</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/orders/{id}"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">Method</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">get</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  Orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">AWS::Serverless::SimpleTable</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>These lines give a function, its role with read-only rights on one table, an API, a route, and the permission for the API to call the function. In plain CloudFormation, that&#39;s several times longer.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 103" width="964" style="min-width:694px" role="img" aria-label="The SAM commands, in order. sam build: installs dependencies. sam local: runs in Docker. sam deploy: through CloudFormation. sam sync: fast updates in dev. sam build → sam local. sam local → sam deploy. sam deploy → sam sync"><defs><marker id="arrow-the-sam-commands-in-order" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-the-sam-commands-in-order)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-the-sam-commands-in-order)"/><path d="M688 51.5H780" data-d="edge" marker-end="url(#arrow-the-sam-commands-in-order)"/><rect x="24" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">sam build</text><text x="104" y="64" data-d="detail">installs dependencies</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="356" y="48" data-d="title">sam local</text><text x="356" y="64" data-d="detail">runs in Docker</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="608" y="48" data-d="title">sam deploy</text><text x="608" y="64" data-d="detail">through CloudFormation</text><rect x="780" y="24" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="860" y="48" data-d="title">sam sync</text><text x="860" y="64" data-d="detail">fast updates in dev</text></svg></div><figcaption>The SAM commands, in order</figcaption></figure>
<ul>
<li><code>sam local invoke GetOrder -e event.json</code> runs one function on your machine; <code>sam local start-api</code> runs the API.</li>
<li><code>sam deploy --guided</code> asks its questions once and saves the answers in <code>samconfig.toml</code>.</li>
<li><code>sam logs --tail</code> shows the logs as they arrive.</li>
</ul>
<h2 id="cdk-the-same-in-a-programming-language">CDK: the Same in a Programming Language</h2>
<p>With the <strong>AWS CDK</strong>, you write TypeScript, Python or Java. <code>cdk synth</code> makes a CloudFormation template from it, <code>cdk diff</code> shows the changes, <code>cdk deploy</code> creates the stack. Run <code>cdk bootstrap</code> once per account and region first.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Tool</th>
<th>Best for</th>
</tr>
</thead>
<tbody><tr>
<td><strong>CloudFormation</strong></td>
<td>Any resource, in plain YAML</td>
</tr>
<tr>
<td><strong>SAM</strong></td>
<td>Serverless apps, and testing on your machine</td>
</tr>
<tr>
<td><strong>CDK</strong></td>
<td>Teams who want loops, types and reusable components</td>
</tr>
</tbody></table>
</div>
<p>All three end up as CloudFormation stacks.</p>
<h2 id="one-template-several-environments">One Template, Several Environments</h2>
<p>Use the <strong>same template</strong> everywhere, with one stack per environment and a different parameter:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">sam</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --stack-name</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop-dev</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --parameter-overrides</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> Stage=dev</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">sam</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --stack-name</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop-prod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --parameter-overrides</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> Stage=prod</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>To create a stack in many accounts and regions at once, use <strong>StackSets</strong>.</p>
<h2 id="when-a-stack-fails">When a Stack Fails</h2>
<ul>
<li><code>CREATE_FAILED</code> → open the stack&#39;s events and look for the <strong>first</strong> failure: the next ones only follow from it.</li>
<li><code>ROLLBACK_COMPLETE</code> after a first creation → the stack can&#39;t be updated. Delete it and create it again.</li>
<li><code>UPDATE_ROLLBACK_FAILED</code> → fix the cause, then continue the rollback.</li>
<li><code>InsufficientCapabilitiesException</code> → the template creates IAM resources: add <code>--capabilities CAPABILITY_NAMED_IAM</code>.</li>
<li>Someone changed a resource by hand → <strong>drift detection</strong> shows the difference.</li>
</ul>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>&quot;Run the function locally&quot; → <code>sam local invoke</code>.</li>
<li>&quot;Preview the changes&quot; → a change set.</li>
<li>&quot;Keep the database when the stack is deleted&quot; → <code>DeletionPolicy</code>.</li>
<li>&quot;Share a value between stacks&quot; → <code>Export</code> and <code>!ImportValue</code>.</li>
<li>&quot;Define infrastructure in Python&quot; → CDK.</li>
</ul>
`,headings:[{id:`cloudformation-in-one-picture`,text:`CloudFormation in One Picture`},{id:`the-parts-of-a-template`,text:`The Parts of a Template`},{id:`what-sam-adds`,text:`What SAM Adds`},{id:`cdk-the-same-in-a-programming-language`,text:`CDK: the Same in a Programming Language`},{id:`one-template-several-environments`,text:`One Template, Several Environments`},{id:`when-a-stack-fails`,text:`When a Stack Fails`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`AWS Step Functions Explained: Orchestrating Lambda Workflows`,description:`Build reliable workflows with AWS Step Functions: state types, retries and catches, the saga pattern, waiting for a human with a task token, Map for parallel work, and Standard compared with Express.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-step-functions-explained/`},{title:`CI/CD on AWS: CodePipeline, CodeBuild and CodeDeploy`,description:`Build a pipeline on AWS: CodePipeline stages and artifacts, the buildspec.yml of CodeBuild, the appspec.yml and hooks of CodeDeploy, approvals, tests and rollbacks, with diagrams and examples.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-cicd-codepipeline-codebuild-codedeploy/`},{title:`Containers on AWS: ECR, ECS, Fargate and EKS for Developers`,description:`Build an image, store it in Amazon ECR and run it on ECS or EKS: task definitions, services, task roles, Fargate or EC2, health checks, rolling updates and image tags, with diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/containers-on-aws/`},{title:`Deployment Strategies on AWS: Blue/Green, Canary and Lambda Aliases`,description:`Compare all-at-once, rolling, immutable, blue/green, canary and linear deployments, shift traffic between Lambda versions with an alias, choose on ECS and Elastic Beanstalk, and roll back fast.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-deployment-strategies/`}],relatedPages:[{title:`AWS Containers, SAM and Testing Quiz (DVA-C03)`,description:`Exam-style questions on ECR, ECS, Fargate and EKS, CloudFormation and AWS SAM templates, local tests, test events and AppConfig.`,urlPath:`/quiz/aws-containers-and-testing/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`YAML to JSON Converter`,description:`Convert YAML to JSON and JSON to YAML online for free, as you type: multi-document YAML, sorted keys, 2 or 4 spaces, and errors with their line and column.`,urlPath:`/tools/yaml-json-converter/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-sam-and-cloudformation/`,stepNumber:32,stepCount:48,stageNumber:6,stageTitle:`Containers, Templates and Tests`,previous:{href:`/learning-paths/aws-developer-associate/containers-on-aws/`,title:`Containers on AWS: ECR, ECS, Fargate and EKS for Developers`},next:{href:`/learning-paths/aws-developer-associate/testing-applications-on-aws/`,title:`Testing Applications on AWS: Mocks, Test Events and Environments`}}]})})}));