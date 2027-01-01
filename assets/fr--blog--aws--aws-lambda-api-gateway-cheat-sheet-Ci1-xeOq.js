import{j as e,t}from"./LoaderHider-Dg2G0-y9.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BL_LHEF-.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Aide-mémoire AWS Lambda et API Gateway (DVA-C03)`,description:`Une page pour réviser Lambda et API Gateway avant l'examen Developer Associate : les limites, les nouvelles tentatives pour chaque type d'appel, les réglages SQS et streams, les authorizers, API HTTP ou REST, et les codes d'erreur.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-lambda-api-gateway-cheat-sheet/`,html:`<p>Lambda est au centre du plus grand domaine. Voici les limites, les choix et les erreurs qui reviennent le plus.</p>
<h2 id="mots-cles-et-reponses">Mots-clés et réponses</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question dit</th>
<th>Pensez à</th>
</tr>
</thead>
<tbody><tr>
<td>La même librairie dans dix fonctions</td>
<td>Un <strong>layer</strong></td>
</tr>
<tr>
<td>Un package de 2 Go</td>
<td>Une <strong>image de conteneur</strong></td>
</tr>
<tr>
<td>Une tâche de 40 minutes</td>
<td>Step Functions ou ECS, pas une seule fonction</td>
</tr>
<tr>
<td>Chaque appel à chaud ouvre une connexion</td>
<td>Créez-la <strong>hors du handler</strong></td>
</tr>
<tr>
<td>Atteindre une base dans un sous-réseau privé</td>
<td>Attachez la fonction au <strong>VPC</strong></td>
</tr>
<tr>
<td>Dans un VPC, une API externe dépasse le délai</td>
<td>Une <strong>NAT gateway</strong></td>
</tr>
<tr>
<td>Garder les événements asynchrones en échec</td>
<td>Une <strong>destination en cas d&#39;échec</strong>, ou une DLQ</td>
</tr>
<tr>
<td>Des messages d&#39;un lot sont traités deux fois</td>
<td><code>ReportBatchItemFailures</code></td>
</tr>
<tr>
<td>Un mauvais enregistrement bloque un shard</td>
<td>Bisect on error, une limite de tentatives, une destination</td>
</tr>
<tr>
<td>Des limites différentes pour chaque client</td>
<td>Des <strong>usage plans</strong> avec des clés d&#39;API</td>
</tr>
<tr>
<td>Un format de jeton maison</td>
<td>Un <strong>Lambda authorizer</strong></td>
</tr>
<tr>
<td>La même réponse des milliers de fois</td>
<td>Le <strong>cache</strong> du stage</td>
</tr>
<tr>
<td>Refuser les mauvais corps avant d&#39;exécuter la fonction</td>
<td>La <strong>validation des requêtes</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="lambda-en-chiffres">Lambda en chiffres</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Limite</th>
<th>Valeur</th>
</tr>
</thead>
<tbody><tr>
<td>Timeout</td>
<td>3 s par défaut, <strong>15 min</strong> au plus</td>
</tr>
<tr>
<td>Mémoire</td>
<td>128 Mo à 10 240 Mo ; un vCPU entier à 1 769 Mo</td>
</tr>
<tr>
<td><code>/tmp</code></td>
<td>512 Mo à 10 240 Mo</td>
</tr>
<tr>
<td>Package</td>
<td>.zip : 50 Mo en envoi direct, 250 Mo décompressé avec les layers</td>
</tr>
<tr>
<td>Image de conteneur</td>
<td>10 Go</td>
</tr>
<tr>
<td>Layers</td>
<td>5 par fonction</td>
</tr>
<tr>
<td>Variables d&#39;environnement</td>
<td>4 Ko au total</td>
</tr>
<tr>
<td>Payload synchrone</td>
<td>6 Mo</td>
</tr>
<tr>
<td>Concurrence</td>
<td>1 000 par région par défaut</td>
</tr>
</tbody></table>
</div>
<h2 id="qui-reessaie">Qui réessaie ?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Appel</th>
<th>Exemples</th>
<th>Qui réessaie</th>
<th>Ensuite</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Synchrone</strong></td>
<td>API Gateway, load balancer</td>
<td>L&#39;appelant</td>
<td>L&#39;appelant reçoit l&#39;erreur</td>
</tr>
<tr>
<td><strong>Asynchrone</strong></td>
<td>S3, SNS, EventBridge</td>
<td>Lambda, <strong>2 fois de plus</strong></td>
<td>Destination ou DLQ</td>
</tr>
<tr>
<td><strong>Interrogation</strong></td>
<td>SQS, Kinesis, DynamoDB Streams</td>
<td>L&#39;event source mapping</td>
<td>La DLQ de la <strong>file</strong>, ou une destination pour les streams</td>
</tr>
</tbody></table>
</div>
<p>Un service qui <strong>envoie</strong> a besoin de la <strong>politique de ressource</strong> de la fonction. Une source que Lambda <strong>lit</strong> demande des droits dans le <strong>rôle d&#39;exécution</strong>.</p>
<h2 id="les-reglages-pour-sqs-et-les-streams">Les réglages pour SQS et les streams</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Source</th>
<th>À retenir</th>
</tr>
</thead>
<tbody><tr>
<td>SQS</td>
<td>Délai de visibilité : au moins <strong>6 fois</strong> le timeout de la fonction</td>
</tr>
<tr>
<td>SQS</td>
<td>La DLQ va sur la <strong>file</strong>, pas sur la fonction</td>
</tr>
<tr>
<td>SQS</td>
<td>La <strong>concurrence maximale</strong> protège une petite base de données</td>
</tr>
<tr>
<td>Streams</td>
<td><code>IteratorAge</code> monte : plus de shards, un facteur de parallélisation plus élevé, ou un code plus rapide</td>
</tr>
</tbody></table>
</div>
<h2 id="api-http-ou-api-rest">API HTTP ou API REST ?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>API HTTP</th>
<th>API REST</th>
</tr>
</thead>
<tbody><tr>
<td>Moins chère et plus rapide</td>
<td>Plus de fonctionnalités</td>
</tr>
<tr>
<td>Authorizer JWT intégré</td>
<td>Authorizer Cognito</td>
</tr>
<tr>
<td>Réglage CORS simple</td>
<td>Cache, usage plans, clés d&#39;API</td>
</tr>
<tr>
<td></td>
<td>Validation des requêtes, mapping templates, WAF</td>
</tr>
</tbody></table>
</div>
<p>Les messages envoyés par le serveur, comme dans un chat, demandent une API <strong>WebSocket</strong>.</p>
<h2 id="qui-peut-appeler">Qui peut appeler</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Appelant</th>
<th>Authorizer</th>
</tr>
</thead>
<tbody><tr>
<td>Une identité AWS</td>
<td>IAM (SigV4)</td>
</tr>
<tr>
<td>Les utilisateurs d&#39;un user pool Cognito</td>
<td>Cognito (REST) ou JWT (HTTP)</td>
</tr>
<tr>
<td>Des jetons avec vos propres règles</td>
<td>Lambda authorizer ; sa réponse peut être mise en cache</td>
</tr>
</tbody></table>
</div>
<p>Une <strong>clé d&#39;API n&#39;est pas une authentification</strong>. Elle identifie seulement un client pour un usage plan.</p>
<h2 id="lire-l-erreur">Lire l&#39;erreur</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Statut</th>
<th>Ce que cela veut dire</th>
</tr>
</thead>
<tbody><tr>
<td><code>403</code></td>
<td>Pas de clé d&#39;API, refus de l&#39;authorizer ou de WAF, ou mauvais chemin</td>
</tr>
<tr>
<td><code>429</code></td>
<td>Trop de requêtes (throttling)</td>
</tr>
<tr>
<td><code>502</code></td>
<td>La fonction a planté, ou sa réponse a un mauvais format</td>
</tr>
<tr>
<td><code>504</code></td>
<td>Trop lent : 29 s par défaut sur une API REST. Répondez <code>202</code> et faites le travail plus tard</td>
</tr>
</tbody></table>
</div>
<h2 id="les-pieges-de-derniere-minute">Les pièges de dernière minute</h2>
<ul>
<li>Un changement d&#39;une API REST n&#39;est en ligne qu&#39;après un <strong>déploiement</strong> vers un stage.</li>
<li>Avec une intégration proxy Lambda, la <strong>fonction</strong> doit aussi envoyer l&#39;en-tête CORS.</li>
<li>Le <code>body</code> d&#39;une réponse proxy doit être une <strong>chaîne</strong> : utilisez <code>JSON.stringify</code>.</li>
<li>Un alias utilisé par une variable de stage a besoin de sa propre permission d&#39;invocation.</li>
<li><code>/tmp</code> et les variables globales peuvent survivre. N&#39;y gardez jamais les données d&#39;un utilisateur.</li>
</ul>
`,headings:[{id:`mots-cles-et-reponses`,text:`Mots-clés et réponses`},{id:`lambda-en-chiffres`,text:`Lambda en chiffres`},{id:`qui-reessaie`,text:`Qui réessaie ?`},{id:`les-reglages-pour-sqs-et-les-streams`,text:`Les réglages pour SQS et les streams`},{id:`api-http-ou-api-rest`,text:`API HTTP ou API REST ?`},{id:`qui-peut-appeler`,text:`Qui peut appeler`},{id:`lire-l-erreur`,text:`Lire l'erreur`},{id:`les-pieges-de-derniere-minute`,text:`Les pièges de dernière minute`}],parents:[],related:[{title:`Aide-mémoire Bedrock, AgentCore et Kiro (DVA-C03)`,description:`Une page pour réviser les services d'IA de l'examen Developer Associate\xA0: lequel choisir, les API et les erreurs de Bedrock, Guardrails, l'injection de prompt, les parties d'AgentCore, et Kiro.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-ai-services-cheat-sheet/`},{title:`Aide-mémoire DynamoDB, S3 et cache (DVA-C03)`,description:`Une page pour réviser le stockage des données avant l'examen Developer Associate : clés, index et calcul de capacité de DynamoDB, envois et classes de stockage de S3, DAX, ElastiCache, RDS et CloudFront.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-data-stores-cheat-sheet/`},{title:`Aide-mémoire réseau et calcul AWS (DVA-C03)`,description:`Une page pour réviser le réseau, le calcul, le stockage et l'analyse de données avant l'examen Developer Associate : endpoints de VPC, load balancers, Route 53, politiques d'Elastic Beanstalk, EBS, EFS et S3, Athena et OpenSearch.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-networking-compute-cheat-sheet/`},{title:`Aide-mémoire SQS, SNS, EventBridge et Kinesis (DVA-C03)`,description:`Une page pour réviser la messagerie avant l'examen Developer Associate : quel service choisir, délais de SQS et groupes FIFO, calcul des shards Kinesis, Firehose, et workflows Standard ou Express.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-messaging-cheat-sheet/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-lambda-api-gateway-cheat-sheet/`,stepNumber:11,stepCount:67,stageNumber:2,stageTitle:`Des API serverless avec Lambda`,previous:{href:`/fr/learning-paths/aws-developer-associate/cors-explained/`,title:`Pourquoi CORS bloque votre fetch et comment le corriger`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-lambda-and-api-gateway-quiz/`,title:`Quiz AWS Lambda et API Gateway (DVA-C03)`}}]})})}));