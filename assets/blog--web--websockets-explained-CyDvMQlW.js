import{j as e,t}from"./LoaderHider-ByWmBirg.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BEuKJFa7.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`WebSockets Explained, Step by Step`,description:`What WebSockets are, how the HTTP upgrade handshake and frames work, how they compare with polling, long polling and Server-Sent Events, and how to use them in the browser and Node.js without the usual mistakes.`,date:`2026-12-13`,urlPath:`/blog/web/websockets-explained/`,html:`<p>A chat message should show up the moment it&#39;s sent. A stock price should move as it changes. A multiplayer game can&#39;t wait for you to refresh. Plain HTTP is bad at this: the browser asks, the server answers, and then the server has no way to speak until the browser asks again. <strong>WebSockets</strong> fix that. They turn one HTTP request into a long-lived, two-way connection, where both sides can send messages at any time.</p>
<h2 id="the-problem-with-plain-http">The Problem With Plain HTTP</h2>
<p>HTTP is request and response. The client always speaks first. That&#39;s fine for loading a page, but for live data the server needs to push, and over the years people found workarounds:</p>
<ul>
<li><strong>Polling</strong>: the browser asks &quot;anything new?&quot; every few seconds. Simple, but most answers are &quot;no&quot;, each one is a full HTTP request with headers, and a message can wait up to one interval before you see it.</li>
<li><strong>Long polling</strong>: the browser asks, and the server holds the request open until it has something to say, then answers. The browser asks again right away. Faster, but every message still costs a new request.</li>
</ul>
<p>Both work, and both waste requests and add delay. WebSockets keep one connection open instead, so a message costs a few bytes and arrives as soon as it&#39;s sent.</p>
<h2 id="the-handshake-http-upgrades-itself">The Handshake: HTTP Upgrades Itself</h2>
<p>A WebSocket starts life as a normal HTTP/1.1 request. The client asks the server to switch protocols:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>GET / HTTP/1.1</span></span>
<span class="line"><span>Host: echo.websocket.org</span></span>
<span class="line"><span>Upgrade: websocket</span></span>
<span class="line"><span>Connection: Upgrade</span></span>
<span class="line"><span>Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==</span></span>
<span class="line"><span>Sec-WebSocket-Version: 13</span></span>
<span class="line"><span>Origin: https://learntime.net</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>If the server agrees, it answers with status <strong>101 Switching Protocols</strong>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>HTTP/1.1 101 Switching Protocols</span></span>
<span class="line"><span>Upgrade: websocket</span></span>
<span class="line"><span>Connection: Upgrade</span></span>
<span class="line"><span>Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>From that moment, the same TCP connection stops speaking HTTP. It carries WebSocket frames, in both directions, until one side closes it.</p>
<p><code>Sec-WebSocket-Key</code> is a random value from the client. The server appends a fixed string from the spec (RFC 6455) to it, hashes the result with SHA-1 and sends it back base64-encoded as <code>Sec-WebSocket-Accept</code>. This isn&#39;t security: it only proves the server really understood the WebSocket request, so a cache or an old server can&#39;t accept it by accident.</p>
<p>Because the handshake is HTTP, WebSockets use the usual ports and pass through most proxies and firewalls:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>URL scheme</th>
<th>Runs over</th>
<th>Default port</th>
</tr>
</thead>
<tbody><tr>
<td><code>ws://</code></td>
<td>Plain TCP</td>
<td>80</td>
</tr>
<tr>
<td><code>wss://</code></td>
<td>TLS, like HTTPS</td>
<td>443</td>
</tr>
</tbody></table>
</div>
<p>Use <code>wss://</code> in production. It&#39;s encrypted, and proxies on the way are much less likely to break a connection they can&#39;t read.</p>
<h2 id="try-it-from-a-terminal">Try It From a Terminal</h2>
<p><code>wscat</code> is a small command-line WebSocket client (<code>npm install -g wscat</code>, or <code>npx wscat</code> without installing). <code>wss://echo.websocket.org</code> is a free public echo server: it sends back every message you send it.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>$ wscat -c wss://echo.websocket.org</span></span>
<span class="line"><span>Connected (press CTRL+C to quit)</span></span>
<span class="line"><span>&#x3C; Request served by 7811941c69e658</span></span>
<span class="line"><span>> hello</span></span>
<span class="line"><span>&#x3C; hello</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>&gt;</code> is what you typed, <code>&lt;</code> is what the server sent. The first message is a greeting from the server (the id changes every time), then your <code>hello</code> comes straight back over the same connection, with no new request.</p>
<p>To see the handshake itself, send the upgrade request with <code>curl</code> and watch the answer:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -i</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -N</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --http1.1</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Connection: Upgrade"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Upgrade: websocket"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Sec-WebSocket-Version: 13"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ=="</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">  https://echo.websocket.org</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The first line of the answer is <code>HTTP/1.1 101 Switching Protocols</code>, followed by <code>Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=</code>, the same value as above, because it only depends on the key. Press Ctrl+C to stop: <code>curl</code> can&#39;t speak WebSocket frames after that.</p>
<h2 id="frames-messages-after-the-handshake">Frames: Messages After the Handshake</h2>
<p>After the upgrade, data travels in <strong>frames</strong>. Each frame has a small header (2 to 14 bytes) and a payload. The header says what kind of frame it is:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Frame</th>
<th>Used for</th>
</tr>
</thead>
<tbody><tr>
<td>Text</td>
<td>A UTF-8 message, often JSON</td>
</tr>
<tr>
<td>Binary</td>
<td>Raw bytes: images, audio, game state</td>
</tr>
<tr>
<td>Ping / Pong</td>
<td>&quot;Are you still there?&quot; and the answer</td>
</tr>
<tr>
<td>Close</td>
<td>Ending the connection, with a code and a reason</td>
</tr>
</tbody></table>
</div>
<p>Compare that with HTTP, where every request carries a request line and headers that are often hundreds of bytes. On a WebSocket, a small chat message is a few bytes of header plus the text.</p>
<p>Two details worth knowing:</p>
<ul>
<li>Frames from the browser to the server are <strong>masked</strong> with a random 4-byte key. That protects old proxies from being tricked into caching fake responses. Your code never sees it: the browser and the server library handle it.</li>
<li>WebSockets give you <strong>messages</strong>, not a byte stream. If you send one message, the other side receives one message, even if it was split into several frames on the way.</li>
</ul>
<h2 id="using-websockets-in-the-browser">Using WebSockets in the Browser</h2>
<p>Every modern browser has a <code>WebSocket</code> class:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> socket</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> WebSocket</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"wss://echo.websocket.org"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"open"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, () </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">send</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hello"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"message"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, (</span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  console.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">log</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Received:"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, event.data);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"close"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, (</span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  console.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">log</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Closed with code"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, event.code);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Paste it into your browser&#39;s console: you&#39;ll see the server&#39;s greeting, then <code>Received: hello</code>. Four events cover almost everything: <code>open</code>, <code>message</code>, <code>error</code> and <code>close</code>. <code>send()</code> takes a string, a <code>Blob</code> or an <code>ArrayBuffer</code>. WebSockets have no built-in message types or replies, so most apps send JSON with a <code>type</code> field and agree on the format themselves.</p>
<h2 id="a-small-server-in-node-js">A Small Server in Node.js</h2>
<p>Node.js doesn&#39;t ship a WebSocket server, so most projects use the <code>ws</code> package (<code>npm install ws</code>). Here&#39;s a tiny chat server that sends every message to everyone connected:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> WebSocket, { WebSocketServer } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "ws"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> server</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> WebSocketServer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ port: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">8080</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">server.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"connection"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, (</span><span style="color:#953800;--shiki-dark:#FFA657">socket</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"message"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, (</span><span style="color:#953800;--shiki-dark:#FFA657">data</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> client</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> of</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> server.clients) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">      if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (client.readyState </span><span style="color:#CF222E;--shiki-dark:#FF7B72">===</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> WebSocket.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">OPEN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        client.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">send</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(data.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">toString</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">());</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  });</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Open two browser tabs, connect both to <code>ws://localhost:8080</code>, and a message sent from one appears in the other. Other stacks have the same building blocks: Spring has WebSocket support (often with STOMP on top), Python has <code>websockets</code>, Go has <code>gorilla/websocket</code> and <code>coder/websocket</code>.</p>
<h2 id="websockets-vs-polling-vs-server-sent-events">WebSockets vs Polling vs Server-Sent Events</h2>
<p>WebSockets aren&#39;t the only way to push data. <strong>Server-Sent Events</strong> (SSE) keep an HTTP response open and let the server stream text events down it, with the browser&#39;s <code>EventSource</code> class. It&#39;s one-way: server to client.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Approach</th>
<th>Direction</th>
<th>Connection</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td>Polling</td>
<td>Client asks</td>
<td>New request each time</td>
<td>Rare updates, the simplest setup</td>
</tr>
<tr>
<td>Long polling</td>
<td>Server answers late</td>
<td>New request per message</td>
<td>Old clients, few messages</td>
</tr>
<tr>
<td>Server-Sent Events</td>
<td>Server to client</td>
<td>One HTTP response, open</td>
<td>Feeds, notifications, AI text streaming</td>
</tr>
<tr>
<td>WebSockets</td>
<td>Both ways</td>
<td>One upgraded connection</td>
<td>Chat, games, live editing, trading</td>
</tr>
</tbody></table>
</div>
<p>A good rule: if only the server needs to push, try SSE first. It&#39;s plain HTTP, reconnects by itself and works with your existing auth and proxies. Pick WebSockets when the client also sends often, or when you need binary data or very low delay both ways.</p>
<h2 id="what-goes-wrong-in-production">What Goes Wrong in Production</h2>
<p>WebSockets are easy to start and harder to run. These are the problems most teams hit:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>What goes wrong</th>
<th>What happens</th>
<th>Fix</th>
</tr>
</thead>
<tbody><tr>
<td>The connection drops</td>
<td>Wi-Fi changes, a laptop sleeps, a server restarts</td>
<td>Reconnect in the client, with a growing delay (backoff) and jitter</td>
</tr>
<tr>
<td>Idle connections are cut</td>
<td>Load balancers often close silent connections (often 60s)</td>
<td>Send ping/pong or a small heartbeat every 20 to 30 seconds</td>
</tr>
<tr>
<td>Many servers</td>
<td>A user on server A can&#39;t see messages sent on server B</td>
<td>Fan out through a pub/sub system like Redis or a message queue</td>
</tr>
<tr>
<td>No <code>Origin</code> check</td>
<td>Another site opens a socket with the user&#39;s cookies</td>
<td>Check the <code>Origin</code> header in the handshake; CORS doesn&#39;t apply here</td>
</tr>
<tr>
<td>Auth only at connect time</td>
<td>A logged-out user stays connected for hours</td>
<td>Check auth in the handshake, and close sockets on logout or expiry</td>
</tr>
<tr>
<td>Messages lost while disconnected</td>
<td>The client misses what was sent during the gap</td>
<td>Give messages ids, and let the client ask for what it missed</td>
</tr>
</tbody></table>
</div>
<p>One more point about authentication: the browser&#39;s <code>WebSocket</code> class can&#39;t set custom headers like <code>Authorization</code>. The usual options are a session cookie (with the <code>Origin</code> check above), or a short-lived token sent in the first message or in the URL. Tokens in URLs can end up in server logs, so keep them short-lived.</p>
<p>Each open WebSocket is also a connection your server keeps in memory. A modern server can hold tens of thousands of mostly idle connections, but plan for it: count connections, not requests, when you size servers.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A WebSocket is a long-lived, two-way connection between a client and a server.</li>
<li>It starts as an HTTP/1.1 request with <code>Upgrade: websocket</code>, and the server answers <code>101 Switching Protocols</code>.</li>
<li>After that, both sides send small frames (text, binary, ping/pong, close) over the same TCP connection.</li>
<li>Use <code>wss://</code> (over TLS, port 443) in production.</li>
<li>In the browser, use <code>new WebSocket(url)</code> with the <code>open</code>, <code>message</code> and <code>close</code> events; in Node.js, the <code>ws</code> package.</li>
<li>If only the server pushes, Server-Sent Events are often simpler; for two-way, low-delay traffic, use WebSockets.</li>
<li>In production, plan for reconnects, heartbeats, pub/sub across servers, and checking <code>Origin</code> and auth.</li>
</ol>
`,headings:[{id:`the-problem-with-plain-http`,text:`The Problem With Plain HTTP`},{id:`the-handshake-http-upgrades-itself`,text:`The Handshake: HTTP Upgrades Itself`},{id:`try-it-from-a-terminal`,text:`Try It From a Terminal`},{id:`frames-messages-after-the-handshake`,text:`Frames: Messages After the Handshake`},{id:`using-websockets-in-the-browser`,text:`Using WebSockets in the Browser`},{id:`a-small-server-in-node-js`,text:`A Small Server in Node.js`},{id:`websockets-vs-polling-vs-server-sent-events`,text:`WebSockets vs Polling vs Server-Sent Events`},{id:`what-goes-wrong-in-production`,text:`What Goes Wrong in Production`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`7 Authentication Patterns Every Developer Should Know`,description:`Session cookies, JWT tokens, API keys, OAuth and OpenID Connect, magic links, multi-factor authentication and passkeys. How each one works, where it fits, the mistakes to avoid, and how to pick the right one for your app.`,date:`2026-12-12`,urlPath:`/blog/web/authentication-patterns/`},{title:`TCP vs UDP, Explained Simply`,description:`What TCP and UDP are, how the TCP three-way handshake, acknowledgments and retransmission work, why UDP is faster, and which one to pick for web pages, APIs, DNS, video calls and games, with commands you can run yourself.`,date:`2026-12-12`,urlPath:`/blog/web/tcp-vs-udp/`},{title:`How HTTPS Works: the TLS Handshake, Explained`,description:`What the S in HTTPS really does. Encryption, integrity and certificates, the TLS 1.3 handshake step by step, how your browser decides to trust a site, and session keys, with commands you can run yourself.`,date:`2026-12-11`,urlPath:`/blog/web/how-https-works/`},{title:`How DNS Works, Explained Step by Step`,description:`How a name like example.com becomes an IP address. Resolvers, root servers, TLDs, authoritative name servers, caching and TTL, and the record types you'll meet, with a short video and dig commands you can run yourself.`,date:`2026-12-10`,urlPath:`/blog/web/how-dns-works/`}],relatedPages:[{title:`TCP handshake visualizer`,description:`Watch a client and a server open a TCP connection with the three-way handshake, exchange data with sequence numbers, and close it with FIN and ACK.`,urlPath:`/visualizers/tcp-handshake/`},{title:`Node.js Quiz`,description:`Test your Node.js knowledge: the event loop, modules, async code, streams, npm and Express basics.`,urlPath:`/quiz/nodejs/`},{title:`System Design Quiz`,description:`Test your system design knowledge: scaling, caching, load balancing, databases, CAP theorem, queues and rate limiting.`,urlPath:`/quiz/system-design/`},{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}],youtubeId:`hKS9h2sU18g`},learningPaths:[{slug:`ai-engineering`,name:`AI Engineering`,href:`/blog/web/websockets-explained/`,stepNumber:12,stepCount:32,stageNumber:3,stageTitle:`Call a Model from Your Code`,previous:{href:`/learning-paths/ai-engineering/amazon-bedrock-for-developers/`,title:`Amazon Bedrock for Developers: Converse, Streaming, Tools and Knowledge Bases`},next:{href:`/learning-paths/ai-engineering/rate-limiter/`,title:`Design a Rate Limiter for an API`}}]})})}));