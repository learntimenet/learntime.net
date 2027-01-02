import{j as e,t}from"./LoaderHider-V1FelGKi.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DEn3X9F9.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`JWT expliqué, son fonctionnement et quand s'en passer`,description:`De quoi est fait un JWT, comment sa signature est vérifiée, quels claims valider, où stocker les jetons dans un navigateur, jetons d'accès et refresh tokens, JWT ou cookies de session, et les erreurs qui transforment les jetons en failles de sécurité.`,date:`2026-12-22`,urlPath:`/fr/blog/web/jwt-explained/`,html:`<p>Vous vous connectez à une application, et chaque requête suivante porte un en-tête comme celui-ci :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0MiIsIm5hbWUiOiJBZGEiLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3OTYwODMyMDAsImV4cCI6MTc5NjA4NDEwMH0.fhxvWk-bJyHw_H62ZAv4wwYoMks7Z7WAvv42GO6YTIk</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Cette longue chaîne est un <strong>JWT</strong> (JSON Web Token, prononcé « jot » en anglais). Elle dit au serveur qui vous êtes, et le serveur peut lui faire confiance sans rien aller chercher ailleurs. Voici comment cela fonctionne, et où cela peut mal tourner.</p>
<h2 id="les-trois-parties">Les trois parties</h2>
<p>Un JWT, ce sont trois chaînes en Base64URL reliées par des points : <code>header.payload.signature</code>. Décodez les deux premières et vous obtenez du simple JSON. Collez le jeton ci-dessus dans le <a href="/fr/tools/jwt-decoder/">décodeur JWT</a> pour le voir.</p>
<p><strong>L&#39;en-tête (header)</strong> : comment le jeton est signé.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{ </span><span style="color:#116329;--shiki-dark:#7EE787">"alg"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"HS256"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"typ"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"JWT"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Le contenu (payload)</strong> : les <strong>claims</strong>, c&#39;est-à-dire les informations que le jeton affirme.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "sub"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "name"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Ada"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "role"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "iat"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796083200</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "exp"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796084100</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>La signature</strong> : l&#39;en-tête et le contenu, signés avec une clé que seul l&#39;émetteur possède. Pour <code>HS256</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>HMACSHA256(base64url(header) + "." + base64url(payload), secret)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le point le plus important : <strong>le contenu est encodé, pas chiffré.</strong> Quiconque possède le jeton peut le lire. Ne mettez jamais de mots de passe, de numéros de carte ou d&#39;autres secrets dans un JWT. La signature ne cache rien : elle prouve que personne ne l&#39;a modifié.</p>
<h2 id="les-claims-standard">Les claims standard</h2>
<p>Le standard JWT (RFC 7519) réserve quelques noms de claims courts. La plupart des librairies en vérifient certains pour vous, si vous les configurez.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Claim</th>
<th>Nom</th>
<th>Signification</th>
<th>Exemple</th>
</tr>
</thead>
<tbody><tr>
<td><code>iss</code></td>
<td>Issuer</td>
<td>Qui a créé le jeton</td>
<td><code>https://auth.example.com</code></td>
</tr>
<tr>
<td><code>sub</code></td>
<td>Subject</td>
<td>De qui parle le jeton, en général un ID d&#39;utilisateur</td>
<td><code>42</code></td>
</tr>
<tr>
<td><code>aud</code></td>
<td>Audience</td>
<td>À quelle API le jeton est destiné</td>
<td><code>orders-api</code></td>
</tr>
<tr>
<td><code>exp</code></td>
<td>Expiration</td>
<td>À refuser après cette heure (secondes depuis 1970)</td>
<td><code>1796084100</code></td>
</tr>
<tr>
<td><code>iat</code></td>
<td>Issued at</td>
<td>Quand il a été créé</td>
<td><code>1796083200</code></td>
</tr>
<tr>
<td><code>nbf</code></td>
<td>Not before</td>
<td>À refuser avant cette heure</td>
<td><code>1796083200</code></td>
</tr>
<tr>
<td><code>jti</code></td>
<td>JWT ID</td>
<td>Un ID unique, pratique pour les listes de blocage</td>
<td><code>a1b2c3</code></td>
</tr>
</tbody></table>
</div>
<p>Tout le reste, comme <code>role</code> ou <code>name</code>, est un claim personnalisé. Gardez-en peu : le jeton voyage avec chaque requête.</p>
<h2 id="comment-le-serveur-verifie-un-jeton">Comment le serveur vérifie un jeton</h2>
<p>Quand une requête arrive avec <code>Authorization: Bearer &lt;token&gt;</code>, le serveur :</p>
<ol>
<li>Découpe le jeton en trois parties.</li>
<li>Recalcule la signature avec la clé en laquelle il a confiance, avec l&#39;algorithme <strong>qu&#39;il attend</strong>, et non celui qu&#39;annonce l&#39;en-tête.</li>
<li>Refuse le jeton si les signatures ne correspondent pas.</li>
<li>Vérifie <code>exp</code> (et <code>nbf</code>), en tolérant quelques secondes de décalage entre les horloges.</li>
<li>Vérifie <code>iss</code> et <code>aud</code>, pour refuser un jeton créé pour une autre application ou une autre API.</li>
<li>Ensuite seulement, lit <code>sub</code> et <code>role</code> pour décider de ce que l&#39;appelant a le droit de faire.</li>
</ol>
<p>Aucun appel à la base de données, aucun stockage de sessions partagé. C&#39;est tout l&#39;intérêt : n&#39;importe quel serveur qui possède la clé peut vérifier n&#39;importe quel jeton tout seul.</p>
<h2 id="hs256-ou-rs256">HS256 ou RS256</h2>
<p>L&#39;algorithme décide de qui peut <strong>créer</strong> des jetons et de qui peut les <strong>vérifier</strong>.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Algorithme</th>
<th>Clé</th>
<th>Qui peut signer</th>
<th>Qui peut vérifier</th>
<th>Adapté à</th>
</tr>
</thead>
<tbody><tr>
<td><code>HS256</code></td>
<td>Un secret partagé</td>
<td>Quiconque a le secret</td>
<td>Quiconque a le secret</td>
<td>Un seul service qui émet et vérifie les jetons</td>
</tr>
<tr>
<td><code>RS256</code> / <code>ES256</code></td>
<td>Clé privée + clé publique</td>
<td>Seulement la clé privée</td>
<td>Quiconque a la clé publique</td>
<td>Un serveur d&#39;authentification et de nombreuses API</td>
</tr>
</tbody></table>
</div>
<p>Avec <code>HS256</code>, chaque service qui vérifie les jetons pourrait aussi en fabriquer de faux. Avec <code>RS256</code> ou <code>ES256</code>, le serveur d&#39;authentification garde la clé privée, et les API téléchargent les clés publiques depuis une URL <strong>JWKS</strong> (comme <code>https://auth.example.com/.well-known/jwks.json</code>). Le <code>kid</code> de l&#39;en-tête dit quelle clé a signé le jeton, ce qui permet de renouveler les clés. Les fournisseurs d&#39;identité comme Keycloak, Auth0 et Okta fonctionnent ainsi.</p>
<p>Si vous utilisez <code>HS256</code>, le secret doit être long et aléatoire, d&#39;au moins 256 bits. Un secret court comme <code>secret123</code> peut être trouvé par force brute, hors ligne, à partir d&#39;un seul jeton.</p>
<h2 id="signer-et-verifier-dans-le-code">Signer et vérifier dans le code</h2>
<p>En Java avec <strong>jjwt 0.12</strong> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">SecretKey</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> key</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Jwts.SIG.HS256.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">key</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">build</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// en production, chargez-la depuis la configuration</span></span>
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
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">parseSignedClaims</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(token) </span><span style="color:#6E7781;--shiki-dark:#8B949E">// lève une exception si la signature ou exp est incorrecte</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getPayload</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> userId</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> claims.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getSubject</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>En Node.js avec <strong>jsonwebtoken</strong> :</p>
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
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  algorithms: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"HS256"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">], </span><span style="color:#6E7781;--shiki-dark:#8B949E">// ne vous fiez jamais au alg de l'en-tête</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  audience: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orders-api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  issuer: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Avec Spring Boot, vous n&#39;écrivez en général rien de tout cela. Laissez un fournisseur d&#39;identité émettre les jetons, et vérifiez-les en tant que resource server OAuth2, comme dans l&#39;article <a href="/fr/blog/java/securing-a-spring-boot-api/">Sécuriser une API Spring Boot</a>.</p>
<h2 id="jetons-d-acces-et-refresh-tokens">Jetons d&#39;accès et refresh tokens</h2>
<p>Un JWT ne peut pas être repris une fois émis : il reste valable jusqu&#39;à <code>exp</code>. Donnez-lui donc une durée de vie courte, et associez-lui un second jeton, le <strong>refresh token</strong> (jeton de rafraîchissement) :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Jeton</th>
<th>Durée de vie</th>
<th>Envoyé à</th>
<th>Stocké dans</th>
<th>Sert à</th>
</tr>
</thead>
<tbody><tr>
<td>Jeton d&#39;accès</td>
<td>5 à 15 min</td>
<td>Chaque appel d&#39;API</td>
<td>La mémoire, ou un cookie</td>
<td>Prouver qui vous êtes</td>
</tr>
<tr>
<td>Refresh token</td>
<td>Des jours ou des semaines</td>
<td>Seulement le serveur d&#39;authentification</td>
<td>Un cookie <code>HttpOnly</code></td>
<td>Obtenir un nouveau jeton d&#39;accès</td>
</tr>
</tbody></table>
</div>
<p>Le déroulement :</p>
<ol>
<li>L&#39;utilisateur se connecte et reçoit les deux jetons.</li>
<li>L&#39;application appelle les API avec le jeton d&#39;accès.</li>
<li>Quand une API répond <code>401</code> parce que le jeton a expiré, l&#39;application appelle <code>/token/refresh</code> avec le refresh token et reçoit un nouveau jeton d&#39;accès.</li>
<li>En cas de déconnexion ou de compte volé, le serveur supprime le refresh token. Le jeton d&#39;accès fonctionne encore, mais quelques minutes au plus.</li>
</ol>
<p>La plupart des serveurs d&#39;authentification pratiquent aussi la <strong>rotation</strong> des refresh tokens : chaque rafraîchissement en renvoie un nouveau et invalide l&#39;ancien. Si un ancien refresh token est réutilisé, c&#39;est que quelqu&#39;un l&#39;a copié, et le serveur peut mettre fin à toute la session.</p>
<h2 id="ou-stocker-un-jwt-dans-le-navigateur">Où stocker un JWT dans le navigateur</h2>
<p>Il n&#39;y a pas de réponse parfaite, seulement des compromis.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Où</th>
<th>Volable par une faille XSS ?</th>
<th>Risque de CSRF ?</th>
<th>Remarques</th>
</tr>
</thead>
<tbody><tr>
<td><code>localStorage</code></td>
<td>Oui</td>
<td>Non</td>
<td>Simple, mais tout script injecté peut le lire</td>
</tr>
<tr>
<td>Mémoire JavaScript</td>
<td>Plus difficilement</td>
<td>Non</td>
<td>Perdu au rechargement de la page, à combiner avec un cookie de rafraîchissement</td>
</tr>
<tr>
<td>Cookie <code>HttpOnly</code> <code>Secure</code></td>
<td>Non</td>
<td>Oui, sauf avec <code>SameSite</code></td>
<td>Utilisez <code>SameSite=Lax</code> ou <code>Strict</code>, ou un jeton CSRF</td>
</tr>
</tbody></table>
</div>
<p>Une configuration courante pour les single-page apps : le refresh token dans un cookie <code>HttpOnly; Secure; SameSite=Strict</code> limité au chemin de rafraîchissement, et le jeton d&#39;accès en mémoire. Autre choix répandu, le pattern <strong>backend-for-frontend</strong> : le navigateur n&#39;a qu&#39;un cookie de session classique, et un petit serveur garde les jetons et appelle les API.</p>
<p>N&#39;oubliez pas que si un attaquant peut exécuter du JavaScript sur votre page (XSS), il peut envoyer des requêtes au nom de l&#39;utilisateur, où que se trouve le jeton. Corriger les failles XSS compte plus que le choix du stockage.</p>
<h2 id="jwt-ou-cookies-de-session">JWT ou cookies de session</h2>
<p>Une session classique stocke l&#39;état de l&#39;utilisateur sur le serveur et donne au navigateur un ID aléatoire dans un cookie. Un JWT met cet état dans le jeton lui-même.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Cookie de session</th>
<th>JWT</th>
</tr>
</thead>
<tbody><tr>
<td>Où est l&#39;état de l&#39;utilisateur ?</td>
<td>Sur le serveur (mémoire, Redis, base de données)</td>
<td>Dans le jeton</td>
</tr>
<tr>
<td>Une recherche à chaque requête ?</td>
<td>Oui, par ID de session</td>
<td>Non, une simple vérification de signature</td>
</tr>
<tr>
<td>Déconnecter un utilisateur tout de suite ?</td>
<td>Supprimez la session</td>
<td>Difficile : attendre <code>exp</code>, ou tenir une liste de blocage</td>
</tr>
<tr>
<td>Taille de chaque requête</td>
<td>~40 octets</td>
<td>Souvent de 500 octets à plus de 1 Ko</td>
</tr>
<tr>
<td>Plusieurs services ou API</td>
<td>Il leur faut le stockage de sessions partagé</td>
<td>Chacun vérifie le jeton tout seul</td>
</tr>
<tr>
<td>Des données périmées ?</td>
<td>Non, elles sont relues à chaque fois</td>
<td>Oui, un changement de rôle n&#39;apparaît qu&#39;au jeton suivant</td>
</tr>
</tbody></table>
</div>
<p>La règle générale : pour une seule application web avec son propre backend, de simples cookies de session sont plus faciles et plus sûrs. Les JWT sont à leur place quand <strong>plusieurs services</strong> ou des <strong>API tierces</strong> doivent faire confiance à la même connexion, ou avec des applications mobiles et des fournisseurs OAuth2 / OpenID Connect.</p>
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
<td>Accepter <code>&quot;alg&quot;: &quot;none&quot;</code></td>
<td>L&#39;attaquant retire la signature, et le jeton est accepté</td>
<td>Fixez les algorithmes autorisés sur le serveur</td>
</tr>
<tr>
<td>Laisser l&#39;en-tête choisir l&#39;algorithme</td>
<td>Une clé publique RS256 sert de secret HS256 pour fabriquer de faux jetons</td>
<td>La même : un seul algorithme attendu par clé</td>
</tr>
<tr>
<td>Décoder au lieu de vérifier</td>
<td><code>jwt.decode()</code> lit n&#39;importe quel jeton, même un faux</td>
<td>Appelez toujours la méthode de vérification</td>
</tr>
<tr>
<td>Ne pas vérifier <code>aud</code> ou <code>iss</code></td>
<td>Un jeton destiné à une autre API fonctionne sur la vôtre</td>
<td>Exigez les deux</td>
</tr>
<tr>
<td>Des jetons d&#39;accès valables plusieurs jours</td>
<td>Un jeton volé reste utilisable plusieurs jours</td>
<td>5 à 15 minutes, plus des refresh tokens</td>
</tr>
<tr>
<td>Des secrets ou des données personnelles dans le contenu</td>
<td>Quiconque a le jeton peut les lire</td>
<td>Seulement des ID et des rôles ; chiffrez (JWE) si c&#39;est vraiment nécessaire</td>
</tr>
<tr>
<td>Un secret <code>HS256</code> faible</td>
<td>Le secret est cassé hors ligne, et l&#39;attaquant signe n&#39;importe quel jeton</td>
<td>Un secret aléatoire de 256 bits, ou RS256/ES256</td>
</tr>
<tr>
<td>Des jetons dans les URL</td>
<td>Ils finissent dans les logs, l&#39;historique et les en-têtes <code>Referer</code></td>
<td>Envoyez-les dans l&#39;en-tête <code>Authorization</code></td>
</tr>
</tbody></table>
</div>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Un JWT, c&#39;est <code>header.payload.signature</code>, encodé en Base64URL. Tout le monde peut lire le contenu ; la signature prouve seulement qu&#39;il n&#39;a pas été modifié.</li>
<li>Le serveur vérifie la signature avec un algorithme et une clé fixés d&#39;avance, puis <code>exp</code>, <code>iss</code> et <code>aud</code>, sans interroger de base de données.</li>
<li>Utilisez <code>HS256</code> avec un long secret aléatoire quand un seul service signe et vérifie ; utilisez <code>RS256</code> ou <code>ES256</code> avec une URL JWKS quand de nombreux services vérifient.</li>
<li>Donnez aux jetons d&#39;accès une durée de vie courte et utilisez des refresh tokens avec rotation, car un JWT ne peut pas être révoqué avant son expiration.</li>
<li>Dans les navigateurs, préférez les cookies <code>HttpOnly</code>, <code>Secure</code> et <code>SameSite</code> ou un backend-for-frontend à <code>localStorage</code>, et corrigez d&#39;abord les failles XSS.</li>
<li>Pour une seule application avec son propre backend, les cookies de session sont souvent le choix le plus simple.</li>
</ol>
`,headings:[{id:`les-trois-parties`,text:`Les trois parties`},{id:`les-claims-standard`,text:`Les claims standard`},{id:`comment-le-serveur-verifie-un-jeton`,text:`Comment le serveur vérifie un jeton`},{id:`hs256-ou-rs256`,text:`HS256 ou RS256`},{id:`signer-et-verifier-dans-le-code`,text:`Signer et vérifier dans le code`},{id:`jetons-d-acces-et-refresh-tokens`,text:`Jetons d'accès et refresh tokens`},{id:`ou-stocker-un-jwt-dans-le-navigateur`,text:`Où stocker un JWT dans le navigateur`},{id:`jwt-ou-cookies-de-session`,text:`JWT ou cookies de session`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Le cache HTTP expliqué avec Cache-Control et ETag`,description:`Comment les navigateurs et les CDN décident de réutiliser une réponse, avec Cache-Control, ETag, Last-Modified et 304 Not Modified. Et les réglages qui marchent pour le HTML, les assets versionnés, les API et les données privées.`,date:`2026-12-22`,urlPath:`/fr/blog/web/http-caching-explained/`},{title:`Les backlinks expliqués aux développeurs`,description:`Ce que sont les backlinks, pourquoi les moteurs de recherche s'y intéressent, ce que changent nofollow, sponsored et ugc, comment voir qui pointe vers votre site, et des moyens honnêtes d'obtenir des liens sans risquer de pénalité.`,date:`2026-12-22`,urlPath:`/fr/blog/web/backlinks-explained/`},{title:`Les codes de statut HTTP expliqués, de 200 à 504`,description:`Ce que signifient les codes de statut HTTP et quand utiliser chacun. Les cinq classes de 1xx à 5xx, les codes que vous croiserez tous les jours (200, 201, 204, 301, 302, 304, 400, 401, 403, 404, 429, 500, 502, 503, 504), comment les voir avec curl, et des conseils pour votre propre API.`,date:`2026-12-22`,urlPath:`/fr/blog/web/http-status-codes-explained/`},{title:`Les notifications push web expliquées, du principe au premier envoi`,description:`Comment une notification push web atteint un utilisateur dont l'onglet est fermé, du service worker, de la demande d'autorisation et de l'abonnement push aux clés VAPID, à l'envoi depuis un serveur Node.js, à la gestion des clics et au nettoyage des abonnements expirés.`,date:`2026-12-22`,urlPath:`/fr/blog/web/web-push-notifications-explained/`}],relatedPages:[]},learningPaths:[{slug:`backend`,name:`le développement backend`,href:`/blog/web/jwt-explained/`,stepNumber:30,stepCount:42,stageNumber:6,stageTitle:`Connexion et sécurité`,previous:{href:`/fr/learning-paths/backend/authentication-patterns/`,title:`7 méthodes d'authentification que tout développeur devrait connaître`},next:{href:`/fr/learning-paths/backend/securing-a-spring-boot-api/`,title:`Sécuriser une API Spring Boot\xA0: les bases de l'authentification`}},{slug:`cyber-security`,name:`la cybersécurité`,href:`/blog/web/jwt-explained/`,stepNumber:15,stepCount:32,stageNumber:4,stageTitle:`Connexions et droits d'accès`,previous:{href:`/fr/learning-paths/cyber-security/authentication-patterns/`,title:`7 méthodes d'authentification que tout développeur devrait connaître`},next:{href:`/fr/learning-paths/cyber-security/oauth2-and-openid-connect-explained/`,title:`OAuth 2.0 et OpenID Connect expliqués, avec le flux authorization code et PKCE`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/web/jwt-explained/`,stepNumber:39,stepCount:69,stageNumber:7,stageTitle:`Sécurité`,previous:{href:`/fr/learning-paths/aws-developer-associate/aws-ai-services-quiz/`,title:`Quiz AWS\xA0: services d'IA et Kiro (DVA-C03)`},next:{href:`/fr/learning-paths/aws-developer-associate/oauth2-and-openid-connect-explained/`,title:`OAuth 2.0 et OpenID Connect expliqués, avec le flux authorization code et PKCE`}}]})})}));