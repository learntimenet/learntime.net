import{j as e,t}from"./LoaderHider-ByWmBirg.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BEuKJFa7.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Les notifications push web expliquées, du principe au premier envoi`,description:`Comment une notification push web atteint un utilisateur dont l'onglet est fermé, du service worker, de la demande d'autorisation et de l'abonnement push aux clés VAPID, à l'envoi depuis un serveur Node.js, à la gestion des clics et au nettoyage des abonnements expirés.`,date:`2026-12-22`,urlPath:`/fr/blog/web/web-push-notifications-explained/`,html:`<p>Un utilisateur a commandé quelque chose sur votre site, puis a fermé l&#39;onglet. Dix minutes plus tard, la commande est expédiée et vous voulez le prévenir. La page n&#39;est pas ouverte, donc votre JavaScript ne tourne pas. Vous ne pouvez appeler ni <code>alert()</code> ni <code>new Notification()</code>, et le serveur ne peut pas joindre un navigateur tout seul.</p>
<p>Les notifications push web règlent ce problème. Le navigateur garde une connexion avec un <strong>service de push</strong> géré par l&#39;éditeur du navigateur. Votre serveur envoie un message à ce service, le service réveille un petit script à vous dans le navigateur, et ce script affiche la notification. Voici comment les pièces s&#39;assemblent, avec le code de chaque étape.</p>
<h2 id="les-quatre-elements">Les quatre éléments</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Élément</th>
<th>Où il tourne</th>
<th>Ce qu&#39;il fait</th>
</tr>
</thead>
<tbody><tr>
<td>Votre page</td>
<td>L&#39;onglet du navigateur</td>
<td>Demande l&#39;autorisation et crée l&#39;abonnement push</td>
</tr>
<tr>
<td>Votre service worker</td>
<td>Le navigateur, même sans aucun onglet ouvert</td>
<td>Reçoit le message push et affiche la notification</td>
</tr>
<tr>
<td>Le service de push</td>
<td>Les serveurs de l&#39;éditeur du navigateur</td>
<td>Garde le message jusqu&#39;à ce que le navigateur soit en ligne, puis le lui remet</td>
</tr>
<tr>
<td>Votre serveur</td>
<td>Votre backend</td>
<td>Enregistre les abonnements et envoie les messages au service de push</td>
</tr>
</tbody></table>
</div>
<p>Un <strong>service worker</strong> est un fichier JavaScript que le navigateur exécute en arrière-plan, à part de toute page. Il n&#39;a pas accès au DOM, mais il peut recevoir des événements, comme un push, alors qu&#39;aucun onglet de votre site n&#39;est ouvert.</p>
<p>Vous ne choisissez pas le service de push : chaque navigateur utilise le sien. Chrome utilise Firebase Cloud Messaging, Firefox le service de Mozilla, et Safari celui d&#39;Apple. Vous n&#39;avez besoin d&#39;un compte chez aucun d&#39;eux. L&#39;abonnement indique à votre serveur quelle URL appeler.</p>
<p>Le parcours complet, une fois :</p>
<ol>
<li>La page enregistre le service worker et demande l&#39;autorisation à l&#39;utilisateur.</li>
<li>La page s&#39;abonne en passant par le navigateur. Celui-ci demande à son service de push une URL unique, l&#39;<strong>endpoint</strong>.</li>
<li>La page envoie l&#39;abonnement (endpoint et clés) à votre serveur, qui l&#39;enregistre.</li>
<li>Plus tard, votre serveur chiffre un message et l&#39;envoie à l&#39;endpoint.</li>
<li>Le service de push le remet au navigateur, qui démarre le service worker.</li>
<li>Le service worker affiche la notification. Un clic ouvre votre site.</li>
</ol>
<h2 id="etape-1-creer-les-cles-vapid">Étape 1 : créer les clés VAPID</h2>
<p>Le service de push doit savoir que les messages destinés à un abonnement viennent bien du serveur qui l&#39;a créé. C&#39;est le rôle de <strong>VAPID</strong> (Voluntary Application Server Identification), avec une paire de clés : la clé publique va au navigateur quand la page s&#39;abonne, et le serveur signe chaque message avec la clé privée.</p>
<p>Créez la paire une seule fois, avec le paquet <code>web-push</code> pour Node.js :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">npx</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> web-push</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> generate-vapid-keys</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La commande affiche deux clés. Les vôtres seront différentes :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Public Key:</span></span>
<span class="line"><span>BEl62iUYgUivxIkv69yViEuiBIa-Ib9-SkvMeAtA3LFgDzkrxZJjSgSnfckjBJuBkr3qBUYIHBQFLXYp5Nksh8U</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Private Key:</span></span>
<span class="line"><span>UUxI4O8-FbRouAevSmBQ6o18hgE4nSG3qwvJTfKc-ls</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La clé publique peut figurer sans risque dans votre code frontend. Gardez la clé privée sur le serveur, dans une variable d&#39;environnement, comme tout autre secret. Si vous changez de paire de clés, tous les abonnements existants cessent de fonctionner : créez-la donc une seule fois par site.</p>
<h2 id="etape-2-enregistrer-un-service-worker">Étape 2 : enregistrer un service worker</h2>
<p>Le push exige HTTPS, ou <code>http://localhost</code> pendant le développement. Placez le service worker à la racine de votre site, par exemple <code>/sw.js</code>, pour qu&#39;il contrôle toutes les pages :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> registration</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> navigator.serviceWorker.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">register</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/sw.js"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Vérifiez d&#39;abord que le navigateur le permet : certains navigateurs, et certains réglages, n&#39;offrent pas l&#39;API Push.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> canPush</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">  "serviceWorker"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> navigator </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x26;&#x26;</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">  "PushManager"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> window </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x26;&#x26;</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">  "Notification"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> window;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="etape-3-demander-l-autorisation-au-bon-moment">Étape 3 : demander l&#39;autorisation au bon moment</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> permission</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Notification.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">requestPermission</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// "granted", "denied" ou "default" (l'utilisateur a fermé la demande)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le moment de la demande compte plus que la manière. Si un site la fait dès le chargement de la page, avant que l&#39;utilisateur sache pourquoi, la plupart des gens cliquent sur « Bloquer ». Un site bloqué ne peut plus redemander : seul l&#39;utilisateur peut changer ce choix plus tard, dans les réglages du site de son navigateur. Certains navigateurs, comme Chrome, affichent aussi une demande plus discrète pour les sites que beaucoup d&#39;utilisateurs bloquent.</p>
<p>Demandez plutôt après une action claire, comme un clic sur un bouton « Prévenez-moi à l&#39;expédition ». Firefox et Safari l&#39;imposent : ils n&#39;affichent la demande qu&#39;en réponse à un clic ou à une touche du clavier.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">notifyButton.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"click"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">async</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> () </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> permission</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Notification.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">requestPermission</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (permission </span><span style="color:#CF222E;--shiki-dark:#FF7B72">===</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "granted"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    await</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> subscribe</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="etape-4-s-abonner-et-enregistrer-l-abonnement">Étape 4 : s&#39;abonner et enregistrer l&#39;abonnement</h2>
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
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// La clé est du texte base64url ; le navigateur veut ses octets.</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> urlBase64ToUint8Array</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">base64Url</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> padding</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "="</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">repeat</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">((</span><span style="color:#0550AE;--shiki-dark:#79C0FF">4</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> -</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (base64Url.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> %</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 4</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">%</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 4</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> base64</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (base64Url </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> padding)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">replaceAll</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"-"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"+"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">replaceAll</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"_"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Uint8Array.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">from</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">atob</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(base64), (</span><span style="color:#953800;--shiki-dark:#FFA657">char</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> char.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">charCodeAt</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>userVisibleOnly: true</code> est une promesse : chaque push affichera une notification. Chrome l&#39;exige : vous ne pouvez pas utiliser le push pour exécuter du code en silence en arrière-plan.</p>
<p>L&#39;abonnement que reçoit votre serveur ressemble à ceci :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "endpoint"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://fcm.googleapis.com/fcm/send/dQw4w9WgXcQ:APA91bH..."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "expirationTime"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">null</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "keys"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "p256dh"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"BNcRdreALRFXTkOOUHK1EtK2wtaz5Ry4YfYCA_0QTpQtUbVlUls0VJXg7A8u-Ts1XbjhazAkj7I99e8QcYP7DkM"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "auth"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"tBHItJI5svbpez7KI4CCXg"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>L&#39;<code>endpoint</code> est l&#39;URL à laquelle envoyer les messages. Les deux clés permettent à votre serveur de chiffrer le message pour que seul ce navigateur puisse le lire : le service de push le transmet sans voir ce qu&#39;il contient. Enregistrez l&#39;objet entier avec l&#39;utilisateur à qui il appartient. Un même utilisateur en a souvent plusieurs : un ordinateur portable, un téléphone, deux navigateurs.</p>
<h2 id="etape-5-envoyer-un-message-depuis-le-serveur">Étape 5 : envoyer un message depuis le serveur</h2>
<p>Chiffrer et signer à la main demande beaucoup de code : utilisez une librairie. En Node.js, <code>web-push</code> fait les deux :</p>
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
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    title: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Votre commande est en route"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    body: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">\`La commande n° \${</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">order</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">id</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">} est expédiée. Livraison prévue \${</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">order</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">arrivalDay</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">}.\`</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    url: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">\`/orders/\${</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">order</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">id</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">}\`</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  try</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> webpush.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">sendNotification</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(subscription, payload, {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      TTL: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">60</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> *</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 60</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> *</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 24</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#6E7781;--shiki-dark:#8B949E">// le garder un jour si l'appareil est hors ligne</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      urgency: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"normal"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    });</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">catch</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (error) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (error.statusCode </span><span style="color:#CF222E;--shiki-dark:#FF7B72">===</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 404</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ||</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> error.statusCode </span><span style="color:#CF222E;--shiki-dark:#FF7B72">===</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 410</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">      // L'abonnement n'existe plus : l'utilisateur s'est désabonné ou nous a bloqués.</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">      await</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> deleteSubscription</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(subscription.endpoint);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">else</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">      throw</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> error;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le contact donné à <code>setVapidDetails</code> permet au service de push de vous joindre si votre serveur se comporte mal. Il existe aussi des librairies pour la plupart des autres backends, comme <code>pywebpush</code> pour Python et <code>webpush-java</code> pour Java.</p>
<p>Quelques options décident de la façon dont le service de push traite le message :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Option</th>
<th>Ce qu&#39;elle signifie</th>
</tr>
</thead>
<tbody><tr>
<td><code>TTL</code></td>
<td>Le nombre de secondes pendant lesquelles le service de push garde le message si l&#39;appareil est hors ligne. <code>0</code> : maintenant ou jamais.</td>
</tr>
<tr>
<td><code>urgency</code></td>
<td><code>very-low</code>, <code>low</code>, <code>normal</code> ou <code>high</code>. Une urgence basse permet au téléphone d&#39;attendre pour économiser sa batterie.</td>
</tr>
<tr>
<td><code>topic</code></td>
<td>Un nom pour le message. Un message plus récent avec le même topic remplace celui qui attend encore.</td>
</tr>
</tbody></table>
</div>
<p>Gardez un payload (le contenu du message) petit : les services de push acceptent environ 4 Ko. Envoyez l&#39;identifiant de la commande et un texte court, pas la commande entière. La page pourra récupérer le reste quand l&#39;utilisateur cliquera.</p>
<h2 id="etape-6-afficher-la-notification-dans-le-service-worker">Étape 6 : afficher la notification dans le service worker</h2>
<p>Le navigateur démarre votre service worker et déclenche un événement <code>push</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// sw.js</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">self.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"push"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, (</span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> data</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> event.data?.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">json</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">??</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    title: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Du nouveau"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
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
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>event.waitUntil()</code> garde le service worker actif jusqu&#39;à ce que la notification soit affichée. Sans lui, le navigateur peut arrêter le worker avant. Si un push se termine sans notification, Chrome en affiche une générique à votre place, du genre « Ce site a été mis à jour en arrière-plan ».</p>
<h2 id="etape-7-gerer-le-clic">Étape 7 : gérer le clic</h2>
<p>Par défaut, un clic n&#39;ouvre rien : c&#39;est vous qui décidez de la suite, dans l&#39;événement <code>notificationclick</code>.</p>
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
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Ce code met au premier plan un onglet qui affiche déjà la page, ou en ouvre un nouveau.</p>
<h2 id="prise-en-charge-par-les-navigateurs">Prise en charge par les navigateurs</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Navigateur</th>
<th>Push web</th>
</tr>
</thead>
<tbody><tr>
<td>Chrome, Edge, Opera</td>
<td>Oui, sur ordinateur et Android</td>
</tr>
<tr>
<td>Firefox</td>
<td>Oui, sur ordinateur et Android</td>
</tr>
<tr>
<td>Safari sur macOS</td>
<td>Oui, depuis Safari 16 sur macOS 13</td>
</tr>
<tr>
<td>Safari sur iPhone et iPad</td>
<td>Depuis iOS 16.4, mais seulement pour un site ajouté à l&#39;écran d&#39;accueil</td>
</tr>
</tbody></table>
</div>
<p>Sur iPhone, un site ouvert dans un onglet Safari ordinaire ne peut pas demander l&#39;autorisation d&#39;envoyer des notifications. L&#39;utilisateur doit d&#39;abord l&#39;ajouter à l&#39;écran d&#39;accueil, et le site a besoin d&#39;un manifeste d&#39;application web. C&#39;est pourquoi beaucoup de sites affichent aux utilisateurs d&#39;iPhone une petite aide « Ajouter à l&#39;écran d&#39;accueil ».</p>
<h2 id="tester">Tester</h2>
<ul>
<li>Dans les DevTools de Chrome, ouvrez <strong>Application</strong>, puis <strong>Service workers</strong>. Le champ <strong>Push</strong> envoie un message de test à votre worker, sans serveur.</li>
<li><strong>Application</strong> montre aussi l&#39;autorisation des notifications. Pour revoir la demande après l&#39;avoir bloquée, réinitialisez-la avec l&#39;icône à gauche de la barre d&#39;adresse.</li>
<li>Votre système d&#39;exploitation peut masquer les notifications : vérifiez le mode Concentration ou Ne pas déranger, et les réglages de notification du navigateur lui-même, avant de déboguer votre code.</li>
<li>Quand vous modifiez <code>sw.js</code>, la nouvelle version attend la fermeture de tous les onglets qui utilisent l&#39;ancienne. Cochez <strong>Update on reload</strong> dans les DevTools pendant le développement.</li>
</ul>
<h2 id="ce-qui-peut-mal-tourner">Ce qui peut mal tourner</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Le problème</th>
<th>Ce qui se passe</th>
<th>Résultat</th>
</tr>
</thead>
<tbody><tr>
<td>Demander l&#39;autorisation au chargement de la page</td>
<td>La plupart des utilisateurs bloquent, et un site bloqué ne peut plus redemander</td>
<td>Très peu d&#39;abonnés</td>
</tr>
<tr>
<td>Ne pas supprimer les abonnements après un <code>404</code> ou un <code>410</code></td>
<td>Le serveur continue d&#39;envoyer à des endpoints qui n&#39;existent plus</td>
<td>Des requêtes gaspillées, des envois plus lents, une table pleine de lignes mortes</td>
</tr>
<tr>
<td>Pas de <code>event.waitUntil()</code> autour de <code>showNotification</code></td>
<td>Le navigateur peut arrêter le service worker avant l&#39;affichage</td>
<td>Des notifications manquantes, ou celle, générique, de Chrome</td>
</tr>
<tr>
<td>Un payload de plus de 4 Ko environ</td>
<td>Le service de push répond <code>413 Payload Too Large</code></td>
<td>Le message n&#39;est jamais remis</td>
</tr>
<tr>
<td>Une nouvelle paire de clés VAPID en production</td>
<td>Les abonnements existants ont été créés pour l&#39;ancienne clé publique</td>
<td>Tous les push échouent jusqu&#39;à ce que les utilisateurs se réabonnent</td>
</tr>
<tr>
<td>Trop de notifications</td>
<td>Les utilisateurs les désactivent dans le navigateur ou bloquent le site</td>
<td>Vous perdez ce canal pour les messages qui comptent</td>
</tr>
</tbody></table>
</div>
<p>Le navigateur peut aussi remplacer un abonnement de lui-même, par exemple quand l&#39;ancien expire. Il déclenche alors un événement <code>pushsubscriptionchange</code> dans le service worker, mais la prise en charge de cet événement varie selon les navigateurs. Un filet de sécurité simple : à chaque visite, appelez <code>registration.pushManager.getSubscription()</code> et envoyez le résultat à votre serveur, qui met la ligne à jour si l&#39;endpoint a changé.</p>
<h2 id="et-les-applications-mobiles">Et les applications mobiles ?</h2>
<p>Les applications natives suivent le même schéma avec d&#39;autres noms. Une application Android obtient un jeton d&#39;appareil auprès de Firebase Cloud Messaging, et une application iOS auprès d&#39;Apple Push Notification service. L&#39;application envoie le jeton à votre serveur, le serveur envoie les messages à FCM ou à APNs, et ceux-ci les remettent à l&#39;appareil. Des services comme Firebase ou OneSignal peuvent envoyer vers le web, Android et iOS avec une seule API, si vous préférez ne pas gérer chaque canal vous-même.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Une notification push web part de votre serveur, passe par le service de push de l&#39;éditeur du navigateur et arrive à votre service worker, qui l&#39;affiche, même sans onglet ouvert.</li>
<li>Créez une seule paire de clés VAPID : la clé publique va dans la page, la clé privée reste sur le serveur.</li>
<li>Enregistrez un service worker, demandez l&#39;autorisation après une action de l&#39;utilisateur, et abonnez-vous avec <code>userVisibleOnly: true</code>.</li>
<li>Enregistrez chaque abonnement (endpoint et clés) sur le serveur, avec l&#39;utilisateur à qui il appartient.</li>
<li>Envoyez avec une librairie comme <code>web-push</code>, gardez le payload sous 4 Ko environ, et fixez un <code>TTL</code>.</li>
<li>Dans le service worker, affichez la notification à l&#39;intérieur de <code>event.waitUntil()</code>, et ouvrez la bonne page dans <code>notificationclick</code>.</li>
<li>Supprimez les abonnements quand le service de push répond <code>404</code> ou <code>410</code>.</li>
<li>Sur iPhone, le push web ne marche que pour les sites ajoutés à l&#39;écran d&#39;accueil, depuis iOS 16.4.</li>
</ol>
`,headings:[{id:`les-quatre-elements`,text:`Les quatre éléments`},{id:`etape-1-creer-les-cles-vapid`,text:`Étape 1 : créer les clés VAPID`},{id:`etape-2-enregistrer-un-service-worker`,text:`Étape 2 : enregistrer un service worker`},{id:`etape-3-demander-l-autorisation-au-bon-moment`,text:`Étape 3 : demander l'autorisation au bon moment`},{id:`etape-4-s-abonner-et-enregistrer-l-abonnement`,text:`Étape 4 : s'abonner et enregistrer l'abonnement`},{id:`etape-5-envoyer-un-message-depuis-le-serveur`,text:`Étape 5 : envoyer un message depuis le serveur`},{id:`etape-6-afficher-la-notification-dans-le-service-worker`,text:`Étape 6 : afficher la notification dans le service worker`},{id:`etape-7-gerer-le-clic`,text:`Étape 7 : gérer le clic`},{id:`prise-en-charge-par-les-navigateurs`,text:`Prise en charge par les navigateurs`},{id:`tester`,text:`Tester`},{id:`ce-qui-peut-mal-tourner`,text:`Ce qui peut mal tourner`},{id:`et-les-applications-mobiles`,text:`Et les applications mobiles ?`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Les WebSockets expliqués étape par étape`,description:`Ce que sont les WebSockets, comment fonctionnent le handshake d'upgrade HTTP et les frames, comment ils se comparent au polling, au long polling et aux Server-Sent Events, et comment les utiliser dans le navigateur et avec Node.js sans les erreurs habituelles.`,date:`2026-12-22`,urlPath:`/fr/blog/web/websockets-explained/`},{title:`OAuth 2.0 et OpenID Connect expliqués, avec le flux authorization code et PKCE`,description:`Ce que font vraiment OAuth 2.0 et OpenID Connect, les quatre rôles, le flux authorization code avec PKCE étape par étape, les jetons d'accès, refresh tokens et ID tokens, quel flux choisir pour le web, le mobile, les machines et les téléviseurs, et les erreurs qui exposent les comptes.`,date:`2026-12-22`,urlPath:`/fr/blog/web/oauth2-and-openid-connect-explained/`},{title:`Pourquoi CORS bloque votre fetch et comment le corriger`,description:`Ce que protège la same-origin policy, les en-têtes CORS que le serveur doit envoyer, quand le navigateur envoie une requête preflight OPTIONS, ce que changent les cookies, et comment corriger les erreurs CORS les plus courantes.`,date:`2026-12-22`,urlPath:`/fr/blog/web/cors-explained/`},{title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`,description:`Suivez le chargement d'une page, de la barre d'adresse aux pixels de votre écran. DNS, TCP, TLS, HTTP, cache et rendu, expliqués étape par étape avec des commandes à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/what-happens-when-you-type-a-url/`}],relatedPages:[]}})})}));