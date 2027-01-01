import{j as e,t}from"./LoaderHider-F6abAsS-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-bXRh0YDb.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Optimiser AWS Lambda\xA0: mémoire, concurrence et cold starts`,description:`Rendre des fonctions AWS Lambda plus rapides et moins chères\xA0: choisir la mémoire à partir de mesures, calculer la concurrence, utiliser la concurrence réservée et provisionnée, réduire les cold starts avec SnapStart, et réutiliser les connexions.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/tuning-aws-lambda/`,html:`<p>«\xA0Donnez-lui moins de mémoire, ça coûtera moins cher.\xA0» Avec Lambda, c&#39;est souvent faux\xA0: moins de mémoire, c&#39;est aussi moins de processeur. La fonction tourne donc plus longtemps, et vous payez le temps. Optimiser Lambda commence par mesurer.</p>
<h2 id="la-memoire-c-est-aussi-le-processeur">La mémoire, c&#39;est aussi le processeur</h2>
<p>Vous choisissez la mémoire, de 128 Mo à 10\xA0240 Mo, et le processeur suit\xA0: un vCPU entier à <strong>1\xA0769 Mo</strong>, six au maximum. Le prix, c&#39;est la mémoire × la durée.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Mémoire</th>
<th>Durée</th>
<th>Go-secondes par appel</th>
</tr>
</thead>
<tbody><tr>
<td>128 Mo</td>
<td>8,0 s</td>
<td>1,00</td>
</tr>
<tr>
<td>512 Mo</td>
<td>1,9 s</td>
<td>0,95</td>
</tr>
<tr>
<td>1\xA0024 Mo</td>
<td>0,9 s</td>
<td>0,90</td>
</tr>
<tr>
<td>2\xA0048 Mo</td>
<td>0,8 s</td>
<td>1,60</td>
</tr>
</tbody></table>
</div>
<p>Dans cet exemple, 1\xA0024 Mo va neuf fois plus vite que 128 Mo, <strong>et</strong> coûte moins cher. Au-delà, la fonction ne sait plus utiliser le processeur en plus, et vous payez pour rien.</p>
<ul>
<li>Un travail qui <strong>calcule</strong> (images, JSON, chiffrement) profite de plus de mémoire.</li>
<li>Un travail qui <strong>attend</strong> (un appel à une API) n&#39;y gagne rien.</li>
</ul>
<p>L&#39;outil open source <strong>AWS Lambda Power Tuning</strong> exécute votre fonction avec plusieurs tailles et trace la courbe. <strong>AWS Compute Optimizer</strong> propose des tailles à partir de l&#39;utilisation passée. Dans les logs, comparez <code>Max Memory Used</code> et <code>Memory Size</code>.</p>
<p>Les processeurs Arm (<strong>Graviton</strong>, <code>arm64</code>) coûtent moins cher à la milliseconde, et conviennent à la plupart des codes sans rien changer.</p>
<h2 id="la-concurrence">La concurrence</h2>
<p>La concurrence, c&#39;est le nombre de copies qui tournent en même temps\xA0:</p>
<blockquote>
<p>concurrence = requêtes par seconde × durée moyenne en secondes</p>
</blockquote>
<p>100 requêtes par seconde qui durent 0,5 seconde demandent <strong>50</strong> environnements. Si la durée passe à 2 secondes, il en faut 200.</p>
<p>Un compte a <strong>1\xA0000</strong> exécutions simultanées par région par défaut, partagées entre toutes ses fonctions. Au-delà de la limite, les appels sont refusés (<strong>throttling</strong>)\xA0: les appelants synchrones reçoivent un <code>429</code>, et les événements asynchrones sont réessayés pendant six heures au plus.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 221" width="712" style="min-width:513px" role="img" aria-label="La concurrence du compte, partagée entre les fonctions. 1\xA0000 par région: la limite du compte. Réservée : 200: seulement pour payments. Non réservée : 800: toutes les autres fonctions. payments: jamais plus de 200. 1\xA0000 par région → Réservée : 200. 1\xA0000 par région → Non réservée : 800. Réservée : 200 → payments. Non réservée : 800 → rapports, e-mails…"><defs><marker id="arrow-la-concurrence-du-compte-partag-e-entre-les-fonctions" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-la-concurrence-du-compte-partag-e-entre-les-fonctions)"/><path d="M184 162H276" data-d="edge" marker-end="url(#arrow-la-concurrence-du-compte-partag-e-entre-les-fonctions)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-la-concurrence-du-compte-partag-e-entre-les-fonctions)"/><path d="M436 162H528" data-d="edge" marker-end="url(#arrow-la-concurrence-du-compte-partag-e-entre-les-fonctions)"/><rect x="24" y="24" width="160" height="173" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="87" y="73" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="104" y="128" data-d="title">1 000 par région</text><text x="104" y="144" data-d="detail">la limite du compte</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Réservée : 200</text><text x="356" y="64" data-d="detail">seulement pour payments</text><rect x="276" y="127" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="356" y="151" data-d="title">Non réservée : 800</text><text x="356" y="167" data-d="detail">toutes les autres</text><text x="356" y="182" data-d="detail">fonctions</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="608" y="48" data-d="title">payments</text><text x="608" y="64" data-d="detail">jamais plus de 200</text><rect x="528" y="127" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="608" y="166" data-d="title">rapports, e-mails…</text></svg></div><figcaption>La concurrence du compte, partagée entre les fonctions</figcaption></figure>
<p>Deux réglages aux noms proches, et aux rôles très différents\xA0:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Réservée</th>
<th>Provisionnée</th>
</tr>
</thead>
<tbody><tr>
<td>Ce qu&#39;elle fait</td>
<td>Garantit <strong>et limite</strong> la part d&#39;une fonction</td>
<td>Garde des environnements <strong>prêts</strong>, déjà lancés</td>
</tr>
<tr>
<td>Cold starts</td>
<td>Aucun effet</td>
<td>Les supprime, jusqu&#39;au nombre que vous réglez</td>
</tr>
<tr>
<td>Prix</td>
<td>Gratuite</td>
<td>Vous payez tant qu&#39;elle est active</td>
</tr>
<tr>
<td>Utilisez-la pour</td>
<td>Protéger une petite base de données, ou une fonction importante</td>
<td>Répondre vite, toujours</td>
</tr>
<tr>
<td>Se règle sur</td>
<td>La fonction</td>
<td>Une version ou un alias, jamais <code>$LATEST</code></td>
</tr>
</tbody></table>
</div>
<p>Une concurrence réservée à <code>0</code> arrête une fonction tout de suite\xA0: utile en cas d&#39;urgence. La concurrence provisionnée peut suivre l&#39;heure ou la charge avec <strong>Application Auto Scaling</strong>.</p>
<h2 id="les-cold-starts">Les cold starts</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 136" width="964" style="min-width:694px" role="img" aria-label="Ce qui rend un cold start long, et que faire. Récupérer le code: un package plus petit. Démarrer le runtime: SnapStart, langage plus léger. Code d'init: moins de librairies, lazy loading. Récupérer le code → Démarrer le runtime. Démarrer le runtime → Code d'init. Code d'init → Handler"><defs><marker id="arrow-ce-qui-rend-un-cold-start-long-et-que-faire" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 68H276" data-d="edge" marker-end="url(#arrow-ce-qui-rend-un-cold-start-long-et-que-faire)"/><path d="M436 68H528" data-d="edge" marker-end="url(#arrow-ce-qui-rend-un-cold-start-long-et-que-faire)"/><path d="M688 68H780" data-d="edge" marker-end="url(#arrow-ce-qui-rend-un-cold-start-long-et-que-faire)"/><rect x="24" y="24" width="160" height="88" rx="12" data-d="box" data-tone="plain"/><text x="104" y="64.5" data-d="title">Récupérer le code</text><text x="104" y="80.5" data-d="detail">un package plus petit</text><rect x="276" y="24" width="160" height="88" rx="12" data-d="box" data-tone="plain"/><text x="356" y="48" data-d="title">Démarrer le</text><text x="356" y="66" data-d="title">runtime</text><text x="356" y="82" data-d="detail">SnapStart, langage plus</text><text x="356" y="97" data-d="detail">léger</text><rect x="528" y="24" width="160" height="88" rx="12" data-d="box" data-tone="brand"/><text x="608" y="57" data-d="title">Code d'init</text><text x="608" y="73" data-d="detail">moins de librairies,</text><text x="608" y="88" data-d="detail">lazy loading</text><rect x="780" y="24" width="160" height="88" rx="12" data-d="box" data-tone="teal"/><text x="860" y="72" data-d="title">Handler</text></svg></div><figcaption>Ce qui rend un cold start long, et que faire</figcaption></figure>
<p>Du remède le moins cher au plus cher\xA0:</p>
<ol>
<li><strong>Chargez moins de choses.</strong> N&#39;importez que ce dont vous avez besoin, et créez un bundle de votre JavaScript.</li>
<li><strong>Plus de mémoire</strong> accélère aussi l&#39;initialisation de votre code.</li>
<li><strong>SnapStart</strong> prend une photo de la fonction démarrée et la restaure. Il existe pour Java, et pour les versions récentes de Python et de .NET. Tout ce qui est unique, comme une graine aléatoire ou une connexion, doit être recréé après la restauration.</li>
<li><strong>La concurrence provisionnée</strong>, quand chaque requête doit être rapide.</li>
</ol>
<p>Être dans un VPC n&#39;ajoute plus des secondes à un cold start, comme il y a quelques années. Et appeler une fonction toutes les cinq minutes pour la garder au chaud ne garde au chaud qu&#39;<strong>un seul</strong> environnement.</p>
<h2 id="moins-de-travail-a-chaque-appel">Moins de travail à chaque appel</h2>
<ul>
<li><strong>Réutilisez</strong> les clients et les connexions\xA0: créez-les hors du handler.</li>
<li><strong>Mettez en cache</strong> la configuration et les secrets pendant quelques minutes.</li>
<li><strong>Travaillez en parallèle</strong>\xA0: trois appels indépendants de 200 ms devraient prendre 200 ms, pas 600.</li>
<li><strong>Utilisez des lots</strong>\xA0: un lot SQS plus grand avec une <strong>fenêtre de regroupement</strong> (batching window) donne moins d&#39;invocations.</li>
<li><strong>Filtrez tôt</strong>\xA0: avec le filtrage des événements, ou une filter policy SNS, pour que la fonction ne soit pas appelée pour rien.</li>
<li><strong>N&#39;attendez pas dans une fonction</strong>\xA0: laissez Step Functions attendre.</li>
</ul>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> concurrent.futures </span><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ThreadPoolExecutor</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> boto3</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">s3 </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> boto3.client(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"s3"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># réutilisé par les appels à chaud</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> read</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> s3.get_object(</span><span style="color:#953800;--shiki-dark:#FFA657">Bucket</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"my-reports"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">Key</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">key)[</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Body"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">].read()</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> handler</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(event, context):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    with</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ThreadPoolExecutor(</span><span style="color:#953800;--shiki-dark:#FFA657">max_workers</span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF">8</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">as</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> pool:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        files </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> list</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(pool.map(read, event[</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"keys"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]))</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"files"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(files)}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="ne-cassez-pas-ce-qui-vient-apres">Ne cassez pas ce qui vient après</h2>
<p>Lambda grandit vite\xA0; votre base de données, non. Pour la protéger, utilisez\xA0:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 148" width="964" style="min-width:694px" role="img" aria-label="Une file et une limite protègent une petite base de données. Rafale: 5\xA0000 commandes. SQS: les garde en sécurité. Lambda: concurrence maximale 20. Rafale → SQS. SQS → Lambda. Lambda → RDS Proxy + base de données"><defs><marker id="arrow-une-file-et-une-limite-prot-gent-une-petite-base-de-donn-es" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 74H276" data-d="edge" marker-end="url(#arrow-une-file-et-une-limite-prot-gent-une-petite-base-de-donn-es)"/><path d="M436 74H528" data-d="edge" marker-end="url(#arrow-une-file-et-une-limite-prot-gent-une-petite-base-de-donn-es)"/><path d="M688 74H780" data-d="edge" marker-end="url(#arrow-une-file-et-une-limite-prot-gent-une-petite-base-de-donn-es)"/><rect x="24" y="24" width="160" height="100" rx="12" data-d="box" data-tone="plain"/><text x="104" y="70.5" data-d="title">Rafale</text><text x="104" y="86.5" data-d="detail">5 000 commandes</text><rect x="276" y="24" width="160" height="100" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="339" y="36.5" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#e7157b" d="M0 0h64v64H0z"/><path fill="#fff" d="m23.847 35.514 1.999-2.95a.98.98 0 0 0 .002-1.096l-2-2.976-1.665 1.092.96 1.429h-3.127v1.975h3.136l-.967 1.427zm17.996-.002 2-2.964a.98.98 0 0 0 0-1.096l-2-2.962-1.664 1.095.964 1.429h-3.131v1.975h3.13l-.963 1.427zM28.494 32c0 1.485-.232 2.896-.667 4.154a13.4 13.4 0 0 1 4.188-.654c1.44 0 2.879.218 4.188.654-.434-1.258-.667-2.669-.667-4.154 0-1.483.233-2.894.667-4.152-2.62.872-5.755.872-8.376 0 .435 1.258.667 2.669.667 4.152m-4.19 7.62a.98.98 0 0 1 0-1.397c1.372-1.356 2.19-3.682 2.19-6.223 0-2.539-.818-4.865-2.19-6.221a.98.98 0 0 1 0-1.397 1.007 1.007 0 0 1 1.413 0c2.942 2.907 9.654 2.907 12.597 0a1.007 1.007 0 0 1 1.414 0 .98.98 0 0 1 0 1.397c-1.373 1.356-2.193 3.682-2.193 6.221s.82 4.867 2.193 6.223a.98.98 0 0 1 0 1.397 1 1 0 0 1-.707.29 1 1 0 0 1-.707-.29c-2.943-2.907-9.655-2.907-12.597 0a1.007 1.007 0 0 1-1.414 0m26.969-9.357a2.5 2.5 0 0 0-1.764-.722 2.5 2.5 0 0 0-1.763.722 2.43 2.43 0 0 0-.731 1.741c0 .66.26 1.278.73 1.743a2.52 2.52 0 0 0 3.528 0 2.446 2.446 0 0 0 0-3.484m1.413 4.88a4.5 4.5 0 0 1-3.177 1.3 4.5 4.5 0 0 1-3.177-1.3 4.38 4.38 0 0 1-1.317-3.139c0-1.185.468-2.3 1.317-3.139a4.5 4.5 0 0 1 3.177-1.3c1.2 0 2.329.462 3.177 1.301a4.406 4.406 0 0 1 0 6.277M16.254 30.28a2.5 2.5 0 0 0-1.762-.721c-.667 0-1.293.256-1.765.72a2.447 2.447 0 0 0 0 3.486c.942.929 2.586.93 3.527 0a2.447 2.447 0 0 0 0-3.485m1.414 4.881a4.5 4.5 0 0 1-3.176 1.3 4.5 4.5 0 0 1-3.178-1.3 4.407 4.407 0 0 1 0-6.278 4.5 4.5 0 0 1 3.178-1.3c1.2 0 2.328.462 3.176 1.3a4.407 4.407 0 0 1 0 6.278m25.763 8.175c-6.329 6.253-16.627 6.253-22.956 0-1.634-1.614-2.651-3.275-3.513-5.732l-1.89.647c.968 2.762 2.125 4.64 3.99 6.481C22.616 48.245 27.284 50 31.952 50c4.67 0 9.338-1.755 12.892-5.268 1.989-1.964 3.22-3.904 4.111-6.485l-1.891-.64c-.788 2.279-1.874 3.991-3.633 5.729M16.96 26.399l-1.887-.649c.96-2.728 2.153-4.667 3.993-6.484 7.105-7.021 18.667-7.021 25.772 0 1.943 1.919 3.211 3.919 4.114 6.484l-1.887.649c-.81-2.3-1.899-4.016-3.64-5.737-6.327-6.25-16.62-6.25-22.946 0-1.633 1.614-2.653 3.277-3.519 5.737"/></g></svg><text x="356" y="91.5" data-d="title">SQS</text><text x="356" y="107.5" data-d="detail">les garde en sécurité</text><rect x="528" y="24" width="160" height="100" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="591" y="36.5" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="608" y="91.5" data-d="title">Lambda</text><text x="608" y="107.5" data-d="detail">concurrence maximale 20</text><rect x="780" y="24" width="160" height="100" rx="12" data-d="box" data-tone="teal"/><svg data-d="icon" x="843" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#c925d1" d="M0 0h64v64H0z"/><path fill="#fff" d="M54 11v8h-2v-5.586l-6.293 6.293-1.414-1.414L50.586 12h-5.461v-2H53a1 1 0 0 1 1 1m-42 7.875h-2V11a1 1 0 0 1 1-1h8v2h-5.586l6.293 6.293-1.414 1.414L12 13.414zm7.707 26.832L13.414 52h5.461v2H11a1 1 0 0 1-1-1v-8h2v5.586l6.293-6.293zM51.5 31.781c0-2.429-2.866-4.849-7.667-6.474l.641-1.894c5.736 1.941 9.026 4.991 9.026 8.368s-3.29 6.427-9.026 8.369l-.641-1.895c4.801-1.624 7.667-4.045 7.667-6.474m-38.957 0c0 2.324 2.681 4.679 7.172 6.3l-.68 1.88c-5.396-1.947-8.492-4.928-8.492-8.18s3.096-6.233 8.492-8.18l.68 1.881c-4.491 1.621-7.172 3.976-7.172 6.299M52 45.125h2V53a1 1 0 0 1-1 1h-8v-2h5.586l-6.293-6.293 1.414-1.414L52 50.586zM32.022 31.402c-5.023 0-7.896-1.343-8.022-1.919v-3.226c2.159 1.009 5.609 1.336 8 1.336s5.841-.327 8-1.336v3.226c-.106.574-2.949 1.919-7.978 1.919m0 5.728c-5.023 0-7.896-1.344-8.022-1.92v-3.254c1.953.981 5.055 1.446 8.022 1.446 2.951 0 6.033-.464 7.978-1.442v3.25c-.106.575-2.948 1.92-7.978 1.92M32 42.268c-5.05 0-7.896-1.351-8-1.922v-2.663c1.953.982 5.055 1.447 8.022 1.447 2.951 0 6.033-.464 7.978-1.443v2.655c-.104.575-2.95 1.926-8 1.926m0-20.075c4.971 0 7.642 1.177 7.982 1.701-.34.523-3.011 1.699-7.982 1.699-5.091 0-7.767-1.232-8-1.644v-.019c.233-.504 2.909-1.737 8-1.737m0-2c-3.714 0-10 .78-10 3.701v16.452c0 2.695 5.184 3.922 10 3.922s10-1.227 10-3.922V23.894c0-2.921-6.286-3.701-10-3.701"/></g></svg><text x="860" y="90" data-d="title">RDS Proxy + base</text><text x="860" y="108" data-d="title">de données</text></svg></div><figcaption>Une file et une limite protègent une petite base de données</figcaption></figure>
<ul>
<li>une <strong>file</strong> devant, pour aplatir les rafales\xA0;</li>
<li>une <strong>concurrence maximale</strong> sur l&#39;event source mapping de SQS. C&#39;est mieux que la concurrence réservée ici\xA0: les messages attendent dans la file, au lieu d&#39;être refusés et comptés comme des tentatives ratées\xA0;</li>
<li><strong>RDS Proxy</strong>, pour partager les connexions.</li>
</ul>
<h2 id="a-l-examen">À l&#39;examen</h2>
<ul>
<li>«\xA0Calcul lourd, fonction lente\xA0» → plus de mémoire.</li>
<li>«\xA0Pas de cold start pour un pic connu à 9 h\xA0» → concurrence provisionnée planifiée.</li>
<li>«\xA0Une fonction prend toute la concurrence\xA0» → concurrence réservée.</li>
<li>«\xA0Fonction Java, démarrage lent, coût le plus bas\xA0» → SnapStart.</li>
<li>«\xA0200 requêtes par seconde × 3 secondes\xA0» → 600 exécutions simultanées.</li>
<li>«\xA0Trop de connexions à la base de données\xA0» → RDS Proxy.</li>
</ul>
`,headings:[{id:`la-memoire-c-est-aussi-le-processeur`,text:`La mémoire, c'est aussi le processeur`},{id:`la-concurrence`,text:`La concurrence`},{id:`les-cold-starts`,text:`Les cold starts`},{id:`moins-de-travail-a-chaque-appel`,text:`Moins de travail à chaque appel`},{id:`ne-cassez-pas-ce-qui-vient-apres`,text:`Ne cassez pas ce qui vient après`},{id:`a-l-examen`,text:`À l'examen`}],parents:[],related:[{title:`Stratégies de déploiement sur AWS\xA0: blue/green, canary et alias Lambda`,description:`Comparer les déploiements all-at-once, rolling, immutable, blue/green, canary et linear, répartir le trafic entre des versions Lambda avec un alias, choisir sur ECS et Elastic Beanstalk, et revenir vite en arrière.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-deployment-strategies/`},{title:`Tester des applications sur AWS\xA0: mocks, événements de test et environnements`,description:`Tester une app serverless à chaque niveau\xA0: tests unitaires avec des mocks, sam local avec des événements de test, tests d'intégration dans de vrais environnements AWS, stages d'API Gateway, et configuration avec AppConfig et les feature flags.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/testing-applications-on-aws/`},{title:`Aide-mémoire AWS IAM et SDK (DVA-C03)`,description:`Une page pour réviser IAM et le SDK AWS avant l'examen Developer Associate : les rôles, l'évaluation des politiques, les appels STS, l'ordre des identifiants, les nouvelles tentatives, la pagination et les pièges.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-iam-and-sdk-cheat-sheet/`},{title:`Aide-mémoire AWS Lambda et API Gateway (DVA-C03)`,description:`Une page pour réviser Lambda et API Gateway avant l'examen Developer Associate : les limites, les nouvelles tentatives pour chaque type d'appel, les réglages SQS et streams, les authorizers, API HTTP ou REST, et les codes d'erreur.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-lambda-api-gateway-cheat-sheet/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/tuning-aws-lambda/`,stepNumber:59,stepCount:67,stageNumber:10,stageTitle:`Dépannage et optimisation`,previous:{href:`/fr/learning-paths/aws-developer-associate/troubleshooting-aws-applications/`,title:`Dépanner des applications AWS\xA0: codes d'erreur, déploiements ratés et health checks`},next:{href:`/fr/learning-paths/aws-developer-associate/http-caching-explained/`,title:`Le cache HTTP expliqué avec Cache-Control et ETag`}}]})})}));