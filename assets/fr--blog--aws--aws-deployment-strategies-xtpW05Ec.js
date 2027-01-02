import{j as e,t}from"./LoaderHider-BLLmzri8.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-BRVIPYL5.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Stratégies de déploiement sur AWS\xA0: blue/green, canary et alias Lambda`,description:`Comparer les déploiements all-at-once, rolling, immutable, blue/green, canary et linear, répartir le trafic entre des versions Lambda avec un alias, choisir sur ECS et Elastic Beanstalk, et revenir vite en arrière.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-deployment-strategies/`,html:`<p>La nouvelle version a passé tous les tests, et elle casse quand même chez de vrais utilisateurs. Vous ne pourrez pas toujours l&#39;éviter. Ce que vous pouvez choisir, c&#39;est <strong>combien d&#39;utilisateurs la voient</strong> et <strong>à quelle vitesse vous revenez en arrière</strong>. Voilà ce que décide une stratégie de déploiement.</p>
<h2 id="les-strategies">Les stratégies</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Stratégie</th>
<th>Comment ça marche</th>
<th>Interruption</th>
<th>Retour en arrière</th>
<th>Coût en plus</th>
</tr>
</thead>
<tbody><tr>
<td><strong>All at once</strong></td>
<td>Remplace tout d&#39;un coup</td>
<td>Possible</td>
<td>Lent\xA0: il faut redéployer</td>
<td>Aucun</td>
</tr>
<tr>
<td><strong>Rolling</strong></td>
<td>Remplace quelques serveurs à la fois</td>
<td>Non, mais moins de capacité</td>
<td>Lent</td>
<td>Aucun ou presque</td>
</tr>
<tr>
<td><strong>Immutable</strong></td>
<td>De nouveaux serveurs à côté des anciens, dans le même environnement</td>
<td>Non</td>
<td>Rapide\xA0: supprimer les nouveaux</td>
<td>Le double, peu de temps</td>
</tr>
<tr>
<td><strong>Blue/green</strong></td>
<td>Un second environnement complet, puis une bascule</td>
<td>Non</td>
<td>Rapide\xA0: rebasculer</td>
<td>Le double, un moment</td>
</tr>
<tr>
<td><strong>Canary</strong></td>
<td>Une petite part d&#39;abord, puis tout le reste</td>
<td>Non</td>
<td>Rapide</td>
<td>Faible</td>
</tr>
<tr>
<td><strong>Linear</strong></td>
<td>La même part en plus, à intervalles réguliers</td>
<td>Non</td>
<td>Rapide</td>
<td>Faible</td>
</tr>
</tbody></table>
</div>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 221" width="712" style="min-width:513px" role="img" aria-label="Blue/green\xA0: le routeur passe de l'ancienne version à la nouvelle. Routeur: load balancer, alias ou DNS. Blue: version 1, gardée prête. Green: version 2, testée d'abord. Utilisateurs → Routeur. Routeur → Blue (avant). Routeur → Green (après)"><defs><marker id="arrow-blue-green-le-routeur-passe-de-l-ancienne-version-la-nouvelle" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 110.5H276" data-d="edge" marker-end="url(#arrow-blue-green-le-routeur-passe-de-l-ancienne-version-la-nouvelle)"/><path d="M436 51.5H528" data-d="edge" stroke-dasharray="5 5" marker-end="url(#arrow-blue-green-le-routeur-passe-de-l-ancienne-version-la-nouvelle)"/><path d="M436 162H528" data-d="edge" marker-end="url(#arrow-blue-green-le-routeur-passe-de-l-ancienne-version-la-nouvelle)"/><rect x="24" y="24" width="160" height="173" rx="12" data-d="box" data-tone="plain"/><text x="104" y="114.5" data-d="title">Utilisateurs</text><rect x="276" y="24" width="160" height="173" rx="12" data-d="box" data-tone="brand"/><text x="356" y="99.5" data-d="title">Routeur</text><text x="356" y="115.5" data-d="detail">load balancer, alias ou</text><text x="356" y="130.5" data-d="detail">DNS</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="608" y="48" data-d="title">Blue</text><text x="608" y="64" data-d="detail">version 1, gardée prête</text><rect x="528" y="127" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="608" y="151" data-d="title">Green</text><text x="608" y="167" data-d="detail">version 2, testée</text><text x="608" y="182" data-d="detail">d'abord</text><text x="482" y="44.5" data-d="label">avant</text><text x="482" y="155" data-d="label">après</text></svg></div><figcaption>Blue/green\xA0: le routeur passe de l'ancienne version à la nouvelle</figcaption></figure>
<p>Si vous basculez avec le DNS (les poids de Route 53), certains utilisateurs gardent l&#39;ancienne adresse jusqu&#39;à la fin du TTL de l&#39;enregistrement. Un load balancer, lui, bascule tout de suite.</p>
<h2 id="lambda-versions-et-alias">Lambda\xA0: versions et alias</h2>
<ul>
<li><code>$LATEST</code> est la version que vous modifiez.</li>
<li><strong>Publier</strong> crée une version numérotée, <code>1</code>, <code>2</code>, <code>3</code>, qui ne change plus jamais, ni son code ni ses réglages.</li>
<li>Un <strong>alias</strong>, comme <code>live</code>, est un nom qui pointe vers une version. Les clients appellent l&#39;alias\xA0: vous changez donc de version sans les prévenir.</li>
</ul>
<p>Un alias peut aussi partager le trafic entre <strong>deux</strong> versions\xA0:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 290" width="712" style="min-width:513px" role="img" aria-label="Un alias envoie 10\xA0% des appels à la nouvelle version. API Gateway: appelle l'alias. Version 8: surveillée par des alarmes. API Gateway → Alias live. Alias live → Version 7 (90\xA0%). Alias live → Version 8 (10\xA0%)"><defs><marker id="arrow-un-alias-envoie-10-des-appels-la-nouvelle-version" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 145H276" data-d="edge" marker-end="url(#arrow-un-alias-envoie-10-des-appels-la-nouvelle-version)"/><path d="M436 65H528" data-d="edge" marker-end="url(#arrow-un-alias-envoie-10-des-appels-la-nouvelle-version)"/><path d="M436 210H528" data-d="edge" marker-end="url(#arrow-un-alias-envoie-10-des-appels-la-nouvelle-version)"/><rect x="24" y="24" width="160" height="242" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="87" y="107.5" width="34" height="34" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64"><path fill="#8c4fff" d="M0 0h64v64H0z"/><path fill="#fff" fill-rule="evenodd" d="M28 44h3v-2h-3zm5 0h3v-2h-3zm-5-22h3v-2h-3zm5 0h3v-2h-3zm-11-9.26-10 5.834v27.808l10 5zM24 20h2v2h-2v20h2v2h-2v9a1 1 0 0 1-1.447.895l-12-6A1 1 0 0 1 10 47V18a1 1 0 0 1 .496-.864l12-7A1.002 1.002 0 0 1 24 11zm28-1.426L42 12.74v38.641l10-5zM54 18v29c0 .379-.214.725-.553.895l-12 6a1 1 0 0 1-.972-.044A1 1 0 0 1 40 53v-9h-2v-2h2V22h-2v-2h2v-9a.998.998 0 0 1 1.504-.864l12 7A1 1 0 0 1 54 18m-19.061 9.342-1.878-.684-4 11 1.878.684zm4.768 5.365a1 1 0 0 0 0-1.414l-3-3-1.414 1.414L37.586 32l-2.293 2.293 1.414 1.414zm-12.414 3-3-3a1 1 0 0 1 0-1.414l3-3 1.414 1.414L26.414 32l2.293 2.293z" clip-rule="evenodd"/></svg><text x="104" y="162.5" data-d="title">API Gateway</text><text x="104" y="178.5" data-d="detail">appelle l'alias</text><rect x="276" y="24" width="160" height="242" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="339" y="115" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="356" y="170" data-d="title">Alias live</text><rect x="528" y="24" width="160" height="82" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="591" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="608" y="90" data-d="title">Version 7</text><rect x="528" y="154" width="160" height="112" rx="12" data-d="box" data-tone="teal"/><svg data-d="icon" x="591" y="165" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="608" y="220" data-d="title">Version 8</text><text x="608" y="236" data-d="detail">surveillée par des</text><text x="608" y="251" data-d="detail">alarmes</text><text x="482" y="58" data-d="label">90 %</text><text x="482" y="203" data-d="label">10 %</text></svg></div><figcaption>Un alias envoie 10\xA0% des appels à la nouvelle version</figcaption></figure>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">aws</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> lambda</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> publish-version</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --function-name</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> orders</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">aws</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> lambda</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> update-alias</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --function-name</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> orders</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --name</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> live</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  --function-version</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 7</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  --routing-config</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> '{"AdditionalVersionWeights": {"8": 0.1}}'</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>À la main, il faudrait surveiller puis finir le travail vous-même. <strong>CodeDeploy</strong> s&#39;en charge, et SAM le configure en quelques lignes\xA0:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">Resources</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  Orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">AWS::Serverless::Function</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    Properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      Handler</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">app.handler</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      Runtime</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">python3.13</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      CodeUri</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">src/</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      AutoPublishAlias</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">live</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      DeploymentPreference</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        Type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">Canary10Percent5Minutes</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        Alarms</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">          - </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!Ref</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> OrdersErrorsAlarm</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        Hooks</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          PreTraffic</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!Ref</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> CheckOrders</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Lisez le nom du réglage, et vous savez ce qu&#39;il fait\xA0:</p>
<ul>
<li><code>Canary10Percent5Minutes</code>\xA0: 10\xA0% pendant cinq minutes, puis 100\xA0%.</li>
<li><code>Linear10PercentEvery1Minute</code>\xA0: 10\xA0% de plus chaque minute.</li>
<li><code>AllAtOnce</code>\xA0: tout, tout de suite.</li>
</ul>
<p>Si l&#39;alarme sonne pendant le changement, CodeDeploy renvoie tout le trafic vers l&#39;ancienne version.</p>
<h2 id="ecs">ECS</h2>
<ul>
<li><strong>Rolling update</strong> (par défaut)\xA0: de nouvelles tâches remplacent les anciennes. Le <strong>circuit breaker</strong> revient en arrière quand les nouvelles tâches ne passent pas en bonne santé.</li>
<li><strong>Blue/green</strong>\xA0: un second groupe de tâches derrière un autre target group. Vous le testez sur un port d&#39;écoute (listener) séparé, puis vous déplacez le trafic, d&#39;un coup ou petit à petit.</li>
</ul>
<h2 id="api-gateway">API Gateway</h2>
<p>Une <strong>canary release</strong> sur un stage envoie une part des requêtes au nouveau déploiement. Regardez ses logs et ses métriques, puis <strong>promouvez-la</strong>, ou retirez-la.</p>
<h2 id="elastic-beanstalk">Elastic Beanstalk</h2>
<p>Beanstalk fait tourner une app web sur des serveurs qu&#39;il crée pour vous, et il a sa propre liste\xA0:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Politique</th>
<th>Capacité pendant le changement</th>
<th>À retenir</th>
</tr>
</thead>
<tbody><tr>
<td>All at once</td>
<td>Zéro pendant un moment</td>
<td>La plus rapide\xA0; très bien pour le dev</td>
</tr>
<tr>
<td>Rolling</td>
<td>Réduite</td>
<td>Aucun coût en plus</td>
</tr>
<tr>
<td>Rolling with additional batch</td>
<td><strong>Complète</strong></td>
<td>Quelques serveurs de plus pendant le changement</td>
</tr>
<tr>
<td>Immutable</td>
<td>Complète</td>
<td>Des serveurs neufs\xA0; le retour en arrière le plus sûr</td>
</tr>
<tr>
<td>Traffic splitting</td>
<td>Complète</td>
<td>Un canary</td>
</tr>
</tbody></table>
</div>
<p>Pour un blue/green avec Beanstalk, clonez l&#39;environnement, déployez sur le clone, puis <strong>échangez les URL</strong> (swap).</p>
<h2 id="n-oubliez-pas-les-donnees">N&#39;oubliez pas les données</h2>
<p>Avec toutes les stratégies sauf la première, <strong>deux versions tournent ensemble</strong>. Si la version 2 renomme une colonne, la version 1 casse. Changez la base de données en plusieurs étapes\xA0:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 136" width="964" style="min-width:694px" role="img" aria-label="Changer une colonne sans casser l'ancienne version. 1. Ajouter: nouvelle colonne, optionnelle. 2. Écrire les deux: copier les anciennes données. 3. Lire la nouvelle: toutes les versions à jour. 4. Supprimer: l'ancienne colonne. 1. Ajouter → 2. Écrire les deux. 2. Écrire les deux → 3. Lire la nouvelle. 3. Lire la nouvelle → 4. Supprimer"><defs><marker id="arrow-changer-une-colonne-sans-casser-l-ancienne-version" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 68H276" data-d="edge" marker-end="url(#arrow-changer-une-colonne-sans-casser-l-ancienne-version)"/><path d="M436 68H528" data-d="edge" marker-end="url(#arrow-changer-une-colonne-sans-casser-l-ancienne-version)"/><path d="M688 68H780" data-d="edge" marker-end="url(#arrow-changer-une-colonne-sans-casser-l-ancienne-version)"/><rect x="24" y="24" width="160" height="88" rx="12" data-d="box" data-tone="plain"/><text x="104" y="57" data-d="title">1. Ajouter</text><text x="104" y="73" data-d="detail">nouvelle colonne,</text><text x="104" y="88" data-d="detail">optionnelle</text><rect x="276" y="24" width="160" height="88" rx="12" data-d="box" data-tone="brand"/><text x="356" y="57" data-d="title">2. Écrire les deux</text><text x="356" y="73" data-d="detail">copier les anciennes</text><text x="356" y="88" data-d="detail">données</text><rect x="528" y="24" width="160" height="88" rx="12" data-d="box" data-tone="brand"/><text x="608" y="48" data-d="title">3. Lire la</text><text x="608" y="66" data-d="title">nouvelle</text><text x="608" y="82" data-d="detail">toutes les versions à</text><text x="608" y="97" data-d="detail">jour</text><rect x="780" y="24" width="160" height="88" rx="12" data-d="box" data-tone="teal"/><text x="860" y="64.5" data-d="title">4. Supprimer</text><text x="860" y="80.5" data-d="detail">l'ancienne colonne</text></svg></div><figcaption>Changer une colonne sans casser l'ancienne version</figcaption></figure>
<h2 id="a-l-examen">À l&#39;examen</h2>
<ul>
<li>«\xA0Tester avec une petite part des utilisateurs\xA0» → canary.</li>
<li>«\xA0Revenir en arrière immédiatement\xA0» → blue/green, ou un alias pondéré.</li>
<li>«\xA0Des étapes égales à intervalles égaux\xA0» → linear.</li>
<li>«\xA0Garder toute la capacité pour le plus petit coût en plus\xA0» sur Beanstalk → rolling with additional batch.</li>
<li>«\xA0Revenir en arrière automatiquement quand les erreurs augmentent\xA0» → CodeDeploy avec une alarme CloudWatch.</li>
<li>Un alias ne peut pas partager le trafic avec <code>$LATEST</code>\xA0: publiez d&#39;abord une version.</li>
</ul>
`,headings:[{id:`les-strategies`,text:`Les stratégies`},{id:`lambda-versions-et-alias`,text:`Lambda\xA0: versions et alias`},{id:`ecs`,text:`ECS`},{id:`api-gateway`,text:`API Gateway`},{id:`elastic-beanstalk`,text:`Elastic Beanstalk`},{id:`n-oubliez-pas-les-donnees`,text:`N'oubliez pas les données`},{id:`a-l-examen`,text:`À l'examen`}],parents:[],related:[{title:`Tester des applications sur AWS\xA0: mocks, événements de test et environnements`,description:`Tester une app serverless à chaque niveau\xA0: tests unitaires avec des mocks, sam local avec des événements de test, tests d'intégration dans de vrais environnements AWS, stages d'API Gateway, et configuration avec AppConfig et les feature flags.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/testing-applications-on-aws/`},{title:`Aide-mémoire AWS IAM et SDK (DVA-C03)`,description:`Une page pour réviser IAM et le SDK AWS avant l'examen Developer Associate : les rôles, l'évaluation des politiques, les appels STS, l'ordre des identifiants, les nouvelles tentatives, la pagination et les pièges.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-iam-and-sdk-cheat-sheet/`},{title:`Aide-mémoire AWS Lambda et API Gateway (DVA-C03)`,description:`Une page pour réviser Lambda et API Gateway avant l'examen Developer Associate : les limites, les nouvelles tentatives pour chaque type d'appel, les réglages SQS et streams, les authorizers, API HTTP ou REST, et les codes d'erreur.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-lambda-api-gateway-cheat-sheet/`},{title:`Aide-mémoire Bedrock, AgentCore et Kiro (DVA-C03)`,description:`Une page pour réviser les services d'IA de l'examen Developer Associate\xA0: lequel choisir, les API et les erreurs de Bedrock, Guardrails, l'injection de prompt, les parties d'AgentCore, et Kiro.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-ai-services-cheat-sheet/`}],relatedPages:[]},learningPaths:[{slug:`machine-learning`,name:`le machine learning`,href:`/blog/aws/aws-deployment-strategies/`,stepNumber:22,stepCount:26,stageNumber:6,stageTitle:`Mettre un modèle en ligne`,previous:{href:`/fr/learning-paths/machine-learning/docker-playground/`,title:`Bac à sable Docker`},next:{href:`/fr/learning-paths/machine-learning/monitor-a-model-in-production-drift-alerts-and-retraining/`,title:`Surveiller un modèle en production\xA0: dérive, alertes et réentraînement`}},{slug:`devops`,name:`le DevOps`,href:`/blog/aws/aws-deployment-strategies/`,stepNumber:27,stepCount:44,stageNumber:5,stageTitle:`Les pipelines CI/CD`,previous:{href:`/fr/learning-paths/devops/aws-cicd-codepipeline-codebuild-codedeploy/`,title:`CI/CD sur AWS\xA0: CodePipeline, CodeBuild et CodeDeploy`},next:{href:`/fr/learning-paths/devops/aws-compute-and-storage-for-developers/`,title:`EC2, Elastic Beanstalk, Amplify, EBS et EFS\xA0: calcul et stockage pour les développeurs`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-deployment-strategies/`,stepNumber:53,stepCount:69,stageNumber:9,stageTitle:`CI/CD et mises en production sûres`,previous:{href:`/fr/learning-paths/aws-developer-associate/aws-cicd-codepipeline-codebuild-codedeploy/`,title:`CI/CD sur AWS\xA0: CodePipeline, CodeBuild et CodeDeploy`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-cicd-cheat-sheet/`,title:`Aide-mémoire CI/CD et déploiements AWS (DVA-C03)`}}]})})}));