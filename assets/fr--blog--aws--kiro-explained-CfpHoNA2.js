import{j as e,t}from"./LoaderHider-CAFZ8yDv.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-DQFRGD5y.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Kiro expliqué\xA0: specs, steering, hooks et MCP sur AWS`,description:`Comprendre Kiro, l'outil de développement avec IA d'AWS\xA0: les specs avec exigences, conception et tâches, les fichiers de steering, les hooks, les serveurs MCP, la ligne de commande, et comment l'utiliser sans danger sur un projet AWS.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/kiro-explained/`,html:`<p>Demandez à un outil d&#39;IA «\xA0un endpoint de remboursement\xA0» et vous l&#39;avez en une minute. Qui a le droit de demander un remboursement\xA0? Que se passe-t-il s&#39;il est demandé deux fois\xA0? L&#39;outil a deviné, et vous le découvrez en production. <strong>Kiro</strong>, l&#39;outil de développement avec IA d&#39;AWS, a une réponse à cela\xA0: écrivez d&#39;abord ce que vous voulez, mettez-vous d&#39;accord, puis laissez l&#39;agent écrire le code.</p>
<p>Kiro est dans la liste des services de DVA-C03. L&#39;examen veut que vous sachiez <strong>à quoi il sert</strong> et comment l&#39;utiliser avec prudence, pas que vous connaissiez ses menus.</p>
<h2 id="deux-facons-de-travailler">Deux façons de travailler</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Chat</th>
<th>Spec</th>
</tr>
</thead>
<tbody><tr>
<td>Vous donnez</td>
<td>Une question ou une petite demande</td>
<td>Une fonctionnalité ou un bug à décrire</td>
</tr>
<tr>
<td>Vous obtenez</td>
<td>Une réponse, une modification</td>
<td>Des exigences, une conception, des tâches, puis le code</td>
</tr>
<tr>
<td>Adapté à</td>
<td>Explorer, petites corrections, expliquer du code</td>
<td>Un travail avec des règles, des cas limites, plusieurs fichiers</td>
</tr>
<tr>
<td>Risque</td>
<td>L&#39;outil devine ce que vous n&#39;avez pas dit</td>
<td>Plus lent à démarrer</td>
</tr>
</tbody></table>
</div>
<p>Kiro existe sous forme d&#39;éditeur et d&#39;outil en ligne de commande (<code>kiro-cli</code>). Les deux lisent le même dossier <code>.kiro/</code> de votre projet\xA0: mettez-le dans vos commits, et toute l&#39;équipe travaille avec les mêmes règles.</p>
<h2 id="les-specs">Les specs</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 236" width="964" style="min-width:694px" role="img" aria-label="Trois fichiers, et vous relisez chacun avant l'étape suivante. Votre demande: «\xA0permettre un remboursement\xA0». requirements.md: quoi, pour qui. design.md: comment. tasks.md: dans quel ordre. Code et tests: l'agent, tâche par tâche. Vous relisez: et corrigez. Votre demande → requirements.md. requirements.md → design.md. design.md → tasks.md. tasks.md → Code et tests. Code et tests → Vous relisez"><defs><marker id="arrow-trois-fichiers-et-vous-relisez-chacun-avant-l-tape-suivante" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 59H276" data-d="edge" marker-end="url(#arrow-trois-fichiers-et-vous-relisez-chacun-avant-l-tape-suivante)"/><path d="M436 59H528" data-d="edge" marker-end="url(#arrow-trois-fichiers-et-vous-relisez-chacun-avant-l-tape-suivante)"/><path d="M688 59H780" data-d="edge" marker-end="url(#arrow-trois-fichiers-et-vous-relisez-chacun-avant-l-tape-suivante)"/><path d="M860 94V142" data-d="edge" marker-end="url(#arrow-trois-fichiers-et-vous-relisez-chacun-avant-l-tape-suivante)"/><path d="M780 177H688" data-d="edge" marker-end="url(#arrow-trois-fichiers-et-vous-relisez-chacun-avant-l-tape-suivante)"/><rect x="24" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">Votre demande</text><text x="104" y="64" data-d="detail">« permettre un</text><text x="104" y="79" data-d="detail">remboursement »</text><rect x="276" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="356" y="55.5" data-d="title">requirements.md</text><text x="356" y="71.5" data-d="detail">quoi, pour qui</text><rect x="528" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="608" y="55.5" data-d="title">design.md</text><text x="608" y="71.5" data-d="detail">comment</text><rect x="780" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="860" y="55.5" data-d="title">tasks.md</text><text x="860" y="71.5" data-d="detail">dans quel ordre</text><rect x="780" y="142" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="860" y="166" data-d="title">Code et tests</text><text x="860" y="182" data-d="detail">l'agent, tâche par</text><text x="860" y="197" data-d="detail">tâche</text><rect x="276" y="142" width="412" height="70" rx="12" data-d="box" data-tone="plain"/><text x="482" y="173.5" data-d="title">Vous relisez</text><text x="482" y="189.5" data-d="detail">et corrigez</text></svg></div><figcaption>Trois fichiers, et vous relisez chacun avant l'étape suivante</figcaption></figure>
<p>Les exigences ont une forme simple appelée <strong>EARS</strong>, facile à tester. Ses mots-clés, <code>WHEN</code> (quand) et <code>THE SYSTEM SHALL</code> (le système doit), restent en anglais\xA0:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>WHEN un client demande un remboursement dans les 30 jours</span></span>
<span class="line"><span>THE SYSTEM SHALL créer le remboursement et répondre 201</span></span>
<span class="line"><span></span></span>
<span class="line"><span>WHEN le même remboursement est demandé deux fois</span></span>
<span class="line"><span>THE SYSTEM SHALL renvoyer le premier remboursement et ne rien créer</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La deuxième règle est celle qu&#39;un prompt rapide oublie. La trouver ici coûte une ligne\xA0; la trouver en production coûte de l&#39;argent. Pour un bug, la spec part de <code>bugfix.md</code>, qui décrit le mauvais comportement et le bon.</p>
<h2 id="les-fichiers-de-steering">Les fichiers de steering</h2>
<p>Les fichiers de <strong>steering</strong> (pilotage) sont les règles de votre projet, en Markdown, dans <code>.kiro/steering/</code>. Vous les écrivez une fois au lieu de les répéter dans chaque prompt\xA0:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">---</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">inclusion</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">fileMatch</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">fileMatchPattern</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"functions/**/*.py"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">---</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold"># Fonctions Lambda</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Python 3.13, avec des annotations de type.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Créer les clients du SDK en dehors du handler.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Ne jamais mettre un secret dans une variable d'environnement : utiliser Secrets Manager.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Écrire les logs en JSON, avec l'ID de la requête.</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-table-scroll><table>
<thead>
<tr>
<th><code>inclusion</code></th>
<th>Le fichier est utilisé</th>
</tr>
</thead>
<tbody><tr>
<td><code>always</code></td>
<td>Dans chaque conversation (c&#39;est la valeur par défaut)</td>
</tr>
<tr>
<td><code>fileMatch</code></td>
<td>Quand vous travaillez sur des fichiers qui correspondent au motif</td>
</tr>
<tr>
<td><code>manual</code></td>
<td>Quand vous le demandez, avec <code>#</code> et son nom</td>
</tr>
<tr>
<td><code>auto</code></td>
<td>Quand sa description correspond à la demande</td>
</tr>
</tbody></table>
</div>
<p>Gardez les fichiers <code>always</code> courts\xA0: ils sont lus à chaque fois. Kiro lit aussi un fichier <code>AGENTS.md</code>, un standard que beaucoup d&#39;outils d&#39;IA partagent.</p>
<h2 id="les-hooks">Les hooks</h2>
<p>Un <strong>hook</strong> lance quelque chose quand un événement se produit dans votre projet\xA0:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 206" width="712" style="min-width:513px" role="img" aria-label="Un événement lance une action, sans que personne le demande. Fichier enregistré: orders.py. Avant un outil: une commande shell. Hook: met à jour ses tests. Hook: est-ce autorisé\xA0?. Tests modifiés: vous relisez. Bloquée: commande dangereuse. Fichier enregistré → Hook. Hook → Tests modifiés. Avant un outil → Hook. Hook → Bloquée"><defs><marker id="arrow-un-v-nement-lance-une-action-sans-que-personne-le-demande" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51.5H276" data-d="edge" marker-end="url(#arrow-un-v-nement-lance-une-action-sans-que-personne-le-demande)"/><path d="M436 51.5H528" data-d="edge" marker-end="url(#arrow-un-v-nement-lance-une-action-sans-que-personne-le-demande)"/><path d="M184 154.5H276" data-d="edge" marker-end="url(#arrow-un-v-nement-lance-une-action-sans-que-personne-le-demande)"/><path d="M436 154.5H528" data-d="edge" marker-end="url(#arrow-un-v-nement-lance-une-action-sans-que-personne-le-demande)"/><rect x="24" y="24" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">Fichier enregistré</text><text x="104" y="64" data-d="detail">orders.py</text><rect x="24" y="127" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="104" y="151" data-d="title">Avant un outil</text><text x="104" y="167" data-d="detail">une commande shell</text><rect x="276" y="24" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Hook</text><text x="356" y="64" data-d="detail">met à jour ses tests</text><rect x="276" y="127" width="160" height="55" rx="12" data-d="box" data-tone="brand"/><text x="356" y="151" data-d="title">Hook</text><text x="356" y="167" data-d="detail">est-ce autorisé ?</text><rect x="528" y="24" width="160" height="55" rx="12" data-d="box" data-tone="teal"/><text x="608" y="48" data-d="title">Tests modifiés</text><text x="608" y="64" data-d="detail">vous relisez</text><rect x="528" y="127" width="160" height="55" rx="12" data-d="box" data-tone="coral"/><text x="608" y="151" data-d="title">Bloquée</text><text x="608" y="167" data-d="detail">commande dangereuse</text></svg></div><figcaption>Un événement lance une action, sans que personne le demande</figcaption></figure>
<p>Les événements sont par exemple un fichier créé, enregistré ou supprimé, un prompt envoyé, la fin du travail de l&#39;agent, et le moment <strong>avant ou après</strong> l&#39;utilisation d&#39;un outil. L&#39;action est un prompt pour l&#39;agent ou une commande à exécuter. Utilisez une commande quand le résultat doit être le même à chaque fois, comme un formateur ou un scanner de secrets.</p>
<h2 id="les-serveurs-mcp">Les serveurs MCP</h2>
<p>Par défaut, l&#39;agent connaît vos fichiers. Un <strong>serveur MCP</strong> lui en donne plus\xA0: la documentation d&#39;AWS, le schéma d&#39;une base de données, votre système de tickets. Vous listez les serveurs dans <code>.kiro/settings/mcp.json</code>\xA0:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "mcpServers"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "aws-docs"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "command"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"uvx"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "args"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"awslabs.aws-documentation-mcp-server@latest"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "disabled"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">false</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "autoApprove"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: []</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les outils listés dans <code>autoApprove</code> s&#39;exécutent sans vous demander. Laissez la liste vide pour tout ce qui écrit. Et pas de secrets dans ce fichier\xA0: utilisez <code>\${MY_TOKEN}</code>, lu dans votre environnement.</p>
<h2 id="kiro-tout-au-long-de-la-vie-d-une-modification">Kiro tout au long de la vie d&#39;une modification</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Moment</th>
<th>Demandez-lui de</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Code</strong></td>
<td>Écrire un modèle SAM, expliquer du vieux code, trouver un contrôle qui manque</td>
</tr>
<tr>
<td><strong>Tests</strong></td>
<td>Lister les cas limites, écrire des tests unitaires, créer des événements d&#39;exemple</td>
</tr>
<tr>
<td><strong>Pipeline</strong></td>
<td>Écrire un <code>buildspec.yml</code>, expliquer un build en échec. La CLI peut aussi s&#39;exécuter dans un pipeline (mode headless)</td>
</tr>
<tr>
<td><strong>Correction</strong></td>
<td>Lire une stack trace et des logs, et proposer des causes à vérifier</td>
</tr>
<tr>
<td><strong>Optimisation</strong></td>
<td>Trouver les appels <code>Scan</code>, les clients créés dans le handler, les permissions trop larges</td>
</tr>
</tbody></table>
</div>
<h2 id="les-bonnes-habitudes">Les bonnes habitudes</h2>
<ol>
<li><strong>Lisez les différences</strong> avant de les accepter, comme pour la pull request d&#39;un collègue.</li>
<li><strong>Des identifiants limités.</strong> L&#39;agent utilise le profil AWS de votre terminal. Donnez-lui un compte de développement et un rôle réduit.</li>
<li><strong>Les commandes demandent d&#39;abord.</strong> Approuvez pour de bon celles qui sont sans danger (<code>npm test</code>), jamais <code>aws * delete*</code>.</li>
<li><strong>Le pipeline décide toujours</strong>\xA0: tests, scans et relecture humaine, quel que soit l&#39;auteur du code.</li>
<li><strong>Attention à ce qu&#39;il lit.</strong> Une page web ou une issue peut contenir un texte qui essaie de donner des ordres à l&#39;agent.</li>
</ol>
<h2 id="et-amazon-q-developer">Et Amazon Q Developer\xA0?</h2>
<p>Les cours plus anciens parlent d&#39;<strong>Amazon Q Developer</strong>. AWS oriente maintenant les développeurs vers Kiro\xA0: le support des plugins Q Developer pour les éditeurs prend fin le <strong>30 avril 2027</strong>. Amazon Q dans la console AWS reste. Si une ancienne question d&#39;entraînement dit «\xA0Amazon Q Developer dans l&#39;IDE\xA0», pensez à Kiro.</p>
<h2 id="a-l-examen">À l&#39;examen</h2>
<ul>
<li>«\xA0Passer des exigences à une conception, puis au code, avec des documents à relire\xA0» → les specs de Kiro.</li>
<li>«\xA0Tout le code généré doit suivre les standards de l&#39;équipe\xA0» → des fichiers de steering, dans le dépôt.</li>
<li>«\xA0Mettre à jour les tests à chaque enregistrement d&#39;un fichier\xA0» → un hook.</li>
<li>«\xA0Donner à l&#39;assistant l&#39;accès à un outil ou à une documentation\xA0» → un serveur MCP.</li>
<li>«\xA0Ajouter de l&#39;IA à <strong>l&#39;application</strong>\xA0» → Bedrock. Kiro aide le <strong>développeur</strong>.</li>
<li>«\xA0Le code généré est prêt à déployer\xA0» → pas avant une relecture et les tests.</li>
</ul>
`,headings:[{id:`deux-facons-de-travailler`,text:`Deux façons de travailler`},{id:`les-specs`,text:`Les specs`},{id:`les-fichiers-de-steering`,text:`Les fichiers de steering`},{id:`les-hooks`,text:`Les hooks`},{id:`les-serveurs-mcp`,text:`Les serveurs MCP`},{id:`kiro-tout-au-long-de-la-vie-d-une-modification`,text:`Kiro tout au long de la vie d'une modification`},{id:`les-bonnes-habitudes`,text:`Les bonnes habitudes`},{id:`et-amazon-q-developer`,text:`Et Amazon Q Developer\xA0?`},{id:`a-l-examen`,text:`À l'examen`}],parents:[],related:[{title:`Le réseau AWS pour les développeurs\xA0: VPC, load balancers, Route 53, PrivateLink et WAF`,description:`Le réseau AWS dont un développeur a besoin : sous-réseaux publics et privés, groupes de sécurité, NAT et endpoints de VPC, load balancers et leurs erreurs, enregistrements Route 53, CloudFront et WAF, avec des schémas.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-networking-for-developers/`},{title:`RDS, ElastiCache, DAX et CloudFront\xA0: données et cache sur AWS`,description:`Choisissez un stockage AWS selon la façon d'accéder aux données, utilisez les réplicas RDS et RDS Proxy, ajoutez ElastiCache ou DAX avec la bonne stratégie de cache, et mettez en cache près des utilisateurs avec CloudFront.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-caching-and-relational-databases/`},{title:`Sécuriser l'IA dans votre application\xA0: Amazon Bedrock, Guardrails et injection de prompt`,description:`Appeler des modèles d'IA sans danger depuis votre application\xA0: permissions IAM pour Amazon Bedrock, endpoints privés, Guardrails pour le contenu et les données personnelles, injection de prompt, agents sûrs et logs propres, avec des schémas.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/securing-ai-services-bedrock/`},{title:`SQS, SNS et EventBridge\xA0: choisir le bon service de messagerie AWS`,description:`Choisir entre SQS, SNS et EventBridge : files standard et FIFO, délai de visibilité, long polling, dead-letter queues, fan-out, filtrage des messages, règles d'événements, archives et planificateur, avec des schémas.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/sqs-sns-eventbridge/`}],relatedPages:[]},learningPaths:[{slug:`ai-engineering`,name:`l'ingénierie IA`,href:`/blog/aws/kiro-explained/`,stepNumber:20,stepCount:32,stageNumber:5,stageTitle:`Les agents et les outils`,previous:{href:`/fr/learning-paths/ai-engineering/the-model-context-protocol-mcp-explained/`,title:`Le Model Context Protocol (MCP), expliqué`},next:{href:`/fr/learning-paths/ai-engineering/amazon-bedrock-agentcore-explained/`,title:`Amazon Bedrock AgentCore expliqué\xA0: exécuter des agents IA en production`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/kiro-explained/`,stepNumber:35,stepCount:69,stageNumber:6,stageTitle:`Les services d'IA\xA0: Bedrock, AgentCore et Kiro`,previous:{href:`/fr/learning-paths/aws-developer-associate/amazon-bedrock-agentcore-explained/`,title:`Amazon Bedrock AgentCore expliqué\xA0: exécuter des agents IA en production`},next:{href:`/fr/learning-paths/aws-developer-associate/ai-assisted-development-on-aws/`,title:`Développer avec l'IA sur AWS\xA0: code, tests, pipelines et dépannage`}}]})})}));