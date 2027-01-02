import{j as e,t}from"./LoaderHider-BeSmDfr_.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CV0oEm_w.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Les processus d'équipe à définir quand on est tech lead d'une équipe agile`,description:`Les processus courants qu'un tech lead ou un team lead devrait définir avec une équipe agile, de la Definition of Done et la revue de code aux mises en production, aux incidents et à la dette technique, avec des modèles à copier.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/team-processes-to-agree-on-as-a-tech-lead/`,html:`<p>Vous venez de devenir tech lead ou team lead d&#39;une équipe agile. Certaines choses se passent mal à chaque sprint : une pull request attend trois jours qu&#39;on la relise, une story est « terminée » mais pas déployée, personne ne sait qui répond quand la production tombe à 2 h du matin. La plupart de ces problèmes ne viennent pas de mauvaises personnes ni de mauvais code. Ils viennent de règles sur lesquelles personne ne s&#39;est mis d&#39;accord, si bien que chacun suit les siennes.</p>
<p>Ce guide liste les processus dont la plupart des équipes ont besoin, la question à laquelle chacun doit répondre, et un court exemple à copier. Le but n&#39;est pas la paperasse. Le but, c&#39;est qu&#39;un nouveau développeur puisse découvrir « comment on fait ici » en dix minutes, et que l&#39;équipe arrête de débattre des mêmes questions chaque semaine.</p>
<h2 id="les-definir-avec-l-equipe-pas-a-sa-place">Les définir avec l&#39;équipe, pas à sa place</h2>
<p>Un processus que vous écrivez seul et que vous annoncez est un processus que les gens contournent. Un processus sur lequel l&#39;équipe s&#39;est mise d&#39;accord est un processus qu&#39;elle défend. En tant que lead, votre rôle est de :</p>
<ul>
<li><strong>Repérer les frictions.</strong> Apportez un vrai problème (« trois PR ont attendu plus de deux jours au dernier sprint »), pas une règle abstraite.</li>
<li><strong>Proposer une première version.</strong> Une page blanche rallonge les réunions. Un court brouillon donne aux gens quelque chose à modifier.</li>
<li><strong>Laisser l&#39;équipe décider.</strong> Discutez-en en rétrospective ou lors d&#39;une réunion de 30 minutes, modifiez, puis mettez-vous d&#39;accord.</li>
<li><strong>L&#39;écrire là où vit le code.</strong> Un <code>CONTRIBUTING.md</code> ou un dossier <code>docs/team/</code> dans le dépôt, modifié par pull request comme du code. Des pages de wiki conviennent aussi, du moment que tout le monde sait où elles sont.</li>
<li><strong>Automatiser ce qui peut l&#39;être.</strong> Une règle vérifiée par la CI est suivie à chaque fois. Une règle dans un document est suivie quand les gens y pensent.</li>
<li><strong>La revoir.</strong> Tous les quelques mois, ou quand ça coince, posez la question en rétrospective : cette règle est-elle encore utile ?</li>
</ul>
<p>Commencez petit. N&#39;introduisez pas dix processus dès votre première semaine. Réglez les deux qui font le plus mal, puis ajoutez-en d&#39;autres quand l&#39;équipe en ressent le besoin.</p>
<h2 id="les-processus-en-un-coup-d-il">Les processus en un coup d&#39;œil</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Processus</th>
<th>La question à laquelle il répond</th>
<th>Où il se trouve en général</th>
</tr>
</thead>
<tbody><tr>
<td>Accord de travail</td>
<td>Comment travaillons-nous ensemble au quotidien ?</td>
<td><code>docs/team/working-agreement.md</code></td>
</tr>
<tr>
<td>Definition of Ready et Done</td>
<td>Quand peut-on commencer une story ? Quand est-elle terminée ?</td>
<td>Docs de l&#39;équipe, modèles de tickets</td>
</tr>
<tr>
<td>Workflow Git</td>
<td>Comment fonctionnent les branches, les commits et les merges ?</td>
<td><code>CONTRIBUTING.md</code>, réglages des branches</td>
</tr>
<tr>
<td>Revue de code</td>
<td>Qui relit, en combien de temps, et que regarde-t-on ?</td>
<td><code>CONTRIBUTING.md</code>, modèle de PR</td>
</tr>
<tr>
<td>Contrôles qualité</td>
<td>Qu&#39;est-ce qui doit passer avant de merger du code ?</td>
<td>Pipeline de CI</td>
</tr>
<tr>
<td>Mises en production</td>
<td>Comment le code arrive-t-il en production, et comment revenir en arrière ?</td>
<td>Pipeline, runbook</td>
</tr>
<tr>
<td>Incidents et astreinte</td>
<td>Qui répond quand la production tombe, et que fait-on ensuite ?</td>
<td>Runbook, planning d&#39;astreinte</td>
</tr>
<tr>
<td>Tri des bugs</td>
<td>Quels bugs corrige-t-on maintenant, et lesquels peuvent attendre ?</td>
<td>Outil de tickets, docs de l&#39;équipe</td>
</tr>
<tr>
<td>Dette technique</td>
<td>Quand la rembourse-t-on ?</td>
<td>Backlog, planification de sprint</td>
</tr>
<tr>
<td>Décisions techniques</td>
<td>Comment décide-t-on, et où est-ce écrit ?</td>
<td><code>docs/adr/</code></td>
</tr>
<tr>
<td>Cérémonies agiles</td>
<td>Comment planifie-t-on, estime-t-on et s&#39;améliore-t-on ?</td>
<td>Agenda de l&#39;équipe, accord de travail</td>
</tr>
<tr>
<td>Intégration et connaissances</td>
<td>Comment une nouvelle personne devient-elle productive ?</td>
<td><code>README.md</code>, checklist d&#39;intégration</td>
</tr>
</tbody></table>
</div>
<p>Les sections suivantes les passent en revue un par un.</p>
<h2 id="accord-de-travail">Accord de travail</h2>
<p>Un accord de travail (working agreement) est une courte liste de la façon dont l&#39;équipe travaille ensemble. Il répond aux petites questions qui créent de grosses frustrations quand chacun y répond différemment :</p>
<ul>
<li><strong>Plages communes.</strong> Quand tout le monde est-il disponible pour les questions et les réunions ? Par exemple, de 10 h à 16 h dans le fuseau horaire principal de l&#39;équipe.</li>
<li><strong>Canaux.</strong> Qu&#39;est-ce qui va dans le chat, dans un ticket, qu&#39;est-ce qui demande un appel ? Une décision prise en message privé est une décision que le reste de l&#39;équipe ne voit jamais.</li>
<li><strong>Délai de réponse.</strong> En combien de temps répond-on à la question d&#39;un collègue ? « Dans la demi-journée » est un choix courant.</li>
<li><strong>Réunions.</strong> Caméra allumée ou non, un ordre du jour pour chaque réunion, et au moins un jour par semaine sans réunion si possible.</li>
<li><strong>Absences.</strong> Comment signale-t-on qu&#39;on est malade ou en congé, et qui reprend notre travail en cours ?</li>
</ul>
<p>Tenez-vous-en à une page. Voici un court exemple :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold"># Accord de travail</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Plages communes : 10 h–16 h CET. En dehors, personne n'attend de réponse.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Les questions vont dans le canal de l'équipe, pas en message privé, pour que tout le monde apprenne.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Nous répondons aux demandes de revue et aux questions dans la demi-journée de travail.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Chaque réunion a un ordre du jour dans l'invitation. Pas d'ordre du jour, pas de réunion.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Le mercredi après-midi est sans réunion.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Malade ou absent ? Prévenez dans le canal de l'équipe et remettez vos tickets en cours dans « À faire ».</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="definition-of-ready-et-definition-of-done">Definition of Ready et Definition of Done</h2>
<p>Ces deux listes mettent fin à la dispute la plus fréquente d&#39;un sprint : « Je croyais que cette story était terminée. »</p>
<p>La <strong>Definition of Done</strong> est la liste de critères que chaque story doit remplir avant d&#39;être considérée comme terminée. Le Scrum Guide en fait un élément officiel de Scrum : un travail qui ne la respecte pas ne fait pas partie de l&#39;incrément. Une Definition of Done utile est précise et vérifiable :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold"># Definition of Done</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Le code est mergé dans main via une pull request relue.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Des tests unitaires couvrent le nouveau comportement, et le pipeline de CI est vert.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Les critères d'acceptation de la story sont vérifiés dans un environnement de test.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Des logs et des métriques sont ajoutés pour tout ce qui peut échouer en production.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Les changements visibles par les utilisateurs sont documentés (docs d'API, changelog, page d'aide).</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Le changement est déployé en production, ou derrière un feature flag désactivé.</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La dernière ligne compte. Un « terminé » qui s&#39;arrête à « mergé » laisse du travail en suspens entre le merge et la mise en production, là où personne n&#39;en est responsable.</p>
<p>La <strong>Definition of Ready</strong> est la liste qu&#39;une story devrait remplir avant que l&#39;équipe la prenne dans un sprint : elle a un objectif clair, des critères d&#39;acceptation, aucun blocage en cours, et l&#39;équipe l&#39;a estimée. Elle ne fait pas partie du Scrum Guide, et certaines équipes trouvent qu&#39;elle devient un mur entre le produit et les développeurs. Utilisez-la comme checklist pour l&#39;affinage du backlog, pas comme une raison de refuser du travail :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold"># Definition of Ready</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] La story dit qui en a besoin et pourquoi.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Les critères d'acceptation sont écrits et le product owner est d'accord avec eux.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Les maquettes, les contrats d'API ou les exemples sont liés quand il le faut.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Les dépendances envers d'autres équipes sont connues, et aucune ne nous bloque.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] L'équipe l'a estimée, et elle tient dans un sprint.</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="workflow-git">Workflow Git</h2>
<p>Mettez-vous d&#39;accord sur une seule façon d&#39;utiliser Git, pour que l&#39;historique reste lisible et que personne ne perde de travail :</p>
<ul>
<li><strong>Branches.</strong> La plupart des équipes agiles qui déploient souvent pratiquent le <strong>trunk-based development</strong> : des branches de courte durée (un ou deux jours) mergées dans <code>main</code>, qui est toujours prête à être déployée. Les branches de longue durée comme <code>develop</code> et <code>release/*</code> (Git Flow) conviennent mieux aux produits à versions planifiées, comme une app mobile ou une bibliothèque, qu&#39;à un service web déployé tous les jours.</li>
<li><strong>Noms de branches.</strong> Par exemple <code>feature/PAY-142-refund-button</code>, avec la clé du ticket, pour que l&#39;outil de tickets puisse faire le lien.</li>
<li><strong>Merge.</strong> Squash merge, commit de fusion ou rebase ? Choisissez-en un. Le squash merge donne un commit par pull request sur <code>main</code>, facile à lire et à annuler. Voir <a href="/fr/blog/essentials/git-merge-vs-rebase/">Git merge ou rebase, expliqué</a> pour les compromis.</li>
<li><strong>Messages de commit.</strong> Un format commun aide. <a href="https://www.conventionalcommits.org/">Conventional Commits</a> est un format populaire : <code>fix(payments): reject refunds above the order total</code>.</li>
<li><strong>Protection.</strong> Protégez <code>main</code> dans GitHub ou GitLab : pas de push direct, une revue obligatoire, la CI doit passer. L&#39;accord devient alors une règle que personne ne peut oublier.</li>
</ul>
<h2 id="revue-de-code">Revue de code</h2>
<p>La revue de code est l&#39;endroit où les équipes perdent le plus de temps sans s&#39;en rendre compte. Mettez-vous d&#39;accord sur :</p>
<ul>
<li><strong>Le nombre d&#39;approbations.</strong> Une suffit pour la plupart des changements. Deux pour les zones à risque, comme les paiements ou la sécurité.</li>
<li><strong>Qui relit.</strong> N&#39;importe qui dans l&#39;équipe, pas toujours le lead. Un lead qui relit tout devient le goulot d&#39;étranglement, et l&#39;équipe cesse d&#39;apprendre le code. Un fichier <code>CODEOWNERS</code> peut solliciter automatiquement les bonnes personnes pour les dossiers sensibles.</li>
<li><strong>Le délai.</strong> Par exemple, une première réponse dans la demi-journée de travail. Une pull request qui attend bloque une personne, et devient plus difficile à merger à chaque heure qui passe.</li>
<li><strong>La taille.</strong> Les petites pull requests sont mieux relues. Une règle courante est de rester sous environ 400 lignes modifiées ; découpez les gros travaux derrière un feature flag.</li>
<li><strong>Ce que regardent les relecteurs.</strong> La justesse, les tests, la lisibilité, la sécurité, et si le changement correspond à la conception. Le formatage et le style, c&#39;est le travail des outils, pas des humains.</li>
<li><strong>Le ton.</strong> Commentez le code, pas la personne. Marquez les petites remarques comme facultatives, par exemple avec le préfixe <code>nit:</code>, pour que l&#39;auteur sache ce qui bloque le merge.</li>
</ul>
<p>Un modèle de pull request rappelle aux auteurs ce dont les relecteurs ont besoin. Dans GitHub, placez-le dans <code>.github/pull_request_template.md</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold">## Quoi et pourquoi</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">&#x3C;!-- Que fait ce changement, et quel ticket ferme-t-il ? --></span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold">## Comment tester</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">&#x3C;!-- Les étapes qu'un relecteur peut suivre, ou les tests qui le couvrent. --></span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold">## Checklist</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Tests ajoutés ou mis à jour</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Aucun secret, mot de passe ou donnée personnelle dans le code ou les logs</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Docs ou changelog mis à jour si les utilisateurs voient le changement</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="controles-qualite-dans-la-ci">Contrôles qualité dans la CI</h2>
<p>Toute règle qu&#39;une machine peut vérifier devrait être vérifiée par une machine. Mettez-vous d&#39;accord sur ce qui doit passer avant un merge, puis faites-le appliquer par le pipeline :</p>
<ul>
<li><strong>Formatage et lint</strong>, avec le formateur et le linter du projet. Plus personne ne débat des tabulations en revue.</li>
<li><strong>Tests</strong> : des tests unitaires sur chaque pull request, des tests d&#39;intégration et de bout en bout plus lents au moins avant une mise en production.</li>
<li><strong>Sécurité</strong> : analyse des dépendances et un détecteur de secrets comme <a href="/fr/blog/essentials/gitleaks-explained/">Gitleaks</a>.</li>
<li><strong>Build</strong> : l&#39;artefact que vous déployez est celui que la CI a construit et testé.</li>
</ul>
<p>Voici un petit workflow GitHub Actions pour un projet Node.js qui tourne sur chaque pull request. Il suppose que le <code>package.json</code> du projet a des scripts <code>lint</code> et <code>test</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">CI</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  pull_request</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  push</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    branches</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">main</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">jobs</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  check</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    runs-on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">ubuntu-latest</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    steps</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">uses</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">actions/checkout@v4</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">uses</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">actions/setup-node@v4</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        with</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          node-version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">22</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          cache</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">npm</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">run</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">npm ci</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">run</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">npm run lint</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">run</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">npm test</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Ensuite, dans les réglages du dépôt, rendez ce contrôle obligatoire pour merger dans <code>main</code>.</p>
<p>Mettez-vous aussi d&#39;accord sur ce qui se passe quand le pipeline est rouge sur <code>main</code> : le réparer passe avant tout nouveau travail. Un pipeline qui reste rouge pendant des jours apprend à tout le monde à l&#39;ignorer.</p>
<h2 id="mises-en-production-et-deploiements">Mises en production et déploiements</h2>
<p>Écrivez comment le code passe de <code>main</code> à la production, pour que cela ne dépende pas de la seule personne qui « sait déployer » :</p>
<ul>
<li><strong>Environnements.</strong> Lesquels existent (par exemple dev, staging, production), et à quoi sert chacun.</li>
<li><strong>Qui peut déployer, et quand.</strong> Idéalement n&#39;importe qui dans l&#39;équipe, via le pipeline, n&#39;importe quel jour ouvré. Beaucoup d&#39;équipes évitent de déployer le vendredi après-midi, non pas parce que le vendredi porte malheur, mais parce qu&#39;il y a moins de monde pour régler un problème.</li>
<li><strong>Comment revenir en arrière.</strong> Redéployer la version précédente, désactiver un feature flag, ou annuler le commit avec un revert. Entraînez-vous une fois avant d&#39;en avoir besoin.</li>
<li><strong>Feature flags.</strong> Mergez le travail inachevé derrière un flag désactivé, pour que <code>main</code> reste déployable. Convenez de supprimer un flag une fois la fonctionnalité entièrement sortie, sinon les flags s&#39;accumulent.</li>
<li><strong>Changements de base de données.</strong> Rendez les migrations rétrocompatibles (ajoutez d&#39;abord une colonne, utilisez-la dans la version suivante, supprimez l&#39;ancienne plus tard), pour qu&#39;un retour en arrière du code ne casse pas sur le nouveau schéma.</li>
<li><strong>Notes de version.</strong> Qui informe le support et les utilisateurs de ce qui a changé ?</li>
</ul>
<p>Si vous voulez mesurer si ce processus fonctionne, les quatre métriques DORA sont un point de départ courant : la fréquence de déploiement, le délai de mise en production des changements, le taux d&#39;échec des changements et le temps de rétablissement du service.</p>
<h2 id="incidents-et-astreinte">Incidents et astreinte</h2>
<p>Quand la production tombe, il n&#39;y a pas le temps de décider qui fait quoi. Mettez-vous d&#39;accord avant :</p>
<ul>
<li><strong>Des niveaux de gravité</strong>, pour que tout le monde réagisse de la même façon au même problème :</li>
</ul>
<div data-table-scroll><table>
<thead>
<tr>
<th>Gravité</th>
<th>Exemple</th>
<th>Réaction</th>
</tr>
</thead>
<tbody><tr>
<td>SEV 1</td>
<td>Le paiement est en panne pour tous les utilisateurs</td>
<td>On lâche tout, on appelle la personne d&#39;astreinte tout de suite</td>
</tr>
<tr>
<td>SEV 2</td>
<td>Le paiement échoue pour un moyen de paiement</td>
<td>Corriger aujourd&#39;hui, informer les parties prenantes toutes les heures</td>
</tr>
<tr>
<td>SEV 3</td>
<td>Un rapport est lent, mais un contournement existe</td>
<td>Corriger au prochain sprint</td>
</tr>
<tr>
<td>SEV 4</td>
<td>Une faute de frappe sur la page des réglages</td>
<td>Ajouter au backlog</td>
</tr>
</tbody></table>
</div>
<ul>
<li><strong>Qui est d&#39;astreinte</strong>, avec un roulement, un planning visible par tous, et une compensation juste si c&#39;est en dehors des heures de travail.</li>
<li><strong>Les rôles pendant un incident.</strong> Une personne pilote et décide, une personne corrige, une personne communique avec les utilisateurs et les managers. Dans une petite équipe, le pilote et la personne qui communique peuvent être la même, mais celle qui corrige ne devrait pas aussi répondre à chaque message « c&#39;est réglé ? ».</li>
<li><strong>Des runbooks.</strong> Pour chaque alerte, une page courte : ce qu&#39;elle signifie, comment vérifier, comment corriger ou revenir en arrière.</li>
<li><strong>Des postmortems.</strong> Après chaque SEV 1 et SEV 2, un court bilan écrit : ce qui s&#39;est passé, la chronologie, pourquoi c&#39;est arrivé, et des actions avec un responsable et une date. Gardez-le <strong>sans reproche</strong> (blameless), comme le recommande le livre SRE de Google : cherchez les failles du système qui ont laissé une erreur atteindre la production, pas une personne à blâmer. Les gens qui craignent d&#39;être blâmés cachent les problèmes.</li>
</ul>
<h2 id="tri-des-bugs">Tri des bugs</h2>
<p>Sans processus, les bugs sont soit tous urgents, soit tous oubliés. Mettez-vous d&#39;accord sur :</p>
<ul>
<li><strong>Où arrivent les bugs</strong> : un seul endroit, comme un tableau de tickets ou un formulaire pour le support, pas des messages privés aux développeurs.</li>
<li><strong>Qui fait le tri, et à quelle fréquence</strong> : par exemple, le lead et le product owner, deux fois par semaine, ou un « capitaine des bugs » qui tourne dans l&#39;équipe.</li>
<li><strong>Les règles de priorité</strong> : à quel point cela gêne les utilisateurs, multiplié par le nombre d&#39;utilisateurs gênés. Un crash sur la page de paiement pour tout le monde passe avant une mauvaise couleur pour quelques-uns.</li>
<li><strong>Ce que contient un bon rapport de bug</strong> : les étapes pour reproduire, ce que vous attendiez, ce qui s&#39;est passé, l&#39;environnement, des captures d&#39;écran ou des logs.</li>
<li><strong>Un budget</strong> : par exemple, l&#39;équipe garde toujours de la place pour quelques corrections de bugs à chaque sprint, pour que les bugs urgents ne cassent pas chaque planification.</li>
</ul>
<h2 id="dette-technique">Dette technique</h2>
<p>Toute équipe crée de la dette technique : des raccourcis pris pour livrer, du code écrit avant de bien comprendre le métier, de vieilles bibliothèques. Le problème n&#39;est pas d&#39;avoir de la dette. Le problème, c&#39;est de ne jamais la rembourser. Mettez-vous d&#39;accord sur :</p>
<ul>
<li><strong>Comment la noter</strong> : sous forme de tickets dans le backlog, avec le coût de ne rien faire (« chaque nouveau moyen de paiement prend deux jours de plus à cause de X »). Les product owners priorisent ce qu&#39;ils comprennent, et « le code est moche » n&#39;est pas quelque chose qu&#39;ils peuvent évaluer.</li>
<li><strong>Comment la rembourser</strong> : une part fixe de chaque sprint (15 à 20 % est un choix courant), des sprints de nettoyage réguliers, ou la « règle du boy-scout », qui consiste à laisser le code un peu plus propre à chaque changement. Une part fixe marche le mieux pour la plupart des équipes, car elle ne dépend pas de quelqu&#39;un qui doit se battre pour l&#39;obtenir à chaque fois.</li>
<li><strong>Les mises à jour des dépendances</strong> : un outil comme Dependabot ou Renovate, et une règle pour savoir qui merge ses pull requests et à quelle fréquence. Mettre à jour chaque semaine est facile ; mettre à jour une fois tous les deux ans est un projet.</li>
</ul>
<h2 id="decisions-techniques">Décisions techniques</h2>
<p>Les équipes perdent du temps à prendre deux fois la même décision, parce que personne ne se souvient pourquoi elle a été prise. Un <strong>architecture decision record</strong> (ADR), une idée popularisée par Michael Nygard, est un court fichier qui note une décision, son contexte et ses conséquences. Gardez-les numérotés dans <code>docs/adr/</code>, dans le dépôt :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold"># 7. Utiliser PostgreSQL pour le service des commandes</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">Date : 2026-12-17</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">Statut : Acceptée</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold">## Contexte</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">Le service des commandes a besoin de transactions entre les commandes, les paiements et le stock.</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">L'équipe connaît bien PostgreSQL, et l'entreprise le fait déjà tourner.</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold">## Décision</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">Nous utilisons PostgreSQL 16 pour le service des commandes, via Spring Data JPA.</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold">## Conséquences</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Nous avons les transactions et les clés étrangères sans effort.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Nous devons prévoir des réplicas en lecture si les lectures dépassent ce qu'un serveur peut tenir.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> MongoDB, que nous avions envisagé, n'est plus une option pour ce service.</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Mettez-vous aussi d&#39;accord sur <strong>qui décide quoi</strong>. Par exemple : le développeur décide à l&#39;intérieur d&#39;une story, l&#39;équipe décide lors d&#39;une discussion de conception pour tout ce qui touche plusieurs services, et le lead tranche quand l&#39;équipe n&#39;arrive pas à se mettre d&#39;accord dans un délai donné. Une décision avec un responsable clair vaut mieux qu&#39;une décision parfaite qui n&#39;arrive jamais.</p>
<h2 id="ceremonies-agiles">Cérémonies agiles</h2>
<p>Scrum et Kanban vous donnent des événements, mais chaque équipe doit encore se mettre d&#39;accord sur la façon de les mener :</p>
<ul>
<li><strong>Durée du sprint</strong> : deux semaines est le choix le plus courant. Plus court, c&#39;est plus de temps passé à planifier ; plus long, c&#39;est des retours plus lents.</li>
<li><strong>Planification</strong> : qui prépare le backlog, combien l&#39;équipe s&#39;engage à livrer, et comment garder de la place pour les bugs et la dette technique.</li>
<li><strong>Estimation</strong> : story points, tailles de t-shirt ou pas d&#39;estimation du tout. Quel que soit votre choix, servez-vous-en pour planifier, jamais pour comparer des développeurs ou des équipes.</li>
<li><strong>Daily stand-up</strong> : 15 minutes, centré sur le travail et ses blocages (« qu&#39;est-ce qui empêche ce ticket d&#39;avancer ? »), pas un compte rendu au lead. Les discussions plus longues se font ensuite, avec seulement les personnes concernées.</li>
<li><strong>Revue de sprint</strong> : montrez du logiciel qui fonctionne aux parties prenantes et recueillez leurs retours, pas des slides.</li>
<li><strong>Rétrospective</strong> : la réunion où tous les autres processus s&#39;améliorent. Chaque rétrospective devrait se terminer par une ou deux actions, chacune avec un responsable, et la suivante commence par les vérifier.</li>
</ul>
<h2 id="integration-et-partage-des-connaissances">Intégration et partage des connaissances</h2>
<p>Une équipe où une seule personne comprend le code de facturation a un <strong>bus factor</strong> de un : si cette personne part ou tombe malade, l&#39;équipe est bloquée. Mettez-vous d&#39;accord sur :</p>
<ul>
<li><strong>Une checklist d&#39;intégration</strong> : comptes et accès, comment lancer le projet en local (idéalement une seule commande, écrite dans le <code>README.md</code>), un premier petit ticket, et un binôme à qui poser des questions.</li>
<li><strong>Le pair programming et la rotation</strong> : du pair programming sur les tâches difficiles, et une rotation de qui travaille sur quelle partie du code.</li>
<li><strong>Des règles de documentation</strong> : ce qui doit être documenté (installation, vue d&#39;ensemble de l&#39;architecture, runbooks, ADR) et où. Une documentation à côté du code a plus de chances de rester à jour qu&#39;une documentation dans un outil séparé.</li>
<li><strong>Le partage</strong> : une courte démo ou un tech talk toutes les quelques semaines, où quelqu&#39;un explique quelque chose qu&#39;il a appris ou construit.</li>
</ul>
<h2 id="les-erreurs-a-eviter">Les erreurs à éviter</h2>
<ul>
<li><strong>Copier tel quel le processus d&#39;une autre équipe.</strong> Ce qui marche pour une équipe de 40 personnes sur un système bancaire réglementé est trop lourd pour cinq personnes sur un outil interne.</li>
<li><strong>Trop de règles d&#39;un coup.</strong> Changez deux choses, voyez si elles aident, puis changez-en d&#39;autres.</li>
<li><strong>Des règles que personne ne vérifie.</strong> Si une règle compte, automatisez-la ou vérifiez-la en rétrospective. Si elle ne compte pas, supprimez-la.</li>
<li><strong>Le lead comme unique point de passage.</strong> Si chaque revue, chaque déploiement et chaque décision passe par vous, l&#39;équipe ne peut pas travailler quand vous êtes absent, et vous n&#39;avez plus de temps pour diriger.</li>
<li><strong>Ne jamais rien revoir.</strong> Un processus qui avait du sens il y a un an peut n&#39;être qu&#39;une contrainte inutile aujourd&#39;hui. Les équipes changent, et leurs règles aussi devraient changer.</li>
</ul>
<h2 id="par-ou-commencer">Par où commencer</h2>
<p>Si vous débutez dans ce rôle, cet ordre fonctionne pour la plupart des équipes :</p>
<ol>
<li><strong>Les deux premières semaines</strong> : écoutez. Demandez à chacun ce qui le ralentit, et lisez les dernières rétrospectives et les derniers incidents.</li>
<li><strong>Ensuite</strong> : mettez-vous d&#39;accord sur la Definition of Done, les règles de revue de code et la protection des branches. Elles règlent les frictions quotidiennes les plus courantes.</li>
<li><strong>Puis</strong> : le processus de mise en production et celui des incidents, avant que la prochaine grosse panne ne vous y oblige.</li>
<li><strong>Plus tard</strong> : le budget de dette technique, les ADR, la checklist d&#39;intégration, au fur et à mesure que l&#39;équipe en ressent le besoin.</li>
<li><strong>Toujours</strong> : revoyez les processus en rétrospective, et supprimez ceux dont personne n&#39;a plus besoin.</li>
</ol>
<p>Les bons processus sont invisibles la plupart du temps. L&#39;équipe ne les remarque que quand ils manquent : quand une mise en production casse et que personne ne sait revenir en arrière, ou quand la même question revient pour la cinquième fois. Écrivez les réponses une fois, et l&#39;équipe pourra consacrer son énergie au produit.</p>
`,headings:[{id:`les-definir-avec-l-equipe-pas-a-sa-place`,text:`Les définir avec l'équipe, pas à sa place`},{id:`les-processus-en-un-coup-d-il`,text:`Les processus en un coup d'œil`},{id:`accord-de-travail`,text:`Accord de travail`},{id:`definition-of-ready-et-definition-of-done`,text:`Definition of Ready et Definition of Done`},{id:`workflow-git`,text:`Workflow Git`},{id:`revue-de-code`,text:`Revue de code`},{id:`controles-qualite-dans-la-ci`,text:`Contrôles qualité dans la CI`},{id:`mises-en-production-et-deploiements`,text:`Mises en production et déploiements`},{id:`incidents-et-astreinte`,text:`Incidents et astreinte`},{id:`tri-des-bugs`,text:`Tri des bugs`},{id:`dette-technique`,text:`Dette technique`},{id:`decisions-techniques`,text:`Décisions techniques`},{id:`ceremonies-agiles`,text:`Cérémonies agiles`},{id:`integration-et-partage-des-connaissances`,text:`Intégration et partage des connaissances`},{id:`les-erreurs-a-eviter`,text:`Les erreurs à éviter`},{id:`par-ou-commencer`,text:`Par où commencer`}],parents:[],related:[{title:`nginx2root\xA0: ce que les nouvelles failles de nginx apprennent sur la protection de votre origine`,description:`En novembre 2026, dix vulnérabilités de nginx ont été révélées, dont cinq bugs de corruption mémoire baptisés nginx2root. Pourquoi un proxy placé devant nginx protège de certaines et pas des autres, ce que veut dire «\xA0protéger l'origine\xA0», et la checklist pour sécuriser vos propres serveurs.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/cloudflare-nginx2root/`},{title:`Git merge ou rebase, expliqué`,description:`Merge et rebase apportent tous les deux les changements d'une branche dans une autre, mais ils laissent un historique différent. Voyez ce que chacun fait à vos commits, quand utiliser l'un ou l'autre, et la règle qui rend le rebase sûr.`,date:`2026-12-17`,urlPath:`/fr/blog/essentials/git-merge-vs-rebase/`},{title:`La notation Big O expliquée, avec des exemples`,description:`Comprenez la notation Big O simplement. Voyez O(1), O(log n), O(n), O(n log n), O(n²) et O(2ⁿ) avec des exemples en JavaScript, un tableau récapitulatif et des visualiseurs à regarder.`,date:`2026-12-17`,urlPath:`/fr/blog/essentials/big-o-notation-explained/`},{title:`Comprendre les permissions des fichiers Linux, de chmod 755 à 644`,description:`Comment fonctionnent les permissions des fichiers sous Linux, expliqué simplement : lire rwxr-xr-x dans ls -l, le propriétaire, le groupe et les autres, ce que lecture, écriture et exécution veulent dire pour un fichier et un dossier, chmod avec des chiffres (755, 644, 600) et des lettres (u+x), chown, umask et les bits spéciaux.`,date:`2026-12-22`,urlPath:`/fr/blog/essentials/linux-file-permissions-explained/`}],relatedPages:[]}})})}));