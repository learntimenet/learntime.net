import{j as e,t}from"./LoaderHider-h-aMd2nE.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BDtRJUDo.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Big O Notation Explained, With Examples`,description:`Learn Big O notation the simple way. See O(1), O(log n), O(n), O(n log n), O(n²) and O(2ⁿ) with JavaScript examples, a cheat sheet table, and visualizers you can watch.`,date:`2026-11-11`,urlPath:`/blog/essentials/big-o-notation-explained/`,html:`<p>You wrote two functions that do the same job. Both pass the tests. Which one is better?</p>
<p>On ten items, you can&#39;t tell. On ten million, one finishes in a blink and the other never seems to end. <strong>Big O notation</strong> is how developers talk about that difference, before it hurts in production or in an interview.</p>
<p>This guide explains it with plain words, short JavaScript examples, and visualizers you can watch step by step.</p>
<h2 id="what-big-o-measures">What Big O Measures</h2>
<p>Big O describes <strong>how the work grows when the input grows</strong>. It does not tell you how many milliseconds a function takes: that depends on the machine, the language and the data. It tells you the <em>shape</em> of the growth.</p>
<p>Say <code>n</code> is the size of the input, like the length of an array.</p>
<ul>
<li>If the work stays the same when <code>n</code> doubles, the function is <strong>O(1)</strong>.</li>
<li>If the work doubles when <code>n</code> doubles, it is <strong>O(n)</strong>.</li>
<li>If the work is multiplied by four when <code>n</code> doubles, it is <strong>O(n²)</strong>.</li>
</ul>
<p>Two rules make this simple:</p>
<ol>
<li><strong>Drop the constants.</strong> A loop that runs <code>2n + 10</code> times is O(n). When <code>n</code> is a million, the <code>+ 10</code> and the <code>2</code> don&#39;t change the story.</li>
<li><strong>Keep the biggest term.</strong> <code>n² + n</code> is O(n²). When <code>n</code> is large, <code>n²</code> is so much bigger that <code>n</code> doesn&#39;t matter.</li>
</ol>
<blockquote>
<p>Big O usually describes the <strong>worst case</strong>: the slowest an algorithm can be for an input of size <code>n</code>. That is the promise you can rely on.</p>
</blockquote>
<h2 id="o-1-constant-time">O(1): Constant Time</h2>
<p>The work doesn&#39;t depend on the size of the input. Reading an array item by its index, or a value in a <code>Map</code> by its key, takes the same time with 10 items or 10 million.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> first</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">items</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> items[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">];</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> ages</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Map</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">([</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"ada"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">36</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">],</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"alan"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">41</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">],</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">]);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">ages.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">get</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"alan"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// O(1) on average</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Pushing to and popping from a <a href="/visualizers/stack/">stack</a> is O(1) too: you only touch the top.</p>
<h2 id="o-log-n-logarithmic-time">O(log n): Logarithmic Time</h2>
<p>The work grows by one step each time the input <strong>doubles</strong>. This happens when each step throws away half of what is left.</p>
<p>The classic example is <a href="/visualizers/binary-search/">binary search</a> in a sorted array: look at the middle, then keep only the half that can hold the value.</p>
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
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>On a million items, that is at most about <strong>20 steps</strong>. On a billion, about 30. That is why O(log n) feels almost as fast as O(1).</p>
<h2 id="o-n-linear-time">O(n): Linear Time</h2>
<p>The work grows at the same pace as the input. You look at each item once, or a fixed number of times.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> sum</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">numbers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  let</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> total </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> number</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> of</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> numbers) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    total </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> number;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> total;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Finding the largest value, counting words, or searching an <strong>unsorted</strong> array are all O(n): in the worst case, the item you want is the last one.</p>
<h2 id="o-n-log-n-linearithmic-time">O(n log n): Linearithmic Time</h2>
<p>This is the cost of the fast, general sorting algorithms. <a href="/visualizers/merge-sort/">Merge sort</a> splits the array in half again and again (that is the <code>log n</code> part), then merges every level back together (that is the <code>n</code> part).</p>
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
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>Array.prototype.sort</code> in modern JavaScript engines is O(n log n) as well. As a rule of thumb, <strong>you can&#39;t sort faster than O(n log n)</strong> by comparing items.</p>
<h2 id="o-n-quadratic-time">O(n²): Quadratic Time</h2>
<p>The work grows with the square of the input. It usually comes from a <strong>loop inside a loop</strong> over the same data.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> hasDuplicate</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">items</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">let</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> items.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i</span><span style="color:#CF222E;--shiki-dark:#FF7B72">++</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">let</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> j </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; j </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> items.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; j</span><span style="color:#CF222E;--shiki-dark:#FF7B72">++</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">      if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (items[i] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">===</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> items[j]) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> true</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> false</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>With 1,000 items, that is about half a million comparisons. With 100,000 items, about <strong>5 billion</strong>. Simple sorts like <a href="/visualizers/bubble-sort/">bubble sort</a>, <a href="/visualizers/selection-sort/">selection sort</a> and <a href="/visualizers/insertion-sort/">insertion sort</a> are O(n²): watch how many swaps they need compared with merge sort.</p>
<p>The good news: a <code>Set</code> turns this example into O(n), because checking a <code>Set</code> is O(1) on average.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> hasDuplicate</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">items</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> seen</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> item</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> of</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> items) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (seen.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">has</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(item)) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> true</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    seen.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(item);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> false</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>This trade, <strong>a little more memory for a lot less time</strong>, is one of the most common answers in coding interviews.</p>
<h2 id="o-2-exponential-time">O(2ⁿ): Exponential Time</h2>
<p>The work <strong>doubles</strong> each time the input grows by one. It shows up when a function calls itself twice for each step, without remembering results.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> fibonacci</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">n</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> n;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> fibonacci</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> fibonacci</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>fibonacci(30)</code> makes more than a million calls. <code>fibonacci(50)</code> would make billions of billions. Remembering the results you already computed, called <strong>memoization</strong>, brings it down to O(n):</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> fibonacci</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">n</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">memo</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Map</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> n;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (memo.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">has</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n)) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> memo.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">get</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> value</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> fibonacci</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, memo) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> fibonacci</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, memo);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  memo.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(n, value);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> value;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="how-they-compare">How They Compare</h2>
<p>How many steps each class needs, roughly, as <code>n</code> grows:</p>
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
<td>1,024</td>
</tr>
<tr>
<td>100</td>
<td>1</td>
<td>7</td>
<td>100</td>
<td>664</td>
<td>10,000</td>
<td>31 digits</td>
</tr>
<tr>
<td>1,000</td>
<td>1</td>
<td>10</td>
<td>1,000</td>
<td>9,966</td>
<td>1,000,000</td>
<td>302 digits</td>
</tr>
<tr>
<td>1,000,000</td>
<td>1</td>
<td>20</td>
<td>1,000,000</td>
<td>19,931,569</td>
<td>10¹²</td>
<td>way too many</td>
</tr>
</tbody></table>
</div>
<p>If a computer does about a billion simple steps per second, O(n²) on a million items takes <strong>about 17 minutes</strong>. O(n log n) takes <strong>0.02 seconds</strong>.</p>
<h2 id="space-complexity">Space Complexity</h2>
<p>Big O works for memory too. <strong>Space complexity</strong> counts the extra memory a function needs as the input grows, not counting the input itself.</p>
<ul>
<li><code>sum</code> above keeps one number: <strong>O(1)</strong> space.</li>
<li>The <code>Set</code> version of <code>hasDuplicate</code> may store every item: <strong>O(n)</strong> space.</li>
<li>Merge sort builds new arrays while it merges: <strong>O(n)</strong> space.</li>
<li>A recursive function also uses memory for each call that is still waiting: recursion <code>n</code> levels deep is O(n) space.</li>
</ul>
<h2 id="cheat-sheet-for-common-operations">Cheat Sheet for Common Operations</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Operation</th>
<th>Time</th>
</tr>
</thead>
<tbody><tr>
<td>Read <code>array[i]</code></td>
<td>O(1)</td>
</tr>
<tr>
<td><code>push</code> and <code>pop</code> at the end of an array</td>
<td>O(1)</td>
</tr>
<tr>
<td><code>shift</code> and <code>unshift</code> at the start</td>
<td>O(n)</td>
</tr>
<tr>
<td><code>includes</code>, <code>indexOf</code>, <code>find</code> on an array</td>
<td>O(n)</td>
</tr>
<tr>
<td><code>get</code>, <code>set</code>, <code>has</code> on a <code>Map</code> or <code>Set</code></td>
<td>O(1)</td>
</tr>
<tr>
<td>Sort an array</td>
<td>O(n log n)</td>
</tr>
<tr>
<td>Binary search in a sorted array</td>
<td>O(log n)</td>
</tr>
<tr>
<td>Insert into a <a href="/visualizers/binary-heap/">binary heap</a></td>
<td>O(log n)</td>
</tr>
<tr>
<td><a href="/visualizers/breadth-first-search/">Breadth-first search</a> on a graph</td>
<td>O(V + E)</td>
</tr>
</tbody></table>
</div>
<p><code>V</code> and <code>E</code> are the number of vertices and edges: graph algorithms often have more than one input size.</p>
<h2 id="how-to-find-the-big-o-of-your-code">How to Find the Big O of Your Code</h2>
<ol>
<li><strong>Find the input</strong> and call its size <code>n</code>.</li>
<li><strong>Count the loops.</strong> One loop over the input is O(n). A loop inside a loop is O(n²). A loop that halves what is left is O(log n).</li>
<li><strong>Look inside each line.</strong> <code>items.includes(x)</code> inside a loop is a hidden second loop: the whole thing is O(n²).</li>
<li><strong>Add steps in a row, multiply steps inside each other.</strong> A loop followed by another loop is O(n + n), so O(n). A loop inside a loop is O(n × n).</li>
<li><strong>Drop the constants and keep the biggest term.</strong></li>
</ol>
<h2 id="common-mistakes">Common Mistakes</h2>
<ul>
<li><strong>Thinking O(1) means fast.</strong> It means the time doesn&#39;t grow. A constant step that takes a second is still O(1).</li>
<li><strong>Forgetting built-in methods.</strong> <code>slice</code>, <code>includes</code>, <code>indexOf</code> and the spread operator all go through the array.</li>
<li><strong>Optimizing too early.</strong> For 50 items, O(n²) is fine. Pick clear code first, and reach for a better complexity when <code>n</code> can get large.</li>
<li><strong>Ignoring the average case.</strong> <a href="/visualizers/quick-sort/">Quick sort</a> is O(n²) in the worst case, but O(n log n) on average, and often the fastest in practice.</li>
</ul>
<h2 id="practice">Practice</h2>
<p>The best way to make Big O stick is to watch it happen:</p>
<ul>
<li>Open the <a href="/visualizers/">visualizers</a> and run bubble sort and merge sort on the same values. Count the steps.</li>
<li>Try the <a href="/interview/algorithms/">data structures and algorithms interview questions</a> to test yourself, from junior to senior.</li>
<li>Take a <a href="/quiz/">quiz</a> to check what you know.</li>
</ul>
<p>Once you start asking <em>&quot;what happens when this list gets 1,000 times bigger?&quot;</em>, you are thinking in Big O.</p>
`,headings:[{id:`what-big-o-measures`,text:`What Big O Measures`},{id:`o-1-constant-time`,text:`O(1): Constant Time`},{id:`o-log-n-logarithmic-time`,text:`O(log n): Logarithmic Time`},{id:`o-n-linear-time`,text:`O(n): Linear Time`},{id:`o-n-log-n-linearithmic-time`,text:`O(n log n): Linearithmic Time`},{id:`o-n-quadratic-time`,text:`O(n²): Quadratic Time`},{id:`o-2-exponential-time`,text:`O(2ⁿ): Exponential Time`},{id:`how-they-compare`,text:`How They Compare`},{id:`space-complexity`,text:`Space Complexity`},{id:`cheat-sheet-for-common-operations`,text:`Cheat Sheet for Common Operations`},{id:`how-to-find-the-big-o-of-your-code`,text:`How to Find the Big O of Your Code`},{id:`common-mistakes`,text:`Common Mistakes`},{id:`practice`,text:`Practice`}],parents:[],related:[{title:`12 Practical Web Projects to Master HTML, CSS & JavaScript`,description:`Build & deploy 12 real-world web apps: Todo List, Weather App, Music Player, QR Generator, and more. Perfect for portfolios with complete source code!`,date:`2025-04-16`,urlPath:`/blog/essentials/12-practical-web-projects-using-html-css-and-javascript/`},{title:`Processes vs Threads, Explained Simply`,description:`The difference between a process and a thread in plain English - what each one owns, what threads share, how to see them with ps and /proc, context switches, race conditions, and when to use processes or threads, with a short video.`,date:`2026-12-19`,urlPath:`/blog/essentials/processes-vs-threads/`},{title:`Linux File Permissions Explained: chmod 755, 644 and More`,description:`How Linux file permissions work, in plain English - reading rwxr-xr-x in ls -l, owner, group and others, what read, write and execute mean for files and folders, chmod with numbers (755, 644, 600) and letters (u+x), chown, umask and the special bits, with a short video.`,date:`2026-12-18`,urlPath:`/blog/essentials/linux-file-permissions-explained/`},{title:`The Team Processes to Agree On as a Tech Lead of an Agile Team`,description:`The common processes a tech lead or team lead should define with an agile team, from Definition of Done and code review to releases, incidents and tech debt, with templates you can copy.`,date:`2026-12-17`,urlPath:`/blog/essentials/team-processes-to-agree-on-as-a-tech-lead/`}],relatedPages:[{title:`Algorithm visualizers`,description:`See algorithms run step by step, with animated bars and their code: bubble sort, insertion sort, selection sort, merge sort, quick sort, binary search, stack, queue, reverse a linked list, binary search tree, binary heap, breadth-first search, depth-first search, dijkstra's shortest paths, shortest path on a grid, a* pathfinding, javascript event loop, git branching and rebase, tcp handshake.`,urlPath:`/visualizers/`},{title:`Data structures and algorithms interview questions`,description:`Practice coding interview questions: an LRU cache, the maximum subarray, cycle detection, merging sorted lists, and course schedules, with Java solutions.`,urlPath:`/interview/algorithms/`}]},learningPaths:[{slug:`javascript`,name:`JavaScript`,href:`/blog/essentials/big-o-notation-explained/`,stepNumber:31,stepCount:32,stageNumber:8,stageTitle:`Interview preparation`,previous:{href:`/learning-paths/javascript/nodejs-interview-questions/`,title:`Node.js interview questions`},next:{href:`/learning-paths/javascript/algorithms-interview-questions/`,title:`Data structures and algorithms interview questions`}},{slug:`java`,name:`Java`,href:`/blog/essentials/big-o-notation-explained/`,stepNumber:15,stepCount:29,stageNumber:5,stageTitle:`Practice with problems`,previous:{href:`/learning-paths/java/git-playground/`,title:`Git Playground`},next:{href:`/learning-paths/java/two-sum/`,title:`LeetCode 1: Two Sum, Explained`}},{slug:`python`,name:`Python`,href:`/blog/essentials/big-o-notation-explained/`,stepNumber:21,stepCount:29,stageNumber:6,stageTitle:`Algorithms in Python`,previous:{href:`/learning-paths/python/numpy-playground/`,title:`NumPy Playground`},next:{href:`/learning-paths/python/two-sum/`,title:`LeetCode 1: Two Sum, Explained`}},{slug:`data-structures-and-algorithms`,name:`Data Structures and Algorithms`,href:`/blog/essentials/big-o-notation-explained/`,stepNumber:1,stepCount:38,stageNumber:1,stageTitle:`Big O and Arrays`,previous:{href:`/learning-paths/data-structures-and-algorithms/`,title:`Welcome to Learn Data Structures and Algorithms`},next:{href:`/learning-paths/data-structures-and-algorithms/arrays-explained-memory-indexes-and-what-each-operation-costs/`,title:`Arrays Explained: Memory, Indexes and What Each Operation Costs`}}]})})}));