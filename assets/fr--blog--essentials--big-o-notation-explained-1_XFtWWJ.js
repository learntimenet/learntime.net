import{A as e,t}from"./LoaderHider-DmUubmjU.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-6386Ms-i.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`La notation Big O expliquée, avec des exemples`,description:`Comprenez la notation Big O simplement. Voyez O(1), O(log n), O(n), O(n log n), O(n²) et O(2ⁿ) avec des exemples en JavaScript, un tableau récapitulatif et des visualiseurs à regarder.`,date:`2026-12-17`,urlPath:`/fr/blog/essentials/big-o-notation-explained/`,html:`<p>Vous avez écrit deux fonctions qui font le même travail. Les deux passent les tests. Laquelle est la meilleure ?</p>
<p>Sur dix éléments, impossible de le dire. Sur dix millions, l&#39;une termine en un clin d&#39;œil et l&#39;autre semble ne jamais finir. La <strong>notation Big O</strong> (« grand O ») est la façon dont les développeurs parlent de cette différence, avant qu&#39;elle ne pose problème en production ou en entretien.</p>
<p>Ce guide l&#39;explique avec des mots simples, de courts exemples en JavaScript et des visualiseurs que vous pouvez suivre pas à pas.</p>
<h2 id="ce-que-mesure-big-o">Ce que mesure Big O</h2>
<p>Big O décrit <strong>comment le travail augmente quand l&#39;entrée augmente</strong>. Il ne dit pas combien de millisecondes prend une fonction : cela dépend de la machine, du langage et des données. Il donne la <em>forme</em> de la croissance.</p>
<p>Disons que <code>n</code> est la taille de l&#39;entrée, par exemple la longueur d&#39;un tableau.</p>
<ul>
<li>Si le travail reste le même quand <code>n</code> double, la fonction est en <strong>O(1)</strong>.</li>
<li>Si le travail double quand <code>n</code> double, elle est en <strong>O(n)</strong>.</li>
<li>Si le travail est multiplié par quatre quand <code>n</code> double, elle est en <strong>O(n²)</strong>.</li>
</ul>
<p>Deux règles rendent tout cela simple :</p>
<ol>
<li><strong>Oubliez les constantes.</strong> Une boucle qui tourne <code>2n + 10</code> fois est en O(n). Quand <code>n</code> vaut un million, le <code>+ 10</code> et le <code>2</code> ne changent rien à l&#39;histoire.</li>
<li><strong>Gardez le terme le plus grand.</strong> <code>n² + n</code> est en O(n²). Quand <code>n</code> est grand, <code>n²</code> est tellement plus grand que <code>n</code> ne compte plus.</li>
</ol>
<blockquote>
<p>Big O décrit en général le <strong>pire cas</strong> : le plus lent qu&#39;un algorithme puisse être pour une entrée de taille <code>n</code>. C&#39;est la promesse sur laquelle vous pouvez compter.</p>
</blockquote>
<h2 id="o-1-temps-constant">O(1) : temps constant</h2>
<p>Le travail ne dépend pas de la taille de l&#39;entrée. Lire un élément d&#39;un tableau par son indice, ou une valeur d&#39;une <code>Map</code> par sa clé, prend le même temps avec 10 éléments ou 10 millions.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> first</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">items</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> items[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">];</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> ages</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Map</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">([</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"ada"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">36</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">],</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"alan"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">41</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">],</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">]);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">ages.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">get</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"alan"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// O(1) en moyenne</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Empiler et dépiler sur une <a href="/fr/visualizers/stack/">pile</a> est aussi en O(1) : vous ne touchez que le sommet.</p>
<h2 id="o-log-n-temps-logarithmique">O(log n) : temps logarithmique</h2>
<p>Le travail augmente d&#39;une étape chaque fois que l&#39;entrée <strong>double</strong>. Cela arrive quand chaque étape élimine la moitié de ce qui reste.</p>
<p>L&#39;exemple classique est la <a href="/fr/visualizers/binary-search/">recherche dichotomique</a> dans un tableau trié : regardez le milieu, puis ne gardez que la moitié qui peut contenir la valeur.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> binarySearch</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">sorted</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">target</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  let</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> low </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  let</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> high </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> sorted.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> -</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  while</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (low </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> high) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> middle</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Math.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">floor</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">((low </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> high) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">/</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (sorted[middle] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">===</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> target) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> middle;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (sorted[middle] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> target) low </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> middle </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    else</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> high </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> middle </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> -</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Sur un million d&#39;éléments, cela fait au plus environ <strong>20 étapes</strong>. Sur un milliard, environ 30. C&#39;est pourquoi O(log n) semble presque aussi rapide que O(1).</p>
<h2 id="o-n-temps-lineaire">O(n) : temps linéaire</h2>
<p>Le travail augmente au même rythme que l&#39;entrée. Vous regardez chaque élément une fois, ou un nombre fixe de fois.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> sum</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">numbers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  let</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> total </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> number</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> of</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> numbers) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    total </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> number;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> total;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Trouver la plus grande valeur, compter des mots ou chercher dans un tableau <strong>non trié</strong> sont tous en O(n) : dans le pire cas, l&#39;élément recherché est le dernier.</p>
<h2 id="o-n-log-n-temps-quasi-lineaire">O(n log n) : temps quasi linéaire</h2>
<p>C&#39;est le coût des algorithmes de tri rapides et généraux. Le <a href="/fr/visualizers/merge-sort/">tri fusion</a> coupe le tableau en deux encore et encore (c&#39;est la partie <code>log n</code>), puis fusionne chaque niveau (c&#39;est la partie <code>n</code>).</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> mergeSort</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">items</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (items.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> &#x3C;=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> items;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> middle</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Math.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">floor</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(items.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> /</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> left</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> mergeSort</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(items.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">slice</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, middle));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> right</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> mergeSort</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(items.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">slice</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(middle));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> merged</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [];</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  let</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  let</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> j </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  while</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> left.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> &#x26;&#x26;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> j </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> right.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    merged.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">push</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(left[i] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> right[j] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">?</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> left[i</span><span style="color:#CF222E;--shiki-dark:#FF7B72">++</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> right[j</span><span style="color:#CF222E;--shiki-dark:#FF7B72">++</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#CF222E;--shiki-dark:#FF7B72">...</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">merged, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">...</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">left.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">slice</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(i), </span><span style="color:#CF222E;--shiki-dark:#FF7B72">...</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">right.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">slice</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(j)];</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>Array.prototype.sort</code> est aussi en O(n log n) dans les moteurs JavaScript modernes. Retenez que <strong>l&#39;on ne peut pas trier plus vite qu&#39;en O(n log n)</strong> en comparant les éléments.</p>
<h2 id="o-n-temps-quadratique">O(n²) : temps quadratique</h2>
<p>Le travail augmente comme le carré de l&#39;entrée. Il vient en général d&#39;une <strong>boucle dans une boucle</strong> sur les mêmes données.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> hasDuplicate</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">items</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">let</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> items.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i</span><span style="color:#CF222E;--shiki-dark:#FF7B72">++</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">let</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> j </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; j </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> items.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; j</span><span style="color:#CF222E;--shiki-dark:#FF7B72">++</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">      if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (items[i] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">===</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> items[j]) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> true</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> false</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Avec 1 000 éléments, cela fait environ un demi-million de comparaisons. Avec 100 000 éléments, environ <strong>5 milliards</strong>. Les tris simples comme le <a href="/fr/visualizers/bubble-sort/">tri à bulles</a>, le <a href="/fr/visualizers/selection-sort/">tri par sélection</a> et le <a href="/fr/visualizers/insertion-sort/">tri par insertion</a> sont en O(n²) : regardez combien d&#39;échanges ils demandent comparés au tri fusion.</p>
<p>La bonne nouvelle : un <code>Set</code> fait passer cet exemple en O(n), car vérifier un <code>Set</code> est en O(1) en moyenne.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> hasDuplicate</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">items</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> seen</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> item</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> of</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> items) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (seen.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">has</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(item)) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> true</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    seen.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(item);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> false</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Cet échange, <strong>un peu plus de mémoire contre beaucoup moins de temps</strong>, est l&#39;une des réponses les plus courantes en entretien technique.</p>
<h2 id="o-2-temps-exponentiel">O(2ⁿ) : temps exponentiel</h2>
<p>Le travail <strong>double</strong> chaque fois que l&#39;entrée grandit d&#39;un. On le voit quand une fonction s&#39;appelle deux fois à chaque étape, sans retenir ses résultats.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> fibonacci</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">n</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> n;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> fibonacci</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> fibonacci</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>fibonacci(30)</code> fait plus d&#39;un million d&#39;appels. <code>fibonacci(50)</code> en ferait des milliards de milliards. Retenir les résultats déjà calculés, ce qu&#39;on appelle la <strong>mémoïsation</strong>, le ramène à O(n) :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> fibonacci</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">n</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">memo</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Map</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> n;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (memo.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">has</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n)) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> memo.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">get</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> value</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> fibonacci</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, memo) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> fibonacci</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, memo);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  memo.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n, value);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> value;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="comment-elles-se-comparent">Comment elles se comparent</h2>
<p>Le nombre approximatif d&#39;étapes de chaque classe quand <code>n</code> augmente :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>n</th>
<th>O(1)</th>
<th>O(log n)</th>
<th>O(n)</th>
<th>O(n log n)</th>
<th>O(n²)</th>
<th>O(2ⁿ)</th>
</tr>
</thead>
<tbody><tr>
<td>10</td>
<td>1</td>
<td>3</td>
<td>10</td>
<td>33</td>
<td>100</td>
<td>1 024</td>
</tr>
<tr>
<td>100</td>
<td>1</td>
<td>7</td>
<td>100</td>
<td>664</td>
<td>10 000</td>
<td>31 chiffres</td>
</tr>
<tr>
<td>1 000</td>
<td>1</td>
<td>10</td>
<td>1 000</td>
<td>9 966</td>
<td>1 000 000</td>
<td>302 chiffres</td>
</tr>
<tr>
<td>1 000 000</td>
<td>1</td>
<td>20</td>
<td>1 000 000</td>
<td>19 931 569</td>
<td>10¹²</td>
<td>beaucoup trop</td>
</tr>
</tbody></table>
</div>
<p>Si un ordinateur fait environ un milliard d&#39;étapes simples par seconde, O(n²) sur un million d&#39;éléments prend <strong>environ 17 minutes</strong>. O(n log n) prend <strong>0,02 seconde</strong>.</p>
<h2 id="la-complexite-en-espace">La complexité en espace</h2>
<p>Big O fonctionne aussi pour la mémoire. La <strong>complexité en espace</strong> compte la mémoire supplémentaire dont une fonction a besoin quand l&#39;entrée grandit, sans compter l&#39;entrée elle-même.</p>
<ul>
<li><code>sum</code> ci-dessus garde un seul nombre : <strong>O(1)</strong> en espace.</li>
<li>La version de <code>hasDuplicate</code> avec un <code>Set</code> peut stocker chaque élément : <strong>O(n)</strong> en espace.</li>
<li>Le tri fusion crée de nouveaux tableaux pendant la fusion : <strong>O(n)</strong> en espace.</li>
<li>Une fonction récursive utilise aussi de la mémoire pour chaque appel encore en attente : une récursion profonde de <code>n</code> niveaux est en O(n) en espace.</li>
</ul>
<h2 id="aide-memoire-des-operations-courantes">Aide-mémoire des opérations courantes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Opération</th>
<th>Temps</th>
</tr>
</thead>
<tbody><tr>
<td>Lire <code>array[i]</code></td>
<td>O(1)</td>
</tr>
<tr>
<td><code>push</code> et <code>pop</code> à la fin d&#39;un tableau</td>
<td>O(1)</td>
</tr>
<tr>
<td><code>shift</code> et <code>unshift</code> au début</td>
<td>O(n)</td>
</tr>
<tr>
<td><code>includes</code>, <code>indexOf</code>, <code>find</code> sur un tableau</td>
<td>O(n)</td>
</tr>
<tr>
<td><code>get</code>, <code>set</code>, <code>has</code> sur une <code>Map</code> ou un <code>Set</code></td>
<td>O(1)</td>
</tr>
<tr>
<td>Trier un tableau</td>
<td>O(n log n)</td>
</tr>
<tr>
<td>Recherche dichotomique dans un tableau trié</td>
<td>O(log n)</td>
</tr>
<tr>
<td>Insérer dans un <a href="/fr/visualizers/binary-heap/">tas binaire</a></td>
<td>O(log n)</td>
</tr>
<tr>
<td><a href="/fr/visualizers/breadth-first-search/">Parcours en largeur</a> d&#39;un graphe</td>
<td>O(V + E)</td>
</tr>
</tbody></table>
</div>
<p><code>V</code> et <code>E</code> sont le nombre de sommets et d&#39;arêtes : les algorithmes de graphes ont souvent plus d&#39;une taille d&#39;entrée.</p>
<h2 id="comment-trouver-le-big-o-de-votre-code">Comment trouver le Big O de votre code</h2>
<ol>
<li><strong>Trouvez l&#39;entrée</strong> et appelez sa taille <code>n</code>.</li>
<li><strong>Comptez les boucles.</strong> Une boucle sur l&#39;entrée est en O(n). Une boucle dans une boucle est en O(n²). Une boucle qui divise par deux ce qui reste est en O(log n).</li>
<li><strong>Regardez dans chaque ligne.</strong> <code>items.includes(x)</code> dans une boucle est une seconde boucle cachée : l&#39;ensemble est en O(n²).</li>
<li><strong>Additionnez les étapes qui se suivent, multipliez celles qui s&#39;imbriquent.</strong> Une boucle suivie d&#39;une autre boucle est en O(n + n), donc O(n). Une boucle dans une boucle est en O(n × n).</li>
<li><strong>Oubliez les constantes et gardez le terme le plus grand.</strong></li>
</ol>
<h2 id="les-erreurs-courantes">Les erreurs courantes</h2>
<ul>
<li><strong>Croire que O(1) veut dire rapide.</strong> Cela veut dire que le temps n&#39;augmente pas. Une étape constante qui prend une seconde reste en O(1).</li>
<li><strong>Oublier les méthodes intégrées.</strong> <code>slice</code>, <code>includes</code>, <code>indexOf</code> et l&#39;opérateur de décomposition parcourent tous le tableau.</li>
<li><strong>Optimiser trop tôt.</strong> Pour 50 éléments, O(n²) convient très bien. Écrivez d&#39;abord du code clair, et cherchez une meilleure complexité quand <code>n</code> peut devenir grand.</li>
<li><strong>Ignorer le cas moyen.</strong> Le <a href="/fr/visualizers/quick-sort/">tri rapide</a> est en O(n²) dans le pire cas, mais en O(n log n) en moyenne, et souvent le plus rapide en pratique.</li>
</ul>
<h2 id="s-entrainer">S&#39;entraîner</h2>
<p>La meilleure façon de retenir Big O est de le voir en action :</p>
<ul>
<li>Ouvrez les <a href="/fr/visualizers/">visualiseurs</a> et lancez le tri à bulles et le tri fusion sur les mêmes valeurs. Comptez les étapes.</li>
<li>Essayez les <a href="/fr/interview/algorithms/">questions d&#39;entretien sur les structures de données et les algorithmes</a> pour vous tester, de junior à senior.</li>
<li>Faites un <a href="/fr/quiz/">quiz</a> pour vérifier ce que vous savez.</li>
</ul>
<p>Dès que vous vous demandez <em>« que se passe-t-il quand cette liste devient 1 000 fois plus grande ? »</em>, vous pensez en Big O.</p>
`,headings:[{id:`ce-que-mesure-big-o`,text:`Ce que mesure Big O`},{id:`o-1-temps-constant`,text:`O(1) : temps constant`},{id:`o-log-n-temps-logarithmique`,text:`O(log n) : temps logarithmique`},{id:`o-n-temps-lineaire`,text:`O(n) : temps linéaire`},{id:`o-n-log-n-temps-quasi-lineaire`,text:`O(n log n) : temps quasi linéaire`},{id:`o-n-temps-quadratique`,text:`O(n²) : temps quadratique`},{id:`o-2-temps-exponentiel`,text:`O(2ⁿ) : temps exponentiel`},{id:`comment-elles-se-comparent`,text:`Comment elles se comparent`},{id:`la-complexite-en-espace`,text:`La complexité en espace`},{id:`aide-memoire-des-operations-courantes`,text:`Aide-mémoire des opérations courantes`},{id:`comment-trouver-le-big-o-de-votre-code`,text:`Comment trouver le Big O de votre code`},{id:`les-erreurs-courantes`,text:`Les erreurs courantes`},{id:`s-entrainer`,text:`S'entraîner`}],parents:[],related:[{title:`Comprendre les permissions des fichiers Linux, de chmod 755 à 644`,description:`Comment fonctionnent les permissions des fichiers sous Linux, expliqué simplement : lire rwxr-xr-x dans ls -l, le propriétaire, le groupe et les autres, ce que lecture, écriture et exécution veulent dire pour un fichier et un dossier, chmod avec des chiffres (755, 644, 600) et des lettres (u+x), chown, umask et les bits spéciaux.`,date:`2026-12-22`,urlPath:`/fr/blog/essentials/linux-file-permissions-explained/`},{title:`Processus ou thread, la différence expliquée simplement`,description:`La différence entre un processus et un thread en termes simples : ce que chacun possède, ce que les threads partagent, comment les voir avec ps et /proc, les changements de contexte, les race conditions, et quand utiliser des processus ou des threads.`,date:`2026-12-22`,urlPath:`/fr/blog/essentials/processes-vs-threads/`},{title:`12 projets web concrets pour maîtriser HTML, CSS et JavaScript`,description:`Construisez et déployez 12 applications web concrètes : liste de tâches, application météo, lecteur audio, générateur de QR code et bien d'autres. Parfait pour votre portfolio, avec le code source complet !`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/12-practical-web-projects-using-html-css-and-javascript/`},{title:`Claude Certified Associate (Foundations)\xA0: guide de révision`,description:`Ce que couvre l'examen Claude Certified Associate – Foundations, domaine par domaine, avec les notions à connaître, des conseils pour l'examen, un plan de révision et un examen blanc gratuit pour vérifier que vous êtes prêt.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/claude-certified-associate-foundations-study-guide/`}],relatedPages:[]},learningPaths:[{slug:`javascript`,name:`JavaScript`,href:`/blog/essentials/big-o-notation-explained/`,stepNumber:29,stepCount:30,stageNumber:8,stageTitle:`La préparation aux entretiens`,previous:{href:`/fr/learning-paths/javascript/nodejs-interview-questions/`,title:`Questions d'entretien Node.js`},next:{href:`/fr/learning-paths/javascript/algorithms-interview-questions/`,title:`Questions d'entretien Structures de données et algorithmes`}},{slug:`java`,name:`Java`,href:`/blog/essentials/big-o-notation-explained/`,stepNumber:15,stepCount:29,stageNumber:5,stageTitle:`La pratique avec des exercices`,previous:{href:`/fr/learning-paths/java/git-playground/`,title:`Bac à sable Git`},next:{href:`/fr/learning-paths/java/two-sum/`,title:`LeetCode 1\xA0: Two Sum, expliqué`}},{slug:`python`,name:`Python`,href:`/blog/essentials/big-o-notation-explained/`,stepNumber:20,stepCount:27,stageNumber:6,stageTitle:`Les algorithmes en Python`,previous:{href:`/fr/learning-paths/python/sql-playground/`,title:`Bac à sable SQL`},next:{href:`/fr/learning-paths/python/two-sum/`,title:`LeetCode 1\xA0: Two Sum, expliqué`}}]})})}));