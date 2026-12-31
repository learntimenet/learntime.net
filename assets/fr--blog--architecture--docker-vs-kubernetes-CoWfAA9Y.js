import{j as e,t}from"./LoaderHider-2tAVcjwp.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-CdJxj3hM.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Docker ou Kubernetes\xA0: ce que fait chacun et quand il vous faut les deux`,description:`Docker crée et lance des conteneurs ; Kubernetes en fait tourner beaucoup sur plusieurs machines et les garde en bonne santé. Voyez ce que fait chacun, comment ils s'assemblent, les pods, deployments et services, et quand Docker Compose suffit.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/docker-vs-kubernetes/`,html:`<p>« Docker ou Kubernetes » ressemble à un choix entre deux outils, mais ils font surtout des travaux différents. <strong>Docker</strong> transforme votre application en image et la lance comme conteneur sur une machine. <strong>Kubernetes</strong> prend des conteneurs et les fait tourner sur un groupe de machines : il décide où va chacun, redémarre ceux qui plantent, ajoute des copies quand la charge monte et déploie les nouvelles versions sans interruption de service. La plupart des équipes qui utilisent Kubernetes construisent toujours leurs images avec Docker.</p>
<h2 id="la-version-courte">La version courte</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Docker</th>
<th>Kubernetes</th>
</tr>
</thead>
<tbody><tr>
<td>Qu&#39;est-ce que c&#39;est ?</td>
<td>Un outil pour construire et lancer des conteneurs</td>
<td>Un système pour faire tourner des conteneurs sur un cluster</td>
</tr>
<tr>
<td>Portée</td>
<td>Une machine</td>
<td>Plusieurs machines (nœuds)</td>
</tr>
<tr>
<td>Unité principale</td>
<td>Image, conteneur</td>
<td>Pod, deployment, service</td>
</tr>
<tr>
<td>Redémarre les applis plantées</td>
<td>Avec une restart policy, sur la même machine</td>
<td>Oui, et les déplace si une machine meurt</td>
</tr>
<tr>
<td>Montée en charge</td>
<td>Manuelle (<code>docker compose up --scale</code>)</td>
<td>Réplicas, plus autoscaling sur le CPU ou d&#39;autres métriques</td>
</tr>
<tr>
<td>Mises à jour progressives</td>
<td>Non</td>
<td>Oui, intégrées</td>
</tr>
<tr>
<td>Configuration</td>
<td><code>Dockerfile</code>, <code>compose.yaml</code></td>
<td>Manifestes YAML (ou charts Helm)</td>
</tr>
<tr>
<td>Courbe d&#39;apprentissage</td>
<td>Quelques heures</td>
<td>Quelques semaines</td>
</tr>
</tbody></table>
</div>
<h2 id="ce-que-fait-docker">Ce que fait Docker</h2>
<p>Docker règle le problème du « ça marche sur ma machine ». Vous décrivez comment construire votre application dans un <code>Dockerfile</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> eclipse-temurin:21-jre</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WORKDIR</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> /app</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">COPY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> target/shop.jar app.jar</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">EXPOSE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> 8080</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ENTRYPOINT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"java"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"-jar"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"app.jar"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Puis vous construisez une <strong>image</strong> (un paquet en lecture seule avec votre application, son runtime et ses bibliothèques) et vous la lancez comme <strong>conteneur</strong> (un processus isolé du reste de la machine) :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">docker</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> build</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -t</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop:1.0</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> .</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">docker</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> run</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -d</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -p</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> 8080:8080</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --name</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop:1.0</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La même image tourne de la même façon sur votre portable, sur le serveur de CI et en production. Pour lancer quelques conteneurs ensemble, comme une application et sa base de données, <strong>Docker Compose</strong> les décrit dans un seul fichier :</p>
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
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      POSTGRES_PASSWORD</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">secret</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>docker compose up -d</code> démarre les deux. C&#39;est suffisant pour le développement en local, les démos et beaucoup de petites applications en production sur un seul serveur. Pour un pas-à-pas complet, voyez <a href="/fr/blog/java/dockerize-a-spring-boot-app/">Dockeriser une app Spring Boot</a>.</p>
<h2 id="ce-que-docker-seul-ne-fait-pas">Ce que Docker seul ne fait pas</h2>
<p>Docker lance des conteneurs sur la machine que vous lui indiquez. Dès que votre application a besoin de plusieurs serveurs, de nouvelles questions apparaissent auxquelles Docker ne répond pas :</p>
<ul>
<li><strong>Placement :</strong> vous avez 6 serveurs et 40 conteneurs. Quel conteneur va où, selon les besoins en CPU et en mémoire de chacun ?</li>
<li><strong>Pannes :</strong> un serveur meurt à 3 h du matin. Qui relance ses conteneurs ailleurs ?</li>
<li><strong>Montée en charge :</strong> le trafic double. Qui démarre plus de copies, et qui les ajoute au load balancer ?</li>
<li><strong>Mises à jour :</strong> la version 2 est prête. Comment remplacer 10 copies en marche sans interruption, et revenir en arrière si la version 2 échoue à ses health checks ?</li>
<li><strong>Découverte :</strong> les conteneurs vont et viennent avec de nouvelles adresses IP. Comment la boutique trouve-t-elle le service de paiement ?</li>
</ul>
<p>Répondre à ces questions s&#39;appelle <strong>l&#39;orchestration de conteneurs</strong>, et Kubernetes est l&#39;orchestrateur le plus utilisé.</p>
<h2 id="ce-que-fait-kubernetes">Ce que fait Kubernetes</h2>
<p>Un <strong>cluster</strong> Kubernetes est un groupe de machines appelées <strong>nœuds</strong> (nodes), plus un <strong>control plane</strong> qui les gère. Vous ne lui dites pas « lance ce conteneur sur le nœud 3 ». Vous lui dites ce que vous voulez, comme « 3 copies de <code>shop:1.0</code>, chacune avec un demi-CPU », et il maintient le cluster dans cet état : si une copie plante ou qu&#39;un nœud disparaît, il en démarre une nouvelle. C&#39;est l&#39;idée de <strong>l&#39;état désiré</strong> (desired state), et c&#39;est le cœur de Kubernetes.</p>
<p>Les objets principaux :</p>
<ul>
<li><strong>Pod :</strong> la plus petite unité, un ou quelques conteneurs qui partagent une adresse réseau. En général un conteneur par pod.</li>
<li><strong>Deployment :</strong> garde un nombre de pods identiques en marche et les remplace petit à petit lors des mises à jour.</li>
<li><strong>Service :</strong> un nom et une adresse stables devant un ensemble de pods, avec répartition de charge. Les pods vont et viennent ; le service reste.</li>
<li><strong>Ingress</strong> (ou la plus récente <strong>Gateway API</strong>) : envoie le trafic HTTP venant de l&#39;extérieur vers les services, selon le nom d&#39;hôte et le chemin.</li>
<li><strong>ConfigMap</strong> et <strong>Secret :</strong> la configuration et les mots de passe, gardés hors de l&#39;image.</li>
</ul>
<p>Voici la boutique sous forme de deployment et de service :</p>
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
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      targetPort</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">8080</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Vous l&#39;appliquez, et Kubernetes fait le reste :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> apply</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop.yaml</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> get</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> pods</span><span style="color:#6E7781;--shiki-dark:#8B949E">                      # 3 pods, répartis sur les nœuds</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> scale</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deployment</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --replicas=5</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> set</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> image</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deployment/shop</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop=registry.example.com/shop:1.1</span><span style="color:#6E7781;--shiki-dark:#8B949E">   # mise à jour progressive</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rollout</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> undo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deployment/shop</span><span style="color:#6E7781;--shiki-dark:#8B949E">  # retour à la 1.0</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les autres pods du cluster joignent maintenant la boutique à <code>http://shop</code>, quels que soient les pods derrière. La <strong>readiness probe</strong> garantit qu&#39;un nouveau pod ne reçoit du trafic qu&#39;une fois qu&#39;il répond sur son endpoint de santé, et c&#39;est ce qui rend les mises à jour progressives sûres.</p>
<h2 id="comment-ils-s-assemblent">Comment ils s&#39;assemblent</h2>
<p>Le pipeline habituel utilise les deux :</p>
<ol>
<li>Vous écrivez un <code>Dockerfile</code>, et la CI lance <code>docker build</code> pour créer une image.</li>
<li>La CI pousse l&#39;image vers un <strong>registre</strong> (Docker Hub, GitHub Container Registry, Amazon ECR…).</li>
<li>Kubernetes récupère l&#39;image depuis le registre et la fait tourner dans des pods.</li>
</ol>
<p>Un détail sème la confusion : depuis Kubernetes 1.24 (2022), Kubernetes n&#39;utilise plus Docker Engine <strong>pour lancer</strong> les conteneurs sur les nœuds. Il parle directement à un runtime de conteneurs comme <strong>containerd</strong> ou <strong>CRI-O</strong>. Cela n&#39;a rien changé pour vos images : Docker construit des images au format standard <strong>OCI</strong>, et tous les runtimes les font tourner.</p>
<h2 id="docker-compose-swarm-ou-kubernetes">Docker Compose, Swarm ou Kubernetes ?</h2>
<ul>
<li><strong>Docker Compose</strong> sur un serveur : une application, une base de données, peut-être un cache, et vous pouvez accepter quelques minutes d&#39;interruption si le serveur tombe en panne. Simple à faire tourner et à comprendre.</li>
<li><strong>Docker Swarm</strong> : l&#39;orchestrateur de Docker, intégré et bien plus simple que Kubernetes, mais avec un écosystème plus petit. Convient aux petits clusters si votre équipe connaît déjà les fichiers Compose.</li>
<li><strong>Les services de conteneurs managés</strong> comme AWS ECS, Google Cloud Run ou Azure Container Apps : vous fournissez des images, le cloud les fait tourner. Un bon compromis quand vous voulez la montée en charge et les mises à jour progressives sans gérer de cluster.</li>
<li><strong>Kubernetes</strong> : beaucoup de services, plusieurs équipes, de l&#39;autoscaling, des déploiements sans interruption, et les personnes pour le faire tourner. Utilisez une version managée (Amazon EKS, Google GKE, Azure AKS) plutôt que de l&#39;installer vous-même.</li>
</ul>
<p>Kubernetes a un vrai coût : beaucoup de concepts, beaucoup de YAML, et un cluster à mettre à jour et à sécuriser. Une équipe avec deux services sur un serveur n&#39;en a en général pas besoin, et migrer plus tard est simple parce que les images restent les mêmes.</p>
<h2 id="essayer-kubernetes-en-local">Essayer Kubernetes en local</h2>
<p>Pas besoin d&#39;un compte cloud pour apprendre. Chacun de ces outils fait tourner un cluster sur votre portable :</p>
<ul>
<li><strong>Docker Desktop :</strong> activez Kubernetes dans les paramètres.</li>
<li><strong>kind</strong> (« Kubernetes in Docker ») : fait tourner chaque nœud comme un conteneur Docker, pratique aussi en CI.</li>
<li><strong>minikube :</strong> un cluster à un seul nœud avec des add-ons pratiques.</li>
</ul>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kind</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> create</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> cluster</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> apply</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> shop.yaml</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">kubectl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> port-forward</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> service/shop</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> 8080:80</span><span style="color:#6E7781;--shiki-dark:#8B949E">   # ouvrez http://localhost:8080</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Docker construit des images et lance des conteneurs sur une machine ; Kubernetes fait tourner des conteneurs sur un cluster de machines.</li>
<li>Ce ne sont pas des rivaux : Docker (ou un autre outil de build) crée l&#39;image, Kubernetes la fait tourner.</li>
<li>Kubernetes maintient un état désiré : il redémarre les pods plantés, les déplace hors des nœuds morts, ajuste leur nombre et déploie les nouvelles versions progressivement.</li>
<li>Ses objets principaux sont les pods (conteneurs), les deployments (copies et mises à jour), les services (adresses stables) et l&#39;ingress ou la Gateway API (trafic venant de l&#39;extérieur).</li>
<li>Depuis Kubernetes 1.24, les nœuds lancent les conteneurs avec containerd ou CRI-O, mais les images construites avec Docker fonctionnent sans changement.</li>
<li>Pour un serveur, Docker Compose suffit ; pour beaucoup de services et d&#39;équipes, prenez un Kubernetes managé ou un service de conteneurs managé.</li>
</ol>
`,headings:[{id:`la-version-courte`,text:`La version courte`},{id:`ce-que-fait-docker`,text:`Ce que fait Docker`},{id:`ce-que-docker-seul-ne-fait-pas`,text:`Ce que Docker seul ne fait pas`},{id:`ce-que-fait-kubernetes`,text:`Ce que fait Kubernetes`},{id:`comment-ils-s-assemblent`,text:`Comment ils s'assemblent`},{id:`docker-compose-swarm-ou-kubernetes`,text:`Docker Compose, Swarm ou Kubernetes ?`},{id:`essayer-kubernetes-en-local`,text:`Essayer Kubernetes en local`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Docker ou machines virtuelles\xA0: quelle différence\xA0?`,description:`Une machine virtuelle fait tourner un système d'exploitation complet sur un hyperviseur ; un conteneur Docker est un processus qui partage le noyau de l'hôte. Découvrez comment chacun fonctionne, comment ils se comparent en taille, en vitesse et en isolation, et quand choisir l'un ou l'autre.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/docker-vs-virtual-machines/`},{title:`Files de messages et event streaming expliqués`,description:`Pourquoi les systèmes placent une file entre leurs services. Files de messages ou flux d'événements comme Kafka, livraison au moins une fois et consommateurs idempotents, retries et dead-letter queues, ordre des messages et backpressure.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/message-queues-explained/`},{title:`L'architecture en couches expliquée\xA0: controller, service, repository`,description:`Comment fonctionne l'architecture classique controller → service → repository dans Spring Boot, ce que chaque couche doit faire ou non, les problèmes qu'elle rencontre quand l'application grandit, et comment la garder propre.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/layered-architecture-explained/`},{title:`L'architecture en vertical slices expliquée, avec Spring Boot`,description:`Ce qu'est l'architecture en vertical slices, comment regrouper le code par fonctionnalité plutôt que par couche dans un projet Spring Boot, comment les slices partagent du code sans couplage, comment les tester, et quand elle fait mieux que l'architecture en couches et l'architecture hexagonale.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/vertical-slice-architecture-explained/`}],relatedPages:[]},learningPaths:[{slug:`docker`,name:`Docker`,href:`/blog/architecture/docker-vs-kubernetes/`,stepNumber:16,stepCount:18,stageNumber:7,stageTitle:`La suite et les entretiens`,previous:{href:`/fr/learning-paths/docker/build-and-push-docker-images-with-github-actions/`,title:`Construire et envoyer des images Docker avec GitHub Actions`},next:{href:`/fr/learning-paths/docker/docker-interview-questions/`,title:`Questions d'entretien Docker`}},{slug:`devops`,name:`le DevOps`,href:`/blog/architecture/docker-vs-kubernetes/`,stepNumber:33,stepCount:42,stageNumber:7,stageTitle:`Kubernetes`,previous:{href:`/fr/learning-paths/devops/aws-quiz/`,title:`Quiz AWS`},next:{href:`/fr/learning-paths/devops/kubernetes-for-beginners-pods-deployments-services-and-configmaps/`,title:`Kubernetes pour débutants\xA0: pods, Deployments, Services et ConfigMaps`}}]})})}));