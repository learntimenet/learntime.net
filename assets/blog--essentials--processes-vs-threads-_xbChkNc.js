import{j as e,t}from"./LoaderHider-BZd0pg-V.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-D7AL8xC2.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Processes vs Threads, Explained Simply`,description:`The difference between a process and a thread in plain English - what each one owns, what threads share, how to see them with ps and /proc, context switches, race conditions, and when to use processes or threads, with a short video.`,date:`2026-12-19`,urlPath:`/blog/essentials/processes-vs-threads/`,html:`<p>Open the task manager on your computer and you will see hundreds of <strong>processes</strong>. Ask why your browser tab froze, why a Java server can serve a thousand requests at once, or why Python code doesn&#39;t get faster with more threads, and the answer always comes back to the same two ideas: <strong>processes</strong> and <strong>threads</strong>. They are also one of the most common interview questions. This guide explains both, what they share, what they don&#39;t, and when to pick one or the other.</p>
<h2 id="program-process-thread">Program, Process, Thread</h2>
<p>Three words that are easy to mix up:</p>
<ul>
<li>A <strong>program</strong> is a file on disk: <code>/usr/bin/python3</code>, <code>chrome.exe</code>, your compiled <code>app.jar</code>. It does nothing on its own.</li>
<li>A <strong>process</strong> is a program that is running. The operating system (OS) loads the program into memory, gives it an ID (the <strong>PID</strong>) and its own resources, and starts it. Run the same program twice and you get two processes.</li>
<li>A <strong>thread</strong> is one line of execution inside a process: the thing that actually runs the code, one instruction after the other. Every process starts with one thread, the <strong>main thread</strong>, and can create more.</li>
</ul>
<p>A simple picture: a process is a kitchen, with its own fridge, tools and ingredients. Threads are the cooks working in it. Two cooks in the same kitchen share everything. Two kitchens share nothing, unless someone carries food from one to the other.</p>
<h2 id="what-a-process-owns">What a Process Owns</h2>
<p>When the OS starts a process, it gives it:</p>
<ul>
<li><strong>Its own memory</strong> (address space): the code, global variables, and the <strong>heap</strong>, where objects you create live.</li>
<li><strong>Open resources</strong>: files, network sockets, pipes. On Linux they are called file descriptors.</li>
<li><strong>An identity</strong>: a PID, a parent process, a user it runs as, environment variables, a current folder.</li>
<li><strong>At least one thread.</strong></li>
</ul>
<p>The key word is <em>own</em>. Process A can&#39;t read or write the memory of process B. If it tries to use an address that isn&#39;t its own, the OS stops it (a &quot;segmentation fault&quot; on Linux). This is called <strong>isolation</strong>, and it&#39;s what keeps a crashing program from taking the whole computer down with it.</p>
<h2 id="what-threads-share-and-what-they-don-t">What Threads Share, and What They Don&#39;t</h2>
<p>All threads in a process share that process&#39;s memory and resources. Each thread only has a few things of its own:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Shared by every thread of a process</th>
<th>Owned by each thread</th>
</tr>
</thead>
<tbody><tr>
<td>The heap: objects, global variables</td>
<td>A <strong>stack</strong>: local variables and function calls</td>
</tr>
<tr>
<td>The program&#39;s code</td>
<td>Registers, including the program counter (next step)</td>
</tr>
<tr>
<td>Open files and sockets</td>
<td>A thread ID</td>
</tr>
<tr>
<td>The PID, user and environment</td>
<td>Its state: running, waiting, ready</td>
</tr>
</tbody></table>
</div>
<p>So a thread is light. Creating one only needs a new stack (often 1 MB or less, set aside but mostly unused) and a little bookkeeping. Creating a process means setting up a whole new address space.</p>
<p>You can see the difference in a few lines of Python. A thread and a process both run the same function, which adds an item to a list:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> threading</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> multiprocessing</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">items </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> []</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">():</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    items.append(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hello"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">if</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> __name__</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ==</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "__main__"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    t </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> threading.Thread(</span><span style="color:#953800;--shiki-dark:#FFA657">target</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">add)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    t.start()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    t.join()</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">    print</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"after thread: "</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, items)</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    p </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> multiprocessing.Process(</span><span style="color:#953800;--shiki-dark:#FFA657">target</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">add)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    p.start()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    p.join()</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">    print</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"after process:"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, items)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>after thread:  ['hello']</span></span>
<span class="line"><span>after process: ['hello']</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The thread changed the main program&#39;s list, because they share memory. The process changed <em>its own copy</em> of the list, which disappeared when it ended: the main program still has one item, not two.</p>
<h2 id="processes-vs-threads-side-by-side">Processes vs Threads Side by Side</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Process</th>
<th>Thread</th>
</tr>
</thead>
<tbody><tr>
<td>What it is</td>
<td>A running program</td>
<td>A line of execution inside a process</td>
</tr>
<tr>
<td>Memory</td>
<td>Its own, isolated</td>
<td>Shared with the other threads of its process</td>
</tr>
<tr>
<td>Cost to create</td>
<td>Higher: a new address space</td>
<td>Lower: a new stack</td>
</tr>
<tr>
<td>Switching between</td>
<td>Slower: the memory map changes too</td>
<td>Faster: same memory map</td>
</tr>
<tr>
<td>Talking to others</td>
<td>Pipes, sockets, files, shared memory (IPC)</td>
<td>Just read and write the same variables</td>
</tr>
<tr>
<td>If it crashes</td>
<td>Other processes keep running</td>
<td>Usually takes the whole process down</td>
</tr>
<tr>
<td>Main danger</td>
<td>Overhead, harder to share data</td>
<td>Race conditions, deadlocks</td>
</tr>
</tbody></table>
</div>
<p>IPC stands for <strong>inter-process communication</strong>: any way for processes to send each other data, because they can&#39;t simply share a variable.</p>
<h2 id="see-them-on-your-machine">See Them on Your Machine</h2>
<p>On Linux, <code>ps</code> lists processes. The <code>nlwp</code> column (&quot;number of lightweight processes&quot;) is the number of threads in each:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ps</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -eo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> pid,nlwp,comm</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>    PID NLWP COMMAND</span></span>
<span class="line"><span>      1    1 systemd</span></span>
<span class="line"><span>    812    1 nginx</span></span>
<span class="line"><span>   1290   11 node</span></span>
<span class="line"><span>   2203   67 java</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Each process gets a folder in <code>/proc</code>, and each of its threads a folder in <code>/proc/&lt;pid&gt;/task</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ls</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /proc/1290/task</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>1290  1291  1292  1293  1294  1295  1296  1297  1298  1299  1300</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The first thread&#39;s ID is the PID itself: that&#39;s the main thread. <code>ps -T -p 1290</code> lists the same threads, and <code>top -H</code> shows threads instead of processes. The numbers above are just an example; run the commands with a PID from your own machine. On macOS, <code>ps -M -p &lt;pid&gt;</code> lists threads, and Activity Monitor has a &quot;Threads&quot; column. On Windows, Task Manager&#39;s &quot;Details&quot; tab can show a &quot;Threads&quot; column too.</p>
<p>Notice that <code>node</code> has 11 threads, even though people say Node.js is single-threaded. Your JavaScript runs on one thread, the event loop, but Node uses other threads for garbage collection and for slow work like reading files.</p>
<h2 id="how-many-run-at-once">How Many Run at Once</h2>
<p>A CPU core runs one thread at a time. A laptop with 8 cores can truly run 8 threads at the same moment: that&#39;s <strong>parallelism</strong>.</p>
<p>Yet your machine has thousands of threads. The OS <strong>scheduler</strong> gives each ready thread a short time slice, a few milliseconds, then pauses it and runs another one. This is a <strong>context switch</strong>: the OS saves the thread&#39;s registers and loads the next one&#39;s. It happens so fast that everything looks like it runs at once: that&#39;s <strong>concurrency</strong>, many tasks making progress, even on one core.</p>
<p>Switching between two threads of the same process is cheaper than switching between two processes, because the memory map stays the same and the CPU&#39;s caches stay useful. That&#39;s one reason threads are popular for servers that juggle many tasks.</p>
<h2 id="the-price-of-sharing-race-conditions">The Price of Sharing: Race Conditions</h2>
<p>Shared memory is fast, but it&#39;s also the main source of bugs. Here, two Java threads each add 1 to a counter a million times:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> class</span><span style="color:#953800;--shiki-dark:#FFA657"> Counter</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    static</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> count</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> static</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> main</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">[] </span><span style="color:#953800;--shiki-dark:#FFA657">args</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">throws</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> InterruptedException {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        Runnable</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> work</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> () </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> i</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1_000_000</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; i</span><span style="color:#CF222E;--shiki-dark:#FF7B72">++</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                count</span><span style="color:#CF222E;--shiki-dark:#FF7B72">++</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        };</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        Thread</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> a</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Thread</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(work);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        Thread</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> b</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Thread</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(work);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        a.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">start</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        b.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">start</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        a.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">join</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        b.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">join</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        System.out.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">println</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(count);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>You&#39;d expect <code>2000000</code>. Run it with <code>java Counter.java</code> and you will most likely get a smaller number, and a different one each time, like <code>1436814</code>. Why? <code>count++</code> looks like one step, but it&#39;s three: read <code>count</code>, add 1, write it back. If both threads read 41 at the same moment, both write 42, and one addition is lost. This is a <strong>race condition</strong>: the result depends on the timing of the threads.</p>
<p>The fixes all make the threads take turns, or make the step indivisible (<strong>atomic</strong>):</p>
<ul>
<li>a <strong>lock</strong>: <code>synchronized</code> in Java, <code>threading.Lock</code> in Python, a mutex in C or Go;</li>
<li>an atomic type: <code>AtomicInteger</code> and <code>count.incrementAndGet()</code> in Java;</li>
<li>or no sharing at all: each thread keeps its own count, and you add them up at the end.</li>
</ul>
<p>Locks bring their own risk: a <strong>deadlock</strong>, when thread 1 holds lock A and waits for lock B, while thread 2 holds B and waits for A. Both wait forever. Processes avoid most of these problems, because they don&#39;t share memory by default.</p>
<h2 id="when-to-use-which">When to Use Which</h2>
<p><strong>Threads</strong> are a good fit when tasks need to share a lot of data, and you want them cheap and quick to start:</p>
<ul>
<li>a web server that handles each request on a thread from a pool (Tomcat in Spring Boot works like this);</li>
<li>a desktop or mobile app that keeps the user interface on the main thread and moves slow work to a background thread, so the screen never freezes;</li>
<li>number crunching split across all cores, in languages that run threads in parallel (Java, C#, C++, Go, Rust).</li>
</ul>
<p><strong>Processes</strong> are a good fit when you want isolation and safety:</p>
<ul>
<li><strong>Browsers</strong>: Chrome, Edge and Firefox run tabs and sites in separate processes, so one crashing or hacked page can&#39;t take down or read the others.</li>
<li><strong>Databases and web servers</strong>: PostgreSQL starts one process per connection; Nginx runs a few worker processes. A bug in one worker doesn&#39;t corrupt the others.</li>
<li><strong>Python CPU work</strong>: in the usual Python build (CPython), the <strong>GIL</strong> (global interpreter lock) lets only one thread run Python code at a time. Threads still help while waiting for the network or disk, but for heavy computing, <code>multiprocessing</code> uses several processes, and so several cores. Python 3.13 added an optional &quot;free-threaded&quot; build without the GIL, but most installs still have it.</li>
<li><strong>Node.js</strong>: one process per core with the <code>cluster</code> module, or <code>worker_threads</code> for CPU-heavy work.</li>
</ul>
<p>Many systems mix both: a few processes for isolation, each with a pool of threads.</p>
<p>There is also a lighter level. <strong>Green threads</strong>, like Go&#39;s goroutines and Java&#39;s virtual threads (Java 21), are managed by the language&#39;s runtime instead of the OS. The runtime runs many of them on a few OS threads, so you can have a million of them, each with a tiny stack. They are still threads in spirit: they share the memory of their process.</p>
<h2 id="common-interview-questions">Common Interview Questions</h2>
<ul>
<li><strong>What is the difference between a process and a thread?</strong> A process is a running program with its own memory and resources; a thread is a unit of execution inside a process. Threads of one process share its memory; processes are isolated from each other.</li>
<li><strong>Why are threads lighter?</strong> Creating one only needs a stack and a few registers, and switching between threads of the same process keeps the same memory map.</li>
<li><strong>What happens if a thread crashes?</strong> In most languages, an unhandled crash like a segmentation fault ends the whole process, with every thread in it. In Java, an uncaught exception ends only that thread, but the shared data it left behind may be half-updated.</li>
<li><strong>How do processes communicate?</strong> With IPC: pipes, sockets, files, message queues, or a shared memory region set up on purpose.</li>
<li><strong>Concurrency or parallelism?</strong> Concurrency is dealing with many tasks at once (taking turns is enough); parallelism is running them at the same moment, on several cores.</li>
</ul>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A <strong>program</strong> is a file; a <strong>process</strong> is a running program, with its own memory, resources and PID.</li>
<li>A <strong>thread</strong> runs code inside a process. Every process has at least one; its threads share the heap, code and open files, and each has its own stack and registers.</li>
<li>Processes are isolated: safer, but heavier, and they need IPC to share data.</li>
<li>Threads are light and share memory: fast to create and switch, but exposed to race conditions and deadlocks. Use locks, atomics or no sharing.</li>
<li>Pick threads for shared, fast work; pick processes for isolation, crash safety, and CPU work in Python.</li>
</ol>
`,headings:[{id:`program-process-thread`,text:`Program, Process, Thread`},{id:`what-a-process-owns`,text:`What a Process Owns`},{id:`what-threads-share-and-what-they-don-t`,text:`What Threads Share, and What They Don't`},{id:`processes-vs-threads-side-by-side`,text:`Processes vs Threads Side by Side`},{id:`see-them-on-your-machine`,text:`See Them on Your Machine`},{id:`how-many-run-at-once`,text:`How Many Run at Once`},{id:`the-price-of-sharing-race-conditions`,text:`The Price of Sharing: Race Conditions`},{id:`when-to-use-which`,text:`When to Use Which`},{id:`common-interview-questions`,text:`Common Interview Questions`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Linux File Permissions Explained: chmod 755, 644 and More`,description:`How Linux file permissions work, in plain English - reading rwxr-xr-x in ls -l, owner, group and others, what read, write and execute mean for files and folders, chmod with numbers (755, 644, 600) and letters (u+x), chown, umask and the special bits, with a short video.`,date:`2026-12-18`,urlPath:`/blog/essentials/linux-file-permissions-explained/`},{title:`The Team Processes to Agree On as a Tech Lead of an Agile Team`,description:`The common processes a tech lead or team lead should define with an agile team, from Definition of Done and code review to releases, incidents and tech debt, with templates you can copy.`,date:`2026-12-17`,urlPath:`/blog/essentials/team-processes-to-agree-on-as-a-tech-lead/`},{title:`How SSH Works, Explained Step by Step`,description:`What SSH is and how it works, step by step - the TCP connection, the key exchange, host keys and known_hosts, logging in with SSH keys, ssh-keygen, ssh-agent, the config file and port forwarding.`,date:`2026-12-14`,urlPath:`/blog/essentials/how-ssh-works/`},{title:`A* Search Algorithm, Explained Step by Step`,description:`How A* finds the shortest path on a grid or a map. The f = g + h score, the open and closed lists, a worked example around a wall, why the heuristic must never overestimate, and a tested Python implementation.`,date:`2026-12-12`,urlPath:`/blog/essentials/a-star-search-algorithm/`}],relatedPages:[{title:`Linux Commands Quiz`,description:`How well do you know the Linux command line? Test yourself on permissions, redirects, pipes, grep, find, and processes.`,urlPath:`/quiz/linux/`},{title:`Java interview questions`,description:`Practice Java interview questions on HashMap and ConcurrentHashMap, JVM memory, garbage collection, concurrency, and records, with clear answers and code.`,urlPath:`/interview/java/`},{title:`JavaScript event loop visualizer`,description:`Watch the call stack, the Web APIs, the microtask and task queues work together, and see why a promise runs before a setTimeout of 0 ms.`,urlPath:`/visualizers/javascript-event-loop/`}],youtubeId:`UIBG7Ih8vA8`}})})}));