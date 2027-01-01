import{j as e,t}from"./LoaderHider-VScVRjuA.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DrXvNY3P.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`LeetCode 1\xA0: Two Sum, expliqué`,description:`Trouver les deux nombres d'une liste dont la somme vaut une cible. De la double boucle évidente à une solution en un seul passage avec une table de hachage, en Python, avec la complexité de chacune.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/two-sum/`,html:`<p>Vous recevez une liste de nombres entiers et une cible. Exactement une paire de nombres de la liste a pour somme la cible : renvoyez leurs deux positions. Vous ne pouvez pas utiliser deux fois la même position.</p>
<p>Avec les prix <code>[30, 12, 45, 8]</code> et un budget de <code>53</code>, la réponse est <code>[2, 3]</code> : 45 et 8 font 53.</p>
<h2 id="force-brute">Force brute</h2>
<p>Essayez toutes les paires : pour chaque nombre, regardez chaque nombre qui le suit.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> two_sum_slow</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(numbers, target):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> range</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(numbers)):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> j </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> range</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(numbers)):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> numbers[i] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> numbers[j] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">==</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> target:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">                return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [i, j]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Ça marche, mais avec 10 000 nombres, cela fait environ 50 millions de paires. Le temps grandit avec le carré de la taille de la liste : O(n²).</p>
<h2 id="l-idee-cle">L&#39;idée clé</h2>
<p>Quand vous êtes sur un nombre, vous savez déjà quel nombre le compléterait : <code>target - number</code>. La question devient « ai-je déjà vu ce nombre ? », et une table de hachage (un <code>dict</code> en Python) y répond en temps constant, en moyenne.</p>
<p>Parcourez donc la liste une seule fois. Pour chaque nombre, cherchez son complément dans la table. S&#39;il y est, c&#39;est fini. Sinon, retenez le nombre et sa position, et passez au suivant.</p>
<h2 id="la-solution">La solution</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> two_sum</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(numbers, target):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    seen </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {}  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># nombre -> sa position</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i, number </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> enumerate</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(numbers):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        complement </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> target </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> number</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> complement </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> seen:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [seen[complement], i]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        seen[number] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="pas-a-pas">Pas à pas</h2>
<p>Avec <code>[30, 12, 45, 8]</code> et une cible de <code>53</code> :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Position</th>
<th>Nombre</th>
<th>Complément</th>
<th>Dans <code>seen</code>\xA0?</th>
<th><code>seen</code> après</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>30</td>
<td>23</td>
<td>Non</td>
<td>{30: 0}</td>
</tr>
<tr>
<td>1</td>
<td>12</td>
<td>41</td>
<td>Non</td>
<td>{30: 0, 12: 1}</td>
</tr>
<tr>
<td>2</td>
<td>45</td>
<td>8</td>
<td>Non</td>
<td>{30: 0, 12: 1, 45: 2}</td>
</tr>
<tr>
<td>3</td>
<td>8</td>
<td>45</td>
<td>Oui, en 2</td>
<td>Renvoie <code>[2, 3]</code></td>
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
<td>Double boucle</td>
<td>O(n²)</td>
<td>O(1)</td>
</tr>
<tr>
<td>Table en un passage</td>
<td>O(n)</td>
<td>O(n)</td>
</tr>
</tbody></table>
</div>
<p>Vous échangez de la mémoire contre de la vitesse : la table peut contenir jusqu&#39;à n nombres.</p>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<ul>
<li><strong>Enregistrer avant de vérifier.</strong> Si vous mettez d&#39;abord le nombre dans la table, une cible de 10 avec un 5 dans la liste associerait le 5 à lui-même.</li>
<li><strong>Trier la liste.</strong> Trier puis utiliser deux pointeurs marche aussi, en O(n log n), mais le tri perd les positions d&#39;origine, que le problème demande.</li>
<li><strong>Les doublons.</strong> Avec <code>[4, 4]</code> et une cible de 8, l&#39;ordre « vérifier puis enregistrer » donne <code>[0, 1]</code>, ce qui est juste.</li>
</ul>
<h2 id="a-propos-de-ce-probleme">À propos de ce problème</h2>
<p>Il s&#39;agit du <a href="https://leetcode.com/problems/two-sum/">problème LeetCode 1, Two Sum</a>, décrit ici avec nos propres mots, nos propres exemples et notre propre code. Lisez l&#39;énoncé original et soumettez votre solution là-bas. LeetCode est une marque de LeetCode LLC ; Learn Time n&#39;est ni affilié à LeetCode ni approuvé par LeetCode.</p>
`,headings:[{id:`force-brute`,text:`Force brute`},{id:`l-idee-cle`,text:`L'idée clé`},{id:`la-solution`,text:`La solution`},{id:`pas-a-pas`,text:`Pas à pas`},{id:`complexite`,text:`Complexité`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`a-propos-de-ce-probleme`,text:`À propos de ce problème`}],parents:[],related:[{title:`LeetCode 121\xA0: Best Time to Buy and Sell Stock, expliqué`,description:`Trouver le plus gros bénéfice en achetant une action un jour et en la revendant un jour suivant. Découvrez la solution en un seul passage qui suit le prix le plus bas jusque-là, en Python.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/best-time-to-buy-and-sell-stock/`},{title:`LeetCode 200\xA0: Number of Islands, expliqué`,description:`Compter les îles d'une grille de terre et d'eau. Apprenez à inonder chaque île avec un parcours en profondeur ou en largeur, en Python, et à éviter un débordement de pile sur les grandes grilles.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/number-of-islands/`},{title:`LeetCode 21\xA0: Merge Two Sorted Lists, expliqué`,description:`Fusionner deux listes chaînées triées en une seule liste triée en reliant leurs nœuds. Découvrez l'astuce du nœud factice, avec une solution Python, une trace pas à pas et la complexité.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/merge-two-sorted-lists/`},{title:`LeetCode 217\xA0: Contains Duplicate, expliqué`,description:`Savoir si un nombre apparaît deux fois dans une liste. Comparez la vérification de toutes les paires, le tri et un ensemble (hash set), en Python, et voyez pourquoi l'ensemble gagne.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/contains-duplicate/`}],relatedPages:[]},learningPaths:[{slug:`java`,name:`Java`,href:`/blog/leetcode/two-sum/`,stepNumber:16,stepCount:29,stageNumber:5,stageTitle:`La pratique avec des exercices`,previous:{href:`/fr/learning-paths/java/big-o-notation-explained/`,title:`La notation Big O expliquée, avec des exemples`},next:{href:`/fr/learning-paths/java/valid-parentheses/`,title:`LeetCode 20\xA0: Valid Parentheses, expliqué`}},{slug:`python`,name:`Python`,href:`/blog/leetcode/two-sum/`,stepNumber:21,stepCount:27,stageNumber:6,stageTitle:`Les algorithmes en Python`,previous:{href:`/fr/learning-paths/python/big-o-notation-explained/`,title:`La notation Big O expliquée, avec des exemples`},next:{href:`/fr/learning-paths/python/valid-parentheses/`,title:`LeetCode 20\xA0: Valid Parentheses, expliqué`}},{slug:`data-structures-and-algorithms`,name:`les structures de données et les algorithmes`,href:`/blog/leetcode/two-sum/`,stepNumber:7,stepCount:37,stageNumber:2,stageTitle:`Tables de hachage et ensembles`,previous:{href:`/fr/learning-paths/data-structures-and-algorithms/contains-duplicate/`,title:`LeetCode 217\xA0: Contains Duplicate, expliqué`},next:{href:`/fr/learning-paths/data-structures-and-algorithms/valid-anagram/`,title:`LeetCode 242\xA0: Valid Anagram, expliqué`}}]})})}));