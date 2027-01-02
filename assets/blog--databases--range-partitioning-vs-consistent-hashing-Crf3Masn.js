import{j as e,t}from"./LoaderHider-Bv2I8lsq.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CGXIm78H.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Range Partitioning vs Consistent Hashing`,description:`Two ways to decide which machine holds each key. How range partitioning and consistent hashing work, why hash modulo N moves almost everything, virtual nodes, hot spots, and when to pick each.`,date:`2026-12-15`,urlPath:`/blog/databases/range-partitioning-vs-consistent-hashing/`,html:`<p>Once your data is split across several machines, every read and write starts with the same question: <strong>which machine holds this key?</strong> There are two classic answers. <strong>Range partitioning</strong> gives each machine a slice of the sorted keys, like the volumes of an encyclopedia. <strong>Consistent hashing</strong> scrambles the keys with a hash function and places them on a ring. Both work; they fail in different ways.</p>
<h2 id="range-partitioning">Range Partitioning</h2>
<p>Sort the keys and cut them into ranges. Each range, often called a <em>partition</em>, <em>range</em> or <em>tablet</em>, lives on one machine:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>keys  a… to f…   ─► node 1</span></span>
<span class="line"><span>keys  g… to m…   ─► node 2</span></span>
<span class="line"><span>keys  n… to s…   ─► node 3</span></span>
<span class="line"><span>keys  t… to z…   ─► node 4</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>A small table of split points, kept by a coordinator or in every client, says where each range starts. To find <code>&quot;maria&quot;</code>, look up the range that contains it: node 2.</p>
<h3 id="what-it-s-good-at">What It&#39;s Good At</h3>
<ul>
<li><strong>Range queries are cheap.</strong> &quot;All orders from March&quot; or &quot;users whose name starts with <code>ma</code>&quot; touch one or a few neighbouring partitions, because neighbouring keys sit together.</li>
<li><strong>Data stays sorted</strong>, so scans, pagination and &quot;the latest 20&quot; are fast.</li>
<li><strong>Splitting is easy.</strong> When a range grows too big or too busy, cut it in two and move one half to another machine. Many databases do this automatically.</li>
</ul>
<p>Databases that partition by range include Google Bigtable, HBase, CockroachDB, TiDB and Spanner, and MongoDB offers it as &quot;ranged sharding&quot;.</p>
<h3 id="where-it-hurts-hot-spots">Where It Hurts: Hot Spots</h3>
<p>Ranges follow the data, not the load. If keys grow in one direction, all new writes go to the last range:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>order_id 1–1M          ─► node 1   (quiet, old orders)</span></span>
<span class="line"><span>order_id 1M–2M         ─► node 2   (quiet)</span></span>
<span class="line"><span>order_id 2M–…          ─► node 3   ◄── every new order lands here</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Auto-increment IDs, timestamps and date-based keys all do this. Splitting the last range doesn&#39;t help much: the new half on the right takes all the writes again. Common fixes:</p>
<ul>
<li><strong>Prefix the key</strong> with something spread out, like <code>region#timestamp</code> or <code>user_id#timestamp</code>, so writes go to many ranges at once.</li>
<li><strong>Salt the key</strong>: add a small bucket number (<code>hash(id) % 8</code>) in front. Writes spread over 8 ranges, but reading a time window now means asking all 8.</li>
<li><strong>Use a random key</strong>, like a UUID v4, when you never need ranges of it.</li>
</ul>
<h2 id="why-not-just-hash-modulo-n">Why Not Just Hash Modulo N?</h2>
<p>The simplest way to spread keys evenly is <code>node = hash(key) % N</code>. A good hash sends similar keys to very different places, so there are no hot ranges.</p>
<p>The trouble starts when N changes. Going from 4 to 5 nodes changes <code>hash % 4</code> into <code>hash % 5</code>, and the two agree for only about 1 key in 5. The other <strong>80% of the keys move</strong> to another node, all at once, just to add one machine. For a cache, that&#39;s a sudden wave of misses; for a database, it&#39;s copying most of the data.</p>
<h2 id="consistent-hashing">Consistent Hashing</h2>
<p>Consistent hashing keeps the even spread of a hash and fixes the reshuffle:</p>
<ol>
<li>Picture the hash&#39;s whole output range bent into a <strong>ring</strong>: after the biggest value comes 0 again.</li>
<li>Hash each <strong>node&#39;s name</strong> to a point on the ring.</li>
<li>Hash each <strong>key</strong> to a point too, and walk clockwise: the first node you meet owns the key.</li>
</ol>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>              0</span></span>
<span class="line"><span>         D ●     ● A</span></span>
<span class="line"><span>       /             \\</span></span>
<span class="line"><span>      ●  key "maria"   ●  ← "maria" walks clockwise to B</span></span>
<span class="line"><span>       \\             /</span></span>
<span class="line"><span>         C ●     ● B</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Each node owns the arc between the previous node and itself. When a new node E joins, it lands somewhere on the ring and takes over <strong>only part of one arc</strong>, from its clockwise neighbour. Every other key stays where it was. Adding a node moves only <strong>the new node&#39;s share</strong> of the keys, about 1 key in 5 when going from 4 to 5 nodes, and all of them move to the new node. Removing a node hands its arc to its clockwise neighbour, again leaving the rest untouched.</p>
<h3 id="virtual-nodes">Virtual Nodes</h3>
<p>With one point per node, the arcs come out uneven: some nodes get a tiny slice of the ring, others a huge one. The fix is <strong>virtual nodes</strong>: place each machine on the ring many times, under names like <code>A#0</code>, <code>A#1</code>… <code>A#99</code>. Many small arcs average out, and when a node leaves, its load spreads over many neighbours instead of landing on one.</p>
<p>Virtual nodes also handle machines of different sizes: give a machine twice as many points and it gets about twice the keys.</p>
<h3 id="a-small-ring-in-python">A Small Ring in Python</h3>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> bisect</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> hashlib</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> h</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(value: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">str</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) -> </span><span style="color:#0550AE;--shiki-dark:#79C0FF">int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    """A stable 64-bit hash (Python's hash() changes between runs)."""</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.from_bytes(hashlib.md5(value.encode()).digest()[:</span><span style="color:#0550AE;--shiki-dark:#79C0FF">8</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">], </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"big"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> Ring</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    def</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> __init__</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(self, nodes, vnodes</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF">100</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">):</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.vnodes </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> vnodes</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.points </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> []  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># sorted (hash, node) pairs</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> node </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> nodes:</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">            self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.add(node)</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(self, node):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> range</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.vnodes):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            bisect.insort(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.points, (h(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">node</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">#</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">i</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">), node))</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> node_for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(self, key):</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">        # The first point clockwise from the key's hash, wrapping around.</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> bisect.bisect(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.points, (h(key), </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">""</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">))</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.points[i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">%</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">self</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.points)][</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>MD5 is fine here: it&#39;s used to spread keys, not for security. Now place 100,000 keys on 4 nodes, add a fifth, and count what moves, next to plain <code>hash % N</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">keys </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#CF222E;--shiki-dark:#FF7B72">f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"user:</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">n</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> n </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> range</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">100_000</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)]</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">before </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {k: h(k) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">%</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 4</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> k </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> keys}</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">moved </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> sum</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(before[k] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> h(k) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">%</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 5</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> k </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> keys)</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">print</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hash mod N, 4 -> 5 nodes: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">moved </span><span style="color:#CF222E;--shiki-dark:#FF7B72">/</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(keys)</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:.0%}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> of keys move"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">ring </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Ring([</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"A"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"B"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"C"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"D"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">])</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">before </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {k: ring.node_for(k) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> k </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> keys}</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">ring.add(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"E"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">after </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {k: ring.node_for(k) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> k </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> keys}</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">moved </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> sum</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(before[k] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> after[k] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> k </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> keys)</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">print</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"consistent hashing, 4 -> 5 nodes: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">moved </span><span style="color:#CF222E;--shiki-dark:#FF7B72">/</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(keys)</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:.0%}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> of keys move"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>hash mod N, 4 -> 5 nodes: 80% of keys move</span></span>
<span class="line"><span>consistent hashing, 4 -> 5 nodes: 20% of keys move</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>And the effect of virtual nodes, with the same 100,000 keys on 4 nodes:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Points per node</th>
<th>A</th>
<th>B</th>
<th>C</th>
<th>D</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>3,057</td>
<td>1,332</td>
<td>40,206</td>
<td>55,405</td>
</tr>
<tr>
<td>100</td>
<td>25,720</td>
<td>24,845</td>
<td>25,154</td>
<td>24,281</td>
</tr>
</tbody></table>
</div>
<p>With one point each, node D holds 40 times more keys than node B. With 100 points each, every node is within a few percent of a quarter.</p>
<h3 id="what-it-costs">What It Costs</h3>
<ul>
<li><strong>No range queries.</strong> Neighbouring keys land on unrelated nodes, so &quot;all orders from March&quot; has to ask every node.</li>
<li><strong>Hot keys stay hot.</strong> Hashing spreads many keys evenly, but one very busy key, like a celebrity&#39;s profile, still lives on one node. That needs caching or splitting the key itself.</li>
<li><strong>More moving parts</strong>: the ring has to be the same on every client, or known to a router, and membership changes have to reach everyone.</li>
</ul>
<p>Consistent hashing comes from web caches in the late 1990s. Amazon&#39;s Dynamo paper made it famous for databases; Apache Cassandra and Riak use a token ring with virtual nodes, and many memcached clients use it to pick a server.</p>
<h2 id="a-middle-way-fixed-hash-slots">A Middle Way: Fixed Hash Slots</h2>
<p>Many systems hash the key but don&#39;t use a ring. They cut the hash space into a <strong>fixed number of slots</strong> up front, many more than there are machines, and assign slots to nodes:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>slot = hash(key) % 16384     ─► the slot never changes</span></span>
<span class="line"><span>slot 0–5460      ─► node A</span></span>
<span class="line"><span>slot 5461–10922  ─► node B</span></span>
<span class="line"><span>slot 10923–16383 ─► node C</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Adding a node means moving some whole slots to it, and a key&#39;s slot never changes. Redis Cluster works this way with 16,384 slots, and an Elasticsearch index has a fixed number of primary shards. You get the even spread and the cheap rebalancing of consistent hashing with a simple lookup table, as long as you pick enough slots at the start.</p>
<h2 id="mixing-both-hash-the-first-part-sort-the-rest">Mixing Both: Hash the First Part, Sort the Rest</h2>
<p>You often want an even spread <strong>and</strong> sorted data. A compound key gives you both: hash the first part to choose the node, and keep rows sorted by the second part within it.</p>
<p>In Cassandra, the <strong>partition key</strong> is hashed onto the ring, and <strong>clustering columns</strong> keep rows sorted inside each partition:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">CREATE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> TABLE</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> orders_by_user</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  user_id    uuid,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">timestamp</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  order_id   uuid,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  total      </span><span style="color:#CF222E;--shiki-dark:#FF7B72">decimal</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  PRIMARY KEY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ((user_id), created_at, order_id)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">WITH</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> CLUSTERING </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, order_id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ASC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Users spread evenly across the cluster, and &quot;the latest 20 orders of this user&quot; is one sorted read on one node. What you give up is a range across users, like every order placed in March. CockroachDB offers a similar trick for range-partitioned tables: hash-sharded indexes add a hashed bucket in front of a sequential key to stop the last range from getting every write.</p>
<h2 id="range-partitioning-vs-consistent-hashing">Range Partitioning vs Consistent Hashing</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Range partitioning</th>
<th>Consistent hashing</th>
</tr>
</thead>
<tbody><tr>
<td>Where a key goes</td>
<td>The range that contains it</td>
<td>The next node clockwise on a ring</td>
</tr>
<tr>
<td>Range queries and sorted scans</td>
<td>Cheap, on one or a few nodes</td>
<td>Ask every node</td>
</tr>
<tr>
<td>Even spread of random keys</td>
<td>Only after splits catch up</td>
<td>Yes, with virtual nodes</td>
</tr>
<tr>
<td>Sequential keys (timestamps, auto IDs)</td>
<td>Hot spot on the last range</td>
<td>Spread evenly</td>
</tr>
<tr>
<td>Adding a node</td>
<td>Move whole ranges to it</td>
<td>Only the new node&#39;s share moves</td>
</tr>
<tr>
<td>One very busy key</td>
<td>Hot</td>
<td>Hot</td>
</tr>
<tr>
<td>Metadata</td>
<td>A table of split points</td>
<td>Node positions on the ring</td>
</tr>
<tr>
<td>Typical users</td>
<td>Bigtable, HBase, CockroachDB</td>
<td>Cassandra, Riak, cache clients</td>
</tr>
</tbody></table>
</div>
<h2 id="which-one-to-choose">Which One to Choose</h2>
<ul>
<li><strong>Choose range partitioning</strong> when you query by ranges or need sorted order: time series, logs, &quot;latest N&quot;, alphabetical listings. Design the key so writes don&#39;t all hit the end, for example by putting a user or device ID before the timestamp.</li>
<li><strong>Choose hashing</strong> (a ring or fixed slots) when you read and write mostly by exact key: sessions, carts, user profiles, cache entries. You get an even spread without thinking about the key&#39;s order.</li>
<li><strong>Combine them</strong> when you need both: hash a coarse key to pick the node, sort by a fine key within it.</li>
</ul>
<p>Either way, choose the key as carefully as the method: no partitioning scheme saves a key that sends most of the traffic to one value.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Range partitioning gives each node a slice of the sorted keys: range queries and sorted scans are cheap.</li>
<li>Its weakness is hot spots: keys that only grow, like timestamps and auto-increment IDs, send every write to the last range.</li>
<li>Hashing spreads keys evenly, but <code>hash(key) % N</code> moves about 80% of the keys when going from 4 to 5 nodes.</li>
<li>Consistent hashing places nodes and keys on a ring; adding a node moves only its own share of the keys (about 20% from 4 to 5 nodes), all to the new node.</li>
<li>Virtual nodes, many points per machine, even out the load and let bigger machines take more.</li>
<li>Fixed hash slots (Redis Cluster&#39;s 16,384) are a simpler middle way with the same cheap rebalancing.</li>
<li>Pick ranges for range queries, hashing for key lookups, or a compound key for both; a single hot key stays hot either way.</li>
</ol>
`,headings:[{id:`range-partitioning`,text:`Range Partitioning`},{id:`why-not-just-hash-modulo-n`,text:`Why Not Just Hash Modulo N?`},{id:`consistent-hashing`,text:`Consistent Hashing`},{id:`a-middle-way-fixed-hash-slots`,text:`A Middle Way: Fixed Hash Slots`},{id:`mixing-both-hash-the-first-part-sort-the-rest`,text:`Mixing Both: Hash the First Part, Sort the Rest`},{id:`range-partitioning-vs-consistent-hashing`,text:`Range Partitioning vs Consistent Hashing`},{id:`which-one-to-choose`,text:`Which One to Choose`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Should You Scale PostgreSQL Vertically or Horizontally?`,description:`Your PostgreSQL database is slowing down. Find what it's short of, scale up with the settings that matter, add PgBouncer and read replicas, partition big tables, and know when Citus or sharding is worth it, with the SQL and config for each step.`,date:`2026-11-27`,urlPath:`/blog/databases/scale-postgresql-vertically-or-horizontally/`},{title:`LEAD and LAG in SQL, Explained with Examples`,description:`LEAD() OVER reads a value from the next row, and LAG() from the previous one, without a self join. Learn the syntax, PARTITION BY and ORDER BY, the offset and default arguments, and how to use them for time between orders, month-over-month changes and finding the last row.`,date:`2026-11-25`,urlPath:`/blog/databases/lead-and-lag-in-sql/`},{title:`Should You Scale Your Database Vertically or Horizontally?`,description:`Your database is the bottleneck. Should you buy a bigger machine or spread it over many? Compare vertical and horizontal database scaling on limits, cost, complexity and risk, and follow a step-by-step order that avoids sharding until you really need it.`,date:`2026-11-25`,urlPath:`/blog/databases/scale-database-vertically-or-horizontally/`},{title:`Database Indexes Explained`,description:`Why a query on a million rows takes seconds without an index and milliseconds with one. How B-tree indexes work, composite indexes and column order, covering indexes, and what indexes cost on writes.`,date:`2026-11-24`,urlPath:`/blog/databases/database-indexes-explained/`}],relatedPages:[{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`},{title:`System Design Quiz`,description:`Test your system design knowledge: scaling, caching, load balancing, databases, CAP theorem, queues and rate limiting.`,urlPath:`/quiz/system-design/`},{title:`Databases and JPA interview questions`,description:`Practice database and JPA interview questions on the N+1 problem, lost updates and locking, Hibernate caches, indexes, and ACID, with clear answers and code.`,urlPath:`/interview/databases-jpa/`}]},learningPaths:[{slug:`data-engineer`,name:`Data Engineering`,href:`/blog/databases/range-partitioning-vs-consistent-hashing/`,stepNumber:29,stepCount:36,stageNumber:7,stageTitle:`Data That Never Stops`,previous:{href:`/learning-paths/data-engineer/message-queues-explained/`,title:`Message Queues and Event Streaming Explained`},next:{href:`/learning-paths/data-engineer/kafka-quiz/`,title:`Kafka Quiz`}}]})})}));