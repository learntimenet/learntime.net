import{j as e,t}from"./LoaderHider-DPM60jyu.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C3Qu9Seg.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Les backlinks expliqués aux développeurs`,description:`Ce que sont les backlinks, pourquoi les moteurs de recherche s'y intéressent, ce que changent nofollow, sponsored et ugc, comment voir qui pointe vers votre site, et des moyens honnêtes d'obtenir des liens sans risquer de pénalité.`,date:`2026-12-22`,urlPath:`/fr/blog/web/backlinks-explained/`,html:`<p>Vous avez créé un site utile, un outil ou un projet open source, et les moteurs de recherche l&#39;affichent à peine. Une partie de l&#39;explication tient aux backlinks : les liens d&#39;autres sites vers le vôtre. Ils indiquent aux moteurs que quelqu&#39;un a jugé votre page digne d&#39;être citée.</p>
<h2 id="qu-est-ce-qu-un-backlink">Qu&#39;est-ce qu&#39;un backlink ?</h2>
<p>Un backlink (ou lien entrant) est un lien placé sur un autre site et qui pointe vers une de vos pages. Si un article de blog sur <code>example.org</code> contient :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">p</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  Pour vérifier votre JSON, j'utilise</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> href</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://learntime.net/tools/json-formatter/"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>ce formateur&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">a</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>.</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">p</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>c&#39;est un backlink vers le formateur JSON. Les mots visibles, « ce formateur », sont le <strong>texte d&#39;ancre</strong>.</p>
<p>Un lien d&#39;une de vos pages vers une autre est un <strong>lien interne</strong>. Les liens internes aident les visiteurs et les robots d&#39;indexation à circuler sur votre site, mais ils ne comptent pas comme une recommandation venue d&#39;ailleurs.</p>
<h2 id="pourquoi-les-moteurs-de-recherche-s-y-interessent">Pourquoi les moteurs de recherche s&#39;y intéressent</h2>
<p>PageRank, l&#39;idée d&#39;origine de Google, traitait un lien comme un vote : les pages citées par beaucoup de bonnes pages sont sans doute bonnes, elles aussi. Aujourd&#39;hui, les liens sont un signal parmi des centaines, mais ils comptent toujours de trois façons :</p>
<ol>
<li><strong>La découverte.</strong> Les robots trouvent de nouvelles pages en suivant les liens. Une page vers laquelle rien ne pointe, pas même votre sitemap, peut ne jamais être explorée.</li>
<li><strong>La confiance.</strong> Un lien depuis un site respecté de votre domaine compte bien plus que des dizaines de liens depuis des sites sans rapport ou de mauvaise qualité.</li>
<li><strong>Le contexte.</strong> Le texte d&#39;ancre et les mots autour du lien disent aux moteurs de quoi parle votre page.</li>
</ol>
<p>Les liens amènent aussi des visiteurs directement. Un lien dans un README populaire ou dans une réponse de forum peut vous envoyer plus de monde que la recherche ne le fera jamais.</p>
<h2 id="nofollow-sponsored-et-ugc">Nofollow, sponsored et ugc</h2>
<p>Avec l&#39;attribut <code>rel</code>, un site peut dire aux moteurs de recherche à quel point il se porte garant d&#39;un lien :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> href</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://shop.example/"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> rel</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"sponsored"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>Notre partenaire&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">a</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> href</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://someone.example/"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> rel</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"ugc"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>Un lien dans un commentaire&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">a</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> href</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://unknown.example/"</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> rel</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"nofollow"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>Un lien non garanti&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">a</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-table-scroll><table>
<thead>
<tr>
<th>Valeur</th>
<th>Signification</th>
<th>Usage typique</th>
</tr>
</thead>
<tbody><tr>
<td>(aucune)</td>
<td>Un lien normal, souvent appelé « dofollow »</td>
<td>Liens éditoriaux</td>
</tr>
<tr>
<td><code>nofollow</code></td>
<td>« Nous ne nous portons pas garants de cette page »</td>
<td>Liens non fiables</td>
</tr>
<tr>
<td><code>sponsored</code></td>
<td>Le lien est payé ou fait partie d&#39;un accord</td>
<td>Publicités, liens d&#39;affiliation</td>
</tr>
<tr>
<td><code>ugc</code></td>
<td>Contenu créé par les utilisateurs</td>
<td>Commentaires, messages de forum</td>
</tr>
</tbody></table>
</div>
<p>Depuis 2019–2020, Google traite ces trois valeurs comme des <strong>indications</strong> et non comme des ordres stricts : il peut quand même s&#39;en servir pour découvrir des pages. Beaucoup de grandes plateformes, comme Wikipédia et la plupart des réseaux sociaux, ajoutent <code>nofollow</code> ou <code>ugc</code> aux liens sortants. Ces liens apportent peu au classement, mais ils amènent quand même des visiteurs.</p>
<p>Si vous vendez un lien ou êtes payé pour en placer un, marquez-le <code>sponsored</code>. Un lien payé non signalé enfreint les règles de Google contre le spam.</p>
<h2 id="voir-qui-pointe-vers-votre-site">Voir qui pointe vers votre site</h2>
<ul>
<li><strong>Google Search Console</strong> propose un rapport <strong>Liens</strong> : vos pages les plus citées, les sites qui pointent le plus vers vous et les textes d&#39;ancre les plus fréquents. C&#39;est gratuit, une fois que vous avez prouvé que le site vous appartient.</li>
<li><strong>Bing Webmaster Tools</strong> montre aussi les backlinks, gratuitement également.</li>
<li>Les outils payants, comme Ahrefs, Semrush ou Moz, explorent eux-mêmes le web et donnent plus de détails, y compris sur les liens de vos concurrents.</li>
</ul>
<p>Aucun outil ne voit tous les liens : les chiffres ne concordent donc jamais exactement. Regardez les tendances et les pages qui attirent des liens, pas un total isolé.</p>
<h2 id="obtenir-des-liens-quand-on-est-developpeur">Obtenir des liens quand on est développeur</h2>
<p>Les liens les plus utiles sont ceux que les gens ajoutent parce que votre page leur sert. Les développeurs ont de bons moyens d&#39;en obtenir :</p>
<ul>
<li><strong>Créez quelque chose que l&#39;on cite.</strong> Un outil gratuit, un aide-mémoire clair, un benchmark ou un guide bien expliqué sera cité pendant des années dans des documentations, des README et des réponses.</li>
<li><strong>Publiez de l&#39;open source.</strong> Indiquez votre site dans le champ <code>homepage</code> de <code>package.json</code>, dans le champ du site web du dépôt et dans le README. Les utilisateurs du projet suivent ces liens.</li>
<li><strong>Répondez aux questions là où elles sont posées.</strong> Une réponse utile sur un forum, avec un lien vers une explication plus complète, amène des visiteurs même quand le lien est en <code>nofollow</code>.</li>
<li><strong>Écrivez pour d&#39;autres sites.</strong> Un article invité sur un blog respecté de votre domaine, avec un lien vers votre travail, touche ses lecteurs et vous apporte un lien solide.</li>
<li><strong>Réparez les liens cassés.</strong> Trouvez dans votre domaine des pages qui pointent vers un contenu disparu, et signalez au propriétaire votre page sur le même sujet.</li>
<li><strong>Gardez des URL stables.</strong> Chaque lien pointe vers une adresse exacte. Si une page doit changer d&#39;adresse, redirigez l&#39;ancienne avec une <code>301</code> : les liens continuent de fonctionner et leur valeur suit.</li>
</ul>
<h2 id="ce-qu-il-faut-eviter">Ce qu&#39;il faut éviter</h2>
<p>Les règles de Google contre le spam parlent de <strong>spam de liens</strong> : des liens créés pour manipuler le classement. Ces pratiques peuvent faire reculer un site ou le faire disparaître des résultats :</p>
<ul>
<li>acheter ou vendre des liens qui ne sont pas marqués <code>sponsored</code> ;</li>
<li>créer des réseaux de sites qui n&#39;existent que pour se citer entre eux ;</li>
<li>échanger des liens à grande échelle (« cite-moi et je te citerai ») ;</li>
<li>glisser des liens partout dans des commentaires, des signatures de forum ou des annuaires de mauvaise qualité ;</li>
<li>répéter toujours le même mot-clé dans le texte d&#39;ancre.</li>
</ul>
<p>Si vous trouvez beaucoup de liens de spam vers votre site alors que vous n&#39;y êtes pour rien, vous n&#39;avez en général rien à faire : Google essaie de les ignorer. L&#39;outil de <strong>désaveu</strong> de Search Console existe pour des cas rares, comme une action manuelle pour liens artificiels. Mal utilisé, il peut vous nuire.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Un backlink est un lien d&#39;un autre site vers le vôtre ; ses mots visibles sont le texte d&#39;ancre.</li>
<li>Les moteurs de recherche s&#39;appuient sur les liens pour découvrir les pages et pour juger de leur fiabilité et de leur pertinence, parmi beaucoup d&#39;autres signaux.</li>
<li><code>nofollow</code>, <code>sponsored</code> et <code>ugc</code> indiquent qu&#39;un lien n&#39;est pas un vote éditorial. Marquez les liens payés <code>sponsored</code>.</li>
<li>Consultez vos liens dans le rapport Liens de Google Search Console ou dans Bing Webmaster Tools.</li>
<li>Obtenez des liens avec des outils utiles, des guides et de l&#39;open source, et gardez des URL stables, avec des redirections <code>301</code> quand une page change d&#39;adresse.</li>
<li>N&#39;achetez jamais de liens non signalés et ne participez pas à des systèmes de liens ; ne désavouez que dans de rares cas.</li>
</ol>
`,headings:[{id:`qu-est-ce-qu-un-backlink`,text:`Qu'est-ce qu'un backlink ?`},{id:`pourquoi-les-moteurs-de-recherche-s-y-interessent`,text:`Pourquoi les moteurs de recherche s'y intéressent`},{id:`nofollow-sponsored-et-ugc`,text:`Nofollow, sponsored et ugc`},{id:`voir-qui-pointe-vers-votre-site`,text:`Voir qui pointe vers votre site`},{id:`obtenir-des-liens-quand-on-est-developpeur`,text:`Obtenir des liens quand on est développeur`},{id:`ce-qu-il-faut-eviter`,text:`Ce qu'il faut éviter`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Les codes de statut HTTP expliqués, de 200 à 504`,description:`Ce que signifient les codes de statut HTTP et quand utiliser chacun. Les cinq classes de 1xx à 5xx, les codes que vous croiserez tous les jours (200, 201, 204, 301, 302, 304, 400, 401, 403, 404, 429, 500, 502, 503, 504), comment les voir avec curl, et des conseils pour votre propre API.`,date:`2026-12-22`,urlPath:`/fr/blog/web/http-status-codes-explained/`},{title:`Les notifications push web expliquées, du principe au premier envoi`,description:`Comment une notification push web atteint un utilisateur dont l'onglet est fermé, du service worker, de la demande d'autorisation et de l'abonnement push aux clés VAPID, à l'envoi depuis un serveur Node.js, à la gestion des clics et au nettoyage des abonnements expirés.`,date:`2026-12-22`,urlPath:`/fr/blog/web/web-push-notifications-explained/`},{title:`Les WebSockets expliqués étape par étape`,description:`Ce que sont les WebSockets, comment fonctionnent le handshake d'upgrade HTTP et les frames, comment ils se comparent au polling, au long polling et aux Server-Sent Events, et comment les utiliser dans le navigateur et avec Node.js sans les erreurs habituelles.`,date:`2026-12-22`,urlPath:`/fr/blog/web/websockets-explained/`},{title:`OAuth 2.0 et OpenID Connect expliqués, avec le flux authorization code et PKCE`,description:`Ce que font vraiment OAuth 2.0 et OpenID Connect, les quatre rôles, le flux authorization code avec PKCE étape par étape, les jetons d'accès, refresh tokens et ID tokens, quel flux choisir pour le web, le mobile, les machines et les téléviseurs, et les erreurs qui exposent les comptes.`,date:`2026-12-22`,urlPath:`/fr/blog/web/oauth2-and-openid-connect-explained/`}],relatedPages:[]}})})}));