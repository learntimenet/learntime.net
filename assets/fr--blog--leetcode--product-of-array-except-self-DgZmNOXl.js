import{j as e,t}from"./LoaderHider-2tAVcjwp.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-CdJxj3hM.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`LeetCode 238\xA0: Product of Array Except Self, expliqué`,description:`Pour chaque position, multiplier tous les autres nombres, sans division et en temps linéaire. Découvrez l'astuce des produits préfixes et suffixes, en Python, pas à pas.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/product-of-array-except-self/`,html:`<p>Avec une liste d&#39;entiers, construisez une nouvelle liste où chaque position contient le produit de tous les <em>autres</em> nombres. Vous n&#39;avez pas le droit d&#39;utiliser la division, et la solution doit tourner en temps O(n).</p>
<p>Pour <code>[2, 5, 3, 4]</code>, la réponse est <code>[60, 24, 40, 30]</code> : la position 0 vaut <code>5 × 3 × 4 = 60</code>, la position 1 vaut <code>2 × 3 × 4 = 24</code>, et ainsi de suite.</p>
<h2 id="pourquoi-ne-pas-diviser">Pourquoi ne pas diviser ?</h2>
<p>Tout multiplier (<code>120</code>) puis diviser par chaque nombre donne <code>[60, 24, 40, 30]</code>. Mais cela casse avec des zéros : pour <code>[3, 0, 2, -1]</code>, le total vaut <code>0</code>, et vous ne pouvez pas diviser par le <code>0</code>. De toute façon, le problème interdit la division.</p>
<h2 id="verifier-toutes-les-paires">Vérifier toutes les paires</h2>
<p>La méthode directe multiplie tous les autres nombres pour chaque position :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> product_except_self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(nums):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    answer </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> []</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> range</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(nums)):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        product </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> j, x </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> enumerate</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(nums):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> j </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                product </span><span style="color:#CF222E;--shiki-dark:#FF7B72">*=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> x</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        answer.append(product)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> answer</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>C&#39;est du O(n²) : trop lent pour de longues listes.</p>
<h2 id="l-idee-cle">L&#39;idée clé</h2>
<p>Le produit de tout sauf la position <code>i</code>, c&#39;est :</p>
<blockquote>
<p>(produit de tout ce qui est à <strong>gauche</strong> de <code>i</code>) × (produit de tout ce qui est à <strong>droite</strong> de <code>i</code>)</p>
</blockquote>
<p>Pour <code>[2, 5, 3, 4]</code> en position 2 (le <code>3</code>) : à gauche, <code>2 × 5 = 10</code>, à droite, <code>4</code>, et <code>10 × 4 = 40</code>.</p>
<p>Vous pouvez calculer tous les produits de gauche en un passage depuis le début, et tous les produits de droite en un passage depuis la fin.</p>
<h2 id="la-solution">La solution</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> product_except_self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(nums):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(nums)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    answer </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">*</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> n</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    left </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> range</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        answer[i] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> left        </span><span style="color:#6E7781;--shiki-dark:#8B949E"># produit de nums[0..i-1]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        left </span><span style="color:#CF222E;--shiki-dark:#FF7B72">*=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> nums[i]</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    right </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> range</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        answer[i] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">*=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> right      </span><span style="color:#6E7781;--shiki-dark:#8B949E"># fois le produit de nums[i+1..]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        right </span><span style="color:#CF222E;--shiki-dark:#FF7B72">*=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> nums[i]</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> answer</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="pas-a-pas">Pas à pas</h2>
<p>Avec <code>[2, 5, 3, 4]</code> :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>i</th>
<th>Après le passage de gauche</th>
<th>Produit de droite</th>
<th>Réponse finale</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>1</td>
<td>5 × 3 × 4 = 60</td>
<td>60</td>
</tr>
<tr>
<td>1</td>
<td>2</td>
<td>3 × 4 = 12</td>
<td>24</td>
</tr>
<tr>
<td>2</td>
<td>2 × 5 = 10</td>
<td>4</td>
<td>40</td>
</tr>
<tr>
<td>3</td>
<td>2 × 5 × 3 = 30</td>
<td>1</td>
<td>30</td>
</tr>
</tbody></table>
</div>
<p>Les zéros ne demandent aucun cas particulier : <code>[3, 0, 2, -1]</code> donne <code>[0, -6, 0, 0]</code>, car seule la position du zéro a un produit sans lui.</p>
<h2 id="complexite">Complexité</h2>
<ul>
<li><strong>Temps :</strong> O(n), deux passages sur la liste.</li>
<li><strong>Espace :</strong> O(1) en plus, sans compter la liste de réponse : les produits de gauche et de droite sont de simples nombres.</li>
</ul>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<ul>
<li><strong>Garder des listes de gauche et de droite séparées.</strong> Cela marche et c&#39;est plus simple à expliquer au début, mais cela utilise O(n) de mémoire en plus. Mentionnez-le, puis réutilisez la liste de réponse.</li>
<li><strong>Le décalage d&#39;un dans le passage de gauche.</strong> Écrivez <code>answer[i]</code> <em>avant</em> de multiplier <code>left</code> par <code>nums[i]</code>, pour que la position <code>i</code> ne s&#39;inclue jamais elle-même.</li>
<li><strong>Le dépassement d&#39;entier.</strong> Les entiers de Python ne débordent pas, mais en Java ou en C++, une longue liste de grands nombres peut déborder. Dites-le en entretien.</li>
</ul>
<h2 id="a-propos-de-ce-probleme">À propos de ce problème</h2>
<p>Il s&#39;agit du <a href="https://leetcode.com/problems/product-of-array-except-self/">problème LeetCode 238, Product of Array Except Self</a>, décrit ici avec nos propres mots, nos propres exemples et notre propre code. Lisez l&#39;énoncé original et soumettez votre solution là-bas. LeetCode est une marque de LeetCode LLC ; Learn Time n&#39;est ni affilié à LeetCode ni approuvé par LeetCode.</p>
`,headings:[{id:`pourquoi-ne-pas-diviser`,text:`Pourquoi ne pas diviser ?`},{id:`verifier-toutes-les-paires`,text:`Vérifier toutes les paires`},{id:`l-idee-cle`,text:`L'idée clé`},{id:`la-solution`,text:`La solution`},{id:`pas-a-pas`,text:`Pas à pas`},{id:`complexite`,text:`Complexité`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`a-propos-de-ce-probleme`,text:`À propos de ce problème`}],parents:[],related:[{title:`LeetCode 242\xA0: Valid Anagram, expliqué`,description:`Savoir si deux mots utilisent exactement les mêmes lettres. Comparez le tri et le comptage des lettres, en Python, et voyez lequel choisir et pourquoi.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/valid-anagram/`},{title:`LeetCode 3\xA0: Longest Substring Without Repeating Characters, expliqué`,description:`Trouver la plus longue suite de caractères sans répétition. Découvrez la technique de la fenêtre glissante avec une table de hachage, en Python, avec une trace pas à pas.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/longest-substring-without-repeating-characters/`},{title:`LeetCode 49\xA0: Group Anagrams, expliqué`,description:`Mettre dans le même groupe les mots qui utilisent les mêmes lettres. Découvrez l'idée d'une clé canonique dans une table de hachage, avec les lettres triées ou le compte des lettres, en Python.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/group-anagrams/`},{title:`LeetCode 53\xA0: Maximum Subarray, expliqué`,description:`Trouver le bloc de nombres consécutifs dont la somme est la plus grande. Découvrez l'algorithme de Kadane, pourquoi il marche, et une solution Python en un seul passage.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/maximum-subarray/`}],relatedPages:[]},learningPaths:[{slug:`data-structures-and-algorithms`,name:`les structures de données et les algorithmes`,href:`/blog/leetcode/product-of-array-except-self/`,stepNumber:4,stepCount:37,stageNumber:1,stageTitle:`Big O et les tableaux`,previous:{href:`/fr/learning-paths/data-structures-and-algorithms/best-time-to-buy-and-sell-stock/`,title:`LeetCode 121\xA0: Best Time to Buy and Sell Stock, expliqué`},next:{href:`/fr/learning-paths/data-structures-and-algorithms/how-hashmap-works-in-java/`,title:`Comment fonctionne HashMap en Java\xA0: buckets, hachage, redimensionnement et arbres`}}]})})}));