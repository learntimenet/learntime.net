import{j as e,t}from"./LoaderHider-B4wmAPww.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-sLR2deIf.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Comment Uber teste des milliers de skills d'agents IA, et ce que vous pouvez en retenir`,description:`Uber est passé d'un skill d'agent IA à plus de 5 000 en un an, utilisés un million de fois par mois. Ce qu'est un skill d'agent, pourquoi les skills ont besoin d'evals, comment Uber les mesure et les classe, et comment commencer à évaluer vos propres prompts et skills.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/uber-agent-skills-evals/`,html:`<p>Les agents de code savent suivre des instructions écrites en texte simple, alors les équipes commencent à les mettre par écrit : comment interroger le data warehouse, comment ouvrir une pull request à la manière de l&#39;équipe, comment déboguer un déploiement qui échoue. Très vite, il y en a des centaines. Lesquelles aident vraiment ? Uber s&#39;est posé cette question à grande échelle, et en a parlé sur son blog engineering en novembre 2026.</p>
<h2 id="ce-qu-est-un-skill-d-agent">Ce qu&#39;est un skill d&#39;agent</h2>
<p>Un <strong>skill d&#39;agent</strong> est un ensemble d&#39;instructions réutilisable pour un agent IA, en général un fichier Markdown : quand l&#39;utiliser, les étapes à suivre, les commandes ou requêtes à lancer, et les pièges à éviter. Au lieu d&#39;expliquer le processus de déploiement de votre équipe dans chaque conversation, vous l&#39;écrivez une fois, et l&#39;agent le charge quand la tâche correspond.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold"># Interroger l'entrepôt des commandes</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">Utilisez ce skill quand l'utilisateur pose une question sur le volume de commandes ou le chiffre d'affaires.</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">1.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Utilisez la table </span><span style="color:#0550AE;--shiki-dark:#79C0FF">\`orders_daily\`</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, jamais les événements bruts de </span><span style="color:#0550AE;--shiki-dark:#79C0FF">\`orders\`</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">2.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Filtrez sur </span><span style="color:#0550AE;--shiki-dark:#79C0FF">\`city_id\`</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, pas sur le nom des villes : les noms ne sont pas uniques.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">3.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Les dates sont en UTC. Convertissez-les dans le fuseau horaire de la ville avant de regrouper par jour.</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les skills coûtent peu à écrire, et c&#39;est à la fois la bonne nouvelle et le problème : n&#39;importe qui peut en ajouter un, et personne ne sait s&#39;il rend l&#39;agent meilleur ou pire.</p>
<h2 id="ce-qu-uber-a-raconte">Ce qu&#39;Uber a raconté</h2>
<p>D&#39;après l&#39;article d&#39;Uber, sa place de marché interne de skills est passée d&#39;<strong>un skill en octobre 2025 à plus de 5 000 un an plus tard</strong>, écrits par des milliers d&#39;employés, avec <strong>plus d&#39;un million d&#39;appels de skills par mois</strong>.</p>
<p>Pour que tout cela reste utile, Uber :</p>
<ul>
<li><strong>Mesure l&#39;usage</strong> grâce aux hooks des agents : chaque événement enregistre quel skill a tourné, sa version, et si c&#39;est l&#39;agent qui l&#39;a choisi ou une personne qui l&#39;a appelé par sa commande.</li>
<li><strong>Lance des evals</strong> des skills dans ses environnements d&#39;agents, dont sa plateforme d&#39;agents en arrière-plan et ses machines de développement distantes.</li>
<li><strong>Classe les skills</strong> avec un score de qualité construit à partir des résultats des evals et de leur fréquence d&#39;utilisation, et les répartit en niveaux.</li>
<li><strong>Distribue les skills</strong> aux différents agents avec un outil en ligne de commande, pour qu&#39;un même skill fonctionne partout où les gens travaillent.</li>
</ul>
<h2 id="pourquoi-les-skills-ont-besoin-d-evals">Pourquoi les skills ont besoin d&#39;evals</h2>
<p>Un skill peut rendre un agent moins bon : des étapes dépassées, un mauvais nom de table, ou des instructions qui contredisent un autre skill. Sans mesure, vous n&#39;entendez parler des échecs que quand quelqu&#39;un se plaint.</p>
<p>Une <strong>eval</strong> est un test reproductible de ce que produit l&#39;agent. Pour les skills, la question la plus utile est simple : <strong>l&#39;agent fait-il mieux avec ce skill que sans ?</strong></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Approche</th>
<th>Ce qu&#39;elle vous apprend</th>
<th>Limites</th>
</tr>
</thead>
<tbody><tr>
<td>Compter les utilisations</td>
<td>Les skills vers lesquels se tournent les gens et les agents</td>
<td>Populaire ne veut pas dire utile</td>
</tr>
<tr>
<td>Vérifications exactes</td>
<td>La requête a-t-elle renvoyé les bons chiffres ?</td>
<td>Ne marche que s&#39;il n&#39;y a qu&#39;une seule bonne réponse</td>
</tr>
<tr>
<td>A/B avec et sans</td>
<td>Si le skill améliore le résultat</td>
<td>Demande un ensemble de tâches réalistes</td>
</tr>
<tr>
<td>Un LLM ou un humain comme juge</td>
<td>Laquelle de deux réponses est la meilleure</td>
<td>Les juges ont besoin de critères clairs ; jugez à l&#39;aveugle</td>
</tr>
</tbody></table>
</div>
<p>D&#39;autres articles qui reprennent celui d&#39;Uber décrivent l&#39;approche A/B pour les skills du data warehouse : de vraies requêtes lancées deux fois, avec et sans le skill, et des juges qui ne savent pas quelle réponse est laquelle choisissent la meilleure.</p>
<h2 id="comment-commencer-avec-vos-propres-skills">Comment commencer avec vos propres skills</h2>
<p>Pas besoin de l&#39;échelle d&#39;Uber pour appliquer la même idée :</p>
<ol>
<li><strong>Rassemblez 20 à 50 vraies tâches</strong> pour lesquelles le skill est prévu, à partir de tickets, de l&#39;historique de discussion ou de votre propre travail.</li>
<li><strong>Notez à quoi ressemble une bonne réponse</strong> pour chacune : les bons chiffres, les fichiers qui doivent changer, ou une courte checklist.</li>
<li><strong>Lancez chaque tâche deux fois</strong>, avec et sans le skill, avec le même agent et le même modèle.</li>
<li><strong>Comparez à l&#39;aveugle</strong> : mélangez les deux réponses et jugez-les selon votre checklist, vous-même ou avec un autre modèle.</li>
<li><strong>Gardez un score par version de skill</strong>, pour qu&#39;une modification qui dégrade les résultats soit repérée avant que tout le monde l&#39;utilise.</li>
</ol>
<p>Enregistrez quel skill a tourné et sa version à chaque utilisation, sans le texte du prompt ni le contenu des fichiers, comme le décrit Uber : cela suffit pour trouver les skills inutilisés, et vos logs ne contiennent pas de données privées.</p>
<h2 id="ce-qu-il-faut-retenir">Ce qu&#39;il faut retenir</h2>
<ol>
<li>Un skill est un fichier Markdown d&#39;instructions ; les écrire est facile, savoir lesquels aident est la partie difficile.</li>
<li>Mesurez l&#39;usage pour savoir ce qui sert, et lancez des evals pour savoir ce qui est utile : ces deux mesures répondent à des questions différentes.</li>
<li>L&#39;eval de base est un test A/B : la même tâche avec et sans le skill, jugée à l&#39;aveugle.</li>
<li>Versionnez vos skills et donnez un score à chaque version, comme du code avec des tests.</li>
<li>Classez les skills et répartissez-les en niveaux pour que les gens et les agents trouvent d&#39;abord les bons.</li>
</ol>
<h2 id="source">Source</h2>
<p>D&#39;après <a href="https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/">How Uber Evals 1 Million Agent Skill Invocations a Month</a>, Uber Engineering, novembre 2026. Les explications et les exemples sont les nôtres.</p>
`,headings:[{id:`ce-qu-est-un-skill-d-agent`,text:`Ce qu'est un skill d'agent`},{id:`ce-qu-uber-a-raconte`,text:`Ce qu'Uber a raconté`},{id:`pourquoi-les-skills-ont-besoin-d-evals`,text:`Pourquoi les skills ont besoin d'evals`},{id:`comment-commencer-avec-vos-propres-skills`,text:`Comment commencer avec vos propres skills`},{id:`ce-qu-il-faut-retenir`,text:`Ce qu'il faut retenir`},{id:`source`,text:`Source`}],parents:[],related:[{title:`Gitleaks expliqué\xA0: trouver les secrets dans votre dépôt Git`,description:`Comment utiliser Gitleaks pour trouver les clés d'API, tokens et mots de passe dans votre code et votre historique Git, les bloquer avec un hook pre-commit et en CI, gérer les faux positifs, et que faire quand un secret a fuité.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/gitleaks-explained/`},{title:`L'algorithme de recherche A*, expliqué pas à pas`,description:`Comment A* trouve le plus court chemin sur une grille ou une carte. Le score f = g + h, les listes ouverte et fermée, un exemple complet autour d'un mur, pourquoi l'heuristique ne doit jamais surestimer, et une implémentation Python testée.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/a-star-search-algorithm/`},{title:`Les processus d'équipe à définir quand on est tech lead d'une équipe agile`,description:`Les processus courants qu'un tech lead ou un team lead devrait définir avec une équipe agile, de la Definition of Done et la revue de code aux mises en production, aux incidents et à la dette technique, avec des modèles à copier.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/team-processes-to-agree-on-as-a-tech-lead/`},{title:`nginx2root\xA0: ce que les nouvelles failles de nginx apprennent sur la protection de votre origine`,description:`En novembre 2026, dix vulnérabilités de nginx ont été révélées, dont cinq bugs de corruption mémoire baptisés nginx2root. Pourquoi un proxy placé devant nginx protège de certaines et pas des autres, ce que veut dire «\xA0protéger l'origine\xA0», et la checklist pour sécuriser vos propres serveurs.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/cloudflare-nginx2root/`}],relatedPages:[]},learningPaths:[{slug:`ai-engineering`,name:`l'ingénierie IA`,href:`/blog/essentials/uber-agent-skills-evals/`,stepNumber:23,stepCount:32,stageNumber:6,stageTitle:`Tester, sécuriser et mettre en ligne`,previous:{href:`/fr/learning-paths/ai-engineering/github-agent-host-protocol/`,title:`Agent Host Protocol de GitHub\xA0: des sessions d'agent qui vous suivent d'un appareil à l'autre`},next:{href:`/fr/learning-paths/ai-engineering/securing-ai-services-bedrock/`,title:`Sécuriser l'IA dans votre application\xA0: Amazon Bedrock, Guardrails et injection de prompt`}}]})})}));