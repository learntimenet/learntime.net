import{j as e,t}from"./LoaderHider-BeSmDfr_.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CV0oEm_w.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`A* Search Algorithm, Explained Step by Step`,description:`How A* finds the shortest path on a grid or a map. The f = g + h score, the open and closed lists, a worked example around a wall, why the heuristic must never overestimate, and a tested Python implementation.`,date:`2026-12-12`,urlPath:`/blog/essentials/a-star-search-algorithm/`,html:`<p>A game character needs to walk around a wall to reach a door. A map app needs the fastest route across a city. Both are the same problem: find the shortest path in a graph. Dijkstra&#39;s algorithm solves it by looking in every direction. <strong>A*</strong> (say &quot;A star&quot;) solves it too, but it aims at the goal, so it looks at far fewer places.</p>
<h2 id="the-problem">The Problem</h2>
<p>Take a small grid. You start at <code>S</code> and want to reach <code>G</code>. You can move up, down, left or right, each step costs 1, and <code>#</code> cells are walls.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>. . . # . . . .</span></span>
<span class="line"><span>. . . # . . . .</span></span>
<span class="line"><span>S . . # . . G .</span></span>
<span class="line"><span>. . . # . . . .</span></span>
<span class="line"><span>. . . . . . . .</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The shortest path goes down, around the bottom of the wall, and back up: 10 steps.</p>
<p><strong>Dijkstra&#39;s algorithm</strong> (or breadth-first search, when every step costs the same) finds it by spreading out from <code>S</code> like a ripple: first every cell 1 step away, then every cell 2 steps away, and so on. It&#39;s correct, but it wastes time on cells in the wrong direction, like the top-left corner. On a map with millions of cells, that waste is most of the work.</p>
<h2 id="the-idea-f-g-h">The Idea: f = g + h</h2>
<p>A* gives every cell it reaches a score made of two numbers:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
<th>On our grid</th>
</tr>
</thead>
<tbody><tr>
<td><code>g</code></td>
<td>The real cost from the start to this cell, so far</td>
<td>Steps walked</td>
</tr>
<tr>
<td><code>h</code></td>
<td>A <strong>heuristic</strong>: a guess of the cost left to the goal</td>
<td>Rows apart + columns apart</td>
</tr>
<tr>
<td><code>f</code></td>
<td><code>g + h</code>: an estimate of the whole path through the cell</td>
<td>The number A* uses to choose</td>
</tr>
</tbody></table>
</div>
<p>The guess on a grid is the <strong>Manhattan distance</strong>: <code>|row - goalRow| + |col - goalCol|</code>. It ignores walls, so it&#39;s often too small, but it&#39;s never too big. That matters, as you&#39;ll see below.</p>
<p>Dijkstra uses only <code>g</code>: &quot;how far have I come?&quot; A* adds <code>h</code>: &quot;and how far do I probably still have to go?&quot; A cell close to the start but far from the goal gets a high <code>f</code>, so A* leaves it for later.</p>
<h2 id="how-a-works">How A* Works</h2>
<p>A* keeps two collections:</p>
<ul>
<li>The <strong>open list</strong>: cells it has reached but not explored yet, each with its <code>f</code>. It&#39;s a priority queue, so taking the lowest <code>f</code> is fast.</li>
<li>The <strong>closed list</strong>: cells it&#39;s done with.</li>
</ul>
<p>Then it repeats one loop:</p>
<ol>
<li>Put the start in the open list, with <code>g = 0</code>.</li>
<li>Take the open cell with the <strong>lowest <code>f</code></strong>. If it&#39;s the goal, you&#39;re done.</li>
<li>Move it to the closed list.</li>
<li>For each neighbor that isn&#39;t a wall: its new <code>g</code> is the current cell&#39;s <code>g</code> plus the step cost. If that&#39;s better than any <code>g</code> the neighbor had before, save the new <code>g</code>, remember the current cell as its <strong>parent</strong>, and put it in the open list with <code>f = g + h</code>.</li>
<li>Go back to step 2. If the open list is empty, there&#39;s no path.</li>
</ol>
<p>When the goal comes out of the open list, follow the parent links back from the goal to the start, then reverse them: that&#39;s the path.</p>
<h2 id="a-worked-example">A Worked Example</h2>
<p>On the grid above, <code>S</code> is at row 2, column 0 and <code>G</code> at row 2, column 6. Here&#39;s what A* does:</p>
<ol>
<li><strong>Start.</strong> <code>S</code> has <code>g = 0</code> and <code>h = 6</code>. Its three neighbors get <code>g = 1</code>. The one to the right has <code>h = 5</code>, so <code>f = 6</code>. The ones above and below have <code>h = 7</code>, so <code>f = 8</code>.</li>
<li><strong>Head for the goal.</strong> The right neighbor has the lowest <code>f</code>, so A* takes it, then the next cell to the right. Every step toward the goal keeps <code>f</code> at 6, because <code>g</code> goes up by one and <code>h</code> goes down by one.</li>
<li><strong>Hit the wall.</strong> Next to the wall, the only way on is up or down. A step up or down raises <code>g</code> without lowering <code>h</code>, so those cells score 8. The guess said 6, but the wall makes the trip longer.</li>
<li><strong>Look around.</strong> Now the lowest <code>f</code> in the open list is 8, and several cells share it, including some on the left. A* checks them, in order of <code>f</code>. It never closes a cell with <code>f = 10</code> while one with <code>f = 8</code> is still open.</li>
<li><strong>Go around.</strong> The route under the wall costs 10 in total. Once A* is on it, every step keeps <code>f</code> at 10: <code>h</code> is now exact, so A* walks straight to <code>G</code>.</li>
<li><strong>Done.</strong> <code>G</code> comes out of the open list with <code>g = 10</code>. Following the parents gives the 10-step path.</li>
</ol>
<p>The <a href="/visualizers/a-star/">A* visualizer</a> runs this step by step, and the <a href="/visualizers/dijkstra/">Dijkstra visualizer</a> shows the ripple to compare.</p>
<h2 id="why-the-heuristic-matters">Why the Heuristic Matters</h2>
<p>The whole trick is in <code>h</code>. Three cases:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Heuristic</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td><code>h = 0</code> for every cell</td>
<td>A* becomes Dijkstra: correct, but searches in every direction</td>
</tr>
<tr>
<td>Never more than the real cost (<strong>admissible</strong>)</td>
<td>Always the shortest path, and usually far fewer cells than Dijkstra</td>
</tr>
<tr>
<td>Sometimes more than the real cost</td>
<td>Often faster, but may return a path that isn&#39;t the shortest</td>
</tr>
</tbody></table>
</div>
<p>An <strong>admissible</strong> heuristic never overestimates. Then A* can&#39;t skip the best path: as long as it&#39;s open, its cells have an <code>f</code> no higher than the real best cost, so they come out of the queue before the goal can come out by a worse route.</p>
<p>The closer <code>h</code> is to the real cost without going over, the fewer cells A* explores. Common choices:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Moves allowed</th>
<th>Heuristic</th>
</tr>
</thead>
<tbody><tr>
<td>4 directions on a grid</td>
<td>Manhattan: <code>dx + dy</code></td>
</tr>
<tr>
<td>8 directions, diagonal costs 1</td>
<td>Chebyshev: <code>max(dx, dy)</code></td>
</tr>
<tr>
<td>8 directions, diagonal costs √2</td>
<td>Octile: <code>max(dx, dy) + (√2 - 1) * min(dx, dy)</code></td>
</tr>
<tr>
<td>Any direction, like roads on a map</td>
<td>Straight-line (Euclidean) distance</td>
</tr>
</tbody></table>
</div>
<p>Using Manhattan distance when diagonal moves are allowed is a classic bug: it overestimates (one diagonal step costs 1 but Manhattan says 2), so A* can miss the shortest path.</p>
<p>Many heuristics, Manhattan on a 4-direction grid included, are also <strong>consistent</strong>: <code>h</code> never drops by more than the cost of one step. With a consistent heuristic, a cell is final the first time it&#39;s closed, which is why the code below can skip closed cells for good.</p>
<h2 id="a-in-python">A* in Python</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> heapq</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> a_star</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(grid, start, goal):</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    """Shortest path on a grid of strings, where '#' is a wall.</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    Returns the list of cells from start to goal, or None."""</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    rows, cols </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(grid), </span><span style="color:#0550AE;--shiki-dark:#79C0FF">len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(grid[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">])</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> h</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(cell):  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># Manhattan distance: never more than the real distance</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> abs</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(cell[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> goal[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> abs</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(cell[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> goal[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">])</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    g </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {start: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">}  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># best known steps from the start</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    came_from </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {}  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># cell -> the cell before it on the best path</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    open_heap </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [(h(start), </span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, start)]  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># (f, g, cell)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    closed </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    while</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> open_heap:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        f, steps, cell </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> heapq.heappop(open_heap)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cell </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> closed:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            continue</span><span style="color:#6E7781;--shiki-dark:#8B949E">  # an old, worse entry for a cell we already closed</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cell </span><span style="color:#CF222E;--shiki-dark:#FF7B72">==</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> goal:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            path </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [cell]</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            while</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cell </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> came_from:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                cell </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> came_from[cell]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                path.append(cell)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> path[::</span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        closed.add(cell)</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        r, c </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cell</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> nr, nc </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ((r </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, c), (r </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, c), (r, c </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">), (r, c </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            if</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> not</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> &#x3C;=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> nr </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rows </span><span style="color:#CF222E;--shiki-dark:#FF7B72">and</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> &#x3C;=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> nc </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cols) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">or</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> grid[nr][nc] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">==</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "#"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">                continue</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            new_g </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> steps </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> new_g </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> g.get((nr, nc), </span><span style="color:#0550AE;--shiki-dark:#79C0FF">float</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"inf"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                g[(nr, nc)] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> new_g</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                came_from[(nr, nc)] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cell</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                heapq.heappush(open_heap, (new_g </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> h((nr, nc)), new_g, (nr, nc)))</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> None</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">grid </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    "...#...."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    "...#...."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    "...#...."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    "...#...."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    "........"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">path </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> a_star(grid, (</span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">), (</span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">6</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">))</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">print</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(path) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># 10</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>A few details in this code:</p>
<ul>
<li>Python&#39;s <code>heapq</code> has no &quot;decrease priority&quot; operation. Instead of updating a cell in the heap, the code pushes it again with the better score and skips the old entry when it comes out (<code>if cell in closed</code>). That&#39;s the usual way to do it.</li>
<li>The tuple is <code>(f, g, cell)</code>, so ties on <code>f</code> are broken by the lower <code>g</code> first. Any tie-break gives a shortest path; breaking ties toward the <strong>higher</strong> <code>g</code> (cells closer to the goal) often explores fewer cells.</li>
<li>For weighted graphs, replace <code>steps + 1</code> with <code>steps + cost(cell, neighbor)</code>. Nothing else changes.</li>
</ul>
<h2 id="complexity">Complexity</h2>
<p>With a binary heap, A* runs in <code>O(E log V)</code> in the worst case, like Dijkstra, where <code>V</code> is the number of cells (nodes) and <code>E</code> the number of moves (edges). With <code>h = 0</code>, it <strong>is</strong> Dijkstra. The win is in practice: with a good heuristic, A* closes only a small part of the graph. In the video&#39;s example, A* closes 21 cells where Dijkstra closes 48.</p>
<p>Memory is the weak spot: A* keeps every open and closed cell. For huge maps, games and routing engines use variations like IDA*, jump point search on grids, or precomputed shortcuts on road networks.</p>
<h2 id="a-vs-dijkstra-vs-greedy-best-first">A* vs Dijkstra vs Greedy Best-First</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Algorithm</th>
<th>Picks the cell with the lowest</th>
<th>Shortest path?</th>
<th>Explores</th>
</tr>
</thead>
<tbody><tr>
<td>Dijkstra</td>
<td><code>g</code></td>
<td>Yes</td>
<td>Every direction</td>
</tr>
<tr>
<td>Greedy best-first</td>
<td><code>h</code></td>
<td>No, it can take a long detour</td>
<td>Straight at the goal, gets stuck behind walls</td>
</tr>
<tr>
<td>A*</td>
<td><code>g + h</code></td>
<td>Yes, if <code>h</code> never overestimates</td>
<td>Toward the goal, around obstacles</td>
</tr>
</tbody></table>
</div>
<p>Use Dijkstra when there&#39;s no goal (you want distances to every node) or no good heuristic. Use A* when there&#39;s one goal and you can guess the distance to it, like on grids and maps.</p>
<h2 id="in-short">In Short</h2>
<ol>
<li>A* scores each cell with <code>f = g + h</code>: the real cost so far plus a guess of the cost left.</li>
<li>It always explores the open cell with the lowest <code>f</code>, and follows parent links back once it reaches the goal.</li>
<li>If <code>h</code> never overestimates, the path is the shortest. Manhattan distance works for 4-direction grids, straight-line distance for maps.</li>
<li><code>h = 0</code> turns A* into Dijkstra. An <code>h</code> that guesses too high makes it fast but wrong.</li>
<li>Use a priority queue for the open list, and skip stale entries instead of updating them.</li>
</ol>
`,headings:[{id:`the-problem`,text:`The Problem`},{id:`the-idea-f-g-h`,text:`The Idea: f = g + h`},{id:`how-a-works`,text:`How A* Works`},{id:`a-worked-example`,text:`A Worked Example`},{id:`why-the-heuristic-matters`,text:`Why the Heuristic Matters`},{id:`a-in-python`,text:`A* in Python`},{id:`complexity`,text:`Complexity`},{id:`a-vs-dijkstra-vs-greedy-best-first`,text:`A* vs Dijkstra vs Greedy Best-First`},{id:`in-short`,text:`In Short`}],parents:[],related:[{title:`Gitleaks Explained: Find Secrets in Your Git Repository`,description:`How to use Gitleaks to find API keys, tokens and passwords in your code and Git history, block them with a pre-commit hook and in CI, handle false positives, and what to do when a secret has leaked.`,date:`2026-12-08`,urlPath:`/blog/essentials/gitleaks-explained/`},{title:`How Meta Runs Android's Cuttlefish Emulator Natively on Apple Silicon Macs`,description:`Cuttlefish, Android's high-fidelity virtual device, only ran on Linux, while most app developers use Macs. What Cuttlefish is, how virtual devices run on QEMU with KVM or Apple's Hypervisor framework, and what Meta changed to bring it to macOS.`,date:`2026-11-27`,urlPath:`/blog/essentials/meta-cuttlefish-on-mac/`},{title:`How Uber Tests Thousands of AI Agent Skills, and What You Can Copy`,description:`Uber went from one AI agent skill to more than 5,000 in a year, used a million times a month. What an agent skill is, why skills need evals, how Uber measures and ranks them, and how to start evaluating your own prompts and skills.`,date:`2026-11-27`,urlPath:`/blog/essentials/uber-agent-skills-evals/`},{title:`nginx2root: What the New nginx Flaws Teach About Protecting Your Origin`,description:`In November 2026, ten nginx vulnerabilities were disclosed, five of them memory corruption bugs called nginx2root. Why a proxy in front of nginx protects from some of them and not others, what "origin protection" means, and the checklist to secure your own servers.`,date:`2026-11-27`,urlPath:`/blog/essentials/cloudflare-nginx2root/`}],relatedPages:[{title:`A* pathfinding visualizer`,description:`Draw walls on a grid, then watch A* head straight for the end, guided by the distance left, and still find a shortest path.`,urlPath:`/visualizers/a-star/`},{title:`Dijkstra's shortest paths visualizer`,description:`Watch Dijkstra's algorithm find the shortest distance from one node to every other, always settling the closest node next.`,urlPath:`/visualizers/dijkstra/`},{title:`Breadth-first search visualizer`,description:`Watch breadth-first search explore a graph in waves: first the start's neighbors, then their neighbors, using a queue.`,urlPath:`/visualizers/breadth-first-search/`},{title:`Data structures and algorithms interview questions`,description:`Practice coding interview questions: an LRU cache, the maximum subarray, cycle detection, merging sorted lists, and course schedules, with Java solutions.`,urlPath:`/interview/algorithms/`}],youtubeId:`KGjp3okCXmk`}})})}));