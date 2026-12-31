import{j as e,t}from"./LoaderHider-2tAVcjwp.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-CdJxj3hM.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Aide-mémoire Bedrock, AgentCore et Kiro (DVA-C03)`,description:`Une page pour réviser les services d'IA de l'examen Developer Associate\xA0: lequel choisir, les API et les erreurs de Bedrock, Guardrails, l'injection de prompt, les parties d'AgentCore, et Kiro.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-ai-services-cheat-sheet/`,html:`<p>Ces services sont nouveaux dans DVA-C03. Vous n&#39;entraînez pas de modèles\xA0: vous choisissez le bon service, vous l&#39;appelez bien, et vous le sécurisez.</p>
<h2 id="quel-service">Quel service\xA0?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Le besoin</th>
<th>Pensez à</th>
</tr>
</thead>
<tbody><tr>
<td>Ajouter de l&#39;IA à <strong>votre application</strong></td>
<td><strong>Amazon Bedrock</strong></td>
</tr>
<tr>
<td>Exécuter un <strong>agent</strong> en production</td>
<td><strong>Bedrock AgentCore</strong></td>
</tr>
<tr>
<td>Aider le <strong>développeur</strong></td>
<td><strong>Kiro</strong></td>
</tr>
<tr>
<td>Aider les <strong>employés</strong>, avec des tableaux de bord</td>
<td><strong>Amazon Quick</strong></td>
</tr>
<tr>
<td>Des étapes connues d&#39;avance</td>
<td><strong>Step Functions</strong>, pas un agent</td>
</tr>
<tr>
<td>Le texte et les champs d&#39;un formulaire scanné</td>
<td><strong>Textract</strong></td>
</tr>
<tr>
<td>Les sentiments ou les noms dans un texte</td>
<td><strong>Comprehend</strong></td>
</tr>
<tr>
<td>Ce qu&#39;il y a sur une image</td>
<td><strong>Rekognition</strong></td>
</tr>
<tr>
<td>De la voix au texte, du texte à la voix</td>
<td><strong>Transcribe</strong>, <strong>Polly</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="bedrock-mots-cles-et-reponses">Bedrock\xA0: mots-clés et réponses</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question dit</th>
<th>Pensez à</th>
</tr>
</thead>
<tbody><tr>
<td>Changer de modèle avec peu de code</td>
<td><code>Converse</code></td>
</tr>
<tr>
<td>Les premiers mots arrivent trop tard</td>
<td><code>ConverseStream</code></td>
</tr>
<tr>
<td>Des réponses tirées des documents de l&#39;entreprise</td>
<td>Une <strong>base de connaissances</strong> (knowledge base)</td>
</tr>
<tr>
<td>Les nouveaux documents sont ignorés</td>
<td>Lancer une <strong>synchronisation</strong></td>
</tr>
<tr>
<td>Des milliers de prompts, sans urgence, à bas coût</td>
<td>L&#39;<strong>inférence par lots</strong> (batch inference)</td>
</tr>
<tr>
<td>Le même long texte commence chaque prompt</td>
<td>Le <strong>cache de prompt</strong> (prompt caching)</td>
</tr>
<tr>
<td>Le modèle a besoin de données à jour</td>
<td>L&#39;<strong>appel d&#39;outils</strong>\xA0: votre code exécute l&#39;outil</td>
</tr>
<tr>
<td>Plus de capacité aux heures chargées</td>
<td>Un <strong>profil d&#39;inférence</strong> (inference profile)</td>
</tr>
<tr>
<td>Les données doivent rester dans l&#39;UE</td>
<td>Un profil d&#39;inférence <strong>géographique</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="converse-ou-invokemodel">Converse ou InvokeModel\xA0?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th><code>Converse</code></th>
<th><code>InvokeModel</code></th>
</tr>
</thead>
<tbody><tr>
<td>Format</td>
<td>Le même pour tous les modèles de chat</td>
<td>Chaque modèle a le sien</td>
</tr>
<tr>
<td>Pour</td>
<td>Chat, résumés, outils</td>
<td>Embeddings, images, options spéciales</td>
</tr>
<tr>
<td>Action IAM</td>
<td><code>bedrock:InvokeModel</code></td>
<td><code>bedrock:InvokeModel</code></td>
</tr>
<tr>
<td>Le streaming demande</td>
<td><code>bedrock:InvokeModelWithResponseStream</code></td>
<td>La même</td>
</tr>
</tbody></table>
</div>
<div data-table-scroll><table>
<thead>
<tr>
<th>Appel à la base de connaissances</th>
<th>Donne</th>
</tr>
</thead>
<tbody><tr>
<td><code>Retrieve</code></td>
<td>Seulement les passages</td>
</tr>
<tr>
<td><code>RetrieveAndGenerate</code></td>
<td>Une réponse, avec citations</td>
</tr>
</tbody></table>
</div>
<h2 id="lire-l-erreur">Lire l&#39;erreur</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Erreur</th>
<th>Que faire</th>
</tr>
</thead>
<tbody><tr>
<td><code>ThrottlingException</code></td>
<td>Backoff avec jitter, puis un profil ou un quota plus élevé</td>
</tr>
<tr>
<td><code>AccessDeniedException</code></td>
<td>Vérifier l&#39;action <strong>et</strong> l&#39;ARN du modèle</td>
</tr>
<tr>
<td><code>ValidationException</code></td>
<td>Corriger la requête, ou raccourcir le texte</td>
</tr>
<tr>
<td><code>ModelTimeoutException</code></td>
<td>Une réponse plus courte, ou le streaming</td>
</tr>
<tr>
<td>Lambda s&#39;arrête après 3\xA0s</td>
<td>Augmenter le timeout de la fonction</td>
</tr>
</tbody></table>
</div>
<p>Les quotas comptent les <strong>tokens</strong> par minute, pas seulement les requêtes.</p>
<h2 id="rester-en-securite">Rester en sécurité</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Le risque</th>
<th>La protection</th>
</tr>
</thead>
<tbody><tr>
<td>Des données personnelles dans les réponses</td>
<td>Guardrails\xA0: <strong>filtres d&#39;informations sensibles</strong></td>
</tr>
<tr>
<td>Un sujet à éviter</td>
<td>Guardrails\xA0: <strong>sujets interdits</strong> (denied topics)</td>
</tr>
<tr>
<td>Haine, violence, attaques par prompt</td>
<td>Guardrails\xA0: <strong>filtres de contenu</strong></td>
</tr>
<tr>
<td>Des réponses que les documents ne confirment pas</td>
<td>Guardrails\xA0: <strong>contextual grounding</strong> (ancrage)</td>
</tr>
<tr>
<td>Du trafic sur l&#39;internet public</td>
<td>Un <strong>endpoint de VPC de type interface</strong></td>
</tr>
<tr>
<td>N&#39;importe quel modèle peut être appelé</td>
<td>IAM sur les <strong>ARN exacts des modèles</strong></td>
</tr>
<tr>
<td>Un utilisateur piège le bot</td>
<td>Vérifier les droits <strong>dans votre code</strong>, jamais dans le prompt</td>
</tr>
<tr>
<td>Un agent qui peut payer ou supprimer</td>
<td>Le moindre privilège et une <strong>approbation humaine</strong></td>
</tr>
<tr>
<td>Des données personnelles dans les logs</td>
<td>Une data protection policy, une clé KMS, une durée de conservation</td>
</tr>
</tbody></table>
</div>
<h2 id="les-parties-d-agentcore">Les parties d&#39;AgentCore</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Partie</th>
<th>Ce qu&#39;elle fait</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Runtime</strong></td>
<td>Exécute l&#39;agent, une machine isolée par session</td>
</tr>
<tr>
<td><strong>Memory</strong></td>
<td>Court terme\xA0: la conversation. Long terme\xA0: l&#39;utilisateur</td>
</tr>
<tr>
<td><strong>Gateway</strong></td>
<td>Transforme des fonctions Lambda et des API en outils</td>
</tr>
<tr>
<td><strong>Identity</strong></td>
<td>Qui peut appeler, et l&#39;accès aux services externes</td>
</tr>
<tr>
<td><strong>Policy</strong></td>
<td>Des règles sur les appels d&#39;outils, vérifiées hors du modèle</td>
</tr>
<tr>
<td><strong>Observability</strong></td>
<td>Les traces de chaque étape, dans CloudWatch</td>
</tr>
</tbody></table>
</div>
<p>Une session dure jusqu&#39;à 8\xA0heures par défaut. Elle prend fin après 15\xA0minutes sans appel.</p>
<h2 id="kiro">Kiro</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question dit</th>
<th>Pensez à</th>
</tr>
</thead>
<tbody><tr>
<td>Des exigences et une conception à relire d&#39;abord</td>
<td>Une <strong>spec</strong></td>
</tr>
<tr>
<td>Tout le code généré suit les règles de l&#39;équipe</td>
<td>Des <strong>fichiers de steering</strong> dans <code>.kiro/steering/</code></td>
</tr>
<tr>
<td>Faire quelque chose à chaque enregistrement d&#39;un fichier</td>
<td>Un <strong>hook</strong></td>
</tr>
<tr>
<td>Donner un outil ou une documentation à l&#39;assistant</td>
<td>Un <strong>serveur MCP</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="les-pieges-de-derniere-minute">Les pièges de dernière minute</h2>
<ul>
<li>Le modèle ne se souvient de <strong>rien</strong> entre deux appels. Renvoyez les messages.</li>
<li>Bedrock n&#39;utilise pas vos prompts pour entraîner ses modèles de base.</li>
<li>Le log des appels aux modèles (model invocation logging) est <strong>désactivé</strong> par défaut.</li>
<li>Le code généré a toujours besoin d&#39;une <strong>relecture et de tests</strong>.</li>
<li>N&#39;appelez jamais un modèle depuis le navigateur avec des clés.</li>
</ul>
`,headings:[{id:`quel-service`,text:`Quel service\xA0?`},{id:`bedrock-mots-cles-et-reponses`,text:`Bedrock\xA0: mots-clés et réponses`},{id:`converse-ou-invokemodel`,text:`Converse ou InvokeModel\xA0?`},{id:`lire-l-erreur`,text:`Lire l'erreur`},{id:`rester-en-securite`,text:`Rester en sécurité`},{id:`les-parties-d-agentcore`,text:`Les parties d'AgentCore`},{id:`kiro`,text:`Kiro`},{id:`les-pieges-de-derniere-minute`,text:`Les pièges de dernière minute`}],parents:[],related:[{title:`Aide-mémoire DynamoDB, S3 et cache (DVA-C03)`,description:`Une page pour réviser le stockage des données avant l'examen Developer Associate : clés, index et calcul de capacité de DynamoDB, envois et classes de stockage de S3, DAX, ElastiCache, RDS et CloudFront.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-data-stores-cheat-sheet/`},{title:`Aide-mémoire réseau et calcul AWS (DVA-C03)`,description:`Une page pour réviser le réseau, le calcul, le stockage et l'analyse de données avant l'examen Developer Associate : endpoints de VPC, load balancers, Route 53, politiques d'Elastic Beanstalk, EBS, EFS et S3, Athena et OpenSearch.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-networking-compute-cheat-sheet/`},{title:`Aide-mémoire SQS, SNS, EventBridge et Kinesis (DVA-C03)`,description:`Une page pour réviser la messagerie avant l'examen Developer Associate : quel service choisir, délais de SQS et groupes FIFO, calcul des shards Kinesis, Firehose, et workflows Standard ou Express.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-messaging-cheat-sheet/`},{title:`Amazon API Gateway expliqué\xA0: API REST, HTTP et WebSocket`,description:`Choisir entre les API REST, HTTP et WebSocket, les relier à Lambda, utiliser les stages et leurs variables, les protéger avec des authorizers et le throttling, mettre les réponses en cache, et corriger les erreurs CORS, 502 et 504.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/amazon-api-gateway-explained/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-ai-services-cheat-sheet/`,stepNumber:37,stepCount:67,stageNumber:6,stageTitle:`Les services d'IA\xA0: Bedrock, AgentCore et Kiro`,previous:{href:`/fr/learning-paths/aws-developer-associate/ai-assisted-development-on-aws/`,title:`Développer avec l'IA sur AWS\xA0: code, tests, pipelines et dépannage`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-ai-services-quiz/`,title:`Quiz AWS\xA0: services d'IA et Kiro (DVA-C03)`}}]})})}));