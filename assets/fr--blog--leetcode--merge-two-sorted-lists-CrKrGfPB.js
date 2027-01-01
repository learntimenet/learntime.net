import{j as e,t}from"./LoaderHider-VScVRjuA.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DrXvNY3P.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`LeetCode 21\xA0: Merge Two Sorted Lists, expliqué`,description:`Fusionner deux listes chaînées triées en une seule liste triée en reliant leurs nœuds. Découvrez l'astuce du nœud factice, avec une solution Python, une trace pas à pas et la complexité.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/merge-two-sorted-lists/`,html:`<p>Vous recevez les premiers nœuds de deux listes simplement chaînées, chacune triée du plus petit au plus grand. Réunissez-les en une seule liste triée, faite des mêmes nœuds, et renvoyez son premier nœud.</p>
<p>Fusionner <code>1 → 4 → 9</code> et <code>2 → 3 → 10</code> donne <code>1 → 2 → 3 → 4 → 9 → 10</code>.</p>
<h2 id="l-idee-cle">L&#39;idée clé</h2>
<p>La plus petite valeur restante est toujours en tête de l&#39;une des deux listes. Comparez les deux têtes, prenez le nœud le plus petit, et avancez dans cette liste. Quand une liste est épuisée, le reste de l&#39;autre est déjà trié : rattachez-le tel quel.</p>
<p>C&#39;est l&#39;étape de fusion du <a href="/fr/visualizers/merge-sort/">tri fusion</a>, sur des listes chaînées.</p>
<p>Le <strong>nœud factice</strong> (dummy head) évite un cas particulier pour le premier nœud : commencez par un faux nœud, ajoutez les nœuds après lui, et renvoyez ce qui le suit.</p>
<h2 id="la-solution">La solution</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> Node</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    def</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> __init__</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(self, value, next</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF">None</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">):</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.value </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> value</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.next </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> next</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> merge</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(first, second):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    dummy </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Node(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    tail </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> dummy</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    while</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> first </span><span style="color:#CF222E;--shiki-dark:#FF7B72">and</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> second:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> first.value </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> second.value:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            tail.next, first </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> first, first.next</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        else</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            tail.next, second </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> second, second.next</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        tail </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> tail.next</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    tail.next </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> first </span><span style="color:#CF222E;--shiki-dark:#FF7B72">or</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> second</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> dummy.next</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="pas-a-pas">Pas à pas</h2>
<p>Avec <code>1 → 4 → 9</code> et <code>2 → 3 → 10</code> :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Têtes comparées</th>
<th>Prend</th>
<th>Fusionné jusque-là</th>
</tr>
</thead>
<tbody><tr>
<td>1 et 2</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>4 et 2</td>
<td>2</td>
<td>1, 2</td>
</tr>
<tr>
<td>4 et 3</td>
<td>3</td>
<td>1, 2, 3</td>
</tr>
<tr>
<td>4 et 10</td>
<td>4</td>
<td>1, 2, 3, 4</td>
</tr>
<tr>
<td>9 et 10</td>
<td>9</td>
<td>1, 2, 3, 4, 9</td>
</tr>
<tr>
<td>(la première est finie)</td>
<td>10</td>
<td>1, 2, 3, 4, 9, 10</td>
</tr>
</tbody></table>
</div>
<h2 id="complexite">Complexité</h2>
<p>Chaque étape place un nœud : un temps en O(n + m) pour des listes de n et m nœuds. Aucun nouveau nœud n&#39;est créé à part le nœud factice : un espace en plus en O(1).</p>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<ul>
<li><strong>Copier les valeurs dans de nouveaux nœuds.</strong> Cela marche, mais utilise O(n + m) de mémoire dont le problème n&#39;a pas besoin : reliez les nœuds que vous avez.</li>
<li><strong>Perdre le reste.</strong> S&#39;arrêter quand une liste se termine sans rattacher l&#39;autre fait perdre des nœuds.</li>
<li><strong>Utiliser <code>&lt;</code> au lieu de <code>&lt;=</code>.</strong> Les deux donnent une liste triée, mais <code>&lt;=</code> garde les valeurs égales dans leur ordre d&#39;origine, ce qui rend la fusion stable.</li>
</ul>
<h2 id="a-propos-de-ce-probleme">À propos de ce problème</h2>
<p>Il s&#39;agit du <a href="https://leetcode.com/problems/merge-two-sorted-lists/">problème LeetCode 21, Merge Two Sorted Lists</a>, décrit ici avec nos propres mots, nos propres exemples et notre propre code. Lisez l&#39;énoncé original et soumettez votre solution là-bas. LeetCode est une marque de LeetCode LLC ; Learn Time n&#39;est ni affilié à LeetCode ni approuvé par LeetCode.</p>
`,headings:[{id:`l-idee-cle`,text:`L'idée clé`},{id:`la-solution`,text:`La solution`},{id:`pas-a-pas`,text:`Pas à pas`},{id:`complexite`,text:`Complexité`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`a-propos-de-ce-probleme`,text:`À propos de ce problème`}],parents:[],related:[{title:`LeetCode 217\xA0: Contains Duplicate, expliqué`,description:`Savoir si un nombre apparaît deux fois dans une liste. Comparez la vérification de toutes les paires, le tri et un ensemble (hash set), en Python, et voyez pourquoi l'ensemble gagne.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/contains-duplicate/`},{title:`LeetCode 238\xA0: Product of Array Except Self, expliqué`,description:`Pour chaque position, multiplier tous les autres nombres, sans division et en temps linéaire. Découvrez l'astuce des produits préfixes et suffixes, en Python, pas à pas.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/product-of-array-except-self/`},{title:`LeetCode 242\xA0: Valid Anagram, expliqué`,description:`Savoir si deux mots utilisent exactement les mêmes lettres. Comparez le tri et le comptage des lettres, en Python, et voyez lequel choisir et pourquoi.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/valid-anagram/`},{title:`LeetCode 3\xA0: Longest Substring Without Repeating Characters, expliqué`,description:`Trouver la plus longue suite de caractères sans répétition. Découvrez la technique de la fenêtre glissante avec une table de hachage, en Python, avec une trace pas à pas.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/longest-substring-without-repeating-characters/`}],relatedPages:[]},learningPaths:[{slug:`data-structures-and-algorithms`,name:`les structures de données et les algorithmes`,href:`/blog/leetcode/merge-two-sorted-lists/`,stepNumber:19,stepCount:37,stageNumber:4,stageTitle:`Piles, files et listes chaînées`,previous:{href:`/fr/learning-paths/data-structures-and-algorithms/reverse-linked-list-visualizer/`,title:`Inverser une liste chaînée\xA0: visualiseur`},next:{href:`/fr/learning-paths/data-structures-and-algorithms/binary-search-visualizer/`,title:`Recherche dichotomique\xA0: visualiseur`}}]})})}));