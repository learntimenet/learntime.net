import{j as e,t}from"./LoaderHider-PPFAj34h.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BtvtG2Xr.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Design a Distributed Cache`,description:`Spread 500 GB of cached data over many servers so lookups take a millisecond, adding a server doesn't empty the cache, and losing one doesn't hurt. Consistent hashing, virtual nodes, replication, LRU eviction and hot keys.`,date:`2026-11-30`,urlPath:`/blog/system-design/distributed-cache/`,html:`<p>A classic question, close to &quot;design Memcached&quot; or &quot;design Redis Cluster&quot;:</p>
<blockquote>
<p>Build a cache service that holds <strong>500 GB</strong> of key-value data, answers <strong>1 million reads per second</strong> in about a millisecond, and keeps working when a server is <strong>added or lost</strong>. Values are up to 1 MB, and each entry can have a TTL.</p>
</blockquote>
<p>One server can&#39;t do it: 500 GB doesn&#39;t fit comfortably in the memory of a typical cache machine, and 1 million requests per second is more than one process handles with headroom. So the data has to be <strong>split across many servers</strong>, and that&#39;s where the interesting problems are. (How the application keeps the cache in sync with the database is a separate question, covered in <a href="/blog/system-design/caching-without-stale-data/">Add a Cache Without Serving Stale Data</a>.)</p>
<h2 id="the-naive-version">The Naive Version</h2>
<p>Use 10 servers of 64 GB each, and pick the server for a key with a modulo:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> server</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Math.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">floorMod</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">hashCode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(), servers.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">size</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">());</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>It spreads keys evenly and needs no coordination: every client computes the same answer. Then traffic grows and you add an 11th server. Now <code>hash % 11</code> gives a different answer than <code>hash % 10</code> for almost every key: about <strong>91% of keys move</strong> to another server. To clients, the cache is suddenly empty, every request misses, and the whole read load hits the database at once. Losing a server has the same effect. The modulo makes the cache&#39;s content depend on the <strong>number</strong> of servers, so the number can never change safely.</p>
<h2 id="step-1-consistent-hashing">Step 1: Consistent Hashing</h2>
<p>Put both servers and keys on a <strong>ring</strong> of hash values, from 0 to 2³² − 1, wrapping around. Each server gets a position (the hash of its name). A key belongs to the <strong>first server clockwise</strong> from the key&#39;s own hash.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>              0</span></span>
<span class="line"><span>         S1 ●     ● k1 → S2</span></span>
<span class="line"><span>      k3 ●           ● S2</span></span>
<span class="line"><span>         S3 ●     ● k2 → S3</span></span>
<span class="line"><span>            (wraps around)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>When a server joins, it takes over only the keys between its position and the previous server. When one leaves, only its keys move, to the next server. With N servers, adding one moves about <strong>1/(N+1)</strong> of the keys instead of nearly all of them: going from 10 to 11 servers moves about 9%, not 91%.</p>
<p>Finding the server is a binary search in a sorted map of positions:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> HashRing</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> TreeMap</span><span style="color:#953800;--shiki-dark:#FFA657">&#x3C;</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Long</span><span style="color:#953800;--shiki-dark:#FFA657">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">String</span><span style="color:#953800;--shiki-dark:#FFA657">> </span><span style="color:#1F2328;--shiki-dark:#E6EDF3">ring</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> TreeMap&#x3C;>();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String </span><span style="color:#953800;--shiki-dark:#FFA657">server</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 150</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i</span><span style="color:#CF222E;--shiki-dark:#FF7B72">++</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {          </span><span style="color:#6E7781;--shiki-dark:#8B949E">// virtual nodes, see below</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            ring.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">put</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">hash</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(server </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "#"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> +</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i), server);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> remove</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String </span><span style="color:#953800;--shiki-dark:#FFA657">server</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 150</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i</span><span style="color:#CF222E;--shiki-dark:#FF7B72">++</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) ring.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">remove</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">hash</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(server </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "#"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> +</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    String </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">serverFor</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String </span><span style="color:#953800;--shiki-dark:#FFA657">key</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        var</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> entry</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ring.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">ceilingEntry</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">hash</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (entry </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> null</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ?</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> entry </span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ring.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">firstEntry</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getValue</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>hash</code> should be a fast, well-spread hash like MurmurHash or xxHash, not <code>String.hashCode()</code>.</p>
<h2 id="step-2-virtual-nodes">Step 2: Virtual Nodes</h2>
<p>With one position per server, the arcs between servers are uneven by chance: one server might own 25% of the ring and another 4%. And when a server dies, <strong>all</strong> its keys go to one neighbor, which may then fall over too.</p>
<p>The fix is to give each server many positions, called <strong>virtual nodes</strong>: 100 to 200 per server is common. Each server then owns many small arcs scattered around the ring, so the load evens out, and a dead server&#39;s keys spread over all the others. Virtual nodes also handle different machine sizes: a server with twice the memory gets twice as many virtual nodes.</p>
<h2 id="step-3-who-knows-the-ring">Step 3: Who Knows the Ring?</h2>
<p>Every client must agree on the ring, or they&#39;ll read and write different servers for the same key. Two common designs:</p>
<ul>
<li><strong>Smart clients</strong> (Memcached style): the client library holds the server list and hashes keys itself. One network hop, no proxy. The server list comes from configuration or from a service like ZooKeeper or etcd that notifies clients when it changes.</li>
<li><strong>A proxy layer</strong> (like Twemproxy or Envoy): clients talk to a proxy, which does the routing. Simpler clients in any language, at the cost of one more hop.</li>
</ul>
<p><strong>Redis Cluster</strong> uses a variant: instead of a ring, it splits keys into <strong>16,384 hash slots</strong> (<code>CRC16(key) mod 16384</code>) and assigns ranges of slots to servers. Adding a server means moving some slots to it. A client that asks the wrong server gets a <code>MOVED</code> redirect and updates its slot map. Same idea, easier to rebalance precisely.</p>
<h2 id="step-4-inside-one-server">Step 4: Inside One Server</h2>
<p>Each server is an in-memory hash map with a limit on memory. When it&#39;s full and a new key comes in, something has to go: that&#39;s <strong>eviction</strong>.</p>
<ul>
<li><strong>LRU (least recently used)</strong> is the usual default: a hash map for lookups plus a doubly linked list ordered by last access. A read moves the entry to the front; eviction removes from the back. Both are O(1).</li>
<li><strong>LFU (least frequently used)</strong> keeps popular keys even if they weren&#39;t read in the last few seconds; it handles one-off scans better.</li>
<li>Redis approximates LRU and LFU by <strong>sampling</strong> a few keys and evicting the best candidate, which saves the memory of a full linked list.</li>
</ul>
<p><strong>TTL</strong> is checked lazily on read (an expired entry is treated as missing and deleted) plus a background task that samples keys and removes expired ones, so forgotten keys don&#39;t sit in memory forever.</p>
<p>For speed, a server handles many connections with non-blocking I/O. Redis uses a single thread for commands, which avoids locks; Memcached uses several threads with fine-grained locks. Both reach well over 100,000 operations per second per server.</p>
<h2 id="step-5-replication">Step 5: Replication</h2>
<p>A cache can lose data, since the database still has it, but losing a server still means a burst of misses on its share of keys. For a large cluster, that burst can hurt the database. So each shard gets a <strong>replica</strong>:</p>
<ul>
<li>Writes go to the primary, which copies them to one or two replicas <strong>asynchronously</strong>. Waiting for replicas would make every write slower.</li>
<li>If the primary dies, a replica is <strong>promoted</strong>. A few of the latest writes may be lost; for a cache, that&#39;s acceptable.</li>
<li>Replicas can also serve reads, which helps hot shards, at the cost of sometimes slightly stale values.</li>
</ul>
<p>Failure detection uses heartbeats: servers ping each other, and when a majority agrees a primary is unreachable, a replica takes over (Redis Cluster and Redis Sentinel both work this way). Requiring a majority avoids a &quot;split brain&quot; where a short network glitch creates two primaries.</p>
<h2 id="step-6-hot-keys">Step 6: Hot Keys</h2>
<p>Consistent hashing spreads <strong>keys</strong> evenly, not <strong>traffic</strong>. If one key, like the home page or a celebrity&#39;s profile, gets 200,000 reads per second, all of them go to one server, and it saturates.</p>
<ul>
<li><strong>Local cache in the application:</strong> keep the hottest keys in each app server&#39;s memory (for example with Caffeine) for a few seconds. Most reads never reach the cache cluster.</li>
<li><strong>Replicate the hot key:</strong> store copies under <code>home#1</code> … <code>home#10</code>, spread on different servers, and have readers pick one at random. Writes update all copies.</li>
<li><strong>Read from replicas</strong> for that shard.</li>
</ul>
<p>To find hot keys, sample requests on the clients or servers and count the top keys over a short window.</p>
<h2 id="every-failure-and-what-happens">Every Failure, and What Happens</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>What goes wrong</th>
<th>What happens</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td>A server is added</td>
<td>Consistent hashing moves only the keys of its arcs</td>
<td>About 1/N of keys miss once, not all</td>
</tr>
<tr>
<td>A server crashes</td>
<td>Its replica is promoted; with virtual nodes, its load spreads evenly</td>
<td>Short blip, no cascade</td>
</tr>
<tr>
<td>The primary dies before replicating</td>
<td>The newest writes on that shard are lost</td>
<td>A few extra misses, read from the database</td>
</tr>
<tr>
<td>Clients have different server lists</td>
<td>Same key read and written on different servers</td>
<td>Stale reads until the config converges</td>
</tr>
<tr>
<td>A network glitch isolates a primary</td>
<td>Failover requires a majority vote</td>
<td>No split brain</td>
</tr>
<tr>
<td>Memory is full</td>
<td>LRU or LFU evicts the least useful entries</td>
<td>Hit rate drops a little, no errors</td>
</tr>
<tr>
<td>One key gets huge traffic</td>
<td>Local cache or copies of the key spread the reads</td>
<td>No single overloaded server</td>
</tr>
<tr>
<td>A value is 50 MB</td>
<td>Rejected above a size limit</td>
<td>No server blocked sending one value</td>
</tr>
</tbody></table>
</div>
<h2 id="details-interviewers-ask-about">Details Interviewers Ask About</h2>
<p><strong>Why not just use the database&#39;s own cache?</strong> It&#39;s on the same machine as the database and shares its limits. A separate cache tier scales independently and takes reads off the database entirely.</p>
<p><strong>Why asynchronous replication?</strong> Because a cache trades a little durability for speed. If losing a few recent writes were unacceptable, it wouldn&#39;t be a cache; it would be a database.</p>
<p><strong>How many virtual nodes?</strong> Enough to keep the spread within a few percent: 100 to 200 per server is typical. More nodes mean a bigger ring to store and search, which is still tiny.</p>
<p><strong>Consistent hashing or hash slots?</strong> Both move few keys when servers change. Hash slots make moves explicit and easy to control (move slot 1,000 to server 7); a ring needs no central assignment. Redis Cluster uses slots; many Memcached clients use a ring.</p>
<p><strong>How does a client get the latest server list?</strong> It subscribes to a coordination service (ZooKeeper, etcd, Consul) or refreshes it from the cluster, like Redis Cluster&#39;s <code>MOVED</code> redirects and <code>CLUSTER SHARDS</code> command.</p>
<p><strong>What about multiple data centers?</strong> Usually one cache cluster per region, each filled from the local database replica. Keeping caches in sync across regions is rarely worth it; invalidation messages per region are the usual approach.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Split the data across many servers; a plain <code>hash % N</code> remaps almost every key when N changes, so it can&#39;t be used.</li>
<li>Use consistent hashing: servers and keys on a ring, each key owned by the next server clockwise, so a change moves only about 1/N of the keys.</li>
<li>Give each server 100 to 200 virtual nodes, to even out the load and spread a dead server&#39;s keys over all the others.</li>
<li>Route with smart clients or a proxy that share the same server list from a coordination service; or use hash slots like Redis Cluster.</li>
<li>Each server is an in-memory map with LRU or LFU eviction and lazy plus background TTL expiry.</li>
<li>Replicate each shard asynchronously and promote a replica on failure, decided by a majority to avoid split brain.</li>
<li>Handle hot keys with a short local cache in the app, copies of the key on several servers, or reads from replicas.</li>
</ol>
`,headings:[{id:`the-naive-version`,text:`The Naive Version`},{id:`step-1-consistent-hashing`,text:`Step 1: Consistent Hashing`},{id:`step-2-virtual-nodes`,text:`Step 2: Virtual Nodes`},{id:`step-3-who-knows-the-ring`,text:`Step 3: Who Knows the Ring?`},{id:`step-4-inside-one-server`,text:`Step 4: Inside One Server`},{id:`step-5-replication`,text:`Step 5: Replication`},{id:`step-6-hot-keys`,text:`Step 6: Hot Keys`},{id:`every-failure-and-what-happens`,text:`Every Failure, and What Happens`},{id:`details-interviewers-ask-about`,text:`Details Interviewers Ask About`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Design a Chat System Like WhatsApp`,description:`Design real-time one-to-one and group chat for hundreds of millions of users. WebSocket gateways, message ordering, delivery receipts, offline users, group fan-out, presence and multiple devices.`,date:`2026-11-29`,urlPath:`/blog/system-design/chat-system/`},{title:`GitHub's Agent Host Protocol: Agent Sessions That Follow You Across Devices`,description:`Start a coding agent in your editor, check on it from your phone, approve its next step from the browser. How GitHub and Microsoft's open Agent Host Protocol does it, by moving the session out of the editor into a host that many clients attach to.`,date:`2026-11-27`,urlPath:`/blog/system-design/github-agent-host-protocol/`},{title:`Uber's Shard Manager: Balance the Load, Not the Shard Count`,description:`Giving every server the same number of shards doesn't give them the same load. How consistent hashing falls short, what a shard manager does instead, and how Uber's open-source Shard Manager cut its hottest hosts' CPU and its fleet size.`,date:`2026-11-27`,urlPath:`/blog/system-design/uber-shard-manager/`},{title:`Design a Notification System`,description:`Send push, email and SMS notifications for every service in a company, reliably and without spamming users. Queues per channel, retries without duplicates, user preferences, bursts of millions, and priorities.`,date:`2026-11-21`,urlPath:`/blog/system-design/notification-system/`}],relatedPages:[{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`},{title:`Senior Java Spring developer interview questions`,description:`Practice the questions asked to a senior Java and Spring Boot developer: core Java, Spring Boot and microservices, resilience and rate limiting, JWT authentication, Kafka, databases and JPA, system design, and data structures and algorithms.`,urlPath:`/interview/senior-java-spring-developer/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/system-design/distributed-cache/`,stepNumber:16,stepCount:67,stageNumber:3,stageTitle:`Data Stores`,previous:{href:`/learning-paths/aws-developer-associate/amazon-s3-for-developers/`,title:`Amazon S3 for Developers: Uploads, Presigned URLs and Events`},next:{href:`/learning-paths/aws-developer-associate/aws-caching-and-relational-databases/`,title:`RDS, ElastiCache, DAX and CloudFront: Data and Caching on AWS`}}]})})}));