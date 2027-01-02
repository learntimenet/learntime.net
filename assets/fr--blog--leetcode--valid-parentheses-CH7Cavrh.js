import{j as e,t}from"./LoaderHider-BLLmzri8.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-BRVIPYL5.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`LeetCode 20\xA0: Valid Parentheses, expliqué`,description:`Vérifier que chaque parenthèse d'une chaîne est fermée par le bon type, dans le bon ordre. Découvrez pourquoi une pile est l'outil naturel, avec une solution en Python et les erreurs à éviter.`,date:`2026-12-21`,urlPath:`/fr/blog/leetcode/valid-parentheses/`,html:`<p>Une chaîne ne contient que les caractères <code>( ) [ ] { }</code>. Dites si elle est équilibrée : chaque parenthèse ouvrante est fermée par une parenthèse du même type, et une parenthèse ouverte plus tard est fermée en premier.</p>
<p><code>&quot;{[()]}&quot;</code> est équilibrée. <code>&quot;([)]&quot;</code> ne l&#39;est pas : le <code>[</code> est fermé alors que la <code>(</code> qu&#39;il contient est restée ouverte. <code>&quot;((&quot;</code> non plus : les deux parenthèses ne sont jamais fermées.</p>
<h2 id="l-idee-cle">L&#39;idée clé</h2>
<p>La dernière parenthèse ouverte est la première qui doit être fermée. « Dernier entré, premier sorti », c&#39;est exactement ce que fait une <a href="/fr/visualizers/stack/">pile</a>.</p>
<ul>
<li>Sur une parenthèse ouvrante, empilez-la.</li>
<li>Sur une parenthèse fermante, le sommet de la pile doit être sa partenaire. Dépilez-le ; si ce n&#39;est pas la partenaire, ou si la pile est vide, la chaîne est invalide.</li>
<li>À la fin, la pile doit être vide : une parenthèse ouvrante restée dessus n&#39;a jamais été fermée.</li>
</ul>
<h2 id="la-solution">La solution</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> is_balanced</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(text):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    partner </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">")"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"("</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"]"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"["</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"}"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"{"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    stack </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> []</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> char </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> text:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> char </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> partner:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            if</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> not</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> stack </span><span style="color:#CF222E;--shiki-dark:#FF7B72">or</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> stack.pop() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> partner[char]:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">                return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> False</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        else</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            stack.append(char)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> not</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> stack</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="pas-a-pas">Pas à pas</h2>
<p>Avec <code>&quot;{[()]}&quot;</code> :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Caractère</th>
<th>Action</th>
<th>Pile après</th>
</tr>
</thead>
<tbody><tr>
<td><code>{</code></td>
<td>Empiler</td>
<td><code>{</code></td>
</tr>
<tr>
<td><code>[</code></td>
<td>Empiler</td>
<td><code>{ [</code></td>
</tr>
<tr>
<td><code>(</code></td>
<td>Empiler</td>
<td><code>{ [ (</code></td>
</tr>
<tr>
<td><code>)</code></td>
<td>Dépiler <code>(</code>, correspond</td>
<td><code>{ [</code></td>
</tr>
<tr>
<td><code>]</code></td>
<td>Dépiler <code>[</code>, correspond</td>
<td><code>{</code></td>
</tr>
<tr>
<td><code>}</code></td>
<td>Dépiler <code>{</code>, correspond</td>
<td>vide</td>
</tr>
</tbody></table>
</div>
<p>La pile finit vide, donc la chaîne est équilibrée. Avec <code>&quot;([)]&quot;</code>, le <code>)</code> dépile un <code>[</code>, qui ne correspond pas : invalide.</p>
<h2 id="complexite">Complexité</h2>
<p>Un seul passage sur la chaîne : temps O(n). La pile peut contenir tous les caractères quand ce sont tous des parenthèses ouvrantes : espace supplémentaire O(n).</p>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<ul>
<li><strong>Compter au lieu d&#39;empiler.</strong> Compter chaque type détecte <code>&quot;((&quot;</code> mais pas <code>&quot;([)]&quot;</code>, où chaque compte est équilibré mais l&#39;ordre est faux.</li>
<li><strong>Dépiler une pile vide.</strong> Une chaîne qui commence par <code>)</code> doit renvoyer faux, pas planter : vérifiez la pile avant de dépiler.</li>
<li><strong>Oublier la fin.</strong> <code>&quot;((&quot;</code> ne tombe jamais sur une parenthèse qui ne correspond pas. Seule la vérification finale « la pile est-elle vide ? » le détecte.</li>
</ul>
<h2 id="a-propos-de-ce-probleme">À propos de ce problème</h2>
<p>Il s&#39;agit du <a href="https://leetcode.com/problems/valid-parentheses/">problème LeetCode 20, Valid Parentheses</a>, décrit ici avec nos propres mots, nos propres exemples et notre propre code. Lisez l&#39;énoncé original et soumettez votre solution là-bas. LeetCode est une marque de LeetCode LLC ; Learn Time n&#39;est ni affilié à LeetCode ni approuvé par LeetCode.</p>
`,headings:[{id:`l-idee-cle`,text:`L'idée clé`},{id:`la-solution`,text:`La solution`},{id:`pas-a-pas`,text:`Pas à pas`},{id:`complexite`,text:`Complexité`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`a-propos-de-ce-probleme`,text:`À propos de ce problème`}],parents:[],related:[{title:`LeetCode 1\xA0: Two Sum, expliqué`,description:`Trouver les deux nombres d'une liste dont la somme vaut une cible. De la double boucle évidente à une solution en un seul passage avec une table de hachage, en Python, avec la complexité de chacune.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/two-sum/`},{title:`LeetCode 121\xA0: Best Time to Buy and Sell Stock, expliqué`,description:`Trouver le plus gros bénéfice en achetant une action un jour et en la revendant un jour suivant. Découvrez la solution en un seul passage qui suit le prix le plus bas jusque-là, en Python.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/best-time-to-buy-and-sell-stock/`},{title:`LeetCode 200\xA0: Number of Islands, expliqué`,description:`Compter les îles d'une grille de terre et d'eau. Apprenez à inonder chaque île avec un parcours en profondeur ou en largeur, en Python, et à éviter un débordement de pile sur les grandes grilles.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/number-of-islands/`},{title:`LeetCode 21\xA0: Merge Two Sorted Lists, expliqué`,description:`Fusionner deux listes chaînées triées en une seule liste triée en reliant leurs nœuds. Découvrez l'astuce du nœud factice, avec une solution Python, une trace pas à pas et la complexité.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/merge-two-sorted-lists/`}],relatedPages:[]},learningPaths:[{slug:`java`,name:`Java`,href:`/blog/leetcode/valid-parentheses/`,stepNumber:17,stepCount:29,stageNumber:5,stageTitle:`La pratique avec des exercices`,previous:{href:`/fr/learning-paths/java/two-sum/`,title:`LeetCode 1\xA0: Two Sum, expliqué`},next:{href:`/fr/learning-paths/java/sql-playground/`,title:`Bac à sable SQL`}},{slug:`python`,name:`Python`,href:`/blog/leetcode/valid-parentheses/`,stepNumber:23,stepCount:29,stageNumber:6,stageTitle:`Les algorithmes en Python`,previous:{href:`/fr/learning-paths/python/two-sum/`,title:`LeetCode 1\xA0: Two Sum, expliqué`},next:{href:`/fr/learning-paths/python/group-anagrams/`,title:`LeetCode 49\xA0: Group Anagrams, expliqué`}},{slug:`data-structures-and-algorithms`,name:`les structures de données et les algorithmes`,href:`/blog/leetcode/valid-parentheses/`,stepNumber:15,stepCount:38,stageNumber:4,stageTitle:`Piles, files et listes chaînées`,previous:{href:`/fr/learning-paths/data-structures-and-algorithms/stack-visualizer/`,title:`Pile\xA0: visualiseur`},next:{href:`/fr/learning-paths/data-structures-and-algorithms/queue-visualizer/`,title:`File\xA0: visualiseur`}}]})})}));