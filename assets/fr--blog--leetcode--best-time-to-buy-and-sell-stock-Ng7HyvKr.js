import{j as e,t}from"./LoaderHider-iuDbayVh.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C4qTSGRl.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`LeetCode 121\xA0: Best Time to Buy and Sell Stock, expliqué`,description:`Trouver le plus gros bénéfice en achetant une action un jour et en la revendant un jour suivant. Découvrez la solution en un seul passage qui suit le prix le plus bas jusque-là, en Python.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/best-time-to-buy-and-sell-stock/`,html:`<p>Vous recevez le prix d&#39;une action pour chaque jour, dans l&#39;ordre. Achetez une fois et revendez une fois, un jour suivant, pour faire le plus gros bénéfice. Si aucune opération ne rapporte, la réponse est 0.</p>
<p>Avec les prix <code>[9, 4, 7, 3, 8, 5]</code>, achetez à 3 et revendez à 8 : le bénéfice est de 5. Acheter à 4 et revendre à 8 donne aussi 4, ce qui est moins.</p>
<h2 id="force-brute">Force brute</h2>
<p>Essayez chaque jour d&#39;achat avec chaque jour de vente suivant : O(n²) paires. Avec un an de prix à la minute, c&#39;est beaucoup trop.</p>
<h2 id="l-idee-cle">L&#39;idée clé</h2>
<p>Si vous vendez aujourd&#39;hui, le meilleur jour pour avoir acheté est le jour le moins cher jusque-là. Parcourez donc les prix une seule fois, en gardant deux nombres :</p>
<ul>
<li>le prix le plus bas vu jusque-là,</li>
<li>le meilleur bénéfice vu jusque-là.</li>
</ul>
<p>Chaque jour, le bénéfice d&#39;une vente aujourd&#39;hui vaut <code>price - lowest</code>. Gardez-le s&#39;il bat le meilleur, puis mettez à jour le prix le plus bas.</p>
<h2 id="la-solution">La solution</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> max_profit</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(prices):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    lowest </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> float</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"inf"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    best </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> prices:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        best </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> max</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(best, price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> lowest)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        lowest </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> min</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(lowest, price)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> best</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="pas-a-pas">Pas à pas</h2>
<p>Avec <code>[9, 4, 7, 3, 8, 5]</code> :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Jour</th>
<th>Prix</th>
<th>Bénéfice si vente ce jour</th>
<th>Meilleur</th>
<th>Plus bas après</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>9</td>
<td>(rien d&#39;acheté)</td>
<td>0</td>
<td>9</td>
</tr>
<tr>
<td>2</td>
<td>4</td>
<td>4 − 9 = −5</td>
<td>0</td>
<td>4</td>
</tr>
<tr>
<td>3</td>
<td>7</td>
<td>7 − 4 = 3</td>
<td>3</td>
<td>4</td>
</tr>
<tr>
<td>4</td>
<td>3</td>
<td>3 − 4 = −1</td>
<td>3</td>
<td>3</td>
</tr>
<tr>
<td>5</td>
<td>8</td>
<td>8 − 3 = 5</td>
<td>5</td>
<td>3</td>
</tr>
<tr>
<td>6</td>
<td>5</td>
<td>5 − 3 = 2</td>
<td>5</td>
<td>3</td>
</tr>
</tbody></table>
</div>
<h2 id="complexite">Complexité</h2>
<p>Un seul passage : un temps en O(n), et deux variables : un espace en plus en O(1).</p>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<ul>
<li><strong>Prendre le prix le plus bas et le plus haut.</strong> Dans <code>[9, 1, 2]</code>, le prix le plus haut, 9, vient avant le plus bas, 1 : vous ne pouvez pas vendre avant d&#39;acheter. La réponse ici est 1, pas 8.</li>
<li><strong>Mettre à jour le prix le plus bas en premier.</strong> Vendre le jour de l&#39;achat compte alors comme une opération. Cela donne quand même un bénéfice de 0 ici, mais cela masque l&#39;ordre que le problème impose.</li>
<li><strong>Renvoyer un nombre négatif.</strong> Quand les prix ne font que baisser, ne rien faire vaut mieux qu&#39;une perte : démarrez <code>best</code> à 0.</li>
</ul>
<h2 id="a-propos-de-ce-probleme">À propos de ce problème</h2>
<p>Il s&#39;agit du <a href="https://leetcode.com/problems/best-time-to-buy-and-sell-stock/">problème LeetCode 121, Best Time to Buy and Sell Stock</a>, décrit ici avec nos propres mots, nos propres exemples et notre propre code. Lisez l&#39;énoncé original et soumettez votre solution là-bas. LeetCode est une marque de LeetCode LLC ; Learn Time n&#39;est ni affilié à LeetCode ni approuvé par LeetCode.</p>
`,headings:[{id:`force-brute`,text:`Force brute`},{id:`l-idee-cle`,text:`L'idée clé`},{id:`la-solution`,text:`La solution`},{id:`pas-a-pas`,text:`Pas à pas`},{id:`complexite`,text:`Complexité`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`a-propos-de-ce-probleme`,text:`À propos de ce problème`}],parents:[],related:[{title:`LeetCode 200\xA0: Number of Islands, expliqué`,description:`Compter les îles d'une grille de terre et d'eau. Apprenez à inonder chaque île avec un parcours en profondeur ou en largeur, en Python, et à éviter un débordement de pile sur les grandes grilles.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/number-of-islands/`},{title:`LeetCode 21\xA0: Merge Two Sorted Lists, expliqué`,description:`Fusionner deux listes chaînées triées en une seule liste triée en reliant leurs nœuds. Découvrez l'astuce du nœud factice, avec une solution Python, une trace pas à pas et la complexité.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/merge-two-sorted-lists/`},{title:`LeetCode 217\xA0: Contains Duplicate, expliqué`,description:`Savoir si un nombre apparaît deux fois dans une liste. Comparez la vérification de toutes les paires, le tri et un ensemble (hash set), en Python, et voyez pourquoi l'ensemble gagne.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/contains-duplicate/`},{title:`LeetCode 238\xA0: Product of Array Except Self, expliqué`,description:`Pour chaque position, multiplier tous les autres nombres, sans division et en temps linéaire. Découvrez l'astuce des produits préfixes et suffixes, en Python, pas à pas.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/product-of-array-except-self/`}],relatedPages:[]},learningPaths:[{slug:`data-structures-and-algorithms`,name:`les structures de données et les algorithmes`,href:`/blog/leetcode/best-time-to-buy-and-sell-stock/`,stepNumber:3,stepCount:37,stageNumber:1,stageTitle:`Big O et les tableaux`,previous:{href:`/fr/learning-paths/data-structures-and-algorithms/arrays-explained-memory-indexes-and-what-each-operation-costs/`,title:`Les tableaux expliqués\xA0: mémoire, index et coût de chaque opération`},next:{href:`/fr/learning-paths/data-structures-and-algorithms/product-of-array-except-self/`,title:`LeetCode 238\xA0: Product of Array Except Self, expliqué`}}]})})}));