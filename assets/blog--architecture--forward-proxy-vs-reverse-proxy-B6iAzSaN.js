import{j as e,t}from"./LoaderHider-BTANuO5-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-h1jpwUev.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Forward Proxy vs Reverse Proxy, Explained Simply`,description:`What a proxy server is, the difference between a forward proxy and a reverse proxy, what each one is used for, a working Nginx reverse proxy config, curl through a proxy, X-Forwarded-For, and how a reverse proxy relates to a load balancer and an API gateway, with a short video.`,date:`2026-12-20`,urlPath:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,html:`<p>You hear &quot;proxy&quot; all the time: the company proxy that blocks some websites, the Nginx reverse proxy in front of your app, the &quot;proxy settings&quot; in your browser. Both are proxies, but they sit on opposite sides of the internet and solve opposite problems. This guide explains what a proxy is, how a <strong>forward proxy</strong> and a <strong>reverse proxy</strong> differ, and how to set up and use each one, with real commands and an Nginx config you can copy.</p>
<h2 id="what-is-a-proxy">What Is a Proxy</h2>
<p>A <strong>proxy</strong> is a server that stands in the middle of a conversation. Instead of talking to a server directly, you talk to the proxy, and the proxy talks to the server for you. The answer comes back the same way.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Without a proxy:  Client  ----------------------->  Server</span></span>
<span class="line"><span>With a proxy:     Client  ---->  Proxy  ---------->  Server</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The word comes from everyday life: if you can&#39;t go to a meeting, a colleague can vote as your proxy. They act in your name.</p>
<p>Because every request passes through it, a proxy can look at it, change it, block it, cache the answer, or send it somewhere else. The only question is: <strong>who does the proxy work for?</strong> That is the whole difference between the two kinds.</p>
<h2 id="forward-proxy-works-for-the-client">Forward Proxy: Works for the Client</h2>
<p>A <strong>forward proxy</strong> sits in front of the <strong>clients</strong>, usually inside a company, a school or your own network. The clients know about it and send their requests to it on purpose. The proxy then goes out to the internet for them.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>  Your network                      The internet</span></span>
<span class="line"><span>┌──────────────────┐</span></span>
<span class="line"><span>│ Laptop  ──┐      │</span></span>
<span class="line"><span>│ Phone   ──┼──> Forward proxy ──────> example.com</span></span>
<span class="line"><span>│ Server  ──┘      │                   (sees the proxy's IP)</span></span>
<span class="line"><span>└──────────────────┘</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>What it is used for:</p>
<ul>
<li><strong>Control and filtering</strong>: a company blocks some sites, or logs which sites are visited.</li>
<li><strong>Privacy</strong>: the website sees the proxy&#39;s IP address, not yours.</li>
<li><strong>Getting around limits</strong>: reach a site that is blocked on your network, or that only answers from another country.</li>
<li><strong>Caching</strong>: a hundred laptops downloading the same update fetch it once.</li>
<li><strong>A single exit point</strong>: servers in a private network reach the internet only through the proxy, so the firewall has one door to watch.</li>
</ul>
<p>The key point: <strong>the server doesn&#39;t know who the real client is</strong>. It only sees the proxy.</p>
<h2 id="reverse-proxy-works-for-the-server">Reverse Proxy: Works for the Server</h2>
<p>A <strong>reverse proxy</strong> sits in front of the <strong>servers</strong>. Visitors don&#39;t know it&#39;s there: they think they are talking to <code>example.com</code>, and the reverse proxy quietly passes each request to one of the servers behind it.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span> The internet                     Your servers</span></span>
<span class="line"><span>                              ┌────────────────────┐</span></span>
<span class="line"><span>Browser ──┐                   │      ┌──> App 1    │</span></span>
<span class="line"><span>Phone   ──┼──> Reverse proxy ─┼──────┼──> App 2    │</span></span>
<span class="line"><span>Bot     ──┘   (example.com)   │      └──> API      │</span></span>
<span class="line"><span>                              └────────────────────┘</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>What it is used for:</p>
<ul>
<li><strong>One public address</strong>: only the proxy is reachable from the internet. Your apps listen on private ports, like <code>localhost:3000</code>.</li>
<li><strong>TLS termination</strong>: the proxy handles HTTPS and the certificate, and talks plain HTTP to the apps on the private network. One place to renew certificates.</li>
<li><strong>Load balancing</strong>: spread requests over several copies of the app, and skip one that is down.</li>
<li><strong>Routing</strong>: <code>/api/</code> goes to the API, everything else to the frontend, all on one domain.</li>
<li><strong>Caching and compression</strong>: serve static files and cached pages without touching the app, and gzip or Brotli the answers.</li>
<li><strong>Protection</strong>: rate limiting, blocking bad requests, and hiding which software and how many servers you run.</li>
</ul>
<p>The key point here is the mirror image: <strong>the client doesn&#39;t know which server really answered</strong>. It only sees the proxy.</p>
<h2 id="the-difference-in-one-table">The Difference in One Table</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Forward proxy</th>
<th>Reverse proxy</th>
</tr>
</thead>
<tbody><tr>
<td>Sits in front of</td>
<td>Clients</td>
<td>Servers</td>
</tr>
<tr>
<td>Works for</td>
<td>The people browsing</td>
<td>The people running the site</td>
</tr>
<tr>
<td>Who sets it up</td>
<td>The client (or its company)</td>
<td>The site owner</td>
</tr>
<tr>
<td>Who knows it&#39;s there</td>
<td>The client</td>
<td>Only the site owner</td>
</tr>
<tr>
<td>Hides</td>
<td>The client from the server</td>
<td>The servers from the client</td>
</tr>
<tr>
<td>Typical jobs</td>
<td>Filtering, privacy, caching downloads</td>
<td>HTTPS, load balancing, routing, cache</td>
</tr>
<tr>
<td>Typical software</td>
<td>Squid, corporate proxies</td>
<td>Nginx, HAProxy, Caddy, Traefik, Envoy</td>
</tr>
<tr>
<td>Example</td>
<td>Your office&#39;s web proxy</td>
<td>Nginx in front of a Node or Java app</td>
</tr>
</tbody></table>
</div>
<p>A simple way to remember it: a forward proxy is <strong>your</strong> assistant, making calls in your name. A reverse proxy is <strong>the company&#39;s</strong> receptionist, who picks up the phone and puts you through to the right person.</p>
<h2 id="a-reverse-proxy-with-nginx">A Reverse Proxy with Nginx</h2>
<p>Here is the most common setup: a Node, Python or Java app listens on <code>localhost:3000</code>, and Nginx answers on port 80 and passes every request to it.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>server {</span></span>
<span class="line"><span>    listen 80;</span></span>
<span class="line"><span>    server_name example.com;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    location / {</span></span>
<span class="line"><span>        proxy_pass http://127.0.0.1:3000;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        proxy_set_header Host              $host;</span></span>
<span class="line"><span>        proxy_set_header X-Real-IP         $remote_addr;</span></span>
<span class="line"><span>        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;</span></span>
<span class="line"><span>        proxy_set_header X-Forwarded-Proto $scheme;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li><code>proxy_pass</code> is the line that makes Nginx a reverse proxy: send the request to the app.</li>
<li>The <code>proxy_set_header</code> lines matter because, from the app&#39;s point of view, <strong>every request now comes from Nginx</strong>, at <code>127.0.0.1</code>. Without them, your logs show one IP for every visitor, and the app can&#39;t tell if the visitor used HTTPS.</li>
<li><code>X-Forwarded-For</code> carries the real client&#39;s IP. Each proxy on the way adds the address it received the request from, so it can be a list, like <code>203.0.113.7, 198.51.100.2</code>.</li>
<li><code>X-Forwarded-Proto</code> says whether the visitor used <code>http</code> or <code>https</code>, so the app builds the right links and redirects.</li>
</ul>
<p>(<code>203.0.113.7</code> and <code>198.51.100.2</code> are documentation addresses, used here only as examples.)</p>
<p>To route by path, add more <code>location</code> blocks. Nginx picks the longest matching prefix:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>location /api/ {</span></span>
<span class="line"><span>    proxy_pass http://127.0.0.1:8080;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>location / {</span></span>
<span class="line"><span>    proxy_pass http://127.0.0.1:3000;</span></span>
<span class="line"><span>}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>And to balance between several copies of the app, list them in an <code>upstream</code> and point <code>proxy_pass</code> at it:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>upstream app {</span></span>
<span class="line"><span>    server 127.0.0.1:3000;</span></span>
<span class="line"><span>    server 127.0.0.1:3001;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>server {</span></span>
<span class="line"><span>    listen 80;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    location / {</span></span>
<span class="line"><span>        proxy_pass http://app;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Nginx sends requests to each server in turn (round robin) by default. Run <code>sudo nginx -t</code> to check the config, then <code>sudo nginx -s reload</code> to apply it without dropping connections.</p>
<h2 id="using-a-forward-proxy-with-curl">Using a Forward Proxy with curl</h2>
<p>On the client side, you tell your tools to use the proxy. With <code>curl</code>, use <code>-x</code>. If you run Squid, a popular forward proxy, on your machine, it listens on port 3128 by default:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -x</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> http://localhost:3128</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://example.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Most command-line tools, including <code>curl</code>, <code>pip</code>, <code>npm</code> and <code>git</code>, also read the proxy from environment variables:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">export</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> HTTPS_PROXY</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">http://localhost:3128</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">export</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> NO_PROXY</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">localhost,127.0.0.1</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://example.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>NO_PROXY</code> lists the hosts that should be reached directly. Some tools read only the lowercase names (<code>https_proxy</code>), so it&#39;s common to set both.</p>
<p>What about HTTPS? The proxy can&#39;t read encrypted traffic. So the client sends <code>CONNECT example.com:443</code>, the proxy opens a TCP connection to the site, and from then on it only passes bytes in both directions: a tunnel. The TLS handshake happens between your client and the real site, so the proxy sees which site you visit, but not the pages or the passwords. Companies that need to read HTTPS traffic install their own certificate on every work laptop and decrypt it in the proxy, which is why that only works on machines they control.</p>
<h2 id="reverse-proxy-vs-load-balancer-vs-api-gateway">Reverse Proxy vs Load Balancer vs API Gateway</h2>
<p>These three overlap a lot, and one program often plays all three roles:</p>
<ul>
<li>A <strong>reverse proxy</strong> is the general idea: one server in front of others, passing requests on.</li>
<li>A <strong>load balancer</strong> is a reverse proxy whose main job is to spread traffic across several copies of the same app and to stop sending traffic to unhealthy ones. Some load balancers work lower down, with TCP connections instead of HTTP requests. See <a href="/blog/architecture/load-balancers-explained/">Load Balancers Explained</a>.</li>
<li>An <strong>API gateway</strong> is a reverse proxy for APIs, with more features: checking API keys or tokens, rate limiting per client, turning one request into calls to several services, and usage statistics. Kong, AWS API Gateway and Apigee are examples.</li>
</ul>
<p>So every load balancer and API gateway is a kind of reverse proxy, but a reverse proxy doesn&#39;t have to balance anything: Nginx in front of a single app is still a reverse proxy.</p>
<p>CDNs like Cloudflare or CloudFront are reverse proxies too, spread over hundreds of cities: visitors talk to the closest one, which serves cached files or asks your server.</p>
<h2 id="common-pitfalls">Common Pitfalls</h2>
<ul>
<li><strong>Trusting X-Forwarded-For blindly.</strong> Anyone can send that header. Only trust the addresses your own proxies added: in Nginx with <code>set_real_ip_from</code>, in Express with <code>app.set(&quot;trust proxy&quot;, 1)</code>, in Spring Boot with <code>server.forward-headers-strategy</code>.</li>
<li><strong>Redirect loops behind HTTPS.</strong> The proxy talks plain HTTP to the app, the app thinks the visitor used HTTP and redirects to HTTPS, forever. Pass <code>X-Forwarded-Proto</code> and tell the app to read it.</li>
<li><strong>WebSockets that won&#39;t connect.</strong> A WebSocket starts as an HTTP request with <code>Upgrade: websocket</code>, and Nginx doesn&#39;t pass that header by default. Add <code>proxy_http_version 1.1;</code>, <code>proxy_set_header Upgrade $http_upgrade;</code> and <code>proxy_set_header Connection &quot;upgrade&quot;;</code>.</li>
<li><strong>Timeouts.</strong> Nginx waits 60 seconds for the app by default (<code>proxy_read_timeout</code>). A slow report or a long-lived connection gets cut with a 504 Gateway Timeout.</li>
<li><strong>Uploads refused.</strong> Nginx accepts request bodies up to 1 MB by default and answers 413 above that. Raise <code>client_max_body_size</code> if your app takes file uploads.</li>
<li><strong>A single point of failure.</strong> If every request goes through one proxy, that proxy going down takes the whole site with it. Big sites run several, behind a floating IP or DNS.</li>
</ul>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A proxy is a server in the middle that makes requests for someone else.</li>
<li>A <strong>forward proxy</strong> works for the clients: they choose to use it, and the websites see the proxy instead of them. Used for filtering, privacy and caching.</li>
<li>A <strong>reverse proxy</strong> works for the servers: visitors don&#39;t know it&#39;s there, and they see one address instead of the servers behind it. Used for HTTPS, load balancing, routing, caching and protection.</li>
<li>With Nginx, <code>proxy_pass</code> makes a reverse proxy; pass <code>Host</code>, <code>X-Forwarded-For</code> and <code>X-Forwarded-Proto</code> so the app knows who really called.</li>
<li>With <code>curl</code>, <code>-x</code> or <code>HTTPS_PROXY</code> sends requests through a forward proxy; HTTPS goes through it as a <code>CONNECT</code> tunnel.</li>
<li>Load balancers, API gateways and CDNs are all reverse proxies with extra jobs.</li>
</ol>
`,headings:[{id:`what-is-a-proxy`,text:`What Is a Proxy`},{id:`forward-proxy-works-for-the-client`,text:`Forward Proxy: Works for the Client`},{id:`reverse-proxy-works-for-the-server`,text:`Reverse Proxy: Works for the Server`},{id:`the-difference-in-one-table`,text:`The Difference in One Table`},{id:`a-reverse-proxy-with-nginx`,text:`A Reverse Proxy with Nginx`},{id:`using-a-forward-proxy-with-curl`,text:`Using a Forward Proxy with curl`},{id:`reverse-proxy-vs-load-balancer-vs-api-gateway`,text:`Reverse Proxy vs Load Balancer vs API Gateway`},{id:`common-pitfalls`,text:`Common Pitfalls`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Docker vs Virtual Machines: What's the Difference?`,description:`A virtual machine runs a whole operating system on a hypervisor; a Docker container is a process that shares the host's kernel. Learn how each one works, how they compare on size, speed and isolation, and when to pick which.`,date:`2026-12-15`,urlPath:`/blog/architecture/docker-vs-virtual-machines/`},{title:`Hexagonal Architecture Explained: Ports and Adapters in Spring Boot`,description:`What hexagonal architecture (ports and adapters) is, how the domain stays free of Spring, JPA and HTTP, how to lay it out in a Spring Boot project, how to test it, and when it's worth the extra code.`,date:`2026-12-14`,urlPath:`/blog/architecture/hexagonal-architecture-explained/`},{title:`Layered Architecture Explained: Controller, Service, Repository`,description:`How the classic controller → service → repository architecture works in Spring Boot, what each layer should and shouldn't do, the problems it runs into as an app grows, and how to keep it clean.`,date:`2026-12-14`,urlPath:`/blog/architecture/layered-architecture-explained/`},{title:`Layered vs Hexagonal vs Vertical Slice Architecture: How to Choose`,description:`The three common ways to structure a Spring Boot app, compared on the same feature: how the code is organized, where business rules live, how they're tested, what each costs, and which one to pick for your project.`,date:`2026-12-14`,urlPath:`/blog/architecture/layered-vs-hexagonal-vs-vertical-slice/`}],relatedPages:[{title:`cURL Converter`,description:`Convert a curl command to JavaScript fetch, axios, Python requests or Go code, with headers, JSON bodies, forms, files and auth. Free, online, in your browser.`,urlPath:`/tools/curl-converter/`},{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`},{title:`System Design Quiz`,description:`Test your system design knowledge: scaling, caching, load balancing, databases, CAP theorem, queues and rate limiting.`,urlPath:`/quiz/system-design/`}],youtubeId:`DVA2As1TnWQ`},learningPaths:[{slug:`full-stack`,name:`Full Stack Development`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,stepNumber:37,stepCount:45,stageNumber:7,stageTitle:`Put Your App Online`,previous:{href:`/learning-paths/full-stack/how-to-write-a-dockerfile-from-copy-run-cmd-and-layer-caching/`,title:`How to Write a Dockerfile: FROM, COPY, RUN, CMD and Layer Caching`},next:{href:`/learning-paths/full-stack/how-dns-works/`,title:`How DNS Works, Explained Step by Step`}},{slug:`devops`,name:`DevOps`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,stepNumber:16,stepCount:44,stageNumber:3,stageTitle:`Networking Basics`,previous:{href:`/learning-paths/devops/how-ssh-works/`,title:`How SSH Works, Explained Step by Step`},next:{href:`/learning-paths/devops/load-balancers-explained/`,title:`Load Balancers Explained`}},{slug:`cyber-security`,name:`Cyber Security`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,stepNumber:4,stepCount:32,stageNumber:1,stageTitle:`How Computers Talk to Each Other`,previous:{href:`/learning-paths/cyber-security/how-dns-works/`,title:`How DNS Works, Explained Step by Step`},next:{href:`/learning-paths/cyber-security/computer-networks-quiz/`,title:`Computer Networks Quiz`}}]})})}));