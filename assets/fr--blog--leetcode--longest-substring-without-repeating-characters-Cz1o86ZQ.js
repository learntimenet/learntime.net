import{j as e,t}from"./LoaderHider-DtKCpcmp.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CocQyDOo.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`LeetCode 3\xA0: Longest Substring Without Repeating Characters, expliqué`,description:`Trouver la plus longue suite de caractères sans répétition. Découvrez la technique de la fenêtre glissante avec une table de hachage, en Python, avec une trace pas à pas.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/longest-substring-without-repeating-characters/`,html:`<p>Dans une chaîne, trouvez la plus longue suite de caractères consécutifs où aucun caractère n&#39;apparaît deux fois, et renvoyez sa longueur.</p>
<p>Dans <code>&quot;tmmzuxt&quot;</code>, la plus longue suite de ce type est <code>&quot;mzuxt&quot;</code> : 5 caractères. Dans <code>&quot;aaaa&quot;</code>, c&#39;est <code>&quot;a&quot;</code> : 1.</p>
<h2 id="force-brute">Force brute</h2>
<p>Vérifiez chaque sous-chaîne à la recherche de répétitions : il y a O(n²) sous-chaînes, et vérifier chacune prend jusqu&#39;à O(n) de plus. Bien trop lent pour de longues chaînes.</p>
<h2 id="l-idee-cle">L&#39;idée clé</h2>
<p>Utilisez une <strong>fenêtre glissante</strong> (sliding window) : deux positions, <code>start</code> et la position courante, qui encadrent une suite sans répétition.</p>
<ul>
<li>Avancez le bord droit d&#39;un caractère à la fois.</li>
<li>Si le nouveau caractère apparaît déjà <strong>dans</strong> la fenêtre, faites glisser <code>start</code> juste après sa position précédente.</li>
<li>Après chaque étape, la fenêtre n&#39;a aucune répétition : comparez sa longueur avec la meilleure.</li>
</ul>
<p>Une table qui associe chaque caractère à la dernière position où vous l&#39;avez vu indique où déplacer <code>start</code>, en un seul saut.</p>
<h2 id="la-solution">La solution</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> longest_unique</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(text):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    last_seen </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {}</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    start </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> best </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i, char </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> enumerate</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(text):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> last_seen.get(char, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">>=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> start:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            start </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> last_seen[char] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        last_seen[char] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        best </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> max</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(best, i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> start </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> best</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="pas-a-pas">Pas à pas</h2>
<p>Avec <code>&quot;tmmzuxt&quot;</code> :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>i</th>
<th>Caractère</th>
<th>Déjà vu dans la fenêtre\xA0?</th>
<th>start</th>
<th>Fenêtre</th>
<th>Meilleur</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>t</td>
<td>Non</td>
<td>0</td>
<td>t</td>
<td>1</td>
</tr>
<tr>
<td>1</td>
<td>m</td>
<td>Non</td>
<td>0</td>
<td>tm</td>
<td>2</td>
</tr>
<tr>
<td>2</td>
<td>m</td>
<td>Oui, en 1</td>
<td>2</td>
<td>m</td>
<td>2</td>
</tr>
<tr>
<td>3</td>
<td>z</td>
<td>Non</td>
<td>2</td>
<td>mz</td>
<td>2</td>
</tr>
<tr>
<td>4</td>
<td>u</td>
<td>Non</td>
<td>2</td>
<td>mzu</td>
<td>3</td>
</tr>
<tr>
<td>5</td>
<td>x</td>
<td>Non</td>
<td>2</td>
<td>mzux</td>
<td>4</td>
</tr>
<tr>
<td>6</td>
<td>t</td>
<td>En 0, avant start</td>
<td>2</td>
<td>mzuxt</td>
<td>5</td>
</tr>
</tbody></table>
</div>
<p>Le dernier <code>t</code> a été vu en position 0, hors de la fenêtre : la fenêtre ne bouge donc pas. C&#39;est le cas que l&#39;on rate souvent.</p>
<h2 id="complexite">Complexité</h2>
<p>Chaque caractère est visité une fois : un temps en O(n). La table contient au plus une entrée par caractère distinct : un espace en O(k).</p>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<ul>
<li><strong>Faire reculer <code>start</code>.</strong> Sans la vérification <code>&gt;= start</code>, le dernier <code>t</code> ci-dessus ramènerait <code>start</code> à 1 et casserait la fenêtre.</li>
<li><strong>Utiliser un ensemble et retirer les caractères un par un.</strong> Cela marche aussi, avec une boucle <code>while</code> qui retire des caractères par la gauche, mais la table saute directement au bon endroit.</li>
<li><strong>Le décalage d&#39;un.</strong> La fenêtre de <code>start</code> à <code>i</code> contient <code>i - start + 1</code> caractères.</li>
</ul>
<h2 id="a-propos-de-ce-probleme">À propos de ce problème</h2>
<p>Il s&#39;agit du <a href="https://leetcode.com/problems/longest-substring-without-repeating-characters/">problème LeetCode 3, Longest Substring Without Repeating Characters</a>, décrit ici avec nos propres mots, nos propres exemples et notre propre code. Lisez l&#39;énoncé original et soumettez votre solution là-bas. LeetCode est une marque de LeetCode LLC ; Learn Time n&#39;est ni affilié à LeetCode ni approuvé par LeetCode.</p>
`,headings:[{id:`force-brute`,text:`Force brute`},{id:`l-idee-cle`,text:`L'idée clé`},{id:`la-solution`,text:`La solution`},{id:`pas-a-pas`,text:`Pas à pas`},{id:`complexite`,text:`Complexité`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`a-propos-de-ce-probleme`,text:`À propos de ce problème`}],parents:[],related:[{title:`LeetCode 49\xA0: Group Anagrams, expliqué`,description:`Mettre dans le même groupe les mots qui utilisent les mêmes lettres. Découvrez l'idée d'une clé canonique dans une table de hachage, avec les lettres triées ou le compte des lettres, en Python.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/group-anagrams/`},{title:`LeetCode 53\xA0: Maximum Subarray, expliqué`,description:`Trouver le bloc de nombres consécutifs dont la somme est la plus grande. Découvrez l'algorithme de Kadane, pourquoi il marche, et une solution Python en un seul passage.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/maximum-subarray/`},{title:`LeetCode 70\xA0: Climbing Stairs, expliqué`,description:`Compter les façons de monter n marches, une ou deux à la fois. Voyez pourquoi la réponse suit la suite de Fibonacci, et passez d'une récursion lente à une boucle en espace O(1) en Python.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/climbing-stairs/`},{title:`LeetCode 704\xA0: Binary Search, expliqué`,description:`Trouver un nombre dans une liste triée en coupant l'intervalle en deux à chaque étape. Découvrez la recherche dichotomique classique en Python, sa condition de boucle et les erreurs de décalage d'un à éviter.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/binary-search/`}],relatedPages:[]},learningPaths:[{slug:`python`,name:`Python`,href:`/blog/leetcode/longest-substring-without-repeating-characters/`,stepNumber:25,stepCount:29,stageNumber:6,stageTitle:`Les algorithmes en Python`,previous:{href:`/fr/learning-paths/python/group-anagrams/`,title:`LeetCode 49\xA0: Group Anagrams, expliqué`},next:{href:`/fr/learning-paths/python/python-interview-questions/`,title:`Questions d'entretien Python`}},{slug:`data-structures-and-algorithms`,name:`les structures de données et les algorithmes`,href:`/blog/leetcode/longest-substring-without-repeating-characters/`,stepNumber:12,stepCount:38,stageNumber:3,stageTitle:`Deux pointeurs et fenêtre glissante`,previous:{href:`/fr/learning-paths/data-structures-and-algorithms/the-two-pointers-technique-explained-with-examples/`,title:`La technique des deux pointeurs, expliquée avec des exemples`},next:{href:`/fr/learning-paths/data-structures-and-algorithms/maximum-subarray/`,title:`LeetCode 53\xA0: Maximum Subarray, expliqué`}}]})})}));