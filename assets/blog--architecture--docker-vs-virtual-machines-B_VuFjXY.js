import{j as e,t}from"./LoaderHider-V1FelGKi.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DEn3X9F9.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Docker vs Virtual Machines: What's the Difference?`,description:`A virtual machine runs a whole operating system on a hypervisor; a Docker container is a process that shares the host's kernel. Learn how each one works, how they compare on size, speed and isolation, and when to pick which.`,date:`2026-12-15`,urlPath:`/blog/architecture/docker-vs-virtual-machines/`,html:`<p>You want to run an app in its own clean box, so it can&#39;t break the rest of the machine and the rest of the machine can&#39;t break it. There are two common ways to build that box: a <strong>virtual machine (VM)</strong> or a <strong>container</strong>, usually started with Docker. Both give you isolation, but they put the walls in very different places, and that changes their size, their speed and how safe they are.</p>
<h2 id="the-short-version">The Short Version</h2>
<ul>
<li>A <strong>virtual machine</strong> pretends to be a whole computer. It runs a full operating system, with its own kernel, on top of a <strong>hypervisor</strong>.</li>
<li>A <strong>container</strong> is a normal process on the host, with walls around it. It brings its own files and libraries, but it <strong>shares the host&#39;s kernel</strong>.</li>
<li>Containers are smaller and start in about a second. VMs are heavier and have to boot, but their walls are thicker.</li>
<li>In practice you often use both: most containers in the cloud run inside VMs.</li>
</ul>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Virtual machine</th>
<th>Container</th>
</tr>
</thead>
<tbody><tr>
<td>What runs inside</td>
<td>A full guest OS and its kernel, then your app</td>
<td>Your app and its libraries only</td>
</tr>
<tr>
<td>Kernel</td>
<td>Its own</td>
<td>Shared with the host</td>
</tr>
<tr>
<td>Typical size</td>
<td>Gigabytes</td>
<td>Megabytes to a few hundred megabytes</td>
</tr>
<tr>
<td>Start time</td>
<td>Seconds to minutes (it boots)</td>
<td>Usually under a second</td>
</tr>
<tr>
<td>Isolation</td>
<td>Strong: the hardware is virtualized</td>
<td>Good, but a kernel bug can affect them all</td>
</tr>
<tr>
<td>Run another OS</td>
<td>Yes, like Windows on a Linux host</td>
<td>No: a Linux container needs a Linux kernel</td>
</tr>
<tr>
<td>Managed with</td>
<td>KVM, Hyper-V, VMware, VirtualBox</td>
<td>Docker, Podman, containerd</td>
</tr>
</tbody></table>
</div>
<h2 id="first-what-is-a-kernel">First, What Is a Kernel?</h2>
<p>The <strong>kernel</strong> is the core of an operating system. It&#39;s the part that talks to the hardware: it decides which program gets the CPU, hands out memory, reads the disk and sends network packets. Every program you run asks the kernel for these things through <strong>system calls</strong>, like &quot;open this file&quot; or &quot;send these bytes&quot;.</p>
<p>The difference between a VM and a container comes down to one question: <strong>does the box get its own kernel, or does it share the host&#39;s?</strong></p>
<h2 id="how-a-virtual-machine-works">How a Virtual Machine Works</h2>
<p>A VM stacks up like this, from the bottom:</p>
<ol>
<li><strong>The host machine</strong>: the real CPU, memory and disk.</li>
<li><strong>A hypervisor</strong>: software that splits one real machine into many virtual ones and keeps them apart. Some run right on the hardware, like VMware ESXi or Microsoft Hyper-V; KVM is built into the Linux kernel; others, like VirtualBox, run as an app on your desktop OS.</li>
<li><strong>A guest OS</strong>: a complete operating system, like Ubuntu or Windows Server, with its own kernel. It thinks it owns a real computer.</li>
<li><strong>Your app</strong> and its libraries, on top.</li>
</ol>
<p>Each VM gets a fixed share of the host: say 2 virtual CPUs, 4 GB of memory and a 40 GB virtual disk. Modern CPUs have instructions made for virtualization (Intel VT-x, AMD-V), so code inside a VM runs at close to normal speed.</p>
<p>What you get is <strong>strong isolation</strong>. Each VM has its own kernel, so a crash or even a successful attack inside one VM rarely reaches the others or the host. That&#39;s why cloud providers put different customers in different VMs.</p>
<p>What you pay is <strong>weight</strong>. Every VM carries a whole OS: often several gigabytes of disk and hundreds of megabytes of memory before your app even starts. And it has to boot, which takes from a few seconds to a minute or more.</p>
<h2 id="how-a-container-works">How a Container Works</h2>
<p>A container skips the guest OS. It packs only your app, its libraries and the few files it expects, like <code>/etc/os-release</code> or a CA certificates bundle. That package is an <strong>image</strong>. When you start it, you get a <strong>container</strong>: a process on the host, with its own view of the system.</p>
<p>There is no hypervisor and no second kernel. The walls come from two features of the Linux kernel:</p>
<ul>
<li><strong>Namespaces</strong> give the process its own view of the system: its own file tree, its own network interfaces and IP address, its own list of processes (where it sees itself as process 1) and its own hostname. It can&#39;t see the host&#39;s other processes or files.</li>
<li><strong>Control groups (cgroups)</strong> limit what it can use: for example at most one CPU and 512 MB of memory. A runaway container can&#39;t eat the whole machine.</li>
</ul>
<p>When you type <code>docker run</code>, the Docker engine asks the kernel to create those namespaces and cgroups, sets up the image&#39;s files as the root of the new file tree, and starts your app&#39;s process inside them. There&#39;s nothing to boot, so it starts about as fast as the app itself.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># At most one CPU and 512 MB of memory for this container</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">docker</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> run</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --rm</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --cpus=1</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --memory=512m</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> alpine</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> echo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "hello from a container"</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="see-the-shared-kernel-for-yourself">See the Shared Kernel for Yourself</h2>
<p>On a Linux machine with Docker installed, compare the kernel version on the host and inside a container:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">uname</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -r</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">docker</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> run</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --rm</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> alpine</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> uname</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -r</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Both print the same version, for example:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>6.8.0-49-generic</span></span>
<span class="line"><span>6.8.0-49-generic</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The container didn&#39;t bring a kernel of its own: it uses the host&#39;s. But ask it which OS it is, and it answers Alpine Linux, even if the host runs Ubuntu:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">docker</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> run</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --rm</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> alpine</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> head</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -2</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /etc/os-release</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>NAME="Alpine Linux"</span></span>
<span class="line"><span>ID=alpine</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The files come from the image; the kernel comes from the host. That&#39;s the whole trick.</p>
<p>Now time a container from start to finish:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">time</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> docker run --rm alpine true</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Once the image has been downloaded, this usually takes well under a second. The <code>alpine</code> image itself is only a few megabytes. A VM with the same job would first have to boot a whole OS.</p>
<h2 id="what-about-docker-on-a-mac-or-on-windows">What About Docker on a Mac or on Windows?</h2>
<p>macOS and Windows don&#39;t have a Linux kernel, and Linux containers need one. So <strong>Docker Desktop runs a small Linux VM</strong> behind the scenes, and your containers share that VM&#39;s kernel. On Windows it can use WSL 2, which is itself a light VM. That&#39;s why <code>uname -r</code> inside a container on a Mac shows a Linux kernel version, not a macOS one.</p>
<p>Windows also has its own Windows containers, which share a Windows kernel, but most images you&#39;ll meet are Linux images.</p>
<h2 id="isolation-and-security">Isolation and Security</h2>
<p>A container&#39;s walls are good, but thinner than a VM&#39;s. Every container on a host talks to the <strong>same kernel</strong>, so a bug in the kernel can, in rare cases, let a process escape its container. A VM attacker would first have to break out of the guest kernel and then the hypervisor, which is a much smaller target.</p>
<p>For your own apps on your own servers, containers are safe enough, and a few habits make them safer: don&#39;t run the app as root inside the container, keep images small and updated, and don&#39;t give containers more access than they need (avoid <code>--privileged</code>).</p>
<p>When you run code you don&#39;t trust, like customer code on a shared platform, add a VM layer. Some tools mix both: <strong>Firecracker</strong> (used by AWS Lambda) starts tiny &quot;microVMs&quot; in a fraction of a second, and <strong>gVisor</strong> and <strong>Kata Containers</strong> put extra walls around containers.</p>
<h2 id="when-to-pick-which">When to Pick Which</h2>
<p>Pick a <strong>virtual machine</strong> when:</p>
<ul>
<li>you need a different OS or kernel, like Windows on a Linux host, or a specific kernel version;</li>
<li>you run untrusted code, or code from many customers on the same hardware;</li>
<li>an older app expects a whole server of its own, with system services and a fixed IP;</li>
<li>you want a full desktop or server to experiment with, like a test Linux install.</li>
</ul>
<p>Pick <strong>containers</strong> when:</p>
<ul>
<li>you package and ship your own apps: the same image runs on your laptop, in CI and in production;</li>
<li>you run many small services on one machine, each with its own dependencies;</li>
<li>you need to start and stop copies fast, to scale with traffic;</li>
<li>you want a clean, throwaway environment for a build or a test.</li>
</ul>
<p>And very often, <strong>both</strong>: a cloud server is a VM, and on it you run containers with Docker or Kubernetes. The VM gives strong walls between customers; the containers make deploying your apps fast and repeatable. When you have many containers across many machines, see <a href="/blog/architecture/docker-vs-kubernetes/">Docker vs Kubernetes</a>.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A virtual machine runs a whole guest OS, with its own kernel, on top of a hypervisor.</li>
<li>A container is a process that shares the host&#39;s kernel; namespaces isolate it and cgroups limit its resources.</li>
<li>Containers are megabytes in size and start in about a second; VMs are gigabytes and have to boot.</li>
<li>VMs give stronger isolation and can run a different OS; containers are lighter and run the same everywhere.</li>
<li>Docker Desktop on Mac and Windows runs Linux containers inside a small Linux VM.</li>
<li>In the cloud, the usual answer is both: containers running inside VMs.</li>
</ol>
`,headings:[{id:`the-short-version`,text:`The Short Version`},{id:`first-what-is-a-kernel`,text:`First, What Is a Kernel?`},{id:`how-a-virtual-machine-works`,text:`How a Virtual Machine Works`},{id:`how-a-container-works`,text:`How a Container Works`},{id:`see-the-shared-kernel-for-yourself`,text:`See the Shared Kernel for Yourself`},{id:`what-about-docker-on-a-mac-or-on-windows`,text:`What About Docker on a Mac or on Windows?`},{id:`isolation-and-security`,text:`Isolation and Security`},{id:`when-to-pick-which`,text:`When to Pick Which`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Hexagonal Architecture Explained: Ports and Adapters in Spring Boot`,description:`What hexagonal architecture (ports and adapters) is, how the domain stays free of Spring, JPA and HTTP, how to lay it out in a Spring Boot project, how to test it, and when it's worth the extra code.`,date:`2026-12-14`,urlPath:`/blog/architecture/hexagonal-architecture-explained/`},{title:`Layered Architecture Explained: Controller, Service, Repository`,description:`How the classic controller → service → repository architecture works in Spring Boot, what each layer should and shouldn't do, the problems it runs into as an app grows, and how to keep it clean.`,date:`2026-12-14`,urlPath:`/blog/architecture/layered-architecture-explained/`},{title:`Layered vs Hexagonal vs Vertical Slice Architecture: How to Choose`,description:`The three common ways to structure a Spring Boot app, compared on the same feature: how the code is organized, where business rules live, how they're tested, what each costs, and which one to pick for your project.`,date:`2026-12-14`,urlPath:`/blog/architecture/layered-vs-hexagonal-vs-vertical-slice/`},{title:`Vertical Slice Architecture Explained, with Spring Boot`,description:`What vertical slice architecture is, how grouping code by feature instead of by layer works in a Spring Boot project, how slices share code without coupling, how to test them, and when it beats layered and hexagonal architecture.`,date:`2026-12-14`,urlPath:`/blog/architecture/vertical-slice-architecture-explained/`}],relatedPages:[{title:`Docker Quiz`,description:`Test your Docker knowledge: images, containers, Dockerfiles, volumes, ports, and Docker Compose.`,urlPath:`/quiz/docker/`},{title:`Docker interview questions`,description:`Practice Docker interview questions on images and containers, layers and caching, CMD and ENTRYPOINT, and volumes, with clear answers.`,urlPath:`/interview/docker/`},{title:`Docker CheatSheet`,description:`A comprehensive guide to essential Docker commands, tips, and best practices. Perfect for developers and DevOps professionals to streamline containerization efficiently`,urlPath:`/blog/cheatsheet/docker/`},{title:`Linux Commands Quiz`,description:`How well do you know the Linux command line? Test yourself on permissions, redirects, pipes, grep, find, and processes.`,urlPath:`/quiz/linux/`}],youtubeId:`mFi4OU4W2J8`},learningPaths:[{slug:`docker`,name:`Docker`,href:`/blog/architecture/docker-vs-virtual-machines/`,stepNumber:1,stepCount:19,stageNumber:1,stageTitle:`Why Containers`,previous:{href:`/learning-paths/docker/`,title:`Welcome to Learn Docker`},next:{href:`/learning-paths/docker/linux-command-line/`,title:`Linux Command Line Cheat Sheet`}},{slug:`devops`,name:`DevOps`,href:`/blog/architecture/docker-vs-virtual-machines/`,stepNumber:18,stepCount:44,stageNumber:4,stageTitle:`Containers With Docker`,previous:{href:`/learning-paths/devops/load-balancers-explained/`,title:`Load Balancers Explained`},next:{href:`/learning-paths/devops/docker/`,title:`Docker CheatSheet`}}]})})}));