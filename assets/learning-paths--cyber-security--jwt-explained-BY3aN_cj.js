import{j as e,t}from"./LoaderHider-V1FelGKi.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-C4PjNpEx.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`cyber-security`,name:`Cyber Security`,description:`A step-by-step cyber security roadmap for beginners: networks, Linux, scripting, encryption, HTTPS, logins and access control, the OWASP Top 10, web attacks and their fixes, cloud security, incident response, certifications and interview questions.`,keywords:`cyber security roadmap, cybersecurity roadmap, learn cyber security, how to get into cyber security, cyber security for beginners, cyber security learning path, ethical hacking roadmap, soc analyst roadmap, web security basics, cyber security interview questions`,level:`Beginner`,added:`2027-01-02`,prerequisites:`None. You don't need to know how to program: you will read a little code on the way, and write small scripts.`,accentClassName:`bg-red-500`,stages:[{title:`How Computers Talk to Each Other`,description:`Most attacks travel over a network. Before you can spot strange traffic, you need to know what normal traffic looks like.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/cyber-security/what-happens-when-you-type-a-url/`,note:`Follow one page from the address bar to the screen. Every stop on the way (DNS, the connection, the server) is also a place to attack or defend.`,minutes:25,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`tcp-vs-udp`,href:`/blog/web/tcp-vs-udp/`,url:`/learning-paths/cyber-security/tcp-vs-udp/`,note:`Packets, IP addresses and ports. An open port is a door into a machine, so security work often starts by listing them.`,minutes:20,title:`TCP vs UDP, Explained Simply`,kind:`Article`},{id:`how-dns-works`,href:`/blog/web/how-dns-works/`,url:`/learning-paths/cyber-security/how-dns-works/`,note:`DNS turns a name into an address. Whoever can change that answer can send your visitors to a fake site.`,minutes:25,title:`How DNS Works, Explained Step by Step`,kind:`Article`},{id:`forward-proxy-vs-reverse-proxy`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,url:`/learning-paths/cyber-security/forward-proxy-vs-reverse-proxy/`,note:`Companies put a proxy between people and servers to filter and record traffic. Learn which side each kind protects.`,minutes:20,title:`Forward Proxy vs Reverse Proxy, Explained Simply`,kind:`Article`},{id:`computer-networks-quiz`,href:`/quiz/computer-networks/`,url:`/learning-paths/cyber-security/computer-networks-quiz/`,note:"Subnets, routes, NAT and `traceroute`. Reread the explanation of each question you miss: these ideas come back in every later stage.",minutes:10,title:`Computer Networks Quiz`,kind:`Quiz`}]},{title:`Linux and Small Scripts`,description:`Many servers run Linux, and so do many security tools. Get comfortable in a terminal, then let a script do the boring work.`,steps:[{id:`linux-command-line`,href:`/blog/cheatsheet/linux-command-line/`,url:`/learning-paths/cyber-security/linux-command-line/`,note:"Read it once, then keep it open. The `Searching` and `Networking` parts are the ones you will use most in security.",minutes:20,title:`Linux Command Line Cheat Sheet`,kind:`Cheat sheet`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/learning-paths/cyber-security/linux-playground/`,note:"A Linux terminal in your browser, where you can't break anything. Don't skip `Search a log`, `Protect a private key` and `Find the top visitor`: they are small versions of real security tasks.",minutes:60,title:`Linux Terminal Playground`,kind:`Playground`},{id:`linux-file-permissions-explained`,href:`/blog/essentials/linux-file-permissions-explained/`,url:`/learning-paths/cyber-security/linux-file-permissions-explained/`,note:"Who can read, change or run a file. Learn why `chmod 777` is a bad fix, and why attackers look for `setuid` files.",minutes:30,title:`Linux File Permissions Explained: chmod 755, 644 and More`,kind:`Article`},{id:`how-ssh-works`,href:`/blog/essentials/how-ssh-works/`,url:`/learning-paths/cyber-security/how-ssh-works/`,note:"The usual way to log in to a server. Look closely at the part on securing it: keys only, and no direct `root` login.",minutes:30,title:`How SSH Works, Explained Step by Step`,kind:`Article`},{id:`python-playground`,href:`/playgrounds/python/`,url:`/learning-paths/cyber-security/python-playground/`,note:"Python is a common choice for security scripts. `Count words` uses the same idea as counting the failed logins of each address.",minutes:60,title:`Python Playground`,kind:`Playground`}]},{title:`Keep Data Secret`,description:`Encryption hides data, and hashing proves it hasn't changed. Mixing them up is behind many password leaks.`,steps:[{id:`hashing-vs-encryption-vs-encoding`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,url:`/learning-paths/cyber-security/hashing-vs-encryption-vs-encoding/`,note:`Three words that people often confuse. Base64 protects nothing, and passwords must be hashed, never encrypted.`,minutes:25,title:`Hashing vs Encryption vs Encoding, Explained Simply`,kind:`Article`},{id:`how-https-works`,href:`/blog/web/how-https-works/`,url:`/learning-paths/cyber-security/how-https-works/`,note:`See how a browser and a server agree on a secret key in front of everybody, and what a certificate really proves.`,minutes:30,title:`How HTTPS Works: the TLS Handshake, Explained`,kind:`Article`},{id:`aws-encryption-and-secrets`,href:`/blog/aws/aws-encryption-and-secrets/`,url:`/learning-paths/cyber-security/aws-encryption-and-secrets/`,note:`The same ideas at work in a real cloud: keys you never see, data encrypted on disk, and a safe place for passwords.`,minutes:35,title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`,kind:`Article`}]},{title:`Logins and Access`,description:`Stealing a password is often easier than breaking into a server. Learn how apps check who you are, then what you are allowed to do.`,steps:[{id:`authentication-patterns`,href:`/blog/web/authentication-patterns/`,url:`/learning-paths/cyber-security/authentication-patterns/`,note:`Cookies, tokens, API keys, second factors and passkeys. For each one, ask what happens if somebody steals it.`,minutes:30,title:`7 Authentication Patterns Every Developer Should Know`,kind:`Article`},{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/learning-paths/cyber-security/jwt-explained/`,note:`Anyone can read a JWT; only the signature stops them from changing it. The common mistakes at the end are real bugs that testers look for.`,minutes:30,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,kind:`Article`},{id:`oauth2-and-openid-connect-explained`,href:`/blog/web/oauth2-and-openid-connect-explained/`,url:`/learning-paths/cyber-security/oauth2-and-openid-connect-explained/`,note:`What happens behind "Sign in with Google", and why the app never sees your password.`,minutes:35,title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`,kind:`Article`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/learning-paths/cyber-security/aws-iam-explained/`,note:`Give each person and each program only the rights they need. In the cloud, one policy that is too wide can open everything.`,minutes:35,title:`AWS IAM Explained: Users, Roles and Policies for Developers`,kind:`Article`}]},{title:`Web Attacks and Their Fixes`,description:`Learn each attack together with its fix. Only test systems you own or have written permission to test: without it, even a harmless scan can be illegal.`,steps:[{id:`the-owasp-top-10-explained-with-examples`,href:`#coming-soon-the-owasp-top-10-explained-with-examples`,url:`/learning-paths/cyber-security/the-owasp-top-10-explained-with-examples/`,note:`The best-known list of web security risks. It gives you the map, and the words that security teams use.`,minutes:45,title:`The OWASP Top 10, Explained With Examples`,kind:`Coming soon`,comingSoon:!0},{id:`sql-injection-and-prepared-statements`,href:`#coming-soon-sql-injection-and-prepared-statements`,url:`/learning-paths/cyber-security/sql-injection-and-prepared-statements/`,note:`A login field that answers with the whole table of users. See how it happens, and the one habit that prevents it.`,minutes:30,title:`SQL Injection and Prepared Statements`,kind:`Coming soon`,comingSoon:!0},{id:`xss-and-csrf-explained-two-attacks-on-your-visitors`,href:`#coming-soon-xss-and-csrf-explained-two-attacks-on-your-visitors`,url:`/learning-paths/cyber-security/xss-and-csrf-explained-two-attacks-on-your-visitors/`,note:`One runs the attacker's code in your page. The other sends a request in your visitor's name. They need different defenses.`,minutes:40,title:`XSS and CSRF Explained: Two Attacks on Your Visitors`,kind:`Coming soon`,comingSoon:!0},{id:`cors-explained`,href:`/blog/web/cors-explained/`,url:`/learning-paths/cyber-security/cors-explained/`,note:"The browser stops one site from reading the answers of another. Read `What CORS Does Not Do` carefully: many people think it protects the server.",minutes:25,title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,kind:`Article`},{id:`cyber-security-quiz`,href:`/quiz/cyber-security/`,url:`/learning-paths/cyber-security/cyber-security-quiz/`,note:`Phishing links, unsafe queries, a leaked key, ransomware. Say why each wrong answer is wrong before you read the explanation.`,minutes:10,title:`Cyber Security Quiz`,kind:`Quiz`},{id:`build-a-home-security-lab-practice-attacks-safely-and-legally`,href:`#coming-soon-build-a-home-security-lab-practice-attacks-safely-and-legally`,url:`/learning-paths/cyber-security/build-a-home-security-lab-practice-attacks-safely-and-legally/`,note:`Run an app that is weak on purpose, on a network cut off from the rest. You can attack it as much as you like, then fix it.`,minutes:90,title:`Build a Home Security Lab: Practice Attacks Safely and Legally`,kind:`Coming soon`,comingSoon:!0}]},{title:`Protect, Detect, Respond`,description:`No defense stops everything. Good teams make attacks harder, notice them early, and know what to do on a bad day.`,steps:[{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/cyber-security/rate-limiter/`,note:`A program can try thousands of passwords a minute. A limit per account and per address slows it down a lot.`,minutes:40,title:`Design a Rate Limiter for an API`,kind:`Article`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/cyber-security/git-playground/`,note:`Security work involves reading other people's code and its history. Learn commits and branches here, before the next step.`,minutes:45,title:`Git Playground`,kind:`Playground`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/cyber-security/gitleaks-explained/`,note:`Find passwords and keys left in a Git repository, including in old commits. If you find one, replace the key first and clean up after.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`},{id:`reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,href:`#coming-soon-reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,url:`/learning-paths/cyber-security/reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack/`,note:`A hundred failed logins, then one that works. Learn to see the story in the lines, and to tell a real alert from noise.`,minutes:45,title:`Reading Security Logs: What a SIEM Does and How to Spot an Attack`,kind:`Coming soon`,comingSoon:!0},{id:`incident-response-step-by-step-contain-remove-recover-learn`,href:`#coming-soon-incident-response-step-by-step-contain-remove-recover-learn`,url:`/learning-paths/cyber-security/incident-response-step-by-step-contain-remove-recover-learn/`,note:`Who to call, what to unplug and what to keep as evidence. Decide it before the attack, not during it.`,minutes:40,title:`Incident Response Step by Step: Contain, Remove, Recover, Learn`,kind:`Coming soon`,comingSoon:!0}]},{title:`Get Your First Security Job`,description:`Security is a family of jobs. Choose one to aim for, prove what you can do, and prepare to explain it simply.`,steps:[{id:`cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,href:`#coming-soon-cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,url:`/learning-paths/cyber-security/cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer/`,note:`One watches the alerts, one attacks with permission, one builds the defenses. Compare their days before you choose.`,minutes:25,title:`Cyber Security Jobs Compared: SOC Analyst, Penetration Tester, Security Engineer`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-certifications-for-beginners-which-one-to-choose`,href:`#coming-soon-cyber-security-certifications-for-beginners-which-one-to-choose`,url:`/learning-paths/cyber-security/cyber-security-certifications-for-beginners-which-one-to-choose/`,note:`A certificate can help your CV get read, but it doesn't replace practice. Check what the job ads near you ask for before you pay.`,minutes:25,title:`Cyber Security Certifications for Beginners: Which One to Choose`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-interview-questions-and-answers`,href:`#coming-soon-cyber-security-interview-questions-and-answers`,url:`/learning-paths/cyber-security/cyber-security-interview-questions-and-answers/`,note:`Expect to explain an attack and its fix in plain words, and to say what you would do first after an alert.`,minutes:60,title:`Cyber Security Interview Questions and Answers`,kind:`Coming soon`,comingSoon:!0},{id:`devops-interview-questions`,href:`/interview/devops/`,url:`/learning-paths/cyber-security/devops-interview-questions/`,note:`Security teams work with DevOps teams every day. Read the questions on secrets, supply chain attacks, logs and alerts.`,minutes:45,title:`DevOps interview questions`,kind:`Interview questions`}]}]},stepId:`jwt-explained`,html:`<p>You log in to an app, and every request after that carries a header like this:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0MiIsIm5hbWUiOiJBZGEiLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3OTYwODMyMDAsImV4cCI6MTc5NjA4NDEwMH0.fhxvWk-bJyHw_H62ZAv4wwYoMks7Z7WAvv42GO6YTIk</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>That long string is a <strong>JWT</strong> (JSON Web Token, said &quot;jot&quot;). It tells the server who you are, and the server can trust it without looking anything up. Here&#39;s how that works, and where it goes wrong.</p>
<h2 id="the-three-parts">The Three Parts</h2>
<p>A JWT is three Base64URL strings joined by dots: <code>header.payload.signature</code>. Decode the first two and you get plain JSON. Paste the token above into the <a href="/tools/jwt-decoder/">JWT decoder</a> to see it.</p>
<p><strong>Header</strong>: how the token is signed.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{ </span><span style="color:#116329;--shiki-dark:#7EE787">"alg"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"HS256"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"typ"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"JWT"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Payload</strong>: the <strong>claims</strong>, the facts the token states.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "sub"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "name"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Ada"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "role"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "iat"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796083200</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "exp"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796084100</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Signature</strong>: the header and payload, signed with a key only the issuer has. For <code>HS256</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>HMACSHA256(base64url(header) + "." + base64url(payload), secret)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The most important thing to know: <strong>the payload is encoded, not encrypted.</strong> Anyone holding the token can read it. Never put passwords, card numbers or other secrets in a JWT. The signature doesn&#39;t hide anything: it proves nobody changed it.</p>
<h2 id="standard-claims">Standard Claims</h2>
<p>The JWT standard (RFC 7519) reserves a few short claim names. Most libraries check some of them for you, if you set them up.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Claim</th>
<th>Name</th>
<th>Means</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>iss</code></td>
<td>Issuer</td>
<td>Who created the token</td>
<td><code>https://auth.example.com</code></td>
</tr>
<tr>
<td><code>sub</code></td>
<td>Subject</td>
<td>Who the token is about, usually a user ID</td>
<td><code>42</code></td>
</tr>
<tr>
<td><code>aud</code></td>
<td>Audience</td>
<td>Which API the token is meant for</td>
<td><code>orders-api</code></td>
</tr>
<tr>
<td><code>exp</code></td>
<td>Expiration</td>
<td>Reject after this time (seconds since 1970)</td>
<td><code>1796084100</code></td>
</tr>
<tr>
<td><code>iat</code></td>
<td>Issued at</td>
<td>When it was created</td>
<td><code>1796083200</code></td>
</tr>
<tr>
<td><code>nbf</code></td>
<td>Not before</td>
<td>Reject before this time</td>
<td><code>1796083200</code></td>
</tr>
<tr>
<td><code>jti</code></td>
<td>JWT ID</td>
<td>A unique ID, handy for blocklists</td>
<td><code>a1b2c3</code></td>
</tr>
</tbody></table>
</div>
<p>Everything else, like <code>role</code> or <code>name</code>, is a custom claim. Keep them few: the token travels with every request.</p>
<h2 id="how-the-server-checks-a-token">How the Server Checks a Token</h2>
<p>When a request arrives with <code>Authorization: Bearer &lt;token&gt;</code>, the server:</p>
<ol>
<li>Splits the token into its three parts.</li>
<li>Recomputes the signature with the key it trusts, using the algorithm <strong>it expects</strong>, not whatever the header says.</li>
<li>Rejects the token if the signatures don&#39;t match.</li>
<li>Checks <code>exp</code> (and <code>nbf</code>), allowing a few seconds of clock skew.</li>
<li>Checks <code>iss</code> and <code>aud</code>, so a token made for another app or API is refused.</li>
<li>Only then reads <code>sub</code> and <code>role</code> to decide what the caller may do.</li>
</ol>
<p>No database call, no shared session store. That&#39;s the whole appeal: any server that has the key can check any token on its own.</p>
<h2 id="hs256-vs-rs256">HS256 vs RS256</h2>
<p>The algorithm decides who can <strong>create</strong> tokens and who can <strong>check</strong> them.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Algorithm</th>
<th>Key</th>
<th>Who can sign</th>
<th>Who can verify</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td><code>HS256</code></td>
<td>One shared secret</td>
<td>Anyone with secret</td>
<td>Anyone with secret</td>
<td>One service that issues and checks tokens</td>
</tr>
<tr>
<td><code>RS256</code> / <code>ES256</code></td>
<td>Private key + public key</td>
<td>Only the private key</td>
<td>Anyone with the public key</td>
<td>An auth server and many APIs</td>
</tr>
</tbody></table>
</div>
<p>With <code>HS256</code>, every service that checks tokens could also forge them. With <code>RS256</code> or <code>ES256</code>, the auth server keeps the private key, and APIs download the public keys from a <strong>JWKS</strong> URL (like <code>https://auth.example.com/.well-known/jwks.json</code>). The header&#39;s <code>kid</code> says which key signed the token, so keys can be rotated. Identity providers like Keycloak, Auth0 and Okta work this way.</p>
<p>If you use <code>HS256</code>, the secret must be long and random, at least 256 bits. A short secret like <code>secret123</code> can be brute-forced offline from a single token.</p>
<h2 id="signing-and-checking-in-code">Signing and Checking in Code</h2>
<p>In Java with <strong>jjwt 0.12</strong>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">SecretKey</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> key</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Jwts.SIG.HS256.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">key</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">build</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// in real apps, load it from config</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> token</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Jwts.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">builder</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">issuer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">subject</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">audience</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orders-api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">and</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">claim</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"role"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">issuedAt</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Date</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">())</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">expiration</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Date</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(System.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">currentTimeMillis</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 15</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> *</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 60</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> *</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1000</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">))</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">signWith</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">compact</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">Claims</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> claims</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Jwts.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">parser</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">verifyWith</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">requireIssuer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">requireAudience</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orders-api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">build</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">parseSignedClaims</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(token) </span><span style="color:#6E7781;--shiki-dark:#8B949E">// throws if the signature or exp is wrong</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getPayload</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> userId</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> claims.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getSubject</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>In Node.js with <strong>jsonwebtoken</strong>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> jwt </span><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "jsonwebtoken"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> token</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> jwt.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">sign</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ role: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }, process.env.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">JWT_SECRET</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  algorithm: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"HS256"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  subject: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  audience: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orders-api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  issuer: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  expiresIn: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"15m"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> claims</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> jwt.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">verify</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(token, process.env.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">JWT_SECRET</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  algorithms: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"HS256"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">], </span><span style="color:#6E7781;--shiki-dark:#8B949E">// never trust the header's alg</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  audience: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orders-api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  issuer: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>In Spring Boot, you usually don&#39;t write any of this. Let an identity provider issue tokens, and check them as an OAuth2 resource server, as shown in <a href="/blog/java/securing-a-spring-boot-api/">Securing a Spring Boot API</a>.</p>
<h2 id="access-tokens-and-refresh-tokens">Access Tokens and Refresh Tokens</h2>
<p>A JWT can&#39;t be taken back once it&#39;s issued: it stays valid until <code>exp</code>. So keep it short-lived, and pair it with a second token:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Token</th>
<th>Lives</th>
<th>Sent to</th>
<th>Stored</th>
<th>Used for</th>
</tr>
</thead>
<tbody><tr>
<td>Access token</td>
<td>5 to 15 min</td>
<td>Every API call</td>
<td>Memory, or a cookie</td>
<td>Proving who you are</td>
</tr>
<tr>
<td>Refresh token</td>
<td>Days or weeks</td>
<td>Only the auth server</td>
<td><code>HttpOnly</code> cookie</td>
<td>Getting a new access token</td>
</tr>
</tbody></table>
</div>
<p>The flow:</p>
<ol>
<li>The user logs in and gets both tokens.</li>
<li>The app calls APIs with the access token.</li>
<li>When an API answers <code>401</code> because the token expired, the app calls <code>/token/refresh</code> with the refresh token and gets a new access token.</li>
<li>On logout or a stolen account, the server deletes the refresh token. The access token still works for at most a few minutes.</li>
</ol>
<p>Most auth servers also <strong>rotate</strong> refresh tokens: each refresh returns a new one and invalidates the old one. If an old refresh token is used again, someone copied it, and the server can end the whole session.</p>
<h2 id="where-to-store-a-jwt-in-the-browser">Where to Store a JWT in the Browser</h2>
<p>There&#39;s no perfect answer, only trade-offs.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Where</th>
<th>XSS can steal it?</th>
<th>CSRF risk?</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><code>localStorage</code></td>
<td>Yes</td>
<td>No</td>
<td>Simple, but any injected script can read it</td>
</tr>
<tr>
<td>JavaScript memory</td>
<td>Harder</td>
<td>No</td>
<td>Lost on page reload, so pair with a refresh cookie</td>
</tr>
<tr>
<td><code>HttpOnly</code> <code>Secure</code> cookie</td>
<td>No</td>
<td>Yes, unless <code>SameSite</code></td>
<td>Use <code>SameSite=Lax</code> or <code>Strict</code>, or a CSRF token</td>
</tr>
</tbody></table>
</div>
<p>A common setup for single-page apps: the refresh token in an <code>HttpOnly; Secure; SameSite=Strict</code> cookie scoped to the refresh path, and the access token in memory. Another popular choice is the <strong>backend-for-frontend</strong> pattern: the browser only has a normal session cookie, and a small server keeps the tokens and calls the APIs.</p>
<p>Remember that if an attacker can run JavaScript on your page (XSS), they can make requests as the user wherever the token lives. Fixing XSS matters more than picking the storage.</p>
<h2 id="jwt-vs-session-cookies">JWT vs Session Cookies</h2>
<p>A classic session stores the user&#39;s state on the server and gives the browser a random ID in a cookie. A JWT puts the state inside the token.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Session cookie</th>
<th>JWT</th>
</tr>
</thead>
<tbody><tr>
<td>Where is the user&#39;s state?</td>
<td>Server (memory, Redis, database)</td>
<td>In the token</td>
</tr>
<tr>
<td>Lookup on each request?</td>
<td>Yes, by session ID</td>
<td>No, just a signature check</td>
</tr>
<tr>
<td>Log out a user right now?</td>
<td>Delete the session</td>
<td>Hard: wait for <code>exp</code>, or keep a blocklist</td>
</tr>
<tr>
<td>Size of each request</td>
<td>~40 bytes</td>
<td>Often 500 bytes to 1 KB+</td>
</tr>
<tr>
<td>Several services or APIs</td>
<td>They need the shared session store</td>
<td>Each one checks the token on its own</td>
</tr>
<tr>
<td>Data gets stale?</td>
<td>No, read fresh each time</td>
<td>Yes, a role change shows up on next token</td>
</tr>
</tbody></table>
</div>
<p>Rule of thumb: for one web app with its own back end, plain session cookies are simpler and safer. JWTs shine when <strong>several services</strong> or <strong>third-party APIs</strong> must trust the same login, or with mobile apps and OAuth2 / OpenID Connect providers.</p>
<h2 id="common-mistakes">Common Mistakes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>What goes wrong</th>
<th>What happens</th>
<th>Fix</th>
</tr>
</thead>
<tbody><tr>
<td>Accepting <code>&quot;alg&quot;: &quot;none&quot;</code></td>
<td>Attacker removes the signature, token is accepted</td>
<td>Fix the allowed algorithms on the server</td>
</tr>
<tr>
<td>Letting the header pick the algorithm</td>
<td>An RS256 public key is used as an HS256 secret to forge tokens</td>
<td>Same: one expected algorithm per key</td>
</tr>
<tr>
<td>Decoding instead of verifying</td>
<td><code>jwt.decode()</code> reads any token, even a forged one</td>
<td>Always call the verify method</td>
</tr>
<tr>
<td>Not checking <code>aud</code> or <code>iss</code></td>
<td>A token for another API works on yours</td>
<td>Require both</td>
</tr>
<tr>
<td>Access tokens that live for days</td>
<td>A stolen token stays useful for days</td>
<td>5 to 15 minutes, plus refresh tokens</td>
</tr>
<tr>
<td>Secrets or personal data in the payload</td>
<td>Anyone with the token can read it</td>
<td>Only IDs and roles; encrypt (JWE) if you really must</td>
</tr>
<tr>
<td>Weak <code>HS256</code> secret</td>
<td>Secret cracked offline, attacker signs any token</td>
<td>256-bit random secret, or RS256/ES256</td>
</tr>
<tr>
<td>Tokens in URLs</td>
<td>They end up in logs, history and <code>Referer</code> headers</td>
<td>Send them in the <code>Authorization</code> header</td>
</tr>
</tbody></table>
</div>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A JWT is <code>header.payload.signature</code>, Base64URL-encoded. The payload is readable by anyone; the signature only proves it wasn&#39;t changed.</li>
<li>The server checks the signature with a fixed algorithm and key, then <code>exp</code>, <code>iss</code> and <code>aud</code>, without any database lookup.</li>
<li>Use <code>HS256</code> with a long random secret when one service signs and checks; use <code>RS256</code> or <code>ES256</code> with a JWKS URL when many services check.</li>
<li>Keep access tokens short-lived and use rotating refresh tokens, because a JWT can&#39;t be revoked before it expires.</li>
<li>In browsers, prefer <code>HttpOnly</code>, <code>Secure</code>, <code>SameSite</code> cookies or a backend-for-frontend over <code>localStorage</code>, and fix XSS first.</li>
<li>For a single app with its own back end, session cookies are often the simpler choice.</li>
</ol>
`,headings:[{id:`the-three-parts`,text:`The Three Parts`},{id:`standard-claims`,text:`Standard Claims`},{id:`how-the-server-checks-a-token`,text:`How the Server Checks a Token`},{id:`hs256-vs-rs256`,text:`HS256 vs RS256`},{id:`signing-and-checking-in-code`,text:`Signing and Checking in Code`},{id:`access-tokens-and-refresh-tokens`,text:`Access Tokens and Refresh Tokens`},{id:`where-to-store-a-jwt-in-the-browser`,text:`Where to Store a JWT in the Browser`},{id:`jwt-vs-session-cookies`,text:`JWT vs Session Cookies`},{id:`common-mistakes`,text:`Common Mistakes`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/web/jwt-explained/`,date:`2026-12-01`}})})}));