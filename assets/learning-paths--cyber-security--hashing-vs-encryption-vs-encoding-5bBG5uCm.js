import{j as e,t}from"./LoaderHider-BTANuO5-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-NcN57E26.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`cyber-security`,name:`Cyber Security`,description:`A step-by-step cyber security roadmap for beginners: networks, Linux, scripting, encryption, HTTPS, logins and access control, the OWASP Top 10, web attacks and their fixes, cloud security, incident response, certifications and interview questions.`,keywords:`cyber security roadmap, cybersecurity roadmap, learn cyber security, how to get into cyber security, cyber security for beginners, cyber security learning path, ethical hacking roadmap, soc analyst roadmap, web security basics, cyber security interview questions`,level:`Beginner`,added:`2027-01-02`,prerequisites:`None. You don't need to know how to program: you will read a little code on the way, and write small scripts.`,accentClassName:`bg-red-500`,stages:[{title:`How Computers Talk to Each Other`,description:`Most attacks travel over a network. Before you can spot strange traffic, you need to know what normal traffic looks like.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/cyber-security/what-happens-when-you-type-a-url/`,note:`Follow one page from the address bar to the screen. Every stop on the way (DNS, the connection, the server) is also a place to attack or defend.`,minutes:25,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`tcp-vs-udp`,href:`/blog/web/tcp-vs-udp/`,url:`/learning-paths/cyber-security/tcp-vs-udp/`,note:`Packets, IP addresses and ports. An open port is a door into a machine, so security work often starts by listing them.`,minutes:20,title:`TCP vs UDP, Explained Simply`,kind:`Article`},{id:`how-dns-works`,href:`/blog/web/how-dns-works/`,url:`/learning-paths/cyber-security/how-dns-works/`,note:`DNS turns a name into an address. Whoever can change that answer can send your visitors to a fake site.`,minutes:25,title:`How DNS Works, Explained Step by Step`,kind:`Article`},{id:`forward-proxy-vs-reverse-proxy`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,url:`/learning-paths/cyber-security/forward-proxy-vs-reverse-proxy/`,note:`Companies put a proxy between people and servers to filter and record traffic. Learn which side each kind protects.`,minutes:20,title:`Forward Proxy vs Reverse Proxy, Explained Simply`,kind:`Article`},{id:`computer-networks-quiz`,href:`/quiz/computer-networks/`,url:`/learning-paths/cyber-security/computer-networks-quiz/`,note:"Subnets, routes, NAT and `traceroute`. Reread the explanation of each question you miss: these ideas come back in every later stage.",minutes:10,title:`Computer Networks Quiz`,kind:`Quiz`}]},{title:`Linux and Small Scripts`,description:`Many servers run Linux, and so do many security tools. Get comfortable in a terminal, then let a script do the boring work.`,steps:[{id:`linux-command-line`,href:`/blog/cheatsheet/linux-command-line/`,url:`/learning-paths/cyber-security/linux-command-line/`,note:"Read it once, then keep it open. The `Searching` and `Networking` parts are the ones you will use most in security.",minutes:20,title:`Linux Command Line Cheat Sheet`,kind:`Cheat sheet`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/learning-paths/cyber-security/linux-playground/`,note:"A Linux terminal in your browser, where you can't break anything. Don't skip `Search a log`, `Protect a private key` and `Find the top visitor`: they are small versions of real security tasks.",minutes:60,title:`Linux Terminal Playground`,kind:`Playground`},{id:`linux-file-permissions-explained`,href:`/blog/essentials/linux-file-permissions-explained/`,url:`/learning-paths/cyber-security/linux-file-permissions-explained/`,note:"Who can read, change or run a file. Learn why `chmod 777` is a bad fix, and why attackers look for `setuid` files.",minutes:30,title:`Linux File Permissions Explained: chmod 755, 644 and More`,kind:`Article`},{id:`how-ssh-works`,href:`/blog/essentials/how-ssh-works/`,url:`/learning-paths/cyber-security/how-ssh-works/`,note:"The usual way to log in to a server. Look closely at the part on securing it: keys only, and no direct `root` login.",minutes:30,title:`How SSH Works, Explained Step by Step`,kind:`Article`},{id:`python-playground`,href:`/playgrounds/python/`,url:`/learning-paths/cyber-security/python-playground/`,note:"Python is a common choice for security scripts. `Count words` uses the same idea as counting the failed logins of each address.",minutes:60,title:`Python Playground`,kind:`Playground`}]},{title:`Keep Data Secret`,description:`Encryption hides data, and hashing proves it hasn't changed. Mixing them up is behind many password leaks.`,steps:[{id:`hashing-vs-encryption-vs-encoding`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,url:`/learning-paths/cyber-security/hashing-vs-encryption-vs-encoding/`,note:`Three words that people often confuse. Base64 protects nothing, and passwords must be hashed, never encrypted.`,minutes:25,title:`Hashing vs Encryption vs Encoding, Explained Simply`,kind:`Article`},{id:`how-https-works`,href:`/blog/web/how-https-works/`,url:`/learning-paths/cyber-security/how-https-works/`,note:`See how a browser and a server agree on a secret key in front of everybody, and what a certificate really proves.`,minutes:30,title:`How HTTPS Works: the TLS Handshake, Explained`,kind:`Article`},{id:`aws-encryption-and-secrets`,href:`/blog/aws/aws-encryption-and-secrets/`,url:`/learning-paths/cyber-security/aws-encryption-and-secrets/`,note:`The same ideas at work in a real cloud: keys you never see, data encrypted on disk, and a safe place for passwords.`,minutes:35,title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`,kind:`Article`}]},{title:`Logins and Access`,description:`Stealing a password is often easier than breaking into a server. Learn how apps check who you are, then what you are allowed to do.`,steps:[{id:`authentication-patterns`,href:`/blog/web/authentication-patterns/`,url:`/learning-paths/cyber-security/authentication-patterns/`,note:`Cookies, tokens, API keys, second factors and passkeys. For each one, ask what happens if somebody steals it.`,minutes:30,title:`7 Authentication Patterns Every Developer Should Know`,kind:`Article`},{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/learning-paths/cyber-security/jwt-explained/`,note:`Anyone can read a JWT; only the signature stops them from changing it. The common mistakes at the end are real bugs that testers look for.`,minutes:30,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,kind:`Article`},{id:`oauth2-and-openid-connect-explained`,href:`/blog/web/oauth2-and-openid-connect-explained/`,url:`/learning-paths/cyber-security/oauth2-and-openid-connect-explained/`,note:`What happens behind "Sign in with Google", and why the app never sees your password.`,minutes:35,title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`,kind:`Article`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/learning-paths/cyber-security/aws-iam-explained/`,note:`Give each person and each program only the rights they need. In the cloud, one policy that is too wide can open everything.`,minutes:35,title:`AWS IAM Explained: Users, Roles and Policies for Developers`,kind:`Article`}]},{title:`Web Attacks and Their Fixes`,description:`Learn each attack together with its fix. Only test systems you own or have written permission to test: without it, even a harmless scan can be illegal.`,steps:[{id:`the-owasp-top-10-explained-with-examples`,href:`#coming-soon-the-owasp-top-10-explained-with-examples`,url:`/learning-paths/cyber-security/the-owasp-top-10-explained-with-examples/`,note:`The best-known list of web security risks. It gives you the map, and the words that security teams use.`,minutes:45,title:`The OWASP Top 10, Explained With Examples`,kind:`Coming soon`,comingSoon:!0},{id:`sql-injection-and-prepared-statements`,href:`#coming-soon-sql-injection-and-prepared-statements`,url:`/learning-paths/cyber-security/sql-injection-and-prepared-statements/`,note:`A login field that answers with the whole table of users. See how it happens, and the one habit that prevents it.`,minutes:30,title:`SQL Injection and Prepared Statements`,kind:`Coming soon`,comingSoon:!0},{id:`xss-and-csrf-explained-two-attacks-on-your-visitors`,href:`#coming-soon-xss-and-csrf-explained-two-attacks-on-your-visitors`,url:`/learning-paths/cyber-security/xss-and-csrf-explained-two-attacks-on-your-visitors/`,note:`One runs the attacker's code in your page. The other sends a request in your visitor's name. They need different defenses.`,minutes:40,title:`XSS and CSRF Explained: Two Attacks on Your Visitors`,kind:`Coming soon`,comingSoon:!0},{id:`cors-explained`,href:`/blog/web/cors-explained/`,url:`/learning-paths/cyber-security/cors-explained/`,note:"The browser stops one site from reading the answers of another. Read `What CORS Does Not Do` carefully: many people think it protects the server.",minutes:25,title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,kind:`Article`},{id:`cyber-security-quiz`,href:`/quiz/cyber-security/`,url:`/learning-paths/cyber-security/cyber-security-quiz/`,note:`Phishing links, unsafe queries, a leaked key, ransomware. Say why each wrong answer is wrong before you read the explanation.`,minutes:10,title:`Cyber Security Quiz`,kind:`Quiz`},{id:`build-a-home-security-lab-practice-attacks-safely-and-legally`,href:`#coming-soon-build-a-home-security-lab-practice-attacks-safely-and-legally`,url:`/learning-paths/cyber-security/build-a-home-security-lab-practice-attacks-safely-and-legally/`,note:`Run an app that is weak on purpose, on a network cut off from the rest. You can attack it as much as you like, then fix it.`,minutes:90,title:`Build a Home Security Lab: Practice Attacks Safely and Legally`,kind:`Coming soon`,comingSoon:!0}]},{title:`Protect, Detect, Respond`,description:`No defense stops everything. Good teams make attacks harder, notice them early, and know what to do on a bad day.`,steps:[{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/cyber-security/rate-limiter/`,note:`A program can try thousands of passwords a minute. A limit per account and per address slows it down a lot.`,minutes:40,title:`Design a Rate Limiter for an API`,kind:`Article`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/cyber-security/git-playground/`,note:`Security work involves reading other people's code and its history. Learn commits and branches here, before the next step.`,minutes:45,title:`Git Playground`,kind:`Playground`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/cyber-security/gitleaks-explained/`,note:`Find passwords and keys left in a Git repository, including in old commits. If you find one, replace the key first and clean up after.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`},{id:`reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,href:`#coming-soon-reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,url:`/learning-paths/cyber-security/reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack/`,note:`A hundred failed logins, then one that works. Learn to see the story in the lines, and to tell a real alert from noise.`,minutes:45,title:`Reading Security Logs: What a SIEM Does and How to Spot an Attack`,kind:`Coming soon`,comingSoon:!0},{id:`incident-response-step-by-step-contain-remove-recover-learn`,href:`#coming-soon-incident-response-step-by-step-contain-remove-recover-learn`,url:`/learning-paths/cyber-security/incident-response-step-by-step-contain-remove-recover-learn/`,note:`Who to call, what to unplug and what to keep as evidence. Decide it before the attack, not during it.`,minutes:40,title:`Incident Response Step by Step: Contain, Remove, Recover, Learn`,kind:`Coming soon`,comingSoon:!0}]},{title:`Get Your First Security Job`,description:`Security is a family of jobs. Choose one to aim for, prove what you can do, and prepare to explain it simply.`,steps:[{id:`cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,href:`#coming-soon-cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,url:`/learning-paths/cyber-security/cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer/`,note:`One watches the alerts, one attacks with permission, one builds the defenses. Compare their days before you choose.`,minutes:25,title:`Cyber Security Jobs Compared: SOC Analyst, Penetration Tester, Security Engineer`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-certifications-for-beginners-which-one-to-choose`,href:`#coming-soon-cyber-security-certifications-for-beginners-which-one-to-choose`,url:`/learning-paths/cyber-security/cyber-security-certifications-for-beginners-which-one-to-choose/`,note:`A certificate can help your CV get read, but it doesn't replace practice. Check what the job ads near you ask for before you pay.`,minutes:25,title:`Cyber Security Certifications for Beginners: Which One to Choose`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-interview-questions-and-answers`,href:`#coming-soon-cyber-security-interview-questions-and-answers`,url:`/learning-paths/cyber-security/cyber-security-interview-questions-and-answers/`,note:`Expect to explain an attack and its fix in plain words, and to say what you would do first after an alert.`,minutes:60,title:`Cyber Security Interview Questions and Answers`,kind:`Coming soon`,comingSoon:!0},{id:`devops-interview-questions`,href:`/interview/devops/`,url:`/learning-paths/cyber-security/devops-interview-questions/`,note:`Security teams work with DevOps teams every day. Read the questions on secrets, supply chain attacks, logs and alerts.`,minutes:45,title:`DevOps interview questions`,kind:`Interview questions`}]}]},stepId:`hashing-vs-encryption-vs-encoding`,html:`<p>Encoding, encryption and hashing all turn readable data into something that looks like random letters. That&#39;s why people mix them up, and it&#39;s how passwords end up &quot;protected&quot; with Base64. The three do very different jobs:</p>
<ul>
<li><strong>Encoding</strong> changes how data is written, so another system can carry it. Anyone can undo it.</li>
<li><strong>Encryption</strong> hides data with a key. Only someone with the key can turn it back.</li>
<li><strong>Hashing</strong> makes a fixed-size fingerprint of data. Nobody can turn it back; you can only compare.</li>
</ul>
<p>The rest of this article shows each one with commands you can run in a terminal (Linux, macOS, or WSL on Windows), then how to choose.</p>
<h2 id="at-a-glance">At a Glance</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Encoding</th>
<th>Encryption</th>
<th>Hashing</th>
</tr>
</thead>
<tbody><tr>
<td>Goal</td>
<td>Carry data safely through a system</td>
<td>Keep data secret</td>
<td>Check data without keeping it</td>
</tr>
<tr>
<td>Needs a key</td>
<td>No</td>
<td>Yes</td>
<td>No (a salt for passwords)</td>
</tr>
<tr>
<td>Reversible</td>
<td>Yes, by anyone</td>
<td>Yes, with the key</td>
<td>No</td>
</tr>
<tr>
<td>Output size</td>
<td>Grows with the input</td>
<td>Grows with the input</td>
<td>Always the same (32 bytes for SHA-256)</td>
</tr>
<tr>
<td>Examples</td>
<td>Base64, URL encoding, UTF-8</td>
<td>AES, ChaCha20, RSA</td>
<td>SHA-256, bcrypt, Argon2</td>
</tr>
<tr>
<td>Typical use</td>
<td>Email attachments, data URLs, JWT parts</td>
<td>Files, disks, HTTPS traffic, API tokens</td>
<td>Passwords, file checksums, Git commits</td>
</tr>
</tbody></table>
</div>
<h2 id="encoding-change-the-format-not-the-secrecy">Encoding: Change the Format, Not the Secrecy</h2>
<p>Some systems only handle text. Email, JSON, URLs and HTTP headers were all built for a limited set of characters, so you can&#39;t drop raw bytes (an image, a key, a binary file) into them. Encoding rewrites the bytes using only characters the system accepts.</p>
<p><strong>Base64</strong> is the most common one. It uses 64 safe characters (<code>A</code>–<code>Z</code>, <code>a</code>–<code>z</code>, <code>0</code>–<code>9</code>, <code>+</code> and <code>/</code>), with <code>=</code> for padding at the end:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">echo</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -n</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> hello</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> |</span><span style="color:#953800;--shiki-dark:#FFA657"> base64</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># aGVsbG8=</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">echo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> aGVsbG8=</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> |</span><span style="color:#953800;--shiki-dark:#FFA657"> base64</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -d</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># hello</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>-n</code> stops <code>echo</code> from adding a newline, which would change the result. There&#39;s no key and no password: <code>base64 -d</code> decodes anything encoded with Base64. The output is also about a third bigger than the input, since every 3 bytes become 4 characters.</p>
<p>You meet Base64 in email attachments, <code>data:</code> URLs in CSS and HTML, HTTP Basic authentication headers, and the three parts of a <a href="/blog/web/jwt-explained/">JWT</a>. Paste any JWT into a decoder and you can read its payload, because it&#39;s only encoded, not encrypted.</p>
<p>Other encodings you use every day:</p>
<ul>
<li><strong>URL encoding</strong> (percent encoding): a space becomes <code>%20</code> and <code>&amp;</code> becomes <code>%26</code>, so they don&#39;t break the URL.</li>
<li><strong>UTF-8</strong>: turns text into bytes, like <code>é</code> into the two bytes <code>C3 A9</code>.</li>
<li><strong>Hex</strong>: writes each byte as two characters from <code>0</code>–<code>9</code> and <code>a</code>–<code>f</code>.</li>
</ul>
<p>The rule: <strong>encoding is for compatibility, never for security.</strong> If a config file or a database holds a Base64 string, treat it as plain text, because anyone who sees it can read it.</p>
<h2 id="encryption-hide-data-with-a-key">Encryption: Hide Data With a Key</h2>
<p>Encryption scrambles data so that only someone with the right key can read it. The scrambled output is called ciphertext. Here <code>openssl</code> encrypts <code>hello</code> with AES-256, using the password <code>secret</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">echo</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -n</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> hello</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ></span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.txt</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> aes256</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -pbkdf2</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -k</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> secret</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -in</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.txt</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># U2FsdGVkX1/tAr8WoKKYkER8ECzlwa7jWc6v8DfTMBk=</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> aes256</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -pbkdf2</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -k</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> secret</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -in</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.txt</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># U2FsdGVkX183BHetE1aW2dFRKQjGZLPFuKEjtmHwpgM=</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The same input gives a different output each time, because <code>openssl</code> mixes in a random <strong>salt</strong>. That&#39;s on purpose: someone who sees two ciphertexts can&#39;t tell that they hide the same message. Your output will differ from the one above for the same reason. (<code>-pbkdf2</code> turns the password into a key in a slow, safe way, and <code>-a</code> prints the result in Base64, so encryption and encoding are used together here.)</p>
<p>To read it back, decrypt with <code>-d</code> and the same password:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> aes256</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -pbkdf2</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -k</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> secret</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -in</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.txt</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ></span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.enc</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> aes256</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -d</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -pbkdf2</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -k</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> secret</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -in</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.enc</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># hello</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> aes256</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -d</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -pbkdf2</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -k</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> wrong</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -in</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.enc</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># bad decrypt</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>A password on the command line ends up in your shell history, so in real scripts, leave out <code>-k</code> and let <code>openssl</code> ask for it.</p>
<h3 id="symmetric-and-asymmetric-encryption">Symmetric and Asymmetric Encryption</h3>
<p>There are two families:</p>
<ul>
<li><strong>Symmetric</strong> encryption uses one key to lock and unlock, like the AES example above. It&#39;s fast, so it protects large amounts of data: files, disks, databases, and the traffic of an HTTPS connection. The hard part is sharing the key safely.</li>
<li><strong>Asymmetric</strong> (public key) encryption uses a pair of keys. Anyone can lock data with your <strong>public key</strong>, but only your <strong>private key</strong> unlocks it. RSA and elliptic-curve cryptography are the common ones. It&#39;s much slower, so it&#39;s mostly used to agree on keys and to sign things.</li>
</ul>
<p>HTTPS uses both: public key cryptography during the TLS handshake to prove who the server is and agree on a shared key, then symmetric encryption for the rest of the connection. <a href="/blog/web/how-https-works/">How HTTPS works</a> goes through the steps.</p>
<p>Use encryption when you <strong>need the original data back later</strong>: an API token your app sends to another service, a customer&#39;s address, a backup file.</p>
<h2 id="hashing-a-one-way-fingerprint">Hashing: A One-Way Fingerprint</h2>
<p>A hash function turns any input, a word or a 4 GB file, into a short fingerprint of a fixed size. SHA-256 always gives 256 bits, written as 64 hex characters:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">echo</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -n</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> hello</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> |</span><span style="color:#953800;--shiki-dark:#FFA657"> sha256sum</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824  -</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">echo</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -n</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> Hello</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> |</span><span style="color:#953800;--shiki-dark:#FFA657"> sha256sum</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># 185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969  -</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>(On macOS, use <code>shasum -a 256</code> instead of <code>sha256sum</code>.) A good hash function has three properties:</p>
<ol>
<li><strong>Deterministic</strong>: the same input always gives the same hash, on any machine.</li>
<li><strong>One way</strong>: there&#39;s no key and no &quot;unhash&quot;. Given only the hash, the only way to find the input is to guess inputs and hash them.</li>
<li><strong>Small change, big difference</strong>: changing one letter, <code>h</code> to <code>H</code>, gives a hash that looks completely unrelated. Finding two inputs with the same hash (a collision) should be practically impossible.</li>
</ol>
<p>That makes hashes good for checking data without keeping or trusting it:</p>
<ul>
<li><strong>Downloads</strong>: a project publishes the SHA-256 of a file; you hash what you downloaded and compare. A single changed byte gives a different hash.</li>
<li><strong>Git</strong>: every commit, file and folder is named by its hash, so history can&#39;t be changed silently.</li>
<li><strong>Caching and deduplication</strong>: the same content gives the same hash, so it makes a good key.</li>
</ul>
<p>MD5 and SHA-1 are broken: researchers can create collisions on purpose. Don&#39;t use them for security; prefer SHA-256 or newer. (Git still uses SHA-1 by default, with extra collision detection, and is moving to SHA-256.)</p>
<h2 id="how-to-store-passwords">How to Store Passwords</h2>
<p>Passwords are where the difference matters most. Your server must check a password at every login, but it should never be able to show it, even to an admin, even after a database leak. That&#39;s exactly what a hash gives you.</p>
<p>When a user signs up, the server stores a hash of their password. At login:</p>
<ol>
<li>The user sends their email and password over HTTPS.</li>
<li>The server loads the stored hash for that email.</li>
<li>It hashes the password just typed, with the same salt and settings, and compares the two hashes.</li>
<li>If they match, the password was right. The real password was never stored.</li>
</ol>
<p>But a plain SHA-256 of the password is <strong>not</strong> enough, for two reasons:</p>
<ul>
<li><strong>It&#39;s too fast.</strong> A modern GPU computes billions of SHA-256 hashes per second, so an attacker with your leaked database can try every common password in minutes.</li>
<li><strong>Same password, same hash.</strong> Without a salt, everyone who chose <code>password123</code> has the same hash. Crack it once and you&#39;ve cracked them all, and precomputed tables of hashes (&quot;rainbow tables&quot;) make it instant.</li>
</ul>
<p>So password hashing uses functions built for the job:</p>
<ul>
<li>A <strong>salt</strong>: random bytes, different for every user, mixed into the hash and stored next to it. Equal passwords get different hashes, and precomputed tables become useless.</li>
<li>A <strong>slow, tunable cost</strong>: <strong>bcrypt</strong>, <strong>scrypt</strong> and <strong>Argon2</strong> are designed to take a noticeable time per guess (often tens of milliseconds) and, for scrypt and Argon2, a lot of memory. You won&#39;t notice it at login, but it makes guessing millions of passwords far more expensive.</li>
</ul>
<p>A bcrypt hash keeps everything it needs in one string: the algorithm version, the cost and the salt, then the hash, like <code>$2b$12$</code> followed by 53 more characters. Most frameworks hash this way for you: Spring Security&#39;s <code>BCryptPasswordEncoder</code>, Django&#39;s password hashers, the <code>bcrypt</code> and <code>argon2</code> packages for Node.js and Python. OWASP recommends Argon2id for new projects, with bcrypt or scrypt as solid choices.</p>
<p>Node.js has scrypt built in, so you can try it without installing anything:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { randomBytes, scryptSync, timingSafeEqual } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "node:crypto"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> hashPassword</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">password</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> salt</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> randomBytes</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">16</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> hash</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> scryptSync</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(password, salt, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">64</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> \`\${</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">salt</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">toString</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hex"</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">)</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">}:\${</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">hash</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">toString</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hex"</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">)</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">}\`</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> checkPassword</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">password</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">stored</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#0550AE;--shiki-dark:#79C0FF">saltHex</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">hashHex</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> stored.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">split</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">":"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> hash</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> scryptSync</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(password, Buffer.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">from</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(saltHex, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hex"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">), </span><span style="color:#0550AE;--shiki-dark:#79C0FF">64</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> timingSafeEqual</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(hash, Buffer.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">from</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(hashHex, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hex"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> stored</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> hashPassword</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"correct horse battery staple"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">console.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">log</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">checkPassword</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"correct horse battery staple"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, stored)); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// true</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">console.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">log</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">checkPassword</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"password123"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, stored)); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// false</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Save it as <code>passwords.mjs</code> and run <code>node passwords.mjs</code>. <code>timingSafeEqual</code> compares in constant time, so an attacker can&#39;t learn how many bytes matched by measuring the response time.</p>
<h2 id="which-one-should-you-use">Which One Should You Use?</h2>
<p>Ask two questions: <strong>do you need the data back</strong>, and <strong>who should be able to read it?</strong></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>You want to…</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td>Put binary data in JSON, a URL, an email or a header</td>
<td>Encoding (Base64, URL encoding)</td>
</tr>
<tr>
<td>Keep data secret, and read it again later</td>
<td>Encryption (AES, or a library that picks for you)</td>
</tr>
<tr>
<td>Store user passwords</td>
<td>A slow, salted hash (Argon2id, bcrypt)</td>
</tr>
<tr>
<td>Check that a file wasn&#39;t changed</td>
<td>A hash (SHA-256)</td>
</tr>
<tr>
<td>Send data over the network privately</td>
<td>HTTPS (TLS), which encrypts for you</td>
</tr>
</tbody></table>
</div>
<h2 id="common-mistakes">Common Mistakes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Mistake</th>
<th>What happens</th>
<th>Do this instead</th>
</tr>
</thead>
<tbody><tr>
<td>&quot;Securing&quot; secrets with Base64</td>
<td>Anyone who sees the string decodes it in one command</td>
<td>Encrypt it, or keep it in a secrets manager</td>
</tr>
<tr>
<td>Encrypting passwords</td>
<td>Whoever steals the key decrypts every password at once</td>
<td>Hash them with Argon2id or bcrypt</td>
</tr>
<tr>
<td>Hashing passwords with plain SHA-256 or MD5</td>
<td>Leaked hashes are cracked by the billion per second, equal passwords share a hash</td>
<td>A slow, salted password hash</td>
</tr>
<tr>
<td>One salt for every user</td>
<td>Equal passwords still get equal hashes</td>
<td>A new random salt per password</td>
</tr>
<tr>
<td>Writing your own encryption</td>
<td>Small mistakes break it in ways tests won&#39;t show</td>
<td>A well-known library and its defaults</td>
</tr>
<tr>
<td>Putting secrets in a JWT payload</td>
<td>The payload is only Base64url-encoded: anyone can read it</td>
<td>Keep secrets on the server</td>
</tr>
</tbody></table>
</div>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li><strong>Encoding</strong> (Base64, URL encoding) changes the format so data fits a system. No key; anyone can undo it.</li>
<li><strong>Encryption</strong> (AES, RSA) hides data with a key. Only the key holder can turn it back. Use it for data you need again.</li>
<li><strong>Hashing</strong> (SHA-256) makes a fixed-size, one-way fingerprint. The same input always gives the same hash.</li>
<li><strong>Store passwords with a slow, salted hash</strong>: Argon2id, bcrypt or scrypt, never encryption, never Base64, never plain SHA-256.</li>
<li>Base64 is not encryption, and encryption is not hashing.</li>
</ol>
`,headings:[{id:`at-a-glance`,text:`At a Glance`},{id:`encoding-change-the-format-not-the-secrecy`,text:`Encoding: Change the Format, Not the Secrecy`},{id:`encryption-hide-data-with-a-key`,text:`Encryption: Hide Data With a Key`},{id:`hashing-a-one-way-fingerprint`,text:`Hashing: A One-Way Fingerprint`},{id:`how-to-store-passwords`,text:`How to Store Passwords`},{id:`which-one-should-you-use`,text:`Which One Should You Use?`},{id:`common-mistakes`,text:`Common Mistakes`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/web/hashing-vs-encryption-vs-encoding/`,date:`2026-12-16`}})})}));