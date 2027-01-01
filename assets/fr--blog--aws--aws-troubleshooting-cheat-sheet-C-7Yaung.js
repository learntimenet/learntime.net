import{j as e,t}from"./LoaderHider-iuDbayVh.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C4qTSGRl.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Aide-mémoire dépannage et optimisation AWS (DVA-C03)`,description:`Une page pour réviser le dépannage avant l'examen Developer Associate\xA0: quel outil répond à quelle question, les métriques à connaître, les codes d'erreur, les annotations X-Ray, la concurrence et la mémoire de Lambda.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-troubleshooting-cheat-sheet/`,html:`<p>L&#39;examen vous donne un symptôme et vous demande la cause. Commencez par le bon outil.</p>
<h2 id="quel-outil">Quel outil\xA0?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question</th>
<th>L&#39;outil</th>
</tr>
</thead>
<tbody><tr>
<td>Combien d&#39;erreurs, et depuis quand\xA0?</td>
<td>Les <strong>métriques</strong> CloudWatch</td>
</tr>
<tr>
<td>Que dit l&#39;erreur\xA0?</td>
<td>CloudWatch <strong>Logs Insights</strong></td>
</tr>
<tr>
<td>Quel service est lent\xA0?</td>
<td><strong>X-Ray</strong></td>
</tr>
<tr>
<td>Qui l&#39;a changé ou supprimé\xA0?</td>
<td><strong>CloudTrail</strong></td>
</tr>
<tr>
<td>Les paquets ont-ils été refusés\xA0?</td>
<td>Les <strong>VPC Flow Logs</strong></td>
</tr>
<tr>
<td>Est-ce que ça vient d&#39;AWS\xA0?</td>
<td><strong>AWS Health Dashboard</strong></td>
</tr>
<tr>
<td>Le site marche-t-il, vu de l&#39;extérieur\xA0?</td>
<td>CloudWatch <strong>Synthetics</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="mots-cles-et-reponses">Mots-clés et réponses</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question dit</th>
<th>Pensez à</th>
</tr>
</thead>
<tbody><tr>
<td>La mémoire d&#39;une instance EC2</td>
<td>L&#39;<strong>agent CloudWatch</strong></td>
</tr>
<tr>
<td>Des métriques personnalisées depuis Lambda, sans délai</td>
<td>L&#39;<strong>embedded metric format</strong></td>
</tr>
<tr>
<td>Une alerte sur un mot dans les logs</td>
<td>Un <strong>metric filter</strong>, puis une alarme</td>
</tr>
<tr>
<td>Les logs coûtent trop cher</td>
<td>Une <strong>durée de rétention</strong></td>
</tr>
<tr>
<td>Chercher les traces d&#39;un client</td>
<td>Une <strong>annotation</strong></td>
</tr>
<tr>
<td>Trop de traces</td>
<td>Des règles d&#39;<strong>échantillonnage</strong></td>
</tr>
<tr>
<td>Le tracing sur Fargate</td>
<td>Un conteneur <strong>sidecar</strong></td>
</tr>
<tr>
<td>Une seule mauvaise minute réveille tout le monde</td>
<td>Plusieurs périodes dans l&#39;alarme</td>
</tr>
<tr>
<td>Les utilisateurs souffrent depuis la dernière version</td>
<td><strong>Rollback</strong> d&#39;abord, enquête ensuite</td>
</tr>
</tbody></table>
</div>
<h2 id="les-metriques-a-connaitre">Les métriques à connaître</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Métrique</th>
<th>Ce qu&#39;elle vous dit</th>
</tr>
</thead>
<tbody><tr>
<td>Lambda <code>Throttles</code></td>
<td>Une limite de concurrence est atteinte</td>
</tr>
<tr>
<td>Lambda <code>IteratorAge</code></td>
<td>Votre retard de lecture sur un stream</td>
</tr>
<tr>
<td>API Gateway <code>Latency</code></td>
<td>Le temps total</td>
</tr>
<tr>
<td>API Gateway <code>IntegrationLatency</code></td>
<td>La part du backend</td>
</tr>
<tr>
<td>SQS <code>ApproximateAgeOfOldestMessage</code></td>
<td>Les workers sont trop lents</td>
</tr>
<tr>
<td>DynamoDB <code>ThrottledRequests</code></td>
<td>Trop peu de capacité, ou une partition chaude</td>
</tr>
</tbody></table>
</div>
<h2 id="lire-l-erreur">Lire l&#39;erreur</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Erreur</th>
<th>Première idée</th>
</tr>
</thead>
<tbody><tr>
<td><code>400</code></td>
<td>La requête est mauvaise. Ne réessayez pas</td>
</tr>
<tr>
<td><code>403 AccessDenied</code></td>
<td>IAM, la politique de la ressource, ou la <strong>clé KMS</strong></td>
</tr>
<tr>
<td><code>403 ExpiredToken</code></td>
<td>Les identifiants temporaires sont trop vieux</td>
</tr>
<tr>
<td><code>404 ResourceNotFoundException</code></td>
<td>Un mauvais nom ou une mauvaise <strong>région</strong></td>
</tr>
<tr>
<td><code>429</code></td>
<td>Throttling\xA0: backoff avec jitter</td>
</tr>
<tr>
<td><code>502</code></td>
<td>Le code a planté, ou a mal répondu</td>
</tr>
<tr>
<td><code>504</code></td>
<td>Trop lent\xA0: faites le travail en arrière-plan</td>
</tr>
<tr>
<td>Un timeout silencieux</td>
<td>Le <strong>réseau</strong>\xA0: groupe de sécurité, ou pas de NAT gateway</td>
</tr>
</tbody></table>
</div>
<h2 id="les-problemes-de-lambda">Les problèmes de Lambda</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptôme</th>
<th>Cause</th>
</tr>
</thead>
<tbody><tr>
<td><code>Task timed out after 3.00 seconds</code></td>
<td>Le timeout par défaut</td>
</tr>
<tr>
<td><code>signal: killed</code></td>
<td>Plus assez de mémoire</td>
</tr>
<tr>
<td><code>Unable to import module</code></td>
<td>Une librairie manque, ou a été construite pour un autre système</td>
</tr>
<tr>
<td>Aucun log</td>
<td>Le rôle ne peut pas écrire de logs, ou aucun appel n&#39;est arrivé</td>
</tr>
<tr>
<td>Un événement asynchrone perdu</td>
<td>Regardez la DLQ ou la destination</td>
</tr>
</tbody></table>
</div>
<h2 id="annotations-ou-metadonnees">Annotations ou métadonnées\xA0?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Annotations</th>
<th>Métadonnées</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Indexées</strong>\xA0: vous pouvez les chercher</td>
<td>Non indexées</td>
</tr>
<tr>
<td>Texte, nombre, vrai ou faux</td>
<td>N&#39;importe quel objet</td>
</tr>
</tbody></table>
</div>
<p>Par défaut, X-Ray garde la première requête de chaque seconde et <strong>5\xA0%</strong> des autres.</p>
<h2 id="la-concurrence">La concurrence</h2>
<blockquote>
<p>requêtes par seconde × secondes par requête</p>
</blockquote>
<p>200 requêtes par seconde qui durent 3 secondes en demandent <strong>600</strong>.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Réservée</th>
<th>Provisionnée</th>
</tr>
</thead>
<tbody><tr>
<td>Son rôle</td>
<td>Garde une part, et la <strong>limite</strong></td>
<td>Garde des environnements <strong>prêts</strong></td>
</tr>
<tr>
<td>Cold starts</td>
<td>Aucun effet</td>
<td>Les <strong>supprime</strong></td>
</tr>
<tr>
<td>Prix</td>
<td>Gratuite</td>
<td>Vous payez tant qu&#39;elle est active</td>
</tr>
<tr>
<td>Se règle sur</td>
<td>La fonction</td>
<td>Une version ou un alias</td>
</tr>
</tbody></table>
</div>
<h2 id="plus-rapide-ou-moins-cher">Plus rapide ou moins cher</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptôme</th>
<th>Remède</th>
</tr>
</thead>
<tbody><tr>
<td>Calcul lourd</td>
<td><strong>Plus de mémoire</strong>\xA0: le processeur augmente avec elle</td>
</tr>
<tr>
<td>Démarrage lent en Java, petit budget</td>
<td><strong>SnapStart</strong></td>
</tr>
<tr>
<td>Pas de cold start à 9 h</td>
<td>Concurrence provisionnée, <strong>planifiée</strong></td>
</tr>
<tr>
<td>Trop de connexions à la base de données</td>
<td><strong>RDS Proxy</strong></td>
</tr>
<tr>
<td>Une base de données fragile derrière SQS</td>
<td><strong>Concurrence maximale</strong> sur l&#39;event source mapping</td>
</tr>
<tr>
<td>Une fonction qui attend</td>
<td>Step Functions</td>
</tr>
</tbody></table>
</div>
<h2 id="les-pieges-de-derniere-minute">Les pièges de dernière minute</h2>
<ul>
<li>Les logs sont gardés <strong>pour toujours</strong> par défaut, et vous les payez.</li>
<li>Un metric filter ne compte qu&#39;à partir du jour où vous le créez.</li>
<li>Un ID de commande comme <strong>dimension</strong> crée une nouvelle métrique à chaque fois.</li>
<li>Le health check d&#39;un load balancer qui teste la base de données peut arrêter <strong>tous</strong> les serveurs.</li>
<li>Une moyenne cache les requêtes lentes\xA0: utilisez <strong>p99</strong>.</li>
</ul>
`,headings:[{id:`quel-outil`,text:`Quel outil\xA0?`},{id:`mots-cles-et-reponses`,text:`Mots-clés et réponses`},{id:`les-metriques-a-connaitre`,text:`Les métriques à connaître`},{id:`lire-l-erreur`,text:`Lire l'erreur`},{id:`les-problemes-de-lambda`,text:`Les problèmes de Lambda`},{id:`annotations-ou-metadonnees`,text:`Annotations ou métadonnées\xA0?`},{id:`la-concurrence`,text:`La concurrence`},{id:`plus-rapide-ou-moins-cher`,text:`Plus rapide ou moins cher`},{id:`les-pieges-de-derniere-minute`,text:`Les pièges de dernière minute`}],parents:[],related:[{title:`Amazon CloudWatch pour les développeurs\xA0: logs structurés, métriques et alarmes`,description:`Écrire des logs JSON que l'on peut chercher avec Logs Insights, publier des métriques personnalisées avec l'embedded metric format, choisir de bonnes alarmes, et connaître les métriques Lambda, SQS, API Gateway et DynamoDB qui comptent.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/amazon-cloudwatch-for-developers/`},{title:`Amazon Cognito expliqué\xA0: user pools et identity pools`,description:`La différence entre les user pools et les identity pools de Cognito, les trois jetons, la protection d'une API d'API Gateway, la fédération avec Google ou SAML, et des identifiants AWS temporaires pour les utilisateurs connectés.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/amazon-cognito-explained/`},{title:`AWS Developer Associate (DVA-C03)\xA0: le guide de révision`,description:`Préparer l'examen AWS Certified Developer – Associate (DVA-C03)\xA0: les quatre domaines et leur poids, ce qui a changé depuis DVA-C02, quel service répond à quelle question, un plan de six semaines et des conseils pour le jour J.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-developer-associate-study-guide/`},{title:`AWS SAM et CloudFormation pour les développeurs\xA0: l'infrastructure as code`,description:`Décrire votre app AWS dans un modèle\xA0: paramètres, fonctions, outputs, change sets et rollbacks de CloudFormation, ce qu'AWS SAM ajoute pour les apps serverless, la comparaison avec le CDK, et un seul modèle pour plusieurs environnements.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-sam-and-cloudformation/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-troubleshooting-cheat-sheet/`,stepNumber:61,stepCount:67,stageNumber:10,stageTitle:`Dépannage et optimisation`,previous:{href:`/fr/learning-paths/aws-developer-associate/http-caching-explained/`,title:`Le cache HTTP expliqué avec Cache-Control et ETag`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-troubleshooting-and-optimization-quiz/`,title:`Quiz AWS\xA0: dépannage et optimisation (DVA-C03)`}}]})})}));