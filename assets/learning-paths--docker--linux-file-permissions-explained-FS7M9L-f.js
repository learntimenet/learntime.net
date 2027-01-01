import{j as e,t}from"./LoaderHider-F6abAsS-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-CZSiEeXQ.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`docker`,name:`Docker`,description:`A step-by-step path to learn Docker: what containers are, images and containers, Dockerfiles, volumes and networks, Docker Compose, publishing images, and Docker interview questions.`,keywords:`learn docker, docker roadmap, docker learning path, docker for beginners, docker tutorial step by step, how to learn docker, dockerfile tutorial, docker compose tutorial, docker volumes and networks, docker interview preparation`,level:`Beginner`,added:`2026-12-19`,prerequisites:`You can use a terminal and have built a small app in any language.`,accentClassName:`bg-cyan-500`,stages:[{title:`Why Containers`,description:`Start with the problem Docker solves: an app that runs the same way on your laptop, a teammate's machine and a server.`,steps:[{id:`docker-vs-virtual-machines`,href:`/blog/architecture/docker-vs-virtual-machines/`,url:`/learning-paths/docker/docker-vs-virtual-machines/`,note:`What a container is, how it differs from a virtual machine, and why containers start in a second and use so little memory.`,minutes:20,title:`Docker vs Virtual Machines: What's the Difference?`,kind:`Article`},{id:`linux-command-line`,href:`/blog/cheatsheet/linux-command-line/`,url:`/learning-paths/docker/linux-command-line/`,note:"Most images are small Linux systems. Knowing `ls`, `cat`, `ps` and environment variables helps a lot when you open a shell inside a container.",minutes:30,title:`Linux Command Line Cheat Sheet`,kind:`Cheat sheet`}]},{title:`Images and Containers`,description:`Learn the two words you will use every day: an image is the packaged app, a container is a running copy of it.`,steps:[{id:`docker-images-and-containers-explained-pull-run-stop-and-remove`,href:`#coming-soon-docker-images-and-containers-explained-pull-run-stop-and-remove`,url:`/learning-paths/docker/docker-images-and-containers-explained-pull-run-stop-and-remove/`,note:"Pull an image, run it, look at its logs, open a shell with `docker exec`, then stop and remove it. The basic loop of every Docker session.",minutes:30,title:`Docker Images and Containers Explained: Pull, Run, Stop and Remove`,kind:`Coming soon`,comingSoon:!0},{id:`docker`,href:`/blog/cheatsheet/docker/`,url:`/learning-paths/docker/docker/`,note:"Keep the commands you just used in one place: `docker run`, `ps`, `logs`, `exec`, `images` and cleaning up with `prune`.",minutes:25,title:`Docker CheatSheet`,kind:`Cheat sheet`},{id:`docker-playground`,href:`/playgrounds/docker/`,url:`/learning-paths/docker/docker-playground/`,note:`Practice in a simulated terminal, with nothing to install: start a web server, read the logs of a container that stopped, open a shell in another. Come back to the later exercises after each stage.`,minutes:45,title:`Docker Playground`,kind:`Playground`},{id:`docker-quiz`,href:`/quiz/docker/`,url:`/learning-paths/docker/docker-quiz/`,note:`Check that the difference between images, containers and port mapping is clear before you build your own images.`,minutes:10,title:`Docker Quiz`,kind:`Quiz`}]},{title:`Writing Dockerfiles`,description:`Package your own app: write a Dockerfile, build an image from it, and keep builds fast and images small.`,steps:[{id:`how-to-write-a-dockerfile-from-copy-run-cmd-and-layer-caching`,href:`#coming-soon-how-to-write-a-dockerfile-from-copy-run-cmd-and-layer-caching`,url:`/learning-paths/docker/how-to-write-a-dockerfile-from-copy-run-cmd-and-layer-caching/`,note:"Each instruction makes a layer. Order them so a code change does not reinstall every dependency, and add a `.dockerignore`.",minutes:40,title:`How to Write a Dockerfile: FROM, COPY, RUN, CMD and Layer Caching`,kind:`Coming soon`,comingSoon:!0},{id:`dockerize-a-spring-boot-app`,href:`/blog/java/dockerize-a-spring-boot-app/`,url:`/learning-paths/docker/dockerize-a-spring-boot-app/`,note:`A complete real example, from the simplest Dockerfile to a multi-stage build with a database next to it. The ideas work for any language.`,minutes:35,title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,kind:`Article`},{id:`multi-stage-builds-and-small-secure-docker-images`,href:`#coming-soon-multi-stage-builds-and-small-secure-docker-images`,url:`/learning-paths/docker/multi-stage-builds-and-small-secure-docker-images/`,note:`Build in one stage, ship only the result in another. Smaller images download faster and carry fewer security holes. Also: run as a non-root user.`,minutes:30,title:`Multi-Stage Builds and Small, Secure Docker Images`,kind:`Coming soon`,comingSoon:!0},{id:`linux-file-permissions-explained`,href:`/blog/essentials/linux-file-permissions-explained/`,url:`/learning-paths/docker/linux-file-permissions-explained/`,note:"`permission denied` is one of the most common Docker errors. Learn what file modes and owners mean, and how they travel into an image.",minutes:20,title:`Linux File Permissions Explained: chmod 755, 644 and More`,kind:`Article`}]},{title:`Data and Networking`,description:`A container's files disappear when you remove it, and containers need to find each other. Learn volumes, ports and networks.`,steps:[{id:`docker-volumes-and-bind-mounts-explained`,href:`#coming-soon-docker-volumes-and-bind-mounts-explained`,url:`/learning-paths/docker/docker-volumes-and-bind-mounts-explained/`,note:`Keep database data in a named volume so it survives a new container, and mount your source code during development to see changes at once.`,minutes:25,title:`Docker Volumes and Bind Mounts Explained`,kind:`Coming soon`,comingSoon:!0},{id:`docker-networking-explained-ports-bridge-networks-and-dns`,href:`#coming-soon-docker-networking-explained-ports-bridge-networks-and-dns`,url:`/learning-paths/docker/docker-networking-explained-ports-bridge-networks-and-dns/`,note:"Why `localhost` inside a container is not your machine, what `-p 8080:80` really does, and how containers on one network call each other by name.",minutes:30,title:`Docker Networking Explained: Ports, Bridge Networks and DNS`,kind:`Coming soon`,comingSoon:!0}]},{title:`Docker Compose`,description:`Real apps have an API, a database and often a cache. Compose starts all of them with one file and one command.`,steps:[{id:`docker-compose-explained-multi-container-apps-in-one-file`,href:`#coming-soon-docker-compose-explained-multi-container-apps-in-one-file`,url:`/learning-paths/docker/docker-compose-explained-multi-container-apps-in-one-file/`,note:"Services, ports, volumes, environment variables, `depends_on` with health checks, and the everyday commands `up`, `down` and `logs`.",minutes:40,title:`Docker Compose Explained: Multi-Container Apps in One File`,kind:`Coming soon`,comingSoon:!0},{id:`docker-run-to-compose-tool`,href:`/tools/docker-run-to-compose/`,url:`/learning-paths/docker/docker-run-to-compose-tool/`,note:"Paste a long `docker run` command and see the same thing as a Compose service. A quick way to learn how flags map to Compose keys.",minutes:10,title:`Docker Run to Docker Compose Converter`,kind:`Tool`}]},{title:`Shipping Images`,description:`Get your image off your laptop: tag it, push it to a registry, and build it automatically on every change.`,steps:[{id:`push-docker-images-to-a-registry-docker-hub-ghcr-and-tags`,href:`#coming-soon-push-docker-images-to-a-registry-docker-hub-ghcr-and-tags`,url:`/learning-paths/docker/push-docker-images-to-a-registry-docker-hub-ghcr-and-tags/`,note:"How image names and tags work, why `latest` is risky in production, and how to log in and push to Docker Hub or GitHub Container Registry.",minutes:25,title:`Push Docker Images to a Registry: Docker Hub, GHCR and Tags`,kind:`Coming soon`,comingSoon:!0},{id:`build-and-push-docker-images-with-github-actions`,href:`#coming-soon-build-and-push-docker-images-with-github-actions`,url:`/learning-paths/docker/build-and-push-docker-images-with-github-actions/`,note:`A small workflow that builds your image, caches its layers and pushes it with a version tag on every merge.`,minutes:30,title:`Build and Push Docker Images With GitHub Actions`,kind:`Coming soon`,comingSoon:!0}]},{title:`Next Steps and Interviews`,description:`See where containers go next, then practice the questions interviewers ask about Docker.`,steps:[{id:`docker-vs-kubernetes`,href:`/blog/architecture/docker-vs-kubernetes/`,url:`/learning-paths/docker/docker-vs-kubernetes/`,note:`Docker runs containers on one machine; Kubernetes runs them across many. Know when you need it and when Compose is enough.`,minutes:20,title:`Docker vs Kubernetes: What Each One Does and When You Need Both`,kind:`Article`},{id:`docker-interview-questions`,href:`/interview/docker/`,url:`/learning-paths/docker/docker-interview-questions/`,note:"Images vs containers, layer caching, `CMD` vs `ENTRYPOINT` and volumes, asked the way interviewers ask them. Say your answer out loud first.",minutes:60,title:`Docker interview questions`,kind:`Interview questions`},{id:`kubernetes-quiz`,href:`/quiz/kubernetes/`,url:`/learning-paths/docker/kubernetes-quiz/`,note:`Curious about the next step? Test what you already know about pods, deployments and services.`,minutes:10,title:`Kubernetes Quiz`,kind:`Quiz`}]}]},stepId:`linux-file-permissions-explained`,html:`<p>You write a small script, run <code>./deploy.sh</code>, and the terminal answers <code>Permission denied</code>. Or SSH refuses your key because it is &quot;too open&quot;. Or a web server can&#39;t read a file you can open just fine. All three come from the same place: <strong>file permissions</strong>, the rules Linux (and macOS, and every Unix-like system) uses to decide who can read, change or run each file. They look cryptic at first, like <code>-rwxr-xr-x</code> or <code>chmod 755</code>, but there are only a few ideas behind them. This guide explains them one at a time.</p>
<h2 id="who-owner-group-and-others">Who: Owner, Group and Others</h2>
<p>Every file and folder has an <strong>owner</strong> (a user) and a <strong>group</strong>. A group is a named list of users, like <code>developers</code> or <code>www-data</code>. When you try to open a file, Linux puts you in one of three classes:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Class</th>
<th>Letter</th>
<th>Who</th>
</tr>
</thead>
<tbody><tr>
<td>Owner</td>
<td><code>u</code></td>
<td>The user who owns the file (usually who made it)</td>
</tr>
<tr>
<td>Group</td>
<td><code>g</code></td>
<td>Members of the file&#39;s group, except the owner</td>
</tr>
<tr>
<td>Others</td>
<td><code>o</code></td>
<td>Everyone else on the machine</td>
</tr>
</tbody></table>
</div>
<p>Each class gets its own set of permissions. That&#39;s why you see them three times in a row.</p>
<p>There&#39;s one detail that surprises people: Linux checks the classes <strong>in order</strong> and stops at the first one that matches. If you&#39;re the owner, only the owner permissions apply to you, even if the group has more. A file with <code>----rwx---</code> can&#39;t be read by its own owner, while its group can.</p>
<h2 id="what-read-write-and-execute">What: Read, Write and Execute</h2>
<p>There are three permissions, and each is either on or off:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Permission</th>
<th>Letter</th>
<th>On a file</th>
<th>On a folder</th>
</tr>
</thead>
<tbody><tr>
<td>Read</td>
<td><code>r</code></td>
<td>See what&#39;s inside</td>
<td>List the names of the files in it</td>
</tr>
<tr>
<td>Write</td>
<td><code>w</code></td>
<td>Change what&#39;s inside</td>
<td>Create, delete and rename files in it</td>
</tr>
<tr>
<td>Execute</td>
<td><code>x</code></td>
<td>Run it as a program or script</td>
<td>Enter it with <code>cd</code> and open the files inside it</td>
</tr>
</tbody></table>
</div>
<p>The folder column matters more than it looks:</p>
<ul>
<li>To open <code>/srv/app/config.json</code>, you need <code>x</code> on <code>/</code>, on <code>/srv</code> and on <code>/srv/app</code>, then <code>r</code> on the file itself. One folder on the way without <code>x</code> and you get <code>Permission denied</code>, whatever the file&#39;s own permissions say.</li>
<li><strong>Deleting a file is a change to its folder</strong>, not to the file. With <code>w</code> and <code>x</code> on a folder you can delete a file in it, even one you can&#39;t read. (The sticky bit, below, is the exception.)</li>
<li><code>r</code> without <code>x</code> on a folder lets you see the names but not open anything. <code>x</code> without <code>r</code> lets you open a file if you already know its exact name, but not list the folder.</li>
</ul>
<h2 id="reading-ls-l">Reading ls -l</h2>
<p><code>ls -l</code> shows the permissions as the first column:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ls</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -l</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>-rwxr-xr-x 1 sam developers  812 Dec 18 09:12 deploy.sh</span></span>
<span class="line"><span>-rw-r--r-- 1 sam developers 2048 Dec 18 09:10 notes.txt</span></span>
<span class="line"><span>drwxr-xr-x 2 sam developers 4096 Dec 18 09:05 site</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Take <code>-rwxr-xr-x</code> apart. It&#39;s one character for the type, then three groups of three:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span> -    rwx    r-x    r-x</span></span>
<span class="line"><span>type  owner  group  others</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li>The first character is the type: <code>-</code> for a regular file, <code>d</code> for a directory, <code>l</code> for a symbolic link.</li>
<li><code>rwx</code>: the owner <code>sam</code> can read, write and run <code>deploy.sh</code>.</li>
<li><code>r-x</code>: members of <code>developers</code> can read and run it, but not change it. A <code>-</code> means &quot;this one is off&quot;.</li>
<li><code>r-x</code>: everyone else can also read and run it.</li>
</ul>
<p>The next columns are the number of links, the owner, the group, the size in bytes, the date it was last changed and the name. On macOS you may also see a <code>@</code> or <code>+</code> after the permissions: extra attributes and access control lists, which this guide comes back to at the end.</p>
<h2 id="permissions-as-numbers-755-644-and-friends">Permissions as Numbers: 755, 644 and Friends</h2>
<p>Each permission has a value: <strong>read is 4, write is 2, execute is 1</strong>. Add up the ones that are on, and every class becomes a single digit from 0 to 7:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Digit</th>
<th>Letters</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>7</td>
<td><code>rwx</code></td>
<td>4 + 2 + 1: everything</td>
</tr>
<tr>
<td>6</td>
<td><code>rw-</code></td>
<td>4 + 2: read and write</td>
</tr>
<tr>
<td>5</td>
<td><code>r-x</code></td>
<td>4 + 1: read and run</td>
</tr>
<tr>
<td>4</td>
<td><code>r--</code></td>
<td>read only</td>
</tr>
<tr>
<td>0</td>
<td><code>---</code></td>
<td>nothing</td>
</tr>
</tbody></table>
</div>
<p>Three digits, one per class, in the order owner, group, others. So <code>rwxr-xr-x</code> is <code>7</code> <code>5</code> <code>5</code>, or <strong>755</strong>. Why these values? 4, 2 and 1 are the three bits of a binary number, so every combination gives a different sum. That&#39;s also why this form is called <strong>octal</strong> notation: each digit is a number in base 8.</p>
<p>The modes you&#39;ll use most of the time:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Mode</th>
<th>Letters</th>
<th>Typical use</th>
</tr>
</thead>
<tbody><tr>
<td><code>644</code></td>
<td><code>rw-r--r--</code></td>
<td>Normal files: you edit, everyone can read (HTML, config, code)</td>
</tr>
<tr>
<td><code>755</code></td>
<td><code>rwxr-xr-x</code></td>
<td>Scripts, programs and folders: everyone can run or enter</td>
</tr>
<tr>
<td><code>600</code></td>
<td><code>rw-------</code></td>
<td>Secrets only you may read: SSH private keys, <code>.env</code> files</td>
</tr>
<tr>
<td><code>700</code></td>
<td><code>rwx------</code></td>
<td>Private folders, like <code>~/.ssh</code></td>
</tr>
<tr>
<td><code>400</code></td>
<td><code>r--------</code></td>
<td>Read-only secrets, so you can&#39;t overwrite them by mistake</td>
</tr>
<tr>
<td><code>777</code></td>
<td><code>rwxrwxrwx</code></td>
<td>Anyone can do anything. Almost always the wrong answer</td>
</tr>
</tbody></table>
</div>
<p>To print a file&#39;s mode as a number on Linux, use <code>stat</code> (on macOS it&#39;s <code>stat -f &#39;%A %N&#39;</code> instead):</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">stat</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -c</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> '%a %A %n'</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> notes.txt</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>755 -rwxr-xr-x deploy.sh</span></span>
<span class="line"><span>644 -rw-r--r-- notes.txt</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>To turn a mode into letters and back without doing the sums, use the <a href="/tools/chmod-calculator/">chmod calculator</a>.</p>
<h2 id="changing-permissions-with-chmod">Changing Permissions With chmod</h2>
<p><code>chmod</code> (change mode) changes the permissions. You can only change the mode of files you own, unless you&#39;re root. It takes either a number or letters.</p>
<p><strong>With a number</strong>, you set all nine permissions at once:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 755</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">     # rwxr-xr-x</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 644</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> index.html</span><span style="color:#6E7781;--shiki-dark:#8B949E">    # rw-r--r--</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 600</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> ~/.ssh/id_ed25519</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>With letters</strong>, you change only what you name. The form is <em>who</em>, then <code>+</code> (add), <code>-</code> (remove) or <code>=</code> (set exactly), then the permissions:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +x</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">      # add execute for everyone (respects umask)</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> u+x</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">     # add execute for the owner only</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> g-w</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> report.csv</span><span style="color:#6E7781;--shiki-dark:#8B949E">    # remove write from the group</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> o=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> secrets.txt</span><span style="color:#6E7781;--shiki-dark:#8B949E">    # others get nothing</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> u=rw,go=r</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> a.txt</span><span style="color:#6E7781;--shiki-dark:#8B949E">   # same as 644</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>u</code>, <code>g</code> and <code>o</code> are the three classes, and <code>a</code> means all of them. Letters are handy when you want to add one thing without touching the rest; numbers are clearer when you want an exact result.</p>
<p>This fixes the script from the introduction:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">./deploy.sh</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>bash: ./deploy.sh: Permission denied</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +x</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">./deploy.sh</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Without <code>x</code>, you can still run it with <code>bash deploy.sh</code>, because then it&#39;s <code>bash</code> that runs, and it only needs to <em>read</em> the file.</p>
<h3 id="changing-a-whole-folder">Changing a Whole Folder</h3>
<p><code>chmod -R</code> changes a folder and everything inside it. Be careful with numbers here: <code>chmod -R 755 site/</code> also makes every HTML and image file executable, which is untidy and sometimes a risk. Two better ways:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Capital X: execute only for folders (and files that already have it)</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -R</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> u=rwX,go=rX</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> site/</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Or folders and files separately</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">find</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> site</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -type</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> d</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -exec</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 755</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> {}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">find</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> site</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -type</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> f</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -exec</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 644</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> {}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="changing-the-owner-with-chown">Changing the Owner With chown</h2>
<p><code>chown</code> (change owner) gives a file to another user, and optionally another group. Only root can give a file away, so you&#39;ll nearly always use <code>sudo</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">sudo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chown</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> sam</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">             # new owner</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">sudo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chown</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> sam:developers</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">  # new owner and group</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">sudo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chown</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -R</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> www-data:www-data</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /var/www/site</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>To change only the group, use <code>chgrp developers deploy.sh</code>, or <code>chown :developers deploy.sh</code>. You can move your own files to any group you&#39;re a member of without <code>sudo</code>. To see your user and your groups, run <code>id</code>.</p>
<p>A common real case: a web server like nginx runs as the user <code>www-data</code> (on Debian and Ubuntu). If your files are <code>600</code> and owned by you, it can&#39;t read them, and visitors get a 403 error. Making them <code>644</code>, or giving the group to <code>www-data</code>, fixes it. Making them <code>777</code> also &quot;fixes&quot; it, and lets every process on the machine rewrite your site.</p>
<h2 id="default-permissions-umask">Default Permissions: umask</h2>
<p>When a program creates a file, it usually asks for <code>666</code> (<code>rw-rw-rw-</code>), and for a folder <code>777</code>. The <strong>umask</strong> then removes some bits. Most systems use a umask of <code>022</code>, which takes away write for group and others:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Created</th>
<th>Asked for</th>
<th>umask <code>022</code> removes</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td>File</td>
<td><code>666</code></td>
<td><code>022</code></td>
<td><code>644</code></td>
</tr>
<tr>
<td>Folder</td>
<td><code>777</code></td>
<td><code>022</code></td>
<td><code>755</code></td>
</tr>
</tbody></table>
</div>
<p>That&#39;s why new files are <code>644</code> and new folders <code>755</code> on most machines. Check yours with <code>umask</code>. A umask of <code>077</code> makes everything you create private (<code>600</code> and <code>700</code>), which suits a shared server.</p>
<p>New files never get <code>x</code> from the umask: a program has to ask for it, or you add it with <code>chmod +x</code>. That&#39;s why your new scripts can&#39;t run until you do.</p>
<h2 id="the-special-bits-setuid-setgid-and-sticky">The Special Bits: setuid, setgid and Sticky</h2>
<p>There is a fourth digit, written before the other three, for three special bits. You&#39;ll see them more than you&#39;ll set them:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Bit</th>
<th>Value</th>
<th>On a file</th>
<th>On a folder</th>
</tr>
</thead>
<tbody><tr>
<td>setuid</td>
<td>4</td>
<td>The program runs as the file&#39;s owner</td>
<td>Ignored on Linux</td>
</tr>
<tr>
<td>setgid</td>
<td>2</td>
<td>The program runs with the file&#39;s group</td>
<td>New files inside get the folder&#39;s group</td>
</tr>
<tr>
<td>sticky</td>
<td>1</td>
<td>Ignored on Linux</td>
<td>Only a file&#39;s owner can delete or rename it in there</td>
</tr>
</tbody></table>
</div>
<p>Two examples you can see on almost any Linux machine:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ls</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -l</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /usr/bin/passwd</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ls</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -ld</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /tmp</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>-rwsr-xr-x 1 root root 64152 May 30  2024 /usr/bin/passwd</span></span>
<span class="line"><span>drwxrwxrwt 5 root root  4096 Dec 18 09:20 /tmp</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li>The <code>s</code> in place of the owner&#39;s <code>x</code> is setuid (mode <code>4755</code>). <code>passwd</code> is owned by root, so it runs as root, which lets you change your own password in <code>/etc/shadow</code>, a file you can&#39;t normally read.</li>
<li>The <code>t</code> at the end of <code>/tmp</code> is the sticky bit (mode <code>1777</code>). Everyone can write in <code>/tmp</code>, but nobody can delete someone else&#39;s files there.</li>
<li>A setgid folder (<code>chmod 2775 shared/</code>) is useful for team folders: every file created inside belongs to the team&#39;s group, not each person&#39;s own group.</li>
</ul>
<p>A capital <code>S</code> or <code>T</code> means the special bit is on but the <code>x</code> under it is off, which is usually a mistake.</p>
<h2 id="where-you-meet-permissions-every-day">Where You Meet Permissions Every Day</h2>
<ul>
<li><strong>SSH keys.</strong> SSH refuses a private key that others can read, with <code>WARNING: UNPROTECTED PRIVATE KEY FILE!</code>. Fix it with <code>chmod 600 ~/.ssh/id_ed25519</code> and <code>chmod 700 ~/.ssh</code>. See <a href="/blog/essentials/how-ssh-works/">how SSH works</a>.</li>
<li><strong>Git.</strong> Git stores only one permission: whether a file is executable. It shows as mode <code>100755</code> or <code>100644</code> in a diff. If a teammate on Windows can&#39;t set it, run <code>git update-index --chmod=+x deploy.sh</code> and commit.</li>
<li><strong>Docker.</strong> A script copied into an image keeps its mode, so <code>exec ./entrypoint.sh: permission denied</code> means it lost its <code>x</code> on the way. Run <code>chmod +x</code> before the build, or use <code>COPY --chmod=755 entrypoint.sh /app/</code> (it needs BuildKit, the default builder in recent Docker versions).</li>
<li><strong>Root.</strong> The root user skips the read and write checks entirely. For execute, root still needs at least one <code>x</code> bit somewhere on the file. This is why <code>sudo</code> &quot;fixes&quot; permission errors, and why running everything with <code>sudo</code> hides real problems.</li>
</ul>
<h2 id="beyond-rwx-acls">Beyond rwx: ACLs</h2>
<p>The owner-group-others model can&#39;t say &quot;Sam and Lee can write, nobody else&quot;. For that, Linux has <strong>access control lists</strong> (ACLs): extra rules for named users and groups, shown with <code>getfacl</code> and set with <code>setfacl</code>. A <code>+</code> after the permissions in <code>ls -l</code> tells you a file has one. Most projects never need them; when you do, the classic permissions above still apply as the base. Windows uses a different system built entirely on ACLs, which is why permissions can look odd on files shared between the two.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Every file has an owner, a group, and three sets of permissions: for the owner, the group and everyone else.</li>
<li>Each set is <code>r</code> (read), <code>w</code> (write) and <code>x</code> (execute). On a folder, <code>x</code> lets you enter it and <code>w</code> lets you create and delete files in it.</li>
<li>In numbers, read is 4, write is 2 and execute is 1, so <code>755</code> is <code>rwxr-xr-x</code> and <code>644</code> is <code>rw-r--r--</code>.</li>
<li><code>chmod</code> changes permissions (<code>chmod 644 file</code>, <code>chmod u+x script.sh</code>), <code>chown</code> changes the owner, and the umask (usually <code>022</code>) sets the defaults.</li>
<li>Use <code>644</code> for files, <code>755</code> for scripts and folders, <code>600</code> for secrets, and avoid <code>777</code>.</li>
</ol>
`,headings:[{id:`who-owner-group-and-others`,text:`Who: Owner, Group and Others`},{id:`what-read-write-and-execute`,text:`What: Read, Write and Execute`},{id:`reading-ls-l`,text:`Reading ls -l`},{id:`permissions-as-numbers-755-644-and-friends`,text:`Permissions as Numbers: 755, 644 and Friends`},{id:`changing-permissions-with-chmod`,text:`Changing Permissions With chmod`},{id:`changing-the-owner-with-chown`,text:`Changing the Owner With chown`},{id:`default-permissions-umask`,text:`Default Permissions: umask`},{id:`the-special-bits-setuid-setgid-and-sticky`,text:`The Special Bits: setuid, setgid and Sticky`},{id:`where-you-meet-permissions-every-day`,text:`Where You Meet Permissions Every Day`},{id:`beyond-rwx-acls`,text:`Beyond rwx: ACLs`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/essentials/linux-file-permissions-explained/`,date:`2026-12-18`}})})}));