import{j as e,t}from"./LoaderHider-ByWmBirg.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BEuKJFa7.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Aide-mémoire DynamoDB, S3 et cache (DVA-C03)`,description:`Une page pour réviser le stockage des données avant l'examen Developer Associate : clés, index et calcul de capacité de DynamoDB, envois et classes de stockage de S3, DAX, ElastiCache, RDS et CloudFront.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-data-stores-cheat-sheet/`,html:`<p>DynamoDB est le stockage qui revient le plus à l&#39;examen, puis vient S3. Apprenez le calcul de capacité : ce sont des points sûrs.</p>
<h2 id="mots-cles-et-reponses">Mots-clés et réponses</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question dit</th>
<th>Pensez à</th>
</tr>
</thead>
<tbody><tr>
<td>Sans lire toute la table</td>
<td><code>Query</code>, avec un <strong>GSI</strong> si besoin</td>
</tr>
<tr>
<td>Du throttling, avec de la capacité en réserve</td>
<td>Une <strong>partition chaude</strong> : une meilleure clé</td>
</tr>
<tr>
<td>Deux utilisateurs s&#39;écrasent l&#39;un l&#39;autre</td>
<td>Une <strong>condition</strong> sur un attribut de version</td>
</tr>
<tr>
<td>Plusieurs éléments, tout ou rien</td>
<td><code>TransactWriteItems</code></td>
</tr>
<tr>
<td>Des sessions qui doivent expirer</td>
<td><strong>TTL</strong></td>
</tr>
<tr>
<td>Exécuter du code à chaque changement</td>
<td><strong>DynamoDB Streams</strong> et Lambda</td>
</tr>
<tr>
<td>Des microsecondes, peu de changements de code</td>
<td><strong>DAX</strong></td>
</tr>
<tr>
<td>Classement, sessions, compteurs</td>
<td><strong>ElastiCache</strong></td>
</tr>
<tr>
<td>Envoyer un fichier sans passer par le serveur</td>
<td>Une <strong>URL présignée</strong></td>
</tr>
<tr>
<td>De gros fichiers sur un mauvais réseau</td>
<td><strong>Multipart upload</strong></td>
</tr>
<tr>
<td>Une fréquence d&#39;accès inconnue</td>
<td><strong>Intelligent-Tiering</strong></td>
</tr>
<tr>
<td>Des objets supprimés par erreur</td>
<td><strong>Versioning</strong></td>
</tr>
<tr>
<td>Trop de connexions depuis Lambda</td>
<td><strong>RDS Proxy</strong></td>
</tr>
<tr>
<td>Des rapports ralentissent la base de données</td>
<td>Un <strong>read replica</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="calculer-la-capacite">Calculer la capacité</h2>
<p>Arrondissez chaque élément <strong>vers le haut</strong>, puis multipliez.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Opération</th>
<th>Une unité couvre</th>
</tr>
</thead>
<tbody><tr>
<td>Lecture à cohérence forte</td>
<td>4 Ko</td>
</tr>
<tr>
<td>Lecture à cohérence à terme</td>
<td>8 Ko (moitié prix)</td>
</tr>
<tr>
<td>Écriture</td>
<td>1 Ko</td>
</tr>
<tr>
<td>Transaction</td>
<td>Le double d&#39;unités</td>
</tr>
</tbody></table>
</div>
<p>Exemple : 100 lectures par seconde d&#39;éléments de 6 Ko. 6 Ko devient 8 Ko, donc 2 unités chacune : <strong>200</strong> en cohérence forte, <strong>100</strong> en cohérence à terme.</p>
<h2 id="gsi-ou-lsi">GSI ou LSI ?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>GSI</th>
<th>LSI</th>
</tr>
</thead>
<tbody><tr>
<td>Clé de partition</td>
<td>N&#39;importe quel attribut</td>
<td>Celle de la table</td>
</tr>
<tr>
<td>Quand</td>
<td>À tout moment</td>
<td><strong>Seulement avec la table</strong></td>
</tr>
<tr>
<td>Lectures à cohérence forte</td>
<td><strong>Non</strong></td>
<td>Oui</td>
</tr>
<tr>
<td>Capacité</td>
<td>La sienne</td>
<td>Celle de la table</td>
</tr>
<tr>
<td>Par table</td>
<td>20 par défaut</td>
<td>5</td>
</tr>
</tbody></table>
</div>
<p>Un GSI qui a trop peu de capacité d&#39;écriture limite aussi la <strong>table</strong>.</p>
<h2 id="dynamodb-en-chiffres">DynamoDB en chiffres</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Limite</th>
<th>Valeur</th>
</tr>
</thead>
<tbody><tr>
<td>Élément</td>
<td>400 Ko</td>
</tr>
<tr>
<td>Une partition</td>
<td>3 000 unités de lecture et 1 000 unités d&#39;écriture par seconde</td>
</tr>
<tr>
<td>Page de <code>Query</code> ou <code>Scan</code></td>
<td>1 Mo</td>
</tr>
<tr>
<td><code>BatchWriteItem</code></td>
<td>25 éléments, pas une transaction</td>
</tr>
<tr>
<td><code>TransactWriteItems</code></td>
<td>100 éléments</td>
</tr>
<tr>
<td>Streams</td>
<td>Gardés 24 heures</td>
</tr>
</tbody></table>
</div>
<h2 id="classes-de-stockage-s3">Classes de stockage S3</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Classe</th>
<th>Pour</th>
</tr>
</thead>
<tbody><tr>
<td>Standard</td>
<td>Les données lues souvent</td>
</tr>
<tr>
<td>Intelligent-Tiering</td>
<td>Un accès inconnu ou qui change</td>
</tr>
<tr>
<td>Standard-IA</td>
<td>Les données lues rarement, mais nécessaires tout de suite</td>
</tr>
<tr>
<td>One Zone-IA</td>
<td>Pareil, pour des données que vous pouvez reconstruire</td>
</tr>
<tr>
<td>Glacier Instant Retrieval</td>
<td>Les archives lues en millisecondes</td>
</tr>
<tr>
<td>Glacier Flexible Retrieval</td>
<td>Les archives lues en quelques minutes ou quelques heures</td>
</tr>
<tr>
<td>Glacier Deep Archive</td>
<td>La moins chère, lue en plusieurs heures</td>
</tr>
</tbody></table>
</div>
<p>Une <strong>règle de cycle de vie</strong> déplace et supprime les objets selon leur âge. Elle annule aussi les envois jamais terminés.</p>
<h2 id="ne-les-confondez-pas">Ne les confondez pas</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Ceci</th>
<th>Ou cela</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Read replica</strong> : la vitesse, avec un peu de retard</td>
<td><strong>Multi-AZ</strong> : la disponibilité</td>
</tr>
<tr>
<td><strong>Lazy loading</strong> : remplit après un miss, peut être périmé</td>
<td><strong>Write-through</strong> : toujours à jour, stocke des données inutilisées</td>
</tr>
<tr>
<td><strong>URL signée</strong> : un seul fichier</td>
<td><strong>Cookies signés</strong> : beaucoup de fichiers</td>
</tr>
<tr>
<td><strong>DAX</strong> : seulement DynamoDB</td>
<td><strong>ElastiCache</strong> : toutes les données</td>
</tr>
<tr>
<td><strong>Cache policy</strong> : ce qui entre dans la clé de cache</td>
<td><strong>Origin request policy</strong> : ce que reçoit l&#39;origine</td>
</tr>
</tbody></table>
</div>
<h2 id="les-pieges-de-derniere-minute">Les pièges de dernière minute</h2>
<ul>
<li>Une <code>FilterExpression</code> agit <strong>après</strong> la lecture : vous payez ce qu&#39;elle retire.</li>
<li>Le TTL est en <strong>secondes</strong> epoch, et la suppression peut prendre quelques jours.</li>
<li>Une URL présignée s&#39;arrête avec les <strong>identifiants</strong> qui l&#39;ont signée, même si elle devait durer plus longtemps.</li>
<li>Un envoi depuis un navigateur demande <strong>CORS</strong> sur le bucket.</li>
<li>Une fonction qui écrit dans le bucket qui la déclenche peut boucler sans fin.</li>
<li>Un certificat pour CloudFront doit être dans <code>us-east-1</code>.</li>
</ul>
`,headings:[{id:`mots-cles-et-reponses`,text:`Mots-clés et réponses`},{id:`calculer-la-capacite`,text:`Calculer la capacité`},{id:`gsi-ou-lsi`,text:`GSI ou LSI ?`},{id:`dynamodb-en-chiffres`,text:`DynamoDB en chiffres`},{id:`classes-de-stockage-s3`,text:`Classes de stockage S3`},{id:`ne-les-confondez-pas`,text:`Ne les confondez pas`},{id:`les-pieges-de-derniere-minute`,text:`Les pièges de dernière minute`}],parents:[],related:[{title:`Aide-mémoire réseau et calcul AWS (DVA-C03)`,description:`Une page pour réviser le réseau, le calcul, le stockage et l'analyse de données avant l'examen Developer Associate : endpoints de VPC, load balancers, Route 53, politiques d'Elastic Beanstalk, EBS, EFS et S3, Athena et OpenSearch.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-networking-compute-cheat-sheet/`},{title:`Aide-mémoire SQS, SNS, EventBridge et Kinesis (DVA-C03)`,description:`Une page pour réviser la messagerie avant l'examen Developer Associate : quel service choisir, délais de SQS et groupes FIFO, calcul des shards Kinesis, Firehose, et workflows Standard ou Express.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-messaging-cheat-sheet/`},{title:`Amazon API Gateway expliqué\xA0: API REST, HTTP et WebSocket`,description:`Choisir entre les API REST, HTTP et WebSocket, les relier à Lambda, utiliser les stages et leurs variables, les protéger avec des authorizers et le throttling, mettre les réponses en cache, et corriger les erreurs CORS, 502 et 504.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/amazon-api-gateway-explained/`},{title:`Amazon Bedrock AgentCore expliqué\xA0: exécuter des agents IA en production`,description:`Ce qu'Amazon Bedrock AgentCore apporte à un développeur\xA0: Runtime, Memory, Gateway, Identity, Policy et Observability, comment déployer un agent, et quand un simple appel à Bedrock ou Step Functions suffit.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/amazon-bedrock-agentcore-explained/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-data-stores-cheat-sheet/`,stepNumber:18,stepCount:69,stageNumber:3,stageTitle:`Le stockage des données`,previous:{href:`/fr/learning-paths/aws-developer-associate/aws-caching-and-relational-databases/`,title:`RDS, ElastiCache, DAX et CloudFront\xA0: données et cache sur AWS`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-data-stores-quiz/`,title:`Quiz AWS\xA0: stockage et bases de données (DVA-C03)`}}]})})}));