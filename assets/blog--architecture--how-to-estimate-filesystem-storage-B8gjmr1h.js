import{j as e,t}from"./LoaderHider-Dzvs5Ya-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C4jjzc5N.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`How to Estimate Filesystem Storage for an Application`,description:`A step-by-step way to estimate how much disk an application needs. Count what you store, measure real file sizes, add retention, copies, filesystem overhead and headroom, with worked examples for uploads, logs and databases.`,date:`2026-12-09`,urlPath:`/blog/architecture/how-to-estimate-filesystem-storage/`,html:`<p>Someone asks &quot;how big a disk do we need?&quot;, and the honest answer is a calculation, not a guess. You count what the application writes, measure how big each piece is, multiply by how long you keep it and how many copies exist, then add room for the filesystem and for the next year of growth. Done once with real numbers, it takes about fifteen minutes and saves you a full disk at 3 a.m.</p>
<h2 id="the-formula">The Formula</h2>
<p>Almost every storage estimate is the same multiplication:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>storage = items per day × size per item × days kept × copies ÷ max fill ratio</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-table-scroll><table>
<thead>
<tr>
<th>Part</th>
<th>Question it answers</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Items per day</td>
<td>How many files, rows or log lines do we write each day?</td>
<td>30,000 photos</td>
</tr>
<tr>
<td>Size per item</td>
<td>How big is one, on average, with everything attached?</td>
<td>2.8 MB</td>
</tr>
<tr>
<td>Days kept</td>
<td>How long until we delete it? &quot;Forever&quot; means plan per year</td>
<td>365</td>
</tr>
<tr>
<td>Copies</td>
<td>Replicas, backups, old versions</td>
<td>3</td>
</tr>
<tr>
<td>Max fill</td>
<td>How full may the disk get before it hurts?</td>
<td>0.7 (70% full)</td>
</tr>
</tbody></table>
</div>
<p>Do it separately for each kind of data (uploads, logs, database, backups), because each one has its own size, retention and copies. Then add them up.</p>
<h2 id="step-1-list-what-the-app-writes">Step 1: List What the App Writes</h2>
<p>Go through the application and write down everything that ends up on disk. People remember the main data and forget the rest:</p>
<ul>
<li><strong>User files</strong>: uploads, attachments, avatars, exports.</li>
<li><strong>Derived files</strong>: thumbnails, resized images, transcoded videos, generated PDFs.</li>
<li><strong>Database</strong>: table data, indexes, the write-ahead log (WAL), temporary files for big sorts.</li>
<li><strong>Logs</strong>: application logs, access logs, audit logs.</li>
<li><strong>Caches and queues</strong>: local caches, message queue segments, search indexes.</li>
<li><strong>Backups and snapshots</strong>: often the biggest item, and often on the same disk by mistake.</li>
<li><strong>The system itself</strong>: OS, container images, build artifacts, a few GB that never goes away.</li>
</ul>
<h2 id="step-2-measure-the-size-of-one-item">Step 2: Measure the Size of One Item</h2>
<p>Don&#39;t guess sizes; measure them on real data. If the app already runs somewhere, a few commands give you the numbers:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Total size of a folder, as the disk counts it</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">du</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -sh</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /var/app/uploads</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Number of files in it</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">find</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /var/app/uploads</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -type</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> f</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> |</span><span style="color:#953800;--shiki-dark:#FFA657"> wc</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -l</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Average file size in bytes</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">find</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /var/app/uploads</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -type</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> f</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -printf</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> '%s\\n'</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> |</span><span style="color:#953800;--shiki-dark:#FFA657"> awk</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> '{ s += $1 } END { print s / NR }'</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># How full each disk is, in space and in inodes</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">df</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -h</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">df</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -i</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>For a database, ask the database. In PostgreSQL, for example:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> relname,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">       pg_size_pretty(pg_total_relation_size(relid)) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> total_with_indexes,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">       n_live_tup </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> rows</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> pg_stat_user_tables</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> pg_total_relation_size(relid) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">LIMIT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 10</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Divide the total by the number of rows to get bytes per row, <strong>indexes included</strong>. Indexes often add 30% to 100% on top of the table data, so a row that is 200 bytes of columns can cost 400 bytes on disk.</p>
<p>If nothing runs yet, build a sample: upload 50 typical files, insert 10,000 realistic rows, write a minute of logs, then measure those. Use the <strong>average</strong> for totals, and look at the biggest files too: if 1% of uploads are 500 MB videos, they may be half your storage.</p>
<h2 id="step-3-multiply-by-time">Step 3: Multiply by Time</h2>
<p>Turn traffic into items per day. There are <strong>86,400 seconds in a day</strong>, a number worth remembering:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Rate</th>
<th>Per day</th>
<th>Per year</th>
</tr>
</thead>
<tbody><tr>
<td>1 per second</td>
<td>86,400</td>
<td>~31.5 million</td>
</tr>
<tr>
<td>100 per second</td>
<td>8.64 M</td>
<td>~3.15 billion</td>
</tr>
<tr>
<td>1 MB per second</td>
<td>86.4 GB</td>
<td>~31.5 TB</td>
</tr>
<tr>
<td>10,000 uploads/day</td>
<td>10,000</td>
<td>3.65 million</td>
</tr>
</tbody></table>
</div>
<p>Then decide how long each kind of data stays:</p>
<ul>
<li><strong>Logs</strong>: usually 7 to 90 days, then deleted or moved to cheaper storage.</li>
<li><strong>User files and database rows</strong>: usually kept until the user deletes them, so plan <strong>per year</strong> and repeat the estimate every year.</li>
<li><strong>Backups</strong>: depends on the policy, like 7 daily + 4 weekly + 12 monthly.</li>
</ul>
<p>Add growth: if users grow 5% a month, the traffic at the end of the year is about 1.8 times the traffic at the start (1.05¹² ≈ 1.8), so size the year on the higher number, not today&#39;s.</p>
<h2 id="step-4-count-the-copies">Step 4: Count the Copies</h2>
<p>One file in the app is rarely one file on disk:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Copy</th>
<th>Typical factor</th>
</tr>
</thead>
<tbody><tr>
<td>RAID 1 or a mirrored volume</td>
<td>×2</td>
</tr>
<tr>
<td>Database replica</td>
<td>×1 per replica</td>
</tr>
<tr>
<td>Distributed storage (HDFS…)</td>
<td>×3 by default</td>
</tr>
<tr>
<td>Erasure coding (like 4+2)</td>
<td>×1.5</td>
</tr>
<tr>
<td>Object versioning</td>
<td>depends on how often files change</td>
</tr>
<tr>
<td>Backups</td>
<td>full copy + changes kept by the policy</td>
</tr>
</tbody></table>
</div>
<p>Managed storage like S3 or a cloud disk already replicates behind the scenes, and you pay for the size you store, not for their copies. Your own replicas and backups still count.</p>
<h2 id="step-5-add-filesystem-overhead">Step 5: Add Filesystem Overhead</h2>
<p>The disk never holds exactly what <code>ls</code> shows. Four things eat space:</p>
<p><strong>Block size.</strong> Most filesystems (ext4, XFS, NTFS) store files in 4 KiB blocks by default, so a 1 KB file still takes 4 KiB. A million 1 KB files are 1 GB of data but about 4 GB of disk. Compare the two with <code>du</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">du</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -sh</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --apparent-size</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /var/app/thumbnails</span><span style="color:#6E7781;--shiki-dark:#8B949E">   # sum of file sizes</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">du</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -sh</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /var/app/thumbnails</span><span style="color:#6E7781;--shiki-dark:#8B949E">                   # what the disk actually uses</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Inodes.</strong> Each file uses one inode, and ext4 creates a fixed number of them when the disk is formatted: by default one per 16 KiB, so a 1 TB disk gets roughly 61 million. An app that writes millions of tiny files can run out of inodes while <code>df -h</code> still shows free space. <code>df -i</code> shows it. XFS and Btrfs allocate inodes on demand and don&#39;t have this problem in the same way.</p>
<p><strong>Reserved space.</strong> ext4 reserves 5% of the disk for root by default, so a 1 TB disk shows about 50 GB less free space to your app (<code>tune2fs -m 1</code> lowers it on data disks).</p>
<p><strong>Units.</strong> Disks are sold in decimal units, operating systems often show binary ones. A &quot;1 TB&quot; disk is 10¹² bytes, which <code>df -h</code> shows as about 931 GiB, 7% less before you write anything.</p>
<h2 id="step-6-leave-headroom">Step 6: Leave Headroom</h2>
<p>Never plan to fill a disk to 100%. Many systems slow down or misbehave well before:</p>
<ul>
<li>Databases need free space for vacuuming, rebuilding indexes and big sorts. PostgreSQL&#39;s <code>VACUUM FULL</code> needs room for a full copy of the table.</li>
<li>Filesystems fragment and slow down as they get close to full, and copy-on-write ones like Btrfs and ZFS may need free space even to delete files.</li>
<li>Logs spike during incidents, exactly when you don&#39;t want a full disk.</li>
</ul>
<p>A common rule is to plan for <strong>60% to 70% full</strong> at the end of the planning period, and alert at 80%. Dividing by 0.7 adds about 43% to the estimate.</p>
<h2 id="worked-example-a-photo-app">Worked Example: A Photo App</h2>
<p>An app with 100,000 users, of whom 10% upload 3 photos a day.</p>
<p><strong>Uploads</strong></p>
<ol>
<li>Items: 10,000 users × 3 = <strong>30,000 photos per day</strong>.</li>
<li>Size: the measured average original is 2.5 MB, and three thumbnail sizes add 0.3 MB, so <strong>2.8 MB per photo</strong>.</li>
<li>Per day: 30,000 × 2.8 MB = <strong>84 GB per day</strong>.</li>
<li>Per year: 84 GB × 365 ≈ <strong>30.7 TB</strong>.</li>
<li>Copies: stored in object storage that replicates for you, plus a cross-region backup copy: ×2, so <strong>61.4 TB</strong>.</li>
</ol>
<p><strong>Database</strong> (one row per photo, plus likes and comments)</p>
<ol>
<li>Measured 1.2 KB per photo across all tables, indexes included.</li>
<li>30,000 × 1.2 KB × 365 ≈ <strong>13 GB per year</strong>. Tiny next to the photos, which is typical: files outweigh metadata.</li>
<li>Primary + 1 replica + backups of 7 dailies (incremental, call it ×1.5): 13 GB × 3.5 ≈ <strong>46 GB</strong>.</li>
<li>With 70% max fill: 46 ÷ 0.7 ≈ <strong>66 GB</strong> per database server. Buy 100 GB to have room for a second year.</li>
</ol>
<p><strong>Logs</strong></p>
<ol>
<li>50 requests per second on average, 1 KB per log line: 50 KB/s × 86,400 ≈ <strong>4.3 GB per day</strong>.</li>
<li>Gzip usually shrinks text logs 5 to 10 times: say <strong>0.6 GB per day</strong> compressed.</li>
<li>30 days kept: ≈ <strong>18 GB</strong>, plus today&#39;s uncompressed file, so plan <strong>25 GB</strong>.</li>
</ol>
<p><strong>Total for year one</strong>: about 61 TB of object storage, plus about 100 GB per database server and 25 GB of log disk per app server. Now the big number is clearly the photos, and it&#39;s where to spend effort: better compression (WebP or AVIF thumbnails), deleting originals nobody looks at, or moving old photos to a colder, cheaper storage class.</p>
<h2 id="common-mistakes">Common Mistakes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Mistake</th>
<th>What happens</th>
<th>Fix</th>
</tr>
</thead>
<tbody><tr>
<td>Forgetting indexes</td>
<td>The database is twice the size you planned</td>
<td>Measure with <code>pg_total_relation_size</code> or similar</td>
</tr>
<tr>
<td>Forgetting derived files</td>
<td>Thumbnails and versions double the upload storage</td>
<td>List everything the app writes (Step 1)</td>
</tr>
<tr>
<td>Millions of tiny files on ext4</td>
<td>&quot;No space left on device&quot; with free space in <code>df -h</code></td>
<td>Check <code>df -i</code>, group small files, or use XFS</td>
</tr>
<tr>
<td>Backups on the same disk</td>
<td>The disk fills twice as fast, and backups are useless</td>
<td>Back up to another disk, server or bucket</td>
</tr>
<tr>
<td>No log rotation</td>
<td>One log file grows until the disk is full</td>
<td>Rotate, compress and delete with logrotate</td>
</tr>
<tr>
<td>Planning for 100% full</td>
<td>Slow writes, failed vacuums, outage during a spike</td>
<td>Plan for 70% full, alert at 80%</td>
</tr>
<tr>
<td>Using today&#39;s traffic for the whole year</td>
<td>The disk is full in month eight</td>
<td>Multiply by expected growth</td>
</tr>
<tr>
<td>Mixing GB and GiB</td>
<td>7% to 10% less space than expected</td>
<td>Use one unit, and remember <code>df</code> shows GiB</td>
</tr>
</tbody></table>
</div>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>List everything the app writes: user files, derived files, database, logs, caches, backups.</li>
<li>Measure the real size of one item, indexes and thumbnails included, with <code>du</code>, <code>find</code> and the database&#39;s own size functions.</li>
<li>Multiply by items per day and by the days you keep it; plan per year for data kept forever, and add growth.</li>
<li>Multiply by the copies: replicas, RAID, backups, versions.</li>
<li>Add filesystem overhead: 4 KiB blocks, inodes, reserved space and GB vs GiB.</li>
<li>Divide by 0.7 so the disk is at most 70% full at the end of the period, alert at 80%, and redo the estimate with real numbers every few months.</li>
</ol>
`,headings:[{id:`the-formula`,text:`The Formula`},{id:`step-1-list-what-the-app-writes`,text:`Step 1: List What the App Writes`},{id:`step-2-measure-the-size-of-one-item`,text:`Step 2: Measure the Size of One Item`},{id:`step-3-multiply-by-time`,text:`Step 3: Multiply by Time`},{id:`step-4-count-the-copies`,text:`Step 4: Count the Copies`},{id:`step-5-add-filesystem-overhead`,text:`Step 5: Add Filesystem Overhead`},{id:`step-6-leave-headroom`,text:`Step 6: Leave Headroom`},{id:`worked-example-a-photo-app`,text:`Worked Example: A Photo App`},{id:`common-mistakes`,text:`Common Mistakes`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Docker vs Kubernetes: What Each One Does and When You Need Both`,description:`Docker packages and runs containers; Kubernetes runs many of them across many machines and keeps them healthy. Learn what each one does, how they fit together, pods, deployments and services, and when Docker Compose is enough.`,date:`2026-11-30`,urlPath:`/blog/architecture/docker-vs-kubernetes/`},{title:`Monolith vs Microservices: How to Choose, with Spring Boot Examples`,description:`What microservices really cost, when a monolith is the better choice, and how a modular monolith gets you most of the benefits. Data ownership, network failures, sagas, timeouts and circuit breakers, and how to split a monolith safely.`,date:`2026-11-30`,urlPath:`/blog/architecture/monolith-vs-microservices/`},{title:`How to Approach a System Design Interview`,description:`A repeatable plan for a 45-minute system design interview, from requirements and estimates to the high-level design, deep dives and trade-offs, with the mistakes that cost candidates the most.`,date:`2026-11-24`,urlPath:`/blog/architecture/how-to-approach-a-system-design-interview/`},{title:`Latency, Throughput and the Numbers Every Engineer Should Know`,description:`How fast memory, disks and networks really are, the difference between latency and throughput, and how to estimate the load of a system on the back of an envelope before you design it.`,date:`2026-11-24`,urlPath:`/blog/architecture/latency-numbers-every-engineer-should-know/`}],relatedPages:[{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}]}})})}));