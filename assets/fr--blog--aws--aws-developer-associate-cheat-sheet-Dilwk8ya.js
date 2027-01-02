import{j as e,t}from"./LoaderHider-BeSmDfr_.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CV0oEm_w.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Aide-mémoire AWS Developer Associate\xA0: tout l'examen (DVA-C03)`,description:`Tout l'examen AWS Developer Associate sur une page\xA0: les nombres à connaître par cœur, les paires que l'on confond, ce que veut dire chaque erreur, et le mot qui décide d'une réponse.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-developer-associate-cheat-sheet/`,html:`<p>Cette page est pour la veille de l&#39;examen. Si une ligne vous surprend, ouvrez l&#39;aide-mémoire de cette section.</p>
<h2 id="l-examen">L&#39;examen</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>L&#39;examen</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Questions</td>
<td>65, en 130 minutes</td>
</tr>
<tr>
<td>Pour réussir</td>
<td>720 sur 1\xA0000</td>
</tr>
<tr>
<td>Développement</td>
<td>30\xA0%</td>
</tr>
<tr>
<td>Sécurité</td>
<td>26\xA0%</td>
</tr>
<tr>
<td>Tests et déploiement</td>
<td>22\xA0%</td>
</tr>
<tr>
<td>Dépannage et optimisation</td>
<td>22\xA0%</td>
</tr>
</tbody></table>
</div>
<p>Une mauvaise réponse ne coûte rien\xA0: répondez à tout.</p>
<h2 id="le-mot-qui-decide">Le mot qui décide</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question dit</th>
<th>Choisissez</th>
</tr>
</thead>
<tbody><tr>
<td>Le moins de travail d&#39;exploitation</td>
<td>Le service managé</td>
</tr>
<tr>
<td>Le plus sûr</td>
<td>Un rôle, le moindre privilège, rien de stocké</td>
</tr>
<tr>
<td>Le plus rentable</td>
<td>Rien qui reste sans servir</td>
</tr>
<tr>
<td>Sans changer le code</td>
<td>Un réglage</td>
</tr>
<tr>
<td>Quasi temps réel</td>
<td>Quelques secondes suffisent\xA0: Firehose</td>
</tr>
<tr>
<td>Temps réel</td>
<td>Kinesis Data Streams</td>
</tr>
</tbody></table>
</div>
<h2 id="les-nombres-a-connaitre-par-c-ur">Les nombres à connaître par cœur</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Service</th>
<th>Nombre</th>
</tr>
</thead>
<tbody><tr>
<td>Lambda</td>
<td>15 min, 10\xA0240 Mo, 6 Mo en synchrone, 1\xA0000 exécutions simultanées</td>
</tr>
<tr>
<td>Package Lambda</td>
<td>250 Mo décompressé, ou une image de 10 Go</td>
</tr>
<tr>
<td>API Gateway (REST)</td>
<td>29 s par défaut</td>
</tr>
<tr>
<td>Élément DynamoDB</td>
<td>400 Ko</td>
</tr>
<tr>
<td>Unités DynamoDB</td>
<td>Lecture 4 Ko, écriture 1 Ko</td>
</tr>
<tr>
<td>Partition DynamoDB</td>
<td>3\xA0000 lectures et 1\xA0000 écritures par seconde</td>
</tr>
<tr>
<td>S3</td>
<td>5 Go en un seul <code>PUT</code>\xA0; multipart à partir de 100 Mo environ</td>
</tr>
<tr>
<td>SQS</td>
<td>14 jours, 10 messages par lot, 20 s de long polling</td>
</tr>
<tr>
<td>Shard Kinesis</td>
<td>Entrée\xA0: 1 Mo ou 1\xA0000 enregistrements par seconde. Sortie\xA0: 2 Mo</td>
</tr>
<tr>
<td>Step Functions</td>
<td>Standard 1 an, Express 5 minutes</td>
</tr>
<tr>
<td>KMS <code>Encrypt</code></td>
<td>4 Ko</td>
</tr>
<tr>
<td>Parameter Store / Secrets Manager</td>
<td>4 Ko / 64 Ko</td>
</tr>
</tbody></table>
</div>
<h2 id="les-paires-que-l-on-confond">Les paires que l&#39;on confond</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Ceci</th>
<th>Ou cela</th>
</tr>
</thead>
<tbody><tr>
<td><strong>SQS</strong>\xA0: un seul consommateur</td>
<td><strong>SNS</strong>\xA0: beaucoup de destinataires</td>
</tr>
<tr>
<td><strong>User pool</strong>\xA0: se connecter</td>
<td><strong>Identity pool</strong>\xA0: des clés AWS</td>
</tr>
<tr>
<td><strong>Secrets Manager</strong>\xA0: la rotation</td>
<td><strong>Parameter Store</strong>\xA0: le petit prix</td>
</tr>
<tr>
<td><strong>CloudWatch</strong>\xA0: comment ça va\xA0?</td>
<td><strong>CloudTrail</strong>\xA0: qui l&#39;a fait\xA0?</td>
</tr>
<tr>
<td><strong>Annotations</strong>\xA0: on peut les chercher</td>
<td><strong>Métadonnées</strong>\xA0: on ne peut pas</td>
</tr>
<tr>
<td><strong>Réservée</strong>\xA0: une limite</td>
<td><strong>Provisionnée</strong>\xA0: pas de cold start</td>
</tr>
<tr>
<td><strong>Read replica</strong>\xA0: la vitesse</td>
<td><strong>Multi-AZ</strong>\xA0: la disponibilité</td>
</tr>
<tr>
<td><strong>Query</strong>\xA0: une partition</td>
<td><strong>Scan</strong>\xA0: toute la table</td>
</tr>
<tr>
<td><strong>GSI</strong>\xA0: à tout moment</td>
<td><strong>LSI</strong>\xA0: seulement avec la table</td>
</tr>
<tr>
<td><strong>Rôle de tâche</strong>\xA0: votre code</td>
<td><strong>Rôle d&#39;exécution</strong>\xA0: démarre la tâche</td>
</tr>
<tr>
<td><strong><code>buildspec.yml</code></strong>\xA0: CodeBuild</td>
<td><strong><code>appspec.yml</code></strong>\xA0: CodeDeploy</td>
</tr>
<tr>
<td><strong>Canary</strong>\xA0: une petite part, puis tout</td>
<td><strong>Linear</strong>\xA0: des étapes égales</td>
</tr>
<tr>
<td><strong>Gateway endpoint</strong>\xA0: S3, DynamoDB</td>
<td><strong>Interface endpoint</strong>\xA0: les autres services</td>
</tr>
<tr>
<td><strong>Liveness</strong>\xA0: redémarrer</td>
<td><strong>Readiness</strong>\xA0: plus de trafic</td>
</tr>
<tr>
<td><strong>Bedrock</strong>\xA0: votre app</td>
<td><strong>Kiro</strong>\xA0: le développeur</td>
</tr>
</tbody></table>
</div>
<h2 id="les-reflexes">Les réflexes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Vous voyez</th>
<th>Pensez à</th>
</tr>
</thead>
<tbody><tr>
<td>Du throttling</td>
<td>Backoff exponentiel avec jitter</td>
</tr>
<tr>
<td>Traité deux fois</td>
<td>Idempotence, délai de visibilité</td>
</tr>
<tr>
<td>Trop de connexions à la base de données</td>
<td>RDS Proxy</td>
</tr>
<tr>
<td>Un timeout dans un VPC</td>
<td>Groupe de sécurité, NAT gateway, endpoint</td>
</tr>
<tr>
<td>Un objet chiffré est refusé</td>
<td><code>kms:Decrypt</code></td>
</tr>
<tr>
<td><code>502</code></td>
<td>Le code a planté, ou une mauvaise réponse</td>
</tr>
<tr>
<td><code>504</code></td>
<td>Trop lent\xA0: rendez-le asynchrone</td>
</tr>
<tr>
<td>Un échec sans aucune trace</td>
<td>Destination ou dead-letter queue</td>
</tr>
<tr>
<td>Un certificat CloudFront</td>
<td><code>us-east-1</code></td>
</tr>
<tr>
<td>Une mise en production tourne mal</td>
<td>Rollback, puis enquête</td>
</tr>
</tbody></table>
</div>
<h2 id="chaque-section-sur-une-page">Chaque section sur une page</h2>
<ul>
<li><a href="/fr/blog/aws/aws-iam-and-sdk-cheat-sheet/">AWS IAM et SDK</a></li>
<li><a href="/fr/blog/aws/aws-lambda-api-gateway-cheat-sheet/">Lambda et API Gateway</a></li>
<li><a href="/fr/blog/aws/aws-data-stores-cheat-sheet/">DynamoDB, S3 et cache</a></li>
<li><a href="/fr/blog/aws/aws-networking-compute-cheat-sheet/">Réseau et calcul</a></li>
<li><a href="/fr/blog/aws/aws-messaging-cheat-sheet/">SQS, SNS, EventBridge et Kinesis</a></li>
<li><a href="/fr/blog/aws/aws-ai-services-cheat-sheet/">Bedrock, AgentCore et Kiro</a></li>
<li><a href="/fr/blog/aws/aws-security-cheat-sheet/">Cognito, KMS et secrets</a></li>
<li><a href="/fr/blog/aws/aws-containers-sam-cheat-sheet/">Conteneurs, SAM et CloudFormation</a></li>
<li><a href="/fr/blog/aws/aws-cicd-cheat-sheet/">CI/CD et déploiements</a></li>
<li><a href="/fr/blog/aws/aws-troubleshooting-cheat-sheet/">Dépannage et optimisation</a></li>
</ul>
`,headings:[{id:`l-examen`,text:`L'examen`},{id:`le-mot-qui-decide`,text:`Le mot qui décide`},{id:`les-nombres-a-connaitre-par-c-ur`,text:`Les nombres à connaître par cœur`},{id:`les-paires-que-l-on-confond`,text:`Les paires que l'on confond`},{id:`les-reflexes`,text:`Les réflexes`},{id:`chaque-section-sur-une-page`,text:`Chaque section sur une page`}],parents:[],related:[{title:`Aide-mémoire CI/CD et déploiements AWS (DVA-C03)`,description:`Une page pour réviser le CI/CD avant l'examen Developer Associate\xA0: CodePipeline, CodeBuild et CodeDeploy, buildspec et appspec, stratégies de déploiement, alias Lambda, hooks et rollbacks.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-cicd-cheat-sheet/`},{title:`Aide-mémoire Cognito, KMS et secrets (DVA-C03)`,description:`Une page pour réviser la sécurité avant l'examen Developer Associate\xA0: user pools et identity pools de Cognito, chiffrement d'enveloppe, options de chiffrement de S3, Secrets Manager ou Parameter Store, et certificats.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-security-cheat-sheet/`},{title:`Aide-mémoire conteneurs, SAM et CloudFormation (DVA-C03)`,description:`Une page pour réviser les conteneurs, les modèles et les tests avant l'examen Developer Associate\xA0: ECR, les deux rôles d'ECS, Fargate, les probes, les fonctions et erreurs de CloudFormation, les commandes SAM et AppConfig.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-containers-sam-cheat-sheet/`},{title:`Aide-mémoire dépannage et optimisation AWS (DVA-C03)`,description:`Une page pour réviser le dépannage avant l'examen Developer Associate\xA0: quel outil répond à quelle question, les métriques à connaître, les codes d'erreur, les annotations X-Ray, la concurrence et la mémoire de Lambda.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-troubleshooting-cheat-sheet/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-developer-associate-cheat-sheet/`,stepNumber:66,stepCount:69,stageNumber:11,stageTitle:`Entraînement à l'examen`,previous:{href:`/fr/learning-paths/aws-developer-associate/aws-developer-associate-study-guide/`,title:`AWS Developer Associate (DVA-C03)\xA0: le guide de révision`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-developer-associate-practice-exam/`,title:`AWS Developer Associate (DVA-C03)\xA0: examen blanc`}}]})})}));