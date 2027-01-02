import{j as e,t}from"./LoaderHider-ByWmBirg.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BEuKJFa7.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Docker vs Kubernetes: What Each One Does and When You Need Both`,description:`Docker packages and runs containers; Kubernetes runs many of them across many machines and keeps them healthy. Learn what each one does, how they fit together, pods, deployments and services, and when Docker Compose is enough.`,date:`2026-11-30`,urlPath:`/blog/architecture/docker-vs-kubernetes/`,html:`<p>&quot;Docker vs Kubernetes&quot; sounds like a choice between two tools, but they mostly do different jobs. <strong>Docker</strong> turns your app into an image and runs it as a container on one machine. <strong>Kubernetes</strong> takes containers and runs them across a group of machines: it decides where each one goes, restarts the ones that crash, adds copies under load and rolls out new versions without downtime. Most teams that use Kubernetes still build their images with Docker.</p>
<h2 id="the-short-version">The Short Version</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Docker</th>
<th>Kubernetes</th>
</tr>
</thead>
<tbody><tr>
<td>What is it?</td>
<td>A tool to build and run containers</td>
<td>A system to run containers on a cluster</td>
</tr>
<tr>
<td>Scope</td>
<td>One machine</td>
<td>Many machines (nodes)</td>
</tr>
<tr>
<td>Main unit</td>
<td>Image, container</td>
<td>Pod, deployment, service</td>
</tr>
<tr>
<td>Restarts crashed apps</td>
<td>With a restart policy, on the same host</td>
<td>Yes, and moves them if a machine dies</td>
</tr>
<tr>
<td>Scaling</td>
<td>Manual (<code>docker compose up --scale</code>)</td>
<td>Replicas, plus autoscaling on CPU or other metrics</td>
</tr>
<tr>
<td>Rolling updates</td>
<td>No</td>
<td>Yes, built in</td>
</tr>
<tr>
<td>Config</td>
<td><code>Dockerfile</code>, <code>compose.yaml</code></td>
<td>YAML manifests (or Helm charts)</td>
</tr>
<tr>
<td>Learning curve</td>
<td>Hours</td>
<td>Weeks</td>
</tr>
</tbody></table>
</div>
<h2 id="what-docker-does">What Docker Does</h2>
<p>Docker solves &quot;it works on my machine&quot;. You describe how to build your app in a <code>Dockerfile</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> eclipse-temurin:21-jre</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WORKDIR</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> /app</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">COPY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> target/shop.jar app.jar</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">EXPOSE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> 8080</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ENTRYPOINT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"java"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"-jar"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"app.jar"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Then you build an <strong>image</strong> (a read-only package with your app, its runtime and its libraries) and run it as a <strong>container</strong> (a process isolated from the rest of the machine):</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">docker</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> build</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -t</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop:1.0</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> .</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">docker</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> run</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -d</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -p</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> 8080:8080</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --name</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop:1.0</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The same image runs the same way on your laptop, on the CI server and in production. To run a few containers together, like an app and its database, <strong>Docker Compose</strong> describes them in one file:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">services</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  shop</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    image</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">shop:1.0</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    ports</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"8080:8080"</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    environment</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      DB_URL</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">jdbc:postgresql://db:5432/shop</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    depends_on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">db</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  db</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    image</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">postgres:17</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    environment</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      POSTGRES_PASSWORD</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">secret</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>docker compose up -d</code> starts both. That&#39;s enough for local development, demos and many small production apps on one server. For a full walkthrough, see <a href="/blog/java/dockerize-a-spring-boot-app/">Dockerize a Spring Boot App</a>.</p>
<h2 id="what-docker-alone-doesn-t-do">What Docker Alone Doesn&#39;t Do</h2>
<p>Docker runs containers on the machine you point it at. Once your app needs several servers, new questions come up that Docker doesn&#39;t answer:</p>
<ul>
<li><strong>Placement:</strong> you have 6 servers and 40 containers. Which container goes where, given each one&#39;s CPU and memory needs?</li>
<li><strong>Failure:</strong> a server dies at 3 a.m. Who starts its containers somewhere else?</li>
<li><strong>Scaling:</strong> traffic doubles. Who starts more copies, and who adds them to the load balancer?</li>
<li><strong>Updates:</strong> version 2 is ready. How do you replace 10 running copies without downtime, and roll back if version 2 fails its health checks?</li>
<li><strong>Discovery:</strong> containers come and go with new IP addresses. How does the shop find the payment service?</li>
</ul>
<p>Answering these is called <strong>container orchestration</strong>, and Kubernetes is the most used orchestrator.</p>
<h2 id="what-kubernetes-does">What Kubernetes Does</h2>
<p>A Kubernetes <strong>cluster</strong> is a group of machines called <strong>nodes</strong>, plus a <strong>control plane</strong> that manages them. You don&#39;t tell it &quot;start this container on node 3&quot;. You tell it what you want, like &quot;3 copies of <code>shop:1.0</code>, each with half a CPU&quot;, and it keeps the cluster in that state: if a copy crashes or a node disappears, it starts a new one. That&#39;s the <strong>desired state</strong> idea, and it&#39;s the heart of Kubernetes.</p>
<p>The main objects:</p>
<ul>
<li><strong>Pod:</strong> the smallest unit, one or a few containers that share a network address. Usually one container per pod.</li>
<li><strong>Deployment:</strong> keeps a number of identical pods running and replaces them gradually on updates.</li>
<li><strong>Service:</strong> a stable name and address in front of a set of pods, with load balancing. Pods come and go; the service stays.</li>
<li><strong>Ingress</strong> (or the newer <strong>Gateway API</strong>): routes outside HTTP traffic to services, by host name and path.</li>
<li><strong>ConfigMap</strong> and <strong>Secret:</strong> configuration and passwords, kept out of the image.</li>
</ul>
<p>Here is the shop as a deployment and a service:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">apiVersion</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">apps/v1</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">kind</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">Deployment</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">metadata</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">shop</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">spec</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  replicas</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">3</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  selector</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    matchLabels</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      app</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">shop</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  template</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    metadata</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      labels</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        app</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">shop</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    spec</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      containers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        - </span><span style="color:#116329;--shiki-dark:#7EE787">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">shop</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          image</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">registry.example.com/shop:1.0</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          ports</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            - </span><span style="color:#116329;--shiki-dark:#7EE787">containerPort</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">8080</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          resources</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">            requests</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">              cpu</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">500m</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">              memory</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">512Mi</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          readinessProbe</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">            httpGet</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">              path</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/actuator/health/readiness</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">              port</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">8080</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">---</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">apiVersion</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">v1</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">kind</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">Service</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">metadata</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">shop</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">spec</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  selector</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    app</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">shop</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  ports</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    - </span><span style="color:#116329;--shiki-dark:#7EE787">port</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">80</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      targetPort</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">8080</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>You apply it, and Kubernetes does the rest:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> apply</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop.yaml</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> get</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> pods</span><span style="color:#6E7781;--shiki-dark:#8B949E">                      # 3 pods, spread over the nodes</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> scale</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deployment</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --replicas=5</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> set</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> image</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deployment/shop</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop=registry.example.com/shop:1.1</span><span style="color:#6E7781;--shiki-dark:#8B949E">   # rolling update</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rollout</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> undo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deployment/shop</span><span style="color:#6E7781;--shiki-dark:#8B949E">  # back to 1.0</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Other pods in the cluster now reach the shop at <code>http://shop</code>, whatever pods are behind it. The <strong>readiness probe</strong> makes sure a new pod gets traffic only once it answers on its health endpoint, which is what makes rolling updates safe.</p>
<h2 id="how-they-fit-together">How They Fit Together</h2>
<p>The usual pipeline uses both:</p>
<ol>
<li>You write a <code>Dockerfile</code>, and CI runs <code>docker build</code> to make an image.</li>
<li>CI pushes the image to a <strong>registry</strong> (Docker Hub, GitHub Container Registry, Amazon ECR…).</li>
<li>Kubernetes pulls the image from the registry and runs it in pods.</li>
</ol>
<p>One detail confuses people: since Kubernetes 1.24 (2022), Kubernetes no longer uses Docker Engine <strong>to run</strong> containers on the nodes. It talks to a container runtime such as <strong>containerd</strong> or <strong>CRI-O</strong> directly. This changed nothing for your images: Docker builds images in the standard <strong>OCI</strong> format, and every runtime runs them.</p>
<h2 id="docker-compose-swarm-or-kubernetes">Docker Compose, Swarm or Kubernetes?</h2>
<ul>
<li><strong>Docker Compose</strong> on one server: one app, a database, maybe a cache, and you can accept a few minutes of downtime if the server fails. Simple to run and to understand.</li>
<li><strong>Docker Swarm</strong>: Docker&#39;s own orchestrator, built in and much simpler than Kubernetes, but with a smaller ecosystem. Fine for small clusters if your team already knows Compose files.</li>
<li><strong>Managed container services</strong> like AWS ECS, Google Cloud Run or Azure Container Apps: you hand over images, the cloud runs them. A good middle ground when you want scaling and rolling updates without running a cluster.</li>
<li><strong>Kubernetes</strong>: many services, several teams, autoscaling, zero-downtime deploys, and the people to run it. Use a managed version (Amazon EKS, Google GKE, Azure AKS) rather than installing it yourself.</li>
</ul>
<p>Kubernetes has a real cost: many concepts, a lot of YAML, and a cluster to upgrade and secure. A team with two services on one server usually doesn&#39;t need it, and moving later is straightforward because the images stay the same.</p>
<h2 id="trying-kubernetes-locally">Trying Kubernetes Locally</h2>
<p>You don&#39;t need a cloud account to learn. Any of these runs a cluster on your laptop:</p>
<ul>
<li><strong>Docker Desktop:</strong> enable Kubernetes in the settings.</li>
<li><strong>kind</strong> (&quot;Kubernetes in Docker&quot;): runs each node as a Docker container, handy for CI too.</li>
<li><strong>minikube:</strong> a single-node cluster with handy add-ons.</li>
</ul>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kind</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> create</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> cluster</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> apply</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop.yaml</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> port-forward</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> service/shop</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> 8080:80</span><span style="color:#6E7781;--shiki-dark:#8B949E">   # open http://localhost:8080</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Docker builds images and runs containers on one machine; Kubernetes runs containers across a cluster of machines.</li>
<li>They&#39;re not rivals: Docker (or another builder) makes the image, Kubernetes runs it.</li>
<li>Kubernetes keeps a desired state: it restarts crashed pods, moves them off dead nodes, scales them and rolls out new versions gradually.</li>
<li>Its main objects are pods (containers), deployments (copies and updates), services (stable addresses) and ingress or Gateway API (outside traffic).</li>
<li>Since Kubernetes 1.24, nodes run containers with containerd or CRI-O, but images built with Docker work unchanged.</li>
<li>For one server, Docker Compose is enough; for many services and teams, use a managed Kubernetes or a managed container service.</li>
</ol>
`,headings:[{id:`the-short-version`,text:`The Short Version`},{id:`what-docker-does`,text:`What Docker Does`},{id:`what-docker-alone-doesn-t-do`,text:`What Docker Alone Doesn't Do`},{id:`what-kubernetes-does`,text:`What Kubernetes Does`},{id:`how-they-fit-together`,text:`How They Fit Together`},{id:`docker-compose-swarm-or-kubernetes`,text:`Docker Compose, Swarm or Kubernetes?`},{id:`trying-kubernetes-locally`,text:`Trying Kubernetes Locally`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Monolith vs Microservices: How to Choose, with Spring Boot Examples`,description:`What microservices really cost, when a monolith is the better choice, and how a modular monolith gets you most of the benefits. Data ownership, network failures, sagas, timeouts and circuit breakers, and how to split a monolith safely.`,date:`2026-11-30`,urlPath:`/blog/architecture/monolith-vs-microservices/`},{title:`How to Approach a System Design Interview`,description:`A repeatable plan for a 45-minute system design interview, from requirements and estimates to the high-level design, deep dives and trade-offs, with the mistakes that cost candidates the most.`,date:`2026-11-24`,urlPath:`/blog/architecture/how-to-approach-a-system-design-interview/`},{title:`Latency, Throughput and the Numbers Every Engineer Should Know`,description:`How fast memory, disks and networks really are, the difference between latency and throughput, and how to estimate the load of a system on the back of an envelope before you design it.`,date:`2026-11-24`,urlPath:`/blog/architecture/latency-numbers-every-engineer-should-know/`},{title:`Load Balancers Explained`,description:`How a load balancer spreads traffic over servers. Round robin, least connections and hashing, health checks, layer 4 vs layer 7, TLS termination, and how to avoid making the load balancer the single point of failure.`,date:`2026-11-24`,urlPath:`/blog/architecture/load-balancers-explained/`}],relatedPages:[{title:`Docker interview questions`,description:`Practice Docker interview questions on images and containers, layers and caching, CMD and ENTRYPOINT, and volumes, with clear answers.`,urlPath:`/interview/docker/`},{title:`Docker Quiz`,description:`Test your Docker knowledge: images, containers, Dockerfiles, volumes, ports, and Docker Compose.`,urlPath:`/quiz/docker/`},{title:`Docker CheatSheet`,description:`A comprehensive guide to essential Docker commands, tips, and best practices. Perfect for developers and DevOps professionals to streamline containerization efficiently`,urlPath:`/blog/cheatsheet/docker/`}]},learningPaths:[{slug:`docker`,name:`Docker`,href:`/blog/architecture/docker-vs-kubernetes/`,stepNumber:17,stepCount:19,stageNumber:7,stageTitle:`Next Steps and Interviews`,previous:{href:`/learning-paths/docker/build-and-push-docker-images-with-github-actions/`,title:`Build and Push Docker Images With GitHub Actions`},next:{href:`/learning-paths/docker/docker-interview-questions/`,title:`Docker interview questions`}},{slug:`devops`,name:`DevOps`,href:`/blog/architecture/docker-vs-kubernetes/`,stepNumber:33,stepCount:44,stageNumber:7,stageTitle:`Kubernetes`,previous:{href:`/learning-paths/devops/aws-quiz/`,title:`AWS Quiz`},next:{href:`/learning-paths/devops/kubernetes-for-beginners-pods-deployments-services-and-configmaps/`,title:`Kubernetes for Beginners: Pods, Deployments, Services and ConfigMaps`}}]})})}));