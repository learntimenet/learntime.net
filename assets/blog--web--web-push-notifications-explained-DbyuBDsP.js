import{j as e,t}from"./LoaderHider-DzK_U9Rx.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-Bj6fN6-i.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Web Push Notifications Explained: How They Work and How to Send One`,description:`How web push notifications reach a user whose tab is closed, from the service worker, the permission prompt and the push subscription to VAPID keys, sending from a Node.js server, handling clicks and cleaning up expired subscriptions.`,date:`2026-11-29`,urlPath:`/blog/web/web-push-notifications-explained/`,html:`<p>A user ordered something on your site, then closed the tab. Ten minutes later the order ships, and you want to tell them. The page isn&#39;t open, so your JavaScript isn&#39;t running. You can&#39;t call <code>alert()</code> or <code>new Notification()</code>, and the server can&#39;t reach a browser on its own.</p>
<p>Web push solves this. The browser keeps a connection to a <strong>push service</strong> run by the browser&#39;s maker. Your server sends a message to that service, the service wakes up a small script of yours in the browser, and that script shows the notification. Here&#39;s how the parts fit, and the code for each step.</p>
<h2 id="the-four-parts">The Four Parts</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Part</th>
<th>Where it runs</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td>Your page</td>
<td>The browser tab</td>
<td>Asks for permission and creates the push subscription</td>
</tr>
<tr>
<td>Your service worker</td>
<td>The browser, even with no tab open</td>
<td>Receives the push message and shows the notification</td>
</tr>
<tr>
<td>The push service</td>
<td>The browser maker&#39;s servers</td>
<td>Holds the message until the browser is online, then delivers it</td>
</tr>
<tr>
<td>Your server</td>
<td>Your back end</td>
<td>Stores the subscriptions and sends messages to the push service</td>
</tr>
</tbody></table>
</div>
<p>A <strong>service worker</strong> is a JavaScript file the browser runs in the background, apart from any page. It has no access to the DOM, but it can receive events, like a push, while no tab of your site is open.</p>
<p>You don&#39;t choose the push service: each browser uses its own. Chrome uses Firebase Cloud Messaging, Firefox uses Mozilla&#39;s service, and Safari uses Apple&#39;s. You don&#39;t need an account with any of them. The subscription tells your server which URL to call.</p>
<p>The whole flow, once:</p>
<ol>
<li>The page registers the service worker and asks the user for permission.</li>
<li>The page subscribes through the browser. The browser asks its push service for a unique URL, the <strong>endpoint</strong>.</li>
<li>The page sends the subscription (endpoint and keys) to your server, which saves it.</li>
<li>Later, your server encrypts a message and sends it to the endpoint.</li>
<li>The push service delivers it to the browser, which starts the service worker.</li>
<li>The service worker shows the notification. A click opens your site.</li>
</ol>
<h2 id="step-1-create-vapid-keys">Step 1: Create VAPID Keys</h2>
<p>The push service needs to know that messages for a subscription come from the server that created it. <strong>VAPID</strong> (Voluntary Application Server Identification) does that with a key pair: the public key goes to the browser when the page subscribes, and the server signs every message with the private key.</p>
<p>Create the pair once, with the <code>web-push</code> package for Node.js:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">npx</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> web-push</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> generate-vapid-keys</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>It prints two keys. Yours will be different:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Public Key:</span></span>
<span class="line"><span>BEl62iUYgUivxIkv69yViEuiBIa-Ib9-SkvMeAtA3LFgDzkrxZJjSgSnfckjBJuBkr3qBUYIHBQFLXYp5Nksh8U</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Private Key:</span></span>
<span class="line"><span>UUxI4O8-FbRouAevSmBQ6o18hgE4nSG3qwvJTfKc-ls</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The public key is safe to put in your front-end code. Keep the private key on the server, in an environment variable, like any other secret. If you change the key pair, every existing subscription stops working, so create it once per site.</p>
<h2 id="step-2-register-a-service-worker">Step 2: Register a Service Worker</h2>
<p>Push needs HTTPS, or <code>http://localhost</code> while you develop. Put the service worker at the root of your site, like <code>/sw.js</code>, so it controls every page:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> registration</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> navigator.serviceWorker.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">register</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/sw.js"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Check support first: some browsers, and some settings, don&#39;t have the Push API.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> canPush</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">  "serviceWorker"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> navigator </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x26;&#x26;</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">  "PushManager"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> window </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x26;&#x26;</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">  "Notification"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> window;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="step-3-ask-for-permission-at-the-right-time">Step 3: Ask for Permission at the Right Time</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> permission</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Notification.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">requestPermission</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// "granted", "denied" or "default" (the user closed the prompt)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>When you ask matters more than how. If a site asks on page load, before the user knows why, most people click Block. A blocked site can&#39;t ask again: only the user can change it later, in the browser&#39;s site settings. Some browsers, like Chrome, also show a quieter prompt for sites that many users block.</p>
<p>Ask after a clear action instead, like a &quot;Notify me when it ships&quot; button. Firefox and Safari require that: they only show the prompt in response to a click or a key press.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">notifyButton.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"click"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">async</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> () </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> permission</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Notification.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">requestPermission</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (permission </span><span style="color:#CF222E;--shiki-dark:#FF7B72">===</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "granted"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    await</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> subscribe</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="step-4-subscribe-and-save-the-subscription">Step 4: Subscribe and Save the Subscription</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> VAPID_PUBLIC_KEY</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">  "BEl62iUYgUivxIkv69yViEuiBIa-Ib9-SkvMeAtA3LFgDzkrxZJjSgSnfckjBJuBkr3qBUYIHBQFLXYp5Nksh8U"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">async</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> subscribe</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> registration</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> navigator.serviceWorker.ready;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> subscription</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> registration.pushManager.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">subscribe</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    userVisibleOnly: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">true</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    applicationServerKey: </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">urlBase64ToUint8Array</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">VAPID_PUBLIC_KEY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">),</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  await</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> fetch</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/api/push-subscriptions"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    method: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"POST"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    headers: { </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Content-Type"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"application/json"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    body: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">JSON</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">stringify</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(subscription),</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  });</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// The key is base64url text; the browser wants its bytes.</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> urlBase64ToUint8Array</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">base64Url</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> padding</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "="</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">repeat</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">((</span><span style="color:#0550AE;--shiki-dark:#79C0FF">4</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> -</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (base64Url.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> %</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 4</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">%</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 4</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> base64</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (base64Url </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> padding)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">replaceAll</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"-"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"+"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">replaceAll</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"_"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Uint8Array.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">from</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">atob</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(base64), (</span><span style="color:#953800;--shiki-dark:#FFA657">char</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> char.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">charCodeAt</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>userVisibleOnly: true</code> is a promise that every push shows a notification. Chrome requires it: you can&#39;t use push to run code silently in the background.</p>
<p>The subscription your server receives looks like this:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "endpoint"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://fcm.googleapis.com/fcm/send/dQw4w9WgXcQ:APA91bH..."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "expirationTime"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">null</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "keys"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "p256dh"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"BNcRdreALRFXTkOOUHK1EtK2wtaz5Ry4YfYCA_0QTpQtUbVlUls0VJXg7A8u-Ts1XbjhazAkj7I99e8QcYP7DkM"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "auth"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"tBHItJI5svbpez7KI4CCXg"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The <code>endpoint</code> is the URL to send to. The two keys let your server encrypt the message so that only this browser can read it: the push service passes it on without seeing what&#39;s inside. Save the whole object with the user it belongs to. One user often has several: a laptop, a phone, two browsers.</p>
<h2 id="step-5-send-a-message-from-the-server">Step 5: Send a Message from the Server</h2>
<p>Encrypting and signing by hand takes a lot of code, so use a library. In Node.js, <code>web-push</code> does both:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> webpush </span><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "web-push"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">webpush.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">setVapidDetails</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">  "mailto:support@example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  process.env.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">VAPID_PUBLIC_KEY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  process.env.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">VAPID_PRIVATE_KEY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">async</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> sendOrderShipped</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">subscription</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">order</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> payload</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> JSON</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">stringify</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    title: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Your order is on its way"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    body: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">\`Order #\${</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">order</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">id</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">} shipped. It should arrive on \${</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">order</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">arrivalDay</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">}.\`</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    url: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">\`/orders/\${</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">order</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">id</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">}\`</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  try</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> webpush.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">sendNotification</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(subscription, payload, {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      TTL: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">60</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> *</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 60</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> *</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 24</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#6E7781;--shiki-dark:#8B949E">// keep it for a day if the device is offline</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      urgency: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"normal"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    });</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">catch</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (error) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (error.statusCode </span><span style="color:#CF222E;--shiki-dark:#FF7B72">===</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 404</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ||</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> error.statusCode </span><span style="color:#CF222E;--shiki-dark:#FF7B72">===</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 410</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">      // The subscription is gone: the user unsubscribed or blocked us.</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">      await</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> deleteSubscription</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(subscription.endpoint);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">else</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">      throw</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> error;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The contact in <code>setVapidDetails</code> lets the push service reach you if your server misbehaves. Libraries exist for most back ends too, like <code>pywebpush</code> for Python and <code>webpush-java</code> for Java.</p>
<p>A few options decide how the push service handles the message:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Option</th>
<th>What it means</th>
</tr>
</thead>
<tbody><tr>
<td><code>TTL</code></td>
<td>How many seconds the push service keeps the message if the device is offline. <code>0</code> means now or never.</td>
</tr>
<tr>
<td><code>urgency</code></td>
<td><code>very-low</code>, <code>low</code>, <code>normal</code> or <code>high</code>. Low urgency lets a phone wait to save its battery.</td>
</tr>
<tr>
<td><code>topic</code></td>
<td>A name for the message. A newer message with the same topic replaces one still waiting.</td>
</tr>
</tbody></table>
</div>
<p>Keep the payload small: push services accept about 4 KB. Send the order id and a short text, not the whole order. The page can fetch the rest when the user clicks.</p>
<h2 id="step-6-show-the-notification-in-the-service-worker">Step 6: Show the Notification in the Service Worker</h2>
<p>The browser starts your service worker and fires a <code>push</code> event:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// sw.js</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">self.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"push"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, (</span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> data</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> event.data?.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">json</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">??</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    title: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"New update"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    body: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">""</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    url: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  };</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  event.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">waitUntil</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    self.registration.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">showNotification</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(data.title, {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      body: data.body,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      icon: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/icons/icon-192.png"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      data: { url: data.url },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }),</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  );</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>event.waitUntil()</code> keeps the service worker running until the notification is shown. Without it, the browser can stop the worker first. If a push ends without a notification, Chrome shows a generic one for you, like &quot;This site has been updated in the background&quot;.</p>
<h2 id="step-7-handle-the-click">Step 7: Handle the Click</h2>
<p>A click doesn&#39;t open anything by default: you decide what happens, in the <code>notificationclick</code> event.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// sw.js</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">self.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"notificationclick"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, (</span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  event.notification.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">close</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> url</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> event.notification.data.url;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  event.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">waitUntil</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">async</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> () </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">      const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> windows</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> clients.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">matchAll</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ type: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"window"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> });</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">      const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> open</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> windows.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">find</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        (</span><span style="color:#953800;--shiki-dark:#FFA657">client</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> URL</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(client.url).pathname </span><span style="color:#CF222E;--shiki-dark:#FF7B72">===</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> url,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      );</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">      if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (open) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> open.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">focus</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">else</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> clients.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">openWindow</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(url);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    })(),</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  );</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>This focuses a tab that already shows the page, or opens a new one.</p>
<h2 id="browser-support">Browser Support</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Browser</th>
<th>Web push</th>
</tr>
</thead>
<tbody><tr>
<td>Chrome, Edge, Opera</td>
<td>Yes, on desktop and Android</td>
</tr>
<tr>
<td>Firefox</td>
<td>Yes, on desktop and Android</td>
</tr>
<tr>
<td>Safari on macOS</td>
<td>Yes, since Safari 16 on macOS 13</td>
</tr>
<tr>
<td>Safari on iPhone and iPad</td>
<td>Since iOS 16.4, but only for a site added to the Home Screen</td>
</tr>
</tbody></table>
</div>
<p>On iPhone, a site in a normal Safari tab can&#39;t ask for push permission. The user must first add it to the Home Screen, and the site needs a web app manifest. Many sites show a short &quot;Add to Home Screen&quot; hint to iPhone users for that reason.</p>
<h2 id="testing-it">Testing It</h2>
<ul>
<li>In Chrome DevTools, open <strong>Application</strong>, then <strong>Service workers</strong>. The <strong>Push</strong> field sends a test message to your worker, without a server.</li>
<li><strong>Application</strong> also shows the notification permission. To see the prompt again after you blocked it, reset it from the icon left of the address bar.</li>
<li>Your operating system can hide notifications: check Focus or Do Not Disturb, and the notification settings for the browser itself, before you debug your code.</li>
<li>After you change <code>sw.js</code>, the new version waits until every tab of the old one closes. Tick <strong>Update on reload</strong> in DevTools while you develop.</li>
</ul>
<h2 id="what-goes-wrong">What Goes Wrong</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>What goes wrong</th>
<th>What happens</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td>Asking for permission on page load</td>
<td>Most users block, and a blocked site can&#39;t ask again</td>
<td>Very few subscribers</td>
</tr>
<tr>
<td>Not deleting subscriptions on <code>404</code> or <code>410</code></td>
<td>The server keeps sending to endpoints that no longer exist</td>
<td>Wasted requests, slower sends, a growing table of dead rows</td>
</tr>
<tr>
<td>No <code>event.waitUntil()</code> around <code>showNotification</code></td>
<td>The browser can stop the service worker before it shows it</td>
<td>Missing notifications, or Chrome&#39;s generic one</td>
</tr>
<tr>
<td>A payload over about 4 KB</td>
<td>The push service answers <code>413 Payload Too Large</code></td>
<td>The message is never delivered</td>
</tr>
<tr>
<td>A new VAPID key pair in production</td>
<td>Existing subscriptions were made for the old public key</td>
<td>Every push fails until users subscribe again</td>
</tr>
<tr>
<td>Too many notifications</td>
<td>Users turn them off in the browser or block the site</td>
<td>You lose the channel for the messages that matter</td>
</tr>
</tbody></table>
</div>
<p>The browser can also replace a subscription on its own, for example when the old one expires. It fires a <code>pushsubscriptionchange</code> event in the service worker when it does, though browser support for that event varies. A simple safety net: on each visit, call <code>registration.pushManager.getSubscription()</code> and send the result to your server, which updates the row if the endpoint changed.</p>
<h2 id="what-about-mobile-apps">What About Mobile Apps?</h2>
<p>Native apps follow the same shape with other names. An Android app gets a device token from Firebase Cloud Messaging, and an iOS app gets one from the Apple Push Notification service. The app sends the token to your server, the server sends messages to FCM or APNs, and they deliver to the device. Services like Firebase or OneSignal can send to web, Android and iOS from one API, if you&#39;d rather not run each channel yourself.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A web push goes from your server, through the browser maker&#39;s push service, to your service worker, which shows the notification, even when no tab is open.</li>
<li>Create one VAPID key pair: the public key goes in the page, the private key stays on the server.</li>
<li>Register a service worker, ask for permission after a user action, and subscribe with <code>userVisibleOnly: true</code>.</li>
<li>Save each subscription (endpoint and keys) on the server, with the user it belongs to.</li>
<li>Send with a library like <code>web-push</code>, keep the payload under about 4 KB, and set a <code>TTL</code>.</li>
<li>In the service worker, show the notification inside <code>event.waitUntil()</code>, and open the right page in <code>notificationclick</code>.</li>
<li>Delete subscriptions when the push service answers <code>404</code> or <code>410</code>.</li>
<li>On iPhone, web push works only for sites added to the Home Screen, since iOS 16.4.</li>
</ol>
`,headings:[{id:`the-four-parts`,text:`The Four Parts`},{id:`step-1-create-vapid-keys`,text:`Step 1: Create VAPID Keys`},{id:`step-2-register-a-service-worker`,text:`Step 2: Register a Service Worker`},{id:`step-3-ask-for-permission-at-the-right-time`,text:`Step 3: Ask for Permission at the Right Time`},{id:`step-4-subscribe-and-save-the-subscription`,text:`Step 4: Subscribe and Save the Subscription`},{id:`step-5-send-a-message-from-the-server`,text:`Step 5: Send a Message from the Server`},{id:`step-6-show-the-notification-in-the-service-worker`,text:`Step 6: Show the Notification in the Service Worker`},{id:`step-7-handle-the-click`,text:`Step 7: Handle the Click`},{id:`browser-support`,text:`Browser Support`},{id:`testing-it`,text:`Testing It`},{id:`what-goes-wrong`,text:`What Goes Wrong`},{id:`what-about-mobile-apps`,text:`What About Mobile Apps?`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,description:`How browsers and CDNs decide whether to reuse a response, with Cache-Control, ETag, Last-Modified and 304 Not Modified. Plus the settings that work for HTML, versioned assets, APIs and private data.`,date:`2026-11-21`,urlPath:`/blog/web/http-caching-explained/`},{title:`REST API Design: 10 Rules That Age Well`,description:`Resource names, HTTP methods, status codes, errors, pagination, filtering, versioning and idempotency. Ten practical rules for APIs that clients find easy to use and you find easy to change.`,date:`2026-11-21`,urlPath:`/blog/web/rest-api-design-best-practices/`},{title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,description:`What the same-origin policy protects, what CORS headers the server must send, when the browser sends a preflight OPTIONS request, how credentials change the rules, and how to fix the most common CORS errors.`,date:`2026-11-20`,urlPath:`/blog/web/cors-explained/`},{title:`Backlinks Explained for Developers`,description:`What backlinks are, why search engines care, what nofollow, sponsored and ugc change, how to see who links to you, and honest ways for a developer to earn links without risking a penalty.`,date:`2026-11-19`,urlPath:`/blog/web/backlinks-explained/`}],relatedPages:[{title:`JavaScript interview questions`,description:`Practice JavaScript interview questions on closures, the event loop, equality, this, and variable scope, with clear answers and code.`,urlPath:`/interview/javascript/`},{title:`JavaScript Quiz`,description:`Check your JavaScript knowledge: types, equality, scope, closures, promises, and the event loop.`,urlPath:`/quiz/javascript/`},{title:`HTTP Status Codes`,description:`Look up any HTTP status code, from 100 to 505: what it means, when to use it, and the ones people mix up, like 401 vs 403 or 400 vs 422. Search by number or word.`,urlPath:`/tools/http-status-codes/`}]}})})}));