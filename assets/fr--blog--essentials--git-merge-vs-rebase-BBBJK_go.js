import{j as e,t}from"./LoaderHider-h-aMd2nE.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BDtRJUDo.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Git merge ou rebase, expliqué`,description:`Merge et rebase apportent tous les deux les changements d'une branche dans une autre, mais ils laissent un historique différent. Voyez ce que chacun fait à vos commits, quand utiliser l'un ou l'autre, et la règle qui rend le rebase sûr.`,date:`2026-12-17`,urlPath:`/fr/blog/essentials/git-merge-vs-rebase/`,html:`<p>Votre branche <code>feature</code> est partie de <code>main</code>, et depuis, les deux ont de nouveaux commits. Pour les réunir, Git vous donne deux outils : <code>git merge</code> et <code>git rebase</code>. Les deux aboutissent aux mêmes fichiers. Ils diffèrent par l&#39;historique qu&#39;ils laissent derrière eux.</p>
<h2 id="le-point-de-depart">Le point de départ</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>          C---D   feature</span></span>
<span class="line"><span>         /</span></span>
<span class="line"><span>    A---B---E---F   main</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Vous avez fait les commits C et D sur <code>feature</code>. Pendant ce temps, vos collègues ont ajouté E et F sur <code>main</code>.</p>
<h2 id="ce-que-fait-merge">Ce que fait merge</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> switch</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> feature</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> merge</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> main</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>          C---D---M   feature</span></span>
<span class="line"><span>         /       /</span></span>
<span class="line"><span>    A---B---E---F   main</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Merge crée un nouveau <strong>commit de fusion</strong> (merge commit) M, avec deux parents : D et F. Rien de ce qui existait ne change : C et D gardent leurs identifiants. L&#39;historique montre exactement ce qui s&#39;est passé, y compris le fait que deux lignes de travail ont avancé en parallèle.</p>
<p>Quand la branche cible n&#39;a pas de nouveaux commits, il n&#39;y a rien à réunir : Git avance simplement le pointeur de la branche. C&#39;est un <strong>fast-forward</strong>, sans commit de fusion. <code>git merge --no-ff</code> force quand même un commit de fusion, ce que certaines équipes font pour garder une trace visible de chaque fonctionnalité.</p>
<h2 id="ce-que-fait-rebase">Ce que fait rebase</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> switch</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> feature</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rebase</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> main</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>                  C'--D'   feature</span></span>
<span class="line"><span>                 /</span></span>
<span class="line"><span>    A---B---E---F   main</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Rebase prend vos commits C et D, les met de côté, déplace <code>feature</code> au bout de <code>main</code>, puis les rejoue un par un sous forme de <strong>nouveaux commits</strong> C&#39; et D&#39;. Mêmes changements, nouveaux parents, donc nouveaux identifiants. L&#39;historique est une ligne droite, comme si vous aviez commencé votre travail après F.</p>
<p>Fusionner ensuite <code>feature</code> dans <code>main</code> est un fast-forward.</p>
<h2 id="cote-a-cote">Côte à côte</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Merge</th>
<th>Rebase</th>
</tr>
</thead>
<tbody><tr>
<td>Historique</td>
<td>Fidèle, avec branches et commits de fusion</td>
<td>Linéaire, réécrit</td>
</tr>
<tr>
<td>Commits existants</td>
<td>Intacts</td>
<td>Remplacés par des copies, avec de nouveaux ID</td>
</tr>
<tr>
<td>Conflits</td>
<td>Résolus une fois, dans le commit de fusion</td>
<td>Résolus pour chaque commit rejoué, parfois plusieurs fois</td>
</tr>
<tr>
<td>Sûr sur une branche partagée</td>
<td>Oui</td>
<td>Non (voir plus bas)</td>
</tr>
<tr>
<td>Annuler</td>
<td><code>git reset --hard HEAD~1</code> avant le push</td>
<td><code>git reflog</code> pour retrouver l&#39;ancien bout</td>
</tr>
</tbody></table>
</div>
<h2 id="la-regle-d-or">La règle d&#39;or</h2>
<p><strong>Ne faites pas de rebase sur des commits que d&#39;autres personnes ont déjà.</strong> Rebase remplace des commits par des copies. Si un collègue a basé son travail sur vos anciens C et D, et que vous poussez C&#39; et D&#39; avec un force push, son historique et le vôtre ne sont plus d&#39;accord : il verra des commits en double et des conflits difficiles à comprendre.</p>
<p>Faire un rebase de votre propre branche, que personne d&#39;autre n&#39;utilise, ne pose pas de problème, même après l&#39;avoir poussée. Vous devrez forcer le push, et la façon sûre de le faire est :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> push</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --force-with-lease</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>--force-with-lease</code> refuse d&#39;écraser la branche distante si quelqu&#39;un y a poussé depuis votre dernier fetch, alors qu&#39;un simple <code>--force</code> écrase son travail sans rien dire.</p>
<h2 id="les-conflits-pendant-un-rebase">Les conflits pendant un rebase</h2>
<p>Comme chaque commit est rejoué, un conflit peut arrêter le rebase sur n&#39;importe lequel d&#39;entre eux :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># corrigez les fichiers que Git liste, puis :</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> add</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> .</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rebase</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --continue</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># ou abandonnez et revenez à l'état d'avant :</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rebase</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --abort</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Si les mêmes lignes sont en conflit dans plusieurs commits, vous les résoudrez plusieurs fois. <code>git config --global rerere.enabled true</code> permet à Git de se souvenir de vos résolutions et de les réutiliser.</p>
<h2 id="faire-le-menage-avec-le-rebase-interactif">Faire le ménage avec le rebase interactif</h2>
<p>Avant d&#39;ouvrir une pull request, vous pouvez ranger vos propres commits :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rebase</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -i</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> main</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Git ouvre la liste de vos commits, du plus ancien au plus récent. Remplacez <code>pick</code> par :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Mot</th>
<th>Effet</th>
</tr>
</thead>
<tbody><tr>
<td><code>reword</code></td>
<td>Garder le commit, changer son message</td>
</tr>
<tr>
<td><code>squash</code></td>
<td>Le fondre dans le précédent, en gardant les deux messages</td>
</tr>
<tr>
<td><code>fixup</code></td>
<td>Le fondre dans le précédent, en abandonnant son message</td>
</tr>
<tr>
<td><code>drop</code></td>
<td>Supprimer le commit</td>
</tr>
</tbody></table>
</div>
<p>Changez l&#39;ordre des lignes pour changer l&#39;ordre des commits. Les commits « fix typo » et « oups » disparaissent avant que quiconque ne les relise.</p>
<h2 id="lequel-utiliser">Lequel utiliser</h2>
<p>Une façon de travailler que beaucoup d&#39;équipes suivent :</p>
<ol>
<li><strong>Mettez à jour votre branche de fonctionnalité avec un rebase</strong> : <code>git pull --rebase</code> ou <code>git rebase main</code>. Vos commits restent au-dessus, sans le bruit des « Merge branch &#39;main&#39; into feature ».</li>
<li><strong>Intégrez une fonctionnalité terminée dans <code>main</code> avec un merge</strong>, souvent un squash merge via la pull request, pour que <code>main</code> reçoive un commit par fonctionnalité.</li>
<li><strong>Ne faites jamais de rebase sur <code>main</code></strong>, ni sur une branche sur laquelle d&#39;autres travaillent.</li>
</ol>
<p>Si votre équipe tient à un historique qui montre exactement ce qui s&#39;est passé, utilisez merge partout : ce n&#39;est jamais faux, juste plus chargé. Si elle préfère un historique lisible et linéaire, faites des rebase sur les branches privées. Dans les deux cas, décidez une fois pour toutes et écrivez-le dans le guide de contribution.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Les deux réunissent des branches ; merge ajoute un commit de fusion, rebase rejoue vos commits par-dessus.</li>
<li>Merge garde un historique fidèle et ne réécrit jamais de commits.</li>
<li>Rebase donne un historique linéaire, mais crée de nouveaux commits.</li>
<li>Ne faites un rebase que sur des commits que personne d&#39;autre n&#39;a ; poussez avec <code>--force-with-lease</code>.</li>
<li>Utilisez <code>git rebase -i</code> pour ranger vos commits avant la relecture.</li>
</ol>
`,headings:[{id:`le-point-de-depart`,text:`Le point de départ`},{id:`ce-que-fait-merge`,text:`Ce que fait merge`},{id:`ce-que-fait-rebase`,text:`Ce que fait rebase`},{id:`cote-a-cote`,text:`Côte à côte`},{id:`la-regle-d-or`,text:`La règle d'or`},{id:`les-conflits-pendant-un-rebase`,text:`Les conflits pendant un rebase`},{id:`faire-le-menage-avec-le-rebase-interactif`,text:`Faire le ménage avec le rebase interactif`},{id:`lequel-utiliser`,text:`Lequel utiliser`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`La notation Big O expliquée, avec des exemples`,description:`Comprenez la notation Big O simplement. Voyez O(1), O(log n), O(n), O(n log n), O(n²) et O(2ⁿ) avec des exemples en JavaScript, un tableau récapitulatif et des visualiseurs à regarder.`,date:`2026-12-17`,urlPath:`/fr/blog/essentials/big-o-notation-explained/`},{title:`Comprendre les permissions des fichiers Linux, de chmod 755 à 644`,description:`Comment fonctionnent les permissions des fichiers sous Linux, expliqué simplement : lire rwxr-xr-x dans ls -l, le propriétaire, le groupe et les autres, ce que lecture, écriture et exécution veulent dire pour un fichier et un dossier, chmod avec des chiffres (755, 644, 600) et des lettres (u+x), chown, umask et les bits spéciaux.`,date:`2026-12-22`,urlPath:`/fr/blog/essentials/linux-file-permissions-explained/`},{title:`Processus ou thread, la différence expliquée simplement`,description:`La différence entre un processus et un thread en termes simples : ce que chacun possède, ce que les threads partagent, comment les voir avec ps et /proc, les changements de contexte, les race conditions, et quand utiliser des processus ou des threads.`,date:`2026-12-22`,urlPath:`/fr/blog/essentials/processes-vs-threads/`},{title:`12 projets web concrets pour maîtriser HTML, CSS et JavaScript`,description:`Construisez et déployez 12 applications web concrètes : liste de tâches, application météo, lecteur audio, générateur de QR code et bien d'autres. Parfait pour votre portfolio, avec le code source complet !`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/12-practical-web-projects-using-html-css-and-javascript/`}],relatedPages:[]},learningPaths:[{slug:`devops`,name:`le DevOps`,href:`/blog/essentials/git-merge-vs-rebase/`,stepNumber:9,stepCount:44,stageNumber:2,stageTitle:`Git et le travail en équipe`,previous:{href:`/fr/learning-paths/devops/git-playground/`,title:`Bac à sable Git`},next:{href:`/fr/learning-paths/devops/how-to-undo-almost-anything-in-git/`,title:`Comment annuler presque tout dans Git`}}]})})}));