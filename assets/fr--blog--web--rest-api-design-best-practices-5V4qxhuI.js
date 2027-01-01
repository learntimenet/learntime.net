import{j as e,t}from"./LoaderHider-BvKMzJAP.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C9r6rQ2R.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`10 règles pour concevoir une API REST qui vieillit bien`,description:`Noms de ressources, méthodes HTTP, codes de statut, erreurs, pagination, filtres, versions et idempotence. Dix règles pratiques pour des API que les clients utilisent facilement et que vous faites évoluer facilement.`,date:`2026-12-22`,urlPath:`/fr/blog/web/rest-api-design-best-practices/`,html:`<p>Une API est une promesse : une fois que des clients en dépendent, chaque changement peut casser quelque chose chez l&#39;un d&#39;eux. Ces dix règles gardent une API prévisible pour ceux qui l&#39;appellent, et vous laissent de la marge pour la faire évoluer.</p>
<h2 id="1-nommez-les-ressources-avec-des-noms-au-pluriel">1. Nommez les ressources avec des noms au pluriel</h2>
<p>Les URL nomment des choses ; les méthodes HTTP disent quoi en faire.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>GET    /orders          lister les commandes</span></span>
<span class="line"><span>POST   /orders          créer une commande</span></span>
<span class="line"><span>GET    /orders/42       lire la commande 42</span></span>
<span class="line"><span>PATCH  /orders/42       modifier une partie de la commande 42</span></span>
<span class="line"><span>DELETE /orders/42       supprimer la commande 42</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Évitez les verbes dans les chemins, comme <code>/getOrders</code> ou <code>/createOrder</code>. N&#39;imbriquez que pour montrer une appartenance, et sur un seul niveau : <code>/customers/7/orders</code> est clair, <code>/customers/7/orders/42/items/3/notes</code> ne l&#39;est pas.</p>
<h2 id="2-utilisez-les-methodes-pour-ce-qu-elles-veulent-dire">2. Utilisez les méthodes pour ce qu&#39;elles veulent dire</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Méthode</th>
<th>Usage</th>
<th>Sûre</th>
<th>Idempotente</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET</code></td>
<td>Lire</td>
<td>Oui</td>
<td>Oui</td>
</tr>
<tr>
<td><code>POST</code></td>
<td>Créer, ou lancer une action</td>
<td>Non</td>
<td>Non</td>
</tr>
<tr>
<td><code>PUT</code></td>
<td>Remplacer une ressource entière</td>
<td>Non</td>
<td>Oui</td>
</tr>
<tr>
<td><code>PATCH</code></td>
<td>Modifier quelques champs</td>
<td>Non</td>
<td>Pas forcément</td>
</tr>
<tr>
<td><code>DELETE</code></td>
<td>Supprimer</td>
<td>Non</td>
<td>Oui</td>
</tr>
</tbody></table>
</div>
<p><em>Sûre</em> veut dire que la méthode ne modifie rien ; <em>idempotente</em>, que l&#39;appeler deux fois a le même effet que l&#39;appeler une fois. Un <code>GET</code> ne doit jamais modifier de données : les robots d&#39;indexation, le préchargement et les caches l&#39;appellent librement.</p>
<p>Pour les actions qui n&#39;entrent pas dans ce cadre, comme annuler une commande, une sous-ressource se lit bien : <code>POST /orders/42/cancellation</code>.</p>
<h2 id="3-renvoyez-des-codes-de-statut-honnetes">3. Renvoyez des codes de statut honnêtes</h2>
<p>Les clients et les outils de supervision s&#39;y fient. Ceux dont vous aurez le plus besoin :</p>
<ul>
<li><code>200 OK</code>, <code>201 Created</code> (avec un en-tête <code>Location</code>), <code>204 No Content</code>.</li>
<li><code>400 Bad Request</code> pour une entrée mal formée, <code>422 Unprocessable Content</code> pour du JSON valide qui enfreint une règle.</li>
<li><code>401 Unauthorized</code> quand l&#39;appelant n&#39;est pas connecté, <code>403 Forbidden</code> quand il est connecté mais n&#39;a pas le droit.</li>
<li><code>404 Not Found</code>, <code>409 Conflict</code> pour un conflit d&#39;état, comme une adresse e-mail déjà utilisée.</li>
<li><code>429 Too Many Requests</code>, avec <code>Retry-After</code>.</li>
<li><code>500</code> pour vos bugs, <code>503</code> pour une indisponibilité temporaire.</li>
</ul>
<p>Ne répondez jamais <code>200</code> avec <code>{&quot;error&quot;: &quot;...&quot;}</code> dans le corps : chaque client devrait alors lire le corps pour savoir si l&#39;appel a réussi. La <a href="/fr/tools/http-status-codes/">référence des codes de statut HTTP</a> explique chacun d&#39;eux.</p>
<h2 id="4-utilisez-un-seul-format-d-erreur-partout">4. Utilisez un seul format d&#39;erreur partout</h2>
<p>Choisissez une forme et gardez-la pour toutes les erreurs : les clients n&#39;écrivent ainsi leur gestion d&#39;erreurs qu&#39;une fois.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "type"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"validation_error"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "message"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Certains champs sont invalides."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "errors"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    { </span><span style="color:#116329;--shiki-dark:#7EE787">"field"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"email"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"message"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Doit être une adresse e-mail valide."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    { </span><span style="color:#116329;--shiki-dark:#7EE787">"field"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"quantity"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"message"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Doit être au moins égal à 1."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  ],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "requestId"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"req_8f2a"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Un <code>type</code> stable permet au code de réagir ; <code>message</code> s&#39;adresse aux personnes ; un <code>requestId</code> permet au support de retrouver les logs. Le format standard « problem details » de la RFC 9457 est un bon point de départ.</p>
<h2 id="5-paginez-toutes-les-listes">5. Paginez toutes les listes</h2>
<p>Une liste courte aujourd&#39;hui finira par grandir. Renvoyez des pages dès le premier jour :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>GET /orders?limit=50&#x26;cursor=eyJpZCI6MTA0fQ</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "data"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [ </span><span style="color:#82071E;--shiki-light-font-style:italic;--shiki-dark:#FFA198;--shiki-dark-font-style:italic">...</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "nextCursor"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"eyJpZCI6MTU0fQ"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La <strong>pagination par curseur</strong> (repartir après le dernier élément vu) reste rapide sur d&#39;énormes tables, et ne saute ni ne répète d&#39;éléments quand de nouvelles lignes arrivent. La <strong>pagination par offset</strong> (<code>?page=3</code>) est plus simple et permet d&#39;aller directement à une page, mais elle ralentit quand on avance loin dans une grande table. Plafonnez <code>limit</code>, pour que personne ne demande un million de lignes.</p>
<h2 id="6-filtrez-triez-et-selectionnez-avec-des-parametres-de-requete">6. Filtrez, triez et sélectionnez avec des paramètres de requête</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>GET /orders?status=paid&#x26;created_after=2026-01-01&#x26;sort=-created_at&#x26;fields=id,total</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Utilisez les mêmes noms dans toute l&#39;API. Un signe moins pour l&#39;ordre décroissant et un paramètre <code>fields</code> pour des réponses plus légères sont des conventions courantes.</p>
<h2 id="7-securisez-les-nouvelles-tentatives-avec-des-cles-d-idempotence">7. Sécurisez les nouvelles tentatives avec des clés d&#39;idempotence</h2>
<p>Les réseaux tombent en panne, et les clients réessaient. Relancer un <code>POST /payments</code> après un timeout ne doit pas débiter deux fois. Laissez les clients envoyer une clé :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /payments</span></span>
<span class="line"><span>Idempotency-Key: 6c1a2e9b-3f4d-4a7e-9a51-0e2c8b7d4f10</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le serveur enregistre le résultat sous cette clé et renvoie la même réponse en cas de répétition, sans refaire le travail. C&#39;est important pour tout ce qui crée ou déplace quelque chose de valeur.</p>
<h2 id="8-prevoyez-des-versions-des-le-depart">8. Prévoyez des versions dès le départ</h2>
<p>Des changements incompatibles arriveront. Mettez une version dans le chemin, <code>/v1/orders</code>, ou dans un en-tête. Ensuite :</p>
<ul>
<li>Les <strong>ajouts</strong>, comme un nouveau champ facultatif ou un nouvel endpoint, ne demandent pas de nouvelle version.</li>
<li>Les <strong>changements incompatibles</strong>, comme supprimer ou renommer un champ, ou changer son type, en demandent une.</li>
<li>Annoncez tôt ce qui va disparaître, et laissez des mois aux clients pour migrer.</li>
</ul>
<p>Les clients devraient ignorer les champs qu&#39;ils ne connaissent pas, pour que vous puissiez en ajouter librement.</p>
<h2 id="9-soyez-coherent-dans-les-petites-choses">9. Soyez cohérent dans les petites choses</h2>
<p>L&#39;incohérence coûte plus cher aux clients que n&#39;importe quel choix isolé :</p>
<ul>
<li>Un seul style de nommage pour les champs JSON : <code>camelCase</code> ou <code>snake_case</code>, pas les deux.</li>
<li>Les dates au format ISO 8601 avec un fuseau horaire : <code>2026-11-21T09:30:00Z</code>.</li>
<li>Les montants en nombre entier dans la plus petite unité, avec une devise : <code>{&quot;amount&quot;: 1999, &quot;currency&quot;: &quot;EUR&quot;}</code>. Les nombres à virgule flottante s&#39;arrondissent mal.</li>
<li>Les ID sous forme de chaînes, pour pouvoir changer leur format plus tard.</li>
</ul>
<h2 id="10-securisez-et-documentez-votre-api">10. Sécurisez et documentez votre API</h2>
<ul>
<li>HTTPS uniquement, avec une authentification sur chaque endpoint, sauf ceux qui sont publics volontairement.</li>
<li>Vérifiez les autorisations pour chaque ressource : être connecté ne donne pas le droit de lire la commande 42.</li>
<li>Limitez le débit, et validez toutes les entrées.</li>
<li>Publiez une description OpenAPI, avec des exemples de vraies requêtes et de vraies réponses. Si un exemple est difficile à écrire, l&#39;endpoint est sans doute difficile à utiliser.</li>
</ul>
<h2 id="les-regles-en-bref">Les règles en bref</h2>
<ol>
<li>Des noms au pluriel pour les ressources, des méthodes pour les actions.</li>
<li>Des méthodes utilisées dans leur vrai sens ; <code>GET</code> ne modifie jamais de données.</li>
<li>Des codes de statut honnêtes, jamais <code>200</code> avec une erreur.</li>
<li>Un seul format d&#39;erreur, avec un type, un message et un ID de requête.</li>
<li>Toutes les listes paginées, de préférence avec des curseurs.</li>
<li>Les filtres, le tri et les champs dans les paramètres de requête.</li>
<li>Des clés d&#39;idempotence pour tout ce qui ne doit pas se produire deux fois.</li>
<li>Une version dès le premier jour ; les ajouts n&#39;en demandent pas de nouvelle.</li>
<li>Des noms, des dates, des montants et des ID cohérents.</li>
<li>HTTPS, des autorisations par ressource, des limites de débit et une vraie documentation.</li>
</ol>
`,headings:[{id:`1-nommez-les-ressources-avec-des-noms-au-pluriel`,text:`1. Nommez les ressources avec des noms au pluriel`},{id:`2-utilisez-les-methodes-pour-ce-qu-elles-veulent-dire`,text:`2. Utilisez les méthodes pour ce qu'elles veulent dire`},{id:`3-renvoyez-des-codes-de-statut-honnetes`,text:`3. Renvoyez des codes de statut honnêtes`},{id:`4-utilisez-un-seul-format-d-erreur-partout`,text:`4. Utilisez un seul format d'erreur partout`},{id:`5-paginez-toutes-les-listes`,text:`5. Paginez toutes les listes`},{id:`6-filtrez-triez-et-selectionnez-avec-des-parametres-de-requete`,text:`6. Filtrez, triez et sélectionnez avec des paramètres de requête`},{id:`7-securisez-les-nouvelles-tentatives-avec-des-cles-d-idempotence`,text:`7. Sécurisez les nouvelles tentatives avec des clés d'idempotence`},{id:`8-prevoyez-des-versions-des-le-depart`,text:`8. Prévoyez des versions dès le départ`},{id:`9-soyez-coherent-dans-les-petites-choses`,text:`9. Soyez cohérent dans les petites choses`},{id:`10-securisez-et-documentez-votre-api`,text:`10. Sécurisez et documentez votre API`},{id:`les-regles-en-bref`,text:`Les règles en bref`}],parents:[],related:[{title:`7 méthodes d'authentification que tout développeur devrait connaître`,description:`Cookies de session, jetons JWT, clés d'API, OAuth et OpenID Connect, liens magiques, authentification multifacteur et passkeys. Comment chaque méthode fonctionne, où elle convient, les erreurs à éviter et comment choisir la bonne pour votre application.`,date:`2026-12-22`,urlPath:`/fr/blog/web/authentication-patterns/`},{title:`Comment fonctionne HTTPS et son handshake TLS`,description:`Ce que fait vraiment le S de HTTPS. Le chiffrement, l'intégrité et les certificats, le handshake TLS 1.3 étape par étape, comment votre navigateur décide de faire confiance à un site, et les clés de session, avec des commandes à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/how-https-works/`},{title:`Comment fonctionne le DNS, expliqué étape par étape`,description:`Comment un nom comme example.com devient une adresse IP. Les résolveurs, les serveurs racine, les TLD, les serveurs faisant autorité, le cache et le TTL, les types d'enregistrements à connaître, et des commandes dig à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/how-dns-works/`},{title:`Hachage, chiffrement et encodage expliqués simplement`,description:`Ce que font l'encodage, le chiffrement et le hachage, avec des commandes à essayer (base64, openssl, sha256sum), pourquoi Base64 n'est pas une protection, comment stocker les mots de passe avec un hash lent et salé, et comment choisir.`,date:`2026-12-22`,urlPath:`/fr/blog/web/hashing-vs-encryption-vs-encoding/`}],relatedPages:[]},learningPaths:[{slug:`java`,name:`Java`,href:`/blog/web/rest-api-design-best-practices/`,stepNumber:22,stepCount:29,stageNumber:7,stageTitle:`Spring Boot`,previous:{href:`/fr/learning-paths/java/spring-dependency-injection-explained/`,title:`L'injection de dépendances dans Spring, expliquée`},next:{href:`/fr/learning-paths/java/build-a-rest-api-with-spring-boot/`,title:`Créer une API REST avec Spring Boot, étape par étape`}},{slug:`python`,name:`Python`,href:`/blog/web/rest-api-design-best-practices/`,stepNumber:18,stepCount:29,stageNumber:5,stageTitle:`Des projets concrets`,previous:{href:`/fr/learning-paths/python/calling-web-apis-from-python-with-requests/`,title:`Appeler des API web en Python avec requests`},next:{href:`/fr/learning-paths/python/sql-playground/`,title:`Bac à sable SQL`}},{slug:`ai-engineering`,name:`l'ingénierie IA`,href:`/blog/web/rest-api-design-best-practices/`,stepNumber:5,stepCount:32,stageNumber:1,stageTitle:`Python et les API`,previous:{href:`/fr/learning-paths/ai-engineering/git-playground/`,title:`Bac à sable Git`},next:{href:`/fr/learning-paths/ai-engineering/calling-web-apis-from-python-with-requests/`,title:`Appeler des API web en Python avec requests`}},{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/web/rest-api-design-best-practices/`,stepNumber:4,stepCount:22,stageNumber:1,stageTitle:`Les fondations`,previous:{href:`/fr/learning-paths/system-design/vertical-vs-horizontal-scaling/`,title:`La montée en charge expliquée\xA0: verticale ou horizontale, et serveurs sans état`},next:{href:`/fr/learning-paths/system-design/sql-vs-nosql/`,title:`SQL ou NoSQL\xA0: comment choisir sa base de données`}},{slug:`backend`,name:`le développement backend`,href:`/blog/web/rest-api-design-best-practices/`,stepNumber:22,stepCount:42,stageNumber:5,stageTitle:`Une API REST avec Spring Boot`,previous:{href:`/fr/learning-paths/backend/sql-quiz/`,title:`Quiz SQL`},next:{href:`/fr/learning-paths/backend/spring-dependency-injection-explained/`,title:`L'injection de dépendances dans Spring, expliquée`}},{slug:`full-stack`,name:`le développement full stack`,href:`/blog/web/rest-api-design-best-practices/`,stepNumber:20,stepCount:45,stageNumber:4,stageTitle:`Le backend avec Node.js`,previous:{href:`/fr/learning-paths/full-stack/build-a-rest-api-with-node-js-and-express/`,title:`Créer une API REST avec Node.js et Express`},next:{href:`/fr/learning-paths/full-stack/http-status-codes-explained/`,title:`Les codes de statut HTTP expliqués, de 200 à 504`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/web/rest-api-design-best-practices/`,stepNumber:8,stepCount:68,stageNumber:2,stageTitle:`Des API serverless avec Lambda`,previous:{href:`/fr/learning-paths/aws-developer-associate/lambda-invocations-explained/`,title:`Invocations Lambda\xA0: synchrones, asynchrones et event source mappings`},next:{href:`/fr/learning-paths/aws-developer-associate/amazon-api-gateway-explained/`,title:`Amazon API Gateway expliqué\xA0: API REST, HTTP et WebSocket`}}]})})}));