import{j as e,t}from"./LoaderHider-BLLmzri8.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-BRVIPYL5.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,description:`What a JWT is made of, how the signature is checked, which claims to validate, where to store tokens in a browser, access and refresh tokens, JWT vs session cookies, and the mistakes that turn tokens into security holes.`,date:`2026-12-01`,urlPath:`/blog/web/jwt-explained/`,html:`<p>You log in to an app, and every request after that carries a header like this:</p>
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
`,headings:[{id:`the-three-parts`,text:`The Three Parts`},{id:`standard-claims`,text:`Standard Claims`},{id:`how-the-server-checks-a-token`,text:`How the Server Checks a Token`},{id:`hs256-vs-rs256`,text:`HS256 vs RS256`},{id:`signing-and-checking-in-code`,text:`Signing and Checking in Code`},{id:`access-tokens-and-refresh-tokens`,text:`Access Tokens and Refresh Tokens`},{id:`where-to-store-a-jwt-in-the-browser`,text:`Where to Store a JWT in the Browser`},{id:`jwt-vs-session-cookies`,text:`JWT vs Session Cookies`},{id:`common-mistakes`,text:`Common Mistakes`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Web Push Notifications Explained: How They Work and How to Send One`,description:`How web push notifications reach a user whose tab is closed, from the service worker, the permission prompt and the push subscription to VAPID keys, sending from a Node.js server, handling clicks and cleaning up expired subscriptions.`,date:`2026-11-29`,urlPath:`/blog/web/web-push-notifications-explained/`},{title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,description:`How browsers and CDNs decide whether to reuse a response, with Cache-Control, ETag, Last-Modified and 304 Not Modified. Plus the settings that work for HTML, versioned assets, APIs and private data.`,date:`2026-11-21`,urlPath:`/blog/web/http-caching-explained/`},{title:`REST API Design: 10 Rules That Age Well`,description:`Resource names, HTTP methods, status codes, errors, pagination, filtering, versioning and idempotency. Ten practical rules for APIs that clients find easy to use and you find easy to change.`,date:`2026-11-21`,urlPath:`/blog/web/rest-api-design-best-practices/`},{title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,description:`What the same-origin policy protects, what CORS headers the server must send, when the browser sends a preflight OPTIONS request, how credentials change the rules, and how to fix the most common CORS errors.`,date:`2026-11-20`,urlPath:`/blog/web/cors-explained/`}],relatedPages:[{title:`JWT Decoder`,description:`Decode JSON Web Tokens online for free. See the header and payload as formatted JSON, and when the token was issued and expires. Runs in your browser.`,urlPath:`/tools/jwt-decoder/`},{title:`Base64 Encoder and Decoder`,description:`Encode text to Base64 and decode Base64 back to text online for free. Supports UTF-8 and emoji, and the URL-safe alphabet used in JWTs. Runs in your browser.`,urlPath:`/tools/base64/`},{title:`Spring interview questions`,description:`Practice Spring Boot and microservices interview questions on dependency injection, startup, transactions, error handling, HTTP clients, and REST or Kafka, with clear answers.`,urlPath:`/interview/spring/`},{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}]},learningPaths:[{slug:`backend`,name:`Backend Development`,href:`/blog/web/jwt-explained/`,stepNumber:30,stepCount:42,stageNumber:6,stageTitle:`Login and Security`,previous:{href:`/learning-paths/backend/authentication-patterns/`,title:`7 Authentication Patterns Every Developer Should Know`},next:{href:`/learning-paths/backend/securing-a-spring-boot-api/`,title:`Securing a Spring Boot API: Authentication Basics`}},{slug:`cyber-security`,name:`Cyber Security`,href:`/blog/web/jwt-explained/`,stepNumber:15,stepCount:32,stageNumber:4,stageTitle:`Logins and Access`,previous:{href:`/learning-paths/cyber-security/authentication-patterns/`,title:`7 Authentication Patterns Every Developer Should Know`},next:{href:`/learning-paths/cyber-security/oauth2-and-openid-connect-explained/`,title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/web/jwt-explained/`,stepNumber:39,stepCount:69,stageNumber:7,stageTitle:`Security`,previous:{href:`/learning-paths/aws-developer-associate/aws-ai-services-quiz/`,title:`AWS AI Services and Kiro Quiz (DVA-C03)`},next:{href:`/learning-paths/aws-developer-associate/oauth2-and-openid-connect-explained/`,title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`}}]})})}));