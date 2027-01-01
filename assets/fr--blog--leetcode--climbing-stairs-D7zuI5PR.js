import{j as e,t}from"./LoaderHider-PPFAj34h.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BtvtG2Xr.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`LeetCode 70\xA0: Climbing Stairs, expliqué`,description:`Compter les façons de monter n marches, une ou deux à la fois. Voyez pourquoi la réponse suit la suite de Fibonacci, et passez d'une récursion lente à une boucle en espace O(1) en Python.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/climbing-stairs/`,html:`<p>Un escalier a n marches. À chaque fois, vous montez une marche ou deux. De combien de façons différentes pouvez-vous arriver en haut ?</p>
<p>Avec 4 marches, il y a 5 façons : 1+1+1+1, 1+1+2, 1+2+1, 2+1+1 et 2+2.</p>
<h2 id="l-idee-cle">L&#39;idée clé</h2>
<p>Pensez à votre <strong>dernier</strong> mouvement. Pour être sur la marche n, vous venez soit de la marche n − 1 (une marche), soit de la marche n − 2 (deux marches). Donc :</p>
<p>façons(n) = façons(n − 1) + façons(n − 2)</p>
<p>avec façons(1) = 1 et façons(2) = 2. C&#39;est la suite de Fibonacci, décalée d&#39;un cran.</p>
<h2 id="la-recursion-simple-est-trop-lente">La récursion simple est trop lente</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> climb_slow</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> n</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> climb_slow(n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> climb_slow(n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Elle calcule les mêmes valeurs encore et encore : <code>climb_slow(40)</code> fait des centaines de millions d&#39;appels. Son temps grandit de façon exponentielle.</p>
<h2 id="la-solution">La solution</h2>
<p>Chaque valeur n&#39;a besoin que des deux précédentes : construisez-les donc de bas en haut, en ne gardant que ces deux-là.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> climb</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> n</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    before, last </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#6E7781;--shiki-dark:#8B949E">  # façons(1), façons(2)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> _ </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> range</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">3</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        before, last </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> last, before </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> last</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> last</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="pas-a-pas">Pas à pas</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Marches</th>
<th>Façons</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>2</td>
</tr>
<tr>
<td>3</td>
<td>1 + 2 = 3</td>
</tr>
<tr>
<td>4</td>
<td>2 + 3 = 5</td>
</tr>
<tr>
<td>5</td>
<td>3 + 5 = 8</td>
</tr>
<tr>
<td>6</td>
<td>5 + 8 = 13</td>
</tr>
</tbody></table>
</div>
<h2 id="complexite">Complexité</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Solution</th>
<th>Temps</th>
<th>Espace en plus</th>
</tr>
</thead>
<tbody><tr>
<td>Récursion simple</td>
<td>O(2ⁿ)</td>
<td>O(n)</td>
</tr>
<tr>
<td>Récursion avec un cache</td>
<td>O(n)</td>
<td>O(n)</td>
</tr>
<tr>
<td>De bas en haut, deux variables</td>
<td>O(n)</td>
<td>O(1)</td>
</tr>
</tbody></table>
</div>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<ul>
<li><strong>De mauvais cas de base.</strong> façons(2) vaut 2 (1+1 ou 2), pas 1.</li>
<li><strong>Compter des combinaisons au lieu d&#39;ordres.</strong> 1+2 et 2+1 sont deux façons différentes : l&#39;ordre des pas compte ici.</li>
<li><strong>Les grands nombres dans d&#39;autres langages.</strong> Le total grandit vite : façons(45) dépasse le milliard. En Java ou en C, vérifiez le type d&#39;entier pour un n plus grand.</li>
</ul>
<h2 id="a-propos-de-ce-probleme">À propos de ce problème</h2>
<p>Il s&#39;agit du <a href="https://leetcode.com/problems/climbing-stairs/">problème LeetCode 70, Climbing Stairs</a>, décrit ici avec nos propres mots, nos propres exemples et notre propre code. Lisez l&#39;énoncé original et soumettez votre solution là-bas. LeetCode est une marque de LeetCode LLC ; Learn Time n&#39;est ni affilié à LeetCode ni approuvé par LeetCode.</p>
`,headings:[{id:`l-idee-cle`,text:`L'idée clé`},{id:`la-recursion-simple-est-trop-lente`,text:`La récursion simple est trop lente`},{id:`la-solution`,text:`La solution`},{id:`pas-a-pas`,text:`Pas à pas`},{id:`complexite`,text:`Complexité`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`a-propos-de-ce-probleme`,text:`À propos de ce problème`}],parents:[],related:[{title:`LeetCode 704\xA0: Binary Search, expliqué`,description:`Trouver un nombre dans une liste triée en coupant l'intervalle en deux à chaque étape. Découvrez la recherche dichotomique classique en Python, sa condition de boucle et les erreurs de décalage d'un à éviter.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/binary-search/`},{title:`LeetCode 20\xA0: Valid Parentheses, expliqué`,description:`Vérifier que chaque parenthèse d'une chaîne est fermée par le bon type, dans le bon ordre. Découvrez pourquoi une pile est l'outil naturel, avec une solution en Python et les erreurs à éviter.`,date:`2026-12-21`,urlPath:`/fr/blog/leetcode/valid-parentheses/`},{title:`LeetCode 1\xA0: Two Sum, expliqué`,description:`Trouver les deux nombres d'une liste dont la somme vaut une cible. De la double boucle évidente à une solution en un seul passage avec une table de hachage, en Python, avec la complexité de chacune.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/two-sum/`},{title:`LeetCode 121\xA0: Best Time to Buy and Sell Stock, expliqué`,description:`Trouver le plus gros bénéfice en achetant une action un jour et en la revendant un jour suivant. Découvrez la solution en un seul passage qui suit le prix le plus bas jusque-là, en Python.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/best-time-to-buy-and-sell-stock/`}],relatedPages:[]},learningPaths:[{slug:`data-structures-and-algorithms`,name:`les structures de données et les algorithmes`,href:`/blog/leetcode/climbing-stairs/`,stepNumber:34,stepCount:37,stageNumber:8,stageTitle:`Programmation dynamique et entretiens`,previous:{href:`/fr/learning-paths/data-structures-and-algorithms/dijkstra-visualizer/`,title:`Plus courts chemins de Dijkstra\xA0: visualiseur`},next:{href:`/fr/learning-paths/data-structures-and-algorithms/dynamic-programming-for-beginners-memoization-and-tables/`,title:`La programmation dynamique pour débutants\xA0: mémoïsation et tableaux`}}]})})}));