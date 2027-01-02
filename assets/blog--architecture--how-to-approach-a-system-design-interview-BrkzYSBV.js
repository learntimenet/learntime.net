import{j as e,t}from"./LoaderHider-CAFZ8yDv.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-DQFRGD5y.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`How to Approach a System Design Interview`,description:`A repeatable plan for a 45-minute system design interview, from requirements and estimates to the high-level design, deep dives and trade-offs, with the mistakes that cost candidates the most.`,date:`2026-11-24`,urlPath:`/blog/architecture/how-to-approach-a-system-design-interview/`,html:`<p>&quot;Design a URL shortener.&quot; You have 45 minutes and an empty whiteboard. The interviewer isn&#39;t looking for one right answer: they want to see how you think, choose and explain. A simple, repeatable plan keeps you calm and makes sure you show all of it.</p>
<h2 id="the-plan-at-a-glance">The Plan at a Glance</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Step</th>
<th>Time</th>
</tr>
</thead>
<tbody><tr>
<td>1. Clarify the requirements</td>
<td>5 min</td>
</tr>
<tr>
<td>2. Estimate the scale</td>
<td>3–5 min</td>
</tr>
<tr>
<td>3. Define the API and data</td>
<td>5 min</td>
</tr>
<tr>
<td>4. Draw the high-level design</td>
<td>10 min</td>
</tr>
<tr>
<td>5. Deep dive into the hard parts</td>
<td>15 min</td>
</tr>
<tr>
<td>6. Wrap up: trade-offs, failures</td>
<td>5 min</td>
</tr>
</tbody></table>
</div>
<h2 id="1-clarify-the-requirements">1. Clarify the Requirements</h2>
<p>Never start drawing straight away. Ask questions, and write the answers down.</p>
<p><strong>Functional requirements:</strong> what the system does.</p>
<blockquote>
<p>&quot;Users create a short link from a long URL, and visiting the short link redirects. Do links expire? Can users choose a custom alias? Do we need click statistics?&quot;</p>
</blockquote>
<p><strong>Non-functional requirements:</strong> how well it must do it.</p>
<blockquote>
<p>&quot;How many users? Is it read-heavy? How fast must a redirect be? Can a link ever be lost?&quot;</p>
</blockquote>
<p>Then agree on the scope: &quot;I&#39;ll focus on creating and redirecting, and leave statistics for the end if we have time.&quot;</p>
<h2 id="2-estimate-the-scale">2. Estimate the Scale</h2>
<p>Quick, round numbers tell you what the design must handle:</p>
<blockquote>
<p>&quot;100 million new links a month is about 40 per second. Reads are 100 times more: 4,000 per second, maybe 10,000 at peak. Each link is about 500 bytes, so 50 GB a month, 3 TB over 5 years.&quot;</p>
</blockquote>
<p>Then say what it means: &quot;Reads dominate, so caching is key. The data fits in one database for years.&quot;</p>
<h2 id="3-define-the-api-and-the-data">3. Define the API and the Data</h2>
<p>A few lines make everything after them concrete:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /links        { url, alias? }  → { code }</span></span>
<span class="line"><span>GET  /{code}       → 302 redirect to the long URL</span></span>
<span class="line"><span></span></span>
<span class="line"><span>links(code PK, long_url, created_at, expires_at)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="4-draw-the-high-level-design">4. Draw the High-Level Design</h2>
<p>Draw the main path end to end, with simple boxes: clients, load balancer, app servers, cache, database. Walk through one request out loud:</p>
<blockquote>
<p>&quot;A redirect hits the load balancer, then a stateless app server. It checks Redis for the code; on a miss it reads the database and fills the cache. Then it returns a 302.&quot;</p>
</blockquote>
<p>Keep it simple and working first. The interviewer will push you toward the interesting parts.</p>
<h2 id="5-deep-dive-into-the-hard-parts">5. Deep Dive Into the Hard Parts</h2>
<p>Pick, or let the interviewer pick, the two or three parts that make this problem hard. For a URL shortener: generating unique codes, caching hot links, and handling traffic spikes.</p>
<p>For each one:</p>
<ol>
<li><strong>State the problem:</strong> &quot;Two servers could generate the same random code.&quot;</li>
<li><strong>Give options:</strong> &quot;Check and retry, a counter encoded in base 62, or pre-generated ranges per server.&quot;</li>
<li><strong>Choose, and say why:</strong> &quot;Ranges per server: no collisions and no central call per link. The cost is unused codes when a server restarts, which is fine.&quot;</li>
</ol>
<p>That three-part shape, problem, options, choice with a reason, is what interviewers listen for.</p>
<h2 id="6-wrap-up">6. Wrap Up</h2>
<p>Finish with what could go wrong and how the design copes:</p>
<ul>
<li>What if the cache or the database fails?</li>
<li>Where is the bottleneck at 10 times the traffic?</li>
<li>What would you monitor? What would you build next?</li>
</ul>
<h2 id="mistakes-that-cost-the-most">Mistakes That Cost the Most</h2>
<ul>
<li><strong>Designing before asking.</strong> You may solve the wrong problem.</li>
<li><strong>Going silent.</strong> Think out loud; the reasoning is what&#39;s being graded.</li>
<li><strong>Buzzword boxes.</strong> Don&#39;t add Kafka, microservices and sharding unless the numbers call for them. Say <em>why</em> each box exists.</li>
<li><strong>One perfect answer.</strong> Every choice has a cost. Name it before the interviewer does.</li>
<li><strong>Ignoring hints.</strong> When the interviewer asks &quot;what about…?&quot;, that&#39;s where they want you to go.</li>
</ul>
<h2 id="how-to-practice">How to Practice</h2>
<ol>
<li>Learn the building blocks: load balancers, caches, databases, replication, sharding, queues.</li>
<li>Do classic problems on paper, out loud, with a 45-minute timer, before reading a solution.</li>
<li>Read designs, then redo them a week later without looking.</li>
</ol>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Clarify functional and non-functional requirements, and agree on the scope.</li>
<li>Estimate the scale with round numbers, and say what they mean for the design.</li>
<li>Write the API and data model, then draw and walk through a simple design.</li>
<li>Deep dive into the hard parts: problem, options, choice with a reason.</li>
<li>Wrap up with failures, bottlenecks and monitoring, and think out loud the whole time.</li>
</ol>
`,headings:[{id:`the-plan-at-a-glance`,text:`The Plan at a Glance`},{id:`1-clarify-the-requirements`,text:`1. Clarify the Requirements`},{id:`2-estimate-the-scale`,text:`2. Estimate the Scale`},{id:`3-define-the-api-and-the-data`,text:`3. Define the API and the Data`},{id:`4-draw-the-high-level-design`,text:`4. Draw the High-Level Design`},{id:`5-deep-dive-into-the-hard-parts`,text:`5. Deep Dive Into the Hard Parts`},{id:`6-wrap-up`,text:`6. Wrap Up`},{id:`mistakes-that-cost-the-most`,text:`Mistakes That Cost the Most`},{id:`how-to-practice`,text:`How to Practice`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Latency, Throughput and the Numbers Every Engineer Should Know`,description:`How fast memory, disks and networks really are, the difference between latency and throughput, and how to estimate the load of a system on the back of an envelope before you design it.`,date:`2026-11-24`,urlPath:`/blog/architecture/latency-numbers-every-engineer-should-know/`},{title:`Load Balancers Explained`,description:`How a load balancer spreads traffic over servers. Round robin, least connections and hashing, health checks, layer 4 vs layer 7, TLS termination, and how to avoid making the load balancer the single point of failure.`,date:`2026-11-24`,urlPath:`/blog/architecture/load-balancers-explained/`},{title:`Message Queues and Event Streaming Explained`,description:`Why systems put a queue between services. Queues vs event streams like Kafka, at-least-once delivery and idempotent consumers, retries and dead-letter queues, ordering, and backpressure.`,date:`2026-11-24`,urlPath:`/blog/architecture/message-queues-explained/`},{title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,description:`Your app is getting slow under load. Should you buy a bigger server or add more servers? Learn vertical and horizontal scaling, why stateless servers make scaling easy, and where sessions and files should go instead.`,date:`2026-11-24`,urlPath:`/blog/architecture/vertical-vs-horizontal-scaling/`}],relatedPages:[{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}]},learningPaths:[{slug:`ai-engineering`,name:`AI Engineering`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,stepNumber:32,stepCount:32,stageNumber:7,stageTitle:`Get Ready for Interviews`,previous:{href:`/learning-paths/ai-engineering/python-interview-questions/`,title:`Python interview questions`}},{slug:`data-engineer`,name:`Data Engineering`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,stepNumber:36,stepCount:36,stageNumber:8,stageTitle:`Get Ready for Interviews`,previous:{href:`/learning-paths/data-engineer/kafka-interview-questions/`,title:`Kafka and messaging interview questions`}},{slug:`system-design`,name:`System Design`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,stepNumber:21,stepCount:22,stageNumber:6,stageTitle:`Interview practice`,previous:{href:`/learning-paths/system-design/news-feed/`,title:`Design a News Feed`},next:{href:`/learning-paths/system-design/system-design-interview-questions/`,title:`System design interview questions`}},{slug:`backend`,name:`Backend Development`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,stepNumber:41,stepCount:42,stageNumber:8,stageTitle:`Get Ready for Interviews`,previous:{href:`/learning-paths/backend/sql-interview-questions/`,title:`SQL interview questions`},next:{href:`/learning-paths/backend/idempotent-order-api/`,title:`Design an Order API That Saves Once and Emails Once`}}]})})}));