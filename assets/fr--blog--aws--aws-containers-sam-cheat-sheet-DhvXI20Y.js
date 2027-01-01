import{j as e,t}from"./LoaderHider-v6nYwEk9.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DzXQCTs0.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Aide-mémoire conteneurs, SAM et CloudFormation (DVA-C03)`,description:`Une page pour réviser les conteneurs, les modèles et les tests avant l'examen Developer Associate\xA0: ECR, les deux rôles d'ECS, Fargate, les probes, les fonctions et erreurs de CloudFormation, les commandes SAM et AppConfig.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-containers-sam-cheat-sheet/`,html:`<p>Les conteneurs comptent plus dans DVA-C03 qu&#39;avant. Apprenez d&#39;abord les deux rôles d&#39;ECS\xA0: ils reviennent dans beaucoup de questions.</p>
<h2 id="mots-cles-et-reponses">Mots-clés et réponses</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question dit</th>
<th>Pensez à</th>
</tr>
</thead>
<tbody><tr>
<td>Des conteneurs sans serveurs</td>
<td><strong>Fargate</strong></td>
</tr>
<tr>
<td>L&#39;équipe utilise déjà Kubernetes</td>
<td><strong>EKS</strong></td>
</tr>
<tr>
<td>Quelqu&#39;un a remplacé le tag d&#39;une image</td>
<td>L&#39;<strong>immuabilité des tags</strong></td>
</tr>
<tr>
<td>Les vieilles images coûtent trop cher</td>
<td>Une <strong>lifecycle policy</strong> d&#39;ECR</td>
</tr>
<tr>
<td>Voir les changements avant la mise à jour</td>
<td>Un <strong>change set</strong></td>
</tr>
<tr>
<td>Garder la base de données quand la stack disparaît</td>
<td><code>DeletionPolicy: Retain</code></td>
</tr>
<tr>
<td>Utiliser une valeur d&#39;une autre stack</td>
<td><code>Export</code> et <code>!ImportValue</code></td>
</tr>
<tr>
<td>La même stack dans beaucoup de comptes</td>
<td>Les <strong>StackSets</strong></td>
</tr>
<tr>
<td>Quelqu&#39;un a modifié une ressource à la main</td>
<td>La <strong>détection de dérive</strong></td>
</tr>
<tr>
<td>L&#39;infrastructure en Python ou en TypeScript</td>
<td>Le <strong>CDK</strong></td>
</tr>
<tr>
<td>Exécuter une fonction sur votre machine</td>
<td><code>sam local invoke</code></td>
</tr>
<tr>
<td>Le frontend attend l&#39;API</td>
<td>Une <strong>mock integration</strong></td>
</tr>
<tr>
<td>Activer une fonctionnalité sans déployer</td>
<td><strong>AppConfig</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="les-deux-roles-d-ecs">Les deux rôles d&#39;ECS</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Rôle d&#39;exécution</th>
<th>Rôle de tâche</th>
</tr>
</thead>
<tbody><tr>
<td>Utilisé par</td>
<td><strong>ECS</strong>, pour démarrer la tâche</td>
<td><strong>Votre code</strong></td>
</tr>
<tr>
<td>Pour</td>
<td>Récupérer l&#39;image, lire les secrets, envoyer les logs</td>
<td>Appeler S3, DynamoDB, SQS</td>
</tr>
<tr>
<td>Quand il est mauvais</td>
<td>La tâche ne démarre pas</td>
<td>L&#39;app reçoit <code>AccessDenied</code></td>
</tr>
</tbody></table>
</div>
<h2 id="les-mots-d-ecs">Les mots d&#39;ECS</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Mot</th>
<th>Sens</th>
</tr>
</thead>
<tbody><tr>
<td>Définition de tâche</td>
<td>La recette\xA0; chaque changement crée une <strong>révision</strong></td>
</tr>
<tr>
<td>Tâche</td>
<td>Une copie en cours d&#39;exécution</td>
</tr>
<tr>
<td>Service</td>
<td>Garde le bon nombre de tâches</td>
</tr>
<tr>
<td>Cluster</td>
<td>L&#39;endroit où les tâches s&#39;exécutent</td>
</tr>
</tbody></table>
</div>
<h2 id="un-conteneur-echoue-pourquoi">Un conteneur échoue\xA0: pourquoi\xA0?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptôme</th>
<th>Cause</th>
</tr>
</thead>
<tbody><tr>
<td><code>CannotPullContainerError</code></td>
<td>Le rôle d&#39;exécution, ou aucun chemin réseau vers ECR</td>
</tr>
<tr>
<td><code>exec format error</code></td>
<td>Construit pour un autre processeur\xA0: utilisez <code>--platform linux/amd64</code></td>
</tr>
<tr>
<td>Code de sortie <code>137</code></td>
<td>Plus assez de <strong>mémoire</strong></td>
</tr>
<tr>
<td>Arrêté pendant qu&#39;il démarre</td>
<td>Ajoutez un <strong>délai de grâce</strong> au health check</td>
</tr>
<tr>
<td>Des requêtes arrivent trop tôt à un pod</td>
<td>Ajoutez une <strong>readiness</strong> probe</td>
</tr>
</tbody></table>
</div>
<div data-table-scroll><table>
<thead>
<tr>
<th>La probe qui échoue</th>
<th>Alors</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Liveness</strong></td>
<td>Le conteneur est <strong>redémarré</strong></td>
</tr>
<tr>
<td><strong>Readiness</strong></td>
<td>Il ne reçoit <strong>aucun trafic</strong>, et continue de tourner</td>
</tr>
</tbody></table>
</div>
<h2 id="les-fonctions-de-cloudformation">Les fonctions de CloudFormation</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Fonction</th>
<th>Donne</th>
</tr>
</thead>
<tbody><tr>
<td><code>!Ref</code></td>
<td>Un paramètre, ou l&#39;ID principal d&#39;une ressource</td>
</tr>
<tr>
<td><code>!GetAtt</code></td>
<td>Un autre attribut, comme un ARN</td>
</tr>
<tr>
<td><code>!Sub</code></td>
<td>Un texte avec des variables</td>
</tr>
<tr>
<td><code>!FindInMap</code></td>
<td>Une valeur de <code>Mappings</code></td>
</tr>
<tr>
<td><code>!ImportValue</code></td>
<td>Une valeur exportée par une autre stack</td>
</tr>
</tbody></table>
</div>
<p>Seule la section <code>Resources</code> est obligatoire.</p>
<h2 id="une-stack-echoue-que-faire">Une stack échoue\xA0: que faire\xA0?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Statut ou erreur</th>
<th>Faites ceci</th>
</tr>
</thead>
<tbody><tr>
<td><code>CREATE_FAILED</code></td>
<td>Lisez le <strong>premier</strong> échec dans les événements</td>
</tr>
<tr>
<td><code>ROLLBACK_COMPLETE</code> après une création</td>
<td><strong>Supprimez</strong> la stack, et recréez-la</td>
</tr>
<tr>
<td><code>UPDATE_ROLLBACK_FAILED</code></td>
<td>Corrigez la cause, puis reprenez le rollback</td>
</tr>
<tr>
<td><code>InsufficientCapabilitiesException</code></td>
<td>Ajoutez <code>--capabilities CAPABILITY_NAMED_IAM</code></td>
</tr>
<tr>
<td>Type inconnu <code>AWS::Serverless::Function</code></td>
<td>Ajoutez la ligne <strong><code>Transform</code></strong></td>
</tr>
</tbody></table>
</div>
<h2 id="les-commandes-sam">Les commandes SAM</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Commande</th>
<th>Ce qu&#39;elle fait</th>
</tr>
</thead>
<tbody><tr>
<td><code>sam build</code></td>
<td>Prépare le code et ses librairies</td>
</tr>
<tr>
<td><code>sam local generate-event s3 put</code></td>
<td>Crée un exemple d&#39;événement</td>
</tr>
<tr>
<td><code>sam local invoke</code></td>
<td>Exécute une fonction, une fois</td>
</tr>
<tr>
<td><code>sam local start-api</code></td>
<td>Fait tourner l&#39;API sur votre machine</td>
</tr>
<tr>
<td><code>sam deploy --guided</code></td>
<td>Déploie, et enregistre vos réponses</td>
</tr>
<tr>
<td><code>sam logs --tail</code></td>
<td>Affiche les logs à mesure qu&#39;ils arrivent</td>
</tr>
</tbody></table>
</div>
<h2 id="ou-mettre-un-reglage">Où mettre un réglage\xA0?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Réglage</th>
<th>Endroit</th>
</tr>
</thead>
<tbody><tr>
<td>Change avec un déploiement</td>
<td>Une variable d&#39;environnement</td>
</tr>
<tr>
<td>Partagé par plusieurs apps</td>
<td>Parameter Store</td>
</tr>
<tr>
<td>Un secret</td>
<td>Secrets Manager</td>
</tr>
<tr>
<td>Change pendant que l&#39;app tourne</td>
<td><strong>AppConfig</strong>\xA0: vérifié, progressif, avec rollback</td>
</tr>
</tbody></table>
</div>
<h2 id="les-pieges-de-derniere-minute">Les pièges de dernière minute</h2>
<ul>
<li><code>sam local</code> utilise <strong>vos</strong> droits, pas ceux du rôle de la fonction.</li>
<li>Changer la clé d&#39;une table <strong>remplace</strong> la table\xA0: la nouvelle est vide.</li>
<li>Une stack ne peut pas être supprimée tant qu&#39;une autre importe sa valeur.</li>
<li>Ne testez pas la base de données dans une liveness probe.</li>
<li>Construisez <strong>une seule fois</strong>, et envoyez le même paquet du test à la production.</li>
</ul>
`,headings:[{id:`mots-cles-et-reponses`,text:`Mots-clés et réponses`},{id:`les-deux-roles-d-ecs`,text:`Les deux rôles d'ECS`},{id:`les-mots-d-ecs`,text:`Les mots d'ECS`},{id:`un-conteneur-echoue-pourquoi`,text:`Un conteneur échoue\xA0: pourquoi\xA0?`},{id:`les-fonctions-de-cloudformation`,text:`Les fonctions de CloudFormation`},{id:`une-stack-echoue-que-faire`,text:`Une stack échoue\xA0: que faire\xA0?`},{id:`les-commandes-sam`,text:`Les commandes SAM`},{id:`ou-mettre-un-reglage`,text:`Où mettre un réglage\xA0?`},{id:`les-pieges-de-derniere-minute`,text:`Les pièges de dernière minute`}],parents:[],related:[{title:`Aide-mémoire dépannage et optimisation AWS (DVA-C03)`,description:`Une page pour réviser le dépannage avant l'examen Developer Associate\xA0: quel outil répond à quelle question, les métriques à connaître, les codes d'erreur, les annotations X-Ray, la concurrence et la mémoire de Lambda.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-troubleshooting-cheat-sheet/`},{title:`Amazon CloudWatch pour les développeurs\xA0: logs structurés, métriques et alarmes`,description:`Écrire des logs JSON que l'on peut chercher avec Logs Insights, publier des métriques personnalisées avec l'embedded metric format, choisir de bonnes alarmes, et connaître les métriques Lambda, SQS, API Gateway et DynamoDB qui comptent.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/amazon-cloudwatch-for-developers/`},{title:`Amazon Cognito expliqué\xA0: user pools et identity pools`,description:`La différence entre les user pools et les identity pools de Cognito, les trois jetons, la protection d'une API d'API Gateway, la fédération avec Google ou SAML, et des identifiants AWS temporaires pour les utilisateurs connectés.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/amazon-cognito-explained/`},{title:`AWS Developer Associate (DVA-C03)\xA0: le guide de révision`,description:`Préparer l'examen AWS Certified Developer – Associate (DVA-C03)\xA0: les quatre domaines et leur poids, ce qui a changé depuis DVA-C02, quel service répond à quelle question, un plan de six semaines et des conseils pour le jour J.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-developer-associate-study-guide/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-containers-sam-cheat-sheet/`,stepNumber:50,stepCount:67,stageNumber:8,stageTitle:`Conteneurs, templates et tests`,previous:{href:`/fr/learning-paths/aws-developer-associate/testing-applications-on-aws/`,title:`Tester des applications sur AWS\xA0: mocks, événements de test et environnements`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-containers-and-testing-quiz/`,title:`Quiz AWS\xA0: conteneurs, SAM et tests (DVA-C03)`}}]})})}));