import{j as e,t}from"./LoaderHider-BLLmzri8.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-BRVIPYL5.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Processus ou thread, la différence expliquée simplement`,description:`La différence entre un processus et un thread en termes simples : ce que chacun possède, ce que les threads partagent, comment les voir avec ps et /proc, les changements de contexte, les race conditions, et quand utiliser des processus ou des threads.`,date:`2026-12-22`,urlPath:`/fr/blog/essentials/processes-vs-threads/`,html:`<p>Ouvrez le gestionnaire de tâches de votre ordinateur et vous verrez des centaines de <strong>processus</strong>. Demandez pourquoi un onglet de votre navigateur s&#39;est figé, pourquoi un serveur Java peut traiter mille requêtes à la fois, ou pourquoi du code Python ne va pas plus vite avec plus de threads : la réponse revient toujours aux deux mêmes idées, les <strong>processus</strong> et les <strong>threads</strong>. C&#39;est aussi l&#39;une des questions d&#39;entretien les plus courantes. Ce guide explique les deux, ce qu&#39;ils partagent, ce qu&#39;ils ne partagent pas, et quand choisir l&#39;un ou l&#39;autre.</p>
<h2 id="programme-processus-thread">Programme, processus, thread</h2>
<p>Trois mots faciles à confondre :</p>
<ul>
<li>Un <strong>programme</strong> est un fichier sur le disque : <code>/usr/bin/python3</code>, <code>chrome.exe</code>, votre <code>app.jar</code> compilé. Tout seul, il ne fait rien.</li>
<li>Un <strong>processus</strong> est un programme en cours d&#39;exécution. Le système d&#39;exploitation (OS) charge le programme en mémoire, lui donne un identifiant (le <strong>PID</strong>) et ses propres ressources, puis le démarre. Lancez deux fois le même programme et vous obtenez deux processus.</li>
<li>Un <strong>thread</strong> (fil d&#39;exécution) est une suite d&#39;instructions exécutée à l&#39;intérieur d&#39;un processus : c&#39;est lui qui fait vraiment tourner le code, une instruction après l&#39;autre. Chaque processus démarre avec un thread, le <strong>thread principal</strong>, et peut en créer d&#39;autres.</li>
</ul>
<p>Une image simple : un processus est une cuisine, avec son frigo, ses ustensiles et ses ingrédients. Les threads sont les cuisiniers qui y travaillent. Deux cuisiniers dans la même cuisine partagent tout. Deux cuisines ne partagent rien, sauf si quelqu&#39;un porte des plats de l&#39;une à l&#39;autre.</p>
<h2 id="ce-qu-un-processus-possede">Ce qu&#39;un processus possède</h2>
<p>Quand l&#39;OS démarre un processus, il lui donne :</p>
<ul>
<li><strong>Sa propre mémoire</strong> (espace d&#39;adressage) : le code, les variables globales et le <strong>heap</strong> (le tas), où vivent les objets que vous créez.</li>
<li><strong>Des ressources ouvertes</strong> : fichiers, sockets réseau, pipes. Sous Linux, on les appelle des descripteurs de fichier.</li>
<li><strong>Une identité</strong> : un PID, un processus parent, l&#39;utilisateur sous lequel il tourne, des variables d&#39;environnement, un dossier courant.</li>
<li><strong>Au moins un thread.</strong></li>
</ul>
<p>Le mot important est <em>propre</em>. Le processus A ne peut ni lire ni modifier la mémoire du processus B. S&#39;il essaie d&#39;utiliser une adresse qui n&#39;est pas à lui, l&#39;OS l&#39;arrête (une « segmentation fault » sous Linux). C&#39;est ce qu&#39;on appelle l&#39;<strong>isolation</strong>, et c&#39;est ce qui empêche un programme qui plante d&#39;entraîner tout l&#39;ordinateur avec lui.</p>
<h2 id="ce-que-les-threads-partagent-ou-non">Ce que les threads partagent ou non</h2>
<p>Tous les threads d&#39;un processus partagent sa mémoire et ses ressources. Chaque thread n&#39;a que peu de choses à lui :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Partagé par tous les threads d&#39;un processus</th>
<th>Propre à chaque thread</th>
</tr>
</thead>
<tbody><tr>
<td>Le heap : objets, variables globales</td>
<td>Une <strong>pile</strong> (stack) : variables locales et appels de fonctions</td>
</tr>
<tr>
<td>Le code du programme</td>
<td>Les registres, dont le compteur ordinal (la prochaine instruction)</td>
</tr>
<tr>
<td>Les fichiers et sockets ouverts</td>
<td>Un identifiant de thread</td>
</tr>
<tr>
<td>Le PID, l&#39;utilisateur et l&#39;environnement</td>
<td>Son état : en cours d&#39;exécution, en attente, prêt</td>
</tr>
</tbody></table>
</div>
<p>Un thread est donc léger. Pour en créer un, il suffit d&#39;une nouvelle pile (souvent 1 Mo ou moins, réservé mais presque entièrement inutilisé) et d&#39;un peu de gestion interne. Créer un processus demande de mettre en place tout un nouvel espace d&#39;adressage.</p>
<p>Quelques lignes de Python suffisent pour voir la différence. Un thread et un processus exécutent la même fonction, qui ajoute un élément à une liste :</p>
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
<span class="line"><span>after process: ['hello']</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le thread a modifié la liste du programme principal, car ils partagent la mémoire. Le processus a modifié <em>sa propre copie</em> de la liste, qui a disparu quand il s&#39;est terminé : le programme principal a toujours un élément, pas deux.</p>
<h2 id="processus-et-threads-cote-a-cote">Processus et threads côte à côte</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Processus</th>
<th>Thread</th>
</tr>
</thead>
<tbody><tr>
<td>Ce que c&#39;est</td>
<td>Un programme en cours d&#39;exécution</td>
<td>Un fil d&#39;exécution dans un processus</td>
</tr>
<tr>
<td>Mémoire</td>
<td>La sienne, isolée</td>
<td>Partagée avec les autres threads de son processus</td>
</tr>
<tr>
<td>Coût de création</td>
<td>Plus élevé : un nouvel espace d&#39;adressage</td>
<td>Plus faible : une nouvelle pile</td>
</tr>
<tr>
<td>Passer de l&#39;un à l&#39;autre</td>
<td>Plus lent : l&#39;espace mémoire change aussi</td>
<td>Plus rapide : même espace mémoire</td>
</tr>
<tr>
<td>Parler aux autres</td>
<td>Pipes, sockets, fichiers, mémoire partagée (IPC)</td>
<td>Il suffit de lire et d&#39;écrire les mêmes variables</td>
</tr>
<tr>
<td>S&#39;il plante</td>
<td>Les autres processus continuent</td>
<td>Il entraîne en général tout le processus</td>
</tr>
<tr>
<td>Principal danger</td>
<td>Le surcoût, des données plus difficiles à partager</td>
<td>Les race conditions, les deadlocks</td>
</tr>
</tbody></table>
</div>
<p>IPC signifie <strong>inter-process communication</strong> (communication entre processus) : tout moyen pour des processus de s&#39;envoyer des données, puisqu&#39;ils ne peuvent pas simplement partager une variable.</p>
<h2 id="les-voir-sur-votre-machine">Les voir sur votre machine</h2>
<p>Sous Linux, <code>ps</code> liste les processus. La colonne <code>nlwp</code> (« number of lightweight processes », nombre de processus légers) donne le nombre de threads de chacun :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ps</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -eo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> pid,nlwp,comm</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>    PID NLWP COMMAND</span></span>
<span class="line"><span>      1    1 systemd</span></span>
<span class="line"><span>    812    1 nginx</span></span>
<span class="line"><span>   1290   11 node</span></span>
<span class="line"><span>   2203   67 java</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Chaque processus a un dossier dans <code>/proc</code>, et chacun de ses threads un dossier dans <code>/proc/&lt;pid&gt;/task</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ls</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /proc/1290/task</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>1290  1291  1292  1293  1294  1295  1296  1297  1298  1299  1300</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>L&#39;identifiant du premier thread est le PID lui-même : c&#39;est le thread principal. <code>ps -T -p 1290</code> liste les mêmes threads, et <code>top -H</code> affiche les threads au lieu des processus. Les nombres ci-dessus ne sont qu&#39;un exemple ; lancez les commandes avec un PID de votre machine. Sous macOS, <code>ps -M -p &lt;pid&gt;</code> liste les threads, et le Moniteur d&#39;activité a une colonne « Threads ». Sous Windows, l&#39;onglet « Détails » du Gestionnaire des tâches peut aussi afficher une colonne « Threads ».</p>
<p>Remarquez que <code>node</code> a 11 threads, alors qu&#39;on dit souvent que Node.js n&#39;en a qu&#39;un. Votre JavaScript tourne bien sur un seul thread, l&#39;event loop, mais Node en utilise d&#39;autres pour le garbage collector et pour les tâches lentes, comme la lecture de fichiers.</p>
<h2 id="combien-tournent-en-meme-temps">Combien tournent en même temps</h2>
<p>Un cœur de processeur exécute un thread à la fois. Un ordinateur portable à 8 cœurs peut vraiment exécuter 8 threads au même instant : c&#39;est le <strong>parallélisme</strong>.</p>
<p>Pourtant, votre machine a des milliers de threads. L&#39;<strong>ordonnanceur</strong> (scheduler) de l&#39;OS donne à chaque thread prêt une courte tranche de temps, quelques millisecondes, puis le met en pause et en exécute un autre. C&#39;est un <strong>changement de contexte</strong> (context switch) : l&#39;OS sauvegarde les registres du thread et charge ceux du suivant. Tout va si vite que tout semble tourner en même temps : c&#39;est la <strong>concurrence</strong> (concurrency), plusieurs tâches qui avancent, même sur un seul cœur.</p>
<p>Passer d&#39;un thread à un autre dans le même processus coûte moins cher que passer d&#39;un processus à un autre, car l&#39;espace mémoire reste le même et les caches du processeur restent utiles. C&#39;est une des raisons du succès des threads pour les serveurs qui jonglent avec beaucoup de tâches.</p>
<h2 id="le-prix-du-partage-les-race-conditions">Le prix du partage, les race conditions</h2>
<p>La mémoire partagée est rapide, mais c&#39;est aussi la principale source de bugs. Ici, deux threads Java ajoutent chacun 1 à un compteur, un million de fois :</p>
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
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>On s&#39;attend à <code>2000000</code>. Lancez-le avec <code>java Counter.java</code> et vous obtiendrez très probablement un nombre plus petit, et différent à chaque fois, comme <code>1436814</code>. Pourquoi ? <code>count++</code> ressemble à une seule étape, mais il y en a trois : lire <code>count</code>, ajouter 1, réécrire le résultat. Si les deux threads lisent 41 au même moment, ils écrivent tous les deux 42, et une addition est perdue. C&#39;est une <strong>race condition</strong> : le résultat dépend du moment où chaque thread s&#39;exécute.</p>
<p>Les solutions reviennent toutes à faire passer les threads chacun leur tour, à rendre l&#39;étape indivisible (<strong>atomique</strong>), ou à éviter le partage :</p>
<ul>
<li>un <strong>verrou</strong> : <code>synchronized</code> en Java, <code>threading.Lock</code> en Python, un mutex en C ou en Go ;</li>
<li>un type atomique : <code>AtomicInteger</code> et <code>count.incrementAndGet()</code> en Java ;</li>
<li>ou aucun partage : chaque thread garde son propre compte, et vous les additionnez à la fin.</li>
</ul>
<p>Les verrous apportent leur propre risque : le <strong>deadlock</strong> (interblocage), quand le thread 1 détient le verrou A et attend le verrou B, pendant que le thread 2 détient B et attend A. Les deux attendent pour toujours. Les processus évitent la plupart de ces problèmes, car ils ne partagent pas de mémoire par défaut.</p>
<h2 id="quand-utiliser-l-un-ou-l-autre">Quand utiliser l&#39;un ou l&#39;autre</h2>
<p>Les <strong>threads</strong> conviennent bien quand les tâches doivent partager beaucoup de données, et que vous les voulez peu coûteuses et rapides à démarrer :</p>
<ul>
<li>un serveur web qui traite chaque requête sur un thread pris dans un pool (Tomcat fonctionne ainsi dans Spring Boot) ;</li>
<li>une application de bureau ou mobile qui garde l&#39;interface sur le thread principal et déplace le travail lent vers un thread en arrière-plan, pour que l&#39;écran ne se fige jamais ;</li>
<li>du calcul réparti sur tous les cœurs, dans les langages qui exécutent les threads en parallèle (Java, C#, C++, Go, Rust).</li>
</ul>
<p>Les <strong>processus</strong> conviennent bien quand vous cherchez l&#39;isolation et la sécurité :</p>
<ul>
<li><strong>Les navigateurs</strong> : Chrome, Edge et Firefox font tourner les onglets et les sites dans des processus séparés. Une page qui plante ou qui est piratée ne peut donc ni entraîner les autres dans sa chute, ni les lire.</li>
<li><strong>Les bases de données et les serveurs web</strong> : PostgreSQL démarre un processus par connexion ; Nginx fait tourner quelques processus workers. Un bug dans un worker ne corrompt pas les autres.</li>
<li><strong>Le calcul en Python</strong> : dans la version habituelle de Python (CPython), le <strong>GIL</strong> (global interpreter lock, verrou global de l&#39;interpréteur) ne laisse qu&#39;un seul thread à la fois exécuter du code Python. Les threads restent utiles pendant l&#39;attente du réseau ou du disque, mais pour le calcul lourd, <code>multiprocessing</code> utilise plusieurs processus, et donc plusieurs cœurs. Python 3.13 a ajouté une version optionnelle sans GIL, dite « free-threaded », mais la plupart des installations l&#39;ont encore.</li>
<li><strong>Node.js</strong> : un processus par cœur avec le module <code>cluster</code>, ou <code>worker_threads</code> pour les tâches gourmandes en calcul.</li>
</ul>
<p>Beaucoup de systèmes combinent les deux : quelques processus pour l&#39;isolation, chacun avec un pool de threads.</p>
<p>Il existe aussi un niveau plus léger. Les <strong>green threads</strong>, comme les goroutines de Go et les threads virtuels de Java (Java 21), sont gérés par le runtime du langage et non par l&#39;OS. Le runtime en fait tourner beaucoup sur quelques threads de l&#39;OS : vous pouvez donc en avoir un million, chacun avec une pile minuscule. Dans l&#39;esprit, ce sont toujours des threads : ils partagent la mémoire de leur processus.</p>
<h2 id="questions-d-entretien-courantes">Questions d&#39;entretien courantes</h2>
<ul>
<li><strong>Quelle est la différence entre un processus et un thread ?</strong> Un processus est un programme en cours d&#39;exécution, avec sa mémoire et ses ressources ; un thread est une unité d&#39;exécution à l&#39;intérieur d&#39;un processus. Les threads d&#39;un même processus partagent sa mémoire ; les processus sont isolés les uns des autres.</li>
<li><strong>Pourquoi les threads sont-ils plus légers ?</strong> En créer un ne demande qu&#39;une pile et quelques registres, et passer d&#39;un thread à un autre dans le même processus conserve le même espace mémoire.</li>
<li><strong>Que se passe-t-il si un thread plante ?</strong> Dans la plupart des langages, un plantage non géré, comme une segmentation fault, met fin à tout le processus, avec tous ses threads. En Java, une exception non attrapée ne termine que ce thread, mais les données partagées qu&#39;il laisse derrière lui peuvent être à moitié mises à jour.</li>
<li><strong>Comment les processus communiquent-ils ?</strong> Par IPC : des pipes, des sockets, des fichiers, des files de messages, ou une zone de mémoire partagée créée exprès.</li>
<li><strong>Concurrence ou parallélisme ?</strong> La concurrence, c&#39;est gérer plusieurs tâches à la fois (chacune son tour suffit) ; le parallélisme, c&#39;est les exécuter au même instant, sur plusieurs cœurs.</li>
</ul>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Un <strong>programme</strong> est un fichier ; un <strong>processus</strong> est un programme en cours d&#39;exécution, avec sa mémoire, ses ressources et son PID.</li>
<li>Un <strong>thread</strong> exécute du code dans un processus. Chaque processus en a au moins un ; ses threads partagent le heap, le code et les fichiers ouverts, et chacun a sa propre pile et ses registres.</li>
<li>Les processus sont isolés : plus sûrs, mais plus lourds, et il leur faut de l&#39;IPC pour partager des données.</li>
<li>Les threads sont légers et partagent la mémoire : rapides à créer et à alterner, mais exposés aux race conditions et aux deadlocks. Utilisez des verrous, des types atomiques, ou ne partagez rien.</li>
<li>Choisissez les threads pour un travail rapide sur des données partagées ; choisissez les processus pour l&#39;isolation, la résistance aux plantages et le calcul en Python.</li>
</ol>
`,headings:[{id:`programme-processus-thread`,text:`Programme, processus, thread`},{id:`ce-qu-un-processus-possede`,text:`Ce qu'un processus possède`},{id:`ce-que-les-threads-partagent-ou-non`,text:`Ce que les threads partagent ou non`},{id:`processus-et-threads-cote-a-cote`,text:`Processus et threads côte à côte`},{id:`les-voir-sur-votre-machine`,text:`Les voir sur votre machine`},{id:`combien-tournent-en-meme-temps`,text:`Combien tournent en même temps`},{id:`le-prix-du-partage-les-race-conditions`,text:`Le prix du partage, les race conditions`},{id:`quand-utiliser-l-un-ou-l-autre`,text:`Quand utiliser l'un ou l'autre`},{id:`questions-d-entretien-courantes`,text:`Questions d'entretien courantes`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`12 projets web concrets pour maîtriser HTML, CSS et JavaScript`,description:`Construisez et déployez 12 applications web concrètes : liste de tâches, application météo, lecteur audio, générateur de QR code et bien d'autres. Parfait pour votre portfolio, avec le code source complet !`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/12-practical-web-projects-using-html-css-and-javascript/`},{title:`Claude Certified Associate (Foundations)\xA0: guide de révision`,description:`Ce que couvre l'examen Claude Certified Associate – Foundations, domaine par domaine, avec les notions à connaître, des conseils pour l'examen, un plan de révision et un examen blanc gratuit pour vérifier que vous êtes prêt.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/claude-certified-associate-foundations-study-guide/`},{title:`Comment annuler presque tout dans Git`,description:`Un commit sur la mauvaise branche, une branche supprimée, ou un push que vous n'auriez pas dû faire ? Voici comment réparer les erreurs Git courantes, des changements non indexés aux commits perdus, et quelles commandes sont sûres sur une branche partagée.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/how-to-undo-almost-anything-in-git/`},{title:`Comment fonctionne SSH, expliqué étape par étape`,description:`Ce qu'est SSH et comment il fonctionne, étape par étape : la connexion TCP, l'échange de clés, les clés d'hôte et known_hosts, la connexion avec des clés SSH, ssh-keygen, ssh-agent, le fichier de configuration et la redirection de port.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/how-ssh-works/`}],relatedPages:[]}})})}));