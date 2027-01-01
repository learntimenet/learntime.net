import{j as e,t}from"./LoaderHider-iuDbayVh.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C4qTSGRl.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Aide-mémoire Cognito, KMS et secrets (DVA-C03)`,description:`Une page pour réviser la sécurité avant l'examen Developer Associate\xA0: user pools et identity pools de Cognito, chiffrement d'enveloppe, options de chiffrement de S3, Secrets Manager ou Parameter Store, et certificats.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-security-cheat-sheet/`,html:`<p>La sécurité compte pour 26\xA0% de l&#39;examen. Trois distinctions rapportent la plupart des points\xA0: les deux pools de Cognito, les types de chiffrement, et les deux endroits où garder un secret.</p>
<h2 id="mots-cles-et-reponses">Mots-clés et réponses</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question dit</th>
<th>Pensez à</th>
</tr>
</thead>
<tbody><tr>
<td>S&#39;inscrire et se connecter</td>
<td>Un <strong>user pool</strong> Cognito</td>
</tr>
<tr>
<td>Un accès temporaire à AWS, des invités</td>
<td>Un <strong>identity pool</strong> Cognito</td>
</tr>
<tr>
<td>Se connecter, puis envoyer dans S3</td>
<td>User pool, <strong>puis</strong> identity pool</td>
</tr>
<tr>
<td>Ajouter un claim au jeton</td>
<td>Le trigger <strong>pre token generation</strong></td>
</tr>
<tr>
<td>Chacun ne voit que ses propres fichiers</td>
<td>Une <strong>variable de politique</strong> avec l&#39;ID d&#39;identité</td>
</tr>
<tr>
<td>Chiffrer un gros fichier avec KMS</td>
<td><code>GenerateDataKey</code></td>
</tr>
<tr>
<td>Un mot de passe qui change tout seul</td>
<td><strong>Secrets Manager</strong></td>
</tr>
<tr>
<td>Le coût le plus bas, sans rotation</td>
<td>Un <code>SecureString</code> de <strong>Parameter Store</strong></td>
</tr>
<tr>
<td>Voir qui a utilisé la clé</td>
<td><strong>SSE-KMS</strong> et CloudTrail</td>
</tr>
<tr>
<td>Chiffré avant de quitter l&#39;app</td>
<td>Le chiffrement <strong>côté client</strong></td>
</tr>
<tr>
<td>Trouver des données personnelles dans S3</td>
<td><strong>Macie</strong></td>
</tr>
<tr>
<td>Cacher les données personnelles dans les logs</td>
<td>Une <strong>data protection policy</strong> de CloudWatch Logs</td>
</tr>
<tr>
<td>Refuser le HTTP sur un bucket</td>
<td>Un Deny quand <code>aws:SecureTransport</code> vaut <code>false</code></td>
</tr>
</tbody></table>
</div>
<h2 id="user-pool-ou-identity-pool">User pool ou identity pool\xA0?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>User pool</th>
<th>Identity pool</th>
</tr>
</thead>
<tbody><tr>
<td>Question</td>
<td>Qui êtes-vous\xA0?</td>
<td>Que pouvez-vous utiliser dans AWS\xA0?</td>
</tr>
<tr>
<td>Donne</td>
<td>Des <strong>jetons</strong> (JWT)</td>
<td>Des <strong>clés AWS temporaires</strong></td>
</tr>
<tr>
<td>Pour</td>
<td>Votre propre API</td>
<td>S3 ou DynamoDB, directement depuis l&#39;app</td>
</tr>
<tr>
<td>Invités</td>
<td>Non</td>
<td><strong>Oui</strong></td>
</tr>
</tbody></table>
</div>
<div data-table-scroll><table>
<thead>
<tr>
<th>Jeton</th>
<th>À utiliser pour</th>
</tr>
</thead>
<tbody><tr>
<td>ID token</td>
<td>Savoir qui est l&#39;utilisateur</td>
</tr>
<tr>
<td><strong>Access token</strong></td>
<td>Appeler une API, avec des scopes</td>
</tr>
<tr>
<td>Refresh token</td>
<td>En obtenir de nouveaux</td>
</tr>
</tbody></table>
</div>
<p>Des employés qui ont besoin de la console → <strong>IAM Identity Center</strong>, pas Cognito.</p>
<h2 id="les-triggers-de-cognito">Les triggers de Cognito</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Trigger</th>
<th>Exemple</th>
</tr>
</thead>
<tbody><tr>
<td>Pre sign-up</td>
<td>N&#39;accepter que les adresses de votre entreprise</td>
</tr>
<tr>
<td>Post confirmation</td>
<td>Créer l&#39;utilisateur dans votre table</td>
</tr>
<tr>
<td>Pre token generation</td>
<td>Ajouter ou retirer des claims</td>
</tr>
<tr>
<td>User migration</td>
<td>Reprendre les utilisateurs d&#39;un ancien système à leur connexion</td>
</tr>
</tbody></table>
</div>
<h2 id="le-chiffrement-d-enveloppe">Le chiffrement d&#39;enveloppe</h2>
<p><code>Encrypt</code> accepte <strong>4 Ko</strong> au maximum. Au-delà\xA0:</p>
<ol>
<li>Appelez <code>GenerateDataKey</code>\xA0: vous recevez une clé en clair et la même clé chiffrée.</li>
<li>Chiffrez le fichier avec la clé <strong>en clair</strong>, puis oubliez-la.</li>
<li>Stockez la clé <strong>chiffrée</strong> à côté du fichier.</li>
<li>Pour lire\xA0: déchiffrez la clé avec <code>Decrypt</code>, puis déchiffrez le fichier.</li>
</ol>
<h2 id="le-chiffrement-dans-s3">Le chiffrement dans S3</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Option</th>
<th>À choisir quand</th>
</tr>
</thead>
<tbody><tr>
<td><strong>SSE-S3</strong></td>
<td>Vous voulez juste du chiffrement (l&#39;option par défaut)</td>
</tr>
<tr>
<td><strong>SSE-KMS</strong></td>
<td>Vous devez contrôler la clé et voir son utilisation</td>
</tr>
<tr>
<td><strong>DSSE-KMS</strong></td>
<td>Une règle demande deux couches</td>
</tr>
<tr>
<td><strong>SSE-C</strong></td>
<td>Vous gardez la clé, et l&#39;envoyez à chaque fois</td>
</tr>
<tr>
<td><strong>Côté client</strong></td>
<td>AWS ne doit jamais voir les données</td>
</tr>
</tbody></table>
</div>
<h2 id="quelle-cle-kms">Quelle clé KMS\xA0?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Clé</th>
<th>À retenir</th>
</tr>
</thead>
<tbody><tr>
<td>AWS managed</td>
<td>Vous ne pouvez pas changer sa politique, donc <strong>aucun autre compte</strong></td>
</tr>
<tr>
<td>Customer managed</td>
<td>Votre politique, votre rotation, l&#39;accès entre comptes</td>
</tr>
</tbody></table>
</div>
<h2 id="secrets-manager-ou-parameter-store">Secrets Manager ou Parameter Store\xA0?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Secrets Manager</th>
<th>Parameter Store</th>
</tr>
</thead>
<tbody><tr>
<td>Rotation</td>
<td><strong>Automatique</strong></td>
<td>Non</td>
</tr>
<tr>
<td>Prix</td>
<td>Par secret et par appel</td>
<td><strong>Gratuit</strong> pour les paramètres standard</td>
</tr>
<tr>
<td>Taille</td>
<td>64 Ko</td>
<td>4 Ko, ou 8 Ko (avancé)</td>
</tr>
<tr>
<td>Autres régions</td>
<td>Copie possible</td>
<td>Non</td>
</tr>
<tr>
<td>Bien pour</td>
<td>Les mots de passe, les clés d&#39;API</td>
<td>Les réglages, avec des chemins comme <code>/shop/prod/</code></td>
</tr>
</tbody></table>
</div>
<h2 id="symptome-et-cause">Symptôme et cause</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptôme</th>
<th>Cause</th>
</tr>
</thead>
<tbody><tr>
<td>S3 est autorisé, l&#39;objet chiffré est refusé</td>
<td>Il manque <code>kms:Decrypt</code></td>
</tr>
<tr>
<td>Throttling de KMS, bucket très sollicité</td>
<td>Activez les <strong>S3 Bucket Keys</strong></td>
</tr>
<tr>
<td>Throttling de KMS, application très sollicitée</td>
<td>Mettez les clés de données en <strong>cache</strong></td>
</tr>
<tr>
<td>Un autre compte ne peut pas déchiffrer</td>
<td>Utilisez une <strong>customer managed key</strong></td>
</tr>
<tr>
<td>SNS ne peut pas écrire dans une file chiffrée</td>
<td>La politique de la clé doit autoriser SNS</td>
</tr>
</tbody></table>
</div>
<h2 id="les-pieges-de-derniere-minute">Les pièges de dernière minute</h2>
<ul>
<li>Un certificat pour CloudFront doit être dans <strong><code>us-east-1</code></strong>.</li>
<li>La <strong>politique de clé</strong> décide en premier\xA0: sans elle, une politique IAM ne suffit pas.</li>
<li>Un <strong>contexte de chiffrement</strong> n&#39;est pas secret, et apparaît dans CloudTrail.</li>
<li>La suppression d&#39;une clé KMS prend <strong>de 7 à 30 jours</strong>.</li>
<li>Lisez un secret une fois et gardez-le en <strong>cache</strong>, pas à chaque requête.</li>
</ul>
`,headings:[{id:`mots-cles-et-reponses`,text:`Mots-clés et réponses`},{id:`user-pool-ou-identity-pool`,text:`User pool ou identity pool\xA0?`},{id:`les-triggers-de-cognito`,text:`Les triggers de Cognito`},{id:`le-chiffrement-d-enveloppe`,text:`Le chiffrement d'enveloppe`},{id:`le-chiffrement-dans-s3`,text:`Le chiffrement dans S3`},{id:`quelle-cle-kms`,text:`Quelle clé KMS\xA0?`},{id:`secrets-manager-ou-parameter-store`,text:`Secrets Manager ou Parameter Store\xA0?`},{id:`symptome-et-cause`,text:`Symptôme et cause`},{id:`les-pieges-de-derniere-minute`,text:`Les pièges de dernière minute`}],parents:[],related:[{title:`Aide-mémoire conteneurs, SAM et CloudFormation (DVA-C03)`,description:`Une page pour réviser les conteneurs, les modèles et les tests avant l'examen Developer Associate\xA0: ECR, les deux rôles d'ECS, Fargate, les probes, les fonctions et erreurs de CloudFormation, les commandes SAM et AppConfig.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-containers-sam-cheat-sheet/`},{title:`Aide-mémoire dépannage et optimisation AWS (DVA-C03)`,description:`Une page pour réviser le dépannage avant l'examen Developer Associate\xA0: quel outil répond à quelle question, les métriques à connaître, les codes d'erreur, les annotations X-Ray, la concurrence et la mémoire de Lambda.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-troubleshooting-cheat-sheet/`},{title:`Amazon CloudWatch pour les développeurs\xA0: logs structurés, métriques et alarmes`,description:`Écrire des logs JSON que l'on peut chercher avec Logs Insights, publier des métriques personnalisées avec l'embedded metric format, choisir de bonnes alarmes, et connaître les métriques Lambda, SQS, API Gateway et DynamoDB qui comptent.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/amazon-cloudwatch-for-developers/`},{title:`Amazon Cognito expliqué\xA0: user pools et identity pools`,description:`La différence entre les user pools et les identity pools de Cognito, les trois jetons, la protection d'une API d'API Gateway, la fédération avec Google ou SAML, et des identifiants AWS temporaires pour les utilisateurs connectés.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/amazon-cognito-explained/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-security-cheat-sheet/`,stepNumber:43,stepCount:67,stageNumber:7,stageTitle:`Sécurité`,previous:{href:`/fr/learning-paths/aws-developer-associate/aws-encryption-and-secrets/`,title:`Chiffrement et secrets sur AWS\xA0: KMS, chiffrement d'enveloppe et Secrets Manager`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-security-quiz/`,title:`Quiz AWS\xA0: sécurité (DVA-C03)`}}]})})}));