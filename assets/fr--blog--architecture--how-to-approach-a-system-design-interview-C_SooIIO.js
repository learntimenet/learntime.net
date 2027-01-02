import{j as e,t}from"./LoaderHider-BeSmDfr_.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CV0oEm_w.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Comment aborder un entretien de system design`,description:`Un plan à réutiliser pour un entretien de system design de 45 minutes, des exigences et des estimations jusqu'à l'architecture générale, aux points approfondis et aux compromis, avec les erreurs qui coûtent le plus cher aux candidats.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/how-to-approach-a-system-design-interview/`,html:`<p>« Concevez un raccourcisseur d&#39;URL. » Vous avez 45 minutes et un tableau blanc vide. Le recruteur ne cherche pas une seule bonne réponse : il veut voir comment vous réfléchissez, choisissez et expliquez. Un plan simple et réutilisable vous garde calme et vous assure de montrer tout cela.</p>
<h2 id="le-plan-en-un-coup-d-il">Le plan en un coup d&#39;œil</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Étape</th>
<th>Durée</th>
</tr>
</thead>
<tbody><tr>
<td>1. Clarifier les exigences</td>
<td>5 min</td>
</tr>
<tr>
<td>2. Estimer l&#39;échelle</td>
<td>3–5 min</td>
</tr>
<tr>
<td>3. Définir l&#39;API et les données</td>
<td>5 min</td>
</tr>
<tr>
<td>4. Dessiner l&#39;architecture générale</td>
<td>10 min</td>
</tr>
<tr>
<td>5. Approfondir les parties difficiles</td>
<td>15 min</td>
</tr>
<tr>
<td>6. Conclure : compromis, pannes</td>
<td>5 min</td>
</tr>
</tbody></table>
</div>
<h2 id="1-clarifier-les-exigences">1. Clarifier les exigences</h2>
<p>Ne commencez jamais à dessiner tout de suite. Posez des questions, et notez les réponses.</p>
<p><strong>Exigences fonctionnelles :</strong> ce que fait le système.</p>
<blockquote>
<p>« Les utilisateurs créent un lien court à partir d&#39;une URL longue, et visiter le lien court redirige. Les liens expirent-ils ? Les utilisateurs peuvent-ils choisir un alias personnalisé ? A-t-on besoin de statistiques de clics ? »</p>
</blockquote>
<p><strong>Exigences non fonctionnelles :</strong> avec quelle qualité il doit le faire.</p>
<blockquote>
<p>« Combien d&#39;utilisateurs ? Y a-t-il beaucoup plus de lectures que d&#39;écritures ? À quelle vitesse doit se faire une redirection ? Peut-on perdre un lien ? »</p>
</blockquote>
<p>Puis mettez-vous d&#39;accord sur le périmètre : « Je vais me concentrer sur la création et la redirection, et garder les statistiques pour la fin s&#39;il reste du temps. »</p>
<h2 id="2-estimer-l-echelle">2. Estimer l&#39;échelle</h2>
<p>Des chiffres rapides et ronds vous disent ce que l&#39;architecture doit supporter :</p>
<blockquote>
<p>« 100 millions de nouveaux liens par mois, c&#39;est environ 40 par seconde. Il y a 100 fois plus de lectures : 4 000 par seconde, peut-être 10 000 en pic. Chaque lien fait environ 500 octets, donc 50 Go par mois, 3 To sur 5 ans. »</p>
</blockquote>
<p>Puis dites ce que cela implique : « Les lectures dominent, donc le cache est essentiel. Les données tiennent dans une seule base pendant des années. »</p>
<h2 id="3-definir-l-api-et-les-donnees">3. Définir l&#39;API et les données</h2>
<p>Quelques lignes rendent concret tout ce qui suit :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /links        { url, alias? }  → { code }</span></span>
<span class="line"><span>GET  /{code}       → 302 redirect to the long URL</span></span>
<span class="line"><span></span></span>
<span class="line"><span>links(code PK, long_url, created_at, expires_at)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="4-dessiner-l-architecture-generale">4. Dessiner l&#39;architecture générale</h2>
<p>Dessinez le chemin principal de bout en bout, avec des boîtes simples : clients, load balancer, serveurs d&#39;application, cache, base de données. Déroulez une requête à voix haute :</p>
<blockquote>
<p>« Une redirection arrive sur le load balancer, puis sur un serveur d&#39;application sans état. Il cherche le code dans Redis ; s&#39;il ne le trouve pas, il lit la base de données et remplit le cache. Puis il renvoie un 302. »</p>
</blockquote>
<p>Faites d&#39;abord quelque chose de simple qui fonctionne. Le recruteur vous poussera vers les parties intéressantes.</p>
<h2 id="5-approfondir-les-parties-difficiles">5. Approfondir les parties difficiles</h2>
<p>Choisissez, ou laissez le recruteur choisir, les deux ou trois parties qui rendent ce problème difficile. Pour un raccourcisseur d&#39;URL : générer des codes uniques, mettre en cache les liens très demandés, et absorber les pics de trafic.</p>
<p>Pour chacune :</p>
<ol>
<li><strong>Posez le problème :</strong> « Deux serveurs pourraient générer le même code aléatoire. »</li>
<li><strong>Donnez des options :</strong> « Vérifier et réessayer, un compteur encodé en base 62, ou des plages pré-générées par serveur. »</li>
<li><strong>Choisissez, et dites pourquoi :</strong> « Des plages par serveur : pas de collision et pas d&#39;appel central à chaque lien. Le prix, ce sont des codes inutilisés quand un serveur redémarre, et ce n&#39;est pas grave. »</li>
</ol>
<p>Cette forme en trois temps, problème, options, choix justifié, c&#39;est ce que les recruteurs guettent.</p>
<h2 id="6-conclure">6. Conclure</h2>
<p>Terminez par ce qui pourrait mal tourner et la façon dont l&#39;architecture y fait face :</p>
<ul>
<li>Et si le cache ou la base de données tombe en panne ?</li>
<li>Où est le goulot d&#39;étranglement avec 10 fois plus de trafic ?</li>
<li>Que surveilleriez-vous ? Que construiriez-vous ensuite ?</li>
</ul>
<h2 id="les-erreurs-qui-coutent-le-plus-cher">Les erreurs qui coûtent le plus cher</h2>
<ul>
<li><strong>Concevoir avant de demander.</strong> Vous risquez de résoudre le mauvais problème.</li>
<li><strong>Rester silencieux.</strong> Réfléchissez à voix haute : c&#39;est le raisonnement qui est évalué.</li>
<li><strong>Les boîtes à la mode.</strong> N&#39;ajoutez pas Kafka, des microservices et du sharding si les chiffres ne le demandent pas. Dites <em>pourquoi</em> chaque boîte existe.</li>
<li><strong>Une seule réponse parfaite.</strong> Chaque choix a un coût. Nommez-le avant que le recruteur ne le fasse.</li>
<li><strong>Ignorer les indices.</strong> Quand le recruteur demande « et si… ? », c&#39;est là qu&#39;il veut vous emmener.</li>
</ul>
<h2 id="comment-s-entrainer">Comment s&#39;entraîner</h2>
<ol>
<li>Apprenez les briques de base : load balancers, caches, bases de données, réplication, sharding, files de messages.</li>
<li>Faites les problèmes classiques sur papier, à voix haute, avec un minuteur de 45 minutes, avant de lire une solution.</li>
<li>Lisez des architectures, puis refaites-les une semaine plus tard sans regarder.</li>
</ol>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Clarifiez les exigences fonctionnelles et non fonctionnelles, et mettez-vous d&#39;accord sur le périmètre.</li>
<li>Estimez l&#39;échelle avec des chiffres ronds, et dites ce qu&#39;ils impliquent pour l&#39;architecture.</li>
<li>Écrivez l&#39;API et le modèle de données, puis dessinez et déroulez une architecture simple.</li>
<li>Approfondissez les parties difficiles : problème, options, choix justifié.</li>
<li>Concluez avec les pannes, les goulots d&#39;étranglement et la supervision, et réfléchissez à voix haute du début à la fin.</li>
</ol>
`,headings:[{id:`le-plan-en-un-coup-d-il`,text:`Le plan en un coup d'œil`},{id:`1-clarifier-les-exigences`,text:`1. Clarifier les exigences`},{id:`2-estimer-l-echelle`,text:`2. Estimer l'échelle`},{id:`3-definir-l-api-et-les-donnees`,text:`3. Définir l'API et les données`},{id:`4-dessiner-l-architecture-generale`,text:`4. Dessiner l'architecture générale`},{id:`5-approfondir-les-parties-difficiles`,text:`5. Approfondir les parties difficiles`},{id:`6-conclure`,text:`6. Conclure`},{id:`les-erreurs-qui-coutent-le-plus-cher`,text:`Les erreurs qui coûtent le plus cher`},{id:`comment-s-entrainer`,text:`Comment s'entraîner`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Comment estimer l'espace disque d'une application`,description:`Une méthode pas à pas pour estimer l'espace disque dont une application a besoin. Comptez ce que vous stockez, mesurez la taille réelle des fichiers, ajoutez la durée de conservation, les copies, le surcoût du système de fichiers et une marge, avec des exemples détaillés pour les uploads, les logs et les bases de données.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/how-to-estimate-filesystem-storage/`},{title:`Docker ou Kubernetes\xA0: ce que fait chacun et quand il vous faut les deux`,description:`Docker crée et lance des conteneurs ; Kubernetes en fait tourner beaucoup sur plusieurs machines et les garde en bonne santé. Voyez ce que fait chacun, comment ils s'assemblent, les pods, deployments et services, et quand Docker Compose suffit.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/docker-vs-kubernetes/`},{title:`Docker ou machines virtuelles\xA0: quelle différence\xA0?`,description:`Une machine virtuelle fait tourner un système d'exploitation complet sur un hyperviseur ; un conteneur Docker est un processus qui partage le noyau de l'hôte. Découvrez comment chacun fonctionne, comment ils se comparent en taille, en vitesse et en isolation, et quand choisir l'un ou l'autre.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/docker-vs-virtual-machines/`},{title:`Files de messages et event streaming expliqués`,description:`Pourquoi les systèmes placent une file entre leurs services. Files de messages ou flux d'événements comme Kafka, livraison au moins une fois et consommateurs idempotents, retries et dead-letter queues, ordre des messages et backpressure.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/message-queues-explained/`}],relatedPages:[]},learningPaths:[{slug:`ai-engineering`,name:`l'ingénierie IA`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,stepNumber:32,stepCount:32,stageNumber:7,stageTitle:`La préparation aux entretiens`,previous:{href:`/fr/learning-paths/ai-engineering/python-interview-questions/`,title:`Questions d'entretien Python`}},{slug:`data-engineer`,name:`le data engineering`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,stepNumber:36,stepCount:36,stageNumber:8,stageTitle:`Préparer les entretiens`,previous:{href:`/fr/learning-paths/data-engineer/kafka-interview-questions/`,title:`Questions d'entretien Kafka et messagerie`}},{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,stepNumber:21,stepCount:22,stageNumber:6,stageTitle:`Préparation aux entretiens`,previous:{href:`/fr/learning-paths/system-design/news-feed/`,title:`Concevoir un fil d'actualité`},next:{href:`/fr/learning-paths/system-design/system-design-interview-questions/`,title:`Questions d'entretien System design`}},{slug:`backend`,name:`le développement backend`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,stepNumber:41,stepCount:42,stageNumber:8,stageTitle:`Préparer les entretiens`,previous:{href:`/fr/learning-paths/backend/sql-interview-questions/`,title:`Questions d'entretien SQL`},next:{href:`/fr/learning-paths/backend/idempotent-order-api/`,title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`}}]})})}));