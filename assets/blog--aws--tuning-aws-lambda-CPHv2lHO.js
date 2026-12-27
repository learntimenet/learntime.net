import{A as e,t}from"./LoaderHider-C0H9JPCF.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-Cw5Mp46Z.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Tuning AWS Lambda: Memory, Concurrency and Cold Starts`,description:`Make AWS Lambda functions faster and cheaper: choose the memory from measurements, calculate concurrency, use reserved and provisioned concurrency, cut cold starts with SnapStart, and reuse connections.`,date:`2026-12-25`,urlPath:`/blog/aws/tuning-aws-lambda/`,html:`<p>&quot;Give it less memory, it&#39;ll be cheaper.&quot; With Lambda, that&#39;s often wrong: less memory also means less CPU, so the function runs longer, and you pay for time. Tuning Lambda starts with measuring.</p>
<h2 id="memory-is-also-cpu">Memory Is Also CPU</h2>
<p>You choose the memory, from 128 MB to 10,240 MB, and the CPU follows: one full vCPU at <strong>1,769 MB</strong>, six at the top. The price is memory × duration.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Memory</th>
<th>Duration</th>
<th>GB-seconds per call</th>
</tr>
</thead>
<tbody><tr>
<td>128 MB</td>
<td>8.0 s</td>
<td>1.00</td>
</tr>
<tr>
<td>512 MB</td>
<td>1.9 s</td>
<td>0.95</td>
</tr>
<tr>
<td>1,024 MB</td>
<td>0.9 s</td>
<td>0.90</td>
</tr>
<tr>
<td>2,048 MB</td>
<td>0.8 s</td>
<td>1.60</td>
</tr>
</tbody></table>
</div>
<p>In this example, 1,024 MB is nine times faster than 128 MB, <strong>and</strong> cheaper. After that, the function can&#39;t use more CPU, and you pay for nothing.</p>
<ul>
<li>Work that <strong>computes</strong> (images, JSON, encryption) gains from more memory.</li>
<li>Work that <strong>waits</strong> (a call to an API) doesn&#39;t.</li>
</ul>
<p>The open source tool <strong>AWS Lambda Power Tuning</strong> runs your function with several sizes and draws the curve. <strong>AWS Compute Optimizer</strong> suggests sizes from past use. In the logs, compare <code>Max Memory Used</code> with <code>Memory Size</code>.</p>
<p>Arm processors (<strong>Graviton</strong>, <code>arm64</code>) cost less per millisecond, and fit most code without a change.</p>
<h2 id="concurrency">Concurrency</h2>
<p>Concurrency is how many copies run at the same time:</p>
<blockquote>
<p>concurrency = requests per second × average duration in seconds</p>
</blockquote>
<p>100 requests per second that last 0.5 second need <strong>50</strong> environments. If the duration goes up to 2 seconds, they need 200.</p>
<p>An account has <strong>1,000</strong> per region by default, shared by all its functions. Past the limit, calls are <strong>throttled</strong>: synchronous callers get a <code>429</code>, and asynchronous events are retried for up to six hours.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 206" width="712" style="min-width:513px" role="img" aria-label="The account's concurrency, shared between functions. 1,000 per region: the account's limit. Reserved: 200: for payments only. Unreserved: 800: all the other functions. payments: never more than 200. 1,000 per region → Reserved: 200. 1,000 per region → Unreserved: 800. Reserved: 200 → payments. Unreserved: 800 → reports, emails…"><defs><marker id="arrow-the-account-s-concurrency-shared-between-functions" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-the-account-s-concurrency-shared-between-functions)"/><path d="M184 154.5H276" data-d="edge" marker-end="url(#arrow-the-account-s-concurrency-shared-between-functions)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-the-account-s-concurrency-shared-between-functions)"/><path d="M436 154.5H528" data-d="edge" marker-end="url(#arrow-the-account-s-concurrency-shared-between-functions)"/><rect x="24" y="24" width="160" height="158" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="87" y="65.5" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="104" y="120.5" data-d="title">1,000 per region</text><text x="104" y="136.5" data-d="detail">the account's limit</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Reserved: 200</text><text x="356" y="64" data-d="detail">for payments only</text><rect x="276" y="127" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="356" y="151" data-d="title">Unreserved: 800</text><text x="356" y="167" data-d="detail">all the other functions</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="608" y="48" data-d="title">payments</text><text x="608" y="64" data-d="detail">never more than 200</text><rect x="528" y="127" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="158.5" data-d="title">reports, emails…</text></svg></div><figcaption>The account's concurrency, shared between functions</figcaption></figure>
<p>Two settings with similar names, and very different jobs:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Reserved</th>
<th>Provisioned</th>
</tr>
</thead>
<tbody><tr>
<td>What it does</td>
<td>Guarantees <strong>and limits</strong> a function&#39;s share</td>
<td>Keeps environments <strong>ready</strong>, already started</td>
</tr>
<tr>
<td>Cold starts</td>
<td>No effect</td>
<td>Removes them, up to the number you set</td>
</tr>
<tr>
<td>Price</td>
<td>Free</td>
<td>You pay while it&#39;s on</td>
</tr>
<tr>
<td>Use it to</td>
<td>Protect a small database, or an important function</td>
<td>Answer fast, always</td>
</tr>
<tr>
<td>Set on</td>
<td>The function</td>
<td>A version or an alias, never <code>$LATEST</code></td>
</tr>
</tbody></table>
</div>
<p>Reserved at <code>0</code> stops a function at once: useful in an emergency. Provisioned concurrency can follow the clock or the load with <strong>Application Auto Scaling</strong>.</p>
<h2 id="cold-starts">Cold Starts</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 118" width="964" style="min-width:694px" role="img" aria-label="What makes a cold start long, and what to do. Get the code: smaller package. Start the runtime: SnapStart, lighter language. Init code: fewer libraries, lazy loading. Get the code → Start the runtime. Start the runtime → Init code. Init code → Handler"><defs><marker id="arrow-what-makes-a-cold-start-long-and-what-to-do" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 59H276" data-d="edge" marker-end="url(#arrow-what-makes-a-cold-start-long-and-what-to-do)"/><path d="M436 59H528" data-d="edge" marker-end="url(#arrow-what-makes-a-cold-start-long-and-what-to-do)"/><path d="M688 59H780" data-d="edge" marker-end="url(#arrow-what-makes-a-cold-start-long-and-what-to-do)"/><rect x="24" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="104" y="55.5" data-d="title">Get the code</text><text x="104" y="71.5" data-d="detail">smaller package</text><rect x="276" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="356" y="48" data-d="title">Start the runtime</text><text x="356" y="64" data-d="detail">SnapStart, lighter</text><text x="356" y="79" data-d="detail">language</text><rect x="528" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="608" y="48" data-d="title">Init code</text><text x="608" y="64" data-d="detail">fewer libraries, lazy</text><text x="608" y="79" data-d="detail">loading</text><rect x="780" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="860" y="63" data-d="title">Handler</text></svg></div><figcaption>What makes a cold start long, and what to do</figcaption></figure>
<p>From the cheapest cure to the most expensive:</p>
<ol>
<li><strong>Load less.</strong> Import only the parts you need, and bundle JavaScript.</li>
<li><strong>More memory</strong> makes the init of your code faster too.</li>
<li><strong>SnapStart</strong> takes a picture of the started function and restores it. It exists for Java, and for recent Python and .NET versions. Anything unique, such as a random seed or a connection, must be made again after the restore.</li>
<li><strong>Provisioned concurrency</strong> when every request must be fast.</li>
</ol>
<p>Being in a VPC no longer adds seconds to a cold start, as it did years ago. And calling a function every five minutes to keep it warm only keeps <strong>one</strong> environment warm.</p>
<h2 id="do-less-work-per-call">Do Less Work per Call</h2>
<ul>
<li><strong>Reuse</strong> clients and connections: create them outside the handler.</li>
<li><strong>Cache</strong> configuration and secrets for a few minutes.</li>
<li><strong>Work in parallel</strong>: three independent calls of 200 ms should take 200 ms, not 600.</li>
<li><strong>Use batches</strong>: a larger SQS batch with a <strong>batching window</strong> means fewer invocations.</li>
<li><strong>Filter early</strong>: event filtering, or an SNS filter policy, so the function isn&#39;t called for nothing.</li>
<li><strong>Don&#39;t wait inside a function</strong>: let Step Functions wait.</li>
</ul>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> concurrent.futures </span><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ThreadPoolExecutor</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> boto3</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">s3 </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> boto3.client(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"s3"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># reused by warm calls</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> read</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> s3.get_object(</span><span style="color:#953800;--shiki-dark:#FFA657">Bucket</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"my-reports"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">Key</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">key)[</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Body"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">].read()</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> handler</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(event, context):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    with</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ThreadPoolExecutor(</span><span style="color:#953800;--shiki-dark:#FFA657">max_workers</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF">8</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">as</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> pool:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        files </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> list</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(pool.map(read, event[</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"keys"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]))</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"files"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(files)}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="don-t-break-what-comes-after">Don&#39;t Break What Comes After</h2>
<p>Lambda grows quickly; your database doesn&#39;t. To protect it, use:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 148" width="964" style="min-width:694px" role="img" aria-label="A queue and a limit protect a small database. Burst: 5,000 orders. SQS: keeps them safe. Lambda: maximum concurrency 20. Burst → SQS. SQS → Lambda. Lambda → RDS Proxy + database"><defs><marker id="arrow-a-queue-and-a-limit-protect-a-small-database" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 74H276" data-d="edge" marker-end="url(#arrow-a-queue-and-a-limit-protect-a-small-database)"/><path d="M436 74H528" data-d="edge" marker-end="url(#arrow-a-queue-and-a-limit-protect-a-small-database)"/><path d="M688 74H780" data-d="edge" marker-end="url(#arrow-a-queue-and-a-limit-protect-a-small-database)"/><rect x="24" y="24" width="160" height="100" rx="12" data-d="box" data-tone="plain"/><text x="104" y="70.5" data-d="title">Burst</text><text x="104" y="86.5" data-d="detail">5,000 orders</text><rect x="276" y="24" width="160" height="100" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="339" y="36.5" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#e7157b" d="M0 0h64v64H0z"/><path fill="#fff" d="m23.847 35.514 1.999-2.95a.98.98 0 0 0 .002-1.096l-2-2.976-1.665 1.092.96 1.429h-3.127v1.975h3.136l-.967 1.427zm17.996-.002 2-2.964a.98.98 0 0 0 0-1.096l-2-2.962-1.664 1.095.964 1.429h-3.131v1.975h3.13l-.963 1.427zM28.494 32c0 1.485-.232 2.896-.667 4.154a13.4 13.4 0 0 1 4.188-.654c1.44 0 2.879.218 4.188.654-.434-1.258-.667-2.669-.667-4.154 0-1.483.233-2.894.667-4.152-2.62.872-5.755.872-8.376 0 .435 1.258.667 2.669.667 4.152m-4.19 7.62a.98.98 0 0 1 0-1.397c1.372-1.356 2.19-3.682 2.19-6.223 0-2.539-.818-4.865-2.19-6.221a.98.98 0 0 1 0-1.397 1.007 1.007 0 0 1 1.413 0c2.942 2.907 9.654 2.907 12.597 0a1.007 1.007 0 0 1 1.414 0 .98.98 0 0 1 0 1.397c-1.373 1.356-2.193 3.682-2.193 6.221s.82 4.867 2.193 6.223a.98.98 0 0 1 0 1.397 1 1 0 0 1-.707.29 1 1 0 0 1-.707-.29c-2.943-2.907-9.655-2.907-12.597 0a1.007 1.007 0 0 1-1.414 0m26.969-9.357a2.5 2.5 0 0 0-1.764-.722 2.5 2.5 0 0 0-1.763.722 2.43 2.43 0 0 0-.731 1.741c0 .66.26 1.278.73 1.743a2.52 2.52 0 0 0 3.528 0 2.446 2.446 0 0 0 0-3.484m1.413 4.88a4.5 4.5 0 0 1-3.177 1.3 4.5 4.5 0 0 1-3.177-1.3 4.38 4.38 0 0 1-1.317-3.139c0-1.185.468-2.3 1.317-3.139a4.5 4.5 0 0 1 3.177-1.3c1.2 0 2.329.462 3.177 1.301a4.406 4.406 0 0 1 0 6.277M16.254 30.28a2.5 2.5 0 0 0-1.762-.721c-.667 0-1.293.256-1.765.72a2.447 2.447 0 0 0 0 3.486c.942.929 2.586.93 3.527 0a2.447 2.447 0 0 0 0-3.485m1.414 4.881a4.5 4.5 0 0 1-3.176 1.3 4.5 4.5 0 0 1-3.178-1.3 4.407 4.407 0 0 1 0-6.278 4.5 4.5 0 0 1 3.178-1.3c1.2 0 2.328.462 3.176 1.3a4.407 4.407 0 0 1 0 6.278m25.763 8.175c-6.329 6.253-16.627 6.253-22.956 0-1.634-1.614-2.651-3.275-3.513-5.732l-1.89.647c.968 2.762 2.125 4.64 3.99 6.481C22.616 48.245 27.284 50 31.952 50c4.67 0 9.338-1.755 12.892-5.268 1.989-1.964 3.22-3.904 4.111-6.485l-1.891-.64c-.788 2.279-1.874 3.991-3.633 5.729M16.96 26.399l-1.887-.649c.96-2.728 2.153-4.667 3.993-6.484 7.105-7.021 18.667-7.021 25.772 0 1.943 1.919 3.211 3.919 4.114 6.484l-1.887.649c-.81-2.3-1.899-4.016-3.64-5.737-6.327-6.25-16.62-6.25-22.946 0-1.633 1.614-2.653 3.277-3.519 5.737"/></g></svg><text x="356" y="91.5" data-d="title">SQS</text><text x="356" y="107.5" data-d="detail">keeps them safe</text><rect x="528" y="24" width="160" height="100" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="591" y="36.5" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="608" y="91.5" data-d="title">Lambda</text><text x="608" y="107.5" data-d="detail">maximum concurrency 20</text><rect x="780" y="24" width="160" height="100" rx="12" data-d="box" data-tone="teal"/><svg data-d="icon" x="843" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#c925d1" d="M0 0h64v64H0z"/><path fill="#fff" d="M54 11v8h-2v-5.586l-6.293 6.293-1.414-1.414L50.586 12h-5.461v-2H53a1 1 0 0 1 1 1m-42 7.875h-2V11a1 1 0 0 1 1-1h8v2h-5.586l6.293 6.293-1.414 1.414L12 13.414zm7.707 26.832L13.414 52h5.461v2H11a1 1 0 0 1-1-1v-8h2v5.586l6.293-6.293zM51.5 31.781c0-2.429-2.866-4.849-7.667-6.474l.641-1.894c5.736 1.941 9.026 4.991 9.026 8.368s-3.29 6.427-9.026 8.369l-.641-1.895c4.801-1.624 7.667-4.045 7.667-6.474m-38.957 0c0 2.324 2.681 4.679 7.172 6.3l-.68 1.88c-5.396-1.947-8.492-4.928-8.492-8.18s3.096-6.233 8.492-8.18l.68 1.881c-4.491 1.621-7.172 3.976-7.172 6.299M52 45.125h2V53a1 1 0 0 1-1 1h-8v-2h5.586l-6.293-6.293 1.414-1.414L52 50.586zM32.022 31.402c-5.023 0-7.896-1.343-8.022-1.919v-3.226c2.159 1.009 5.609 1.336 8 1.336s5.841-.327 8-1.336v3.226c-.106.574-2.949 1.919-7.978 1.919m0 5.728c-5.023 0-7.896-1.344-8.022-1.92v-3.254c1.953.981 5.055 1.446 8.022 1.446 2.951 0 6.033-.464 7.978-1.442v3.25c-.106.575-2.948 1.92-7.978 1.92M32 42.268c-5.05 0-7.896-1.351-8-1.922v-2.663c1.953.982 5.055 1.447 8.022 1.447 2.951 0 6.033-.464 7.978-1.443v2.655c-.104.575-2.95 1.926-8 1.926m0-20.075c4.971 0 7.642 1.177 7.982 1.701-.34.523-3.011 1.699-7.982 1.699-5.091 0-7.767-1.232-8-1.644v-.019c.233-.504 2.909-1.737 8-1.737m0-2c-3.714 0-10 .78-10 3.701v16.452c0 2.695 5.184 3.922 10 3.922s10-1.227 10-3.922V23.894c0-2.921-6.286-3.701-10-3.701"/></g></svg><text x="860" y="90" data-d="title">RDS Proxy +</text><text x="860" y="108" data-d="title">database</text></svg></div><figcaption>A queue and a limit protect a small database</figcaption></figure>
<ul>
<li>a <strong>queue</strong> in front, to flatten the bursts;</li>
<li>a <strong>maximum concurrency</strong> on the SQS mapping. It&#39;s better than reserved concurrency here: messages wait in the queue instead of being throttled and counted as failed tries;</li>
<li><strong>RDS Proxy</strong>, to share the connections.</li>
</ul>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>&quot;Heavy computing, slow function&quot; → more memory.</li>
<li>&quot;No cold starts for a known peak at 9 am&quot; → scheduled provisioned concurrency.</li>
<li>&quot;One function takes all the concurrency&quot; → reserved concurrency.</li>
<li>&quot;Java function, slow start, lowest cost&quot; → SnapStart.</li>
<li>&quot;200 requests per second × 3 seconds&quot; → 600 concurrent executions.</li>
<li>&quot;Too many database connections&quot; → RDS Proxy.</li>
</ul>
`,headings:[{id:`memory-is-also-cpu`,text:`Memory Is Also CPU`},{id:`concurrency`,text:`Concurrency`},{id:`cold-starts`,text:`Cold Starts`},{id:`do-less-work-per-call`,text:`Do Less Work per Call`},{id:`don-t-break-what-comes-after`,text:`Don't Break What Comes After`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Amazon Bedrock AgentCore Explained: Running AI Agents in Production`,description:`What Amazon Bedrock AgentCore does for a developer: Runtime, Memory, Gateway, Identity, Policy and Observability, how to deploy an agent, and when a simple Bedrock call or Step Functions is enough.`,date:`2026-12-27`,urlPath:`/blog/aws/amazon-bedrock-agentcore-explained/`},{title:`Amazon Bedrock for Developers: Converse, Streaming, Tools and Knowledge Bases`,description:`Call AI models from your code with Amazon Bedrock: the Converse API, streaming, tool use, knowledge bases, throttling errors, inference profiles, caching and cost, with diagrams and exam tips.`,date:`2026-12-27`,urlPath:`/blog/aws/amazon-bedrock-for-developers/`},{title:`Athena, OpenSearch, Aurora and Amazon Quick: Search and Analytics for Developers`,description:`Pick the right AWS service to search, query and show your data: Athena for SQL on S3, OpenSearch for full-text search, Aurora for relational data, and Amazon Quick for dashboards, with diagrams.`,date:`2026-12-27`,urlPath:`/blog/aws/aws-search-and-analytics-for-developers/`},{title:`AWS Networking for Developers: VPC, Load Balancers, Route 53, PrivateLink and WAF`,description:`The AWS networking a developer needs: public and private subnets, security groups, NAT and VPC endpoints, load balancers and their errors, Route 53 records, CloudFront and WAF, with diagrams.`,date:`2026-12-27`,urlPath:`/blog/aws/aws-networking-for-developers/`}],relatedPages:[{title:`AWS Troubleshooting and Optimization Quiz (DVA-C03)`,description:`Exam-style questions on CloudWatch logs, metrics and alarms, X-Ray traces, error codes, health checks, and Lambda memory, concurrency and cold starts.`,urlPath:`/quiz/aws-troubleshooting-and-optimization/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS interview questions`,description:`Practice AWS interview questions on EC2, Lambda, S3, IAM, VPC networking, RDS, DynamoDB, SQS and high-availability design, with clear answers.`,urlPath:`/interview/aws/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/tuning-aws-lambda/`,stepNumber:50,stepCount:56,stageNumber:10,stageTitle:`Troubleshooting and Optimization`,previous:{href:`/learning-paths/aws-developer-associate/troubleshooting-aws-applications/`,title:`Troubleshooting AWS Applications: Error Codes, Failed Deployments and Health Checks`},next:{href:`/learning-paths/aws-developer-associate/http-caching-explained/`,title:`HTTP Caching Explained: Cache-Control, ETag and Friends`}}]})})}));