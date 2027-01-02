import{j as e,t}from"./LoaderHider-CjjCCztx.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C5tdVgf9.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`,description:`What OAuth 2.0 and OpenID Connect really do, the four roles, the authorization code flow with PKCE step by step, access, refresh and ID tokens, which flow to pick for web, mobile, machines and TVs, and the mistakes that leak accounts.`,date:`2026-12-03`,urlPath:`/blog/web/oauth2-and-openid-connect-explained/`,html:`<p>You click &quot;Sign in with Google&quot; on a website. A Google page opens, you say yes, and you&#39;re back on the site, logged in. The site never saw your Google password. That dance is <strong>OAuth 2.0</strong>, and the part that tells the site who you are is <strong>OpenID Connect</strong>. Both are everywhere, and both are easy to get slightly wrong.</p>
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
`,headings:[{id:`oauth-vs-openid-connect`,text:`OAuth vs OpenID Connect`},{id:`the-four-roles`,text:`The Four Roles`},{id:`the-authorization-code-flow-step-by-step`,text:`The Authorization Code Flow, Step by Step`},{id:`pkce-why-the-code-needs-a-secret`,text:`PKCE: Why the Code Needs a Secret`},{id:`the-three-tokens`,text:`The Three Tokens`},{id:`which-flow-for-which-app`,text:`Which Flow for Which App`},{id:`oauth-in-spring-boot`,text:`OAuth in Spring Boot`},{id:`discovery-the-provider-s-business-card`,text:`Discovery: The Provider's Business Card`},{id:`common-mistakes`,text:`Common Mistakes`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,description:`What a JWT is made of, how the signature is checked, which claims to validate, where to store tokens in a browser, access and refresh tokens, JWT vs session cookies, and the mistakes that turn tokens into security holes.`,date:`2026-12-01`,urlPath:`/blog/web/jwt-explained/`},{title:`Web Push Notifications Explained: How They Work and How to Send One`,description:`How web push notifications reach a user whose tab is closed, from the service worker, the permission prompt and the push subscription to VAPID keys, sending from a Node.js server, handling clicks and cleaning up expired subscriptions.`,date:`2026-11-29`,urlPath:`/blog/web/web-push-notifications-explained/`},{title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,description:`How browsers and CDNs decide whether to reuse a response, with Cache-Control, ETag, Last-Modified and 304 Not Modified. Plus the settings that work for HTML, versioned assets, APIs and private data.`,date:`2026-11-21`,urlPath:`/blog/web/http-caching-explained/`},{title:`REST API Design: 10 Rules That Age Well`,description:`Resource names, HTTP methods, status codes, errors, pagination, filtering, versioning and idempotency. Ten practical rules for APIs that clients find easy to use and you find easy to change.`,date:`2026-11-21`,urlPath:`/blog/web/rest-api-design-best-practices/`}],relatedPages:[{title:`JWT Decoder`,description:`Decode JSON Web Tokens online for free. See the header and payload as formatted JSON, and when the token was issued and expires. Runs in your browser.`,urlPath:`/tools/jwt-decoder/`},{title:`Hash Generator`,description:`Generate MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text or files online for free, and check a file against its checksum. Runs in your browser.`,urlPath:`/tools/hash-generator/`},{title:`URL Encoder and Decoder`,description:`Percent-encode and decode URLs and query strings online for free, and split any URL into its parts and query parameters. Runs in your browser.`,urlPath:`/tools/url-encoder/`},{title:`Spring interview questions`,description:`Practice Spring Boot and microservices interview questions on dependency injection, startup, transactions, error handling, HTTP clients, and REST or Kafka, with clear answers.`,urlPath:`/interview/spring/`}],youtubeId:`-Vnkzqlnxvo`},learningPaths:[{slug:`cyber-security`,name:`Cyber Security`,href:`/blog/web/oauth2-and-openid-connect-explained/`,stepNumber:16,stepCount:32,stageNumber:4,stageTitle:`Logins and Access`,previous:{href:`/learning-paths/cyber-security/jwt-explained/`,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`},next:{href:`/learning-paths/cyber-security/aws-iam-explained/`,title:`AWS IAM Explained: Users, Roles and Policies for Developers`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/web/oauth2-and-openid-connect-explained/`,stepNumber:40,stepCount:69,stageNumber:7,stageTitle:`Security`,previous:{href:`/learning-paths/aws-developer-associate/jwt-explained/`,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`},next:{href:`/learning-paths/aws-developer-associate/amazon-cognito-explained/`,title:`Amazon Cognito Explained: User Pools and Identity Pools`}}]})})}));