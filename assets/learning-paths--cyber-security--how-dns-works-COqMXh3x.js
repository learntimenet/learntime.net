import{j as e,t}from"./LoaderHider-V1FelGKi.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-C4PjNpEx.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`cyber-security`,name:`Cyber Security`,description:`A step-by-step cyber security roadmap for beginners: networks, Linux, scripting, encryption, HTTPS, logins and access control, the OWASP Top 10, web attacks and their fixes, cloud security, incident response, certifications and interview questions.`,keywords:`cyber security roadmap, cybersecurity roadmap, learn cyber security, how to get into cyber security, cyber security for beginners, cyber security learning path, ethical hacking roadmap, soc analyst roadmap, web security basics, cyber security interview questions`,level:`Beginner`,added:`2027-01-02`,prerequisites:`None. You don't need to know how to program: you will read a little code on the way, and write small scripts.`,accentClassName:`bg-red-500`,stages:[{title:`How Computers Talk to Each Other`,description:`Most attacks travel over a network. Before you can spot strange traffic, you need to know what normal traffic looks like.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/cyber-security/what-happens-when-you-type-a-url/`,note:`Follow one page from the address bar to the screen. Every stop on the way (DNS, the connection, the server) is also a place to attack or defend.`,minutes:25,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`tcp-vs-udp`,href:`/blog/web/tcp-vs-udp/`,url:`/learning-paths/cyber-security/tcp-vs-udp/`,note:`Packets, IP addresses and ports. An open port is a door into a machine, so security work often starts by listing them.`,minutes:20,title:`TCP vs UDP, Explained Simply`,kind:`Article`},{id:`how-dns-works`,href:`/blog/web/how-dns-works/`,url:`/learning-paths/cyber-security/how-dns-works/`,note:`DNS turns a name into an address. Whoever can change that answer can send your visitors to a fake site.`,minutes:25,title:`How DNS Works, Explained Step by Step`,kind:`Article`},{id:`forward-proxy-vs-reverse-proxy`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,url:`/learning-paths/cyber-security/forward-proxy-vs-reverse-proxy/`,note:`Companies put a proxy between people and servers to filter and record traffic. Learn which side each kind protects.`,minutes:20,title:`Forward Proxy vs Reverse Proxy, Explained Simply`,kind:`Article`},{id:`computer-networks-quiz`,href:`/quiz/computer-networks/`,url:`/learning-paths/cyber-security/computer-networks-quiz/`,note:"Subnets, routes, NAT and `traceroute`. Reread the explanation of each question you miss: these ideas come back in every later stage.",minutes:10,title:`Computer Networks Quiz`,kind:`Quiz`}]},{title:`Linux and Small Scripts`,description:`Many servers run Linux, and so do many security tools. Get comfortable in a terminal, then let a script do the boring work.`,steps:[{id:`linux-command-line`,href:`/blog/cheatsheet/linux-command-line/`,url:`/learning-paths/cyber-security/linux-command-line/`,note:"Read it once, then keep it open. The `Searching` and `Networking` parts are the ones you will use most in security.",minutes:20,title:`Linux Command Line Cheat Sheet`,kind:`Cheat sheet`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/learning-paths/cyber-security/linux-playground/`,note:"A Linux terminal in your browser, where you can't break anything. Don't skip `Search a log`, `Protect a private key` and `Find the top visitor`: they are small versions of real security tasks.",minutes:60,title:`Linux Terminal Playground`,kind:`Playground`},{id:`linux-file-permissions-explained`,href:`/blog/essentials/linux-file-permissions-explained/`,url:`/learning-paths/cyber-security/linux-file-permissions-explained/`,note:"Who can read, change or run a file. Learn why `chmod 777` is a bad fix, and why attackers look for `setuid` files.",minutes:30,title:`Linux File Permissions Explained: chmod 755, 644 and More`,kind:`Article`},{id:`how-ssh-works`,href:`/blog/essentials/how-ssh-works/`,url:`/learning-paths/cyber-security/how-ssh-works/`,note:"The usual way to log in to a server. Look closely at the part on securing it: keys only, and no direct `root` login.",minutes:30,title:`How SSH Works, Explained Step by Step`,kind:`Article`},{id:`python-playground`,href:`/playgrounds/python/`,url:`/learning-paths/cyber-security/python-playground/`,note:"Python is a common choice for security scripts. `Count words` uses the same idea as counting the failed logins of each address.",minutes:60,title:`Python Playground`,kind:`Playground`}]},{title:`Keep Data Secret`,description:`Encryption hides data, and hashing proves it hasn't changed. Mixing them up is behind many password leaks.`,steps:[{id:`hashing-vs-encryption-vs-encoding`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,url:`/learning-paths/cyber-security/hashing-vs-encryption-vs-encoding/`,note:`Three words that people often confuse. Base64 protects nothing, and passwords must be hashed, never encrypted.`,minutes:25,title:`Hashing vs Encryption vs Encoding, Explained Simply`,kind:`Article`},{id:`how-https-works`,href:`/blog/web/how-https-works/`,url:`/learning-paths/cyber-security/how-https-works/`,note:`See how a browser and a server agree on a secret key in front of everybody, and what a certificate really proves.`,minutes:30,title:`How HTTPS Works: the TLS Handshake, Explained`,kind:`Article`},{id:`aws-encryption-and-secrets`,href:`/blog/aws/aws-encryption-and-secrets/`,url:`/learning-paths/cyber-security/aws-encryption-and-secrets/`,note:`The same ideas at work in a real cloud: keys you never see, data encrypted on disk, and a safe place for passwords.`,minutes:35,title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`,kind:`Article`}]},{title:`Logins and Access`,description:`Stealing a password is often easier than breaking into a server. Learn how apps check who you are, then what you are allowed to do.`,steps:[{id:`authentication-patterns`,href:`/blog/web/authentication-patterns/`,url:`/learning-paths/cyber-security/authentication-patterns/`,note:`Cookies, tokens, API keys, second factors and passkeys. For each one, ask what happens if somebody steals it.`,minutes:30,title:`7 Authentication Patterns Every Developer Should Know`,kind:`Article`},{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/learning-paths/cyber-security/jwt-explained/`,note:`Anyone can read a JWT; only the signature stops them from changing it. The common mistakes at the end are real bugs that testers look for.`,minutes:30,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,kind:`Article`},{id:`oauth2-and-openid-connect-explained`,href:`/blog/web/oauth2-and-openid-connect-explained/`,url:`/learning-paths/cyber-security/oauth2-and-openid-connect-explained/`,note:`What happens behind "Sign in with Google", and why the app never sees your password.`,minutes:35,title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`,kind:`Article`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/learning-paths/cyber-security/aws-iam-explained/`,note:`Give each person and each program only the rights they need. In the cloud, one policy that is too wide can open everything.`,minutes:35,title:`AWS IAM Explained: Users, Roles and Policies for Developers`,kind:`Article`}]},{title:`Web Attacks and Their Fixes`,description:`Learn each attack together with its fix. Only test systems you own or have written permission to test: without it, even a harmless scan can be illegal.`,steps:[{id:`the-owasp-top-10-explained-with-examples`,href:`#coming-soon-the-owasp-top-10-explained-with-examples`,url:`/learning-paths/cyber-security/the-owasp-top-10-explained-with-examples/`,note:`The best-known list of web security risks. It gives you the map, and the words that security teams use.`,minutes:45,title:`The OWASP Top 10, Explained With Examples`,kind:`Coming soon`,comingSoon:!0},{id:`sql-injection-and-prepared-statements`,href:`#coming-soon-sql-injection-and-prepared-statements`,url:`/learning-paths/cyber-security/sql-injection-and-prepared-statements/`,note:`A login field that answers with the whole table of users. See how it happens, and the one habit that prevents it.`,minutes:30,title:`SQL Injection and Prepared Statements`,kind:`Coming soon`,comingSoon:!0},{id:`xss-and-csrf-explained-two-attacks-on-your-visitors`,href:`#coming-soon-xss-and-csrf-explained-two-attacks-on-your-visitors`,url:`/learning-paths/cyber-security/xss-and-csrf-explained-two-attacks-on-your-visitors/`,note:`One runs the attacker's code in your page. The other sends a request in your visitor's name. They need different defenses.`,minutes:40,title:`XSS and CSRF Explained: Two Attacks on Your Visitors`,kind:`Coming soon`,comingSoon:!0},{id:`cors-explained`,href:`/blog/web/cors-explained/`,url:`/learning-paths/cyber-security/cors-explained/`,note:"The browser stops one site from reading the answers of another. Read `What CORS Does Not Do` carefully: many people think it protects the server.",minutes:25,title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,kind:`Article`},{id:`cyber-security-quiz`,href:`/quiz/cyber-security/`,url:`/learning-paths/cyber-security/cyber-security-quiz/`,note:`Phishing links, unsafe queries, a leaked key, ransomware. Say why each wrong answer is wrong before you read the explanation.`,minutes:10,title:`Cyber Security Quiz`,kind:`Quiz`},{id:`build-a-home-security-lab-practice-attacks-safely-and-legally`,href:`#coming-soon-build-a-home-security-lab-practice-attacks-safely-and-legally`,url:`/learning-paths/cyber-security/build-a-home-security-lab-practice-attacks-safely-and-legally/`,note:`Run an app that is weak on purpose, on a network cut off from the rest. You can attack it as much as you like, then fix it.`,minutes:90,title:`Build a Home Security Lab: Practice Attacks Safely and Legally`,kind:`Coming soon`,comingSoon:!0}]},{title:`Protect, Detect, Respond`,description:`No defense stops everything. Good teams make attacks harder, notice them early, and know what to do on a bad day.`,steps:[{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/cyber-security/rate-limiter/`,note:`A program can try thousands of passwords a minute. A limit per account and per address slows it down a lot.`,minutes:40,title:`Design a Rate Limiter for an API`,kind:`Article`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/cyber-security/git-playground/`,note:`Security work involves reading other people's code and its history. Learn commits and branches here, before the next step.`,minutes:45,title:`Git Playground`,kind:`Playground`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/cyber-security/gitleaks-explained/`,note:`Find passwords and keys left in a Git repository, including in old commits. If you find one, replace the key first and clean up after.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`},{id:`reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,href:`#coming-soon-reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,url:`/learning-paths/cyber-security/reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack/`,note:`A hundred failed logins, then one that works. Learn to see the story in the lines, and to tell a real alert from noise.`,minutes:45,title:`Reading Security Logs: What a SIEM Does and How to Spot an Attack`,kind:`Coming soon`,comingSoon:!0},{id:`incident-response-step-by-step-contain-remove-recover-learn`,href:`#coming-soon-incident-response-step-by-step-contain-remove-recover-learn`,url:`/learning-paths/cyber-security/incident-response-step-by-step-contain-remove-recover-learn/`,note:`Who to call, what to unplug and what to keep as evidence. Decide it before the attack, not during it.`,minutes:40,title:`Incident Response Step by Step: Contain, Remove, Recover, Learn`,kind:`Coming soon`,comingSoon:!0}]},{title:`Get Your First Security Job`,description:`Security is a family of jobs. Choose one to aim for, prove what you can do, and prepare to explain it simply.`,steps:[{id:`cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,href:`#coming-soon-cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,url:`/learning-paths/cyber-security/cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer/`,note:`One watches the alerts, one attacks with permission, one builds the defenses. Compare their days before you choose.`,minutes:25,title:`Cyber Security Jobs Compared: SOC Analyst, Penetration Tester, Security Engineer`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-certifications-for-beginners-which-one-to-choose`,href:`#coming-soon-cyber-security-certifications-for-beginners-which-one-to-choose`,url:`/learning-paths/cyber-security/cyber-security-certifications-for-beginners-which-one-to-choose/`,note:`A certificate can help your CV get read, but it doesn't replace practice. Check what the job ads near you ask for before you pay.`,minutes:25,title:`Cyber Security Certifications for Beginners: Which One to Choose`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-interview-questions-and-answers`,href:`#coming-soon-cyber-security-interview-questions-and-answers`,url:`/learning-paths/cyber-security/cyber-security-interview-questions-and-answers/`,note:`Expect to explain an attack and its fix in plain words, and to say what you would do first after an alert.`,minutes:60,title:`Cyber Security Interview Questions and Answers`,kind:`Coming soon`,comingSoon:!0},{id:`devops-interview-questions`,href:`/interview/devops/`,url:`/learning-paths/cyber-security/devops-interview-questions/`,note:`Security teams work with DevOps teams every day. Read the questions on secrets, supply chain attacks, logs and alerts.`,minutes:45,title:`DevOps interview questions`,kind:`Interview questions`}]}]},stepId:`how-dns-works`,html:`<p>You type <code>example.com</code>, and a page shows up in a blink. But computers on the internet don&#39;t find each other by name. They use numbers, called <strong>IP addresses</strong>, like <code>203.0.113.10</code>. Something has to turn the name into the number, every time, for every site, in a few milliseconds.</p>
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
`,headings:[{id:`ask-dns-yourself`,text:`Ask DNS Yourself`},{id:`the-four-servers-of-a-lookup`,text:`The Four Servers of a Lookup`},{id:`the-lookup-step-by-step`,text:`The Lookup, Step by Step`},{id:`caching-and-ttl`,text:`Caching and TTL`},{id:`record-types`,text:`Record Types`},{id:`what-dns-runs-on`,text:`What DNS Runs On`},{id:`common-dns-problems`,text:`Common DNS Problems`},{id:`dns-in-short`,text:`DNS in Short`}],article:{urlPath:`/blog/web/how-dns-works/`,date:`2026-12-10`}})})}));