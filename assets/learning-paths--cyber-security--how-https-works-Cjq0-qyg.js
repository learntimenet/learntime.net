import{j as e,t}from"./LoaderHider-V1FelGKi.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-C4PjNpEx.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`cyber-security`,name:`Cyber Security`,description:`A step-by-step cyber security roadmap for beginners: networks, Linux, scripting, encryption, HTTPS, logins and access control, the OWASP Top 10, web attacks and their fixes, cloud security, incident response, certifications and interview questions.`,keywords:`cyber security roadmap, cybersecurity roadmap, learn cyber security, how to get into cyber security, cyber security for beginners, cyber security learning path, ethical hacking roadmap, soc analyst roadmap, web security basics, cyber security interview questions`,level:`Beginner`,added:`2027-01-02`,prerequisites:`None. You don't need to know how to program: you will read a little code on the way, and write small scripts.`,accentClassName:`bg-red-500`,stages:[{title:`How Computers Talk to Each Other`,description:`Most attacks travel over a network. Before you can spot strange traffic, you need to know what normal traffic looks like.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/cyber-security/what-happens-when-you-type-a-url/`,note:`Follow one page from the address bar to the screen. Every stop on the way (DNS, the connection, the server) is also a place to attack or defend.`,minutes:25,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`tcp-vs-udp`,href:`/blog/web/tcp-vs-udp/`,url:`/learning-paths/cyber-security/tcp-vs-udp/`,note:`Packets, IP addresses and ports. An open port is a door into a machine, so security work often starts by listing them.`,minutes:20,title:`TCP vs UDP, Explained Simply`,kind:`Article`},{id:`how-dns-works`,href:`/blog/web/how-dns-works/`,url:`/learning-paths/cyber-security/how-dns-works/`,note:`DNS turns a name into an address. Whoever can change that answer can send your visitors to a fake site.`,minutes:25,title:`How DNS Works, Explained Step by Step`,kind:`Article`},{id:`forward-proxy-vs-reverse-proxy`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,url:`/learning-paths/cyber-security/forward-proxy-vs-reverse-proxy/`,note:`Companies put a proxy between people and servers to filter and record traffic. Learn which side each kind protects.`,minutes:20,title:`Forward Proxy vs Reverse Proxy, Explained Simply`,kind:`Article`},{id:`computer-networks-quiz`,href:`/quiz/computer-networks/`,url:`/learning-paths/cyber-security/computer-networks-quiz/`,note:"Subnets, routes, NAT and `traceroute`. Reread the explanation of each question you miss: these ideas come back in every later stage.",minutes:10,title:`Computer Networks Quiz`,kind:`Quiz`}]},{title:`Linux and Small Scripts`,description:`Many servers run Linux, and so do many security tools. Get comfortable in a terminal, then let a script do the boring work.`,steps:[{id:`linux-command-line`,href:`/blog/cheatsheet/linux-command-line/`,url:`/learning-paths/cyber-security/linux-command-line/`,note:"Read it once, then keep it open. The `Searching` and `Networking` parts are the ones you will use most in security.",minutes:20,title:`Linux Command Line Cheat Sheet`,kind:`Cheat sheet`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/learning-paths/cyber-security/linux-playground/`,note:"A Linux terminal in your browser, where you can't break anything. Don't skip `Search a log`, `Protect a private key` and `Find the top visitor`: they are small versions of real security tasks.",minutes:60,title:`Linux Terminal Playground`,kind:`Playground`},{id:`linux-file-permissions-explained`,href:`/blog/essentials/linux-file-permissions-explained/`,url:`/learning-paths/cyber-security/linux-file-permissions-explained/`,note:"Who can read, change or run a file. Learn why `chmod 777` is a bad fix, and why attackers look for `setuid` files.",minutes:30,title:`Linux File Permissions Explained: chmod 755, 644 and More`,kind:`Article`},{id:`how-ssh-works`,href:`/blog/essentials/how-ssh-works/`,url:`/learning-paths/cyber-security/how-ssh-works/`,note:"The usual way to log in to a server. Look closely at the part on securing it: keys only, and no direct `root` login.",minutes:30,title:`How SSH Works, Explained Step by Step`,kind:`Article`},{id:`python-playground`,href:`/playgrounds/python/`,url:`/learning-paths/cyber-security/python-playground/`,note:"Python is a common choice for security scripts. `Count words` uses the same idea as counting the failed logins of each address.",minutes:60,title:`Python Playground`,kind:`Playground`}]},{title:`Keep Data Secret`,description:`Encryption hides data, and hashing proves it hasn't changed. Mixing them up is behind many password leaks.`,steps:[{id:`hashing-vs-encryption-vs-encoding`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,url:`/learning-paths/cyber-security/hashing-vs-encryption-vs-encoding/`,note:`Three words that people often confuse. Base64 protects nothing, and passwords must be hashed, never encrypted.`,minutes:25,title:`Hashing vs Encryption vs Encoding, Explained Simply`,kind:`Article`},{id:`how-https-works`,href:`/blog/web/how-https-works/`,url:`/learning-paths/cyber-security/how-https-works/`,note:`See how a browser and a server agree on a secret key in front of everybody, and what a certificate really proves.`,minutes:30,title:`How HTTPS Works: the TLS Handshake, Explained`,kind:`Article`},{id:`aws-encryption-and-secrets`,href:`/blog/aws/aws-encryption-and-secrets/`,url:`/learning-paths/cyber-security/aws-encryption-and-secrets/`,note:`The same ideas at work in a real cloud: keys you never see, data encrypted on disk, and a safe place for passwords.`,minutes:35,title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`,kind:`Article`}]},{title:`Logins and Access`,description:`Stealing a password is often easier than breaking into a server. Learn how apps check who you are, then what you are allowed to do.`,steps:[{id:`authentication-patterns`,href:`/blog/web/authentication-patterns/`,url:`/learning-paths/cyber-security/authentication-patterns/`,note:`Cookies, tokens, API keys, second factors and passkeys. For each one, ask what happens if somebody steals it.`,minutes:30,title:`7 Authentication Patterns Every Developer Should Know`,kind:`Article`},{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/learning-paths/cyber-security/jwt-explained/`,note:`Anyone can read a JWT; only the signature stops them from changing it. The common mistakes at the end are real bugs that testers look for.`,minutes:30,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,kind:`Article`},{id:`oauth2-and-openid-connect-explained`,href:`/blog/web/oauth2-and-openid-connect-explained/`,url:`/learning-paths/cyber-security/oauth2-and-openid-connect-explained/`,note:`What happens behind "Sign in with Google", and why the app never sees your password.`,minutes:35,title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`,kind:`Article`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/learning-paths/cyber-security/aws-iam-explained/`,note:`Give each person and each program only the rights they need. In the cloud, one policy that is too wide can open everything.`,minutes:35,title:`AWS IAM Explained: Users, Roles and Policies for Developers`,kind:`Article`}]},{title:`Web Attacks and Their Fixes`,description:`Learn each attack together with its fix. Only test systems you own or have written permission to test: without it, even a harmless scan can be illegal.`,steps:[{id:`the-owasp-top-10-explained-with-examples`,href:`#coming-soon-the-owasp-top-10-explained-with-examples`,url:`/learning-paths/cyber-security/the-owasp-top-10-explained-with-examples/`,note:`The best-known list of web security risks. It gives you the map, and the words that security teams use.`,minutes:45,title:`The OWASP Top 10, Explained With Examples`,kind:`Coming soon`,comingSoon:!0},{id:`sql-injection-and-prepared-statements`,href:`#coming-soon-sql-injection-and-prepared-statements`,url:`/learning-paths/cyber-security/sql-injection-and-prepared-statements/`,note:`A login field that answers with the whole table of users. See how it happens, and the one habit that prevents it.`,minutes:30,title:`SQL Injection and Prepared Statements`,kind:`Coming soon`,comingSoon:!0},{id:`xss-and-csrf-explained-two-attacks-on-your-visitors`,href:`#coming-soon-xss-and-csrf-explained-two-attacks-on-your-visitors`,url:`/learning-paths/cyber-security/xss-and-csrf-explained-two-attacks-on-your-visitors/`,note:`One runs the attacker's code in your page. The other sends a request in your visitor's name. They need different defenses.`,minutes:40,title:`XSS and CSRF Explained: Two Attacks on Your Visitors`,kind:`Coming soon`,comingSoon:!0},{id:`cors-explained`,href:`/blog/web/cors-explained/`,url:`/learning-paths/cyber-security/cors-explained/`,note:"The browser stops one site from reading the answers of another. Read `What CORS Does Not Do` carefully: many people think it protects the server.",minutes:25,title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,kind:`Article`},{id:`cyber-security-quiz`,href:`/quiz/cyber-security/`,url:`/learning-paths/cyber-security/cyber-security-quiz/`,note:`Phishing links, unsafe queries, a leaked key, ransomware. Say why each wrong answer is wrong before you read the explanation.`,minutes:10,title:`Cyber Security Quiz`,kind:`Quiz`},{id:`build-a-home-security-lab-practice-attacks-safely-and-legally`,href:`#coming-soon-build-a-home-security-lab-practice-attacks-safely-and-legally`,url:`/learning-paths/cyber-security/build-a-home-security-lab-practice-attacks-safely-and-legally/`,note:`Run an app that is weak on purpose, on a network cut off from the rest. You can attack it as much as you like, then fix it.`,minutes:90,title:`Build a Home Security Lab: Practice Attacks Safely and Legally`,kind:`Coming soon`,comingSoon:!0}]},{title:`Protect, Detect, Respond`,description:`No defense stops everything. Good teams make attacks harder, notice them early, and know what to do on a bad day.`,steps:[{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/cyber-security/rate-limiter/`,note:`A program can try thousands of passwords a minute. A limit per account and per address slows it down a lot.`,minutes:40,title:`Design a Rate Limiter for an API`,kind:`Article`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/cyber-security/git-playground/`,note:`Security work involves reading other people's code and its history. Learn commits and branches here, before the next step.`,minutes:45,title:`Git Playground`,kind:`Playground`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/cyber-security/gitleaks-explained/`,note:`Find passwords and keys left in a Git repository, including in old commits. If you find one, replace the key first and clean up after.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`},{id:`reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,href:`#coming-soon-reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,url:`/learning-paths/cyber-security/reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack/`,note:`A hundred failed logins, then one that works. Learn to see the story in the lines, and to tell a real alert from noise.`,minutes:45,title:`Reading Security Logs: What a SIEM Does and How to Spot an Attack`,kind:`Coming soon`,comingSoon:!0},{id:`incident-response-step-by-step-contain-remove-recover-learn`,href:`#coming-soon-incident-response-step-by-step-contain-remove-recover-learn`,url:`/learning-paths/cyber-security/incident-response-step-by-step-contain-remove-recover-learn/`,note:`Who to call, what to unplug and what to keep as evidence. Decide it before the attack, not during it.`,minutes:40,title:`Incident Response Step by Step: Contain, Remove, Recover, Learn`,kind:`Coming soon`,comingSoon:!0}]},{title:`Get Your First Security Job`,description:`Security is a family of jobs. Choose one to aim for, prove what you can do, and prepare to explain it simply.`,steps:[{id:`cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,href:`#coming-soon-cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,url:`/learning-paths/cyber-security/cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer/`,note:`One watches the alerts, one attacks with permission, one builds the defenses. Compare their days before you choose.`,minutes:25,title:`Cyber Security Jobs Compared: SOC Analyst, Penetration Tester, Security Engineer`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-certifications-for-beginners-which-one-to-choose`,href:`#coming-soon-cyber-security-certifications-for-beginners-which-one-to-choose`,url:`/learning-paths/cyber-security/cyber-security-certifications-for-beginners-which-one-to-choose/`,note:`A certificate can help your CV get read, but it doesn't replace practice. Check what the job ads near you ask for before you pay.`,minutes:25,title:`Cyber Security Certifications for Beginners: Which One to Choose`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-interview-questions-and-answers`,href:`#coming-soon-cyber-security-interview-questions-and-answers`,url:`/learning-paths/cyber-security/cyber-security-interview-questions-and-answers/`,note:`Expect to explain an attack and its fix in plain words, and to say what you would do first after an alert.`,minutes:60,title:`Cyber Security Interview Questions and Answers`,kind:`Coming soon`,comingSoon:!0},{id:`devops-interview-questions`,href:`/interview/devops/`,url:`/learning-paths/cyber-security/devops-interview-questions/`,note:`Security teams work with DevOps teams every day. Read the questions on secrets, supply chain attacks, logs and alerts.`,minutes:45,title:`DevOps interview questions`,kind:`Interview questions`}]}]},stepId:`how-https-works`,html:`<p>Look at your address bar: most sites start with <code>https://</code>. With plain <code>http://</code>, everything you send travels as readable text. Anyone on the path, like the Wi-Fi in a coffee shop, your internet provider or a compromised router, can read your passwords and cookies, and can even change the page before it reaches you. HTTPS fixes that, and it does it in a few milliseconds before the first byte of the page moves.</p>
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
`,headings:[{id:`http-vs-https`,text:`HTTP vs HTTPS`},{id:`what-tls-gives-you`,text:`What TLS Gives You`},{id:`the-tls-1-3-handshake-step-by-step`,text:`The TLS 1.3 Handshake, Step by Step`},{id:`certificates-and-trust`,text:`Certificates and Trust`},{id:`two-kinds-of-keys`,text:`Two Kinds of Keys`},{id:`common-mistakes`,text:`Common Mistakes`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/web/how-https-works/`,date:`2026-12-11`}})})}));