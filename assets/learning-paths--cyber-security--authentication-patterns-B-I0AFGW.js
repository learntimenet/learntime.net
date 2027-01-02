import{j as e,t}from"./LoaderHider-V1FelGKi.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-C4PjNpEx.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`cyber-security`,name:`Cyber Security`,description:`A step-by-step cyber security roadmap for beginners: networks, Linux, scripting, encryption, HTTPS, logins and access control, the OWASP Top 10, web attacks and their fixes, cloud security, incident response, certifications and interview questions.`,keywords:`cyber security roadmap, cybersecurity roadmap, learn cyber security, how to get into cyber security, cyber security for beginners, cyber security learning path, ethical hacking roadmap, soc analyst roadmap, web security basics, cyber security interview questions`,level:`Beginner`,added:`2027-01-02`,prerequisites:`None. You don't need to know how to program: you will read a little code on the way, and write small scripts.`,accentClassName:`bg-red-500`,stages:[{title:`How Computers Talk to Each Other`,description:`Most attacks travel over a network. Before you can spot strange traffic, you need to know what normal traffic looks like.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/cyber-security/what-happens-when-you-type-a-url/`,note:`Follow one page from the address bar to the screen. Every stop on the way (DNS, the connection, the server) is also a place to attack or defend.`,minutes:25,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`tcp-vs-udp`,href:`/blog/web/tcp-vs-udp/`,url:`/learning-paths/cyber-security/tcp-vs-udp/`,note:`Packets, IP addresses and ports. An open port is a door into a machine, so security work often starts by listing them.`,minutes:20,title:`TCP vs UDP, Explained Simply`,kind:`Article`},{id:`how-dns-works`,href:`/blog/web/how-dns-works/`,url:`/learning-paths/cyber-security/how-dns-works/`,note:`DNS turns a name into an address. Whoever can change that answer can send your visitors to a fake site.`,minutes:25,title:`How DNS Works, Explained Step by Step`,kind:`Article`},{id:`forward-proxy-vs-reverse-proxy`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,url:`/learning-paths/cyber-security/forward-proxy-vs-reverse-proxy/`,note:`Companies put a proxy between people and servers to filter and record traffic. Learn which side each kind protects.`,minutes:20,title:`Forward Proxy vs Reverse Proxy, Explained Simply`,kind:`Article`},{id:`computer-networks-quiz`,href:`/quiz/computer-networks/`,url:`/learning-paths/cyber-security/computer-networks-quiz/`,note:"Subnets, routes, NAT and `traceroute`. Reread the explanation of each question you miss: these ideas come back in every later stage.",minutes:10,title:`Computer Networks Quiz`,kind:`Quiz`}]},{title:`Linux and Small Scripts`,description:`Many servers run Linux, and so do many security tools. Get comfortable in a terminal, then let a script do the boring work.`,steps:[{id:`linux-command-line`,href:`/blog/cheatsheet/linux-command-line/`,url:`/learning-paths/cyber-security/linux-command-line/`,note:"Read it once, then keep it open. The `Searching` and `Networking` parts are the ones you will use most in security.",minutes:20,title:`Linux Command Line Cheat Sheet`,kind:`Cheat sheet`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/learning-paths/cyber-security/linux-playground/`,note:"A Linux terminal in your browser, where you can't break anything. Don't skip `Search a log`, `Protect a private key` and `Find the top visitor`: they are small versions of real security tasks.",minutes:60,title:`Linux Terminal Playground`,kind:`Playground`},{id:`linux-file-permissions-explained`,href:`/blog/essentials/linux-file-permissions-explained/`,url:`/learning-paths/cyber-security/linux-file-permissions-explained/`,note:"Who can read, change or run a file. Learn why `chmod 777` is a bad fix, and why attackers look for `setuid` files.",minutes:30,title:`Linux File Permissions Explained: chmod 755, 644 and More`,kind:`Article`},{id:`how-ssh-works`,href:`/blog/essentials/how-ssh-works/`,url:`/learning-paths/cyber-security/how-ssh-works/`,note:"The usual way to log in to a server. Look closely at the part on securing it: keys only, and no direct `root` login.",minutes:30,title:`How SSH Works, Explained Step by Step`,kind:`Article`},{id:`python-playground`,href:`/playgrounds/python/`,url:`/learning-paths/cyber-security/python-playground/`,note:"Python is a common choice for security scripts. `Count words` uses the same idea as counting the failed logins of each address.",minutes:60,title:`Python Playground`,kind:`Playground`}]},{title:`Keep Data Secret`,description:`Encryption hides data, and hashing proves it hasn't changed. Mixing them up is behind many password leaks.`,steps:[{id:`hashing-vs-encryption-vs-encoding`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,url:`/learning-paths/cyber-security/hashing-vs-encryption-vs-encoding/`,note:`Three words that people often confuse. Base64 protects nothing, and passwords must be hashed, never encrypted.`,minutes:25,title:`Hashing vs Encryption vs Encoding, Explained Simply`,kind:`Article`},{id:`how-https-works`,href:`/blog/web/how-https-works/`,url:`/learning-paths/cyber-security/how-https-works/`,note:`See how a browser and a server agree on a secret key in front of everybody, and what a certificate really proves.`,minutes:30,title:`How HTTPS Works: the TLS Handshake, Explained`,kind:`Article`},{id:`aws-encryption-and-secrets`,href:`/blog/aws/aws-encryption-and-secrets/`,url:`/learning-paths/cyber-security/aws-encryption-and-secrets/`,note:`The same ideas at work in a real cloud: keys you never see, data encrypted on disk, and a safe place for passwords.`,minutes:35,title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`,kind:`Article`}]},{title:`Logins and Access`,description:`Stealing a password is often easier than breaking into a server. Learn how apps check who you are, then what you are allowed to do.`,steps:[{id:`authentication-patterns`,href:`/blog/web/authentication-patterns/`,url:`/learning-paths/cyber-security/authentication-patterns/`,note:`Cookies, tokens, API keys, second factors and passkeys. For each one, ask what happens if somebody steals it.`,minutes:30,title:`7 Authentication Patterns Every Developer Should Know`,kind:`Article`},{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/learning-paths/cyber-security/jwt-explained/`,note:`Anyone can read a JWT; only the signature stops them from changing it. The common mistakes at the end are real bugs that testers look for.`,minutes:30,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,kind:`Article`},{id:`oauth2-and-openid-connect-explained`,href:`/blog/web/oauth2-and-openid-connect-explained/`,url:`/learning-paths/cyber-security/oauth2-and-openid-connect-explained/`,note:`What happens behind "Sign in with Google", and why the app never sees your password.`,minutes:35,title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`,kind:`Article`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/learning-paths/cyber-security/aws-iam-explained/`,note:`Give each person and each program only the rights they need. In the cloud, one policy that is too wide can open everything.`,minutes:35,title:`AWS IAM Explained: Users, Roles and Policies for Developers`,kind:`Article`}]},{title:`Web Attacks and Their Fixes`,description:`Learn each attack together with its fix. Only test systems you own or have written permission to test: without it, even a harmless scan can be illegal.`,steps:[{id:`the-owasp-top-10-explained-with-examples`,href:`#coming-soon-the-owasp-top-10-explained-with-examples`,url:`/learning-paths/cyber-security/the-owasp-top-10-explained-with-examples/`,note:`The best-known list of web security risks. It gives you the map, and the words that security teams use.`,minutes:45,title:`The OWASP Top 10, Explained With Examples`,kind:`Coming soon`,comingSoon:!0},{id:`sql-injection-and-prepared-statements`,href:`#coming-soon-sql-injection-and-prepared-statements`,url:`/learning-paths/cyber-security/sql-injection-and-prepared-statements/`,note:`A login field that answers with the whole table of users. See how it happens, and the one habit that prevents it.`,minutes:30,title:`SQL Injection and Prepared Statements`,kind:`Coming soon`,comingSoon:!0},{id:`xss-and-csrf-explained-two-attacks-on-your-visitors`,href:`#coming-soon-xss-and-csrf-explained-two-attacks-on-your-visitors`,url:`/learning-paths/cyber-security/xss-and-csrf-explained-two-attacks-on-your-visitors/`,note:`One runs the attacker's code in your page. The other sends a request in your visitor's name. They need different defenses.`,minutes:40,title:`XSS and CSRF Explained: Two Attacks on Your Visitors`,kind:`Coming soon`,comingSoon:!0},{id:`cors-explained`,href:`/blog/web/cors-explained/`,url:`/learning-paths/cyber-security/cors-explained/`,note:"The browser stops one site from reading the answers of another. Read `What CORS Does Not Do` carefully: many people think it protects the server.",minutes:25,title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,kind:`Article`},{id:`cyber-security-quiz`,href:`/quiz/cyber-security/`,url:`/learning-paths/cyber-security/cyber-security-quiz/`,note:`Phishing links, unsafe queries, a leaked key, ransomware. Say why each wrong answer is wrong before you read the explanation.`,minutes:10,title:`Cyber Security Quiz`,kind:`Quiz`},{id:`build-a-home-security-lab-practice-attacks-safely-and-legally`,href:`#coming-soon-build-a-home-security-lab-practice-attacks-safely-and-legally`,url:`/learning-paths/cyber-security/build-a-home-security-lab-practice-attacks-safely-and-legally/`,note:`Run an app that is weak on purpose, on a network cut off from the rest. You can attack it as much as you like, then fix it.`,minutes:90,title:`Build a Home Security Lab: Practice Attacks Safely and Legally`,kind:`Coming soon`,comingSoon:!0}]},{title:`Protect, Detect, Respond`,description:`No defense stops everything. Good teams make attacks harder, notice them early, and know what to do on a bad day.`,steps:[{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/cyber-security/rate-limiter/`,note:`A program can try thousands of passwords a minute. A limit per account and per address slows it down a lot.`,minutes:40,title:`Design a Rate Limiter for an API`,kind:`Article`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/cyber-security/git-playground/`,note:`Security work involves reading other people's code and its history. Learn commits and branches here, before the next step.`,minutes:45,title:`Git Playground`,kind:`Playground`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/cyber-security/gitleaks-explained/`,note:`Find passwords and keys left in a Git repository, including in old commits. If you find one, replace the key first and clean up after.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`},{id:`reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,href:`#coming-soon-reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,url:`/learning-paths/cyber-security/reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack/`,note:`A hundred failed logins, then one that works. Learn to see the story in the lines, and to tell a real alert from noise.`,minutes:45,title:`Reading Security Logs: What a SIEM Does and How to Spot an Attack`,kind:`Coming soon`,comingSoon:!0},{id:`incident-response-step-by-step-contain-remove-recover-learn`,href:`#coming-soon-incident-response-step-by-step-contain-remove-recover-learn`,url:`/learning-paths/cyber-security/incident-response-step-by-step-contain-remove-recover-learn/`,note:`Who to call, what to unplug and what to keep as evidence. Decide it before the attack, not during it.`,minutes:40,title:`Incident Response Step by Step: Contain, Remove, Recover, Learn`,kind:`Coming soon`,comingSoon:!0}]},{title:`Get Your First Security Job`,description:`Security is a family of jobs. Choose one to aim for, prove what you can do, and prepare to explain it simply.`,steps:[{id:`cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,href:`#coming-soon-cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,url:`/learning-paths/cyber-security/cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer/`,note:`One watches the alerts, one attacks with permission, one builds the defenses. Compare their days before you choose.`,minutes:25,title:`Cyber Security Jobs Compared: SOC Analyst, Penetration Tester, Security Engineer`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-certifications-for-beginners-which-one-to-choose`,href:`#coming-soon-cyber-security-certifications-for-beginners-which-one-to-choose`,url:`/learning-paths/cyber-security/cyber-security-certifications-for-beginners-which-one-to-choose/`,note:`A certificate can help your CV get read, but it doesn't replace practice. Check what the job ads near you ask for before you pay.`,minutes:25,title:`Cyber Security Certifications for Beginners: Which One to Choose`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-interview-questions-and-answers`,href:`#coming-soon-cyber-security-interview-questions-and-answers`,url:`/learning-paths/cyber-security/cyber-security-interview-questions-and-answers/`,note:`Expect to explain an attack and its fix in plain words, and to say what you would do first after an alert.`,minutes:60,title:`Cyber Security Interview Questions and Answers`,kind:`Coming soon`,comingSoon:!0},{id:`devops-interview-questions`,href:`/interview/devops/`,url:`/learning-paths/cyber-security/devops-interview-questions/`,note:`Security teams work with DevOps teams every day. Read the questions on secrets, supply chain attacks, logs and alerts.`,minutes:45,title:`DevOps interview questions`,kind:`Interview questions`}]}]},stepId:`authentication-patterns`,html:`<p>Every app has to answer one question before anything else: <strong>who is making this request?</strong> That&#39;s authentication. (What they&#39;re allowed to do is authorization, a separate step.) There are a handful of common ways to answer it, and most real apps combine two or three. Here are the seven you&#39;ll meet most often, how each works, and when to use it.</p>
<h2 id="1-session-cookies">1. Session Cookies</h2>
<p>The classic pattern, and still the default for web apps.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /login                 { email, password }</span></span>
<span class="line"><span>← 200 OK</span></span>
<span class="line"><span>  Set-Cookie: session=7f3a9c…; HttpOnly; Secure; SameSite=Lax</span></span>
<span class="line"><span></span></span>
<span class="line"><span>GET /orders</span></span>
<span class="line"><span>  Cookie: session=7f3a9c…</span></span>
<span class="line"><span>← 200 OK                    [ your orders ]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ol>
<li>The user sends an email and a password.</li>
<li>The server checks the password against its stored hash, creates a <strong>session</strong> (a row in a database or Redis: session ID, user ID, expiry), and sends the random session ID back in a cookie.</li>
<li>The browser sends the cookie with every request to that site. The server looks up the session and knows who it is.</li>
</ol>
<p><strong>Good:</strong> logging out or banning a user works instantly: delete the session. The cookie holds nothing but a random ID, so there&#39;s nothing to read or forge.</p>
<p><strong>Watch out for:</strong></p>
<ul>
<li>Set <code>HttpOnly</code> (scripts can&#39;t read the cookie, so an XSS bug can&#39;t steal it), <code>Secure</code> (HTTPS only) and <code>SameSite=Lax</code> or <code>Strict</code> (protection against cross-site request forgery).</li>
<li>Make a <strong>new session ID after login</strong>, so an ID planted before login (session fixation) is useless.</li>
<li>Store passwords with a slow hash made for passwords, like Argon2id or bcrypt, never plain SHA-256.</li>
</ul>
<p><strong>Use it for:</strong> server-rendered web apps, and single-page apps served from the same domain as their API.</p>
<h2 id="2-tokens-jwt">2. Tokens (JWT)</h2>
<p>Instead of a random ID that points to data on the server, the server gives the client a <strong>signed token</strong> that carries the data itself. The usual format is a <a href="/blog/web/jwt-explained/">JWT</a> (JSON Web Token).</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /login                 { email, password }</span></span>
<span class="line"><span>← 200 OK                    { "access_token": "eyJhbGciOi…", "expires_in": 900 }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>GET /orders</span></span>
<span class="line"><span>  Authorization: Bearer eyJhbGciOi…</span></span>
<span class="line"><span>← 200 OK                    [ your orders ]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The middle part of a JWT is readable JSON:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{ </span><span style="color:#116329;--shiki-dark:#7EE787">"sub"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"role"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"exp"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1767225600</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Any server that has the key checks the signature and the expiry (<code>exp</code>), and trusts the content, <strong>without a database lookup</strong>. That&#39;s why tokens are popular for mobile apps and APIs spread over many servers or services.</p>
<p><strong>Watch out for:</strong></p>
<ul>
<li>A JWT is <strong>signed, not encrypted</strong>: anyone can read it. Never put secrets in it.</li>
<li>You can&#39;t easily take a token back. Keep access tokens short-lived (5 to 15 minutes) and use a <strong>refresh token</strong>, stored safely and revocable on the server, to get new ones.</li>
<li>Check the algorithm, the signature, <code>exp</code>, and the issuer and audience on every request. Use a library; don&#39;t parse tokens by hand.</li>
</ul>
<p><strong>Use it for:</strong> mobile apps, APIs called by many clients, and service-to-service calls. For a plain web app, a session cookie is usually simpler and at least as safe.</p>
<h2 id="3-api-keys">3. API Keys</h2>
<p>For programs, not people. A script, a backend or a partner&#39;s server sends a long random key with each request:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://api.example.com/v1/weather</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "X-API-Key: sk_live_8f2k…"</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The key identifies <strong>which app</strong> is calling. That lets you count usage, apply rate limits and bill per client, and turn off one client without touching the others.</p>
<p><strong>Watch out for:</strong></p>
<ul>
<li>Generate keys with a secure random generator, and store only a <strong>hash</strong> of each key, like a password. Show the full key once, when it&#39;s created.</li>
<li>Add a readable prefix like <code>sk_live_</code>, so leaked keys are easy to spot (secret scanners look for them) and easy to tell apart from test keys.</li>
<li>Let users have several keys and <strong>rotate</strong> them: create a new one, switch over, delete the old one.</li>
<li>Never put an API key in frontend or mobile code: anyone can read it there. A key in a browser is public.</li>
</ul>
<p>A key only says which app is calling, not which user. When an app acts on behalf of a user, you need the next pattern.</p>
<h2 id="4-oauth-2-0-and-openid-connect">4. OAuth 2.0 and OpenID Connect</h2>
<p>The &quot;Log in with Google&quot; button. The user logs in <strong>on Google&#39;s site</strong>, not yours, so your app never sees their Google password.</p>
<ol>
<li>Your app redirects the user to Google: <code>/authorize?client_id=…&amp;scope=openid email&amp;…</code>.</li>
<li>The user logs in there and agrees to share their identity.</li>
<li>Google redirects back with a short-lived <code>code</code>.</li>
<li>Your server trades the code for tokens at Google&#39;s <code>/token</code> endpoint.</li>
<li>With <strong>OpenID Connect</strong>, the answer includes an <code>id_token</code>: a JWT that says who logged in (<code>sub</code>, <code>email</code>).</li>
</ol>
<p>Two names, two jobs:</p>
<ul>
<li><strong>OAuth 2.0</strong> is about <strong>access</strong>: &quot;let this app read my calendar&quot;. It gives an <code>access_token</code> for an API.</li>
<li><strong>OpenID Connect (OIDC)</strong> is a layer on top for <strong>identity</strong>: &quot;this is Sam&quot;. It adds the <code>id_token</code>.</li>
</ul>
<p>Inside companies, the same idea is <strong>single sign-on (SSO)</strong>: employees log in once with the company&#39;s identity provider (with OIDC, or the older SAML) and get into every internal app.</p>
<p><strong>Watch out for:</strong> use the authorization code flow with <strong>PKCE</strong>, check the <code>state</code> parameter, and validate the <code>id_token</code> (signature, issuer, audience, expiry) with a library. The <a href="/blog/web/oauth2-and-openid-connect-explained/">OAuth 2.0 and OpenID Connect article</a> walks through the flow step by step.</p>
<p><strong>Use it for:</strong> social login, company SSO, and letting other apps access your users&#39; data in your API.</p>
<h2 id="5-magic-links">5. Magic Links</h2>
<p>Login without a password: the user types an email address, and gets a link.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /login/email           { email: "sam@example.com" }</span></span>
<span class="line"><span>← 200 OK                    "Check your inbox"</span></span>
<span class="line"><span></span></span>
<span class="line"><span>   (email) https://app.example.com/login?token=k9x2…</span></span>
<span class="line"><span></span></span>
<span class="line"><span>GET /login?token=k9x2…</span></span>
<span class="line"><span>← 302 Found</span></span>
<span class="line"><span>  Set-Cookie: session=…</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Clicking the link proves the user can read that inbox. The server then starts a normal session. A one-time code sent by email works the same way.</p>
<p><strong>Watch out for:</strong></p>
<ul>
<li>The token must be random, <strong>single-use</strong>, and valid for a few minutes only. Store a hash of it, not the token itself.</li>
<li>Give the same answer whether the email exists or not, so the form doesn&#39;t reveal who has an account.</li>
<li>Some email scanners open links to check them, which can use up a single-use token. A common fix: the link opens a page with a &quot;Log in&quot; button, and the token is spent on the button&#39;s request.</li>
</ul>
<p><strong>Use it for:</strong> apps people use now and then, where they&#39;d forget a password anyway. It&#39;s only as safe as the user&#39;s email account.</p>
<h2 id="6-multi-factor-authentication-mfa">6. Multi-Factor Authentication (MFA)</h2>
<p>Not a login method on its own, but a second step on top of one. A login needs two different kinds of proof:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Factor</th>
<th>Examples</th>
</tr>
</thead>
<tbody><tr>
<td>Something you know</td>
<td>A password, a PIN</td>
</tr>
<tr>
<td>Something you have</td>
<td>A phone with an authenticator app, a security key</td>
</tr>
<tr>
<td>Something you are</td>
<td>A fingerprint, a face</td>
</tr>
</tbody></table>
</div>
<p>The most common second factor is a <strong>TOTP</strong> code: a 6-digit number from an authenticator app. When the user turns on MFA, the server and the app share a secret (that&#39;s what the QR code holds). Both compute a code from the secret and the current time, and the code changes every 30 seconds. A stolen password alone is no longer enough.</p>
<p><strong>Watch out for:</strong></p>
<ul>
<li><strong>SMS codes</strong> are better than nothing, but they can be stolen through SIM swapping. Prefer an app or a security key.</li>
<li>Rate-limit code attempts: there are only a million 6-digit codes.</li>
<li>Give users <strong>recovery codes</strong> when they turn MFA on, and make account recovery as strict as the login itself. A weak &quot;forgot my phone&quot; flow undoes the whole thing.</li>
</ul>
<p><strong>Use it for:</strong> admin accounts always, and any account with money, personal data or the power to change other accounts.</p>
<h2 id="7-passkeys">7. Passkeys</h2>
<p>The newest pattern, built on the WebAuthn standard and supported by current browsers and phones. No password at all.</p>
<ol>
<li>When the user signs up, their device creates a <strong>key pair</strong> for your site. The private key stays on the device (often synced through the user&#39;s password manager or platform account). The server stores only the <strong>public key</strong>.</li>
<li>To log in, the server sends a random challenge. The user unlocks the private key with a fingerprint, face or PIN, and the device signs the challenge.</li>
<li>The server checks the signature with the public key.</li>
</ol>
<p>Why it&#39;s strong:</p>
<ul>
<li><strong>Nothing to steal on the server.</strong> A database leak gives attackers public keys, which can&#39;t be used to log in.</li>
<li><strong>Phishing-resistant.</strong> A passkey is bound to your site&#39;s domain, so a fake login page on another domain can&#39;t use it.</li>
<li><strong>Nothing to guess or reuse.</strong> There&#39;s no shared secret at all.</li>
</ul>
<p><strong>Watch out for:</strong> use a well-tested WebAuthn library on the server, and keep a recovery path (another passkey, or a strict account-recovery flow) for users who lose their device. Because the device checks a fingerprint, face or PIN before it signs, a passkey counts as two factors in one: something you have, unlocked by something you know or are.</p>
<p><strong>Use it for:</strong> any consumer or business app that can offer it, usually next to an existing login while users switch over.</p>
<h2 id="comparing-them">Comparing Them</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Pattern</th>
<th>Who it&#39;s for</th>
<th>Where the proof lives</th>
<th>Can you revoke it instantly?</th>
</tr>
</thead>
<tbody><tr>
<td>Session cookies</td>
<td>People in a browser</td>
<td>A session on the server</td>
<td>Yes</td>
</tr>
<tr>
<td>JWT tokens</td>
<td>Mobile apps, APIs, services</td>
<td>Inside the signed token</td>
<td>Not easily: keep them short</td>
</tr>
<tr>
<td>API keys</td>
<td>Scripts, backends, partners</td>
<td>A hash of the key on the server</td>
<td>Yes</td>
</tr>
<tr>
<td>OAuth and OIDC</td>
<td>People, through another provider</td>
<td>The provider, then your session or tokens</td>
<td>Through your own session</td>
</tr>
<tr>
<td>Magic links</td>
<td>People with an email address</td>
<td>A one-time token, then a session</td>
<td>Yes</td>
</tr>
<tr>
<td>MFA</td>
<td>People, as a second step</td>
<td>A shared secret or a device</td>
<td>It protects the login itself</td>
</tr>
<tr>
<td>Passkeys</td>
<td>People on a modern device</td>
<td>A private key on the user&#39;s device</td>
<td>Yes, remove the public key</td>
</tr>
</tbody></table>
</div>
<h2 id="which-one-should-you-use">Which One Should You Use?</h2>
<p>Most apps combine patterns. Some common setups:</p>
<ul>
<li><strong>A web app:</strong> session cookies, plus &quot;Log in with Google&quot; if your users have Google accounts. Offer passkeys or MFA, and require MFA for admins.</li>
<li><strong>A mobile app with an API:</strong> short-lived access tokens and refresh tokens, issued after a login through OIDC or your own login page.</li>
<li><strong>A public API for developers:</strong> API keys for server-to-server calls, OAuth when third-party apps act for your users.</li>
<li><strong>Internal company tools:</strong> SSO with the company&#39;s identity provider, so nobody has a separate password for each tool.</li>
</ul>
<p>And whatever you pick: don&#39;t write your own crypto. Use your framework&#39;s session support, a maintained JWT, OAuth or WebAuthn library, or a managed identity service.</p>
<h2 id="in-short">In Short</h2>
<ol>
<li><strong>Session cookies</strong>: a random ID in an <code>HttpOnly</code>, <code>Secure</code> cookie, data on the server. Simple, and easy to revoke.</li>
<li><strong>Tokens</strong>: a signed JWT that servers check without a lookup. Short-lived, with refresh tokens.</li>
<li><strong>API keys</strong>: for programs. Random, stored hashed, rotatable, never in frontend code.</li>
<li><strong>OAuth and OIDC</strong>: another provider logs your users in; OIDC&#39;s <code>id_token</code> says who they are.</li>
<li><strong>Magic links</strong>: a one-time link by email instead of a password.</li>
<li><strong>MFA</strong>: a second proof, like a TOTP code or a security key, on top of the password.</li>
<li><strong>Passkeys</strong>: a key pair on the user&#39;s device, with nothing to steal on the server and nothing to phish.</li>
</ol>
`,headings:[{id:`1-session-cookies`,text:`1. Session Cookies`},{id:`2-tokens-jwt`,text:`2. Tokens (JWT)`},{id:`3-api-keys`,text:`3. API Keys`},{id:`4-oauth-2-0-and-openid-connect`,text:`4. OAuth 2.0 and OpenID Connect`},{id:`5-magic-links`,text:`5. Magic Links`},{id:`6-multi-factor-authentication-mfa`,text:`6. Multi-Factor Authentication (MFA)`},{id:`7-passkeys`,text:`7. Passkeys`},{id:`comparing-them`,text:`Comparing Them`},{id:`which-one-should-you-use`,text:`Which One Should You Use?`},{id:`in-short`,text:`In Short`}],article:{urlPath:`/blog/web/authentication-patterns/`,date:`2026-12-12`}})})}));