import{j as e,t}from"./LoaderHider-Bv2I8lsq.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CGXIm78H.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`7 Authentication Patterns Every Developer Should Know`,description:`Session cookies, JWT tokens, API keys, OAuth and OpenID Connect, magic links, multi-factor authentication and passkeys. How each one works, where it fits, the mistakes to avoid, and how to pick the right one for your app.`,date:`2026-12-12`,urlPath:`/blog/web/authentication-patterns/`,html:`<p>Every app has to answer one question before anything else: <strong>who is making this request?</strong> That&#39;s authentication. (What they&#39;re allowed to do is authorization, a separate step.) There are a handful of common ways to answer it, and most real apps combine two or three. Here are the seven you&#39;ll meet most often, how each works, and when to use it.</p>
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
`,headings:[{id:`1-session-cookies`,text:`1. Session Cookies`},{id:`2-tokens-jwt`,text:`2. Tokens (JWT)`},{id:`3-api-keys`,text:`3. API Keys`},{id:`4-oauth-2-0-and-openid-connect`,text:`4. OAuth 2.0 and OpenID Connect`},{id:`5-magic-links`,text:`5. Magic Links`},{id:`6-multi-factor-authentication-mfa`,text:`6. Multi-Factor Authentication (MFA)`},{id:`7-passkeys`,text:`7. Passkeys`},{id:`comparing-them`,text:`Comparing Them`},{id:`which-one-should-you-use`,text:`Which One Should You Use?`},{id:`in-short`,text:`In Short`}],parents:[],related:[{title:`TCP vs UDP, Explained Simply`,description:`What TCP and UDP are, how the TCP three-way handshake, acknowledgments and retransmission work, why UDP is faster, and which one to pick for web pages, APIs, DNS, video calls and games, with commands you can run yourself.`,date:`2026-12-12`,urlPath:`/blog/web/tcp-vs-udp/`},{title:`How HTTPS Works: the TLS Handshake, Explained`,description:`What the S in HTTPS really does. Encryption, integrity and certificates, the TLS 1.3 handshake step by step, how your browser decides to trust a site, and session keys, with commands you can run yourself.`,date:`2026-12-11`,urlPath:`/blog/web/how-https-works/`},{title:`How DNS Works, Explained Step by Step`,description:`How a name like example.com becomes an IP address. Resolvers, root servers, TLDs, authoritative name servers, caching and TTL, and the record types you'll meet, with a short video and dig commands you can run yourself.`,date:`2026-12-10`,urlPath:`/blog/web/how-dns-works/`},{title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`,description:`What OAuth 2.0 and OpenID Connect really do, the four roles, the authorization code flow with PKCE step by step, access, refresh and ID tokens, which flow to pick for web, mobile, machines and TVs, and the mistakes that leak accounts.`,date:`2026-12-03`,urlPath:`/blog/web/oauth2-and-openid-connect-explained/`}],relatedPages:[{title:`JWT Decoder`,description:`Decode JSON Web Tokens online for free. See the header and payload as formatted JSON, and when the token was issued and expires. Runs in your browser.`,urlPath:`/tools/jwt-decoder/`},{title:`Password Generator`,description:`Generate strong, random passwords online for free, with your browser's secure random generator. Choose the length and characters, and see how strong each one is.`,urlPath:`/tools/password-generator/`},{title:`Hash Generator`,description:`Generate MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text or files online for free, and check a file against its checksum. Runs in your browser.`,urlPath:`/tools/hash-generator/`},{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}],youtubeId:`2qibyASw5qA`},learningPaths:[{slug:`backend`,name:`Backend Development`,href:`/blog/web/authentication-patterns/`,stepNumber:29,stepCount:42,stageNumber:6,stageTitle:`Login and Security`,previous:{href:`/learning-paths/backend/hashing-vs-encryption-vs-encoding/`,title:`Hashing vs Encryption vs Encoding, Explained Simply`},next:{href:`/learning-paths/backend/jwt-explained/`,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`}},{slug:`full-stack`,name:`Full Stack Development`,href:`/blog/web/authentication-patterns/`,stepNumber:31,stepCount:45,stageNumber:6,stageTitle:`Login, Security and Tests`,previous:{href:`/learning-paths/full-stack/hashing-vs-encryption-vs-encoding/`,title:`Hashing vs Encryption vs Encoding, Explained Simply`},next:{href:`/learning-paths/full-stack/gitleaks-explained/`,title:`Gitleaks Explained: Find Secrets in Your Git Repository`}},{slug:`cyber-security`,name:`Cyber Security`,href:`/blog/web/authentication-patterns/`,stepNumber:14,stepCount:32,stageNumber:4,stageTitle:`Logins and Access`,previous:{href:`/learning-paths/cyber-security/aws-encryption-and-secrets/`,title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`},next:{href:`/learning-paths/cyber-security/jwt-explained/`,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`}}]})})}));