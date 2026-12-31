import{j as e,t}from"./LoaderHider-B0HV-NL0.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-jUtVcNWt.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Load Balancers Explained`,description:`How a load balancer spreads traffic over servers. Round robin, least connections and hashing, health checks, layer 4 vs layer 7, TLS termination, and how to avoid making the load balancer the single point of failure.`,date:`2026-11-24`,urlPath:`/blog/architecture/load-balancers-explained/`,html:`<p>Once you run more than one server, something has to decide which server answers each request. That&#39;s the load balancer. It looks like a simple box in diagrams, but its choices affect speed, reliability and even security.</p>
<h2 id="what-it-does">What It Does</h2>
<p>A load balancer sits between users and your servers. Users connect to one address, and the load balancer forwards each request to one of the healthy servers behind it.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>                    ┌──► server 1</span></span>
<span class="line"><span>users ──► load ─────┼──► server 2</span></span>
<span class="line"><span>          balancer  └──► server 3 (down, skipped)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>It gives you three things:</p>
<ol>
<li><strong>Capacity:</strong> the load is spread, so you add servers to handle more traffic.</li>
<li><strong>Availability:</strong> a dead server is taken out of rotation automatically.</li>
<li><strong>Zero-downtime deploys:</strong> update servers one at a time while the others serve.</li>
</ol>
<h2 id="choosing-a-server-the-algorithms">Choosing a Server: The Algorithms</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Algorithm</th>
<th>How it picks</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td>Round robin</td>
<td>Each server in turn</td>
<td>Similar servers, similar requests</td>
</tr>
<tr>
<td>Weighted round robin</td>
<td>In turn, more often for bigger servers</td>
<td>Servers of different sizes</td>
</tr>
<tr>
<td>Least connections</td>
<td>The server with the fewest open connections</td>
<td>Requests of very different lengths</td>
</tr>
<tr>
<td>IP or key hash</td>
<td>Always the same server for the same client/key</td>
<td>Caches per server, sticky routing</td>
</tr>
<tr>
<td>Random of two</td>
<td>Pick two at random, use the less busy one</td>
<td>Large fleets; simple and effective</td>
</tr>
</tbody></table>
</div>
<p>Round robin is the usual default. If some requests take 10 ms and others 10 seconds, least connections keeps slow requests from piling up on one server.</p>
<h2 id="health-checks">Health Checks</h2>
<p>The load balancer regularly calls each server, for example <code>GET /health</code> every 5 seconds. A server that fails a few checks in a row is taken out; when it passes again, it comes back.</p>
<p>Make the health endpoint honest but cheap: check that the app runs and can reach what it can&#39;t work without. Don&#39;t fail it because an optional service is slow, or one slow dependency can take every server out at once.</p>
<h2 id="layer-4-vs-layer-7">Layer 4 vs Layer 7</h2>
<p>Load balancers work at one of two levels of the network:</p>
<ul>
<li><strong>Layer 4 (transport):</strong> sees only IP addresses and ports, and forwards TCP or UDP connections. Very fast, and it doesn&#39;t care what protocol runs inside.</li>
<li><strong>Layer 7 (application):</strong> understands HTTP. It can route by path or header (<code>/api/*</code> to the API servers, <code>/images/*</code> to the image servers), add headers, rewrite URLs, and retry a failed request on another server.</li>
</ul>
<p>Most web apps use a layer 7 load balancer, like Nginx, HAProxy, Envoy, or a cloud load balancer such as AWS ALB.</p>
<h2 id="tls-termination">TLS Termination</h2>
<p>HTTPS needs encryption and certificates. The load balancer usually <strong>terminates TLS</strong>: it decrypts the request, and forwards it to the servers inside the private network. That puts certificates in one place and saves the servers the work. When the internal network must also be encrypted, it can open a new TLS connection to each server.</p>
<h2 id="sessions-and-stickiness">Sessions and Stickiness</h2>
<p>If servers keep sessions in memory, a user must always reach the same server (&quot;sticky sessions&quot;), usually with a cookie. It works, but uneven load and lost sessions when a server dies follow. The better fix is stateless servers, with sessions in a shared store like Redis.</p>
<h2 id="the-load-balancer-must-not-fail">The Load Balancer Must Not Fail</h2>
<p>One load balancer in front of everything is a new single point of failure. Common answers:</p>
<ul>
<li><strong>A pair</strong> of load balancers, with a floating IP that moves to the standby if the active one dies.</li>
<li><strong>A managed cloud load balancer</strong>, which is redundant across zones by design.</li>
<li><strong>DNS</strong> that returns several load balancer addresses, often in several regions.</li>
</ul>
<h2 id="load-balancer-vs-reverse-proxy-vs-api-gateway">Load Balancer vs Reverse Proxy vs API Gateway</h2>
<ul>
<li>A <strong>reverse proxy</strong> forwards requests for servers, with caching, compression or TLS. A load balancer is a reverse proxy that also spreads load.</li>
<li>An <strong>API gateway</strong> is a layer 7 proxy with API concerns on top: authentication, rate limiting, request validation and routing to many services.</li>
</ul>
<p>In practice the same tool, like Nginx or Envoy, often plays all three roles.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A load balancer spreads requests over servers and skips the unhealthy ones.</li>
<li>Round robin is the default; least connections helps when request times vary a lot.</li>
<li>Health checks take failing servers out and bring them back.</li>
<li>Layer 4 forwards connections; layer 7 understands HTTP and can route by path.</li>
<li>Terminate TLS at the load balancer, keep servers stateless, and make the load balancer itself redundant.</li>
</ol>
`,headings:[{id:`what-it-does`,text:`What It Does`},{id:`choosing-a-server-the-algorithms`,text:`Choosing a Server: The Algorithms`},{id:`health-checks`,text:`Health Checks`},{id:`layer-4-vs-layer-7`,text:`Layer 4 vs Layer 7`},{id:`tls-termination`,text:`TLS Termination`},{id:`sessions-and-stickiness`,text:`Sessions and Stickiness`},{id:`the-load-balancer-must-not-fail`,text:`The Load Balancer Must Not Fail`},{id:`load-balancer-vs-reverse-proxy-vs-api-gateway`,text:`Load Balancer vs Reverse Proxy vs API Gateway`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Message Queues and Event Streaming Explained`,description:`Why systems put a queue between services. Queues vs event streams like Kafka, at-least-once delivery and idempotent consumers, retries and dead-letter queues, ordering, and backpressure.`,date:`2026-11-24`,urlPath:`/blog/architecture/message-queues-explained/`},{title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,description:`Your app is getting slow under load. Should you buy a bigger server or add more servers? Learn vertical and horizontal scaling, why stateless servers make scaling easy, and where sessions and files should go instead.`,date:`2026-11-24`,urlPath:`/blog/architecture/vertical-vs-horizontal-scaling/`},{title:`The CAP Theorem and Consistency Models, Explained`,description:`What the CAP theorem really says, why "pick two of three" is misleading, and the consistency models you'll actually choose between, from strong consistency to eventual consistency, with PACELC.`,date:`2026-11-24`,urlPath:`/blog/architecture/cap-theorem-and-consistency-models/`},{title:`Forward Proxy vs Reverse Proxy, Explained Simply`,description:`What a proxy server is, the difference between a forward proxy and a reverse proxy, what each one is used for, a working Nginx reverse proxy config, curl through a proxy, X-Forwarded-For, and how a reverse proxy relates to a load balancer and an API gateway, with a short video.`,date:`2026-12-20`,urlPath:`/blog/architecture/forward-proxy-vs-reverse-proxy/`}],relatedPages:[{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`},{title:`TCP handshake visualizer`,description:`Watch a client and a server open a TCP connection with the three-way handshake, exchange data with sequence numbers, and close it with FIN and ACK.`,urlPath:`/visualizers/tcp-handshake/`}]},learningPaths:[{slug:`system-design`,name:`System Design`,href:`/blog/architecture/load-balancers-explained/`,stepNumber:10,stepCount:22,stageNumber:3,stageTitle:`Building blocks`,previous:{href:`/learning-paths/system-design/databases-jpa-interview-questions/`,title:`Databases and JPA interview questions`},next:{href:`/learning-paths/system-design/http-caching-explained/`,title:`HTTP Caching Explained: Cache-Control, ETag and Friends`}},{slug:`devops`,name:`DevOps`,href:`/blog/architecture/load-balancers-explained/`,stepNumber:17,stepCount:42,stageNumber:3,stageTitle:`Networking Basics`,previous:{href:`/learning-paths/devops/forward-proxy-vs-reverse-proxy/`,title:`Forward Proxy vs Reverse Proxy, Explained Simply`},next:{href:`/learning-paths/devops/docker-vs-virtual-machines/`,title:`Docker vs Virtual Machines: What's the Difference?`}}]})})}));