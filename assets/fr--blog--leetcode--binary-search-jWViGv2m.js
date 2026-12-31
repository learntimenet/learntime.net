import{j as e,t}from"./LoaderHider-B0HV-NL0.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-jUtVcNWt.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`LeetCode 704\xA0: Binary Search, expliqué`,description:`Trouver un nombre dans une liste triée en coupant l'intervalle en deux à chaque étape. Découvrez la recherche dichotomique classique en Python, sa condition de boucle et les erreurs de décalage d'un à éviter.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/binary-search/`,html:`<p>Vous recevez une liste de nombres triés du plus petit au plus grand, sans doublons, et une cible. Renvoyez la position de la cible, ou <code>-1</code> si elle n&#39;y est pas. La solution doit tourner en temps O(log n).</p>
<p>Dans <code>[2, 5, 8, 12, 16, 23, 38]</code>, la cible <code>23</code> est en position 5, et <code>7</code> n&#39;y est pas : <code>-1</code>.</p>
<h2 id="l-idee-cle">L&#39;idée clé</h2>
<p>Regardez la valeur du milieu. Comme la liste est triée :</p>
<ul>
<li>si c&#39;est la cible, c&#39;est fini ;</li>
<li>si elle est plus petite, la cible ne peut être qu&#39;à droite ;</li>
<li>si elle est plus grande, la cible ne peut être qu&#39;à gauche.</li>
</ul>
<p>Chaque comparaison élimine la moitié de la liste. Un million de nombres demandent au plus 20 étapes. Regardez-la tourner dans le <a href="/fr/visualizers/binary-search/">visualiseur de recherche dichotomique</a>.</p>
<h2 id="la-solution">La solution</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> search</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(numbers, target):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    low, high </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(numbers) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    while</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> low </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> high:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        middle </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (low </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> high) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">//</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> numbers[middle] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">==</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> target:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> middle</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> numbers[middle] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> target:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            low </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> middle </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        else</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            high </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> middle </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> -</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="pas-a-pas">Pas à pas</h2>
<p>À la recherche de <code>23</code> dans <code>[2, 5, 8, 12, 16, 23, 38]</code> :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>low</th>
<th>high</th>
<th>middle</th>
<th>Valeur</th>
<th>Ensuite</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>6</td>
<td>3</td>
<td>12</td>
<td>12 &lt; 23 : low = 4</td>
</tr>
<tr>
<td>4</td>
<td>6</td>
<td>5</td>
<td>23</td>
<td>Trouvé : renvoie 5</td>
</tr>
</tbody></table>
</div>
<p>À la recherche de <code>7</code>, l&#39;intervalle se réduit à rien (<code>low</code> dépasse <code>high</code>), et la boucle se termine avec <code>-1</code>.</p>
<h2 id="complexite">Complexité</h2>
<p>L&#39;intervalle est divisé par deux à chaque étape : un temps en O(log n), et un espace en plus en O(1).</p>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<ul>
<li><strong><code>while low &lt; high</code>.</strong> Avec cette condition, un intervalle d&#39;un seul nombre n&#39;est jamais vérifié : chercher l&#39;unique nombre de <code>[4]</code> échouerait.</li>
<li><strong><code>low = middle</code> au lieu de <code>middle + 1</code>.</strong> Quand <code>low</code> et <code>high</code> sont côte à côte, <code>middle</code> ne bouge plus et la boucle ne s&#39;arrête jamais.</li>
<li><strong>Le dépassement d&#39;entier.</strong> En Java ou en C, <code>(low + high) / 2</code> peut déborder pour d&#39;énormes tableaux : écrivez <code>low + (high - low) / 2</code>. Les entiers de Python ne débordent pas.</li>
</ul>
<h2 id="a-propos-de-ce-probleme">À propos de ce problème</h2>
<p>Il s&#39;agit du <a href="https://leetcode.com/problems/binary-search/">problème LeetCode 704, Binary Search</a>, décrit ici avec nos propres mots, nos propres exemples et notre propre code. Lisez l&#39;énoncé original et soumettez votre solution là-bas. LeetCode est une marque de LeetCode LLC ; Learn Time n&#39;est ni affilié à LeetCode ni approuvé par LeetCode.</p>
`,headings:[{id:`l-idee-cle`,text:`L'idée clé`},{id:`la-solution`,text:`La solution`},{id:`pas-a-pas`,text:`Pas à pas`},{id:`complexite`,text:`Complexité`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`a-propos-de-ce-probleme`,text:`À propos de ce problème`}],parents:[],related:[{title:`LeetCode 20\xA0: Valid Parentheses, expliqué`,description:`Vérifier que chaque parenthèse d'une chaîne est fermée par le bon type, dans le bon ordre. Découvrez pourquoi une pile est l'outil naturel, avec une solution en Python et les erreurs à éviter.`,date:`2026-12-21`,urlPath:`/fr/blog/leetcode/valid-parentheses/`},{title:`LeetCode 1\xA0: Two Sum, expliqué`,description:`Trouver les deux nombres d'une liste dont la somme vaut une cible. De la double boucle évidente à une solution en un seul passage avec une table de hachage, en Python, avec la complexité de chacune.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/two-sum/`},{title:`LeetCode 121\xA0: Best Time to Buy and Sell Stock, expliqué`,description:`Trouver le plus gros bénéfice en achetant une action un jour et en la revendant un jour suivant. Découvrez la solution en un seul passage qui suit le prix le plus bas jusque-là, en Python.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/best-time-to-buy-and-sell-stock/`},{title:`LeetCode 200\xA0: Number of Islands, expliqué`,description:`Compter les îles d'une grille de terre et d'eau. Apprenez à inonder chaque île avec un parcours en profondeur ou en largeur, en Python, et à éviter un débordement de pile sur les grandes grilles.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/number-of-islands/`}],relatedPages:[]},learningPaths:[{slug:`data-structures-and-algorithms`,name:`les structures de données et les algorithmes`,href:`/blog/leetcode/binary-search/`,stepNumber:21,stepCount:37,stageNumber:5,stageTitle:`Recherche et tri`,previous:{href:`/fr/learning-paths/data-structures-and-algorithms/binary-search-visualizer/`,title:`Recherche dichotomique\xA0: visualiseur`},next:{href:`/fr/learning-paths/data-structures-and-algorithms/insertion-sort-visualizer/`,title:`Tri par insertion\xA0: visualiseur`}}]})})}));