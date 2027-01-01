import{j as e,t}from"./LoaderHider-BcqLGNEO.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DIQdBtkE.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`LeetCode 49\xA0: Group Anagrams, expliqué`,description:`Mettre dans le même groupe les mots qui utilisent les mêmes lettres. Découvrez l'idée d'une clé canonique dans une table de hachage, avec les lettres triées ou le compte des lettres, en Python.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/group-anagrams/`,html:`<p>Avec une liste de mots en minuscules, regroupez les anagrammes : les mots faits exactement des mêmes lettres vont dans le même groupe. Les groupes, et les mots à l&#39;intérieur, peuvent venir dans n&#39;importe quel ordre.</p>
<p>Avec <code>[&quot;stop&quot;, &quot;pots&quot;, &quot;rat&quot;, &quot;tops&quot;, &quot;tar&quot;, &quot;art&quot;, &quot;moon&quot;]</code>, la réponse compte trois groupes : <code>[&quot;stop&quot;, &quot;pots&quot;, &quot;tops&quot;]</code>, <code>[&quot;rat&quot;, &quot;tar&quot;, &quot;art&quot;]</code> et <code>[&quot;moon&quot;]</code>.</p>
<h2 id="comparer-toutes-les-paires">Comparer toutes les paires</h2>
<p>Première idée : pour chaque mot pas encore groupé, comparez-le à chaque mot suivant, et prenez ceux qui en sont des anagrammes.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> group_anagrams_slow</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(words):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    groups, used </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [], [</span><span style="color:#0550AE;--shiki-dark:#79C0FF">False</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">*</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(words)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i, word </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> enumerate</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(words):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> used[i]:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            continue</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        group, used[i] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [word], </span><span style="color:#0550AE;--shiki-dark:#79C0FF">True</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> j </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> range</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(words)):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            if</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> not</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> used[j] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">and</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> sorted</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(words[j]) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">==</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> sorted</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(word):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                group.append(words[j])</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                used[j] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> True</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        groups.append(group)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> groups</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Ça marche, mais avec n mots de longueur k, cela compare jusqu&#39;à n² paires, chacune coûtant O(k log k). Avec 10 000 mots, cela fait 50 millions de comparaisons.</p>
<h2 id="l-idee-cle">L&#39;idée clé</h2>
<p>Au lieu de comparer les mots entre eux, donnez à chaque mot une <strong>clé</strong> qui est la même pour toutes ses anagrammes et différente pour tout le reste. Une table de hachage qui associe une clé à une liste de mots les regroupe alors en un seul passage.</p>
<p>Trier les lettres donne une telle clé : <code>&quot;stop&quot;</code>, <code>&quot;pots&quot;</code> et <code>&quot;tops&quot;</code> donnent tous <code>&quot;opst&quot;</code> une fois triés.</p>
<h2 id="la-solution">La solution</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> collections </span><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> defaultdict</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> group_anagrams</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(words):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    groups </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> defaultdict(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">list</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> word </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> words:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        groups[</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">""</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.join(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">sorted</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(word))].append(word)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> list</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(groups.values())</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>defaultdict(list)</code> crée une liste vide la première fois qu&#39;une clé apparaît : pas besoin de vérifier « la clé existe-t-elle déjà ? ».</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Mot</th>
<th>Clé</th>
<th>Groupes après ce mot</th>
</tr>
</thead>
<tbody><tr>
<td><code>stop</code></td>
<td><code>opst</code></td>
<td><code>opst: [stop]</code></td>
</tr>
<tr>
<td><code>pots</code></td>
<td><code>opst</code></td>
<td><code>opst: [stop, pots]</code></td>
</tr>
<tr>
<td><code>rat</code></td>
<td><code>art</code></td>
<td><code>opst: [stop, pots]</code>, <code>art: [rat]</code></td>
</tr>
<tr>
<td><code>tops</code></td>
<td><code>opst</code></td>
<td><code>opst: [stop, pots, tops]</code>, <code>art: …</code></td>
</tr>
<tr>
<td><code>tar</code></td>
<td><code>art</code></td>
<td><code>art: [rat, tar]</code></td>
</tr>
<tr>
<td><code>art</code></td>
<td><code>art</code></td>
<td><code>art: [rat, tar, art]</code></td>
</tr>
<tr>
<td><code>moon</code></td>
<td><code>mnoo</code></td>
<td>trois groupes</td>
</tr>
</tbody></table>
</div>
<h2 id="une-cle-sans-tri">Une clé sans tri</h2>
<p>Trier chaque mot coûte O(k log k). Compter ses lettres coûte O(k) : un tuple de 26 compteurs est lui aussi le même pour toutes les anagrammes.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> group_anagrams_counts</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(words):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    groups </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> defaultdict(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">list</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> word </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> words:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        counts </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">*</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 26</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> letter </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> word:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            counts[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">ord</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(letter) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> ord</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"a"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        groups[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">tuple</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(counts)].append(word)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> list</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(groups.values())</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le tuple est nécessaire, car une liste ne peut pas servir de clé de dictionnaire : elle peut changer, donc elle n&#39;a pas de hash stable.</p>
<h2 id="complexite">Complexité</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Version</th>
<th>Temps</th>
<th>Espace en plus</th>
</tr>
</thead>
<tbody><tr>
<td>Toutes les paires</td>
<td>O(n² · k log k)</td>
<td>O(n)</td>
</tr>
<tr>
<td>Clé triée</td>
<td>O(n · k log k)</td>
<td>O(n · k)</td>
</tr>
<tr>
<td>Clé compte des lettres</td>
<td>O(n · k)</td>
<td>O(n · k)</td>
</tr>
</tbody></table>
</div>
<p>En pratique, la clé triée est souvent aussi rapide en Python, car <code>sorted</code> tourne en C et les mots sont courts. Citez la clé par comptage comme question de suivi : les recruteurs aiment entendre pourquoi elle est en O(n · k).</p>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<ul>
<li><strong>Utiliser une liste comme clé.</strong> <code>groups[counts]</code> lève <code>TypeError: unhashable type: &#39;list&#39;</code>. Convertissez-la avec <code>tuple(counts)</code>.</li>
<li><strong>Utiliser un ensemble de lettres comme clé.</strong> <code>&quot;aab&quot;</code> et <code>&quot;abb&quot;</code> ont le même ensemble, mais ne sont pas des anagrammes.</li>
<li><strong>Trier dans une liste et oublier de la joindre.</strong> <code>sorted(&quot;pots&quot;)</code> est une liste : joignez-la en une chaîne, ou transformez-la en tuple.</li>
<li><strong>Oublier le mot vide.</strong> <code>&quot;&quot;</code> est un mot valide et a son propre groupe ; les deux solutions le gèrent.</li>
</ul>
<h2 id="a-propos-de-ce-probleme">À propos de ce problème</h2>
<p>Il s&#39;agit du <a href="https://leetcode.com/problems/group-anagrams/">problème LeetCode 49, Group Anagrams</a>, décrit ici avec nos propres mots, nos propres exemples et notre propre code. Lisez l&#39;énoncé original et soumettez votre solution là-bas. LeetCode est une marque de LeetCode LLC ; Learn Time n&#39;est ni affilié à LeetCode ni approuvé par LeetCode.</p>
`,headings:[{id:`comparer-toutes-les-paires`,text:`Comparer toutes les paires`},{id:`l-idee-cle`,text:`L'idée clé`},{id:`la-solution`,text:`La solution`},{id:`une-cle-sans-tri`,text:`Une clé sans tri`},{id:`complexite`,text:`Complexité`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`a-propos-de-ce-probleme`,text:`À propos de ce problème`}],parents:[],related:[{title:`LeetCode 53\xA0: Maximum Subarray, expliqué`,description:`Trouver le bloc de nombres consécutifs dont la somme est la plus grande. Découvrez l'algorithme de Kadane, pourquoi il marche, et une solution Python en un seul passage.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/maximum-subarray/`},{title:`LeetCode 70\xA0: Climbing Stairs, expliqué`,description:`Compter les façons de monter n marches, une ou deux à la fois. Voyez pourquoi la réponse suit la suite de Fibonacci, et passez d'une récursion lente à une boucle en espace O(1) en Python.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/climbing-stairs/`},{title:`LeetCode 704\xA0: Binary Search, expliqué`,description:`Trouver un nombre dans une liste triée en coupant l'intervalle en deux à chaque étape. Découvrez la recherche dichotomique classique en Python, sa condition de boucle et les erreurs de décalage d'un à éviter.`,date:`2026-12-18`,urlPath:`/fr/blog/leetcode/binary-search/`},{title:`LeetCode 20\xA0: Valid Parentheses, expliqué`,description:`Vérifier que chaque parenthèse d'une chaîne est fermée par le bon type, dans le bon ordre. Découvrez pourquoi une pile est l'outil naturel, avec une solution en Python et les erreurs à éviter.`,date:`2026-12-21`,urlPath:`/fr/blog/leetcode/valid-parentheses/`}],relatedPages:[]},learningPaths:[{slug:`python`,name:`Python`,href:`/blog/leetcode/group-anagrams/`,stepNumber:23,stepCount:27,stageNumber:6,stageTitle:`Les algorithmes en Python`,previous:{href:`/fr/learning-paths/python/valid-parentheses/`,title:`LeetCode 20\xA0: Valid Parentheses, expliqué`},next:{href:`/fr/learning-paths/python/longest-substring-without-repeating-characters/`,title:`LeetCode 3\xA0: Longest Substring Without Repeating Characters, expliqué`}},{slug:`data-structures-and-algorithms`,name:`les structures de données et les algorithmes`,href:`/blog/leetcode/group-anagrams/`,stepNumber:9,stepCount:37,stageNumber:2,stageTitle:`Tables de hachage et ensembles`,previous:{href:`/fr/learning-paths/data-structures-and-algorithms/valid-anagram/`,title:`LeetCode 242\xA0: Valid Anagram, expliqué`},next:{href:`/fr/learning-paths/data-structures-and-algorithms/python-playground/`,title:`Bac à sable Python`}}]})})}));