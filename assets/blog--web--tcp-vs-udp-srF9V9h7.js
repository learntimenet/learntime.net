import{j as e,t}from"./LoaderHider-BLLmzri8.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-BRVIPYL5.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`TCP vs UDP, Explained Simply`,description:`What TCP and UDP are, how the TCP three-way handshake, acknowledgments and retransmission work, why UDP is faster, and which one to pick for web pages, APIs, DNS, video calls and games, with commands you can run yourself.`,date:`2026-12-12`,urlPath:`/blog/web/tcp-vs-udp/`,html:`<p>When you load a page, join a video call or play an online game, your data is cut into small pieces and sent across many networks. Something has to decide what happens when a piece gets lost or arrives late. That job belongs to the two main transport protocols of the internet: <strong>TCP</strong> (Transmission Control Protocol) and <strong>UDP</strong> (User Datagram Protocol). TCP makes sure everything arrives, in order. UDP sends and hopes for the best. Both are useful, and knowing the difference explains a lot about how the web, DNS and real-time apps behave.</p>
<h2 id="the-short-answer">The Short Answer</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>TCP</th>
<th>UDP</th>
</tr>
</thead>
<tbody><tr>
<td>Connection</td>
<td>Yes, opened with a three-way handshake</td>
<td>No, each packet goes alone</td>
</tr>
<tr>
<td>Lost data</td>
<td>Detected and sent again</td>
<td>Stays lost, nobody is told</td>
</tr>
<tr>
<td>Order</td>
<td>Bytes arrive in the order they were sent</td>
<td>Packets can arrive in any order</td>
</tr>
<tr>
<td>Speed</td>
<td>Slower start, more overhead</td>
<td>No setup, very little overhead</td>
</tr>
<tr>
<td>Header size</td>
<td>20 to 60 bytes</td>
<td>8 bytes</td>
</tr>
<tr>
<td>Traffic control</td>
<td>Slows down when the receiver or network is busy</td>
<td>Sends as fast as the program wants</td>
</tr>
<tr>
<td>Typical uses</td>
<td>Web pages, APIs, email, SSH, file transfer, databases</td>
<td>DNS, video calls, online games, live streams, QUIC</td>
</tr>
</tbody></table>
</div>
<h2 id="packets-ip-and-ports">Packets, IP and Ports</h2>
<p>Data on the internet travels in <strong>packets</strong>: small chunks, most often up to about 1,500 bytes. The <strong>IP</strong> protocol (Internet Protocol) carries each packet from one IP address to another, hop by hop, through routers. But IP makes no promises. A packet can be dropped by a busy router, arrive twice, or overtake an earlier packet on a faster path.</p>
<p>TCP and UDP sit on top of IP. Both add <strong>ports</strong>: numbers from 0 to 65535 that say which program on the machine the data is for. A server at <code>203.0.113.10</code> can run a web server on port <code>443</code> and a DNS server on port <code>53</code> at the same time, and the port tells the operating system who gets each packet.</p>
<p>You can see a TCP connection being opened with <code>curl -v</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -v</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> http://example.com</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># * Connected to example.com (203.0.113.10) port 80</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># > GET / HTTP/1.1</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># > Host: example.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>&quot;Connected&quot; means the TCP handshake is done, before a single byte of HTTP was sent. Then TCP adds the reliability that IP lacks, while UDP adds almost nothing.</p>
<h2 id="how-tcp-works">How TCP Works</h2>
<h3 id="the-three-way-handshake">The Three-Way Handshake</h3>
<p>Before any data moves, the two sides open a <strong>connection</strong>:</p>
<ol>
<li>The client sends a <strong>SYN</strong> (synchronize), with a random starting number for its bytes.</li>
<li>The server answers with a <strong>SYN-ACK</strong>: it acknowledges the client&#39;s number and sends its own.</li>
<li>The client sends an <strong>ACK</strong>. The connection is open.</li>
</ol>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Client                          Server</span></span>
<span class="line"><span>  | ---------- SYN ------------>  |</span></span>
<span class="line"><span>  | &#x3C;-------- SYN-ACK ----------  |</span></span>
<span class="line"><span>  | ---------- ACK ------------>  |</span></span>
<span class="line"><span>  | ---- GET / (bytes 1-500) -->  |</span></span>
<span class="line"><span>  | &#x3C;-------- ACK 501 ----------  |</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>This costs one round trip before the first byte of data. If the server is 50 ms away, the page can&#39;t start loading before 50 ms have passed, and HTTPS adds its own TLS handshake on top. You can step through it in the <a href="/visualizers/tcp-handshake/">TCP handshake visualizer</a>.</p>
<h3 id="acknowledgments-and-retransmission">Acknowledgments and Retransmission</h3>
<p>Every byte TCP sends has a <strong>sequence number</strong>. The receiver answers with an <strong>acknowledgment</strong> (ACK) that says which byte it expects next: <code>ACK 501</code> means &quot;I have everything up to byte 500, send 501 next&quot;.</p>
<p>If the sender gets no ACK within a short timeout, or sees the same ACK several times in a row, it knows a piece was lost and sends it again. The receiver also puts out-of-order pieces back in the right order. The program reading from the connection only ever sees a clean, ordered stream of bytes, with no gaps.</p>
<h3 id="flow-and-congestion-control">Flow and Congestion Control</h3>
<p>TCP also watches how fast it can go:</p>
<ul>
<li><strong>Flow control</strong>: the receiver says how much room it has left in its buffer, so a fast sender doesn&#39;t drown a slow receiver.</li>
<li><strong>Congestion control</strong>: when packets start getting lost, TCP assumes the network is overloaded and slows down, then speeds up again little by little. This is a big part of why the internet doesn&#39;t collapse when everyone streams at once.</li>
</ul>
<p>The connection ends with its own exchange of <code>FIN</code> and <code>ACK</code> packets, so both sides know all the data arrived.</p>
<h2 id="how-udp-works">How UDP Works</h2>
<p>UDP skips all of that. There is no handshake and no connection. A program just sends a <strong>datagram</strong>: one packet with a source port, a destination port, a length and a checksum. That&#39;s the whole 8-byte header.</p>
<ul>
<li>No sequence numbers, so no ordering.</li>
<li>No acknowledgments, so no resending. If a datagram is lost, it stays lost, and the sender never hears about it.</li>
<li>No congestion control in UDP itself: the program decides how fast to send.</li>
</ul>
<p>That sounds like a bad deal, but it means <strong>no setup delay and no waiting for lost data</strong>. The program gets each packet the moment it arrives, and decides for itself what to do about the missing ones.</p>
<p>You use UDP every day through DNS. A lookup is usually one small question and one small answer:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">dig</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># ;; ANSWER SECTION:</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># example.com.   3600   IN   A   203.0.113.10</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># ;; Query time: 12 msec</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># ;; SERVER: 192.0.2.53#53(192.0.2.53) (UDP)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The last line shows the answer came from port <code>53</code>, over UDP. Opening a TCP connection first would add a round trip to a request that fits in one packet. If the reply is lost, the resolver simply asks again after a moment. DNS does switch to TCP for answers too big for one UDP packet, and for copying whole zones between servers. To learn what the lookup does, read <a href="/blog/web/how-dns-works/">How DNS Works</a>.</p>
<h2 id="when-to-use-tcp-and-when-to-use-udp">When to Use TCP and When to Use UDP</h2>
<p>Use <strong>TCP</strong> when every byte must arrive, in order:</p>
<ul>
<li><strong>Web pages and APIs</strong> over HTTP/1.1 and HTTP/2. A missing byte in a JSON response or a JavaScript file breaks it.</li>
<li><strong>Email</strong> (SMTP, IMAP), <strong>SSH</strong>, <strong>file downloads</strong>.</li>
<li><strong>Database connections</strong>, like PostgreSQL on port <code>5432</code> or MySQL on <code>3306</code>.</li>
</ul>
<p>Use <strong>UDP</strong> when getting data <em>fast</em> matters more than getting <em>all</em> of it:</p>
<ul>
<li><strong>Video and voice calls.</strong> A frame that arrives 300 ms late is useless: better to skip it and show the next one than to freeze while TCP resends it.</li>
<li><strong>Online games.</strong> The newest position of a player matters; an old one doesn&#39;t.</li>
<li><strong>Live streaming</strong>, <strong>DNS</strong>, and discovery protocols like DHCP that send to many machines at once (TCP can only talk to one).</li>
</ul>
<p>Most of the time you don&#39;t pick directly. You pick a protocol, like HTTP or WebRTC, and it picks TCP or UDP for you.</p>
<h3 id="udp-plus-your-own-reliability-quic-and-http-3">UDP Plus Your Own Reliability: QUIC and HTTP/3</h3>
<p>Some apps want UDP&#39;s speed <em>and</em> some of TCP&#39;s guarantees. They build the parts they need on top of UDP. The best-known example is <strong>QUIC</strong>, the protocol under <strong>HTTP/3</strong>. QUIC runs on UDP port <code>443</code> and adds its own acknowledgments, retransmission, congestion control and encryption. It combines the connection and TLS handshakes into one round trip, and a lost packet only delays the stream it belongs to, not every other file on the page. Most major browsers and many large sites use HTTP/3 today, and fall back to TCP when UDP is blocked.</p>
<h2 id="common-misconceptions">Common Misconceptions</h2>
<ul>
<li><strong>&quot;UDP is unreliable, so it&#39;s bad.&quot;</strong> UDP is <em>simple</em>, not bad. Leaving reliability to the program is exactly what real-time apps want.</li>
<li><strong>&quot;TCP guarantees delivery.&quot;</strong> TCP guarantees that you&#39;ll get the bytes in order <em>or</em> an error. If the network is down, the connection eventually fails.</li>
<li><strong>&quot;UDP is always faster.&quot;</strong> UDP has less overhead, but on a clean network a warm TCP connection moves bulk data just as fast. The real win of UDP is not waiting for lost packets and handshakes.</li>
<li><strong>&quot;A port belongs to one protocol.&quot;</strong> TCP port <code>53</code> and UDP port <code>53</code> are two different ports. A server can listen on both, as DNS servers do.</li>
</ul>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>TCP and UDP both run on top of IP and use ports to deliver data to the right program.</li>
<li>TCP opens a connection with a three-way handshake: SYN, SYN-ACK, ACK.</li>
<li>TCP numbers every byte, acknowledges it, resends what is lost and delivers it in order.</li>
<li>TCP slows down when the receiver or the network is busy.</li>
<li>UDP has no connection, no ordering and no resending, and only an 8-byte header.</li>
<li>Use TCP for web pages, APIs, email, SSH, files and databases.</li>
<li>Use UDP for DNS, video calls, games and live streams, where late data is worthless.</li>
<li>QUIC and HTTP/3 build reliability on top of UDP to load pages faster.</li>
</ol>
`,headings:[{id:`the-short-answer`,text:`The Short Answer`},{id:`packets-ip-and-ports`,text:`Packets, IP and Ports`},{id:`how-tcp-works`,text:`How TCP Works`},{id:`how-udp-works`,text:`How UDP Works`},{id:`when-to-use-tcp-and-when-to-use-udp`,text:`When to Use TCP and When to Use UDP`},{id:`common-misconceptions`,text:`Common Misconceptions`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`How HTTPS Works: the TLS Handshake, Explained`,description:`What the S in HTTPS really does. Encryption, integrity and certificates, the TLS 1.3 handshake step by step, how your browser decides to trust a site, and session keys, with commands you can run yourself.`,date:`2026-12-11`,urlPath:`/blog/web/how-https-works/`},{title:`How DNS Works, Explained Step by Step`,description:`How a name like example.com becomes an IP address. Resolvers, root servers, TLDs, authoritative name servers, caching and TTL, and the record types you'll meet, with a short video and dig commands you can run yourself.`,date:`2026-12-10`,urlPath:`/blog/web/how-dns-works/`},{title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`,description:`What OAuth 2.0 and OpenID Connect really do, the four roles, the authorization code flow with PKCE step by step, access, refresh and ID tokens, which flow to pick for web, mobile, machines and TVs, and the mistakes that leak accounts.`,date:`2026-12-03`,urlPath:`/blog/web/oauth2-and-openid-connect-explained/`},{title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,description:`What a JWT is made of, how the signature is checked, which claims to validate, where to store tokens in a browser, access and refresh tokens, JWT vs session cookies, and the mistakes that turn tokens into security holes.`,date:`2026-12-01`,urlPath:`/blog/web/jwt-explained/`}],relatedPages:[{title:`TCP handshake visualizer`,description:`Watch a client and a server open a TCP connection with the three-way handshake, exchange data with sequence numbers, and close it with FIN and ACK.`,urlPath:`/visualizers/tcp-handshake/`},{title:`CIDR Calculator`,description:`Free online CIDR and subnet calculator: type an IPv4 address like 192.168.1.0/24 and get the network, broadcast, mask, host range and number of hosts, in binary too. Check if an IP is in a subnet, and split it. In your browser.`,urlPath:`/tools/cidr-calculator/`},{title:`Linux Commands Quiz`,description:`How well do you know the Linux command line? Test yourself on permissions, redirects, pipes, grep, find, and processes.`,urlPath:`/quiz/linux/`},{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}],youtubeId:`g3ikutMB6io`},learningPaths:[{slug:`cyber-security`,name:`Cyber Security`,href:`/blog/web/tcp-vs-udp/`,stepNumber:2,stepCount:32,stageNumber:1,stageTitle:`How Computers Talk to Each Other`,previous:{href:`/learning-paths/cyber-security/what-happens-when-you-type-a-url/`,title:`What Happens When You Type a URL and Press Enter`},next:{href:`/learning-paths/cyber-security/how-dns-works/`,title:`How DNS Works, Explained Step by Step`}}]})})}));