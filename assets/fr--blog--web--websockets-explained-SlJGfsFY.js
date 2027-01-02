import{j as e,t}from"./LoaderHider-DtKCpcmp.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CocQyDOo.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Les WebSockets expliqués étape par étape`,description:`Ce que sont les WebSockets, comment fonctionnent le handshake d'upgrade HTTP et les frames, comment ils se comparent au polling, au long polling et aux Server-Sent Events, et comment les utiliser dans le navigateur et avec Node.js sans les erreurs habituelles.`,date:`2026-12-22`,urlPath:`/fr/blog/web/websockets-explained/`,html:`<p>Un message de chat doit apparaître au moment où il est envoyé. Le cours d&#39;une action doit bouger dès qu&#39;il change. Un jeu multijoueur ne peut pas attendre que vous rafraîchissiez la page. HTTP seul s&#39;y prête mal : le navigateur demande, le serveur répond, puis le serveur n&#39;a aucun moyen de parler avant la prochaine demande du navigateur. Les <strong>WebSockets</strong> règlent ce problème. Ils transforment une requête HTTP en une connexion durable et à double sens, où chaque côté peut envoyer des messages à tout moment.</p>
<h2 id="le-probleme-de-http-seul">Le problème de HTTP seul</h2>
<p>HTTP fonctionne par requête et réponse. Le client parle toujours en premier. C&#39;est très bien pour charger une page, mais pour des données en direct, le serveur doit pouvoir pousser des messages. Au fil des années, on a trouvé des contournements :</p>
<ul>
<li><strong>Polling</strong> : le navigateur demande « du nouveau ? » toutes les quelques secondes. C&#39;est simple, mais la plupart des réponses sont « non », chacune est une requête HTTP complète avec ses en-têtes, et un message peut attendre tout un intervalle avant que vous le voyiez.</li>
<li><strong>Long polling</strong> : le navigateur demande, et le serveur garde la requête ouverte jusqu&#39;à ce qu&#39;il ait quelque chose à dire, puis répond. Le navigateur redemande aussitôt. C&#39;est plus rapide, mais chaque message coûte encore une nouvelle requête.</li>
</ul>
<p>Les deux marchent, et les deux gaspillent des requêtes et ajoutent du délai. Les WebSockets gardent plutôt une seule connexion ouverte : un message coûte quelques octets et arrive dès qu&#39;il est envoyé.</p>
<h2 id="le-handshake-ou-comment-http-change-de-protocole">Le handshake, ou comment HTTP change de protocole</h2>
<p>Un WebSocket commence sa vie comme une requête HTTP/1.1 normale. Le client demande au serveur de changer de protocole :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>GET / HTTP/1.1</span></span>
<span class="line"><span>Host: echo.websocket.org</span></span>
<span class="line"><span>Upgrade: websocket</span></span>
<span class="line"><span>Connection: Upgrade</span></span>
<span class="line"><span>Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==</span></span>
<span class="line"><span>Sec-WebSocket-Version: 13</span></span>
<span class="line"><span>Origin: https://learntime.net</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Si le serveur est d&#39;accord, il répond avec le statut <strong>101 Switching Protocols</strong> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>HTTP/1.1 101 Switching Protocols</span></span>
<span class="line"><span>Upgrade: websocket</span></span>
<span class="line"><span>Connection: Upgrade</span></span>
<span class="line"><span>Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>À partir de là, la même connexion TCP ne parle plus HTTP. Elle transporte des frames WebSocket, dans les deux sens, jusqu&#39;à ce qu&#39;un des côtés la ferme.</p>
<p><code>Sec-WebSocket-Key</code> est une valeur aléatoire choisie par le client. Le serveur y ajoute une chaîne fixe définie par la spécification (RFC 6455), hache le résultat avec SHA-1 et le renvoie encodé en base64 dans <code>Sec-WebSocket-Accept</code>. Ce n&#39;est pas de la sécurité : cela prouve seulement que le serveur a vraiment compris la demande WebSocket, pour qu&#39;un cache ou un vieux serveur ne puisse pas l&#39;accepter par accident.</p>
<p>Comme le handshake est du HTTP, les WebSockets utilisent les ports habituels et traversent la plupart des proxys et des pare-feu :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Schéma d&#39;URL</th>
<th>Passe par</th>
<th>Port par défaut</th>
</tr>
</thead>
<tbody><tr>
<td><code>ws://</code></td>
<td>TCP en clair</td>
<td>80</td>
</tr>
<tr>
<td><code>wss://</code></td>
<td>TLS, comme HTTPS</td>
<td>443</td>
</tr>
</tbody></table>
</div>
<p>Utilisez <code>wss://</code> en production. La connexion est chiffrée, et les proxys sur le chemin risquent beaucoup moins de casser une connexion qu&#39;ils ne peuvent pas lire.</p>
<h2 id="essayer-depuis-un-terminal">Essayer depuis un terminal</h2>
<p><code>wscat</code> est un petit client WebSocket en ligne de commande (<code>npm install -g wscat</code>, ou <code>npx wscat</code> sans installation). <code>wss://echo.websocket.org</code> est un serveur d&#39;écho public et gratuit : il vous renvoie chaque message que vous lui envoyez.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>$ wscat -c wss://echo.websocket.org</span></span>
<span class="line"><span>Connected (press CTRL+C to quit)</span></span>
<span class="line"><span>&#x3C; Request served by 7811941c69e658</span></span>
<span class="line"><span>> hello</span></span>
<span class="line"><span>&#x3C; hello</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>&gt;</code> indique ce que vous avez tapé, <code>&lt;</code> ce que le serveur a envoyé. Le premier message est un mot d&#39;accueil du serveur (l&#39;identifiant change à chaque fois), puis votre <code>hello</code> revient aussitôt par la même connexion, sans nouvelle requête.</p>
<p>Pour voir le handshake lui-même, envoyez la requête d&#39;upgrade avec <code>curl</code> et regardez la réponse :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -i</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -N</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --http1.1</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Connection: Upgrade"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Upgrade: websocket"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Sec-WebSocket-Version: 13"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ=="</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">  https://echo.websocket.org</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La première ligne de la réponse est <code>HTTP/1.1 101 Switching Protocols</code>, suivie de <code>Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=</code>, la même valeur que plus haut, car elle ne dépend que de la clé. Appuyez sur Ctrl+C pour arrêter : <code>curl</code> ne sait pas parler en frames WebSocket ensuite.</p>
<h2 id="les-frames-ou-les-messages-apres-le-handshake">Les frames, ou les messages après le handshake</h2>
<p>Après l&#39;upgrade, les données voyagent dans des <strong>frames</strong> (des trames). Chaque frame a un petit en-tête (2 à 14 octets) et un payload, c&#39;est-à-dire son contenu. L&#39;en-tête indique de quel type de frame il s&#39;agit :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Frame</th>
<th>À quoi elle sert</th>
</tr>
</thead>
<tbody><tr>
<td>Text</td>
<td>Un message en UTF-8, souvent du JSON</td>
</tr>
<tr>
<td>Binary</td>
<td>Des octets bruts : images, son, état d&#39;un jeu</td>
</tr>
<tr>
<td>Ping / Pong</td>
<td>« Tu es toujours là ? » et la réponse</td>
</tr>
<tr>
<td>Close</td>
<td>Fermer la connexion, avec un code et une raison</td>
</tr>
</tbody></table>
</div>
<p>Comparez avec HTTP, où chaque requête transporte une ligne de requête et des en-têtes qui pèsent souvent des centaines d&#39;octets. Sur un WebSocket, un petit message de chat, c&#39;est quelques octets d&#39;en-tête plus le texte.</p>
<p>Deux détails bons à connaître :</p>
<ul>
<li>Les frames envoyées du navigateur au serveur sont <strong>masquées</strong> avec une clé aléatoire de 4 octets. Cela évite que de vieux proxys soient piégés et mettent en cache de fausses réponses. Votre code ne le voit jamais : le navigateur et la librairie du serveur s&#39;en occupent.</li>
<li>Les WebSockets vous donnent des <strong>messages</strong>, pas un flux d&#39;octets. Si vous envoyez un message, l&#39;autre côté reçoit un message, même s&#39;il a été découpé en plusieurs frames en route.</li>
</ul>
<h2 id="utiliser-les-websockets-dans-le-navigateur">Utiliser les WebSockets dans le navigateur</h2>
<p>Tous les navigateurs modernes ont une classe <code>WebSocket</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> socket</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> WebSocket</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"wss://echo.websocket.org"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"open"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, () </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">send</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hello"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"message"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, (</span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  console.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">log</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Reçu :"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, event.data);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"close"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, (</span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  console.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">log</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Fermé avec le code"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, event.code);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Collez ce code dans la console de votre navigateur : vous verrez le mot d&#39;accueil du serveur, puis <code>Reçu : hello</code>. Quatre événements couvrent presque tout : <code>open</code>, <code>message</code>, <code>error</code> et <code>close</code>. <code>send()</code> accepte une chaîne, un <code>Blob</code> ou un <code>ArrayBuffer</code>. Les WebSockets n&#39;ont ni types de messages ni réponses intégrés : la plupart des applications envoient donc du JSON avec un champ <code>type</code> et définissent elles-mêmes le format.</p>
<h2 id="un-petit-serveur-en-node-js">Un petit serveur en Node.js</h2>
<p>Node.js ne fournit pas de serveur WebSocket, donc la plupart des projets utilisent le paquet <code>ws</code> (<code>npm install ws</code>). Voici un tout petit serveur de chat qui envoie chaque message à toutes les personnes connectées :</p>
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
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Ouvrez deux onglets, connectez-les tous deux à <code>ws://localhost:8080</code>, et un message envoyé depuis l&#39;un apparaît dans l&#39;autre. Les autres stacks ont les mêmes briques : Spring prend en charge les WebSockets (souvent avec STOMP par-dessus), Python a <code>websockets</code>, Go a <code>gorilla/websocket</code> et <code>coder/websocket</code>.</p>
<h2 id="websockets-polling-ou-server-sent-events">WebSockets, polling ou Server-Sent Events</h2>
<p>Les WebSockets ne sont pas la seule façon de pousser des données. Les <strong>Server-Sent Events</strong> (SSE) gardent une réponse HTTP ouverte et laissent le serveur y envoyer des événements texte au fil de l&#39;eau, avec la classe <code>EventSource</code> du navigateur. C&#39;est à sens unique : du serveur vers le client.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Approche</th>
<th>Sens</th>
<th>Connexion</th>
<th>Adapté à</th>
</tr>
</thead>
<tbody><tr>
<td>Polling</td>
<td>Le client demande</td>
<td>Nouvelle requête à chaque fois</td>
<td>Mises à jour rares, la mise en place la plus simple</td>
</tr>
<tr>
<td>Long polling</td>
<td>Le serveur répond plus tard</td>
<td>Nouvelle requête par message</td>
<td>Vieux clients, peu de messages</td>
</tr>
<tr>
<td>Server-Sent Events</td>
<td>Du serveur vers le client</td>
<td>Une réponse HTTP, gardée ouverte</td>
<td>Fils d&#39;actualité, notifications, texte d&#39;une IA en streaming</td>
</tr>
<tr>
<td>WebSockets</td>
<td>Dans les deux sens</td>
<td>Une connexion après upgrade</td>
<td>Chat, jeux, édition en direct, trading</td>
</tr>
</tbody></table>
</div>
<p>Une bonne règle : si seul le serveur doit pousser des données, essayez d&#39;abord SSE. C&#39;est du HTTP ordinaire, la reconnexion est automatique, et cela marche avec votre authentification et vos proxys existants. Choisissez les WebSockets quand le client envoie souvent lui aussi, ou quand vous avez besoin de données binaires ou d&#39;un délai très court dans les deux sens.</p>
<h2 id="ce-qui-peut-mal-tourner-en-production">Ce qui peut mal tourner en production</h2>
<p>Il est facile de démarrer avec les WebSockets, et plus difficile de les exploiter. Voici les problèmes que rencontrent la plupart des équipes :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Le problème</th>
<th>Ce qui se passe</th>
<th>Solution</th>
</tr>
</thead>
<tbody><tr>
<td>La connexion tombe</td>
<td>Le Wi-Fi change, un portable se met en veille, un serveur redémarre</td>
<td>Reconnecter côté client, avec un délai croissant (backoff) et une part de hasard (jitter)</td>
</tr>
<tr>
<td>Les connexions inactives sont coupées</td>
<td>Les load balancers ferment souvent les connexions silencieuses (souvent après 60 s)</td>
<td>Envoyer un ping/pong ou un petit heartbeat (signe de vie) toutes les 20 à 30 secondes</td>
</tr>
<tr>
<td>Plusieurs serveurs</td>
<td>Un utilisateur du serveur A ne voit pas les messages envoyés sur le serveur B</td>
<td>Diffuser via un système pub/sub comme Redis, ou une file de messages</td>
</tr>
<tr>
<td>Pas de vérification de <code>Origin</code></td>
<td>Un autre site ouvre un socket avec les cookies de l&#39;utilisateur</td>
<td>Vérifier l&#39;en-tête <code>Origin</code> pendant le handshake ; CORS ne s&#39;applique pas ici</td>
</tr>
<tr>
<td>Authentification seulement à la connexion</td>
<td>Un utilisateur déconnecté de son compte garde son socket pendant des heures</td>
<td>Vérifier l&#39;authentification au handshake, et fermer les sockets à la déconnexion ou à l&#39;expiration</td>
</tr>
<tr>
<td>Messages perdus pendant une coupure</td>
<td>Le client manque ce qui a été envoyé entre-temps</td>
<td>Donner un identifiant aux messages, et laisser le client demander ceux qu&#39;il a manqués</td>
</tr>
</tbody></table>
</div>
<p>Encore un point sur l&#39;authentification : la classe <code>WebSocket</code> du navigateur ne permet pas d&#39;ajouter des en-têtes comme <code>Authorization</code>. Les options habituelles sont un cookie de session (avec la vérification de <code>Origin</code> ci-dessus), ou un jeton de courte durée envoyé dans le premier message ou dans l&#39;URL. Les jetons placés dans une URL peuvent finir dans les logs du serveur : donnez-leur une durée de vie courte.</p>
<p>Chaque WebSocket ouvert est aussi une connexion que votre serveur garde en mémoire. Un serveur moderne peut tenir des dizaines de milliers de connexions presque inactives, mais prévoyez-le : pour dimensionner vos serveurs, comptez les connexions, pas les requêtes.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Un WebSocket est une connexion durable et à double sens entre un client et un serveur.</li>
<li>Il commence par une requête HTTP/1.1 avec <code>Upgrade: websocket</code>, à laquelle le serveur répond <code>101 Switching Protocols</code>.</li>
<li>Ensuite, les deux côtés envoient de petites frames (text, binary, ping/pong, close) sur la même connexion TCP.</li>
<li>Utilisez <code>wss://</code> (sur TLS, port 443) en production.</li>
<li>Dans le navigateur, utilisez <code>new WebSocket(url)</code> avec les événements <code>open</code>, <code>message</code> et <code>close</code> ; en Node.js, le paquet <code>ws</code>.</li>
<li>Si seul le serveur pousse des données, les Server-Sent Events sont souvent plus simples ; pour un trafic à double sens et à faible délai, utilisez les WebSockets.</li>
<li>En production, prévoyez les reconnexions, les heartbeats, le pub/sub entre serveurs, et la vérification de <code>Origin</code> et de l&#39;authentification.</li>
</ol>
`,headings:[{id:`le-probleme-de-http-seul`,text:`Le problème de HTTP seul`},{id:`le-handshake-ou-comment-http-change-de-protocole`,text:`Le handshake, ou comment HTTP change de protocole`},{id:`essayer-depuis-un-terminal`,text:`Essayer depuis un terminal`},{id:`les-frames-ou-les-messages-apres-le-handshake`,text:`Les frames, ou les messages après le handshake`},{id:`utiliser-les-websockets-dans-le-navigateur`,text:`Utiliser les WebSockets dans le navigateur`},{id:`un-petit-serveur-en-node-js`,text:`Un petit serveur en Node.js`},{id:`websockets-polling-ou-server-sent-events`,text:`WebSockets, polling ou Server-Sent Events`},{id:`ce-qui-peut-mal-tourner-en-production`,text:`Ce qui peut mal tourner en production`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`OAuth 2.0 et OpenID Connect expliqués, avec le flux authorization code et PKCE`,description:`Ce que font vraiment OAuth 2.0 et OpenID Connect, les quatre rôles, le flux authorization code avec PKCE étape par étape, les jetons d'accès, refresh tokens et ID tokens, quel flux choisir pour le web, le mobile, les machines et les téléviseurs, et les erreurs qui exposent les comptes.`,date:`2026-12-22`,urlPath:`/fr/blog/web/oauth2-and-openid-connect-explained/`},{title:`Pourquoi CORS bloque votre fetch et comment le corriger`,description:`Ce que protège la same-origin policy, les en-têtes CORS que le serveur doit envoyer, quand le navigateur envoie une requête preflight OPTIONS, ce que changent les cookies, et comment corriger les erreurs CORS les plus courantes.`,date:`2026-12-22`,urlPath:`/fr/blog/web/cors-explained/`},{title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`,description:`Suivez le chargement d'une page, de la barre d'adresse aux pixels de votre écran. DNS, TCP, TLS, HTTP, cache et rendu, expliqués étape par étape avec des commandes à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/what-happens-when-you-type-a-url/`},{title:`TCP ou UDP, la différence expliquée simplement`,description:`Ce que sont TCP et UDP, comment fonctionnent le handshake en trois étapes, les accusés de réception et la retransmission de TCP, pourquoi UDP est plus rapide, et lequel choisir pour les pages web, les API, le DNS, les appels vidéo et les jeux, avec des commandes à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/tcp-vs-udp/`}],relatedPages:[]},learningPaths:[{slug:`ai-engineering`,name:`l'ingénierie IA`,href:`/blog/web/websockets-explained/`,stepNumber:12,stepCount:32,stageNumber:3,stageTitle:`Appeler un modèle depuis votre code`,previous:{href:`/fr/learning-paths/ai-engineering/amazon-bedrock-for-developers/`,title:`Amazon Bedrock pour les développeurs\xA0: Converse, streaming, outils et bases de connaissances`},next:{href:`/fr/learning-paths/ai-engineering/rate-limiter/`,title:`Concevoir un rate limiter pour une API`}}]})})}));