import{j as e,t}from"./LoaderHider-DPM60jyu.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C3Qu9Seg.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Agent Host Protocol de GitHub\xA0: des sessions d'agent qui vous suivent d'un appareil à l'autre`,description:`Lancez un agent de code dans votre éditeur, suivez-le depuis votre téléphone, approuvez l'étape suivante dans le navigateur. Comment l'Agent Host Protocol, le protocole ouvert de GitHub et Microsoft, y arrive en sortant la session de l'éditeur pour la confier à un hôte auquel plusieurs clients s'attachent.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/github-agent-host-protocol/`,html:`<p>Les agents de code IA peuvent travailler sur une tâche pendant des minutes ou des heures. Mais si l&#39;agent vit dans la fenêtre de votre éditeur, fermer l&#39;ordinateur l&#39;arrête, et vous ne pouvez pas le suivre d&#39;ailleurs. En novembre 2026, le blog engineering de GitHub a décrit l&#39;<strong>Agent Host Protocol (AHP)</strong>, un protocole ouvert conçu avec Microsoft pour qu&#39;une session d&#39;agent continue de tourner et puisse être suivie depuis votre éditeur, l&#39;application Copilot, votre téléphone ou le cloud.</p>
<h2 id="le-probleme-la-session-vit-dans-une-seule-fenetre">Le problème : la session vit dans une seule fenêtre</h2>
<p>Dans la plupart des premiers outils à base d&#39;agents, la conversation, le plan, les appels d&#39;outils en attente et la progression de l&#39;agent vivent tous dans le client : l&#39;onglet de l&#39;éditeur ou la fenêtre de chat. Trois choses deviennent alors difficiles :</p>
<ul>
<li><strong>La continuité</strong> : fermez la fenêtre, et la session s&#39;arrête.</li>
<li><strong>Plusieurs écrans</strong> : vous ne pouvez pas suivre la même session depuis votre téléphone et votre ordinateur.</li>
<li><strong>Les approbations</strong> : si l&#39;agent a besoin d&#39;une autorisation pour lancer une commande, vous devez être devant cette fenêtre précise.</li>
</ul>
<h2 id="l-idee-un-hote-qui-possede-la-session">L&#39;idée : un hôte qui possède la session</h2>
<p>AHP sépare l&#39;<strong>hôte</strong> (host), qui possède l&#39;état de la session, des <strong>clients</strong>, qui l&#39;affichent :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>          ┌────────── Hôte de l'agent ─────────┐</span></span>
<span class="line"><span>          │ état de la session : messages,     │</span></span>
<span class="line"><span>          │ plan, appels d'outils à approuver  │</span></span>
<span class="line"><span>          └──────┬──────────────┬──────────────┘</span></span>
<span class="line"><span>                 │              │              │</span></span>
<span class="line"><span>             VS Code       app Copilot    téléphone / web</span></span>
<span class="line"><span>         (suivre, écrire)  (approuver)      (annuler)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>D&#39;après la description du protocole, les clients <strong>s&#39;attachent</strong> à une session pour observer la progression, approuver des appels d&#39;outils ou annuler le travail. Tous les clients attachés voient le même état, synchronisé. Le protocole définit la façon dont les clients et l&#39;hôte se parlent, pas la façon dont l&#39;agent raisonne ni les outils qu&#39;il utilise.</p>
<h2 id="comment-marche-un-etat-synchronise">Comment marche un état synchronisé</h2>
<p>Garder plusieurs clients synchronisés est un problème classique des systèmes distribués. Le schéma habituel, qui correspond à l&#39;« état multi-clients » que décrit AHP :</p>
<ol>
<li>L&#39;hôte garde la <strong>source de vérité unique</strong> de la session.</li>
<li>Un client qui s&#39;attache reçoit un <strong>snapshot</strong> (un instantané) de l&#39;état actuel.</li>
<li>Ensuite, l&#39;hôte envoie des <strong>événements</strong> à chaque changement : un nouveau message, un appel d&#39;outil en attente, une étape terminée.</li>
<li>Un client qui se déconnecte <strong>se rattache</strong> et se rattrape, à partir d&#39;un nouveau snapshot ou des événements manqués.</li>
<li>Les actions, comme approuver un appel d&#39;outil, vont <strong>à l&#39;hôte</strong>, qui décide et prévient tous les clients.</li>
</ol>
<p>Comme c&#39;est l&#39;hôte qui décide, deux clients dont l&#39;un approuve et l&#39;autre annule au même moment ne peuvent pas laisser la session dans deux états différents.</p>
<h2 id="ce-que-github-a-annonce">Ce que GitHub a annoncé</h2>
<ul>
<li>AHP a d&#39;abord été construit dans VS Code, puis adopté dans tout GitHub ; il tourne dans <strong>VS Code, l&#39;application GitHub Copilot et les sandboxes cloud</strong>.</li>
<li>Il existe <strong>deux hôtes indépendants</strong> : celui de VS Code, écrit en TypeScript, et l&#39;hôte cloud de GitHub, écrit en Rust.</li>
<li>Des librairies clientes existent pour <strong>TypeScript, Kotlin, Go et Swift</strong>, et la spécification est publique dans le dépôt <a href="https://github.com/microsoft/agent-host-protocol">microsoft/agent-host-protocol</a>.</li>
</ul>
<p>Deux hôtes dans deux langages, c&#39;est bon signe pour un protocole : cela montre que c&#39;est la spécification qui définit le comportement, et non une seule base de code.</p>
<h2 id="pourquoi-c-est-important-au-dela-de-copilot">Pourquoi c&#39;est important au-delà de Copilot</h2>
<p>Cette même séparation, un processus long qui possède l&#39;état et des clients légers qui s&#39;y attachent, se retrouve partout où le travail dure plus longtemps qu&#39;un écran :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Système</th>
<th>L&#39;« hôte »</th>
<th>Les clients</th>
</tr>
</thead>
<tbody><tr>
<td><code>tmux</code> / <code>screen</code></td>
<td>La session de terminal</td>
<td>Tout terminal qui s&#39;y attache</td>
</tr>
<tr>
<td>Google Docs</td>
<td>Le serveur de documents</td>
<td>Chaque onglet ouvert</td>
</tr>
<tr>
<td>Les pipelines de CI</td>
<td>Le serveur de build</td>
<td>Interface web, CLI, bots de chat</td>
</tr>
<tr>
<td>Les agents avec AHP</td>
<td>L&#39;hôte de l&#39;agent</td>
<td>Éditeur, application, téléphone, cloud</td>
</tr>
</tbody></table>
</div>
<h2 id="ce-qu-il-faut-retenir">Ce qu&#39;il faut retenir</h2>
<ol>
<li>Les agents qui vivent dans une seule fenêtre s&#39;arrêtent quand elle se ferme, et ne peuvent pas être suivis ailleurs.</li>
<li>AHP déplace la session dans un hôte ; les éditeurs, les applications et les téléphones s&#39;y attachent comme clients.</li>
<li>L&#39;hôte est la source de vérité unique : les clients reçoivent un snapshot, puis des événements, et lui envoient des actions.</li>
<li>Le protocole définit la conversation entre clients et hôte, pas le raisonnement de l&#39;agent.</li>
<li>Deux hôtes indépendants et plusieurs librairies clientes montrent que c&#39;est un vrai protocole ouvert.</li>
</ol>
<h2 id="source">Source</h2>
<p>D&#39;après <a href="https://github.blog/engineering/engineering-principles/building-the-agent-host-protocol-for-sessions-that-continue-across-devices/">Building the Agent Host Protocol for sessions that continue across devices</a> (en anglais), The GitHub Blog, novembre 2026. Les explications données ici sont les nôtres.</p>
`,headings:[{id:`le-probleme-la-session-vit-dans-une-seule-fenetre`,text:`Le problème : la session vit dans une seule fenêtre`},{id:`l-idee-un-hote-qui-possede-la-session`,text:`L'idée : un hôte qui possède la session`},{id:`comment-marche-un-etat-synchronise`,text:`Comment marche un état synchronisé`},{id:`ce-que-github-a-annonce`,text:`Ce que GitHub a annoncé`},{id:`pourquoi-c-est-important-au-dela-de-copilot`,text:`Pourquoi c'est important au-delà de Copilot`},{id:`ce-qu-il-faut-retenir`,text:`Ce qu'il faut retenir`},{id:`source`,text:`Source`}],parents:[],related:[{title:`Ajouter un cache sans servir de données périmées`,description:`Un cache rend rapide un endpoint lent, jusqu'au jour où il sert un ancien prix ou fait tomber la base de données en se vidant. Découvrez le cache-aside, pourquoi supprimer plutôt que mettre à jour, et comment éviter le stampede, la pénétration et l'avalanche.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/caching-without-stale-data/`},{title:`Concevoir un cache distribué`,description:`Répartissez 500 Go de données en cache sur plusieurs serveurs, avec des lectures en une milliseconde, sans vider le cache quand on ajoute un serveur ni souffrir quand on en perd un. Hachage cohérent, nœuds virtuels, réplication, éviction LRU et clés chaudes.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/distributed-cache/`},{title:`Concevoir un fil d'actualité`,description:`Affichez à chaque utilisateur les derniers posts des personnes qu'il suit, en quelques millisecondes, pour 200 millions d'utilisateurs. Diffusion à l'écriture ou à la lecture, le problème des célébrités, caches de fils dans Redis, classement et pagination.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/news-feed/`},{title:`Concevoir un raccourcisseur d'URL`,description:`Transformez de longs liens en codes courts et redirigez des millions de clics par jour, vite. Générez des codes uniques sans collision, mettez en cache les liens populaires, comptez les clics sans ralentir les redirections et choisissez entre 301 et 302.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/url-shortener/`}],relatedPages:[]},learningPaths:[{slug:`ai-engineering`,name:`l'ingénierie IA`,href:`/blog/system-design/github-agent-host-protocol/`,stepNumber:22,stepCount:32,stageNumber:5,stageTitle:`Les agents et les outils`,previous:{href:`/fr/learning-paths/ai-engineering/amazon-bedrock-agentcore-explained/`,title:`Amazon Bedrock AgentCore expliqué\xA0: exécuter des agents IA en production`},next:{href:`/fr/learning-paths/ai-engineering/uber-agent-skills-evals/`,title:`Comment Uber teste des milliers de skills d'agents IA, et ce que vous pouvez en retenir`}}]})})}));