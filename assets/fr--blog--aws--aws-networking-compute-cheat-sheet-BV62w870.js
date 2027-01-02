import{j as e,t}from"./LoaderHider-BTANuO5-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-h1jpwUev.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Aide-mémoire réseau et calcul AWS (DVA-C03)`,description:`Une page pour réviser le réseau, le calcul, le stockage et l'analyse de données avant l'examen Developer Associate : endpoints de VPC, load balancers, Route 53, politiques d'Elastic Beanstalk, EBS, EFS et S3, Athena et OpenSearch.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-networking-compute-cheat-sheet/`,html:`<p>Vous ne concevez pas de réseaux dans cet examen. Vous devez savoir quelle pièce bloque une requête, et quel service répond à un besoin.</p>
<h2 id="mots-cles-et-reponses">Mots-clés et réponses</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question dit</th>
<th>Pensez à</th>
</tr>
</thead>
<tbody><tr>
<td>D&#39;un sous-réseau privé vers Internet</td>
<td>Une <strong>NAT gateway</strong></td>
</tr>
<tr>
<td>D&#39;un sous-réseau privé vers S3 ou DynamoDB, au coût le plus bas</td>
<td>Un <strong>gateway endpoint</strong> (gratuit)</td>
</tr>
<tr>
<td>Un accès privé à un autre service AWS</td>
<td>Un <strong>interface endpoint</strong> (PrivateLink)</td>
</tr>
<tr>
<td><code>/api</code> et <code>/images</code> vers des services différents</td>
<td>Un <strong>Application</strong> Load Balancer</td>
</tr>
<tr>
<td>Une seule adresse IP fixe</td>
<td>Un <strong>Network</strong> Load Balancer</td>
</tr>
<tr>
<td>Trop de requêtes depuis quelques adresses</td>
<td>Une <strong>rate-based rule</strong> de WAF</td>
</tr>
<tr>
<td>Faire pointer <code>example.com</code> vers CloudFront</td>
<td>Un enregistrement <strong>alias</strong></td>
</tr>
<tr>
<td>5 % des utilisateurs vers la nouvelle version, avec le DNS</td>
<td>Le routage <strong>weighted</strong></td>
</tr>
<tr>
<td>Une application web avec peu de configuration</td>
<td><strong>Elastic Beanstalk</strong></td>
</tr>
<tr>
<td>Un site React depuis Git</td>
<td><strong>Amplify</strong> Hosting</td>
</tr>
<tr>
<td><code>Unable to locate credentials</code> sur EC2</td>
<td>Un <strong>profil d&#39;instance</strong></td>
</tr>
<tr>
<td>Plusieurs instances partagent des fichiers</td>
<td><strong>EFS</strong></td>
</tr>
<tr>
<td>Du SQL sur des fichiers dans S3</td>
<td><strong>Athena</strong></td>
</tr>
<tr>
<td>Chercher des mots dans un texte</td>
<td><strong>OpenSearch</strong></td>
</tr>
<tr>
<td>Des tableaux de bord pour les managers</td>
<td><strong>Amazon Quick</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="timeout-ou-accessdenied">Timeout ou AccessDenied ?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Vous voyez</th>
<th>Regardez</th>
</tr>
</thead>
<tbody><tr>
<td>L&#39;appel reste bloqué, puis un timeout</td>
<td>Le <strong>réseau</strong> : groupe de sécurité, route, NAT</td>
</tr>
<tr>
<td><code>AccessDenied</code>, tout de suite</td>
<td><strong>IAM</strong> : le réseau fonctionne</td>
</tr>
</tbody></table>
</div>
<h2 id="groupe-de-securite-ou-network-acl">Groupe de sécurité ou network ACL ?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Groupe de sécurité</th>
<th>Network ACL</th>
</tr>
</thead>
<tbody><tr>
<td>Protège</td>
<td>Une ressource</td>
<td>Tout un sous-réseau</td>
</tr>
<tr>
<td>Règles</td>
<td>Autoriser seulement</td>
<td>Autoriser et refuser</td>
</tr>
<tr>
<td>Réponses</td>
<td>Passent automatiquement (<strong>stateful</strong>)</td>
<td>Demandent une règle (<strong>stateless</strong>)</td>
</tr>
</tbody></table>
</div>
<h2 id="erreurs-du-load-balancer">Erreurs du load balancer</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Statut</th>
<th>Ce qu&#39;il veut dire</th>
</tr>
</thead>
<tbody><tr>
<td><code>502</code></td>
<td>L&#39;application a fermé la connexion, ou a mal répondu</td>
</tr>
<tr>
<td><code>503</code></td>
<td>Aucune cible, ou plus de capacité</td>
</tr>
<tr>
<td><code>504</code></td>
<td>L&#39;application est trop lente, ou injoignable</td>
</tr>
</tbody></table>
</div>
<p>L&#39;adresse de l&#39;utilisateur est dans l&#39;en-tête <strong><code>X-Forwarded-For</code></strong>.</p>
<h2 id="route-53">Route 53</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Politique</th>
<th>Usage</th>
</tr>
</thead>
<tbody><tr>
<td>Weighted</td>
<td>Répartir le trafic</td>
</tr>
<tr>
<td>Latency</td>
<td>La région la plus rapide pour chaque utilisateur</td>
</tr>
<tr>
<td>Failover</td>
<td>Un secours quand le health check échoue</td>
</tr>
<tr>
<td>Geolocation</td>
<td>Le pays de l&#39;utilisateur</td>
</tr>
</tbody></table>
</div>
<h2 id="deploiements-elastic-beanstalk">Déploiements Elastic Beanstalk</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Politique</th>
<th>Capacité</th>
<th>Coût en plus</th>
</tr>
</thead>
<tbody><tr>
<td>All at once</td>
<td><strong>Aucune</strong> pendant un moment</td>
<td>Non</td>
</tr>
<tr>
<td>Rolling</td>
<td>Réduite</td>
<td>Non</td>
</tr>
<tr>
<td>Rolling with additional batch</td>
<td><strong>Complète</strong></td>
<td>Un peu</td>
</tr>
<tr>
<td>Immutable</td>
<td>Complète, le <strong>retour en arrière le plus sûr</strong></td>
<td>Le double, un moment</td>
</tr>
<tr>
<td>Traffic splitting</td>
<td>Complète, d&#39;abord pour certains utilisateurs</td>
<td>Le double, un moment</td>
</tr>
</tbody></table>
</div>
<p>Pour un <strong>blue/green</strong>, copiez l&#39;environnement, puis <strong>échangez les URL</strong> (swap). Les réglages vont dans <code>.ebextensions/</code>.</p>
<h2 id="ebs-efs-ou-s3">EBS, EFS ou S3 ?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>EBS</th>
<th>EFS</th>
<th>S3</th>
</tr>
</thead>
<tbody><tr>
<td>Ce que c&#39;est</td>
<td>Un disque</td>
<td>Un dossier partagé</td>
<td>Des objets derrière une API</td>
</tr>
<tr>
<td>Qui</td>
<td>Une instance, <strong>une zone</strong></td>
<td>Beaucoup de clients, plusieurs zones</td>
<td>Tout ce qui peut l&#39;appeler</td>
</tr>
<tr>
<td>Pour</td>
<td>Un disque système, une base de données</td>
<td>Des fichiers partagés, aussi pour Lambda</td>
<td>Images, sauvegardes, données</td>
</tr>
</tbody></table>
</div>
<h2 id="athena-coute-trop-cher">Athena coûte trop cher ?</h2>
<ol>
<li><strong>Partitionnez</strong> les fichiers, par exemple par jour.</li>
<li>Utilisez <strong>Parquet</strong>.</li>
<li>Compressez, et évitez les milliers de fichiers minuscules.</li>
</ol>
<h2 id="les-pieges-de-derniere-minute">Les pièges de dernière minute</h2>
<ul>
<li>Une fonction Lambda dans un sous-réseau <strong>public</strong> n&#39;a toujours pas accès à Internet.</li>
<li>WAF ne peut pas être attaché à un Network Load Balancer.</li>
<li>Les <strong>user data</strong> ne s&#39;exécutent qu&#39;au premier démarrage.</li>
<li>Un disque d&#39;<strong>instance store</strong> est perdu quand l&#39;instance s&#39;arrête.</li>
<li>Gardez la base de données de production <strong>hors</strong> de l&#39;environnement Beanstalk.</li>
<li>Adaptez le nombre de workers aux <strong>messages par instance</strong>, pas au CPU.</li>
</ul>
`,headings:[{id:`mots-cles-et-reponses`,text:`Mots-clés et réponses`},{id:`timeout-ou-accessdenied`,text:`Timeout ou AccessDenied ?`},{id:`groupe-de-securite-ou-network-acl`,text:`Groupe de sécurité ou network ACL ?`},{id:`erreurs-du-load-balancer`,text:`Erreurs du load balancer`},{id:`route-53`,text:`Route 53`},{id:`deploiements-elastic-beanstalk`,text:`Déploiements Elastic Beanstalk`},{id:`ebs-efs-ou-s3`,text:`EBS, EFS ou S3 ?`},{id:`athena-coute-trop-cher`,text:`Athena coûte trop cher ?`},{id:`les-pieges-de-derniere-minute`,text:`Les pièges de dernière minute`}],parents:[],related:[{title:`Aide-mémoire SQS, SNS, EventBridge et Kinesis (DVA-C03)`,description:`Une page pour réviser la messagerie avant l'examen Developer Associate : quel service choisir, délais de SQS et groupes FIFO, calcul des shards Kinesis, Firehose, et workflows Standard ou Express.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-messaging-cheat-sheet/`},{title:`Amazon API Gateway expliqué\xA0: API REST, HTTP et WebSocket`,description:`Choisir entre les API REST, HTTP et WebSocket, les relier à Lambda, utiliser les stages et leurs variables, les protéger avec des authorizers et le throttling, mettre les réponses en cache, et corriger les erreurs CORS, 502 et 504.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/amazon-api-gateway-explained/`},{title:`Amazon Bedrock AgentCore expliqué\xA0: exécuter des agents IA en production`,description:`Ce qu'Amazon Bedrock AgentCore apporte à un développeur\xA0: Runtime, Memory, Gateway, Identity, Policy et Observability, comment déployer un agent, et quand un simple appel à Bedrock ou Step Functions suffit.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/amazon-bedrock-agentcore-explained/`},{title:`Amazon Bedrock pour les développeurs\xA0: Converse, streaming, outils et bases de connaissances`,description:`Appeler des modèles d'IA depuis votre code avec Amazon Bedrock\xA0: l'API Converse, le streaming, l'appel d'outils, les bases de connaissances, les erreurs de throttling, les profils d'inférence, le cache et le coût, avec des schémas et des conseils pour l'examen.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/amazon-bedrock-for-developers/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-networking-compute-cheat-sheet/`,stepNumber:23,stepCount:69,stageNumber:4,stageTitle:`Réseau, calcul et analyse de données`,previous:{href:`/fr/learning-paths/aws-developer-associate/aws-search-and-analytics-for-developers/`,title:`Athena, OpenSearch, Aurora et Amazon Quick\xA0: recherche et analyse pour les développeurs`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-networking-and-compute-quiz/`,title:`Quiz AWS\xA0: réseau, calcul et analyse de données (DVA-C03)`}}]})})}));