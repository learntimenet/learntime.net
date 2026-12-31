import{j as e,t}from"./LoaderHider-DS4ODcnK.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DQ67kn3a.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Aide-mémoire SQS, SNS, EventBridge et Kinesis (DVA-C03)`,description:`Une page pour réviser la messagerie avant l'examen Developer Associate : quel service choisir, délais de SQS et groupes FIFO, calcul des shards Kinesis, Firehose, et workflows Standard ou Express.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-messaging-cheat-sheet/`,html:`<p>La plupart des questions demandent une seule chose : quel service ? Trouvez le mot qui décide.</p>
<h2 id="mots-cles-et-reponses">Mots-clés et réponses</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question dit</th>
<th>Pensez à</th>
</tr>
</thead>
<tbody><tr>
<td>Découpler, absorber un pic</td>
<td><strong>SQS</strong></td>
</tr>
<tr>
<td>Un message, beaucoup de destinataires</td>
<td><strong>SNS</strong>, avec une file SQS pour chacun</td>
</tr>
<tr>
<td>Réagir à un événement AWS, router selon le contenu</td>
<td><strong>EventBridge</strong></td>
</tr>
<tr>
<td>Temps réel, dans l&#39;ordre, relecture</td>
<td><strong>Kinesis Data Streams</strong></td>
</tr>
<tr>
<td>Charger un stream dans S3, sans code</td>
<td><strong>Data Firehose</strong></td>
</tr>
<tr>
<td>Vous utilisez déjà Kafka</td>
<td><strong>Amazon MSK</strong></td>
</tr>
<tr>
<td>Des étapes, de nouvelles tentatives, une approbation</td>
<td><strong>Step Functions</strong></td>
</tr>
<tr>
<td>Une tâche à heure fixe</td>
<td><strong>EventBridge Scheduler</strong></td>
</tr>
<tr>
<td>Rejouer les événements de la semaine dernière</td>
<td>Une <strong>archive</strong> EventBridge</td>
</tr>
</tbody></table>
</div>
<h2 id="sqs-sns-ou-eventbridge">SQS, SNS ou EventBridge ?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>SQS</th>
<th>SNS</th>
<th>EventBridge</th>
</tr>
</thead>
<tbody><tr>
<td>C&#39;est</td>
<td>Une file</td>
<td>Un mégaphone</td>
<td>Un routeur</td>
</tr>
<tr>
<td>Livraison</td>
<td>Les consommateurs tirent</td>
<td>Push</td>
<td>Push</td>
</tr>
<tr>
<td>Garde les messages</td>
<td>Jusqu&#39;à 14 jours</td>
<td>Non</td>
<td>Seulement avec une archive</td>
</tr>
<tr>
<td>Filtres</td>
<td>Non</td>
<td>Oui, par abonnement</td>
<td>Oui, sur n&#39;importe quelle partie</td>
</tr>
</tbody></table>
</div>
<h2 id="sqs-symptome-et-remede">SQS : symptôme et remède</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptôme</th>
<th>Remède</th>
</tr>
</thead>
<tbody><tr>
<td>Traité deux fois, le travail est lent</td>
<td>Un <strong>délai de visibilité</strong> plus long</td>
</tr>
<tr>
<td>Traité deux fois, parfois</td>
<td>Rendre le worker <strong>idempotent</strong></td>
</tr>
<tr>
<td>Un mauvais message revient pendant des jours</td>
<td>Une <strong>dead-letter queue</strong> avec <code>maxReceiveCount</code></td>
</tr>
<tr>
<td>Beaucoup de réponses vides</td>
<td>Le <strong>long polling</strong> : <code>WaitTimeSeconds</code> jusqu&#39;à 20</td>
</tr>
<tr>
<td>Récupérer les messages après un bug corrigé</td>
<td>Un <strong>redrive</strong> depuis la DLQ</td>
</tr>
<tr>
<td>La file FIFO est lente</td>
<td>Plus de <strong>message group ID</strong> différents</td>
</tr>
<tr>
<td>Le payload est trop gros</td>
<td>Le mettre dans S3, et envoyer sa clé</td>
</tr>
</tbody></table>
</div>
<h2 id="sqs-en-chiffres">SQS en chiffres</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Réglage</th>
<th>Valeur</th>
</tr>
</thead>
<tbody><tr>
<td>Délai de visibilité</td>
<td>30 s par défaut, 12 h au plus</td>
</tr>
<tr>
<td>Conservation</td>
<td>4 jours par défaut, <strong>14 jours</strong> au plus</td>
</tr>
<tr>
<td>Delay queue</td>
<td>15 min au plus</td>
</tr>
<tr>
<td>Lot</td>
<td>10 messages</td>
</tr>
<tr>
<td>Taille d&#39;un message</td>
<td>1 Mio (256 Ko jusqu&#39;en 2025)</td>
</tr>
<tr>
<td>FIFO</td>
<td>300 appels par seconde, 3 000 messages avec des lots</td>
</tr>
<tr>
<td>Doublons en FIFO</td>
<td>Retirés pendant 5 min</td>
</tr>
</tbody></table>
</div>
<h2 id="kinesis-combien-de-shards">Kinesis : combien de shards ?</h2>
<p>Un shard accepte en entrée <strong>1 Mo ou 1 000 enregistrements</strong> par seconde, et donne en sortie <strong>2 Mo</strong> par seconde.</p>
<p>Comptez des deux façons, et prenez le plus grand résultat. 3 000 enregistrements par seconde de 0,5 Ko : 1,5 Mo demande 2 shards, 3 000 enregistrements en demandent <strong>3</strong>. Réponse : 3.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptôme</th>
<th>Remède</th>
</tr>
</thead>
<tbody><tr>
<td>Un seul shard subit du throttling</td>
<td>Une meilleure <strong>clé de partition</strong></td>
</tr>
<tr>
<td>Plusieurs consommateurs sont lents</td>
<td><strong>Enhanced fan-out</strong></td>
</tr>
<tr>
<td><code>IteratorAge</code> augmente</td>
<td>Plus de shards, ou un consommateur plus rapide</td>
</tr>
<tr>
<td>La capacité est difficile à prévoir</td>
<td>Le mode <strong>à la demande</strong> (on-demand)</td>
</tr>
</tbody></table>
</div>
<p>Les enregistrements restent 24 heures par défaut, et jusqu&#39;à 365 jours.</p>
<h2 id="workflow-standard-ou-express">Workflow Standard ou Express ?</h2>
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
<td><strong>1 an</strong></td>
<td><strong>5 minutes</strong></td>
</tr>
<tr>
<td>Chaque étape s&#39;exécute</td>
<td>Exactement une fois</td>
<td>Au moins une fois (asynchrone)</td>
</tr>
<tr>
<td>Prix</td>
<td>Par transition</td>
<td>Par exécution, durée et mémoire</td>
</tr>
<tr>
<td>Pour</td>
<td>Commandes, approbations</td>
<td>Beaucoup d&#39;événements courts</td>
</tr>
</tbody></table>
</div>
<div data-table-scroll><table>
<thead>
<tr>
<th>Besoin</th>
<th>Utilisez</th>
</tr>
</thead>
<tbody><tr>
<td>Attendre une personne</td>
<td><code>.waitForTaskToken</code></td>
</tr>
<tr>
<td>Attendre la fin d&#39;un travail</td>
<td><code>.sync</code></td>
</tr>
<tr>
<td>Une erreur passagère</td>
<td><code>Retry</code></td>
</tr>
<tr>
<td>Annuler les étapes précédentes</td>
<td><code>Catch</code>, puis des étapes de compensation</td>
</tr>
<tr>
<td>Les mêmes étapes pour une liste</td>
<td><code>Map</code></td>
</tr>
</tbody></table>
</div>
<h2 id="les-pieges-de-derniere-minute">Les pièges de dernière minute</h2>
<ul>
<li>Chaque file derrière SNS a besoin d&#39;une <strong>politique de ressource</strong> qui autorise le topic.</li>
<li>Le nom d&#39;une file FIFO finit par <strong><code>.fifo</code></strong>.</li>
<li>Firehose est en <strong>quasi</strong> temps réel, et ne peut pas relire.</li>
<li>Avoir plus de workers KCL que de shards ne sert à rien.</li>
<li>Lambda reçoit les données Kinesis en <strong>Base64</strong>.</li>
</ul>
`,headings:[{id:`mots-cles-et-reponses`,text:`Mots-clés et réponses`},{id:`sqs-sns-ou-eventbridge`,text:`SQS, SNS ou EventBridge ?`},{id:`sqs-symptome-et-remede`,text:`SQS : symptôme et remède`},{id:`sqs-en-chiffres`,text:`SQS en chiffres`},{id:`kinesis-combien-de-shards`,text:`Kinesis : combien de shards ?`},{id:`workflow-standard-ou-express`,text:`Workflow Standard ou Express ?`},{id:`les-pieges-de-derniere-minute`,text:`Les pièges de dernière minute`}],parents:[],related:[{title:`Amazon API Gateway expliqué\xA0: API REST, HTTP et WebSocket`,description:`Choisir entre les API REST, HTTP et WebSocket, les relier à Lambda, utiliser les stages et leurs variables, les protéger avec des authorizers et le throttling, mettre les réponses en cache, et corriger les erreurs CORS, 502 et 504.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/amazon-api-gateway-explained/`},{title:`Amazon Bedrock AgentCore expliqué\xA0: exécuter des agents IA en production`,description:`Ce qu'Amazon Bedrock AgentCore apporte à un développeur\xA0: Runtime, Memory, Gateway, Identity, Policy et Observability, comment déployer un agent, et quand un simple appel à Bedrock ou Step Functions suffit.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/amazon-bedrock-agentcore-explained/`},{title:`Amazon Bedrock pour les développeurs\xA0: Converse, streaming, outils et bases de connaissances`,description:`Appeler des modèles d'IA depuis votre code avec Amazon Bedrock\xA0: l'API Converse, le streaming, l'appel d'outils, les bases de connaissances, les erreurs de throttling, les profils d'inférence, le cache et le coût, avec des schémas et des conseils pour l'examen.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/amazon-bedrock-for-developers/`},{title:`Amazon DynamoDB pour les développeurs\xA0: clés, index, requêtes et capacité`,description:`Concevez des clés DynamoDB qui répartissent la charge, choisissez entre GSI et LSI, utilisez Query plutôt que Scan, calculez la capacité de lecture et d'écriture, et servez-vous des écritures conditionnelles, des transactions, du TTL et des streams, avec des schémas.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/amazon-dynamodb-for-developers/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-messaging-cheat-sheet/`,stepNumber:30,stepCount:67,stageNumber:5,stageTitle:`Messagerie et applications pilotées par les événements`,previous:{href:`/fr/learning-paths/aws-developer-associate/idempotent-order-api/`,title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-messaging-quiz/`,title:`Quiz AWS\xA0: messagerie et événements (DVA-C03)`}}]})})}));