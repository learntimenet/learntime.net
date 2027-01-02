import{j as e,t}from"./LoaderHider-BeSmDfr_.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CV0oEm_w.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Deployment Strategies on AWS: Blue/Green, Canary and Lambda Aliases`,description:`Compare all-at-once, rolling, immutable, blue/green, canary and linear deployments, shift traffic between Lambda versions with an alias, choose on ECS and Elastic Beanstalk, and roll back fast.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-deployment-strategies/`,html:`<p>The new version passed every test, and it still breaks for real users. You can&#39;t avoid that forever. What you can choose is <strong>how many users see it</strong> and <strong>how fast you go back</strong>. That&#39;s what a deployment strategy decides.</p>
<h2 id="the-strategies">The Strategies</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Strategy</th>
<th>How it works</th>
<th>Downtime</th>
<th>Going back</th>
<th>Extra cost</th>
</tr>
</thead>
<tbody><tr>
<td><strong>All at once</strong></td>
<td>Replaces everything together</td>
<td>Possible</td>
<td>Slow: deploy again</td>
<td>None</td>
</tr>
<tr>
<td><strong>Rolling</strong></td>
<td>Replaces a few servers at a time</td>
<td>No, but less capacity</td>
<td>Slow</td>
<td>None or little</td>
</tr>
<tr>
<td><strong>Immutable</strong></td>
<td>New servers beside the old ones, in the same environment</td>
<td>No</td>
<td>Fast: delete the new ones</td>
<td>Double, for a short time</td>
</tr>
<tr>
<td><strong>Blue/green</strong></td>
<td>A complete second environment, then a switch</td>
<td>No</td>
<td>Fast: switch back</td>
<td>Double, for a while</td>
</tr>
<tr>
<td><strong>Canary</strong></td>
<td>A small share first, then all the rest</td>
<td>No</td>
<td>Fast</td>
<td>Little</td>
</tr>
<tr>
<td><strong>Linear</strong></td>
<td>The same share more, at regular intervals</td>
<td>No</td>
<td>Fast</td>
<td>Little</td>
</tr>
</tbody></table>
</div>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 206" width="712" style="min-width:513px" role="img" aria-label="Blue/green: the router moves from the old version to the new one. Router: load balancer, alias or DNS. Blue: version 1, kept ready. Green: version 2, tested first. Users → Router. Router → Blue (before). Router → Green (after)"><defs><marker id="arrow-blue-green-the-router-moves-from-the-old-version-to-the-new-one" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 103H276" data-d="edge" marker-end="url(#arrow-blue-green-the-router-moves-from-the-old-version-to-the-new-one)"/><path d="M436 51.5H528" data-d="edge" stroke-dasharray="5 5" marker-end="url(#arrow-blue-green-the-router-moves-from-the-old-version-to-the-new-one)"/><path d="M436 154.5H528" data-d="edge" marker-end="url(#arrow-blue-green-the-router-moves-from-the-old-version-to-the-new-one)"/><rect x="24" y="24" width="160" height="158" rx="12" data-d="box" data-tone="plain"/><text x="104" y="107" data-d="title">Users</text><rect x="276" y="24" width="160" height="158" rx="12" data-d="box" data-tone="brand"/><text x="356" y="92" data-d="title">Router</text><text x="356" y="108" data-d="detail">load balancer, alias or</text><text x="356" y="123" data-d="detail">DNS</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="48" data-d="title">Blue</text><text x="608" y="64" data-d="detail">version 1, kept ready</text><rect x="528" y="127" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="608" y="151" data-d="title">Green</text><text x="608" y="167" data-d="detail">version 2, tested first</text><text x="482" y="44.5" data-d="label">before</text><text x="482" y="147.5" data-d="label">after</text></svg></div><figcaption>Blue/green: the router moves from the old version to the new one</figcaption></figure>
<p>If you switch with DNS (Route 53 weights), some users keep the old address until the record&#39;s TTL ends. A load balancer switches at once.</p>
<h2 id="lambda-versions-and-aliases">Lambda: Versions and Aliases</h2>
<ul>
<li><code>$LATEST</code> is the version you edit.</li>
<li><strong>Publishing</strong> makes a numbered version, <code>1</code>, <code>2</code>, <code>3</code>, that never changes, neither its code nor its settings.</li>
<li>An <strong>alias</strong>, like <code>live</code>, is a name that points to a version. Clients call the alias, so you change the version without telling them.</li>
</ul>
<p>An alias can also share the traffic between <strong>two</strong> versions:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 275" width="712" style="min-width:513px" role="img" aria-label="An alias sends 10% of the calls to the new version. API Gateway: calls the alias. Version 8: alarms watch it. API Gateway → Alias live. Alias live → Version 7 (90%). Alias live → Version 8 (10%)"><defs><marker id="arrow-an-alias-sends-10-of-the-calls-to-the-new-version" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 137.5H276" data-d="edge" marker-end="url(#arrow-an-alias-sends-10-of-the-calls-to-the-new-version)"/><path d="M436 65H528" data-d="edge" marker-end="url(#arrow-an-alias-sends-10-of-the-calls-to-the-new-version)"/><path d="M436 202.5H528" data-d="edge" marker-end="url(#arrow-an-alias-sends-10-of-the-calls-to-the-new-version)"/><rect x="24" y="24" width="160" height="227" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="87" y="100" width="34" height="34" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64"><path fill="#8c4fff" d="M0 0h64v64H0z"/><path fill="#fff" fill-rule="evenodd" d="M28 44h3v-2h-3zm5 0h3v-2h-3zm-5-22h3v-2h-3zm5 0h3v-2h-3zm-11-9.26-10 5.834v27.808l10 5zM24 20h2v2h-2v20h2v2h-2v9a1 1 0 0 1-1.447.895l-12-6A1 1 0 0 1 10 47V18a1 1 0 0 1 .496-.864l12-7A1.002 1.002 0 0 1 24 11zm28-1.426L42 12.74v38.641l10-5zM54 18v29c0 .379-.214.725-.553.895l-12 6a1 1 0 0 1-.972-.044A1 1 0 0 1 40 53v-9h-2v-2h2V22h-2v-2h2v-9a.998.998 0 0 1 1.504-.864l12 7A1 1 0 0 1 54 18m-19.061 9.342-1.878-.684-4 11 1.878.684zm4.768 5.365a1 1 0 0 0 0-1.414l-3-3-1.414 1.414L37.586 32l-2.293 2.293 1.414 1.414zm-12.414 3-3-3a1 1 0 0 1 0-1.414l3-3 1.414 1.414L26.414 32l2.293 2.293z" clip-rule="evenodd"/></svg><text x="104" y="155" data-d="title">API Gateway</text><text x="104" y="171" data-d="detail">calls the alias</text><rect x="276" y="24" width="160" height="227" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="339" y="107.5" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="356" y="162.5" data-d="title">Alias live</text><rect x="528" y="24" width="160" height="82" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="591" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="608" y="90" data-d="title">Version 7</text><rect x="528" y="154" width="160" height="97" rx="12" data-d="box" data-tone="teal"/><svg data-d="icon" x="591" y="165" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="608" y="220" data-d="title">Version 8</text><text x="608" y="236" data-d="detail">alarms watch it</text><text x="482" y="58" data-d="label">90%</text><text x="482" y="195.5" data-d="label">10%</text></svg></div><figcaption>An alias sends 10% of the calls to the new version</figcaption></figure>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">aws</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> lambda</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> publish-version</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --function-name</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> orders</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">aws</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> lambda</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> update-alias</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --function-name</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> orders</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --name</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> live</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  --function-version</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 7</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  --routing-config</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> '{"AdditionalVersionWeights": {"8": 0.1}}'</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>By hand, you&#39;d have to watch and finish the job. <strong>CodeDeploy</strong> does it for you, and SAM sets it up in a few lines:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">Resources</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  Orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">AWS::Serverless::Function</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      Handler</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">app.handler</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      Runtime</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">python3.13</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      CodeUri</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">src/</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      AutoPublishAlias</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">live</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      DeploymentPreference</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        Type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">Canary10Percent5Minutes</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        Alarms</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">          - </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!Ref</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> OrdersErrorsAlarm</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        Hooks</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          PreTraffic</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!Ref</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> CheckOrders</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Read the name of the setting and you know what it does:</p>
<ul>
<li><code>Canary10Percent5Minutes</code>: 10% for five minutes, then 100%.</li>
<li><code>Linear10PercentEvery1Minute</code>: 10% more each minute.</li>
<li><code>AllAtOnce</code>: everything now.</li>
</ul>
<p>If the alarm rings during the change, CodeDeploy sends all the traffic back to the old version.</p>
<h2 id="ecs">ECS</h2>
<ul>
<li><strong>Rolling update</strong> (the default): new tasks replace old ones. The <strong>circuit breaker</strong> goes back when the new tasks don&#39;t become healthy.</li>
<li><strong>Blue/green</strong>: a second group of tasks behind another target group. You test it on a separate listener port, then move the traffic, at once or little by little.</li>
</ul>
<h2 id="api-gateway">API Gateway</h2>
<p>A <strong>canary release</strong> on a stage sends a share of the requests to the new deployment. Look at its logs and metrics, then <strong>promote</strong> it, or remove it.</p>
<h2 id="elastic-beanstalk">Elastic Beanstalk</h2>
<p>Beanstalk runs a web app on servers it creates for you, and has its own list:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Policy</th>
<th>Capacity during the change</th>
<th>Remember</th>
</tr>
</thead>
<tbody><tr>
<td>All at once</td>
<td>Zero for a moment</td>
<td>The fastest; fine for dev</td>
</tr>
<tr>
<td>Rolling</td>
<td>Reduced</td>
<td>No extra cost</td>
</tr>
<tr>
<td>Rolling with additional batch</td>
<td><strong>Full</strong></td>
<td>A few extra servers during the change</td>
</tr>
<tr>
<td>Immutable</td>
<td>Full</td>
<td>New servers; the safest way to go back</td>
</tr>
<tr>
<td>Traffic splitting</td>
<td>Full</td>
<td>A canary</td>
</tr>
</tbody></table>
</div>
<p>For blue/green with Beanstalk, clone the environment, deploy to the clone, then <strong>swap the URLs</strong>.</p>
<h2 id="don-t-forget-the-data">Don&#39;t Forget the Data</h2>
<p>With every strategy but the first, <strong>two versions run together</strong>. If version 2 renames a column, version 1 breaks. Change the database in several steps:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 121" width="964" style="min-width:694px" role="img" aria-label="Changing a column without breaking the old version. 1. Add: new column, optional. 2. Write both: copy old data. 3. Read the new one: all versions updated. 4. Remove: the old column. 1. Add → 2. Write both. 2. Write both → 3. Read the new one. 3. Read the new one → 4. Remove"><defs><marker id="arrow-changing-a-column-without-breaking-the-old-version" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 60.5H276" data-d="edge" marker-end="url(#arrow-changing-a-column-without-breaking-the-old-version)"/><path d="M436 60.5H528" data-d="edge" marker-end="url(#arrow-changing-a-column-without-breaking-the-old-version)"/><path d="M688 60.5H780" data-d="edge" marker-end="url(#arrow-changing-a-column-without-breaking-the-old-version)"/><rect x="24" y="24" width="160" height="73" rx="12" data-d="box" data-tone="plain"/><text x="104" y="57" data-d="title">1. Add</text><text x="104" y="73" data-d="detail">new column, optional</text><rect x="276" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="356" y="57" data-d="title">2. Write both</text><text x="356" y="73" data-d="detail">copy old data</text><rect x="528" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="608" y="48" data-d="title">3. Read the new</text><text x="608" y="66" data-d="title">one</text><text x="608" y="82" data-d="detail">all versions updated</text><rect x="780" y="24" width="160" height="73" rx="12" data-d="box" data-tone="teal"/><text x="860" y="57" data-d="title">4. Remove</text><text x="860" y="73" data-d="detail">the old column</text></svg></div><figcaption>Changing a column without breaking the old version</figcaption></figure>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>&quot;Test with a small share of users&quot; → canary.</li>
<li>&quot;Go back immediately&quot; → blue/green, or a weighted alias.</li>
<li>&quot;Equal steps at equal times&quot; → linear.</li>
<li>&quot;Keep full capacity at the lowest extra cost&quot; on Beanstalk → rolling with additional batch.</li>
<li>&quot;Roll back automatically when errors rise&quot; → CodeDeploy with a CloudWatch alarm.</li>
<li>An alias can&#39;t share traffic with <code>$LATEST</code>: publish a version first.</li>
</ul>
`,headings:[{id:`the-strategies`,text:`The Strategies`},{id:`lambda-versions-and-aliases`,text:`Lambda: Versions and Aliases`},{id:`ecs`,text:`ECS`},{id:`api-gateway`,text:`API Gateway`},{id:`elastic-beanstalk`,text:`Elastic Beanstalk`},{id:`don-t-forget-the-data`,text:`Don't Forget the Data`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`,description:`How KMS and envelope encryption work, the S3 encryption options, certificates with ACM and AWS Private CA, Secrets Manager compared with Parameter Store, and how to find and mask personal data.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-encryption-and-secrets/`},{title:`Kinesis Data Streams and Firehose: Streaming Data on AWS`,description:`Handle streaming data on AWS: shards and partition keys, several consumers and replay with Kinesis Data Streams, delivery to S3 with Amazon Data Firehose, and how streams differ from SQS.`,date:`2026-12-25`,urlPath:`/blog/aws/kinesis-data-streams-and-firehose/`},{title:`Lambda Invocations: Synchronous, Asynchronous and Event Source Mappings`,description:`Who calls your Lambda function, who retries when it fails, and where failed events go: synchronous and asynchronous calls, SQS and stream event source mappings, destinations, dead-letter queues and partial batches.`,date:`2026-12-25`,urlPath:`/blog/aws/lambda-invocations-explained/`},{title:`RDS, ElastiCache, DAX and CloudFront: Data and Caching on AWS`,description:`Choose an AWS data store from the access pattern, use RDS replicas and RDS Proxy, add ElastiCache or DAX with the right caching strategy, and cache at the edge with CloudFront.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-caching-and-relational-databases/`}],relatedPages:[{title:`AWS CI/CD and Deployment Quiz (DVA-C03)`,description:`Exam-style questions on CodePipeline, CodeBuild and CodeDeploy, Lambda aliases, blue/green and canary releases, rollbacks and AI-assisted development.`,urlPath:`/quiz/aws-cicd/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`Deploy on Friday`,description:`Play Deploy on Friday online, free: a push-your-luck game where every deploy earns more points and makes an outage more likely. Know when to go home, Monday to Friday.`,urlPath:`/games/deploy-on-friday/`}]},learningPaths:[{slug:`machine-learning`,name:`Machine Learning`,href:`/blog/aws/aws-deployment-strategies/`,stepNumber:22,stepCount:26,stageNumber:6,stageTitle:`Put a Model Online`,previous:{href:`/learning-paths/machine-learning/docker-playground/`,title:`Docker Playground`},next:{href:`/learning-paths/machine-learning/monitor-a-model-in-production-drift-alerts-and-retraining/`,title:`Monitor a Model in Production: Drift, Alerts and Retraining`}},{slug:`devops`,name:`DevOps`,href:`/blog/aws/aws-deployment-strategies/`,stepNumber:27,stepCount:44,stageNumber:5,stageTitle:`CI/CD Pipelines`,previous:{href:`/learning-paths/devops/aws-cicd-codepipeline-codebuild-codedeploy/`,title:`CI/CD on AWS: CodePipeline, CodeBuild and CodeDeploy`},next:{href:`/learning-paths/devops/aws-compute-and-storage-for-developers/`,title:`EC2, Elastic Beanstalk, Amplify, EBS and EFS: Compute and Storage for Developers`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-deployment-strategies/`,stepNumber:53,stepCount:69,stageNumber:9,stageTitle:`CI/CD and Safe Releases`,previous:{href:`/learning-paths/aws-developer-associate/aws-cicd-codepipeline-codebuild-codedeploy/`,title:`CI/CD on AWS: CodePipeline, CodeBuild and CodeDeploy`},next:{href:`/learning-paths/aws-developer-associate/aws-cicd-cheat-sheet/`,title:`AWS CI/CD and Deployments Cheat Sheet (DVA-C03)`}}]})})}));