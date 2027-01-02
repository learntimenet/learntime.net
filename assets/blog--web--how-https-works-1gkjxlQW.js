import{j as e,t}from"./LoaderHider-V1FelGKi.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DEn3X9F9.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`How HTTPS Works: the TLS Handshake, Explained`,description:`What the S in HTTPS really does. Encryption, integrity and certificates, the TLS 1.3 handshake step by step, how your browser decides to trust a site, and session keys, with commands you can run yourself.`,date:`2026-12-11`,urlPath:`/blog/web/how-https-works/`,html:`<p>Look at your address bar: most sites start with <code>https://</code>. With plain <code>http://</code>, everything you send travels as readable text. Anyone on the path, like the Wi-Fi in a coffee shop, your internet provider or a compromised router, can read your passwords and cookies, and can even change the page before it reaches you. HTTPS fixes that, and it does it in a few milliseconds before the first byte of the page moves.</p>
<h2 id="http-vs-https">HTTP vs HTTPS</h2>
<p>HTTPS is not a different protocol for web pages. It is the same HTTP, the same <code>GET /</code> and <code>200 OK</code>, carried inside an encrypted connection made by <strong>TLS</strong> (Transport Layer Security).</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>HTTP</th>
<th>HTTPS</th>
</tr>
</thead>
<tbody><tr>
<td>Default port</td>
<td><code>80</code></td>
<td><code>443</code></td>
</tr>
<tr>
<td>Can others read it?</td>
<td>Yes, it&#39;s plain text</td>
<td>No, it&#39;s encrypted</td>
</tr>
<tr>
<td>Can others change it?</td>
<td>Yes, without anyone noticing</td>
<td>Any change is detected</td>
</tr>
<tr>
<td>Who answers?</td>
<td>No proof</td>
<td>The server proves its name with a certificate</td>
</tr>
<tr>
<td>Browser address bar</td>
<td>&quot;Not secure&quot;</td>
<td>Normal, sometimes a lock icon</td>
</tr>
</tbody></table>
</div>
<p>You may still hear &quot;SSL&quot;. SSL was the older protocol that TLS replaced in 1999. Every SSL version is now broken and turned off, but the name stuck: people say &quot;SSL certificate&quot; when they mean a TLS certificate. Today, most connections use TLS 1.3 (from 2018) or TLS 1.2 (from 2008).</p>
<h2 id="what-tls-gives-you">What TLS Gives You</h2>
<p>TLS makes three promises:</p>
<ol>
<li><strong>Encryption.</strong> Only your browser and the server can read the data. Someone who records the traffic sees random-looking bytes.</li>
<li><strong>Integrity.</strong> Each piece of data carries a check value. If someone changes a single byte on the way, the other side notices and drops the connection.</li>
<li><strong>Authentication.</strong> The server proves it really is <code>example.com</code>, with a certificate. Without this, you could have a perfectly encrypted connection to an attacker.</li>
</ol>
<p>Notice what TLS does <em>not</em> hide: the IP address you connect to, and, in most connections today, the site name, sent in the clear so the server knows which certificate to show. The path, the headers and the page itself are encrypted.</p>
<h2 id="the-tls-1-3-handshake-step-by-step">The TLS 1.3 Handshake, Step by Step</h2>
<p>Before the browser sends <code>GET /</code>, it and the server agree on keys. This is the <strong>handshake</strong>. Here is what happens with TLS 1.3 when you open <code>https://example.com</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Browser                                      Server</span></span>
<span class="line"><span>   |  TCP connection to port 443               |</span></span>
<span class="line"><span>   |------------------------------------------>|</span></span>
<span class="line"><span>   |  ClientHello: versions, ciphers,          |</span></span>
<span class="line"><span>   |  key share                                |</span></span>
<span class="line"><span>   |------------------------------------------>|</span></span>
<span class="line"><span>   |  ServerHello: chosen cipher, key share    |</span></span>
<span class="line"><span>   |&#x3C;------------------------------------------|</span></span>
<span class="line"><span>   |  (encrypted from here)                    |</span></span>
<span class="line"><span>   |  Certificate, CertificateVerify, Finished |</span></span>
<span class="line"><span>   |&#x3C;------------------------------------------|</span></span>
<span class="line"><span>   |  Finished + GET /                         |</span></span>
<span class="line"><span>   |------------------------------------------>|</span></span>
<span class="line"><span>   |  200 OK + the page                        |</span></span>
<span class="line"><span>   |&#x3C;------------------------------------------|</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ol>
<li><strong>TCP connection.</strong> First comes an ordinary TCP connection to port 443 (see the <a href="/visualizers/tcp-handshake/">TCP handshake visualizer</a>). Newer HTTP/3 connections run over QUIC instead, which has TLS 1.3 built in, but the steps below are the same idea.</li>
<li><strong>ClientHello.</strong> The browser says which TLS versions and ciphers it supports, sends a random value, the site name (so one server can host many sites), and a <strong>key share</strong>: its half of a key exchange.</li>
<li><strong>ServerHello.</strong> The server picks a version and a cipher, and sends its own key share.</li>
<li><strong>The shared secret.</strong> From the two key shares, each side computes the same secret. The secret itself never crosses the network, so someone who records both key shares still can&#39;t work it out. This is the <strong>Diffie-Hellman</strong> key exchange (in practice, its elliptic curve version, ECDHE). From now on, everything is encrypted.</li>
<li><strong>Certificate and proof.</strong> The server sends its certificate, then a <strong>CertificateVerify</strong> message: a signature over the whole handshake, made with the private key that belongs to the certificate. Anyone can copy a certificate, since it&#39;s public, but only the real owner has the private key, so only they can make that signature.</li>
<li><strong>Finished.</strong> Both sides send a <code>Finished</code> message, a check value over everything exchanged so far. If an attacker changed any handshake message, say to force a weaker cipher, the values won&#39;t match and the connection stops.</li>
<li><strong>The request.</strong> The browser sends its <code>Finished</code> and its first request together. The page comes back encrypted.</li>
</ol>
<p>That&#39;s <strong>one round trip</strong> before the request goes out. TLS 1.2 needed two. And when you come back to a site you visited recently, TLS 1.3 can resume the old session, and can even send the first request in the very first message (&quot;0-RTT&quot;), with some limits because that early data can be replayed.</p>
<h2 id="certificates-and-trust">Certificates and Trust</h2>
<p>A certificate is a small signed document that says, roughly: &quot;the public key in here belongs to <code>example.com</code>, until March 2027, signed: some certificate authority&quot;. You can see it with <code>curl -v</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -v</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://example.com</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -o</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /dev/null</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>* Connected to example.com (203.0.113.10) port 443</span></span>
<span class="line"><span>* SSL connection using TLSv1.3 / TLS_AES_256_GCM_SHA384</span></span>
<span class="line"><span>* Server certificate:</span></span>
<span class="line"><span>*  subject: CN=example.com</span></span>
<span class="line"><span>*  start date: Dec  4 00:00:00 2026 GMT</span></span>
<span class="line"><span>*  expire date: Mar  4 23:59:59 2027 GMT</span></span>
<span class="line"><span>*  subjectAltName: host "example.com" matched cert's "example.com"</span></span>
<span class="line"><span>*  issuer: C=US; O=Example CA; CN=Example Issuing CA</span></span>
<span class="line"><span>*  SSL certificate verify ok.</span></span>
<span class="line"><span>> GET / HTTP/2</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The exact lines depend on your curl version and the TLS library it uses. For a closer look, <code>openssl s_client</code> prints the whole chain:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> s_client</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -connect</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com:443</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -servername</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> &#x3C;</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/dev/null</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h3 id="how-your-browser-decides-to-trust-it">How your browser decides to trust it</h3>
<p>A <strong>certificate authority</strong> (CA) is an organization that checks you control a domain, usually by asking you to put a token on the site or in a DNS record, then signs your certificate. Your browser and your operating system ship with a list of a few dozen to a few hundred trusted <strong>root CAs</strong>.</p>
<p>Root CAs rarely sign site certificates directly. Instead there&#39;s a <strong>chain</strong>:</p>
<ol>
<li>The site&#39;s certificate is signed by an <strong>intermediate CA</strong>.</li>
<li>The intermediate&#39;s certificate is signed by a <strong>root CA</strong>.</li>
<li>The root is in your device&#39;s trust store, so the chain ends there.</li>
</ol>
<p>The server sends its certificate and the intermediates; the browser checks each signature up to a root it trusts. It also checks that:</p>
<ul>
<li>the name you typed is in the certificate (in the <em>Subject Alternative Name</em> list);</li>
<li>the certificate hasn&#39;t expired and isn&#39;t used before its start date;</li>
<li>the certificate hasn&#39;t been revoked, when the browser can tell.</li>
</ul>
<p>If any check fails, you get the full-page warning, like &quot;Your connection is not private&quot;. Most of the time the cause is boring: an expired certificate, a missing intermediate on the server, or a certificate for <code>www.example.com</code> used on <code>example.com</code>.</p>
<h3 id="getting-a-certificate">Getting a certificate</h3>
<p>Services like Let&#39;s Encrypt give out certificates for free, through the ACME protocol, and tools like Certbot or your web server renew them automatically. Certificate lifetimes keep getting shorter, so automatic renewal is the way to go. Most hosting platforms and CDNs do all of this for you.</p>
<h2 id="two-kinds-of-keys">Two Kinds of Keys</h2>
<p>TLS uses two kinds of cryptography, each where it&#39;s best.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Public-key (asymmetric)</th>
<th>Symmetric</th>
</tr>
</thead>
<tbody><tr>
<td>Keys</td>
<td>A key pair: a public key and a private key</td>
<td>One shared secret key</td>
</tr>
<tr>
<td>Used for</td>
<td>Proving who you are, agreeing on a secret</td>
<td>Encrypting all the data</td>
</tr>
<tr>
<td>Speed</td>
<td>Slow</td>
<td>Very fast, often done in hardware</td>
</tr>
<tr>
<td>Examples</td>
<td>ECDHE (key exchange), RSA or ECDSA (signatures)</td>
<td>AES-GCM, ChaCha20-Poly1305</td>
</tr>
</tbody></table>
</div>
<p>So the handshake uses public-key cryptography once, to prove the server&#39;s identity and to agree on a secret. Both sides then derive <strong>session keys</strong> from that secret, and the rest of the connection uses fast symmetric encryption. That&#39;s why HTTPS barely slows down video calls or big downloads.</p>
<h3 id="forward-secrecy">Forward secrecy</h3>
<p>In TLS 1.3, the key shares are fresh for every connection and thrown away afterwards. So if someone records your traffic today and steals the server&#39;s private key next year, they still can&#39;t decrypt the old recordings: the private key was only used to sign, never to protect the session keys. This is called <strong>forward secrecy</strong>. Old TLS setups that used RSA key exchange didn&#39;t have it, which is one reason TLS 1.3 removed that option.</p>
<h2 id="common-mistakes">Common Mistakes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Mistake</th>
<th>What happens</th>
<th>Fix</th>
</tr>
</thead>
<tbody><tr>
<td>The certificate expires</td>
<td>Every visitor gets a warning</td>
<td>Automate renewal, and monitor the expiry date</td>
</tr>
<tr>
<td>The server doesn&#39;t send the intermediate</td>
<td>Works in some browsers, fails in curl or on phones</td>
<td>Serve the full chain (<code>fullchain.pem</code> with Let&#39;s Encrypt)</td>
</tr>
<tr>
<td>Mixed content</td>
<td>An HTTPS page loads a script over HTTP; the browser blocks it</td>
<td>Load every resource over <code>https://</code></td>
</tr>
<tr>
<td>Turning off checks to &quot;make it work&quot;</td>
<td><code>curl -k</code> or <code>verify=False</code> in code accepts any certificate</td>
<td>Fix the certificate or add the right CA, never skip verification</td>
</tr>
<tr>
<td>HTTP still reachable</td>
<td>The first visit can be intercepted before the redirect</td>
<td>Redirect to HTTPS and send <code>Strict-Transport-Security</code></td>
</tr>
</tbody></table>
</div>
<p>A good <code>Strict-Transport-Security</code> header tells the browser to use HTTPS for your site from now on, even if someone types <code>http://</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Strict-Transport-Security: max-age=31536000; includeSubDomains</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>HTTPS is HTTP sent inside a TLS connection, on port 443 by default.</li>
<li>TLS gives encryption, integrity and authentication.</li>
<li>In the TLS 1.3 handshake, both sides exchange key shares and compute the same secret without sending it, in one round trip.</li>
<li>The server proves its identity with a certificate, and a signature made with the matching private key.</li>
<li>Your browser trusts the certificate if a chain of signatures leads to a root CA it already knows, the name matches, and the dates are valid.</li>
<li>After the handshake, fast symmetric encryption with fresh session keys protects all the data, which also gives forward secrecy.</li>
</ol>
`,headings:[{id:`http-vs-https`,text:`HTTP vs HTTPS`},{id:`what-tls-gives-you`,text:`What TLS Gives You`},{id:`the-tls-1-3-handshake-step-by-step`,text:`The TLS 1.3 Handshake, Step by Step`},{id:`certificates-and-trust`,text:`Certificates and Trust`},{id:`two-kinds-of-keys`,text:`Two Kinds of Keys`},{id:`common-mistakes`,text:`Common Mistakes`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`How DNS Works, Explained Step by Step`,description:`How a name like example.com becomes an IP address. Resolvers, root servers, TLDs, authoritative name servers, caching and TTL, and the record types you'll meet, with a short video and dig commands you can run yourself.`,date:`2026-12-10`,urlPath:`/blog/web/how-dns-works/`},{title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`,description:`What OAuth 2.0 and OpenID Connect really do, the four roles, the authorization code flow with PKCE step by step, access, refresh and ID tokens, which flow to pick for web, mobile, machines and TVs, and the mistakes that leak accounts.`,date:`2026-12-03`,urlPath:`/blog/web/oauth2-and-openid-connect-explained/`},{title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,description:`What a JWT is made of, how the signature is checked, which claims to validate, where to store tokens in a browser, access and refresh tokens, JWT vs session cookies, and the mistakes that turn tokens into security holes.`,date:`2026-12-01`,urlPath:`/blog/web/jwt-explained/`},{title:`Web Push Notifications Explained: How They Work and How to Send One`,description:`How web push notifications reach a user whose tab is closed, from the service worker, the permission prompt and the push subscription to VAPID keys, sending from a Node.js server, handling clicks and cleaning up expired subscriptions.`,date:`2026-11-29`,urlPath:`/blog/web/web-push-notifications-explained/`}],relatedPages:[{title:`TCP handshake visualizer`,description:`Watch a client and a server open a TCP connection with the three-way handshake, exchange data with sequence numbers, and close it with FIN and ACK.`,urlPath:`/visualizers/tcp-handshake/`},{title:`Hash Generator`,description:`Generate MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text or files online for free, and check a file against its checksum. Runs in your browser.`,urlPath:`/tools/hash-generator/`},{title:`cURL Converter`,description:`Convert a curl command to JavaScript fetch, axios, Python requests or Go code, with headers, JSON bodies, forms, files and auth. Free, online, in your browser.`,urlPath:`/tools/curl-converter/`},{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}],youtubeId:`A-0GIndzAcY`},learningPaths:[{slug:`devops`,name:`DevOps`,href:`/blog/web/how-https-works/`,stepNumber:14,stepCount:44,stageNumber:3,stageTitle:`Networking Basics`,previous:{href:`/learning-paths/devops/how-dns-works/`,title:`How DNS Works, Explained Step by Step`},next:{href:`/learning-paths/devops/how-ssh-works/`,title:`How SSH Works, Explained Step by Step`}},{slug:`cyber-security`,name:`Cyber Security`,href:`/blog/web/how-https-works/`,stepNumber:12,stepCount:32,stageNumber:3,stageTitle:`Keep Data Secret`,previous:{href:`/learning-paths/cyber-security/hashing-vs-encryption-vs-encoding/`,title:`Hashing vs Encryption vs Encoding, Explained Simply`},next:{href:`/learning-paths/cyber-security/aws-encryption-and-secrets/`,title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`}}]})})}));