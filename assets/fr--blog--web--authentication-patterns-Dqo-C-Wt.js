import{j as e,t}from"./LoaderHider-CjjCCztx.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C5tdVgf9.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`7 méthodes d'authentification que tout développeur devrait connaître`,description:`Cookies de session, jetons JWT, clés d'API, OAuth et OpenID Connect, liens magiques, authentification multifacteur et passkeys. Comment chaque méthode fonctionne, où elle convient, les erreurs à éviter et comment choisir la bonne pour votre application.`,date:`2026-12-22`,urlPath:`/fr/blog/web/authentication-patterns/`,html:`<p>Avant toute chose, chaque application doit répondre à une question : <strong>qui envoie cette requête ?</strong> C&#39;est l&#39;authentification. (Ce que cette personne a le droit de faire, c&#39;est l&#39;autorisation, une étape à part.) Il existe quelques façons courantes d&#39;y répondre, et la plupart des applications réelles en combinent deux ou trois. Voici les sept que vous croiserez le plus souvent, comment chacune fonctionne et quand l&#39;utiliser.</p>
<h2 id="1-les-cookies-de-session">1. Les cookies de session</h2>
<p>La méthode classique, et toujours le choix par défaut pour les applications web.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /login                 { email, password }</span></span>
<span class="line"><span>← 200 OK</span></span>
<span class="line"><span>  Set-Cookie: session=7f3a9c…; HttpOnly; Secure; SameSite=Lax</span></span>
<span class="line"><span></span></span>
<span class="line"><span>GET /orders</span></span>
<span class="line"><span>  Cookie: session=7f3a9c…</span></span>
<span class="line"><span>← 200 OK                    [ vos commandes ]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ol>
<li>L&#39;utilisateur envoie son adresse e-mail et son mot de passe.</li>
<li>Le serveur compare le mot de passe au hash enregistré, crée une <strong>session</strong> (une ligne dans une base de données ou dans Redis : ID de session, ID d&#39;utilisateur, date d&#39;expiration) et renvoie l&#39;ID de session aléatoire dans un cookie.</li>
<li>Le navigateur envoie le cookie avec chaque requête vers ce site. Le serveur retrouve la session et sait de qui il s&#39;agit.</li>
</ol>
<p><strong>Avantages :</strong> déconnecter ou bannir un utilisateur prend effet tout de suite : il suffit de supprimer la session. Le cookie ne contient qu&#39;un ID aléatoire, il n&#39;y a donc rien à lire ni à falsifier.</p>
<p><strong>Points d&#39;attention :</strong></p>
<ul>
<li>Activez <code>HttpOnly</code> (les scripts ne peuvent pas lire le cookie, donc une faille XSS ne peut pas le voler), <code>Secure</code> (HTTPS uniquement) et <code>SameSite=Lax</code> ou <code>Strict</code> (protection contre la falsification de requête intersites, ou CSRF).</li>
<li>Créez un <strong>nouvel ID de session après la connexion</strong>, pour qu&#39;un ID placé avant la connexion (fixation de session) ne serve à rien.</li>
<li>Stockez les mots de passe avec un hash lent conçu pour eux, comme Argon2id ou bcrypt, jamais avec un simple SHA-256.</li>
</ul>
<p><strong>À utiliser pour :</strong> les applications web rendues côté serveur, et les single-page apps servies depuis le même domaine que leur API.</p>
<h2 id="2-les-jetons-jwt">2. Les jetons (JWT)</h2>
<p>Au lieu d&#39;un ID aléatoire qui renvoie à des données sur le serveur, le serveur donne au client un <strong>jeton signé</strong> (token) qui contient lui-même les données. Le format habituel est le <a href="/fr/blog/web/jwt-explained/">JWT</a> (JSON Web Token).</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /login                 { email, password }</span></span>
<span class="line"><span>← 200 OK                    { "access_token": "eyJhbGciOi…", "expires_in": 900 }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>GET /orders</span></span>
<span class="line"><span>  Authorization: Bearer eyJhbGciOi…</span></span>
<span class="line"><span>← 200 OK                    [ vos commandes ]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La partie centrale d&#39;un JWT est du JSON lisible :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{ </span><span style="color:#116329;--shiki-dark:#7EE787">"sub"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"role"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"exp"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1767225600</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Tout serveur qui possède la clé vérifie la signature et l&#39;expiration (<code>exp</code>), puis fait confiance au contenu, <strong>sans interroger la base de données</strong>. C&#39;est pour cela que les jetons sont appréciés pour les applications mobiles et les API réparties sur de nombreux serveurs ou services.</p>
<p><strong>Points d&#39;attention :</strong></p>
<ul>
<li>Un JWT est <strong>signé, pas chiffré</strong> : n&#39;importe qui peut le lire. N&#39;y mettez jamais de secrets.</li>
<li>Il est difficile de reprendre un jeton déjà émis. Donnez aux jetons d&#39;accès une durée de vie courte (5 à 15 minutes) et utilisez un <strong>refresh token</strong> (jeton de rafraîchissement), stocké en lieu sûr et révocable côté serveur, pour en obtenir de nouveaux.</li>
<li>Vérifiez l&#39;algorithme, la signature, <code>exp</code>, l&#39;émetteur et l&#39;audience à chaque requête. Utilisez une librairie, n&#39;analysez pas les jetons à la main.</li>
</ul>
<p><strong>À utiliser pour :</strong> les applications mobiles, les API appelées par de nombreux clients et les appels entre services. Pour une simple application web, un cookie de session est en général plus simple et au moins aussi sûr.</p>
<h2 id="3-les-cles-d-api">3. Les clés d&#39;API</h2>
<p>Pour les programmes, pas pour les personnes. Un script, un backend ou le serveur d&#39;un partenaire envoie une longue clé aléatoire avec chaque requête :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://api.example.com/v1/weather</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "X-API-Key: sk_live_8f2k…"</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La clé identifie <strong>quelle application</strong> appelle. Vous pouvez ainsi mesurer l&#39;usage, appliquer des limites de débit et facturer par client, ou couper un client sans toucher aux autres.</p>
<p><strong>Points d&#39;attention :</strong></p>
<ul>
<li>Générez les clés avec un générateur aléatoire sécurisé et ne stockez qu&#39;un <strong>hash</strong> de chaque clé, comme pour un mot de passe. Affichez la clé complète une seule fois, à sa création.</li>
<li>Ajoutez un préfixe lisible comme <code>sk_live_</code> : les clés qui ont fuité sont ainsi faciles à repérer (les scanners de secrets les cherchent) et à distinguer des clés de test.</li>
<li>Permettez aux utilisateurs d&#39;avoir plusieurs clés et de les <strong>renouveler</strong> (rotation) : en créer une nouvelle, basculer dessus, supprimer l&#39;ancienne.</li>
<li>Ne mettez jamais une clé d&#39;API dans du code frontend ou mobile : tout le monde peut l&#39;y lire. Une clé dans un navigateur est publique.</li>
</ul>
<p>Une clé dit seulement quelle application appelle, pas quel utilisateur. Quand une application agit au nom d&#39;un utilisateur, il vous faut la méthode suivante.</p>
<h2 id="4-oauth-2-0-et-openid-connect">4. OAuth 2.0 et OpenID Connect</h2>
<p>Le bouton « Se connecter avec Google ». L&#39;utilisateur se connecte <strong>sur le site de Google</strong>, pas sur le vôtre : votre application ne voit donc jamais son mot de passe Google.</p>
<ol>
<li>Votre application redirige l&#39;utilisateur vers Google : <code>/authorize?client_id=…&amp;scope=openid email&amp;…</code>.</li>
<li>L&#39;utilisateur s&#39;y connecte et accepte de partager son identité.</li>
<li>Google le redirige vers votre site avec un <code>code</code> à courte durée de vie.</li>
<li>Votre serveur échange ce code contre des jetons auprès de l&#39;endpoint <code>/token</code> de Google.</li>
<li>Avec <strong>OpenID Connect</strong>, la réponse contient un <code>id_token</code> : un JWT qui dit qui s&#39;est connecté (<code>sub</code>, <code>email</code>).</li>
</ol>
<p>Deux noms, deux rôles :</p>
<ul>
<li><strong>OAuth 2.0</strong> concerne l&#39;<strong>accès</strong> : « laisser cette application lire mon agenda ». Il fournit un <code>access_token</code> pour une API.</li>
<li><strong>OpenID Connect (OIDC)</strong> est une couche ajoutée par-dessus pour l&#39;<strong>identité</strong> : « voici Sam ». Il ajoute l&#39;<code>id_token</code>.</li>
</ul>
<p>En entreprise, la même idée s&#39;appelle l&#39;<strong>authentification unique (SSO)</strong> : les employés se connectent une fois auprès du fournisseur d&#39;identité de l&#39;entreprise (avec OIDC, ou SAML, plus ancien) et accèdent à toutes les applications internes.</p>
<p><strong>Points d&#39;attention :</strong> utilisez le flux « authorization code » avec <strong>PKCE</strong>, vérifiez le paramètre <code>state</code> et validez l&#39;<code>id_token</code> (signature, émetteur, audience, expiration) avec une librairie. L&#39;<a href="/fr/blog/web/oauth2-and-openid-connect-explained/">article sur OAuth 2.0 et OpenID Connect</a> détaille le flux étape par étape.</p>
<p><strong>À utiliser pour :</strong> la connexion avec un compte Google ou autre, le SSO d&#39;entreprise, et l&#39;accès d&#39;autres applications aux données de vos utilisateurs dans votre API.</p>
<h2 id="5-les-liens-magiques">5. Les liens magiques</h2>
<p>Une connexion sans mot de passe : l&#39;utilisateur saisit son adresse e-mail et reçoit un lien.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /login/email           { email: "sam@example.com" }</span></span>
<span class="line"><span>← 200 OK                    "Consultez votre boîte de réception"</span></span>
<span class="line"><span></span></span>
<span class="line"><span>   (e-mail) https://app.example.com/login?token=k9x2…</span></span>
<span class="line"><span></span></span>
<span class="line"><span>GET /login?token=k9x2…</span></span>
<span class="line"><span>← 302 Found</span></span>
<span class="line"><span>  Set-Cookie: session=…</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Cliquer sur le lien prouve que l&#39;utilisateur a accès à cette boîte de réception. Le serveur ouvre alors une session normale. Un code à usage unique envoyé par e-mail fonctionne de la même façon.</p>
<p><strong>Points d&#39;attention :</strong></p>
<ul>
<li>Le jeton doit être aléatoire, <strong>à usage unique</strong> et valable quelques minutes seulement. Stockez son hash, pas le jeton lui-même.</li>
<li>Donnez la même réponse, que l&#39;adresse existe ou non, pour que le formulaire ne révèle pas qui a un compte.</li>
<li>Certains scanners d&#39;e-mails ouvrent les liens pour les vérifier, ce qui peut consommer un jeton à usage unique. Une solution courante : le lien ouvre une page avec un bouton « Se connecter », et le jeton n&#39;est consommé que par la requête du bouton.</li>
</ul>
<p><strong>À utiliser pour :</strong> les applications que l&#39;on ouvre de temps en temps, où l&#39;on oublierait de toute façon son mot de passe. La sécurité ne dépasse pas celle du compte e-mail de l&#39;utilisateur.</p>
<h2 id="6-l-authentification-multifacteur-mfa">6. L&#39;authentification multifacteur (MFA)</h2>
<p>Ce n&#39;est pas une méthode de connexion à elle seule, mais une seconde étape ajoutée à une autre. La connexion demande deux preuves de nature différente :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Facteur</th>
<th>Exemples</th>
</tr>
</thead>
<tbody><tr>
<td>Ce que vous savez</td>
<td>Un mot de passe, un code PIN</td>
</tr>
<tr>
<td>Ce que vous possédez</td>
<td>Un téléphone avec une application d&#39;authentification, une clé de sécurité</td>
</tr>
<tr>
<td>Ce que vous êtes</td>
<td>Une empreinte digitale, un visage</td>
</tr>
</tbody></table>
</div>
<p>Le second facteur le plus courant est un code <strong>TOTP</strong> : un nombre à 6 chiffres donné par une application d&#39;authentification. Quand l&#39;utilisateur active la MFA, le serveur et l&#39;application partagent un secret (c&#39;est ce que contient le QR code). Tous deux calculent un code à partir du secret et de l&#39;heure, et ce code change toutes les 30 secondes. Un mot de passe volé ne suffit plus.</p>
<p><strong>Points d&#39;attention :</strong></p>
<ul>
<li><strong>Les codes par SMS</strong> valent mieux que rien, mais ils peuvent être volés par SIM swapping (le détournement du numéro vers une autre carte SIM). Préférez une application ou une clé de sécurité.</li>
<li>Limitez le nombre d&#39;essais : il n&#39;existe qu&#39;un million de codes à 6 chiffres.</li>
<li>Donnez des <strong>codes de récupération</strong> à l&#39;activation de la MFA, et rendez la récupération de compte aussi stricte que la connexion elle-même. Une procédure « téléphone perdu » trop laxiste réduit tout à néant.</li>
</ul>
<p><strong>À utiliser pour :</strong> les comptes administrateur, toujours, et tout compte qui touche à de l&#39;argent, à des données personnelles ou qui peut modifier d&#39;autres comptes.</p>
<h2 id="7-les-passkeys">7. Les passkeys</h2>
<p>La méthode la plus récente, basée sur le standard WebAuthn et prise en charge par les navigateurs et téléphones actuels. On les appelle aussi clés d&#39;accès. Plus aucun mot de passe.</p>
<ol>
<li>À l&#39;inscription, l&#39;appareil de l&#39;utilisateur crée une <strong>paire de clés</strong> pour votre site. La clé privée reste sur l&#39;appareil (elle est souvent synchronisée par le gestionnaire de mots de passe ou le compte de la plateforme). Le serveur ne stocke que la <strong>clé publique</strong>.</li>
<li>À la connexion, le serveur envoie un défi (challenge) aléatoire. L&#39;utilisateur déverrouille la clé privée avec son empreinte, son visage ou un code PIN, et l&#39;appareil signe le défi.</li>
<li>Le serveur vérifie la signature avec la clé publique.</li>
</ol>
<p>Pourquoi c&#39;est solide :</p>
<ul>
<li><strong>Rien à voler sur le serveur.</strong> Une fuite de la base ne donne aux attaquants que des clés publiques, inutilisables pour se connecter.</li>
<li><strong>Résistant au phishing.</strong> Une passkey est liée au domaine de votre site : une fausse page de connexion sur un autre domaine ne peut pas s&#39;en servir.</li>
<li><strong>Rien à deviner ni à réutiliser.</strong> Il n&#39;y a aucun secret partagé.</li>
</ul>
<p><strong>Points d&#39;attention :</strong> utilisez une librairie WebAuthn éprouvée côté serveur et prévoyez un moyen de récupération (une autre passkey, ou une procédure stricte) pour les utilisateurs qui perdent leur appareil. Comme l&#39;appareil vérifie une empreinte, un visage ou un code PIN avant de signer, une passkey compte pour deux facteurs en un : ce que vous possédez, déverrouillé par ce que vous savez ou ce que vous êtes.</p>
<p><strong>À utiliser pour :</strong> toute application, grand public ou professionnelle, qui peut la proposer, en général à côté d&#39;une connexion existante le temps que les utilisateurs changent.</p>
<h2 id="comparaison">Comparaison</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Méthode</th>
<th>Pour qui</th>
<th>Où se trouve la preuve</th>
<th>Révocable immédiatement ?</th>
</tr>
</thead>
<tbody><tr>
<td>Cookies de session</td>
<td>Des personnes dans un navigateur</td>
<td>Une session sur le serveur</td>
<td>Oui</td>
</tr>
<tr>
<td>Jetons JWT</td>
<td>Applications mobiles, API, services</td>
<td>Dans le jeton signé</td>
<td>Difficilement : durée courte</td>
</tr>
<tr>
<td>Clés d&#39;API</td>
<td>Scripts, backends, partenaires</td>
<td>Un hash de la clé sur le serveur</td>
<td>Oui</td>
</tr>
<tr>
<td>OAuth et OIDC</td>
<td>Des personnes, via un autre fournisseur</td>
<td>Chez le fournisseur, puis votre session ou vos jetons</td>
<td>Par votre propre session</td>
</tr>
<tr>
<td>Liens magiques</td>
<td>Des personnes avec une adresse e-mail</td>
<td>Un jeton à usage unique, puis une session</td>
<td>Oui</td>
</tr>
<tr>
<td>MFA</td>
<td>Des personnes, en seconde étape</td>
<td>Un secret partagé ou un appareil</td>
<td>Elle protège la connexion elle-même</td>
</tr>
<tr>
<td>Passkeys</td>
<td>Des personnes avec un appareil récent</td>
<td>Une clé privée sur l&#39;appareil de l&#39;utilisateur</td>
<td>Oui, supprimez la clé publique</td>
</tr>
</tbody></table>
</div>
<h2 id="laquelle-choisir">Laquelle choisir ?</h2>
<p>La plupart des applications combinent plusieurs méthodes. Quelques configurations courantes :</p>
<ul>
<li><strong>Une application web :</strong> des cookies de session, plus « Se connecter avec Google » si vos utilisateurs ont un compte Google. Proposez les passkeys ou la MFA, et exigez la MFA pour les administrateurs.</li>
<li><strong>Une application mobile avec une API :</strong> des jetons d&#39;accès à courte durée de vie et des refresh tokens, émis après une connexion par OIDC ou par votre propre page.</li>
<li><strong>Une API publique pour développeurs :</strong> des clés d&#39;API pour les appels de serveur à serveur, OAuth quand des applications tierces agissent pour vos utilisateurs.</li>
<li><strong>Des outils internes d&#39;entreprise :</strong> le SSO avec le fournisseur d&#39;identité de l&#39;entreprise, pour que personne n&#39;ait un mot de passe par outil.</li>
</ul>
<p>Et quel que soit votre choix : n&#39;écrivez pas votre propre cryptographie. Utilisez la gestion des sessions de votre framework, une librairie JWT, OAuth ou WebAuthn maintenue, ou un service d&#39;identité managé.</p>
<h2 id="en-bref">En bref</h2>
<ol>
<li><strong>Cookies de session</strong> : un ID aléatoire dans un cookie <code>HttpOnly</code> et <code>Secure</code>, les données sur le serveur. Simple et facile à révoquer.</li>
<li><strong>Jetons</strong> : un JWT signé que les serveurs vérifient sans interroger de base. Durée de vie courte, avec des refresh tokens.</li>
<li><strong>Clés d&#39;API</strong> : pour les programmes. Aléatoires, stockées sous forme de hash, renouvelables, jamais dans du code frontend.</li>
<li><strong>OAuth et OIDC</strong> : un autre fournisseur connecte vos utilisateurs ; l&#39;<code>id_token</code> d&#39;OIDC dit qui ils sont.</li>
<li><strong>Liens magiques</strong> : un lien à usage unique par e-mail à la place d&#39;un mot de passe.</li>
<li><strong>MFA</strong> : une seconde preuve, comme un code TOTP ou une clé de sécurité, en plus du mot de passe.</li>
<li><strong>Passkeys</strong> : une paire de clés sur l&#39;appareil de l&#39;utilisateur, avec rien à voler sur le serveur et aucune prise pour le phishing.</li>
</ol>
`,headings:[{id:`1-les-cookies-de-session`,text:`1. Les cookies de session`},{id:`2-les-jetons-jwt`,text:`2. Les jetons (JWT)`},{id:`3-les-cles-d-api`,text:`3. Les clés d'API`},{id:`4-oauth-2-0-et-openid-connect`,text:`4. OAuth 2.0 et OpenID Connect`},{id:`5-les-liens-magiques`,text:`5. Les liens magiques`},{id:`6-l-authentification-multifacteur-mfa`,text:`6. L'authentification multifacteur (MFA)`},{id:`7-les-passkeys`,text:`7. Les passkeys`},{id:`comparaison`,text:`Comparaison`},{id:`laquelle-choisir`,text:`Laquelle choisir ?`},{id:`en-bref`,text:`En bref`}],parents:[],related:[{title:`Comment fonctionne HTTPS et son handshake TLS`,description:`Ce que fait vraiment le S de HTTPS. Le chiffrement, l'intégrité et les certificats, le handshake TLS 1.3 étape par étape, comment votre navigateur décide de faire confiance à un site, et les clés de session, avec des commandes à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/how-https-works/`},{title:`Comment fonctionne le DNS, expliqué étape par étape`,description:`Comment un nom comme example.com devient une adresse IP. Les résolveurs, les serveurs racine, les TLD, les serveurs faisant autorité, le cache et le TTL, les types d'enregistrements à connaître, et des commandes dig à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/how-dns-works/`},{title:`Hachage, chiffrement et encodage expliqués simplement`,description:`Ce que font l'encodage, le chiffrement et le hachage, avec des commandes à essayer (base64, openssl, sha256sum), pourquoi Base64 n'est pas une protection, comment stocker les mots de passe avec un hash lent et salé, et comment choisir.`,date:`2026-12-22`,urlPath:`/fr/blog/web/hashing-vs-encryption-vs-encoding/`},{title:`JWT expliqué, son fonctionnement et quand s'en passer`,description:`De quoi est fait un JWT, comment sa signature est vérifiée, quels claims valider, où stocker les jetons dans un navigateur, jetons d'accès et refresh tokens, JWT ou cookies de session, et les erreurs qui transforment les jetons en failles de sécurité.`,date:`2026-12-22`,urlPath:`/fr/blog/web/jwt-explained/`}],relatedPages:[]},learningPaths:[{slug:`backend`,name:`le développement backend`,href:`/blog/web/authentication-patterns/`,stepNumber:29,stepCount:42,stageNumber:6,stageTitle:`Connexion et sécurité`,previous:{href:`/fr/learning-paths/backend/hashing-vs-encryption-vs-encoding/`,title:`Hachage, chiffrement et encodage expliqués simplement`},next:{href:`/fr/learning-paths/backend/jwt-explained/`,title:`JWT expliqué, son fonctionnement et quand s'en passer`}},{slug:`full-stack`,name:`le développement full stack`,href:`/blog/web/authentication-patterns/`,stepNumber:31,stepCount:45,stageNumber:6,stageTitle:`Connexion, sécurité et tests`,previous:{href:`/fr/learning-paths/full-stack/hashing-vs-encryption-vs-encoding/`,title:`Hachage, chiffrement et encodage expliqués simplement`},next:{href:`/fr/learning-paths/full-stack/gitleaks-explained/`,title:`Gitleaks expliqué\xA0: trouver les secrets dans votre dépôt Git`}},{slug:`cyber-security`,name:`la cybersécurité`,href:`/blog/web/authentication-patterns/`,stepNumber:14,stepCount:32,stageNumber:4,stageTitle:`Connexions et droits d'accès`,previous:{href:`/fr/learning-paths/cyber-security/aws-encryption-and-secrets/`,title:`Chiffrement et secrets sur AWS\xA0: KMS, chiffrement d'enveloppe et Secrets Manager`},next:{href:`/fr/learning-paths/cyber-security/jwt-explained/`,title:`JWT expliqué, son fonctionnement et quand s'en passer`}}]})})}));