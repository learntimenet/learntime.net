import{j as e,t}from"./LoaderHider-BLLmzri8.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./LearningPathPage-D6bkGiNS.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`cyber-security`,name:`Cyber Security`,description:`A step-by-step cyber security roadmap for beginners: networks, Linux, scripting, encryption, HTTPS, logins and access control, the OWASP Top 10, web attacks and their fixes, cloud security, incident response, certifications and interview questions.`,keywords:`cyber security roadmap, cybersecurity roadmap, learn cyber security, how to get into cyber security, cyber security for beginners, cyber security learning path, ethical hacking roadmap, soc analyst roadmap, web security basics, cyber security interview questions`,level:`Beginner`,added:`2027-01-02`,prerequisites:`None. You don't need to know how to program: you will read a little code on the way, and write small scripts.`,accentClassName:`bg-red-500`,stages:[{title:`How Computers Talk to Each Other`,description:`Most attacks travel over a network. Before you can spot strange traffic, you need to know what normal traffic looks like.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/cyber-security/what-happens-when-you-type-a-url/`,note:`Follow one page from the address bar to the screen. Every stop on the way (DNS, the connection, the server) is also a place to attack or defend.`,minutes:25,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`tcp-vs-udp`,href:`/blog/web/tcp-vs-udp/`,url:`/learning-paths/cyber-security/tcp-vs-udp/`,note:`Packets, IP addresses and ports. An open port is a door into a machine, so security work often starts by listing them.`,minutes:20,title:`TCP vs UDP, Explained Simply`,kind:`Article`},{id:`how-dns-works`,href:`/blog/web/how-dns-works/`,url:`/learning-paths/cyber-security/how-dns-works/`,note:`DNS turns a name into an address. Whoever can change that answer can send your visitors to a fake site.`,minutes:25,title:`How DNS Works, Explained Step by Step`,kind:`Article`},{id:`forward-proxy-vs-reverse-proxy`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,url:`/learning-paths/cyber-security/forward-proxy-vs-reverse-proxy/`,note:`Companies put a proxy between people and servers to filter and record traffic. Learn which side each kind protects.`,minutes:20,title:`Forward Proxy vs Reverse Proxy, Explained Simply`,kind:`Article`},{id:`computer-networks-quiz`,href:`/quiz/computer-networks/`,url:`/learning-paths/cyber-security/computer-networks-quiz/`,note:"Subnets, routes, NAT and `traceroute`. Reread the explanation of each question you miss: these ideas come back in every later stage.",minutes:10,title:`Computer Networks Quiz`,kind:`Quiz`}]},{title:`Linux and Small Scripts`,description:`Many servers run Linux, and so do many security tools. Get comfortable in a terminal, then let a script do the boring work.`,steps:[{id:`linux-command-line`,href:`/blog/cheatsheet/linux-command-line/`,url:`/learning-paths/cyber-security/linux-command-line/`,note:"Read it once, then keep it open. The `Searching` and `Networking` parts are the ones you will use most in security.",minutes:20,title:`Linux Command Line Cheat Sheet`,kind:`Cheat sheet`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/learning-paths/cyber-security/linux-playground/`,note:"A Linux terminal in your browser, where you can't break anything. Don't skip `Search a log`, `Protect a private key` and `Find the top visitor`: they are small versions of real security tasks.",minutes:60,title:`Linux Terminal Playground`,kind:`Playground`},{id:`linux-file-permissions-explained`,href:`/blog/essentials/linux-file-permissions-explained/`,url:`/learning-paths/cyber-security/linux-file-permissions-explained/`,note:"Who can read, change or run a file. Learn why `chmod 777` is a bad fix, and why attackers look for `setuid` files.",minutes:30,title:`Linux File Permissions Explained: chmod 755, 644 and More`,kind:`Article`},{id:`how-ssh-works`,href:`/blog/essentials/how-ssh-works/`,url:`/learning-paths/cyber-security/how-ssh-works/`,note:"The usual way to log in to a server. Look closely at the part on securing it: keys only, and no direct `root` login.",minutes:30,title:`How SSH Works, Explained Step by Step`,kind:`Article`},{id:`python-playground`,href:`/playgrounds/python/`,url:`/learning-paths/cyber-security/python-playground/`,note:"Python is a common choice for security scripts. `Count words` uses the same idea as counting the failed logins of each address.",minutes:60,title:`Python Playground`,kind:`Playground`}]},{title:`Keep Data Secret`,description:`Encryption hides data, and hashing proves it hasn't changed. Mixing them up is behind many password leaks.`,steps:[{id:`hashing-vs-encryption-vs-encoding`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,url:`/learning-paths/cyber-security/hashing-vs-encryption-vs-encoding/`,note:`Three words that people often confuse. Base64 protects nothing, and passwords must be hashed, never encrypted.`,minutes:25,title:`Hashing vs Encryption vs Encoding, Explained Simply`,kind:`Article`},{id:`how-https-works`,href:`/blog/web/how-https-works/`,url:`/learning-paths/cyber-security/how-https-works/`,note:`See how a browser and a server agree on a secret key in front of everybody, and what a certificate really proves.`,minutes:30,title:`How HTTPS Works: the TLS Handshake, Explained`,kind:`Article`},{id:`aws-encryption-and-secrets`,href:`/blog/aws/aws-encryption-and-secrets/`,url:`/learning-paths/cyber-security/aws-encryption-and-secrets/`,note:`The same ideas at work in a real cloud: keys you never see, data encrypted on disk, and a safe place for passwords.`,minutes:35,title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`,kind:`Article`}]},{title:`Logins and Access`,description:`Stealing a password is often easier than breaking into a server. Learn how apps check who you are, then what you are allowed to do.`,steps:[{id:`authentication-patterns`,href:`/blog/web/authentication-patterns/`,url:`/learning-paths/cyber-security/authentication-patterns/`,note:`Cookies, tokens, API keys, second factors and passkeys. For each one, ask what happens if somebody steals it.`,minutes:30,title:`7 Authentication Patterns Every Developer Should Know`,kind:`Article`},{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/learning-paths/cyber-security/jwt-explained/`,note:`Anyone can read a JWT; only the signature stops them from changing it. The common mistakes at the end are real bugs that testers look for.`,minutes:30,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,kind:`Article`},{id:`oauth2-and-openid-connect-explained`,href:`/blog/web/oauth2-and-openid-connect-explained/`,url:`/learning-paths/cyber-security/oauth2-and-openid-connect-explained/`,note:`What happens behind "Sign in with Google", and why the app never sees your password.`,minutes:35,title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`,kind:`Article`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/learning-paths/cyber-security/aws-iam-explained/`,note:`Give each person and each program only the rights they need. In the cloud, one policy that is too wide can open everything.`,minutes:35,title:`AWS IAM Explained: Users, Roles and Policies for Developers`,kind:`Article`}]},{title:`Web Attacks and Their Fixes`,description:`Learn each attack together with its fix. Only test systems you own or have written permission to test: without it, even a harmless scan can be illegal.`,steps:[{id:`the-owasp-top-10-explained-with-examples`,href:`#coming-soon-the-owasp-top-10-explained-with-examples`,url:`/learning-paths/cyber-security/the-owasp-top-10-explained-with-examples/`,note:`The best-known list of web security risks. It gives you the map, and the words that security teams use.`,minutes:45,title:`The OWASP Top 10, Explained With Examples`,kind:`Coming soon`,comingSoon:!0},{id:`sql-injection-and-prepared-statements`,href:`#coming-soon-sql-injection-and-prepared-statements`,url:`/learning-paths/cyber-security/sql-injection-and-prepared-statements/`,note:`A login field that answers with the whole table of users. See how it happens, and the one habit that prevents it.`,minutes:30,title:`SQL Injection and Prepared Statements`,kind:`Coming soon`,comingSoon:!0},{id:`xss-and-csrf-explained-two-attacks-on-your-visitors`,href:`#coming-soon-xss-and-csrf-explained-two-attacks-on-your-visitors`,url:`/learning-paths/cyber-security/xss-and-csrf-explained-two-attacks-on-your-visitors/`,note:`One runs the attacker's code in your page. The other sends a request in your visitor's name. They need different defenses.`,minutes:40,title:`XSS and CSRF Explained: Two Attacks on Your Visitors`,kind:`Coming soon`,comingSoon:!0},{id:`cors-explained`,href:`/blog/web/cors-explained/`,url:`/learning-paths/cyber-security/cors-explained/`,note:"The browser stops one site from reading the answers of another. Read `What CORS Does Not Do` carefully: many people think it protects the server.",minutes:25,title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,kind:`Article`},{id:`cyber-security-quiz`,href:`/quiz/cyber-security/`,url:`/learning-paths/cyber-security/cyber-security-quiz/`,note:`Phishing links, unsafe queries, a leaked key, ransomware. Say why each wrong answer is wrong before you read the explanation.`,minutes:10,title:`Cyber Security Quiz`,kind:`Quiz`},{id:`build-a-home-security-lab-practice-attacks-safely-and-legally`,href:`#coming-soon-build-a-home-security-lab-practice-attacks-safely-and-legally`,url:`/learning-paths/cyber-security/build-a-home-security-lab-practice-attacks-safely-and-legally/`,note:`Run an app that is weak on purpose, on a network cut off from the rest. You can attack it as much as you like, then fix it.`,minutes:90,title:`Build a Home Security Lab: Practice Attacks Safely and Legally`,kind:`Coming soon`,comingSoon:!0}]},{title:`Protect, Detect, Respond`,description:`No defense stops everything. Good teams make attacks harder, notice them early, and know what to do on a bad day.`,steps:[{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/cyber-security/rate-limiter/`,note:`A program can try thousands of passwords a minute. A limit per account and per address slows it down a lot.`,minutes:40,title:`Design a Rate Limiter for an API`,kind:`Article`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/cyber-security/git-playground/`,note:`Security work involves reading other people's code and its history. Learn commits and branches here, before the next step.`,minutes:45,title:`Git Playground`,kind:`Playground`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/cyber-security/gitleaks-explained/`,note:`Find passwords and keys left in a Git repository, including in old commits. If you find one, replace the key first and clean up after.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`},{id:`reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,href:`#coming-soon-reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,url:`/learning-paths/cyber-security/reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack/`,note:`A hundred failed logins, then one that works. Learn to see the story in the lines, and to tell a real alert from noise.`,minutes:45,title:`Reading Security Logs: What a SIEM Does and How to Spot an Attack`,kind:`Coming soon`,comingSoon:!0},{id:`incident-response-step-by-step-contain-remove-recover-learn`,href:`#coming-soon-incident-response-step-by-step-contain-remove-recover-learn`,url:`/learning-paths/cyber-security/incident-response-step-by-step-contain-remove-recover-learn/`,note:`Who to call, what to unplug and what to keep as evidence. Decide it before the attack, not during it.`,minutes:40,title:`Incident Response Step by Step: Contain, Remove, Recover, Learn`,kind:`Coming soon`,comingSoon:!0}]},{title:`Get Your First Security Job`,description:`Security is a family of jobs. Choose one to aim for, prove what you can do, and prepare to explain it simply.`,steps:[{id:`cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,href:`#coming-soon-cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,url:`/learning-paths/cyber-security/cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer/`,note:`One watches the alerts, one attacks with permission, one builds the defenses. Compare their days before you choose.`,minutes:25,title:`Cyber Security Jobs Compared: SOC Analyst, Penetration Tester, Security Engineer`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-certifications-for-beginners-which-one-to-choose`,href:`#coming-soon-cyber-security-certifications-for-beginners-which-one-to-choose`,url:`/learning-paths/cyber-security/cyber-security-certifications-for-beginners-which-one-to-choose/`,note:`A certificate can help your CV get read, but it doesn't replace practice. Check what the job ads near you ask for before you pay.`,minutes:25,title:`Cyber Security Certifications for Beginners: Which One to Choose`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-interview-questions-and-answers`,href:`#coming-soon-cyber-security-interview-questions-and-answers`,url:`/learning-paths/cyber-security/cyber-security-interview-questions-and-answers/`,note:`Expect to explain an attack and its fix in plain words, and to say what you would do first after an alert.`,minutes:60,title:`Cyber Security Interview Questions and Answers`,kind:`Coming soon`,comingSoon:!0},{id:`devops-interview-questions`,href:`/interview/devops/`,url:`/learning-paths/cyber-security/devops-interview-questions/`,note:`Security teams work with DevOps teams every day. Read the questions on secrets, supply chain attacks, logs and alerts.`,minutes:45,title:`DevOps interview questions`,kind:`Interview questions`}]}]},stepId:`oauth2-and-openid-connect-explained`,html:`<p>You click &quot;Sign in with Google&quot; on a website. A Google page opens, you say yes, and you&#39;re back on the site, logged in. The site never saw your Google password. That dance is <strong>OAuth 2.0</strong>, and the part that tells the site who you are is <strong>OpenID Connect</strong>. Both are everywhere, and both are easy to get slightly wrong.</p>
<h2 id="oauth-vs-openid-connect">OAuth vs OpenID Connect</h2>
<p>The two names are often mixed up, because they almost always travel together.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>OAuth 2.0</th>
<th>OpenID Connect (OIDC)</th>
</tr>
</thead>
<tbody><tr>
<td>What it answers</td>
<td>&quot;Can this app do X for the user?&quot;</td>
<td>&quot;Who is the user?&quot;</td>
</tr>
<tr>
<td>Main result</td>
<td>An <strong>access token</strong>, for calling an API</td>
<td>An <strong>ID token</strong>, describing the login</td>
</tr>
<tr>
<td>Meant to be read by</td>
<td>The API (resource server)</td>
<td>The app (client)</td>
</tr>
<tr>
<td>Typical use</td>
<td>Let an app read your calendar or GitHub</td>
<td>&quot;Sign in with Google / Microsoft / Apple&quot;</td>
</tr>
<tr>
<td>Defined in</td>
<td>RFC 6749 (2012), plus many follow-up RFCs</td>
<td>OpenID Connect Core 1.0, built on OAuth</td>
</tr>
</tbody></table>
</div>
<p>So OAuth is about <strong>authorization</strong> (what an app may do), and OIDC adds <strong>authentication</strong> (who logged in) on top. If you only need a login, you use OIDC; under the hood it still runs an OAuth flow.</p>
<p>A hotel comparison helps: the front desk (the authorization server) checks your passport once and gives you a key card (the access token). The key card opens your room and the gym, but not the other rooms, and it stops working when you check out. The doors never see your passport.</p>
<h2 id="the-four-roles">The Four Roles</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Role</th>
<th>Who it is in &quot;Sign in with Google&quot; for a photo printing site</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Resource owner</strong></td>
<td>You, the user</td>
</tr>
<tr>
<td><strong>Client</strong></td>
<td>The photo printing site</td>
</tr>
<tr>
<td><strong>Authorization server</strong></td>
<td>Google&#39;s login and consent pages, and its token endpoint</td>
</tr>
<tr>
<td><strong>Resource server</strong></td>
<td>The Google Photos API, which accepts access tokens</td>
</tr>
</tbody></table>
</div>
<p>Before anything works, the client <strong>registers</strong> with the authorization server and gets a <code>client_id</code>, and, if it runs on a server, a <code>client_secret</code>. It also registers its <strong>redirect URIs</strong>: the exact addresses where users may be sent back.</p>
<h2 id="the-authorization-code-flow-step-by-step">The Authorization Code Flow, Step by Step</h2>
<p>This is the flow you should use for almost every app with a user: server-side web apps, single-page apps and mobile apps.</p>
<h3 id="1-the-app-sends-the-user-to-the-authorization-server">1. The App Sends the User to the Authorization Server</h3>
<p>The browser goes to a URL like this (split over lines to read it):</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>https://auth.example.com/authorize</span></span>
<span class="line"><span>  ?response_type=code</span></span>
<span class="line"><span>  &#x26;client_id=photo-print-app</span></span>
<span class="line"><span>  &#x26;redirect_uri=https://print.example.net/callback</span></span>
<span class="line"><span>  &#x26;scope=openid profile email photos.read</span></span>
<span class="line"><span>  &#x26;state=f3Kx9q2LmZ</span></span>
<span class="line"><span>  &#x26;code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM</span></span>
<span class="line"><span>  &#x26;code_challenge_method=S256</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li><code>scope</code> lists what the app asks for. <code>openid</code> turns on OpenID Connect; <code>photos.read</code> is an API permission.</li>
<li><code>state</code> is a random value the app remembers. It comes back in step 3, and the app checks that it matches, which blocks forged callbacks (a form of CSRF).</li>
<li><code>code_challenge</code> is the PKCE part, explained below.</li>
</ul>
<h3 id="2-the-user-logs-in-and-agrees">2. The User Logs In and Agrees</h3>
<p>The authorization server shows its own login page, then a consent screen: &quot;Photo Print wants to see your profile and read your photos.&quot; The app never sees the password, and the user can say no.</p>
<h3 id="3-the-user-comes-back-with-a-code">3. The User Comes Back With a Code</h3>
<p>The authorization server redirects the browser to the registered address:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>https://print.example.net/callback?code=SplxlOBeZQQYbYS6WxSbIA&#x26;state=f3Kx9q2LmZ</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The <strong>authorization code</strong> is short-lived (often 30 to 60 seconds) and works once. It&#39;s not a token yet: it went through the browser&#39;s address bar, so it could end up in history or logs, and it&#39;s useless on its own.</p>
<h3 id="4-the-app-swaps-the-code-for-tokens">4. The App Swaps the Code for Tokens</h3>
<p>The app calls the token endpoint directly, server to server for a web app, or from the app itself for a mobile or single-page app:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -X</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> POST</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://auth.example.com/token</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> grant_type=authorization_code</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> code=SplxlOBeZQQYbYS6WxSbIA</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> redirect_uri=https://print.example.net/callback</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> client_id=photo-print-app</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> client_secret=...</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> code_verifier=dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The answer:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "access_token"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"eyJhbGciOiJSUzI1NiIs..."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "token_type"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Bearer"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "expires_in"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">900</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "refresh_token"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"8xLOxBtZp8..."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "id_token"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"eyJhbGciOiJSUzI1NiIs..."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "scope"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"openid profile email photos.read"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h3 id="5-the-app-calls-the-api">5. The App Calls the API</h3>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://photos.example.com/v1/albums</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Authorization: Bearer eyJhbGciOiJSUzI1NiIs..."</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The API checks the token (signature, expiry, audience, scopes) and answers. When the access token expires, the app uses the refresh token to get a new one, without sending the user through the login again.</p>
<h2 id="pkce-why-the-code-needs-a-secret">PKCE: Why the Code Needs a Secret</h2>
<p><strong>PKCE</strong> (Proof Key for Code Exchange, said &quot;pixy&quot;, RFC 7636) protects the code in step 3. Without it, a malicious app on the same phone that registered the same custom URL scheme, or anything that reads the redirect URL, could grab the code and swap it for tokens.</p>
<p>The trick is simple:</p>
<ol>
<li>Before step 1, the app makes a random secret, the <strong>code verifier</strong> (43 to 128 characters).</li>
<li>It sends only its SHA-256 hash, the <strong>code challenge</strong>, in step 1.</li>
<li>In step 4, it sends the verifier itself. The server hashes it and compares it with the challenge it saved.</li>
</ol>
<p>Someone who stole the code doesn&#39;t have the verifier, and can&#39;t work it out from the hash. Here is how a browser app makes the pair:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> base64Url</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">bytes</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> btoa</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">fromCharCode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">...</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">bytes))</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">replace</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#116329;--shiki-light-font-weight:bold;--shiki-dark:#7EE787;--shiki-dark-font-weight:bold">\\+</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#CF222E;--shiki-dark:#FF7B72">g</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"-"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">replace</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#116329;--shiki-light-font-weight:bold;--shiki-dark:#7EE787;--shiki-dark-font-weight:bold">\\/</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#CF222E;--shiki-dark:#FF7B72">g</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"_"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">replace</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/=</span><span style="color:#CF222E;--shiki-dark:#FF7B72">+$</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">""</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">async</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> createPkcePair</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> verifier</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> base64Url</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(crypto.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getRandomValues</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Uint8Array</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">32</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> hash</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> crypto.subtle.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">digest</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    "SHA-256"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> TextEncoder</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">encode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(verifier),</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  );</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> challenge</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> base64Url</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Uint8Array</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(hash));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { verifier, challenge };</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>32 random bytes give a 43-character verifier. Keep it in <code>sessionStorage</code> (or the server session) until the callback, and always use <code>S256</code>, not <code>plain</code>.</p>
<p>PKCE was first meant for mobile apps, but the current OAuth security advice (RFC 9700, published in January 2025) and the OAuth 2.1 draft ask for it on <strong>every</strong> authorization code flow, even for server apps with a client secret.</p>
<h2 id="the-three-tokens">The Three Tokens</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Token</th>
<th>Format</th>
<th>Read by</th>
<th>Lifetime</th>
<th>Used for</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Access token</strong></td>
<td>Often a JWT, sometimes opaque</td>
<td>The API</td>
<td>Minutes to 1 h</td>
<td>Calling APIs, with <code>Bearer</code></td>
</tr>
<tr>
<td><strong>Refresh token</strong></td>
<td>Opaque random string, usually</td>
<td>The auth server</td>
<td>Days to months</td>
<td>Getting new access tokens</td>
</tr>
<tr>
<td><strong>ID token</strong></td>
<td>Always a JWT (OIDC)</td>
<td>The client app</td>
<td>Minutes</td>
<td>Knowing who logged in, and when</td>
</tr>
</tbody></table>
</div>
<p>Two rules people break all the time:</p>
<ul>
<li><strong>Don&#39;t send the ID token to your API as if it were an access token.</strong> Its <code>aud</code> (audience) is your client ID, not the API, and it says nothing about permissions.</li>
<li><strong>Don&#39;t read the access token in the client.</strong> To the app, it&#39;s an opaque string; its format can change. Use the ID token or the <code>userinfo</code> endpoint to learn about the user.</li>
</ul>
<p>A decoded ID token looks like this (paste one in a <a href="/tools/jwt-decoder/">JWT decoder</a> to see yours):</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "iss"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "sub"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"248289761001"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "aud"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"photo-print-app"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "exp"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796345600</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "iat"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796342000</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "nonce"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"n-0S6_WzA2Mj"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "email"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"ana@example.org"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "name"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Ana Lopez"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Identify users by <code>iss</code> plus <code>sub</code>, never by email: emails change, and some providers let users pick any unverified address. The <code>nonce</code> is like <code>state</code>, but for the ID token: the app sends it in step 1 and checks it comes back unchanged.</p>
<h2 id="which-flow-for-which-app">Which Flow for Which App</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>App</th>
<th>Flow</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>Server-rendered web app</td>
<td>Authorization code + PKCE</td>
<td>The server keeps the client secret and the tokens</td>
</tr>
<tr>
<td>Single-page app (React, Angular, Vue)</td>
<td>Authorization code + PKCE</td>
<td>No secret possible in the browser; PKCE replaces it</td>
</tr>
<tr>
<td>SPA, safest option</td>
<td>Backend-for-frontend (BFF)</td>
<td>A small server holds tokens; the browser has a cookie</td>
</tr>
<tr>
<td>Mobile or desktop app</td>
<td>Authorization code + PKCE</td>
<td>Open the system browser, not an embedded web view</td>
</tr>
<tr>
<td>Service calling another service</td>
<td>Client credentials</td>
<td>No user: the service logs in with its own ID and secret</td>
</tr>
<tr>
<td>TV, console, CLI tool</td>
<td>Device authorization (RFC 8628)</td>
<td>Shows a code to type on a phone, no keyboard needed</td>
</tr>
<tr>
<td><del>Implicit flow</del></td>
<td>Don&#39;t use</td>
<td>Tokens in the URL; replaced by code + PKCE</td>
</tr>
<tr>
<td><del>Resource owner password</del></td>
<td>Don&#39;t use</td>
<td>The app sees the password, which OAuth exists to avoid</td>
</tr>
</tbody></table>
</div>
<p>The <strong>client credentials</strong> flow is the simplest one, with no browser at all:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -X</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> POST</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://auth.example.com/token</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -u</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> billing-service:its-secret</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> grant_type=client_credentials</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> scope=invoices.write</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="oauth-in-spring-boot">OAuth in Spring Boot</h2>
<p>Spring Security does both sides with a dependency and a few properties.</p>
<p>To let users <strong>sign in</strong> (the client side), add <code>spring-boot-starter-oauth2-client</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">spring</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  security</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    oauth2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      client</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        registration</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          google</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">            client-id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">\${GOOGLE_CLIENT_ID}</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">            client-secret</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">\${GOOGLE_CLIENT_SECRET}</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">            scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">openid, profile, email</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Bean</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">SecurityFilterChain </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">security</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(HttpSecurity http) throws Exception {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    http</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">authorizeHttpRequests</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(auth </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> auth</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">requestMatchers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/public/**"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">permitAll</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">anyRequest</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">authenticated</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">())</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">oauth2Login</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(Customizer.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">withDefaults</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">());</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> http.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">build</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Spring builds the authorize URL, the <code>state</code> and the <code>nonce</code>, handles the callback at <code>/login/oauth2/code/google</code>, swaps the code, checks the ID token and puts the user in the session. It always adds PKCE for public clients (no secret), and recent versions can turn it on for clients with a secret too.</p>
<p>To <strong>protect an API</strong> (the resource server side), add <code>spring-boot-starter-oauth2-resource-server</code> and point it to the issuer; it downloads the public keys and checks each access token. The setup is in <a href="/blog/java/securing-a-spring-boot-api/">Securing a Spring Boot API</a>.</p>
<h2 id="discovery-the-provider-s-business-card">Discovery: The Provider&#39;s Business Card</h2>
<p>Every OIDC provider publishes its settings at a fixed address:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>https://accounts.google.com/.well-known/openid-configuration</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>It lists the <code>authorization_endpoint</code>, <code>token_endpoint</code>, <code>userinfo_endpoint</code>, <code>jwks_uri</code> (the public keys for checking tokens), the supported scopes and more. That&#39;s why Spring only needs an <code>issuer-uri</code>: it reads the rest from there.</p>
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
<td>No <code>state</code>, or not checking it</td>
<td>An attacker logs the victim into the attacker&#39;s account</td>
<td>Random <code>state</code> per login, compared on the callback</td>
</tr>
<tr>
<td>No PKCE</td>
<td>A stolen authorization code becomes tokens</td>
<td>PKCE with <code>S256</code> on every code flow</td>
</tr>
<tr>
<td>Loose redirect URI matching (wildcards, prefix)</td>
<td>The code is sent to an attacker&#39;s page</td>
<td>Register exact URIs; the server compares them exactly</td>
</tr>
<tr>
<td>Using the implicit flow in a SPA</td>
<td>Access tokens in the URL, history and <code>Referer</code> headers</td>
<td>Authorization code + PKCE, or a BFF</td>
</tr>
<tr>
<td>Client secret inside a SPA or mobile app</td>
<td>Anyone can extract it from the bundle or the app file</td>
<td>Public client with PKCE; secrets only on servers</td>
</tr>
<tr>
<td>ID token sent to the API</td>
<td>The API trusts a token that wasn&#39;t made for it</td>
<td>APIs accept access tokens and check <code>aud</code></td>
</tr>
<tr>
<td>Users matched by email</td>
<td>Account takeover through an unverified or reused address</td>
<td>Key on <code>iss</code> + <code>sub</code></td>
</tr>
<tr>
<td>Asking for every scope at sign-in</td>
<td>Users refuse a scary consent screen; stolen tokens can do more</td>
<td>Ask for the least, and more later when a feature needs it</td>
</tr>
<tr>
<td>Long-lived access tokens, no refresh rotation</td>
<td>A leaked token works for days</td>
<td>Short access tokens, rotating refresh tokens</td>
</tr>
<tr>
<td>Login in an embedded web view in a mobile app</td>
<td>The app could read the password; Google blocks it</td>
<td>Open the system browser (Custom Tabs, ASWebAuthenticationSession)</td>
</tr>
</tbody></table>
</div>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>OAuth 2.0 gives an app an <strong>access token</strong> to call an API for the user, without the user&#39;s password. OpenID Connect adds an <strong>ID token</strong> that says who logged in.</li>
<li>Four roles: the user, the client app, the authorization server and the resource server (the API).</li>
<li>Use the <strong>authorization code flow with PKCE</strong> for web, single-page and mobile apps: redirect to log in, get a short code back, swap it for tokens with the code verifier.</li>
<li>Always send and check <code>state</code> (and <code>nonce</code> with OIDC), and register exact redirect URIs.</li>
<li>Access tokens go to APIs, ID tokens stay in the app, refresh tokens only go to the authorization server.</li>
<li>Use <strong>client credentials</strong> between services and the <strong>device flow</strong> for TVs and CLIs. Don&#39;t use the implicit or password flows.</li>
<li>In Spring Boot, <code>oauth2Login()</code> signs users in, and the resource server starter checks access tokens on your API.</li>
</ol>
`,headings:[{id:`oauth-vs-openid-connect`,text:`OAuth vs OpenID Connect`},{id:`the-four-roles`,text:`The Four Roles`},{id:`the-authorization-code-flow-step-by-step`,text:`The Authorization Code Flow, Step by Step`},{id:`pkce-why-the-code-needs-a-secret`,text:`PKCE: Why the Code Needs a Secret`},{id:`the-three-tokens`,text:`The Three Tokens`},{id:`which-flow-for-which-app`,text:`Which Flow for Which App`},{id:`oauth-in-spring-boot`,text:`OAuth in Spring Boot`},{id:`discovery-the-provider-s-business-card`,text:`Discovery: The Provider's Business Card`},{id:`common-mistakes`,text:`Common Mistakes`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/web/oauth2-and-openid-connect-explained/`,date:`2026-12-03`}})})}));