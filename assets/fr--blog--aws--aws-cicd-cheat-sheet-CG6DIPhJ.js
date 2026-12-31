import{j as e,t}from"./LoaderHider-B0HV-NL0.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-jUtVcNWt.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Aide-mémoire CI/CD et déploiements AWS (DVA-C03)`,description:`Une page pour réviser le CI/CD avant l'examen Developer Associate\xA0: CodePipeline, CodeBuild et CodeDeploy, buildspec et appspec, stratégies de déploiement, alias Lambda, hooks et rollbacks.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-cicd-cheat-sheet/`,html:`<p>Apprenez quel service fait quoi, quel fichier va avec lui, et le mot qui désigne chaque façon de déployer.</p>
<h2 id="quel-service-quel-fichier">Quel service, quel fichier\xA0?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Service</th>
<th>Son travail</th>
<th>Son fichier</th>
</tr>
</thead>
<tbody><tr>
<td><strong>CodePipeline</strong></td>
<td>Exécute les stages dans l&#39;ordre</td>
<td>–</td>
</tr>
<tr>
<td><strong>CodeBuild</strong></td>
<td>Compile, teste, crée le paquet</td>
<td><code>buildspec.yml</code></td>
</tr>
<tr>
<td><strong>CodeDeploy</strong></td>
<td>Déploie sur EC2, ECS ou Lambda</td>
<td><code>appspec.yml</code></td>
</tr>
<tr>
<td><strong>CodeArtifact</strong></td>
<td>Garde les paquets privés</td>
<td>–</td>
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
<td>Quelqu&#39;un doit dire oui avant la production</td>
<td>Une action d&#39;<strong>approbation manuelle</strong></td>
</tr>
<tr>
<td>Des paquets npm ou Maven privés</td>
<td><strong>CodeArtifact</strong></td>
</tr>
<tr>
<td>Le build ne peut pas lancer Docker</td>
<td>Le <strong>mode privilégié</strong></td>
</tr>
<tr>
<td>Le build a besoin d&#39;un secret</td>
<td><code>env</code>, puis <code>secrets-manager</code>, dans le buildspec</td>
</tr>
<tr>
<td>Le build doit joindre une base de données privée</td>
<td>Une configuration <strong>VPC</strong></td>
</tr>
<tr>
<td>Des builds lents</td>
<td>Un <strong>cache</strong>, ou une machine plus grosse</td>
</tr>
<tr>
<td>Tester la nouvelle version avant les utilisateurs</td>
<td>Le hook <code>BeforeAllowTraffic</code></td>
</tr>
<tr>
<td>Revenir en arrière tout seul quand les erreurs augmentent</td>
<td>Une <strong>alarme CloudWatch</strong> avec rollback automatique</td>
</tr>
<tr>
<td>L&#39;autre compte ne peut pas lire l&#39;artefact</td>
<td>Une clé KMS <strong>gérée par le client</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="les-phases-d-un-buildspec">Les phases d&#39;un buildspec</h2>
<p><code>install</code> → <code>pre_build</code> → <code>build</code> → <code>post_build</code></p>
<p><strong>Piège\xA0:</strong> <code>post_build</code> s&#39;exécute même quand <code>build</code> a échoué. Testez <code>CODEBUILD_BUILD_SUCCEEDING</code> avant d&#39;envoyer une image.</p>
<h2 id="quelle-strategie">Quelle stratégie\xA0?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question dit</th>
<th>Stratégie</th>
</tr>
</thead>
<tbody><tr>
<td>Rapide, une courte interruption est acceptable</td>
<td><strong>All at once</strong></td>
</tr>
<tr>
<td>Aucun coût en plus, moins de capacité est acceptable</td>
<td><strong>Rolling</strong></td>
</tr>
<tr>
<td>De nouveaux serveurs dans le même environnement</td>
<td><strong>Immutable</strong></td>
</tr>
<tr>
<td>Revenir en arrière tout de suite, deux environnements complets</td>
<td><strong>Blue/green</strong></td>
</tr>
<tr>
<td>Une petite part d&#39;abord, puis tout le reste</td>
<td><strong>Canary</strong></td>
</tr>
<tr>
<td>Des étapes égales à intervalles égaux</td>
<td><strong>Linear</strong></td>
</tr>
</tbody></table>
</div>
<h2 id="lisez-le-nom">Lisez le nom</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Réglage</th>
<th>Ce qu&#39;il veut dire</th>
</tr>
</thead>
<tbody><tr>
<td><code>Canary10Percent5Minutes</code></td>
<td>10\xA0%, puis 100\xA0% cinq minutes plus tard</td>
</tr>
<tr>
<td><code>Linear10PercentEvery1Minute</code></td>
<td>10\xA0% de plus chaque minute</td>
</tr>
<tr>
<td><code>AllAtOnce</code></td>
<td>Tout, tout de suite</td>
</tr>
</tbody></table>
</div>
<h2 id="versions-et-alias-lambda">Versions et alias Lambda</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Mot</th>
<th>À retenir</th>
</tr>
</thead>
<tbody><tr>
<td><code>$LATEST</code></td>
<td>Celle que vous modifiez</td>
</tr>
<tr>
<td>Version</td>
<td>Un numéro\xA0; elle ne <strong>change jamais</strong></td>
</tr>
<tr>
<td>Alias</td>
<td>Un nom qui pointe vers une version, ou partage le trafic entre <strong>deux</strong></td>
</tr>
</tbody></table>
</div>
<p>Un alias ne peut pas partager le trafic avec <code>$LATEST</code>\xA0: <strong>publiez une version</strong> d&#39;abord.</p>
<h2 id="les-hooks-de-codedeploy">Les hooks de CodeDeploy</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Cible</th>
<th>Hooks à connaître</th>
</tr>
</thead>
<tbody><tr>
<td>Lambda</td>
<td><code>BeforeAllowTraffic</code>, <code>AfterAllowTraffic</code></td>
</tr>
<tr>
<td>ECS</td>
<td>Les mêmes, et des hooks autour du <strong>trafic de test</strong></td>
</tr>
<tr>
<td>EC2</td>
<td><code>ApplicationStop</code>, <code>BeforeInstall</code>, <code>AfterInstall</code>, <code>ApplicationStart</code>, <code>ValidateService</code></td>
</tr>
</tbody></table>
</div>
<p>EC2 a aussi besoin de l&#39;<strong>agent CodeDeploy</strong>, et d&#39;un rôle qui peut lire les artefacts.</p>
<h2 id="changer-une-base-de-donnees-sans-risque">Changer une base de données sans risque</h2>
<p>Deux versions tournent ensemble pendant la plupart des déploiements. Donc\xA0:</p>
<ol>
<li><strong>Ajoutez</strong> la nouvelle colonne.</li>
<li>Livrez du code qui accepte <strong>les deux</strong>.</li>
<li>Copiez les anciennes données.</li>
<li><strong>Supprimez</strong> l&#39;ancienne colonne dans une version suivante.</li>
</ol>
<h2 id="les-pieges-de-derniere-minute">Les pièges de dernière minute</h2>
<ul>
<li>Un rollback de CodeDeploy est un <strong>nouveau déploiement</strong> de la dernière bonne révision.</li>
<li>Avec une bascule par DNS, certains utilisateurs gardent l&#39;ancienne adresse jusqu&#39;à la fin du TTL.</li>
<li>Dans ECS, le <strong>circuit breaker</strong> revient en arrière quand les nouvelles tâches ne passent pas en bonne santé.</li>
<li>Le code généré passe par les mêmes tests, les mêmes scans et la même revue que le vôtre.</li>
</ul>
`,headings:[{id:`quel-service-quel-fichier`,text:`Quel service, quel fichier\xA0?`},{id:`mots-cles-et-reponses`,text:`Mots-clés et réponses`},{id:`les-phases-d-un-buildspec`,text:`Les phases d'un buildspec`},{id:`quelle-strategie`,text:`Quelle stratégie\xA0?`},{id:`lisez-le-nom`,text:`Lisez le nom`},{id:`versions-et-alias-lambda`,text:`Versions et alias Lambda`},{id:`les-hooks-de-codedeploy`,text:`Les hooks de CodeDeploy`},{id:`changer-une-base-de-donnees-sans-risque`,text:`Changer une base de données sans risque`},{id:`les-pieges-de-derniere-minute`,text:`Les pièges de dernière minute`}],parents:[],related:[{title:`Aide-mémoire Cognito, KMS et secrets (DVA-C03)`,description:`Une page pour réviser la sécurité avant l'examen Developer Associate\xA0: user pools et identity pools de Cognito, chiffrement d'enveloppe, options de chiffrement de S3, Secrets Manager ou Parameter Store, et certificats.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-security-cheat-sheet/`},{title:`Aide-mémoire conteneurs, SAM et CloudFormation (DVA-C03)`,description:`Une page pour réviser les conteneurs, les modèles et les tests avant l'examen Developer Associate\xA0: ECR, les deux rôles d'ECS, Fargate, les probes, les fonctions et erreurs de CloudFormation, les commandes SAM et AppConfig.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-containers-sam-cheat-sheet/`},{title:`Aide-mémoire dépannage et optimisation AWS (DVA-C03)`,description:`Une page pour réviser le dépannage avant l'examen Developer Associate\xA0: quel outil répond à quelle question, les métriques à connaître, les codes d'erreur, les annotations X-Ray, la concurrence et la mémoire de Lambda.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-troubleshooting-cheat-sheet/`},{title:`Amazon CloudWatch pour les développeurs\xA0: logs structurés, métriques et alarmes`,description:`Écrire des logs JSON que l'on peut chercher avec Logs Insights, publier des métriques personnalisées avec l'embedded metric format, choisir de bonnes alarmes, et connaître les métriques Lambda, SQS, API Gateway et DynamoDB qui comptent.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/amazon-cloudwatch-for-developers/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-cicd-cheat-sheet/`,stepNumber:54,stepCount:67,stageNumber:9,stageTitle:`CI/CD et mises en production sûres`,previous:{href:`/fr/learning-paths/aws-developer-associate/aws-deployment-strategies/`,title:`Stratégies de déploiement sur AWS\xA0: blue/green, canary et alias Lambda`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-cicd-quiz/`,title:`Quiz AWS\xA0: CI/CD et déploiements (DVA-C03)`}}]})})}));