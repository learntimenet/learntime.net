import{j as e,t}from"./LoaderHider-CAFZ8yDv.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-DQFRGD5y.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`AWS Step Functions expliqué\xA0: orchestrer des workflows Lambda`,description:`Construire des workflows fiables avec AWS Step Functions : types d'états, Retry et Catch, pattern saga, attente d'un humain avec un task token, Map pour le travail en parallèle, et Standard comparé à Express.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-step-functions-explained/`,html:`<p>Une commande demande quatre étapes : vérifier le stock, débiter la carte, réserver la livraison, envoyer un e-mail. Si une fonction Lambda appelle la suivante, qui réessaie ? Qui rembourse la carte quand la livraison échoue ? Et vous payez une fonction qui ne fait qu&#39;attendre. Step Functions sort cette logique de votre code et la met dans une <strong>machine à états</strong>.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 212" width="964" style="min-width:694px" role="img" aria-label="Une commande sous forme de machine à états. Débiter la carte: réessaie 3 fois. Vérifier le stock → Débiter la carte. Débiter la carte → Réserver la livraison. Réserver la livraison → Terminé. Réserver la livraison → Rembourser la carte (catch). Rembourser la carte → Échec"><defs><marker id="arrow-une-commande-sous-forme-de-machine-tats" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 53H276" data-d="edge" marker-end="url(#arrow-une-commande-sous-forme-de-machine-tats)"/><path d="M436 53H528" data-d="edge" marker-end="url(#arrow-une-commande-sous-forme-de-machine-tats)"/><path d="M688 53H780" data-d="edge" marker-end="url(#arrow-une-commande-sous-forme-de-machine-tats)"/><path d="M608 82V130" data-d="edge" marker-end="url(#arrow-une-commande-sous-forme-de-machine-tats)"/><path d="M688 159H780" data-d="edge" marker-end="url(#arrow-une-commande-sous-forme-de-machine-tats)"/><rect x="24" y="24" width="160" height="58" rx="12" data-d="box" data-tone="plain"/><text x="104" y="57" data-d="title">Vérifier le stock</text><rect x="276" y="24" width="160" height="58" rx="12" data-d="box" data-tone="brand"/><text x="356" y="49.5" data-d="title">Débiter la carte</text><text x="356" y="65.5" data-d="detail">réessaie 3 fois</text><rect x="528" y="24" width="160" height="58" rx="12" data-d="box" data-tone="plain"/><text x="608" y="48" data-d="title">Réserver la</text><text x="608" y="66" data-d="title">livraison</text><rect x="780" y="24" width="160" height="58" rx="12" data-d="box" data-tone="teal"/><text x="860" y="57" data-d="title">Terminé</text><rect x="528" y="130" width="160" height="58" rx="12" data-d="box" data-tone="coral"/><text x="608" y="154" data-d="title">Rembourser la</text><text x="608" y="172" data-d="title">carte</text><rect x="780" y="130" width="160" height="58" rx="12" data-d="box" data-tone="coral"/><text x="860" y="163" data-d="title">Échec</text><text x="615" y="110" data-d="label-start">catch</text></svg></div><figcaption>Une commande sous forme de machine à états</figcaption></figure>
<h2 id="les-etats">Les états</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>État</th>
<th>Ce qu&#39;il fait</th>
</tr>
</thead>
<tbody><tr>
<td><code>Task</code></td>
<td>Appelle une fonction Lambda ou directement un service AWS</td>
</tr>
<tr>
<td><code>Choice</code></td>
<td>Prend une branche, comme un <code>if</code></td>
</tr>
<tr>
<td><code>Parallel</code></td>
<td>Exécute des branches différentes en même temps</td>
</tr>
<tr>
<td><code>Map</code></td>
<td>Exécute les mêmes étapes pour chaque élément d&#39;une liste</td>
</tr>
<tr>
<td><code>Wait</code></td>
<td>Attend une durée ou une date ; un workflow Standard ne paie rien pour cela</td>
</tr>
<tr>
<td><code>Pass</code></td>
<td>Transmet ou modifie des données, utile pour les tests</td>
</tr>
<tr>
<td><code>Succeed</code>, <code>Fail</code></td>
<td>Termine l&#39;exécution</td>
</tr>
</tbody></table>
</div>
<p>Vous l&#39;écrivez en JSON, en <strong>Amazon States Language</strong> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "StartAt"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"ChargeCard"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "States"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "ChargeCard"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "Type"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Task"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "Resource"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"arn:aws:states:::lambda:invoke"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "Parameters"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        "FunctionName"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"charge-card"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        "Payload.$"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"$"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      },</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "Retry"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          "ErrorEquals"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Lambda.TooManyRequestsException"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"PaymentTimeout"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          "IntervalSeconds"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          "BackoffRate"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          "MaxAttempts"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">3</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      ],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "Catch"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [{ </span><span style="color:#116329;--shiki-dark:#7EE787">"ErrorEquals"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"States.ALL"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">], </span><span style="color:#116329;--shiki-dark:#7EE787">"Next"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"NotifyFailure"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "End"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">true</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    },</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "NotifyFailure"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: { </span><span style="color:#116329;--shiki-dark:#7EE787">"Type"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Fail"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"Error"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"PaymentFailed"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="retry-et-catch">Retry et Catch</h2>
<ul>
<li><strong><code>Retry</code></strong> est pour les erreurs passagères : attendre 2 secondes, puis 4, puis 8.</li>
<li><strong><code>Catch</code></strong> est pour ce qui reste : passer à un autre état, avec l&#39;erreur en entrée.</li>
</ul>
<p><code>States.ALL</code> correspond à presque toutes les erreurs : il se place donc en dernier dans la liste. Pour garder l&#39;entrée d&#39;origine à côté de l&#39;erreur, donnez à <code>ResultPath</code> une valeur comme <code>$.error</code>.</p>
<p>Quand une étape échoue alors que d&#39;autres ont réussi, annulez-les une par une avec des étapes de <strong>compensation</strong>, comme le remboursement ci-dessus. C&#39;est le <strong>pattern saga</strong> : il n&#39;existe pas de transaction unique qui couvre plusieurs services.</p>
<h2 id="appeler-des-services-sans-lambda">Appeler des services sans Lambda</h2>
<p>Une <code>Task</code> peut appeler elle-même des services AWS : écrire un élément dans DynamoDB, envoyer un message SQS, démarrer une tâche ECS, invoquer un modèle Bedrock. Si une fonction ne fait que transmettre un appel, supprimez-la : moins de code, et pas de cold start.</p>
<p>Une tâche peut attendre de trois façons :</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 266" width="712" style="min-width:513px" role="img" aria-label="Attendre un humain avec un task token. Step Functions: en pause, sans coût de calcul. E-mail avec un lien: contient le jeton. Manager: clique sur Approuver. API: SendTaskSuccess. Step Functions → E-mail avec un lien (envoie un jeton). E-mail avec un lien → Manager. Manager → API. API → Step Functions (rend le jeton)"><defs><marker id="arrow-attendre-un-humain-avec-un-task-token" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 60.5H276" data-d="edge" marker-end="url(#arrow-attendre-un-humain-avec-un-task-token)"/><path d="M436 60.5H528" data-d="edge" marker-end="url(#arrow-attendre-un-humain-avec-un-task-token)"/><path d="M528 193.5H436" data-d="edge" marker-end="url(#arrow-attendre-un-humain-avec-un-task-token)"/><path d="M276 193.5H184" data-d="edge" marker-end="url(#arrow-attendre-un-humain-avec-un-task-token)"/><rect x="24" y="24" width="160" height="218" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="87" y="88" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#e7157b" d="M0 0h64v64H0z"/><path fill="#fff" d="M37 34h15v-4H37zm16-6H36a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h17a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1M34.5 49.5c0 1.378-1.121 2.5-2.5 2.5a2.503 2.503 0 0 1-2.5-2.5c0-1.378 1.121-2.5 2.5-2.5s2.5 1.122 2.5 2.5M12 38v-3h13v3H12m0-9v-3h13v3zm17.5-14.5c0-1.378 1.121-2.5 2.5-2.5s2.5 1.122 2.5 2.5S33.379 17 32 17a2.503 2.503 0 0 1-2.5-2.5M44 42H20v-2h6a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1h-6v-2h6a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1h-6v-2h24v4h2v-5a1 1 0 0 0-1-1H33v-1.121c2-.457 3.5-2.242 3.5-4.379 0-2.481-2.019-4.5-4.5-4.5a4.505 4.505 0 0 0-4.5 4.5c0 2.137 1.5 3.922 3.5 4.379V20H19a1 1 0 0 0-1 1v3h-7a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h7v2h-7a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h7v3a1 1 0 0 0 1 1h12v1.121c-2 .457-3.5 2.242-3.5 4.379 0 2.481 2.019 4.5 4.5 4.5s4.5-2.019 4.5-4.5c0-2.137-1.5-3.922-3.5-4.379V44h12a1 1 0 0 0 1-1v-5h-2z"/></g></svg><text x="104" y="143" data-d="title">Step Functions</text><text x="104" y="159" data-d="detail">en pause, sans coût de</text><text x="104" y="174" data-d="detail">calcul</text><rect x="276" y="24" width="160" height="73" rx="12" data-d="box" data-tone="plain"/><text x="356" y="48" data-d="title">E-mail avec un</text><text x="356" y="66" data-d="title">lien</text><text x="356" y="82" data-d="detail">contient le jeton</text><rect x="528" y="24" width="160" height="218" rx="12" data-d="box" data-tone="plain"/><text x="608" y="129.5" data-d="title">Manager</text><text x="608" y="145.5" data-d="detail">clique sur Approuver</text><rect x="276" y="145" width="160" height="97" rx="12" data-d="box" data-tone="teal"/><svg data-d="icon" x="339" y="156" width="34" height="34" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64"><path fill="#8c4fff" d="M0 0h64v64H0z"/><path fill="#fff" fill-rule="evenodd" d="M28 44h3v-2h-3zm5 0h3v-2h-3zm-5-22h3v-2h-3zm5 0h3v-2h-3zm-11-9.26-10 5.834v27.808l10 5zM24 20h2v2h-2v20h2v2h-2v9a1 1 0 0 1-1.447.895l-12-6A1 1 0 0 1 10 47V18a1 1 0 0 1 .496-.864l12-7A1.002 1.002 0 0 1 24 11zm28-1.426L42 12.74v38.641l10-5zM54 18v29c0 .379-.214.725-.553.895l-12 6a1 1 0 0 1-.972-.044A1 1 0 0 1 40 53v-9h-2v-2h2V22h-2v-2h2v-9a.998.998 0 0 1 1.504-.864l12 7A1 1 0 0 1 54 18m-19.061 9.342-1.878-.684-4 11 1.878.684zm4.768 5.365a1 1 0 0 0 0-1.414l-3-3-1.414 1.414L37.586 32l-2.293 2.293 1.414 1.414zm-12.414 3-3-3a1 1 0 0 1 0-1.414l3-3 1.414 1.414L26.414 32l2.293 2.293z" clip-rule="evenodd"/></svg><text x="356" y="211" data-d="title">API</text><text x="356" y="227" data-d="detail">SendTaskSuccess</text><text x="230" y="40.5" data-d="label">envoie un</text><text x="230" y="53.5" data-d="label">jeton</text><text x="230" y="186.5" data-d="label">rend le jeton</text></svg></div><figcaption>Attendre un humain avec un task token</figcaption></figure>
<ul>
<li><strong>Request response</strong> (par défaut) : appeler et continuer.</li>
<li><strong><code>.sync</code></strong> : attendre que le travail soit fini, comme un build CodeBuild.</li>
<li><strong><code>.waitForTaskToken</code></strong> : attendre que quelqu&#39;un rappelle avec le jeton. C&#39;est adapté aux approbations et aux systèmes externes. Fixez un <code>HeartbeatSeconds</code> ou un timeout, sinon un jeton perdu fait attendre très longtemps.</li>
</ul>
<h2 id="standard-ou-express">Standard ou Express ?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Standard</th>
<th>Express</th>
</tr>
</thead>
<tbody><tr>
<td>Exécution la plus longue</td>
<td>1 an</td>
<td>5 minutes</td>
</tr>
<tr>
<td>Exécution</td>
<td>Exactement une fois</td>
<td>Au moins une fois (asynchrone)</td>
</tr>
<tr>
<td>Prix</td>
<td>Par transition d&#39;état</td>
<td>Par exécution, durée et mémoire</td>
</tr>
<tr>
<td>Historique</td>
<td>Dans la console, étape par étape</td>
<td>Dans CloudWatch Logs, si vous l&#39;activez</td>
</tr>
<tr>
<td>Adapté à</td>
<td>Commandes, approbations, travaux longs</td>
<td>Beaucoup d&#39;événements courts, comme l&#39;IoT ou les streams</td>
</tr>
</tbody></table>
</div>
<p><code>.sync</code> et <code>.waitForTaskToken</code> demandent Standard. Avec Express, les étapes peuvent s&#39;exécuter deux fois : elles doivent donc être idempotentes.</p>
<p>Pour des milliers d&#39;éléments, comme tous les fichiers d&#39;un bucket, une <strong>Distributed Map</strong> lance jusqu&#39;à 10 000 exécutions enfants en parallèle.</p>
<h2 id="orchestration-ou-choregraphie">Orchestration ou chorégraphie ?</h2>
<ul>
<li><strong>Orchestration</strong> (Step Functions) : un seul endroit connaît tout le processus. Facile à suivre et à annuler.</li>
<li><strong>Chorégraphie</strong> (EventBridge, SNS) : chaque service réagit à des événements et ne connaît que sa partie. Le couplage est plus faible, mais le processus complet n&#39;est écrit nulle part.</li>
</ul>
<p>Beaucoup de systèmes utilisent les deux : des événements entre les équipes, une machine à états dans chacune.</p>
<h2 id="a-l-examen">À l&#39;examen</h2>
<ul>
<li>« Coordonner plusieurs fonctions avec de nouvelles tentatives et une gestion des erreurs » → Step Functions.</li>
<li>« Attendre une approbation, jusqu&#39;à plusieurs jours » → Standard avec un task token.</li>
<li>« 100 000 événements courts par seconde, à bas coût » → Express.</li>
<li>« Une fonction Lambda qui attend un autre travail » → un état <code>Wait</code> ou <code>.sync</code>.</li>
<li>« Annuler les étapes précédentes » → <code>Catch</code> et des tâches de compensation.</li>
</ul>
`,headings:[{id:`les-etats`,text:`Les états`},{id:`retry-et-catch`,text:`Retry et Catch`},{id:`appeler-des-services-sans-lambda`,text:`Appeler des services sans Lambda`},{id:`standard-ou-express`,text:`Standard ou Express ?`},{id:`orchestration-ou-choregraphie`,text:`Orchestration ou chorégraphie ?`},{id:`a-l-examen`,text:`À l'examen`}],parents:[],related:[{title:`Développer avec l'IA sur AWS\xA0: code, tests, pipelines et dépannage`,description:`Où les outils d'IA aident un développeur sur AWS, des specs et de la revue de code aux tests, aux pipelines et à l'analyse d'incidents, comment travailler avec eux sans danger, et ce que l'examen DVA-C03 attend de vous.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/ai-assisted-development-on-aws/`},{title:`EC2, Elastic Beanstalk, Amplify, EBS et EFS\xA0: calcul et stockage pour les développeurs`,description:`Où exécuter votre code et garder ses fichiers sur AWS : EC2 et Auto Scaling, Elastic Beanstalk et ses politiques de déploiement, Amplify, CloudShell, et le choix entre EBS, EFS et S3, avec des schémas et des conseils pour l'examen.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-compute-and-storage-for-developers/`},{title:`Invocations Lambda\xA0: synchrones, asynchrones et event source mappings`,description:`Qui appelle votre fonction Lambda, qui réessaie quand elle échoue, et où vont les événements en échec : appels synchrones et asynchrones, event source mappings SQS et streams, destinations, dead-letter queues et lots partiels.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/lambda-invocations-explained/`},{title:`Kinesis Data Streams et Firehose\xA0: les données en streaming sur AWS`,description:`Traiter des données en streaming sur AWS : shards et clés de partition, plusieurs consommateurs et relecture avec Kinesis Data Streams, livraison vers S3 avec Amazon Data Firehose, et ce qui distingue un stream de SQS.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/kinesis-data-streams-and-firehose/`}],relatedPages:[]},learningPaths:[{slug:`data-engineer`,name:`le data engineering`,href:`/blog/aws/aws-step-functions-explained/`,stepNumber:21,stepCount:36,stageNumber:5,stageTitle:`Le faire tourner tous les jours`,previous:{href:`/fr/learning-paths/data-engineer/apache-airflow-for-beginners-dags-retries-and-backfills/`,title:`Apache Airflow pour débutants\xA0: DAG, nouvelles tentatives et rattrapages`},next:{href:`/fr/learning-paths/data-engineer/data-quality-checks-freshness-row-counts-duplicates-and-nulls/`,title:`Contrôles de qualité des données\xA0: fraîcheur, nombre de lignes, doublons et valeurs nulles`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-step-functions-explained/`,stepNumber:28,stepCount:69,stageNumber:5,stageTitle:`Messagerie et applications pilotées par les événements`,previous:{href:`/fr/learning-paths/aws-developer-associate/kinesis-data-streams-and-firehose/`,title:`Kinesis Data Streams et Firehose\xA0: les données en streaming sur AWS`},next:{href:`/fr/learning-paths/aws-developer-associate/idempotent-order-api/`,title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`}}]})})}));