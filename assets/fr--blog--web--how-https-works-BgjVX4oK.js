import{j as e,t}from"./LoaderHider-Bv2I8lsq.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CGXIm78H.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Comment fonctionne HTTPS et son handshake TLS`,description:`Ce que fait vraiment le S de HTTPS. Le chiffrement, l'intégrité et les certificats, le handshake TLS 1.3 étape par étape, comment votre navigateur décide de faire confiance à un site, et les clés de session, avec des commandes à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/how-https-works/`,html:`<p>Regardez votre barre d&#39;adresse : la plupart des sites commencent par <code>https://</code>. Avec un simple <code>http://</code>, tout ce que vous envoyez circule en texte lisible. Quiconque se trouve sur le chemin, comme le Wi-Fi d&#39;un café, votre fournisseur d&#39;accès à internet ou un routeur piraté, peut lire vos mots de passe et vos cookies, et même modifier la page avant qu&#39;elle ne vous parvienne. HTTPS règle ce problème, en quelques millisecondes, avant que le premier octet de la page ne circule.</p>
<h2 id="http-et-https">HTTP et HTTPS</h2>
<p>HTTPS n&#39;est pas un autre protocole pour les pages web. C&#39;est le même HTTP, avec les mêmes <code>GET /</code> et <code>200 OK</code>, transporté dans une connexion chiffrée créée par <strong>TLS</strong> (Transport Layer Security).</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>HTTP</th>
<th>HTTPS</th>
</tr>
</thead>
<tbody><tr>
<td>Port par défaut</td>
<td><code>80</code></td>
<td><code>443</code></td>
</tr>
<tr>
<td>D&#39;autres peuvent-ils le lire ?</td>
<td>Oui, c&#39;est du texte en clair</td>
<td>Non, c&#39;est chiffré</td>
</tr>
<tr>
<td>Peuvent-ils le modifier ?</td>
<td>Oui, sans que personne ne le voie</td>
<td>Toute modification est détectée</td>
</tr>
<tr>
<td>Qui répond ?</td>
<td>Aucune preuve</td>
<td>Le serveur prouve son nom avec un certificat</td>
</tr>
<tr>
<td>Barre d&#39;adresse du navigateur</td>
<td>« Non sécurisé »</td>
<td>Normale, parfois avec un cadenas</td>
</tr>
</tbody></table>
</div>
<p>Vous entendrez encore parler de « SSL ». SSL était l&#39;ancien protocole, que TLS a remplacé en 1999. Toutes les versions de SSL sont aujourd&#39;hui cassées et désactivées, mais le nom est resté : on dit « certificat SSL » pour parler d&#39;un certificat TLS. Aujourd&#39;hui, la plupart des connexions utilisent TLS 1.3 (de 2018) ou TLS 1.2 (de 2008).</p>
<h2 id="ce-que-tls-vous-apporte">Ce que TLS vous apporte</h2>
<p>TLS fait trois promesses :</p>
<ol>
<li><strong>Le chiffrement.</strong> Seuls votre navigateur et le serveur peuvent lire les données. Quelqu&#39;un qui enregistre le trafic ne voit que des octets qui semblent aléatoires.</li>
<li><strong>L&#39;intégrité.</strong> Chaque morceau de données porte une valeur de contrôle. Si quelqu&#39;un change un seul octet en route, l&#39;autre côté s&#39;en aperçoit et coupe la connexion.</li>
<li><strong>L&#39;authentification.</strong> Le serveur prouve qu&#39;il est bien <code>example.com</code>, avec un certificat. Sans cela, vous pourriez avoir une connexion parfaitement chiffrée avec un attaquant.</li>
</ol>
<p>Notez ce que TLS <em>ne cache pas</em> : l&#39;adresse IP à laquelle vous vous connectez et, dans la plupart des connexions actuelles, le nom du site, envoyé en clair pour que le serveur sache quel certificat présenter. Le chemin, les en-têtes et la page elle-même sont chiffrés.</p>
<h2 id="le-handshake-tls-1-3-etape-par-etape">Le handshake TLS 1.3, étape par étape</h2>
<p>Avant que le navigateur n&#39;envoie <code>GET /</code>, le serveur et lui se mettent d&#39;accord sur des clés. C&#39;est le <strong>handshake</strong> (la « poignée de main »). Voici ce qui se passe avec TLS 1.3 quand vous ouvrez <code>https://example.com</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Navigateur                                   Serveur</span></span>
<span class="line"><span>   |  Connexion TCP au port 443                |</span></span>
<span class="line"><span>   |------------------------------------------>|</span></span>
<span class="line"><span>   |  ClientHello : versions, algorithmes,     |</span></span>
<span class="line"><span>   |  key share                                |</span></span>
<span class="line"><span>   |------------------------------------------>|</span></span>
<span class="line"><span>   |  ServerHello : algorithme choisi,         |</span></span>
<span class="line"><span>   |  key share                                |</span></span>
<span class="line"><span>   |&#x3C;------------------------------------------|</span></span>
<span class="line"><span>   |  (chiffré à partir d'ici)                 |</span></span>
<span class="line"><span>   |  Certificate, CertificateVerify, Finished |</span></span>
<span class="line"><span>   |&#x3C;------------------------------------------|</span></span>
<span class="line"><span>   |  Finished + GET /                         |</span></span>
<span class="line"><span>   |------------------------------------------>|</span></span>
<span class="line"><span>   |  200 OK + la page                         |</span></span>
<span class="line"><span>   |&#x3C;------------------------------------------|</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ol>
<li><strong>La connexion TCP.</strong> Tout commence par une connexion TCP ordinaire au port 443 (voir le <a href="/fr/visualizers/tcp-handshake/">visualiseur du handshake TCP</a>). Les connexions HTTP/3, plus récentes, passent par QUIC, qui intègre TLS 1.3, mais l&#39;idée des étapes ci-dessous reste la même.</li>
<li><strong>ClientHello.</strong> Le navigateur annonce les versions de TLS et les algorithmes de chiffrement qu&#39;il accepte, et envoie une valeur aléatoire, le nom du site (car un serveur peut héberger beaucoup de sites) et une <strong>key share</strong> : sa moitié d&#39;un échange de clés.</li>
<li><strong>ServerHello.</strong> Le serveur choisit une version et un algorithme, et envoie sa propre key share.</li>
<li><strong>Le secret partagé.</strong> À partir des deux key shares, chaque côté calcule le même secret. Le secret lui-même ne traverse jamais le réseau : quelqu&#39;un qui enregistre les deux key shares ne peut toujours pas le retrouver. C&#39;est l&#39;échange de clés <strong>Diffie-Hellman</strong> (en pratique, sa version à courbes elliptiques, ECDHE). À partir de là, tout est chiffré.</li>
<li><strong>Le certificat et la preuve.</strong> Le serveur envoie son certificat, puis un message <strong>CertificateVerify</strong> : une signature de tout le handshake, faite avec la clé privée qui correspond au certificat. N&#39;importe qui peut copier un certificat, puisqu&#39;il est public, mais seul son vrai propriétaire a la clé privée, donc lui seul peut produire cette signature.</li>
<li><strong>Finished.</strong> Les deux côtés envoient un message <code>Finished</code>, une valeur de contrôle calculée sur tout ce qui a été échangé jusque-là. Si un attaquant a modifié un message du handshake, par exemple pour imposer un algorithme plus faible, les valeurs ne correspondent pas et la connexion s&#39;arrête.</li>
<li><strong>La requête.</strong> Le navigateur envoie son <code>Finished</code> et sa première requête ensemble. La page revient chiffrée.</li>
</ol>
<p>Cela fait <strong>un seul aller-retour</strong> avant l&#39;envoi de la requête. TLS 1.2 en demandait deux. Et quand vous revenez sur un site visité récemment, TLS 1.3 peut reprendre l&#39;ancienne session, et même envoyer la première requête dans le tout premier message (« 0-RTT »), avec quelques limites, car ces données envoyées en avance peuvent être rejouées.</p>
<h2 id="les-certificats-et-la-confiance">Les certificats et la confiance</h2>
<p>Un certificat est un petit document signé qui dit, en gros : « la clé publique que voici appartient à <code>example.com</code>, jusqu&#39;en mars 2027, signé : une autorité de certification ». Vous pouvez le voir avec <code>curl -v</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -v</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://example.com</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -o</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /dev/null</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>* Connected to example.com (203.0.113.10) port 443</span></span>
<span class="line"><span>* SSL connection using TLSv1.3 / TLS_AES_256_GCM_SHA384</span></span>
<span class="line"><span>* Server certificate:</span></span>
<span class="line"><span>*  subject: CN=example.com</span></span>
<span class="line"><span>*  start date: Dec  4 00:00:00 2026 GMT</span></span>
<span class="line"><span>*  expire date: Mar  4 23:59:59 2027 GMT</span></span>
<span class="line"><span>*  subjectAltName: host "example.com" matched cert's "example.com"</span></span>
<span class="line"><span>*  issuer: C=US; O=Example CA; CN=Example Issuing CA</span></span>
<span class="line"><span>*  SSL certificate verify ok.</span></span>
<span class="line"><span>> GET / HTTP/2</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les lignes exactes dépendent de votre version de curl et de la librairie TLS qu&#39;il utilise. Pour regarder de plus près, <code>openssl s_client</code> affiche toute la chaîne :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> s_client</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -connect</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com:443</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -servername</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> &#x3C;</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/dev/null</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h3 id="comment-votre-navigateur-decide-de-faire-confiance">Comment votre navigateur décide de faire confiance</h3>
<p>Une <strong>autorité de certification</strong> (CA, pour certificate authority) est une organisation qui vérifie que vous contrôlez un domaine, en général en vous demandant de placer un jeton sur le site ou dans un enregistrement DNS, puis signe votre certificat. Votre navigateur et votre système d&#39;exploitation sont livrés avec une liste de quelques dizaines à quelques centaines de <strong>CA racines</strong> de confiance.</p>
<p>Les CA racines signent rarement les certificats des sites directement. Il y a plutôt une <strong>chaîne</strong> :</p>
<ol>
<li>Le certificat du site est signé par une <strong>CA intermédiaire</strong>.</li>
<li>Le certificat de l&#39;intermédiaire est signé par une <strong>CA racine</strong>.</li>
<li>La racine est dans le magasin de confiance de votre appareil, donc la chaîne s&#39;arrête là.</li>
</ol>
<p>Le serveur envoie son certificat et les intermédiaires ; le navigateur vérifie chaque signature jusqu&#39;à une racine à laquelle il fait confiance. Il vérifie aussi que :</p>
<ul>
<li>le nom que vous avez tapé figure dans le certificat (dans la liste <em>Subject Alternative Name</em>) ;</li>
<li>le certificat n&#39;a pas expiré et n&#39;est pas utilisé avant sa date de début ;</li>
<li>le certificat n&#39;a pas été révoqué, quand le navigateur peut le savoir.</li>
</ul>
<p>Si une vérification échoue, vous voyez l&#39;avertissement en pleine page, du genre « Votre connexion n&#39;est pas privée ». La plupart du temps, la cause est banale : un certificat expiré, un intermédiaire manquant sur le serveur, ou un certificat pour <code>www.example.com</code> utilisé sur <code>example.com</code>.</p>
<h3 id="obtenir-un-certificat">Obtenir un certificat</h3>
<p>Des services comme Let&#39;s Encrypt délivrent des certificats gratuitement, par le protocole ACME, et des outils comme Certbot, ou votre serveur web, les renouvellent automatiquement. La durée de vie des certificats ne cesse de raccourcir : le renouvellement automatique est la bonne solution. La plupart des hébergeurs et des CDN s&#39;occupent de tout cela pour vous.</p>
<h2 id="deux-sortes-de-cles">Deux sortes de clés</h2>
<p>TLS utilise deux sortes de cryptographie, chacune là où elle est la meilleure.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>À clé publique (asymétrique)</th>
<th>Symétrique</th>
</tr>
</thead>
<tbody><tr>
<td>Clés</td>
<td>Une paire : une clé publique et une clé privée</td>
<td>Une seule clé secrète partagée</td>
</tr>
<tr>
<td>Sert à</td>
<td>Prouver qui vous êtes, se mettre d&#39;accord sur un secret</td>
<td>Chiffrer toutes les données</td>
</tr>
<tr>
<td>Vitesse</td>
<td>Lente</td>
<td>Très rapide, souvent assurée par le matériel</td>
</tr>
<tr>
<td>Exemples</td>
<td>ECDHE (échange de clés), RSA ou ECDSA (signatures)</td>
<td>AES-GCM, ChaCha20-Poly1305</td>
</tr>
</tbody></table>
</div>
<p>Le handshake utilise donc la cryptographie à clé publique une seule fois, pour prouver l&#39;identité du serveur et se mettre d&#39;accord sur un secret. Les deux côtés tirent ensuite des <strong>clés de session</strong> de ce secret, et le reste de la connexion utilise un chiffrement symétrique rapide. Voilà pourquoi HTTPS ralentit à peine les appels vidéo et les gros téléchargements.</p>
<h3 id="la-confidentialite-persistante">La confidentialité persistante</h3>
<p>Dans TLS 1.3, les key shares sont neuves à chaque connexion, puis jetées. Si quelqu&#39;un enregistre votre trafic aujourd&#39;hui et vole la clé privée du serveur l&#39;année prochaine, il ne peut toujours pas déchiffrer les anciens enregistrements : la clé privée n&#39;a servi qu&#39;à signer, jamais à protéger les clés de session. C&#39;est la <strong>confidentialité persistante</strong> (forward secrecy). Les anciennes configurations TLS qui utilisaient l&#39;échange de clés RSA ne l&#39;avaient pas, et c&#39;est une des raisons pour lesquelles TLS 1.3 a supprimé cette option.</p>
<h2 id="les-erreurs-courantes">Les erreurs courantes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Erreur</th>
<th>Ce qui se passe</th>
<th>Solution</th>
</tr>
</thead>
<tbody><tr>
<td>Le certificat expire</td>
<td>Chaque visiteur voit un avertissement</td>
<td>Automatiser le renouvellement, et surveiller la date d&#39;expiration</td>
</tr>
<tr>
<td>Le serveur n&#39;envoie pas l&#39;intermédiaire</td>
<td>Marche dans certains navigateurs, échoue dans curl ou sur téléphone</td>
<td>Servir la chaîne complète (<code>fullchain.pem</code> avec Let&#39;s Encrypt)</td>
</tr>
<tr>
<td>Contenu mixte</td>
<td>Une page HTTPS charge un script en HTTP ; le navigateur le bloque</td>
<td>Charger chaque ressource en <code>https://</code></td>
</tr>
<tr>
<td>Désactiver les vérifications « pour que ça marche »</td>
<td><code>curl -k</code> ou <code>verify=False</code> dans le code accepte n&#39;importe quel certificat</td>
<td>Corriger le certificat ou ajouter la bonne CA, ne jamais sauter la vérification</td>
</tr>
<tr>
<td>HTTP toujours accessible</td>
<td>La première visite peut être interceptée avant la redirection</td>
<td>Rediriger vers HTTPS et envoyer <code>Strict-Transport-Security</code></td>
</tr>
</tbody></table>
</div>
<p>Un bon en-tête <code>Strict-Transport-Security</code> dit au navigateur d&#39;utiliser désormais HTTPS pour votre site, même si quelqu&#39;un tape <code>http://</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Strict-Transport-Security: max-age=31536000; includeSubDomains</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>HTTPS, c&#39;est HTTP envoyé dans une connexion TLS, sur le port 443 par défaut.</li>
<li>TLS apporte le chiffrement, l&#39;intégrité et l&#39;authentification.</li>
<li>Dans le handshake TLS 1.3, les deux côtés échangent des key shares et calculent le même secret sans jamais l&#39;envoyer, en un seul aller-retour.</li>
<li>Le serveur prouve son identité avec un certificat, et une signature faite avec la clé privée correspondante.</li>
<li>Votre navigateur fait confiance au certificat si une chaîne de signatures mène à une CA racine qu&#39;il connaît déjà, si le nom correspond et si les dates sont valides.</li>
<li>Après le handshake, un chiffrement symétrique rapide avec des clés de session neuves protège toutes les données, ce qui apporte aussi la confidentialité persistante.</li>
</ol>
`,headings:[{id:`http-et-https`,text:`HTTP et HTTPS`},{id:`ce-que-tls-vous-apporte`,text:`Ce que TLS vous apporte`},{id:`le-handshake-tls-1-3-etape-par-etape`,text:`Le handshake TLS 1.3, étape par étape`},{id:`les-certificats-et-la-confiance`,text:`Les certificats et la confiance`},{id:`deux-sortes-de-cles`,text:`Deux sortes de clés`},{id:`les-erreurs-courantes`,text:`Les erreurs courantes`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Comment fonctionne le DNS, expliqué étape par étape`,description:`Comment un nom comme example.com devient une adresse IP. Les résolveurs, les serveurs racine, les TLD, les serveurs faisant autorité, le cache et le TTL, les types d'enregistrements à connaître, et des commandes dig à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/how-dns-works/`},{title:`Hachage, chiffrement et encodage expliqués simplement`,description:`Ce que font l'encodage, le chiffrement et le hachage, avec des commandes à essayer (base64, openssl, sha256sum), pourquoi Base64 n'est pas une protection, comment stocker les mots de passe avec un hash lent et salé, et comment choisir.`,date:`2026-12-22`,urlPath:`/fr/blog/web/hashing-vs-encryption-vs-encoding/`},{title:`JWT expliqué, son fonctionnement et quand s'en passer`,description:`De quoi est fait un JWT, comment sa signature est vérifiée, quels claims valider, où stocker les jetons dans un navigateur, jetons d'accès et refresh tokens, JWT ou cookies de session, et les erreurs qui transforment les jetons en failles de sécurité.`,date:`2026-12-22`,urlPath:`/fr/blog/web/jwt-explained/`},{title:`Le cache HTTP expliqué avec Cache-Control et ETag`,description:`Comment les navigateurs et les CDN décident de réutiliser une réponse, avec Cache-Control, ETag, Last-Modified et 304 Not Modified. Et les réglages qui marchent pour le HTML, les assets versionnés, les API et les données privées.`,date:`2026-12-22`,urlPath:`/fr/blog/web/http-caching-explained/`}],relatedPages:[]},learningPaths:[{slug:`devops`,name:`le DevOps`,href:`/blog/web/how-https-works/`,stepNumber:14,stepCount:44,stageNumber:3,stageTitle:`Les bases du réseau`,previous:{href:`/fr/learning-paths/devops/how-dns-works/`,title:`Comment fonctionne le DNS, expliqué étape par étape`},next:{href:`/fr/learning-paths/devops/how-ssh-works/`,title:`Comment fonctionne SSH, expliqué étape par étape`}},{slug:`cyber-security`,name:`la cybersécurité`,href:`/blog/web/how-https-works/`,stepNumber:12,stepCount:32,stageNumber:3,stageTitle:`Garder les données secrètes`,previous:{href:`/fr/learning-paths/cyber-security/hashing-vs-encryption-vs-encoding/`,title:`Hachage, chiffrement et encodage expliqués simplement`},next:{href:`/fr/learning-paths/cyber-security/aws-encryption-and-secrets/`,title:`Chiffrement et secrets sur AWS\xA0: KMS, chiffrement d'enveloppe et Secrets Manager`}}]})})}));