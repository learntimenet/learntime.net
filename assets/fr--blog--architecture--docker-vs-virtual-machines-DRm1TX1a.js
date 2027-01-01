import{j as e,t}from"./LoaderHider-DcDerVin.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-YR1GBkbk.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Docker ou machines virtuelles\xA0: quelle différence\xA0?`,description:`Une machine virtuelle fait tourner un système d'exploitation complet sur un hyperviseur ; un conteneur Docker est un processus qui partage le noyau de l'hôte. Découvrez comment chacun fonctionne, comment ils se comparent en taille, en vitesse et en isolation, et quand choisir l'un ou l'autre.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/docker-vs-virtual-machines/`,html:`<p>Vous voulez faire tourner une application dans sa propre boîte bien propre, pour qu&#39;elle ne puisse pas casser le reste de la machine, et que le reste de la machine ne puisse pas la casser. Il existe deux façons courantes de construire cette boîte : une <strong>machine virtuelle (VM)</strong> ou un <strong>conteneur</strong>, en général lancé avec Docker. Les deux vous donnent de l&#39;isolation, mais ils placent les murs à des endroits très différents. Et cela change leur taille, leur vitesse et leur niveau de sécurité.</p>
<h2 id="en-bref">En bref</h2>
<ul>
<li>Une <strong>machine virtuelle</strong> se fait passer pour un ordinateur complet. Elle fait tourner un système d&#39;exploitation entier, avec son propre noyau (kernel), au-dessus d&#39;un <strong>hyperviseur</strong>.</li>
<li>Un <strong>conteneur</strong> est un processus normal de l&#39;hôte, entouré de murs. Il apporte ses propres fichiers et bibliothèques, mais il <strong>partage le noyau de l&#39;hôte</strong>.</li>
<li>Les conteneurs sont plus légers et démarrent en une seconde environ. Les VM sont plus lourdes et doivent démarrer leur système, mais leurs murs sont plus épais.</li>
<li>En pratique, on utilise souvent les deux : la plupart des conteneurs dans le cloud tournent dans des VM.</li>
</ul>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Machine virtuelle</th>
<th>Conteneur</th>
</tr>
</thead>
<tbody><tr>
<td>Ce qui tourne dedans</td>
<td>Un OS invité complet et son noyau, puis votre application</td>
<td>Votre application et ses bibliothèques, rien de plus</td>
</tr>
<tr>
<td>Noyau</td>
<td>Le sien</td>
<td>Partagé avec l&#39;hôte</td>
</tr>
<tr>
<td>Taille typique</td>
<td>Des gigaoctets</td>
<td>De quelques mégaoctets à quelques centaines</td>
</tr>
<tr>
<td>Temps de démarrage</td>
<td>De quelques secondes à quelques minutes (elle boote)</td>
<td>En général moins d&#39;une seconde</td>
</tr>
<tr>
<td>Isolation</td>
<td>Forte : le matériel est virtualisé</td>
<td>Bonne, mais un bug du noyau peut tous les toucher</td>
</tr>
<tr>
<td>Faire tourner un autre OS</td>
<td>Oui, par exemple Windows sur un hôte Linux</td>
<td>Non : un conteneur Linux a besoin d&#39;un noyau Linux</td>
</tr>
<tr>
<td>Géré avec</td>
<td>KVM, Hyper-V, VMware, VirtualBox</td>
<td>Docker, Podman, containerd</td>
</tr>
</tbody></table>
</div>
<h2 id="d-abord-qu-est-ce-qu-un-noyau">D&#39;abord, qu&#39;est-ce qu&#39;un noyau ?</h2>
<p>Le <strong>noyau</strong> est le cœur d&#39;un système d&#39;exploitation. C&#39;est la partie qui parle au matériel : il décide quel programme a droit au CPU, distribue la mémoire, lit le disque et envoie les paquets réseau. Chaque programme que vous lancez demande ces services au noyau par des <strong>appels système</strong>, comme « ouvre ce fichier » ou « envoie ces octets ».</p>
<p>La différence entre une VM et un conteneur se résume à une question : <strong>la boîte a-t-elle son propre noyau, ou partage-t-elle celui de l&#39;hôte ?</strong></p>
<h2 id="comment-fonctionne-une-machine-virtuelle">Comment fonctionne une machine virtuelle</h2>
<p>Une VM s&#39;empile comme ceci, en partant du bas :</p>
<ol>
<li><strong>La machine hôte</strong> : le vrai CPU, la vraie mémoire et le vrai disque.</li>
<li><strong>Un hyperviseur</strong> : un logiciel qui découpe une vraie machine en plusieurs machines virtuelles et les garde séparées. Certains tournent directement sur le matériel, comme VMware ESXi ou Microsoft Hyper-V ; KVM est intégré au noyau Linux ; d&#39;autres, comme VirtualBox, tournent comme une application sur votre OS de bureau.</li>
<li><strong>Un OS invité</strong> : un système d&#39;exploitation complet, comme Ubuntu ou Windows Server, avec son propre noyau. Il croit posséder un vrai ordinateur.</li>
<li><strong>Votre application</strong> et ses bibliothèques, tout en haut.</li>
</ol>
<p>Chaque VM reçoit une part fixe de l&#39;hôte : par exemple 2 CPU virtuels, 4 Go de mémoire et un disque virtuel de 40 Go. Les CPU modernes ont des instructions faites pour la virtualisation (Intel VT-x, AMD-V), donc le code dans une VM tourne presque à vitesse normale.</p>
<p>Ce que vous y gagnez, c&#39;est une <strong>isolation forte</strong>. Chaque VM a son propre noyau. Un plantage, ou même une attaque réussie dans une VM, atteint donc rarement les autres VM ou l&#39;hôte. C&#39;est pour cela que les fournisseurs cloud placent leurs différents clients dans des VM différentes.</p>
<p>Ce que vous payez, c&#39;est le <strong>poids</strong>. Chaque VM transporte un OS entier : souvent plusieurs gigaoctets de disque et des centaines de mégaoctets de mémoire avant même que votre application démarre. Et elle doit booter, ce qui prend de quelques secondes à une minute ou plus.</p>
<h2 id="comment-fonctionne-un-conteneur">Comment fonctionne un conteneur</h2>
<p>Un conteneur se passe de l&#39;OS invité. Il ne contient que votre application, ses bibliothèques et les quelques fichiers qu&#39;elle attend, comme <code>/etc/os-release</code> ou un paquet de certificats d&#39;autorités (CA). Ce paquet, c&#39;est une <strong>image</strong>. Quand vous la lancez, vous obtenez un <strong>conteneur</strong> : un processus de l&#39;hôte, avec sa propre vue du système.</p>
<p>Il n&#39;y a ni hyperviseur, ni second noyau. Les murs viennent de deux fonctionnalités du noyau Linux :</p>
<ul>
<li>Les <strong>namespaces</strong> donnent au processus sa propre vue du système : sa propre arborescence de fichiers, ses propres interfaces réseau et son adresse IP, sa propre liste de processus (où il se voit comme le processus 1) et son propre nom d&#39;hôte. Il ne voit ni les autres processus ni les fichiers de l&#39;hôte.</li>
<li>Les <strong>control groups (cgroups)</strong> limitent ce qu&#39;il peut consommer : par exemple un CPU et 512 Mo de mémoire au maximum. Un conteneur qui s&#39;emballe ne peut pas dévorer toute la machine.</li>
</ul>
<p>Quand vous tapez <code>docker run</code>, le moteur Docker demande au noyau de créer ces namespaces et ces cgroups, monte les fichiers de l&#39;image comme racine de la nouvelle arborescence, puis lance le processus de votre application à l&#39;intérieur. Il n&#39;y a rien à booter : le conteneur démarre donc à peu près aussi vite que l&#39;application elle-même.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Au maximum un CPU et 512 Mo de mémoire pour ce conteneur</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">docker</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> run</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --rm</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --cpus=1</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --memory=512m</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> alpine</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> echo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "hello from a container"</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="voyez-le-noyau-partage-par-vous-meme">Voyez le noyau partagé par vous-même</h2>
<p>Sur une machine Linux où Docker est installé, comparez la version du noyau sur l&#39;hôte et dans un conteneur :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">uname</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -r</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">docker</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> run</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --rm</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> alpine</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> uname</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -r</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les deux affichent la même version, par exemple :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>6.8.0-49-generic</span></span>
<span class="line"><span>6.8.0-49-generic</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le conteneur n&#39;a pas apporté de noyau à lui : il utilise celui de l&#39;hôte. Mais demandez-lui quel OS il est, et il répond Alpine Linux, même si l&#39;hôte tourne sous Ubuntu :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">docker</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> run</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --rm</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> alpine</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> head</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -2</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /etc/os-release</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>NAME="Alpine Linux"</span></span>
<span class="line"><span>ID=alpine</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les fichiers viennent de l&#39;image ; le noyau vient de l&#39;hôte. Tout le secret est là.</p>
<p>Mesurez maintenant la durée d&#39;un conteneur, du début à la fin :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">time</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> docker run --rm alpine true</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Une fois l&#39;image téléchargée, cela prend en général bien moins d&#39;une seconde. L&#39;image <code>alpine</code> elle-même ne pèse que quelques mégaoctets. Une VM qui ferait le même travail devrait d&#39;abord booter un OS entier.</p>
<h2 id="et-docker-sur-mac-ou-sur-windows">Et Docker sur Mac ou sur Windows ?</h2>
<p>macOS et Windows n&#39;ont pas de noyau Linux, et les conteneurs Linux en ont besoin. <strong>Docker Desktop fait donc tourner une petite VM Linux</strong> en coulisses, et vos conteneurs partagent le noyau de cette VM. Sous Windows, il peut utiliser WSL 2, qui est lui-même une VM légère. C&#39;est pour cela que <code>uname -r</code> dans un conteneur sur un Mac affiche une version de noyau Linux, et pas une version de macOS.</p>
<p>Windows a aussi ses propres conteneurs Windows, qui partagent un noyau Windows, mais la plupart des images que vous croiserez sont des images Linux.</p>
<h2 id="isolation-et-securite">Isolation et sécurité</h2>
<p>Les murs d&#39;un conteneur sont solides, mais plus fins que ceux d&#39;une VM. Tous les conteneurs d&#39;un hôte parlent au <strong>même noyau</strong>. Un bug dans ce noyau peut donc, dans de rares cas, permettre à un processus de s&#39;échapper de son conteneur. Face à une VM, un attaquant devrait d&#39;abord sortir du noyau invité, puis de l&#39;hyperviseur, qui est une cible bien plus petite.</p>
<p>Pour vos propres applications sur vos propres serveurs, les conteneurs sont assez sûrs, et quelques bonnes habitudes les rendent plus sûrs encore : ne lancez pas l&#39;application en root dans le conteneur, gardez des images petites et à jour, et ne donnez pas aux conteneurs plus d&#39;accès qu&#39;il ne leur en faut (évitez <code>--privileged</code>).</p>
<p>Quand vous exécutez du code auquel vous ne faites pas confiance, comme le code de vos clients sur une plateforme partagée, ajoutez une couche de VM. Certains outils mélangent les deux : <strong>Firecracker</strong> (utilisé par AWS Lambda) lance de minuscules « microVM » en une fraction de seconde, et <strong>gVisor</strong> et <strong>Kata Containers</strong> ajoutent des murs supplémentaires autour des conteneurs.</p>
<h2 id="quand-choisir-l-un-ou-l-autre">Quand choisir l&#39;un ou l&#39;autre</h2>
<p>Choisissez une <strong>machine virtuelle</strong> quand :</p>
<ul>
<li>vous avez besoin d&#39;un autre OS ou d&#39;un autre noyau, comme Windows sur un hôte Linux, ou une version précise du noyau ;</li>
<li>vous exécutez du code non fiable, ou le code de nombreux clients sur le même matériel ;</li>
<li>une ancienne application attend un serveur entier pour elle seule, avec des services système et une IP fixe ;</li>
<li>vous voulez un bureau ou un serveur complet pour faire des essais, comme une installation Linux de test.</li>
</ul>
<p>Choisissez des <strong>conteneurs</strong> quand :</p>
<ul>
<li>vous empaquetez et livrez vos propres applications : la même image tourne sur votre portable, dans la CI et en production ;</li>
<li>vous faites tourner de nombreux petits services sur une seule machine, chacun avec ses propres dépendances ;</li>
<li>vous devez lancer et arrêter des copies rapidement, pour suivre le trafic ;</li>
<li>vous voulez un environnement propre et jetable pour un build ou un test.</li>
</ul>
<p>Et très souvent, <strong>les deux</strong> : un serveur cloud est une VM, et vous y faites tourner des conteneurs avec Docker ou Kubernetes. La VM pose des murs solides entre les clients ; les conteneurs rendent le déploiement de vos applications rapide et reproductible. Quand vous avez de nombreux conteneurs sur de nombreuses machines, lisez <a href="/fr/blog/architecture/docker-vs-kubernetes/">Docker ou Kubernetes</a>.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Une machine virtuelle fait tourner un OS invité complet, avec son propre noyau, au-dessus d&#39;un hyperviseur.</li>
<li>Un conteneur est un processus qui partage le noyau de l&#39;hôte ; les namespaces l&#39;isolent et les cgroups limitent ses ressources.</li>
<li>Les conteneurs pèsent quelques mégaoctets et démarrent en une seconde environ ; les VM pèsent des gigaoctets et doivent booter.</li>
<li>Les VM offrent une isolation plus forte et peuvent faire tourner un autre OS ; les conteneurs sont plus légers et tournent de la même façon partout.</li>
<li>Sur Mac et Windows, Docker Desktop fait tourner les conteneurs Linux dans une petite VM Linux.</li>
<li>Dans le cloud, la réponse habituelle est les deux : des conteneurs qui tournent dans des VM.</li>
</ol>
`,headings:[{id:`en-bref`,text:`En bref`},{id:`d-abord-qu-est-ce-qu-un-noyau`,text:`D'abord, qu'est-ce qu'un noyau ?`},{id:`comment-fonctionne-une-machine-virtuelle`,text:`Comment fonctionne une machine virtuelle`},{id:`comment-fonctionne-un-conteneur`,text:`Comment fonctionne un conteneur`},{id:`voyez-le-noyau-partage-par-vous-meme`,text:`Voyez le noyau partagé par vous-même`},{id:`et-docker-sur-mac-ou-sur-windows`,text:`Et Docker sur Mac ou sur Windows ?`},{id:`isolation-et-securite`,text:`Isolation et sécurité`},{id:`quand-choisir-l-un-ou-l-autre`,text:`Quand choisir l'un ou l'autre`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Files de messages et event streaming expliqués`,description:`Pourquoi les systèmes placent une file entre leurs services. Files de messages ou flux d'événements comme Kafka, livraison au moins une fois et consommateurs idempotents, retries et dead-letter queues, ordre des messages et backpressure.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/message-queues-explained/`},{title:`L'architecture en couches expliquée\xA0: controller, service, repository`,description:`Comment fonctionne l'architecture classique controller → service → repository dans Spring Boot, ce que chaque couche doit faire ou non, les problèmes qu'elle rencontre quand l'application grandit, et comment la garder propre.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/layered-architecture-explained/`},{title:`L'architecture en vertical slices expliquée, avec Spring Boot`,description:`Ce qu'est l'architecture en vertical slices, comment regrouper le code par fonctionnalité plutôt que par couche dans un projet Spring Boot, comment les slices partagent du code sans couplage, comment les tester, et quand elle fait mieux que l'architecture en couches et l'architecture hexagonale.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/vertical-slice-architecture-explained/`},{title:`L'architecture hexagonale, expliquée\xA0: ports et adaptateurs dans Spring Boot`,description:`Ce qu'est l'architecture hexagonale (ports et adaptateurs), comment le domaine reste indépendant de Spring, JPA et HTTP, comment l'organiser dans un projet Spring Boot, comment la tester, et quand elle vaut le code en plus.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/hexagonal-architecture-explained/`}],relatedPages:[]},learningPaths:[{slug:`docker`,name:`Docker`,href:`/blog/architecture/docker-vs-virtual-machines/`,stepNumber:1,stepCount:19,stageNumber:1,stageTitle:`Pourquoi les conteneurs`,previous:{href:`/fr/learning-paths/docker/`,title:`Bienvenue dans le parcours Apprendre Docker`},next:{href:`/fr/learning-paths/docker/linux-command-line/`,title:`Aide-mémoire de la ligne de commande Linux`}},{slug:`devops`,name:`le DevOps`,href:`/blog/architecture/docker-vs-virtual-machines/`,stepNumber:18,stepCount:43,stageNumber:4,stageTitle:`Les conteneurs avec Docker`,previous:{href:`/fr/learning-paths/devops/load-balancers-explained/`,title:`Le load balancer expliqué`},next:{href:`/fr/learning-paths/devops/docker/`,title:`Aide-mémoire Docker`}}]})})}));