import{j as e,t}from"./LoaderHider-V1FelGKi.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DEn3X9F9.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`The CAP Theorem and Consistency Models, Explained`,description:`What the CAP theorem really says, why "pick two of three" is misleading, and the consistency models you'll actually choose between, from strong consistency to eventual consistency, with PACELC.`,date:`2026-11-24`,urlPath:`/blog/architecture/cap-theorem-and-consistency-models/`,html:`<p>Store data on more than one machine and you face a question a single database never asks: when machines disagree, which answer is right? The CAP theorem names the trade-off, and consistency models describe the choices.</p>
<h2 id="the-cap-theorem">The CAP Theorem</h2>
<p>The three letters:</p>
<ul>
<li><strong>Consistency (C):</strong> every read sees the latest write, as if there were one copy of the data.</li>
<li><strong>Availability (A):</strong> every request to a working node gets an answer, not an error.</li>
<li><strong>Partition tolerance (P):</strong> the system keeps working when the network between nodes breaks.</li>
</ul>
<p>The theorem says: <strong>when the network is partitioned, you must choose between consistency and availability.</strong></p>
<h3 id="why-pick-two-is-misleading">Why &quot;Pick Two&quot; Is Misleading</h3>
<p>You can&#39;t choose to skip partitions: networks do fail, so every distributed system must tolerate them. The real choice is only about <strong>what happens during a partition</strong>:</p>
<ul>
<li><strong>CP:</strong> refuse some requests (return an error or wait) rather than risk stale or conflicting data.</li>
<li><strong>AP:</strong> keep answering on both sides, accepting that the answers may be stale or conflict, and reconcile later.</li>
</ul>
<p>When the network is fine, a good system gives you both.</p>
<h3 id="an-example">An Example</h3>
<p>Two data centers, each with a copy of an account balance of $100. The link between them breaks. A withdrawal of $80 arrives in each one.</p>
<ul>
<li>A <strong>CP</strong> bank refuses the withdrawal in one data center (or both) until the link is back. Some users see errors, but the account never goes below zero.</li>
<li>An <strong>AP</strong> shopping cart accepts additions on both sides and merges the carts later. Nobody sees an error; a removed item might reappear.</li>
</ul>
<p>Money, stock and bookings usually want CP. Carts, likes, view counts and feeds are usually fine with AP.</p>
<h2 id="pacelc-the-trade-off-without-failures">PACELC: The Trade-Off Without Failures</h2>
<p>CAP only talks about partitions. <strong>PACELC</strong> adds the everyday case:</p>
<blockquote>
<p>If there is a <strong>P</strong>artition, choose <strong>A</strong> or <strong>C</strong>. <strong>E</strong>lse, choose <strong>L</strong>atency or <strong>C</strong>onsistency.</p>
</blockquote>
<p>Even with a healthy network, keeping replicas strongly consistent means waiting for other machines on each write. So systems that favor low latency often accept weaker consistency all the time, not just during failures.</p>
<h2 id="consistency-models">Consistency Models</h2>
<p>&quot;Consistent&quot; isn&#39;t on or off. From strongest to weakest:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Model</th>
<th>What a read guarantees</th>
</tr>
</thead>
<tbody><tr>
<td>Strong (linearizable)</td>
<td>The latest write, as if there were one copy</td>
</tr>
<tr>
<td>Sequential</td>
<td>Everyone sees writes in the same order, maybe a bit late</td>
</tr>
<tr>
<td>Causal</td>
<td>If B was caused by A (a reply to a post), everyone sees A first</td>
</tr>
<tr>
<td>Read your own writes</td>
<td>You always see your own changes, others may see them later</td>
</tr>
<tr>
<td>Monotonic reads</td>
<td>You never see data go back in time</td>
</tr>
<tr>
<td>Eventual</td>
<td>If writes stop, all copies end up the same, some time later</td>
</tr>
</tbody></table>
</div>
<p>The weaker models are cheaper and faster. Many apps mix them: strong consistency for payments, read-your-own-writes for profiles, eventual consistency for like counts.</p>
<h2 id="how-systems-get-strong-consistency">How Systems Get Strong Consistency</h2>
<ul>
<li><strong>A single leader</strong> for each piece of data: all writes go through it, in order.</li>
<li><strong>Quorums:</strong> with N copies, a write waits for W of them and a read asks R of them. If <strong>W + R &gt; N</strong>, every read overlaps at least one copy with the latest write. With N = 3, W = 2 and R = 2 is a common choice.</li>
<li><strong>Consensus protocols</strong> like Raft or Paxos, used by etcd, ZooKeeper and many distributed databases, to agree on one order of writes even when machines fail.</li>
</ul>
<h2 id="what-to-say-in-an-interview">What to Say in an Interview</h2>
<p>Don&#39;t just say &quot;we choose AP&quot;. Say which data needs which guarantee, and why:</p>
<blockquote>
<p>&quot;Orders and payments go to a strongly consistent database. The product catalog and the review counts are served from caches and replicas, eventually consistent, because a few seconds of staleness is fine there.&quot;</p>
</blockquote>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>CAP: during a network partition, a system must choose consistency or availability.</li>
<li>Partitions are unavoidable, so the real choice is CP or AP, and only while the network is broken.</li>
<li>PACELC adds the normal case: without failures, choose between latency and consistency.</li>
<li>Consistency is a range, from strong to eventual; read-your-own-writes and causal sit in between.</li>
<li>Choose per kind of data: strong for money and stock, eventual for counts and feeds.</li>
</ol>
`,headings:[{id:`the-cap-theorem`,text:`The CAP Theorem`},{id:`pacelc-the-trade-off-without-failures`,text:`PACELC: The Trade-Off Without Failures`},{id:`consistency-models`,text:`Consistency Models`},{id:`how-systems-get-strong-consistency`,text:`How Systems Get Strong Consistency`},{id:`what-to-say-in-an-interview`,text:`What to Say in an Interview`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Forward Proxy vs Reverse Proxy, Explained Simply`,description:`What a proxy server is, the difference between a forward proxy and a reverse proxy, what each one is used for, a working Nginx reverse proxy config, curl through a proxy, X-Forwarded-For, and how a reverse proxy relates to a load balancer and an API gateway, with a short video.`,date:`2026-12-20`,urlPath:`/blog/architecture/forward-proxy-vs-reverse-proxy/`},{title:`Docker vs Virtual Machines: What's the Difference?`,description:`A virtual machine runs a whole operating system on a hypervisor; a Docker container is a process that shares the host's kernel. Learn how each one works, how they compare on size, speed and isolation, and when to pick which.`,date:`2026-12-15`,urlPath:`/blog/architecture/docker-vs-virtual-machines/`},{title:`Hexagonal Architecture Explained: Ports and Adapters in Spring Boot`,description:`What hexagonal architecture (ports and adapters) is, how the domain stays free of Spring, JPA and HTTP, how to lay it out in a Spring Boot project, how to test it, and when it's worth the extra code.`,date:`2026-12-14`,urlPath:`/blog/architecture/hexagonal-architecture-explained/`},{title:`Layered Architecture Explained: Controller, Service, Repository`,description:`How the classic controller → service → repository architecture works in Spring Boot, what each layer should and shouldn't do, the problems it runs into as an app grows, and how to keep it clean.`,date:`2026-12-14`,urlPath:`/blog/architecture/layered-architecture-explained/`}],relatedPages:[{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`},{title:`Sell the Last Ticket Only Once`,description:`Thousands of people try to buy the last seats at the same moment. Learn how to never sell more than you have, with atomic updates, locks, versions and unique constraints, and how to hold a seat while the customer pays.`,urlPath:`/blog/system-design/prevent-overselling/`}]},learningPaths:[{slug:`system-design`,name:`System Design`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,stepNumber:15,stepCount:22,stageNumber:4,stageTitle:`Consistency and reliability`,previous:{href:`/learning-paths/system-design/rate-limiter/`,title:`Design a Rate Limiter for an API`},next:{href:`/learning-paths/system-design/prevent-overselling/`,title:`Sell the Last Ticket Only Once`}}]})})}));