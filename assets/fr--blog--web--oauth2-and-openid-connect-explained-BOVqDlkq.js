import{j as e,t}from"./LoaderHider-BLLmzri8.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-BRVIPYL5.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`OAuth 2.0 et OpenID Connect expliqués, avec le flux authorization code et PKCE`,description:`Ce que font vraiment OAuth 2.0 et OpenID Connect, les quatre rôles, le flux authorization code avec PKCE étape par étape, les jetons d'accès, refresh tokens et ID tokens, quel flux choisir pour le web, le mobile, les machines et les téléviseurs, et les erreurs qui exposent les comptes.`,date:`2026-12-22`,urlPath:`/fr/blog/web/oauth2-and-openid-connect-explained/`,html:`<p>Vous cliquez sur « Se connecter avec Google » sur un site. Une page Google s&#39;ouvre, vous acceptez, et vous revoilà sur le site, connecté. Le site n&#39;a jamais vu votre mot de passe Google. Ce ballet, c&#39;est <strong>OAuth 2.0</strong>, et la partie qui dit au site qui vous êtes, c&#39;est <strong>OpenID Connect</strong>. Les deux sont partout, et il est facile de se tromper un peu avec l&#39;un comme avec l&#39;autre.</p>
<h2 id="oauth-ou-openid-connect">OAuth ou OpenID Connect</h2>
<p>On confond souvent les deux noms, parce qu&#39;ils vont presque toujours ensemble.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>OAuth 2.0</th>
<th>OpenID Connect (OIDC)</th>
</tr>
</thead>
<tbody><tr>
<td>À quoi il répond</td>
<td>« Cette application peut-elle faire X pour l&#39;utilisateur ? »</td>
<td>« Qui est l&#39;utilisateur ? »</td>
</tr>
<tr>
<td>Résultat principal</td>
<td>Un <strong>jeton d&#39;accès</strong> (access token), pour appeler une API</td>
<td>Un <strong>ID token</strong>, qui décrit la connexion</td>
</tr>
<tr>
<td>Destiné à être lu par</td>
<td>L&#39;API (resource server)</td>
<td>L&#39;application (client)</td>
</tr>
<tr>
<td>Usage typique</td>
<td>Laisser une application lire votre agenda ou GitHub</td>
<td>« Se connecter avec Google / Microsoft / Apple »</td>
</tr>
<tr>
<td>Défini dans</td>
<td>La RFC 6749 (2012), et de nombreuses RFC qui l&#39;ont complétée</td>
<td>OpenID Connect Core 1.0, construit sur OAuth</td>
</tr>
</tbody></table>
</div>
<p>OAuth concerne donc l&#39;<strong>autorisation</strong> (ce qu&#39;une application peut faire), et OIDC ajoute l&#39;<strong>authentification</strong> (qui s&#39;est connecté) par-dessus. S&#39;il vous faut seulement une connexion, vous utilisez OIDC ; en coulisses, il exécute quand même un flux OAuth.</p>
<p>Une comparaison avec un hôtel aide : la réception (le serveur d&#39;autorisation) vérifie votre passeport une fois et vous donne une carte (le jeton d&#39;accès). La carte ouvre votre chambre et la salle de sport, mais pas les autres chambres, et elle cesse de fonctionner à votre départ. Les portes ne voient jamais votre passeport.</p>
<h2 id="les-quatre-roles">Les quatre rôles</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Rôle</th>
<th>Qui c&#39;est dans « Se connecter avec Google » pour un site d&#39;impression de photos</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Resource owner</strong> (propriétaire des ressources)</td>
<td>Vous, l&#39;utilisateur</td>
</tr>
<tr>
<td><strong>Client</strong></td>
<td>Le site d&#39;impression de photos</td>
</tr>
<tr>
<td><strong>Authorization server</strong> (serveur d&#39;autorisation)</td>
<td>Les pages de connexion et de consentement de Google, et son endpoint de jetons</td>
</tr>
<tr>
<td><strong>Resource server</strong> (serveur de ressources)</td>
<td>L&#39;API Google Photos, qui accepte les jetons d&#39;accès</td>
</tr>
</tbody></table>
</div>
<p>Avant toute chose, le client <strong>s&#39;enregistre</strong> auprès du serveur d&#39;autorisation et reçoit un <code>client_id</code> et, s&#39;il tourne sur un serveur, un <code>client_secret</code>. Il enregistre aussi ses <strong>URI de redirection</strong> : les adresses exactes vers lesquelles les utilisateurs peuvent être renvoyés.</p>
<h2 id="le-flux-authorization-code-etape-par-etape">Le flux authorization code, étape par étape</h2>
<p>C&#39;est le flux à utiliser pour presque toutes les applications avec un utilisateur : applications web côté serveur, single-page apps et applications mobiles.</p>
<h3 id="1-l-application-envoie-l-utilisateur-vers-le-serveur-d-autorisation">1. L&#39;application envoie l&#39;utilisateur vers le serveur d&#39;autorisation</h3>
<p>Le navigateur ouvre une URL comme celle-ci (découpée en lignes pour la lire) :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>https://auth.example.com/authorize</span></span>
<span class="line"><span>  ?response_type=code</span></span>
<span class="line"><span>  &#x26;client_id=photo-print-app</span></span>
<span class="line"><span>  &#x26;redirect_uri=https://print.example.net/callback</span></span>
<span class="line"><span>  &#x26;scope=openid profile email photos.read</span></span>
<span class="line"><span>  &#x26;state=f3Kx9q2LmZ</span></span>
<span class="line"><span>  &#x26;code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM</span></span>
<span class="line"><span>  &#x26;code_challenge_method=S256</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li><code>scope</code> liste ce que l&#39;application demande. <code>openid</code> active OpenID Connect ; <code>photos.read</code> est une permission de l&#39;API.</li>
<li><code>state</code> est une valeur aléatoire que l&#39;application garde en mémoire. Elle revient à l&#39;étape 3, et l&#39;application vérifie qu&#39;elle correspond, ce qui bloque les faux retours (une forme de CSRF).</li>
<li><code>code_challenge</code> est la partie PKCE, expliquée plus bas.</li>
</ul>
<h3 id="2-l-utilisateur-se-connecte-et-accepte">2. L&#39;utilisateur se connecte et accepte</h3>
<p>Le serveur d&#39;autorisation affiche sa propre page de connexion, puis un écran de consentement : « Photo Print veut voir votre profil et lire vos photos. » L&#39;application ne voit jamais le mot de passe, et l&#39;utilisateur peut refuser.</p>
<h3 id="3-l-utilisateur-revient-avec-un-code">3. L&#39;utilisateur revient avec un code</h3>
<p>Le serveur d&#39;autorisation redirige le navigateur vers l&#39;adresse enregistrée :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>https://print.example.net/callback?code=SplxlOBeZQQYbYS6WxSbIA&#x26;state=f3Kx9q2LmZ</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le <strong>code d&#39;autorisation</strong> a une durée de vie courte (souvent de 30 à 60 secondes) et ne sert qu&#39;une fois. Ce n&#39;est pas encore un jeton : il est passé par la barre d&#39;adresse du navigateur, il a donc pu finir dans l&#39;historique ou dans des logs, et il est inutile à lui seul.</p>
<h3 id="4-l-application-echange-le-code-contre-des-jetons">4. L&#39;application échange le code contre des jetons</h3>
<p>L&#39;application appelle directement l&#39;endpoint de jetons, de serveur à serveur pour une application web, ou depuis l&#39;application elle-même pour une application mobile ou une single-page app :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -X</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> POST</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://auth.example.com/token</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> grant_type=authorization_code</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> code=SplxlOBeZQQYbYS6WxSbIA</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> redirect_uri=https://print.example.net/callback</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> client_id=photo-print-app</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> client_secret=...</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> code_verifier=dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La réponse :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "access_token"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"eyJhbGciOiJSUzI1NiIs..."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "token_type"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Bearer"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "expires_in"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">900</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "refresh_token"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"8xLOxBtZp8..."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "id_token"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"eyJhbGciOiJSUzI1NiIs..."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "scope"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"openid profile email photos.read"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h3 id="5-l-application-appelle-l-api">5. L&#39;application appelle l&#39;API</h3>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://photos.example.com/v1/albums</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Authorization: Bearer eyJhbGciOiJSUzI1NiIs..."</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>L&#39;API vérifie le jeton (signature, expiration, audience, scopes) et répond. Quand le jeton d&#39;accès expire, l&#39;application utilise le refresh token (jeton de rafraîchissement) pour en obtenir un nouveau, sans refaire passer l&#39;utilisateur par la connexion.</p>
<h2 id="pkce-pourquoi-le-code-a-besoin-d-un-secret">PKCE : pourquoi le code a besoin d&#39;un secret</h2>
<p><strong>PKCE</strong> (Proof Key for Code Exchange, prononcé « pixy », RFC 7636) protège le code de l&#39;étape 3. Sans lui, une application malveillante du même téléphone qui a enregistré le même schéma d&#39;URL personnalisé, ou tout ce qui peut lire l&#39;URL de redirection, pourrait s&#39;emparer du code et l&#39;échanger contre des jetons.</p>
<p>L&#39;astuce est simple :</p>
<ol>
<li>Avant l&#39;étape 1, l&#39;application crée un secret aléatoire, le <strong>code verifier</strong> (de 43 à 128 caractères).</li>
<li>Elle n&#39;envoie que son hash SHA-256, le <strong>code challenge</strong>, à l&#39;étape 1.</li>
<li>À l&#39;étape 4, elle envoie le verifier lui-même. Le serveur calcule son hash et le compare au challenge qu&#39;il a enregistré.</li>
</ol>
<p>Quelqu&#39;un qui a volé le code n&#39;a pas le verifier, et ne peut pas le retrouver à partir du hash. Voici comment une application dans le navigateur crée la paire :</p>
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
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>32 octets aléatoires donnent un verifier de 43 caractères. Gardez-le dans <code>sessionStorage</code> (ou dans la session du serveur) jusqu&#39;au retour de l&#39;utilisateur, et utilisez toujours <code>S256</code>, pas <code>plain</code>.</p>
<p>PKCE était d&#39;abord prévu pour les applications mobiles, mais les recommandations de sécurité actuelles d&#39;OAuth (RFC 9700, publiée en janvier 2025) et le brouillon d&#39;OAuth 2.1 le demandent pour <strong>tous</strong> les flux authorization code, même pour les applications serveur qui ont un secret client.</p>
<h2 id="les-trois-jetons">Les trois jetons</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Jeton</th>
<th>Format</th>
<th>Lu par</th>
<th>Durée de vie</th>
<th>Sert à</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Jeton d&#39;accès</strong> (access token)</td>
<td>Souvent un JWT, parfois opaque</td>
<td>L&#39;API</td>
<td>De quelques minutes à 1 h</td>
<td>Appeler des API, avec <code>Bearer</code></td>
</tr>
<tr>
<td><strong>Refresh token</strong></td>
<td>En général une chaîne aléatoire opaque</td>
<td>Le serveur d&#39;autorisation</td>
<td>De quelques jours à quelques mois</td>
<td>Obtenir de nouveaux jetons d&#39;accès</td>
</tr>
<tr>
<td><strong>ID token</strong></td>
<td>Toujours un JWT (OIDC)</td>
<td>L&#39;application cliente</td>
<td>Quelques minutes</td>
<td>Savoir qui s&#39;est connecté, et quand</td>
</tr>
</tbody></table>
</div>
<p>Deux règles que l&#39;on enfreint sans arrêt :</p>
<ul>
<li><strong>N&#39;envoyez pas l&#39;ID token à votre API comme si c&#39;était un jeton d&#39;accès.</strong> Son <code>aud</code> (audience) est votre ID client, pas l&#39;API, et il ne dit rien des permissions.</li>
<li><strong>Ne lisez pas le jeton d&#39;accès dans le client.</strong> Pour l&#39;application, c&#39;est une chaîne opaque, dont le format peut changer. Utilisez l&#39;ID token ou l&#39;endpoint <code>userinfo</code> pour en savoir plus sur l&#39;utilisateur.</li>
</ul>
<p>Un ID token décodé ressemble à ceci (collez-en un dans un <a href="/fr/tools/jwt-decoder/">décodeur JWT</a> pour voir le vôtre) :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "iss"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "sub"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"248289761001"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "aud"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"photo-print-app"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "exp"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796345600</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "iat"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796342000</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "nonce"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"n-0S6_WzA2Mj"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "email"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"ana@example.org"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "name"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Ana Lopez"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Identifiez les utilisateurs par <code>iss</code> et <code>sub</code>, jamais par e-mail : les adresses changent, et certains fournisseurs laissent les utilisateurs choisir n&#39;importe quelle adresse non vérifiée. Le <code>nonce</code> ressemble au <code>state</code>, mais pour l&#39;ID token : l&#39;application l&#39;envoie à l&#39;étape 1 et vérifie qu&#39;il revient inchangé.</p>
<h2 id="quel-flux-pour-quelle-application">Quel flux pour quelle application</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Application</th>
<th>Flux</th>
<th>Pourquoi</th>
</tr>
</thead>
<tbody><tr>
<td>Application web rendue côté serveur</td>
<td>Authorization code + PKCE</td>
<td>Le serveur garde le secret client et les jetons</td>
</tr>
<tr>
<td>Single-page app (React, Angular, Vue)</td>
<td>Authorization code + PKCE</td>
<td>Aucun secret possible dans le navigateur ; PKCE le remplace</td>
</tr>
<tr>
<td>SPA, option la plus sûre</td>
<td>Backend-for-frontend (BFF)</td>
<td>Un petit serveur garde les jetons ; le navigateur a un cookie</td>
</tr>
<tr>
<td>Application mobile ou de bureau</td>
<td>Authorization code + PKCE</td>
<td>Ouvrez le navigateur du système, pas une web view intégrée</td>
</tr>
<tr>
<td>Service qui appelle un autre service</td>
<td>Client credentials</td>
<td>Pas d&#39;utilisateur : le service se connecte avec son propre ID et son secret</td>
</tr>
<tr>
<td>Téléviseur, console, outil en ligne de commande</td>
<td>Device authorization (RFC 8628)</td>
<td>Affiche un code à saisir sur un téléphone, sans clavier</td>
</tr>
<tr>
<td><del>Flux implicite</del></td>
<td>À ne pas utiliser</td>
<td>Des jetons dans l&#39;URL ; remplacé par code + PKCE</td>
</tr>
<tr>
<td><del>Resource owner password</del></td>
<td>À ne pas utiliser</td>
<td>L&#39;application voit le mot de passe, ce qu&#39;OAuth cherche justement à éviter</td>
</tr>
</tbody></table>
</div>
<p>Le flux <strong>client credentials</strong> est le plus simple, sans aucun navigateur :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -X</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> POST</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://auth.example.com/token</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -u</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> billing-service:its-secret</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> grant_type=client_credentials</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> scope=invoices.write</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="oauth-avec-spring-boot">OAuth avec Spring Boot</h2>
<p>Spring Security gère les deux côtés avec une dépendance et quelques propriétés.</p>
<p>Pour laisser les utilisateurs <strong>se connecter</strong> (le côté client), ajoutez <code>spring-boot-starter-oauth2-client</code> :</p>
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
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Spring construit l&#39;URL d&#39;autorisation, le <code>state</code> et le <code>nonce</code>, gère le retour sur <code>/login/oauth2/code/google</code>, échange le code, vérifie l&#39;ID token et place l&#39;utilisateur dans la session. Il ajoute toujours PKCE pour les clients publics (sans secret), et les versions récentes peuvent aussi l&#39;activer pour les clients qui ont un secret.</p>
<p>Pour <strong>protéger une API</strong> (le côté resource server), ajoutez <code>spring-boot-starter-oauth2-resource-server</code> et indiquez-lui l&#39;émetteur ; il télécharge les clés publiques et vérifie chaque jeton d&#39;accès. La mise en place est dans l&#39;article <a href="/fr/blog/java/securing-a-spring-boot-api/">Sécuriser une API Spring Boot</a>.</p>
<h2 id="la-decouverte-la-carte-de-visite-du-fournisseur">La découverte : la carte de visite du fournisseur</h2>
<p>Chaque fournisseur OIDC publie ses réglages à une adresse fixe :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>https://accounts.google.com/.well-known/openid-configuration</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>On y trouve l&#39;<code>authorization_endpoint</code>, le <code>token_endpoint</code>, le <code>userinfo_endpoint</code>, le <code>jwks_uri</code> (les clés publiques pour vérifier les jetons), les scopes pris en charge et d&#39;autres informations. C&#39;est pour cela que Spring n&#39;a besoin que d&#39;un <code>issuer-uri</code> : il lit le reste à cette adresse.</p>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Le problème</th>
<th>Ce qui se passe</th>
<th>La solution</th>
</tr>
</thead>
<tbody><tr>
<td>Pas de <code>state</code>, ou un <code>state</code> non vérifié</td>
<td>Un attaquant connecte la victime au compte de l&#39;attaquant</td>
<td>Un <code>state</code> aléatoire par connexion, comparé au retour</td>
</tr>
<tr>
<td>Pas de PKCE</td>
<td>Un code d&#39;autorisation volé devient des jetons</td>
<td>PKCE avec <code>S256</code> sur tous les flux avec code</td>
</tr>
<tr>
<td>Des URI de redirection trop souples (jokers, préfixes)</td>
<td>Le code est envoyé à la page d&#39;un attaquant</td>
<td>Enregistrez des URI exactes ; le serveur les compare à l&#39;identique</td>
</tr>
<tr>
<td>Le flux implicite dans une SPA</td>
<td>Des jetons d&#39;accès dans l&#39;URL, l&#39;historique et les en-têtes <code>Referer</code></td>
<td>Authorization code + PKCE, ou un BFF</td>
</tr>
<tr>
<td>Un secret client dans une SPA ou une application mobile</td>
<td>N&#39;importe qui peut l&#39;extraire du bundle ou du fichier de l&#39;application</td>
<td>Un client public avec PKCE ; les secrets seulement sur les serveurs</td>
</tr>
<tr>
<td>L&#39;ID token envoyé à l&#39;API</td>
<td>L&#39;API fait confiance à un jeton qui n&#39;a pas été créé pour elle</td>
<td>Les API acceptent des jetons d&#39;accès et vérifient <code>aud</code></td>
</tr>
<tr>
<td>Des utilisateurs reconnus par leur e-mail</td>
<td>Un compte détourné grâce à une adresse non vérifiée ou réattribuée</td>
<td>Utilisez <code>iss</code> + <code>sub</code> comme clé</td>
</tr>
<tr>
<td>Demander tous les scopes à la connexion</td>
<td>Les utilisateurs refusent un écran de consentement inquiétant ; un jeton volé permet plus de choses</td>
<td>Demandez le minimum, et davantage plus tard, quand une fonctionnalité en a besoin</td>
</tr>
<tr>
<td>Des jetons d&#39;accès de longue durée, sans rotation</td>
<td>Un jeton qui a fuité fonctionne pendant des jours</td>
<td>Des jetons d&#39;accès courts, des refresh tokens avec rotation</td>
</tr>
<tr>
<td>Une connexion dans une web view intégrée à une application mobile</td>
<td>L&#39;application pourrait lire le mot de passe ; Google la bloque</td>
<td>Ouvrez le navigateur du système (Custom Tabs, ASWebAuthenticationSession)</td>
</tr>
</tbody></table>
</div>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>OAuth 2.0 donne à une application un <strong>jeton d&#39;accès</strong> pour appeler une API au nom de l&#39;utilisateur, sans son mot de passe. OpenID Connect ajoute un <strong>ID token</strong> qui dit qui s&#39;est connecté.</li>
<li>Quatre rôles : l&#39;utilisateur, l&#39;application cliente, le serveur d&#39;autorisation et le resource server (l&#39;API).</li>
<li>Utilisez le <strong>flux authorization code avec PKCE</strong> pour les applications web, single-page et mobiles : redirigez vers la connexion, recevez un code à courte durée de vie, échangez-le contre des jetons avec le code verifier.</li>
<li>Envoyez et vérifiez toujours <code>state</code> (et <code>nonce</code> avec OIDC), et enregistrez des URI de redirection exactes.</li>
<li>Les jetons d&#39;accès vont aux API, les ID tokens restent dans l&#39;application, les refresh tokens ne vont qu&#39;au serveur d&#39;autorisation.</li>
<li>Utilisez <strong>client credentials</strong> entre services et le <strong>device flow</strong> pour les téléviseurs et les outils en ligne de commande. N&#39;utilisez ni le flux implicite ni le flux par mot de passe.</li>
<li>Avec Spring Boot, <code>oauth2Login()</code> connecte les utilisateurs, et le starter resource server vérifie les jetons d&#39;accès de votre API.</li>
</ol>
`,headings:[{id:`oauth-ou-openid-connect`,text:`OAuth ou OpenID Connect`},{id:`les-quatre-roles`,text:`Les quatre rôles`},{id:`le-flux-authorization-code-etape-par-etape`,text:`Le flux authorization code, étape par étape`},{id:`pkce-pourquoi-le-code-a-besoin-d-un-secret`,text:`PKCE : pourquoi le code a besoin d'un secret`},{id:`les-trois-jetons`,text:`Les trois jetons`},{id:`quel-flux-pour-quelle-application`,text:`Quel flux pour quelle application`},{id:`oauth-avec-spring-boot`,text:`OAuth avec Spring Boot`},{id:`la-decouverte-la-carte-de-visite-du-fournisseur`,text:`La découverte : la carte de visite du fournisseur`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Pourquoi CORS bloque votre fetch et comment le corriger`,description:`Ce que protège la same-origin policy, les en-têtes CORS que le serveur doit envoyer, quand le navigateur envoie une requête preflight OPTIONS, ce que changent les cookies, et comment corriger les erreurs CORS les plus courantes.`,date:`2026-12-22`,urlPath:`/fr/blog/web/cors-explained/`},{title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`,description:`Suivez le chargement d'une page, de la barre d'adresse aux pixels de votre écran. DNS, TCP, TLS, HTTP, cache et rendu, expliqués étape par étape avec des commandes à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/what-happens-when-you-type-a-url/`},{title:`TCP ou UDP, la différence expliquée simplement`,description:`Ce que sont TCP et UDP, comment fonctionnent le handshake en trois étapes, les accusés de réception et la retransmission de TCP, pourquoi UDP est plus rapide, et lequel choisir pour les pages web, les API, le DNS, les appels vidéo et les jeux, avec des commandes à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/tcp-vs-udp/`},{title:`10 règles pour concevoir une API REST qui vieillit bien`,description:`Noms de ressources, méthodes HTTP, codes de statut, erreurs, pagination, filtres, versions et idempotence. Dix règles pratiques pour des API que les clients utilisent facilement et que vous faites évoluer facilement.`,date:`2026-12-22`,urlPath:`/fr/blog/web/rest-api-design-best-practices/`}],relatedPages:[]},learningPaths:[{slug:`cyber-security`,name:`la cybersécurité`,href:`/blog/web/oauth2-and-openid-connect-explained/`,stepNumber:16,stepCount:32,stageNumber:4,stageTitle:`Connexions et droits d'accès`,previous:{href:`/fr/learning-paths/cyber-security/jwt-explained/`,title:`JWT expliqué, son fonctionnement et quand s'en passer`},next:{href:`/fr/learning-paths/cyber-security/aws-iam-explained/`,title:`AWS IAM expliqué\xA0: utilisateurs, rôles et politiques pour les développeurs`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/web/oauth2-and-openid-connect-explained/`,stepNumber:40,stepCount:69,stageNumber:7,stageTitle:`Sécurité`,previous:{href:`/fr/learning-paths/aws-developer-associate/jwt-explained/`,title:`JWT expliqué, son fonctionnement et quand s'en passer`},next:{href:`/fr/learning-paths/aws-developer-associate/amazon-cognito-explained/`,title:`Amazon Cognito expliqué\xA0: user pools et identity pools`}}]})})}));