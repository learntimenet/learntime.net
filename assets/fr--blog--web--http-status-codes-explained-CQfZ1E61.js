import{j as e,t}from"./LoaderHider-V1FelGKi.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DEn3X9F9.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Les codes de statut HTTP expliqués, de 200 à 504`,description:`Ce que signifient les codes de statut HTTP et quand utiliser chacun. Les cinq classes de 1xx à 5xx, les codes que vous croiserez tous les jours (200, 201, 204, 301, 302, 304, 400, 401, 403, 404, 429, 500, 502, 503, 504), comment les voir avec curl, et des conseils pour votre propre API.`,date:`2026-12-22`,urlPath:`/fr/blog/web/http-status-codes-explained/`,html:`<p>Chaque fois que votre navigateur, votre application ou un script demande quelque chose à un serveur, celui-ci répond par un nombre à trois chiffres avant tout le reste : <code>200</code>, <code>404</code>, <code>500</code>. Ce nombre est le <strong>code de statut HTTP</strong>. Il dit au client, d&#39;un coup d&#39;œil, si la requête a réussi, si la ressource est ailleurs ou si quelque chose a échoué, et à qui la faute. Choisissez le bon dans votre propre API, et les clients, les caches, les navigateurs et les outils de surveillance réagiront correctement sans lire un mot du corps de la réponse.</p>
<h2 id="ou-se-trouve-le-code">Où se trouve le code</h2>
<p>Un échange HTTP se compose d&#39;une requête et d&#39;une réponse. La requête a une <strong>méthode</strong> (<code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>DELETE</code>…) et un <strong>chemin</strong>. La réponse commence par une <strong>ligne de statut</strong> : la version du protocole, le code de statut et, en HTTP/1.1, une courte phrase d&#39;explication.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>GET /users/octocat HTTP/1.1</span></span>
<span class="line"><span>Host: api.github.com</span></span>
<span class="line"><span></span></span>
<span class="line"><span>HTTP/1.1 200 OK</span></span>
<span class="line"><span>Content-Type: application/json; charset=utf-8</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La phrase (<code>OK</code>, <code>Not Found</code>) ne sert qu&#39;aux humains : les clients se fient au nombre. HTTP/2 et HTTP/3 suppriment complètement la phrase et n&#39;envoient que le nombre.</p>
<p>Vous pouvez voir le code avec <code>curl</code>. L&#39;option <code>-I</code> envoie une requête <code>HEAD</code>, qui ne demande que les en-têtes :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -I</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://api.github.com/users/octocat</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>HTTP/2 200</span></span>
<span class="line"><span>content-type: application/json; charset=utf-8</span></span>
<span class="line"><span>...</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Demandez un chemin qui n&#39;existe pas, et la première ligne change :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -I</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://api.github.com/nope</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>HTTP/2 404</span></span>
<span class="line"><span>...</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Pour n&#39;afficher que le nombre, ce qui est pratique dans les scripts et les health checks :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -s</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -o</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /dev/null</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -w</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "%{http_code}\\n"</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://api.github.com/nope</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Dans le navigateur, ouvrez les outils de développement (F12), allez dans l&#39;onglet <strong>Réseau</strong> et rechargez la page : la colonne <strong>État</strong> (ou <strong>Statut</strong>) montre le code de chaque requête de la page.</p>
<h2 id="les-cinq-classes">Les cinq classes</h2>
<p>Le premier chiffre range chaque code dans une des cinq classes. Si vous ne devez retenir qu&#39;une chose, retenez ce tableau.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Classe</th>
<th>Signification</th>
<th>En clair</th>
</tr>
</thead>
<tbody><tr>
<td><code>1xx</code></td>
<td>Information</td>
<td>Patientez, la suite arrive</td>
</tr>
<tr>
<td><code>2xx</code></td>
<td>Succès</td>
<td>Ça a marché</td>
</tr>
<tr>
<td><code>3xx</code></td>
<td>Redirection</td>
<td>Ce que vous voulez est ailleurs</td>
</tr>
<tr>
<td><code>4xx</code></td>
<td>Erreur du client</td>
<td>La requête est mauvaise : corrigez-la avant de réessayer</td>
</tr>
<tr>
<td><code>5xx</code></td>
<td>Erreur du serveur</td>
<td>La requête est peut-être bonne, c&#39;est le serveur qui a échoué</td>
</tr>
</tbody></table>
</div>
<p>Un moyen simple de retenir les deux dernières : <strong>4xx, c&#39;est la faute de l&#39;appelant ; 5xx, c&#39;est la faute du serveur</strong>. Cette différence compte. Renvoyer la même requête après un <code>4xx</code> donne la même erreur, alors qu&#39;un <code>5xx</code> peut disparaître au deuxième essai.</p>
<p>Un client qui rencontre un code inconnu le traite comme le code <code>x00</code> de sa classe. Un <code>499</code> inconnu est géré comme un <code>400</code>, un <code>599</code> inconnu comme un <code>500</code>. Si vous envoyez un jour un code rare, son premier chiffre au moins doit donc être juste.</p>
<h2 id="2xx-succes">2xx : succès</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Code</th>
<th>Quand</th>
</tr>
</thead>
<tbody><tr>
<td><code>200 OK</code></td>
<td>La requête a réussi ; le corps contient ce que vous avez demandé</td>
</tr>
<tr>
<td><code>201 Created</code></td>
<td>Une nouvelle ressource a été créée, en général après un <code>POST</code></td>
</tr>
<tr>
<td><code>202 Accepted</code></td>
<td>Le travail est en file d&#39;attente et sera fait plus tard</td>
</tr>
<tr>
<td><code>204 No Content</code></td>
<td>Ça a marché et il n&#39;y a rien à renvoyer, souvent après un <code>DELETE</code></td>
</tr>
</tbody></table>
</div>
<p><code>200 OK</code> est celui que vous verrez le plus. Un <code>GET /users/42</code> qui trouve l&#39;utilisateur renvoie <code>200</code> avec l&#39;utilisateur dans le corps.</p>
<p><code>201 Created</code> répond à un <code>POST</code> qui a créé quelque chose. Il est en général accompagné d&#39;un en-tête <code>Location</code> avec l&#39;adresse de la nouvelle ressource, comme <code>Location: /users/43</code>, pour que le client sache où la trouver.</p>
<p><code>202 Accepted</code> dit « bien reçu, je m&#39;en occupe plus tard ». Utilisez-le quand le travail part dans une file, comme l&#39;envoi d&#39;un export par e-mail. Le corps contient souvent un lien où le client peut suivre l&#39;avancement.</p>
<p><code>204 No Content</code> signifie un succès avec un corps vide. Il est courant après un <code>DELETE</code>, ou un <code>PUT</code> quand le client n&#39;a pas besoin de recevoir la ressource mise à jour.</p>
<h2 id="3xx-redirections">3xx : redirections</h2>
<p>Une redirection dit au client d&#39;aller voir une autre URL, donnée dans l&#39;en-tête <code>Location</code>. Les navigateurs suivent les redirections d&#39;eux-mêmes, donc vous les remarquez rarement.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Code</th>
<th>Déplacé</th>
<th>Garde la méthode ?</th>
</tr>
</thead>
<tbody><tr>
<td><code>301 Moved Permanently</code></td>
<td>Pour de bon</td>
<td>Pas toujours</td>
</tr>
<tr>
<td><code>302 Found</code></td>
<td>Pour l&#39;instant</td>
<td>Pas toujours</td>
</tr>
<tr>
<td><code>307 Temporary Redirect</code></td>
<td>Pour l&#39;instant</td>
<td>Oui</td>
</tr>
<tr>
<td><code>308 Permanent Redirect</code></td>
<td>Pour de bon</td>
<td>Oui</td>
</tr>
<tr>
<td><code>304 Not Modified</code></td>
<td>Pas déplacé : utilisez votre copie en cache</td>
<td>Sans objet</td>
</tr>
</tbody></table>
</div>
<p>Essayez avec GitHub en HTTP simple :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -I</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> http://github.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>HTTP/1.1 301 Moved Permanently</span></span>
<span class="line"><span>content-length: 0</span></span>
<span class="line"><span>location: https://github.com/</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>GitHub envoie tous les visiteurs en HTTP simple vers HTTPS, pour de bon. Ajoutez <code>-L</code>, et curl suit la redirection comme le fait un navigateur.</p>
<p><strong>301 ou 302.</strong> Utilisez <code>301</code> (ou <code>308</code>) quand une page a déménagé pour de bon : une ancienne URL après une refonte, <code>http://</code> vers <code>https://</code>, <code>www</code> vers sans <code>www</code>. Les moteurs de recherche indexent alors la nouvelle URL à la place de l&#39;ancienne, et les navigateurs peuvent mettre la redirection en cache. Utilisez <code>302</code> (ou <code>307</code>) quand le déplacement est temporaire, comme envoyer un visiteur vers une page de connexion ou de maintenance, et que l&#39;ancienne URL doit rester la vraie.</p>
<p><strong>Pourquoi 307 et 308 existent.</strong> Pour des raisons historiques, la plupart des navigateurs transforment un <code>POST</code> en <code>GET</code> quand ils suivent un <code>301</code> ou un <code>302</code>, et les données du formulaire sont perdues. <code>307</code> et <code>308</code> l&#39;interdisent : le client doit répéter la même méthode avec le même corps. Utilisez-les dans les API quand la méthode compte.</p>
<p><strong>304 Not Modified</strong> n&#39;est pas vraiment un déplacement. Quand le navigateur a déjà une copie d&#39;un fichier, il demande « est-ce que ça a changé ? » avec un en-tête <code>If-None-Match</code> ou <code>If-Modified-Since</code>. Si rien n&#39;a changé, le serveur répond <code>304</code> sans corps, et le navigateur utilise sa copie. Cela économise de la bande passante à chaque nouvelle visite. L&#39;article sur <a href="/fr/blog/web/http-caching-explained/">le cache HTTP</a> montre ces en-têtes en détail.</p>
<h2 id="4xx-erreurs-du-client">4xx : erreurs du client</h2>
<p>Un <code>4xx</code> dit que la requête elle-même est mauvaise. Renvoyer la même requête ne servira à rien ; le client doit d&#39;abord changer quelque chose.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Code</th>
<th>Quand</th>
</tr>
</thead>
<tbody><tr>
<td><code>400 Bad Request</code></td>
<td>La requête est mal formée : JSON cassé, champs manquants</td>
</tr>
<tr>
<td><code>401 Unauthorized</code></td>
<td>Pas connecté, ou jeton absent, faux ou expiré</td>
</tr>
<tr>
<td><code>403 Forbidden</code></td>
<td>Connecté, mais pas autorisé à faire cela</td>
</tr>
<tr>
<td><code>404 Not Found</code></td>
<td>Rien à cette adresse</td>
</tr>
<tr>
<td><code>405 Method Not Allowed</code></td>
<td>Le chemin existe, mais pas pour cette méthode</td>
</tr>
<tr>
<td><code>409 Conflict</code></td>
<td>Conflit avec l&#39;état actuel, comme un nom d&#39;utilisateur déjà pris</td>
</tr>
<tr>
<td><code>410 Gone</code></td>
<td>La ressource existait, et a été supprimée volontairement</td>
</tr>
<tr>
<td><code>415 Unsupported Media Type</code></td>
<td>Le corps est dans un format que le serveur n&#39;accepte pas</td>
</tr>
<tr>
<td><code>422 Unprocessable Content</code></td>
<td>Bien formée, mais les valeurs sont invalides</td>
</tr>
<tr>
<td><code>429 Too Many Requests</code></td>
<td>Limite de requêtes atteinte : attendez avant de réessayer</td>
</tr>
</tbody></table>
</div>
<p><strong>400 ou 422.</strong> Un <code>400</code> signifie que le serveur ne peut même pas lire la requête, comme un JSON avec une accolade manquante. Beaucoup d&#39;API utilisent <code>422</code> quand le JSON est correct mais pas les valeurs, comme une adresse e-mail sans <code>@</code>. D&#39;autres utilisent <code>400</code> pour les deux. Les deux choix se défendent ; prenez-en un et tenez-vous-y.</p>
<p><strong>401 ou 403.</strong> Les noms prêtent à confusion. <code>401 Unauthorized</code> veut en fait dire <strong>non authentifié</strong> : le serveur ne sait pas qui vous êtes. Connectez-vous ou envoyez un jeton valide, et cela peut marcher. <code>403 Forbidden</code> signifie que le serveur sait exactement qui vous êtes, et que vous n&#39;avez quand même pas le droit : vous reconnecter n&#39;y changera rien. Un utilisateur qui appelle <code>DELETE /users/7</code> sans jeton reçoit <code>401</code> ; un utilisateur connecté sans droits d&#39;administrateur reçoit <code>403</code>. Une réponse <code>401</code> doit aussi avoir un en-tête <code>WWW-Authenticate</code> qui dit comment s&#39;authentifier.</p>
<p><strong>404 ou 403 pour ce qui est privé.</strong> Si vous renvoyez <code>403</code> pour un dépôt privé, vous révélez à l&#39;appelant qu&#39;il existe. C&#39;est pourquoi GitHub, par exemple, répond <code>404</code> quand vous n&#39;avez pas le droit de voir un dépôt privé : pour quelqu&#39;un sans accès, il n&#39;existe pas.</p>
<p><strong>429 Too Many Requests</strong> signifie que le client a atteint une limite de requêtes. Un bon serveur ajoute un en-tête <code>Retry-After</code> avec le nombre de secondes à attendre. Un bon client attend ce temps-là, au lieu de réessayer en boucle. L&#39;article sur <a href="/fr/blog/system-design/rate-limiter/">la conception d&#39;un rate limiter</a> montre comment la limite est comptée.</p>
<h2 id="5xx-erreurs-du-serveur">5xx : erreurs du serveur</h2>
<p>Un <code>5xx</code> dit que la requête est peut-être parfaitement correcte, mais que le serveur n&#39;a pas pu la traiter. Ce sont les codes qui doivent réveiller la personne d&#39;astreinte.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Code</th>
<th>Quand</th>
</tr>
</thead>
<tbody><tr>
<td><code>500 Internal Server Error</code></td>
<td>Quelque chose a cassé dans l&#39;application, en général une erreur non attrapée</td>
</tr>
<tr>
<td><code>502 Bad Gateway</code></td>
<td>Un proxy a reçu une mauvaise réponse, ou aucune, de l&#39;application derrière lui</td>
</tr>
<tr>
<td><code>503 Service Unavailable</code></td>
<td>Surchargé ou en maintenance, pour l&#39;instant</td>
</tr>
<tr>
<td><code>504 Gateway Timeout</code></td>
<td>Un proxy a attendu trop longtemps l&#39;application derrière lui</td>
</tr>
</tbody></table>
</div>
<p><strong>500</strong> est le « le serveur a échoué » générique. Dans la plupart des frameworks, une exception que personne n&#39;attrape devient un <code>500</code>. Si vous en voyez un dans votre propre API, regardez les logs du serveur : une stack trace vous y attend.</p>
<p><strong>502 et 504</strong> ne viennent pas de votre application. Ils viennent de ce qui se trouve devant elle : un reverse proxy comme Nginx, un <a href="/fr/blog/architecture/load-balancers-explained/">load balancer</a>, un CDN. <code>502 Bad Gateway</code> signifie que l&#39;application derrière a planté, a refusé la connexion ou a renvoyé quelque chose qui n&#39;est pas du HTTP valide. <code>504 Gateway Timeout</code> signifie que l&#39;application a mis plus de temps que le délai accordé par le proxy. Si les logs de votre application ne montrent rien du tout, la requête ne l&#39;a peut-être jamais atteinte.</p>
<p><strong>503 Service Unavailable</strong> signifie « pas maintenant » : le serveur est surchargé, ou arrêté pour une maintenance prévue. Comme <code>429</code>, il peut être accompagné d&#39;un en-tête <code>Retry-After</code>. Les load balancers utilisent aussi des health checks qui attendent un <code>200</code> : une instance qui répond <code>503</code> est retirée de la rotation jusqu&#39;à ce qu&#39;elle se rétablisse.</p>
<h2 id="1xx-information">1xx : information</h2>
<p>Vous les verrez rarement, mais deux méritent d&#39;être connus :</p>
<ul>
<li><strong>101 Switching Protocols</strong> : le serveur accepte de changer de protocole. C&#39;est ainsi que démarre une connexion <a href="/fr/blog/web/websockets-explained/">WebSocket</a> : une requête HTTP avec <code>Upgrade: websocket</code>, à laquelle le serveur répond <code>101</code>.</li>
<li><strong>100 Continue</strong> : un client qui s&#39;apprête à envoyer un gros corps peut d&#39;abord envoyer <code>Expect: 100-continue</code>. Le serveur répond <code>100</code> pour dire « allez-y », ou une erreur pour éviter l&#39;envoi.</li>
</ul>
<p>Il y a aussi <code>103 Early Hints</code>, qui permet au serveur d&#39;indiquer au navigateur quels CSS et quelles polices commencer à charger pendant qu&#39;il construit encore la page.</p>
<h2 id="choisir-le-bon-code-dans-votre-api">Choisir le bon code dans votre API</h2>
<p>Voici à quoi peut ressembler un petit gestionnaire d&#39;API avec Express, avec un code pour chaque issue :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">app.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">post</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/users"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">async</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#953800;--shiki-dark:#FFA657">req</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">res</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { </span><span style="color:#0550AE;--shiki-dark:#79C0FF">username</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">email</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> req.body;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">!</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">username </span><span style="color:#CF222E;--shiki-dark:#FF7B72">||</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> !</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">email) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> res.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">status</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">400</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">json</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ error: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"username and email are required"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> });</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> users.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">exists</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(username)) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> res.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">status</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">409</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">json</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ error: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"username is already taken"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> });</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> user</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> users.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">create</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ username, email });</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  res.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">status</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">201</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">location</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">\`/users/\${</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">user</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">id</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">}\`</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">json</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(user);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">app.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">get</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/users/:id"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">async</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#953800;--shiki-dark:#FFA657">req</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">res</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> user</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> users.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">find</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(req.params.id);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">!</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">user) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> res.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">status</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">404</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">json</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ error: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"user not found"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> });</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  res.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">json</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(user); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// 200 par défaut</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Quelques règles gardent une API facile à utiliser :</p>
<ul>
<li><strong>Ne renvoyez pas <code>200</code> avec une erreur dans le corps</strong>, comme <code>{ &quot;success&quot;: false }</code>. Les clients, les caches, la logique de réessai et la surveillance font tous confiance au code. Une requête échouée signalée par <code>200</code> ressemble à un succès partout, sauf dans le corps que personne ne lit.</li>
<li><strong>Utilisez <code>401</code> quand se connecter aiderait, <code>403</code> quand cela ne changerait rien.</strong></li>
<li><strong>Envoyez un <code>4xx</code> pour une entrée incorrecte, jamais <code>500</code>.</strong> Un <code>500</code> dit à l&#39;appelant « ce n&#39;est pas votre faute, réessayez plus tard » : il renvoie alors une requête qui ne marchera jamais, et vos alertes se déclenchent pour rien.</li>
<li><strong>Gardez des codes peu nombreux et cohérents.</strong> Vous n&#39;avez pas besoin de quarante codes. <code>200</code>, <code>201</code>, <code>204</code>, <code>400</code>, <code>401</code>, <code>403</code>, <code>404</code>, <code>409</code>, <code>429</code> et <code>500</code> couvrent la plupart des API.</li>
<li><strong>Ajoutez quand même un court corps d&#39;erreur.</strong> Le code dit de quel genre de problème il s&#39;agit ; un corps JSON comme <code>{ &quot;error&quot;: &quot;username is already taken&quot; }</code> dit lequel. Beaucoup d&#39;API suivent la RFC 9457 (« Problem Details ») pour ce corps.</li>
</ul>
<p>L&#39;article sur <a href="/fr/blog/web/rest-api-design-best-practices/">la conception d&#39;API REST</a> va plus loin, avec les formats d&#39;erreur, la pagination et le versionnage.</p>
<h2 id="aide-memoire">Aide-mémoire</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Code</th>
<th>Nom</th>
<th>En deux mots</th>
</tr>
</thead>
<tbody><tr>
<td><code>101</code></td>
<td>Switching Protocols</td>
<td>Changement de protocole, comme vers WebSocket</td>
</tr>
<tr>
<td><code>200</code></td>
<td>OK</td>
<td>Voici</td>
</tr>
<tr>
<td><code>201</code></td>
<td>Created</td>
<td>Quelque chose de nouveau a été créé</td>
</tr>
<tr>
<td><code>202</code></td>
<td>Accepted</td>
<td>En file d&#39;attente, fait plus tard</td>
</tr>
<tr>
<td><code>204</code></td>
<td>No Content</td>
<td>Fait, rien à envoyer</td>
</tr>
<tr>
<td><code>301</code></td>
<td>Moved Permanently</td>
<td>Nouvelle adresse, pour de bon</td>
</tr>
<tr>
<td><code>302</code></td>
<td>Found</td>
<td>Nouvelle adresse, pour l&#39;instant</td>
</tr>
<tr>
<td><code>304</code></td>
<td>Not Modified</td>
<td>Votre copie en cache est à jour</td>
</tr>
<tr>
<td><code>307</code></td>
<td>Temporary Redirect</td>
<td>Pour l&#39;instant, en gardant la méthode</td>
</tr>
<tr>
<td><code>308</code></td>
<td>Permanent Redirect</td>
<td>Pour de bon, en gardant la méthode</td>
</tr>
<tr>
<td><code>400</code></td>
<td>Bad Request</td>
<td>Requête illisible</td>
</tr>
<tr>
<td><code>401</code></td>
<td>Unauthorized</td>
<td>Qui êtes-vous ? Connectez-vous</td>
</tr>
<tr>
<td><code>403</code></td>
<td>Forbidden</td>
<td>Je vous connais, et c&#39;est non</td>
</tr>
<tr>
<td><code>404</code></td>
<td>Not Found</td>
<td>Rien ici</td>
</tr>
<tr>
<td><code>405</code></td>
<td>Method Not Allowed</td>
<td>Mauvaise méthode pour ce chemin</td>
</tr>
<tr>
<td><code>409</code></td>
<td>Conflict</td>
<td>Conflit avec l&#39;état actuel</td>
</tr>
<tr>
<td><code>422</code></td>
<td>Unprocessable Content</td>
<td>Lisible, mais valeurs invalides</td>
</tr>
<tr>
<td><code>429</code></td>
<td>Too Many Requests</td>
<td>Ralentissez</td>
</tr>
<tr>
<td><code>500</code></td>
<td>Internal Server Error</td>
<td>L&#39;application a cassé</td>
</tr>
<tr>
<td><code>502</code></td>
<td>Bad Gateway</td>
<td>L&#39;application derrière le proxy a échoué</td>
</tr>
<tr>
<td><code>503</code></td>
<td>Service Unavailable</td>
<td>Surchargé ou en maintenance</td>
</tr>
<tr>
<td><code>504</code></td>
<td>Gateway Timeout</td>
<td>L&#39;application derrière le proxy a été trop lente</td>
</tr>
</tbody></table>
</div>
<p>Pour tous les autres codes, avec des exemples, l&#39;<a href="/fr/tools/http-status-codes/">outil des codes de statut HTTP</a> permet de chercher par numéro ou par nom.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Un code de statut HTTP est le nombre à trois chiffres placé au début de chaque réponse.</li>
<li>Le premier chiffre donne la classe : <code>1xx</code> information, <code>2xx</code> succès, <code>3xx</code> redirection, <code>4xx</code> erreur du client, <code>5xx</code> erreur du serveur.</li>
<li><code>200</code>, <code>201</code> et <code>204</code> sont les succès de tous les jours ; <code>301</code> et <code>308</code> déplacent pour de bon, <code>302</code> et <code>307</code> pour l&#39;instant, et <code>304</code> signifie « utilisez votre copie en cache ».</li>
<li><code>401</code> signifie « connectez-vous », <code>403</code> « connecté, mais toujours non », <code>404</code> « rien ici » et <code>429</code> « ralentissez ».</li>
<li><code>500</code> est un bug dans l&#39;application ; <code>502</code> et <code>504</code> viennent d&#39;un proxy placé devant elle ; <code>503</code> signifie « pas maintenant ».</li>
<li>Dans votre propre API, renvoyez le code qui correspond à ce qui s&#39;est passé, jamais <code>200</code> pour une erreur, et ajoutez un court corps d&#39;erreur.</li>
</ol>
`,headings:[{id:`ou-se-trouve-le-code`,text:`Où se trouve le code`},{id:`les-cinq-classes`,text:`Les cinq classes`},{id:`2xx-succes`,text:`2xx : succès`},{id:`3xx-redirections`,text:`3xx : redirections`},{id:`4xx-erreurs-du-client`,text:`4xx : erreurs du client`},{id:`5xx-erreurs-du-serveur`,text:`5xx : erreurs du serveur`},{id:`1xx-information`,text:`1xx : information`},{id:`choisir-le-bon-code-dans-votre-api`,text:`Choisir le bon code dans votre API`},{id:`aide-memoire`,text:`Aide-mémoire`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Les notifications push web expliquées, du principe au premier envoi`,description:`Comment une notification push web atteint un utilisateur dont l'onglet est fermé, du service worker, de la demande d'autorisation et de l'abonnement push aux clés VAPID, à l'envoi depuis un serveur Node.js, à la gestion des clics et au nettoyage des abonnements expirés.`,date:`2026-12-22`,urlPath:`/fr/blog/web/web-push-notifications-explained/`},{title:`Les WebSockets expliqués étape par étape`,description:`Ce que sont les WebSockets, comment fonctionnent le handshake d'upgrade HTTP et les frames, comment ils se comparent au polling, au long polling et aux Server-Sent Events, et comment les utiliser dans le navigateur et avec Node.js sans les erreurs habituelles.`,date:`2026-12-22`,urlPath:`/fr/blog/web/websockets-explained/`},{title:`OAuth 2.0 et OpenID Connect expliqués, avec le flux authorization code et PKCE`,description:`Ce que font vraiment OAuth 2.0 et OpenID Connect, les quatre rôles, le flux authorization code avec PKCE étape par étape, les jetons d'accès, refresh tokens et ID tokens, quel flux choisir pour le web, le mobile, les machines et les téléviseurs, et les erreurs qui exposent les comptes.`,date:`2026-12-22`,urlPath:`/fr/blog/web/oauth2-and-openid-connect-explained/`},{title:`Pourquoi CORS bloque votre fetch et comment le corriger`,description:`Ce que protège la same-origin policy, les en-têtes CORS que le serveur doit envoyer, quand le navigateur envoie une requête preflight OPTIONS, ce que changent les cookies, et comment corriger les erreurs CORS les plus courantes.`,date:`2026-12-22`,urlPath:`/fr/blog/web/cors-explained/`}],relatedPages:[]},learningPaths:[{slug:`backend`,name:`le développement backend`,href:`/blog/web/http-status-codes-explained/`,stepNumber:2,stepCount:42,stageNumber:1,stageTitle:`Le fonctionnement d'un serveur, et vos outils`,previous:{href:`/fr/learning-paths/backend/what-happens-when-you-type-a-url/`,title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`},next:{href:`/fr/learning-paths/backend/linux-playground/`,title:`Bac à sable terminal Linux`}},{slug:`full-stack`,name:`le développement full stack`,href:`/blog/web/http-status-codes-explained/`,stepNumber:21,stepCount:45,stageNumber:4,stageTitle:`Le backend avec Node.js`,previous:{href:`/fr/learning-paths/full-stack/rest-api-design-best-practices/`,title:`10 règles pour concevoir une API REST qui vieillit bien`},next:{href:`/fr/learning-paths/full-stack/cors-explained/`,title:`Pourquoi CORS bloque votre fetch et comment le corriger`}}]})})}));