import{j as e,t}from"./LoaderHider-D6mFFCH-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-Dvl7sJTW.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`LeetCode 53\xA0: Maximum Subarray, expliqué`,description:`Trouver le bloc de nombres consécutifs dont la somme est la plus grande. Découvrez l'algorithme de Kadane, pourquoi il marche, et une solution Python en un seul passage.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/maximum-subarray/`,html:`<p>Vous recevez une liste de nombres entiers, dont certains négatifs. Trouvez le bloc consécutif, d&#39;au moins un nombre, dont la somme est la plus grande, et renvoyez cette somme.</p>
<p>Avec des gains et des pertes quotidiens <code>[3, -5, 4, -1, 2, 6, -7, 3]</code>, le meilleur bloc est <code>[4, -1, 2, 6]</code> : sa somme vaut 11.</p>
<h2 id="force-brute">Force brute</h2>
<p>Chaque bloc a un début et une fin : essayez-les tous et gardez la meilleure somme. Cela fait O(n²) blocs, même en additionnant chacun au fur et à mesure que vous l&#39;étendez.</p>
<h2 id="l-idee-cle">L&#39;idée clé</h2>
<p>Parcourez la liste et demandez-vous, à chaque nombre : le meilleur bloc qui <strong>se termine ici</strong> inclut-il ce qui précède, ou repart-il de zéro ?</p>
<ul>
<li>Si la meilleure somme qui se termine au nombre précédent est positive, l&#39;ajouter aide : étendez le bloc.</li>
<li>Si elle est nulle ou négative, elle ne fait que tirer la somme vers le bas : commencez un nouveau bloc à ce nombre.</li>
</ul>
<p>La réponse est la meilleure de ces sommes « qui se terminent ici ». C&#39;est l&#39;algorithme de Kadane, un petit cas de programmation dynamique.</p>
<h2 id="la-solution">La solution</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> max_subarray</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(numbers):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    best </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> current </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> numbers[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> number </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> numbers[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:]:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        current </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> max</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(number, current </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> number)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        best </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> max</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(best, current)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> best</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="pas-a-pas">Pas à pas</h2>
<p>Avec <code>[3, -5, 4, -1, 2, 6, -7, 3]</code> :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Nombre</th>
<th>Meilleur qui se termine ici</th>
<th>Meilleur jusque-là</th>
</tr>
</thead>
<tbody><tr>
<td>3</td>
<td>3</td>
<td>3</td>
</tr>
<tr>
<td>−5</td>
<td>max(−5, −2) = −2</td>
<td>3</td>
</tr>
<tr>
<td>4</td>
<td>max(4, 2) = 4</td>
<td>4</td>
</tr>
<tr>
<td>−1</td>
<td>max(−1, 3) = 3</td>
<td>4</td>
</tr>
<tr>
<td>2</td>
<td>max(2, 5) = 5</td>
<td>5</td>
</tr>
<tr>
<td>6</td>
<td>max(6, 11) = 11</td>
<td>11</td>
</tr>
<tr>
<td>−7</td>
<td>max(−7, 4) = 4</td>
<td>11</td>
</tr>
<tr>
<td>3</td>
<td>max(3, 7) = 7</td>
<td>11</td>
</tr>
</tbody></table>
</div>
<h2 id="complexite">Complexité</h2>
<p>Un seul passage : un temps en O(n), et deux variables : un espace en plus en O(1).</p>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<ul>
<li><strong>Démarrer à 0.</strong> Avec <code>[-4, -2, -9]</code>, démarrer <code>best</code> à 0 renvoie 0, mais le bloc doit contenir un nombre : la réponse est −2. Partez du premier nombre.</li>
<li><strong>Remettre à zéro trop tôt.</strong> Remettre <code>current</code> à 0 dès qu&#39;il est négatif marche, mais seulement si <code>best</code> est mis à jour avant la remise à zéro ; <code>max(number, current + number)</code> évite la question.</li>
<li><strong>Renvoyer le bloc.</strong> Le problème demande la somme. Si vous avez aussi besoin du bloc, retenez où <code>current</code> a recommencé pour la dernière fois.</li>
</ul>
<h2 id="a-propos-de-ce-probleme">À propos de ce problème</h2>
<p>Il s&#39;agit du <a href="https://leetcode.com/problems/maximum-subarray/">problème LeetCode 53, Maximum Subarray</a>, décrit ici avec nos propres mots, nos propres exemples et notre propre code. Lisez l&#39;énoncé original et soumettez votre solution là-bas. LeetCode est une marque de LeetCode LLC ; Learn Time n&#39;est ni affilié à LeetCode ni approuvé par LeetCode.</p>
`,headings:[{id:`force-brute`,text:`Force brute`},{id:`l-idee-cle`,text:`L'idée clé`},{id:`la-solution`,text:`La solution`},{id:`pas-a-pas`,text:`Pas à pas`},{id:`complexite`,text:`Complexité`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`a-propos-de-ce-probleme`,text:`À propos de ce problème`}],parents:[],related:[{title:`LeetCode 70\xA0: Climbing Stairs, expliqué`,description:`Compter les façons de monter n marches, une ou deux à la fois. Voyez pourquoi la réponse suit la suite de Fibonacci, et passez d'une récursion lente à une boucle en espace O(1) en Python.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/climbing-stairs/`},{title:`LeetCode 704\xA0: Binary Search, expliqué`,description:`Trouver un nombre dans une liste triée en coupant l'intervalle en deux à chaque étape. Découvrez la recherche dichotomique classique en Python, sa condition de boucle et les erreurs de décalage d'un à éviter.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/binary-search/`},{title:`LeetCode 20\xA0: Valid Parentheses, expliqué`,description:`Vérifier que chaque parenthèse d'une chaîne est fermée par le bon type, dans le bon ordre. Découvrez pourquoi une pile est l'outil naturel, avec une solution en Python et les erreurs à éviter.`,date:`2026-12-21`,urlPath:`/fr/blog/leetcode/valid-parentheses/`},{title:`LeetCode 1\xA0: Two Sum, expliqué`,description:`Trouver les deux nombres d'une liste dont la somme vaut une cible. De la double boucle évidente à une solution en un seul passage avec une table de hachage, en Python, avec la complexité de chacune.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/two-sum/`}],relatedPages:[]},learningPaths:[{slug:`data-structures-and-algorithms`,name:`les structures de données et les algorithmes`,href:`/blog/leetcode/maximum-subarray/`,stepNumber:13,stepCount:37,stageNumber:3,stageTitle:`Deux pointeurs et fenêtre glissante`,previous:{href:`/fr/learning-paths/data-structures-and-algorithms/longest-substring-without-repeating-characters/`,title:`LeetCode 3\xA0: Longest Substring Without Repeating Characters, expliqué`},next:{href:`/fr/learning-paths/data-structures-and-algorithms/stack-visualizer/`,title:`Pile\xA0: visualiseur`}}]})})}));