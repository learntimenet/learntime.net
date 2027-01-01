import{j as e,t}from"./LoaderHider-DzK_U9Rx.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-Bj6fN6-i.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Aide-mémoire AWS IAM et SDK (DVA-C03)`,description:`Une page pour réviser IAM et le SDK AWS avant l'examen Developer Associate : les rôles, l'évaluation des politiques, les appels STS, l'ordre des identifiants, les nouvelles tentatives, la pagination et les pièges.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-iam-and-sdk-cheat-sheet/`,html:`<p>Tous les domaines de l&#39;examen utilisent IAM. Lisez cette page la veille, et cachez la colonne de droite pour vous tester.</p>
<h2 id="mots-cles-et-reponses">Mots-clés et réponses</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question dit</th>
<th>Pensez à</th>
</tr>
</thead>
<tbody><tr>
<td>Le plus sécurisé, sans identifiants stockés</td>
<td>Un <strong>rôle</strong> IAM</td>
</tr>
<tr>
<td>Du code sur EC2 a besoin de S3</td>
<td>Un <strong>profil d&#39;instance</strong></td>
</tr>
<tr>
<td>Du code dans un conteneur a besoin de DynamoDB</td>
<td>Le <strong>rôle de tâche</strong> ECS</td>
</tr>
<tr>
<td>Un autre compte doit lire vos données</td>
<td>Un rôle dans votre compte, et <code>sts:AssumeRole</code></td>
</tr>
<tr>
<td>Un tiers endosse votre rôle</td>
<td>Un <strong>ID externe</strong> dans la politique de confiance</td>
</tr>
<tr>
<td>GitHub Actions déploie sur AWS</td>
<td>Un <strong>fournisseur OIDC</strong>, <code>AssumeRoleWithWebIdentity</code></td>
</tr>
<tr>
<td>Les employés se connectent à plusieurs comptes</td>
<td>IAM Identity Center</td>
</tr>
<tr>
<td>Quelle identité mon code utilise-t-il ?</td>
<td><code>aws sts get-caller-identity</code></td>
</tr>
<tr>
<td>Tester une politique sans faire l&#39;appel</td>
<td>Le simulateur de politiques IAM</td>
</tr>
<tr>
<td>Trouver les permissions que personne n&#39;utilise</td>
<td>IAM Access Analyzer</td>
</tr>
<tr>
<td>Qui a fait cet appel ?</td>
<td>CloudTrail</td>
</tr>
</tbody></table>
</div>
<h2 id="quelle-politique-l-emporte">Quelle politique l&#39;emporte</h2>
<ol>
<li>Rien ne dit oui → <strong>refusé</strong>.</li>
<li>Un seul <code>Allow</code> → autorisé.</li>
<li>Un seul <code>Deny</code> explicite, où qu&#39;il soit → <strong>refusé</strong>, même si une autre politique autorise l&#39;action.</li>
</ol>
<p>Une <strong>limite de permissions</strong> et une <strong>SCP</strong> ne font que fixer un plafond. Elles ne donnent jamais un droit.</p>
<h2 id="a-ne-pas-confondre">À ne pas confondre</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Ceci</th>
<th>Ou cela</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Politique de confiance</strong> : qui peut endosser le rôle</td>
<td><strong>Politique de permissions</strong> : ce que le rôle peut faire</td>
</tr>
<tr>
<td><strong>Politique d&#39;identité</strong> : attachée à un utilisateur ou à un rôle</td>
<td><strong>Politique de ressource</strong> : attachée à un bucket ou à une file, a un <code>Principal</code></td>
</tr>
<tr>
<td><strong>Rôle d&#39;exécution</strong> (Lambda) : ce que la fonction peut appeler</td>
<td><strong>Politique de ressource</strong> (Lambda) : qui peut appeler la fonction</td>
</tr>
<tr>
<td><strong><code>AssumeRole</code></strong> : devenir un autre rôle</td>
<td><strong><code>PassRole</code></strong> : donner un rôle à un service</td>
</tr>
</tbody></table>
</div>
<h2 id="les-appels-sts">Les appels STS</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Appel</th>
<th>À utiliser pour</th>
</tr>
</thead>
<tbody><tr>
<td><code>AssumeRole</code></td>
<td>Un autre rôle, souvent dans un autre compte</td>
</tr>
<tr>
<td><code>AssumeRoleWithWebIdentity</code></td>
<td>Un jeton d&#39;un fournisseur OpenID Connect</td>
</tr>
<tr>
<td><code>AssumeRoleWithSAML</code></td>
<td>Un annuaire d&#39;entreprise</td>
</tr>
<tr>
<td><code>GetSessionToken</code></td>
<td>Un utilisateur qui doit donner un code <strong>MFA</strong></td>
</tr>
<tr>
<td><code>DecodeAuthorizationMessage</code></td>
<td>Lire une erreur encodée, par exemple celle d&#39;EC2</td>
</tr>
</tbody></table>
</div>
<p>Les identifiants temporaires ont <strong>trois</strong> parties : un identifiant de clé d&#39;accès, une clé secrète et un <strong>jeton de session</strong>. Ils durent une heure par défaut avec <code>AssumeRole</code>.</p>
<h2 id="ou-le-sdk-trouve-les-identifiants">Où le SDK trouve les identifiants</h2>
<p>Le premier endroit qui en contient gagne. L&#39;ordre est à peu près :</p>
<ol>
<li>Le code lui-même</li>
<li>Les variables d&#39;environnement</li>
<li>Les profils dans <code>~/.aws</code></li>
<li>Le rôle du conteneur</li>
<li>Le rôle de l&#39;instance</li>
</ol>
<p><strong>Piège :</strong> une vieille <code>AWS_ACCESS_KEY_ID</code> sur une instance EC2 passe avant le bon rôle. Supprimez-la.</p>
<h2 id="reessayer-ou-non">Réessayer ou non ?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Erreur</th>
<th>Réessayer ?</th>
</tr>
</thead>
<tbody><tr>
<td><code>429</code>, <code>ThrottlingException</code></td>
<td>Oui : <strong>backoff exponentiel avec jitter</strong></td>
</tr>
<tr>
<td><code>500</code>, <code>503</code></td>
<td>Oui</td>
</tr>
<tr>
<td><code>400 ValidationException</code></td>
<td>Non : corrigez la requête</td>
</tr>
<tr>
<td><code>403 AccessDenied</code></td>
<td>Non : corrigez la politique</td>
</tr>
<tr>
<td><code>ConditionalCheckFailedException</code></td>
<td>Non : relisez l&#39;élément</td>
</tr>
</tbody></table>
</div>
<h2 id="la-cli-et-les-pages-de-resultats">La CLI et les pages de résultats</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Besoin</th>
<th>Utilisez</th>
</tr>
</thead>
<tbody><tr>
<td>Une longue liste dépasse le délai</td>
<td><code>--page-size</code> : des appels plus petits, même résultat</td>
</tr>
<tr>
<td>Seulement les premiers résultats</td>
<td><code>--max-items</code></td>
</tr>
<tr>
<td>Choisir les champs de la sortie</td>
<td><code>--query</code></td>
</tr>
<tr>
<td>Vérifier vos droits EC2 sans agir</td>
<td><code>--dry-run</code></td>
</tr>
<tr>
<td>Tous les résultats, dans le code</td>
<td>Un <strong>paginator</strong></td>
</tr>
</tbody></table>
</div>
<p><code>Query</code> et <code>Scan</code> s&#39;arrêtent à 1 Mo, et <code>ListObjectsV2</code> à 1 000 clés. Si vous ignorez le jeton, vous perdez des données sans aucune erreur.</p>
<h2 id="les-pieges-de-derniere-minute">Les pièges de dernière minute</h2>
<ul>
<li><code>&quot;Action&quot;: &quot;*&quot;</code> fonctionne, et n&#39;est jamais la meilleure réponse.</li>
<li>Une mauvaise région donne <code>ResourceNotFoundException</code>, pas une erreur de permission.</li>
<li>Un déploiement qui échoue sur <code>iam:PassRole</code> a besoin de ce droit pour <strong>celui qui déploie</strong>, pas pour la fonction.</li>
</ul>
`,headings:[{id:`mots-cles-et-reponses`,text:`Mots-clés et réponses`},{id:`quelle-politique-l-emporte`,text:`Quelle politique l'emporte`},{id:`a-ne-pas-confondre`,text:`À ne pas confondre`},{id:`les-appels-sts`,text:`Les appels STS`},{id:`ou-le-sdk-trouve-les-identifiants`,text:`Où le SDK trouve les identifiants`},{id:`reessayer-ou-non`,text:`Réessayer ou non ?`},{id:`la-cli-et-les-pages-de-resultats`,text:`La CLI et les pages de résultats`},{id:`les-pieges-de-derniere-minute`,text:`Les pièges de dernière minute`}],parents:[],related:[{title:`Aide-mémoire AWS Lambda et API Gateway (DVA-C03)`,description:`Une page pour réviser Lambda et API Gateway avant l'examen Developer Associate : les limites, les nouvelles tentatives pour chaque type d'appel, les réglages SQS et streams, les authorizers, API HTTP ou REST, et les codes d'erreur.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-lambda-api-gateway-cheat-sheet/`},{title:`Aide-mémoire Bedrock, AgentCore et Kiro (DVA-C03)`,description:`Une page pour réviser les services d'IA de l'examen Developer Associate\xA0: lequel choisir, les API et les erreurs de Bedrock, Guardrails, l'injection de prompt, les parties d'AgentCore, et Kiro.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-ai-services-cheat-sheet/`},{title:`Aide-mémoire DynamoDB, S3 et cache (DVA-C03)`,description:`Une page pour réviser le stockage des données avant l'examen Developer Associate : clés, index et calcul de capacité de DynamoDB, envois et classes de stockage de S3, DAX, ElastiCache, RDS et CloudFront.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-data-stores-cheat-sheet/`},{title:`Aide-mémoire réseau et calcul AWS (DVA-C03)`,description:`Une page pour réviser le réseau, le calcul, le stockage et l'analyse de données avant l'examen Developer Associate : endpoints de VPC, load balancers, Route 53, politiques d'Elastic Beanstalk, EBS, EFS et S3, Athena et OpenSearch.`,date:`2026-12-28`,urlPath:`/fr/blog/aws/aws-networking-compute-cheat-sheet/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-iam-and-sdk-cheat-sheet/`,stepNumber:4,stepCount:67,stageNumber:1,stageTitle:`Les bases d'AWS`,previous:{href:`/fr/learning-paths/aws-developer-associate/aws-cli-and-sdks/`,title:`AWS CLI et SDK\xA0: identifiants, régions, nouvelles tentatives et pagination`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-iam-and-sdk-quiz/`,title:`Quiz AWS IAM et SDK (DVA-C03)`}}]})})}));