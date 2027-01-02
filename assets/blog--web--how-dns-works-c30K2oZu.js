import{j as e,t}from"./LoaderHider-Bv2I8lsq.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CGXIm78H.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`How DNS Works, Explained Step by Step`,description:`How a name like example.com becomes an IP address. Resolvers, root servers, TLDs, authoritative name servers, caching and TTL, and the record types you'll meet, with a short video and dig commands you can run yourself.`,date:`2026-12-10`,urlPath:`/blog/web/how-dns-works/`,html:`<p>You type <code>example.com</code>, and a page shows up in a blink. But computers on the internet don&#39;t find each other by name. They use numbers, called <strong>IP addresses</strong>, like <code>203.0.113.10</code>. Something has to turn the name into the number, every time, for every site, in a few milliseconds.</p>
<p>That something is <strong>DNS</strong>, the Domain Name System. It&#39;s like the contacts app on your phone: you tap a name, and it dials the number. Here&#39;s how it works, from the first question to the answer, and why a DNS change sometimes seems to take forever.</p>
<h2 id="ask-dns-yourself">Ask DNS Yourself</h2>
<p>You can make a DNS lookup from a terminal. On macOS and Linux, <code>dig</code> prints the answer and how it got it. <code>+short</code> keeps only the answer:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">dig</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +short</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>203.0.113.10</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Without <code>+short</code>, you see the full answer:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">dig</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>;; ANSWER SECTION:</span></span>
<span class="line"><span>example.com.    3600    IN    A    203.0.113.10</span></span>
<span class="line"><span></span></span>
<span class="line"><span>;; Query time: 24 msec</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Read the answer line from left to right: the name, its <strong>TTL</strong> (how many seconds the answer may be kept, here one hour), the class (<code>IN</code>, for internet), the record type (<code>A</code>, an IPv4 address) and the value. On Windows, <code>nslookup example.com</code> does the same job.</p>
<p>The addresses in this article are from <code>203.0.113.0/24</code>, a range set aside for examples. Run the commands on a real domain, and you&#39;ll see real addresses.</p>
<h2 id="the-four-servers-of-a-lookup">The Four Servers of a Lookup</h2>
<p>A lookup takes up to four kinds of DNS servers, each with a smaller job:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Server</th>
<th>What it knows</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Recursive resolver</td>
<td>Nothing for sure, but it asks until it finds out</td>
<td>Your provider&#39;s, or <code>1.1.1.1</code></td>
</tr>
<tr>
<td>Root server</td>
<td>Who is in charge of each top-level domain</td>
<td><code>a.root-servers.net</code></td>
</tr>
<tr>
<td>TLD server</td>
<td>Who is in charge of each domain under its TLD</td>
<td>The <code>.com</code> servers</td>
</tr>
<tr>
<td>Authoritative name server</td>
<td>The records of the domain itself</td>
<td><code>ns1.example.com</code></td>
</tr>
</tbody></table>
</div>
<p>The <strong>resolver</strong> is the one your device talks to. It&#39;s usually run by your internet provider, or a public service like <code>1.1.1.1</code> (Cloudflare) or <code>8.8.8.8</code> (Google). Your router hands its address to your devices when they join the network.</p>
<p>The <strong>top-level domain</strong>, or <strong>TLD</strong>, is the last part of a name: <code>.com</code>, <code>.net</code>, <code>.org</code>, <code>.uk</code>, <code>.dev</code>.</p>
<h2 id="the-lookup-step-by-step">The Lookup, Step by Step</h2>
<p>Here&#39;s what happens the first time anyone using your resolver looks up <code>example.com</code>:</p>
<ol>
<li><strong>Your browser asks the resolver</strong>: what&#39;s the address of <code>example.com</code>?</li>
<li><strong>The resolver asks a root server.</strong> The root doesn&#39;t know <code>example.com</code>, but it knows the servers for <code>.com</code>, and it answers with their names and addresses. This answer is called a <strong>referral</strong>.</li>
<li><strong>The resolver asks a <code>.com</code> server.</strong> It doesn&#39;t know the address either, but it knows which name servers the owner of <code>example.com</code> chose when they registered it: say <code>ns1.example.com</code>. Another referral.</li>
<li><strong>The resolver asks <code>ns1.example.com</code>.</strong> This server is <strong>authoritative</strong> for the domain: it holds the records, so it gives the real answer, an <code>A</code> record with <code>203.0.113.10</code>.</li>
<li><strong>The resolver sends the address back</strong> to your browser, and keeps a copy.</li>
</ol>
<p>Now the browser can open a connection to <code>203.0.113.10</code> and ask for the page. That part is TCP, TLS and HTTP, and it&#39;s what happens next in <a href="/blog/web/what-happens-when-you-type-a-url/">What Happens When You Type a URL</a>.</p>
<p>The resolver does all the asking, which is why it&#39;s called <strong>recursive</strong>: your device asks one question and gets one final answer. The root and TLD servers only point the way.</p>
<p>You can watch the whole walk with <code>dig +trace</code>, which starts at the root and follows every referral itself:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">dig</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +trace</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h3 id="how-does-the-resolver-find-the-root">How Does the Resolver Find the Root?</h3>
<p>There are 13 root server names, <code>a.root-servers.net</code> to <code>m.root-servers.net</code>, and their addresses rarely change. Every resolver ships with them in a small file, the <strong>root hints</strong>. Each name isn&#39;t one machine: it&#39;s copied to hundreds of servers around the world that share the same address (<strong>anycast</strong>), so your question goes to the nearest one. In total, there are well over a thousand root server machines.</p>
<h2 id="caching-and-ttl">Caching and TTL</h2>
<p>Asking four servers for every page would be slow, and the root servers would drown in questions. So everybody caches:</p>
<ul>
<li><strong>The browser</strong> keeps recent answers for a short while.</li>
<li><strong>The operating system</strong> has its own cache, and reads the <code>hosts</code> file (<code>/etc/hosts</code> on macOS and Linux) before asking anyone.</li>
<li><strong>The resolver</strong> keeps every answer it gets: the address, but also the referrals. Once it knows the <code>.com</code> servers, it skips the root for every other <code>.com</code> name.</li>
</ul>
<p>Each answer comes with its <strong>TTL</strong>, in seconds, set by the domain&#39;s owner. Until it runs out, a cache can answer by itself. Ask <code>dig example.com</code> twice, and the second time the query time drops to almost nothing, and the TTL counts down: the answer came from the resolver&#39;s cache.</p>
<p>Most lookups are answered from a cache somewhere, which is why DNS usually takes a few milliseconds.</p>
<h3 id="why-dns-changes-seem-slow">Why DNS Changes Seem Slow</h3>
<p>When you change a record, the authoritative server has the new value at once. But every resolver that already cached the old one keeps it until its TTL runs out. With a TTL of one day, some visitors can see the old address for up to a day. People call this &quot;DNS propagation&quot;, but nothing spreads: old answers simply expire.</p>
<p>The fix is to plan ahead. A day or two before moving a site, lower the TTL to a few minutes (<code>300</code>). Wait for the old TTL to run out, make the change, check that everything works, then raise the TTL again.</p>
<h2 id="record-types">Record Types</h2>
<p>A name can hold several records, of different types. These are the ones you&#39;ll meet most:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Type</th>
<th>What it holds</th>
<th>Example value</th>
</tr>
</thead>
<tbody><tr>
<td><code>A</code></td>
<td>An IPv4 address</td>
<td><code>203.0.113.10</code></td>
</tr>
<tr>
<td><code>AAAA</code></td>
<td>An IPv6 address</td>
<td><code>2001:db8::10</code></td>
</tr>
<tr>
<td><code>CNAME</code></td>
<td>&quot;This name is an alias, look up that other name&quot;</td>
<td><code>www</code> → <code>example.com</code></td>
</tr>
<tr>
<td><code>MX</code></td>
<td>The mail servers of the domain, with a priority</td>
<td><code>10 mail.example.com</code></td>
</tr>
<tr>
<td><code>TXT</code></td>
<td>Free text: domain ownership checks, SPF, DKIM</td>
<td><code>v=spf1 include:_spf.example.com -all</code></td>
</tr>
<tr>
<td><code>NS</code></td>
<td>The authoritative name servers of the domain</td>
<td><code>ns1.example.com</code></td>
</tr>
</tbody></table>
</div>
<p>Ask for a type by adding it to <code>dig</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">dig</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +short</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> MX</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">dig</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +short</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> www.example.com</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> CNAME</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h3 id="a-or-cname">A or CNAME?</h3>
<p>Use a <code>CNAME</code> when the address belongs to someone else and may change: point <code>www.example.com</code> to <code>yourname.github.io</code>, and when GitHub moves its servers, your site follows. Use <code>A</code> and <code>AAAA</code> records when you know the addresses.</p>
<p>One catch: a name with a <code>CNAME</code> can&#39;t hold any other record. The bare domain, <code>example.com</code>, always has <code>NS</code> records, so it can&#39;t be a <code>CNAME</code>. Many DNS providers work around it with a record type of their own, called <code>ALIAS</code>, <code>ANAME</code> or &quot;CNAME flattening&quot;, which they turn into <code>A</code> records for you.</p>
<h2 id="what-dns-runs-on">What DNS Runs On</h2>
<p>Most DNS questions and answers are single <strong>UDP</strong> packets, on port 53: no connection to open, which keeps them fast. Large answers switch to TCP, on the same port.</p>
<p>Plain DNS isn&#39;t encrypted, so anyone on the network path can see which names you look up. Two newer protocols fix that: <strong>DNS over HTTPS</strong> (DoH), which most browsers can use, and <strong>DNS over TLS</strong> (DoT), on port 853. They protect the question between you and the resolver; the resolver itself still sees it.</p>
<h2 id="common-dns-problems">Common DNS Problems</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>What goes wrong</th>
<th>What happens</th>
<th>What to do</th>
</tr>
</thead>
<tbody><tr>
<td>A record changed with a long TTL</td>
<td>Some visitors reach the old server for hours</td>
<td>Lower the TTL before the change</td>
</tr>
<tr>
<td>A typo in a record</td>
<td><code>NXDOMAIN</code> (no such name) or a wrong server</td>
<td>Check with <code>dig</code> on the authoritative server: <code>dig @ns1.example.com example.com</code></td>
</tr>
<tr>
<td>Your resolver is down or slow</td>
<td>Every site seems down, but IP addresses work</td>
<td>Try another resolver: <code>dig @1.1.1.1 example.com</code></td>
</tr>
<tr>
<td>A stale entry in your own computer&#39;s cache</td>
<td>Only you see the old site</td>
<td>Flush the OS cache, or check the <code>hosts</code> file</td>
</tr>
<tr>
<td>The domain expired</td>
<td>The TLD stops pointing to your name servers</td>
<td>Renew it, and turn on auto-renewal</td>
</tr>
</tbody></table>
</div>
<p><code>dig @server</code> sends the question to the server you name, instead of your usual resolver. Asking the authoritative server directly shows what the domain says right now, with no cache in between.</p>
<h2 id="dns-in-short">DNS in Short</h2>
<ol>
<li>DNS turns names like <code>example.com</code> into IP addresses.</li>
<li>Your device asks a <strong>recursive resolver</strong>, which finds the answer for you.</li>
<li>The resolver asks a <strong>root server</strong>, then the <strong>TLD</strong> servers, then the domain&#39;s <strong>authoritative name server</strong>, which holds the real records.</li>
<li>Every answer is <strong>cached</strong> for its <strong>TTL</strong>, in seconds. That makes lookups fast, and changes slow.</li>
<li>Records come in types: <code>A</code>, <code>AAAA</code>, <code>CNAME</code>, <code>MX</code>, <code>TXT</code> and <code>NS</code> are the ones you&#39;ll use most.</li>
<li><code>dig</code> (or <code>nslookup</code> on Windows) shows you all of it: <code>+short</code> for the answer, <code>+trace</code> for the whole walk, <code>@server</code> to ask a given server.</li>
</ol>
`,headings:[{id:`ask-dns-yourself`,text:`Ask DNS Yourself`},{id:`the-four-servers-of-a-lookup`,text:`The Four Servers of a Lookup`},{id:`the-lookup-step-by-step`,text:`The Lookup, Step by Step`},{id:`caching-and-ttl`,text:`Caching and TTL`},{id:`record-types`,text:`Record Types`},{id:`what-dns-runs-on`,text:`What DNS Runs On`},{id:`common-dns-problems`,text:`Common DNS Problems`},{id:`dns-in-short`,text:`DNS in Short`}],parents:[],related:[{title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`,description:`What OAuth 2.0 and OpenID Connect really do, the four roles, the authorization code flow with PKCE step by step, access, refresh and ID tokens, which flow to pick for web, mobile, machines and TVs, and the mistakes that leak accounts.`,date:`2026-12-03`,urlPath:`/blog/web/oauth2-and-openid-connect-explained/`},{title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,description:`What a JWT is made of, how the signature is checked, which claims to validate, where to store tokens in a browser, access and refresh tokens, JWT vs session cookies, and the mistakes that turn tokens into security holes.`,date:`2026-12-01`,urlPath:`/blog/web/jwt-explained/`},{title:`Web Push Notifications Explained: How They Work and How to Send One`,description:`How web push notifications reach a user whose tab is closed, from the service worker, the permission prompt and the push subscription to VAPID keys, sending from a Node.js server, handling clicks and cleaning up expired subscriptions.`,date:`2026-11-29`,urlPath:`/blog/web/web-push-notifications-explained/`},{title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,description:`How browsers and CDNs decide whether to reuse a response, with Cache-Control, ETag, Last-Modified and 304 Not Modified. Plus the settings that work for HTML, versioned assets, APIs and private data.`,date:`2026-11-21`,urlPath:`/blog/web/http-caching-explained/`}],relatedPages:[{title:`TCP handshake visualizer`,description:`Watch a client and a server open a TCP connection with the three-way handshake, exchange data with sequence numbers, and close it with FIN and ACK.`,urlPath:`/visualizers/tcp-handshake/`},{title:`cURL Converter`,description:`Convert a curl command to JavaScript fetch, axios, Python requests or Go code, with headers, JSON bodies, forms, files and auth. Free, online, in your browser.`,urlPath:`/tools/curl-converter/`},{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}],youtubeId:`burb9cT9W9k`},learningPaths:[{slug:`full-stack`,name:`Full Stack Development`,href:`/blog/web/how-dns-works/`,stepNumber:38,stepCount:45,stageNumber:7,stageTitle:`Put Your App Online`,previous:{href:`/learning-paths/full-stack/forward-proxy-vs-reverse-proxy/`,title:`Forward Proxy vs Reverse Proxy, Explained Simply`},next:{href:`/learning-paths/full-stack/github-actions-explained-workflows-jobs-caches-and-secrets/`,title:`GitHub Actions Explained: Workflows, Jobs, Caches and Secrets`}},{slug:`devops`,name:`DevOps`,href:`/blog/web/how-dns-works/`,stepNumber:13,stepCount:44,stageNumber:3,stageTitle:`Networking Basics`,previous:{href:`/learning-paths/devops/what-happens-when-you-type-a-url/`,title:`What Happens When You Type a URL and Press Enter`},next:{href:`/learning-paths/devops/how-https-works/`,title:`How HTTPS Works: the TLS Handshake, Explained`}},{slug:`cyber-security`,name:`Cyber Security`,href:`/blog/web/how-dns-works/`,stepNumber:3,stepCount:32,stageNumber:1,stageTitle:`How Computers Talk to Each Other`,previous:{href:`/learning-paths/cyber-security/tcp-vs-udp/`,title:`TCP vs UDP, Explained Simply`},next:{href:`/learning-paths/cyber-security/forward-proxy-vs-reverse-proxy/`,title:`Forward Proxy vs Reverse Proxy, Explained Simply`}}]})})}));