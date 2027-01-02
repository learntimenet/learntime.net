import{j as e,t}from"./LoaderHider-BeSmDfr_.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CV0oEm_w.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`AWS Developer Associate (DVA-C03)\xA0: le guide de révision`,description:`Préparer l'examen AWS Certified Developer – Associate (DVA-C03)\xA0: les quatre domaines et leur poids, ce qui a changé depuis DVA-C02, quel service répond à quelle question, un plan de six semaines et des conseils pour le jour J.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-developer-associate-study-guide/`,html:`<p>L&#39;examen AWS Certified Developer – Associate vérifie que vous savez construire, sécuriser, livrer et réparer une application sur AWS. Sa version actuelle, <strong>DVA-C03</strong>, a remplacé DVA-C02 le 1er décembre 2026. Ce guide vous dit ce qu&#39;il contient, comment vous préparer, et comment lire ses questions.</p>
<h2 id="l-examen-en-bref">L&#39;examen en bref</h2>
<ul>
<li><strong>65 questions en 130 minutes</strong>\xA0: deux minutes chacune. 50 comptent, et 15 sont à l&#39;essai pour de futurs examens\xA0; vous ne pouvez pas savoir lesquelles.</li>
<li>Un score de 100 à 1\xA0000. Il faut <strong>720</strong> pour réussir.</li>
<li>Vous n&#39;avez pas besoin de réussir chaque domaine, seulement l&#39;ensemble.</li>
<li>Une mauvaise réponse ne coûte pas plus qu&#39;une réponse vide\xA0: répondez donc à tout.</li>
</ul>
<p>Vérifiez le prix, les langues et la liste complète des services dans <a href="https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html">le guide officiel de l&#39;examen d&#39;AWS</a> (en anglais) avant de réserver\xA0: ils peuvent changer.</p>
<h2 id="les-quatre-domaines">Les quatre domaines</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 121" width="964" style="min-width:694px" role="img" aria-label="Les quatre domaines suivent la vie d'une application. 1. Développement: 30\xA0%. 2. Sécurité: 26\xA0%. 3. Tests et déploiement: 22\xA0%. 4. Dépannage et optimisation: 22\xA0%. 1. Développement → 2. Sécurité (construire). 2. Sécurité → 3. Tests et déploiement (protéger). 3. Tests et déploiement → 4. Dépannage et optimisation (livrer)"><defs><marker id="arrow-les-quatre-domaines-suivent-la-vie-d-une-application" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 60.5H276" data-d="edge" marker-end="url(#arrow-les-quatre-domaines-suivent-la-vie-d-une-application)"/><path d="M436 60.5H528" data-d="edge" marker-end="url(#arrow-les-quatre-domaines-suivent-la-vie-d-une-application)"/><path d="M688 60.5H780" data-d="edge" marker-end="url(#arrow-les-quatre-domaines-suivent-la-vie-d-une-application)"/><rect x="24" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="104" y="57" data-d="title">1. Développement</text><text x="104" y="73" data-d="detail">30 %</text><rect x="276" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="356" y="57" data-d="title">2. Sécurité</text><text x="356" y="73" data-d="detail">26 %</text><rect x="528" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="608" y="48" data-d="title">3. Tests et</text><text x="608" y="66" data-d="title">déploiement</text><text x="608" y="82" data-d="detail">22 %</text><rect x="780" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="860" y="48" data-d="title">4. Dépannage et</text><text x="860" y="66" data-d="title">optimisation</text><text x="860" y="82" data-d="detail">22 %</text><text x="230" y="53.5" data-d="label">construire</text><text x="482" y="53.5" data-d="label">protéger</text><text x="734" y="53.5" data-d="label">livrer</text></svg></div><figcaption>Les quatre domaines suivent la vie d'une application</figcaption></figure>
<div data-table-scroll><table>
<thead>
<tr>
<th>Domaine</th>
<th>Ce que vous devez savoir faire</th>
</tr>
</thead>
<tbody><tr>
<td><strong>1. Développement</strong></td>
<td>Écrire des apps qui appellent AWS\xA0; utiliser Lambda\xA0; choisir et utiliser les bases de données, les messages, les streams et les services d&#39;IA</td>
</tr>
<tr>
<td><strong>2. Sécurité</strong></td>
<td>Connecter les utilisateurs\xA0; donner les bonnes permissions\xA0; chiffrer\xA0; protéger les secrets et les données personnelles\xA0; sécuriser les services d&#39;IA</td>
</tr>
<tr>
<td><strong>3. Tests et déploiement</strong></td>
<td>Préparer des packages et des images de conteneur\xA0; tester dans AWS\xA0; automatiser avec des modèles et le CI/CD</td>
</tr>
<tr>
<td><strong>4. Dépannage et optimisation</strong></td>
<td>Trouver la cause racine\xA0; ajouter des logs, des métriques et des traces\xA0; régler la vitesse et le coût</td>
</tr>
</tbody></table>
</div>
<h2 id="ce-qui-a-change-depuis-dva-c02">Ce qui a changé depuis DVA-C02</h2>
<ul>
<li><strong>Sécuriser les services d&#39;IA</strong> est une nouvelle tâche\xA0: accès aux modèles, données privées, guardrails, agents sûrs, logs propres.</li>
<li><strong>Les outils d&#39;IA</strong> pour les développeurs apparaissent à plusieurs endroits\xA0: code, tests, pipelines, dépannage.</li>
<li><strong>Les conteneurs</strong> comptent plus\xA0: construire des images, ECR, ECS et EKS.</li>
<li><strong>Le dépannage</strong> est passé de 18\xA0% à 22\xA0%, tandis que le développement et le déploiement ont perdu deux points chacun.</li>
<li>Certains sujets ont bougé. Par exemple, l&#39;optimisation de Lambda est maintenant dans le domaine 4.</li>
<li><strong>De nouveaux services</strong> sont dans la liste, comme Amazon Bedrock, Bedrock AgentCore, Kiro, Data Firehose et PrivateLink. Entraîner des modèles, concevoir des prompts et choisir entre des modèles ne sont <strong>pas</strong> à l&#39;examen.</li>
</ul>
<p>Un bon cours pour DVA-C02 reste utile pour la plus grande partie du contenu. Ajoutez-y l&#39;IA et les conteneurs.</p>
<h2 id="quel-service-pour-quels-mots">Quel service pour quels mots\xA0?</h2>
<p>La plupart des questions décrivent un besoin et cachent le nom du service. Apprenez ces paires\xA0:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>La question dit</th>
<th>Pensez à</th>
</tr>
</thead>
<tbody><tr>
<td>Découpler, absorber une rafale</td>
<td>SQS</td>
</tr>
<tr>
<td>Un message, beaucoup de destinataires</td>
<td>SNS, avec SQS derrière</td>
</tr>
<tr>
<td>Réagir à un événement AWS, router selon le contenu</td>
<td>EventBridge</td>
</tr>
<tr>
<td>Temps réel, dans l&#39;ordre, relecture</td>
<td>Kinesis Data Streams</td>
</tr>
<tr>
<td>Charger un stream dans S3 avec peu de travail</td>
<td>Data Firehose</td>
</tr>
<tr>
<td>Plusieurs étapes avec de nouvelles tentatives, ou une approbation</td>
<td>Step Functions</td>
</tr>
<tr>
<td>Des microsecondes devant DynamoDB</td>
<td>DAX</td>
</tr>
<tr>
<td>Trop de connexions à la base de données</td>
<td>RDS Proxy</td>
</tr>
<tr>
<td>Un mot de passe qui change tout seul</td>
<td>Secrets Manager</td>
</tr>
<tr>
<td>Connecter des utilisateurs / leur donner des identifiants AWS</td>
<td>User pool / identity pool</td>
</tr>
<tr>
<td>Un lien limité vers un seul fichier</td>
<td>URL présignée</td>
</tr>
<tr>
<td>Chiffrer un gros fichier avec KMS</td>
<td><code>GenerateDataKey</code></td>
</tr>
<tr>
<td>Des données personnelles dans S3 / dans les réponses d&#39;un modèle</td>
<td>Macie / Bedrock Guardrails</td>
</tr>
<tr>
<td>Changer un réglage sans déploiement</td>
<td>AppConfig</td>
</tr>
<tr>
<td>Des conteneurs sans serveurs</td>
<td>Fargate</td>
</tr>
<tr>
<td>Une petite part du trafic d&#39;abord</td>
<td>Canary</td>
</tr>
<tr>
<td>Quel appel est lent\xA0? / Qui l&#39;a fait\xA0?</td>
<td>X-Ray / CloudTrail</td>
</tr>
<tr>
<td>Des réponses en texte d&#39;un modèle, une seule API</td>
<td>Bedrock (<code>Converse</code>)</td>
</tr>
<tr>
<td>Des réponses tirées des documents de l&#39;entreprise</td>
<td>Base de connaissances Bedrock</td>
</tr>
<tr>
<td>Exécuter un agent IA, avec des sessions isolées</td>
<td>Bedrock AgentCore</td>
</tr>
<tr>
<td>Un outil d&#39;IA qui aide le développeur</td>
<td>Kiro</td>
</tr>
<tr>
<td>Un accès privé à un service AWS</td>
<td>Endpoint de VPC (PrivateLink)</td>
</tr>
<tr>
<td>Une app web en ligne, avec peu de réglages</td>
<td>Elastic Beanstalk</td>
</tr>
<tr>
<td>Des fichiers partagés par plusieurs instances</td>
<td>EFS</td>
</tr>
<tr>
<td>Du SQL sur des fichiers dans S3 / chercher dans du texte</td>
<td>Athena / OpenSearch</td>
</tr>
</tbody></table>
</div>
<h2 id="comment-lire-une-question">Comment lire une question</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 136" width="964" style="min-width:694px" role="img" aria-label="Quatre étapes pour une mise en situation. Lire la dernière phrase: que demande-t-on\xA0?. Trouver la contrainte: moins cher\xA0? moins de travail\xA0?. Écarter les mauvaises: souvent deux. Choisir: la plus simple qui convient. Lire la dernière phrase → Trouver la contrainte. Trouver la contrainte → Écarter les mauvaises. Écarter les mauvaises → Choisir"><defs><marker id="arrow-quatre-tapes-pour-une-mise-en-situation" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 68H276" data-d="edge" marker-end="url(#arrow-quatre-tapes-pour-une-mise-en-situation)"/><path d="M436 68H528" data-d="edge" marker-end="url(#arrow-quatre-tapes-pour-une-mise-en-situation)"/><path d="M688 68H780" data-d="edge" marker-end="url(#arrow-quatre-tapes-pour-une-mise-en-situation)"/><rect x="24" y="24" width="160" height="88" rx="12" data-d="box" data-tone="plain"/><text x="104" y="55.5" data-d="title">Lire la dernière</text><text x="104" y="73.5" data-d="title">phrase</text><text x="104" y="89.5" data-d="detail">que demande-t-on ?</text><rect x="276" y="24" width="160" height="88" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Trouver la</text><text x="356" y="66" data-d="title">contrainte</text><text x="356" y="82" data-d="detail">moins cher ? moins de</text><text x="356" y="97" data-d="detail">travail ?</text><rect x="528" y="24" width="160" height="88" rx="12" data-d="box" data-tone="brand"/><text x="608" y="55.5" data-d="title">Écarter les</text><text x="608" y="73.5" data-d="title">mauvaises</text><text x="608" y="89.5" data-d="detail">souvent deux</text><rect x="780" y="24" width="160" height="88" rx="12" data-d="box" data-tone="teal"/><text x="860" y="57" data-d="title">Choisir</text><text x="860" y="73" data-d="detail">la plus simple qui</text><text x="860" y="88" data-d="detail">convient</text></svg></div><figcaption>Quatre étapes pour une mise en situation</figcaption></figure>
<p>Souvent, plusieurs réponses marcheraient. C&#39;est la <strong>contrainte</strong> qui décide\xA0:</p>
<ul>
<li><strong>«\xA0Le moins de travail d&#39;exploitation\xA0»</strong> (least operational overhead) → l&#39;option managée ou serverless, pas un script sur EC2.</li>
<li><strong>«\xA0Le plus rentable\xA0»</strong> (most cost-effective) → attention à la capacité provisionnée qui ne sert à rien.</li>
<li><strong>«\xA0Sans changer le code\xA0»</strong> → un réglage, pas une librairie.</li>
<li><strong>«\xA0Le plus sûr\xA0»</strong> → un rôle, le moindre privilège, rien de stocké.</li>
<li><strong>«\xA0Quasi temps réel\xA0»</strong> → quelques secondes sont acceptables.</li>
</ul>
<p>Pour les questions à plusieurs réponses, le texte dit combien en choisir. Il vous les faut toutes.</p>
<h2 id="un-plan-de-six-semaines">Un plan de six semaines</h2>
<p>Pour environ huit heures par semaine, si vous écrivez déjà du code\xA0:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Semaine</th>
<th>Apprendre</th>
<th>Construire</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>IAM, SDK, Lambda</td>
<td>Une fonction qui lit une table, avec un rôle limité à cette table</td>
</tr>
<tr>
<td>2</td>
<td>API Gateway, DynamoDB, S3</td>
<td>Une API avec une liste, un détail et un envoi de fichier par URL présignée</td>
</tr>
<tr>
<td>3</td>
<td>SQS, SNS, EventBridge, Kinesis, Step Functions</td>
<td>Des commandes envoyées par un topic vers deux files, avec une DLQ</td>
</tr>
<tr>
<td>4</td>
<td>Réseau, Bedrock et Kiro, Cognito, KMS</td>
<td>Une connexion devant votre API, et un résumé écrit par un modèle</td>
</tr>
<tr>
<td>5</td>
<td>SAM, conteneurs, CI/CD, déploiements</td>
<td>La même app à partir d&#39;un modèle, avec un canary et une alarme</td>
</tr>
<tr>
<td>6</td>
<td>CloudWatch, X-Ray, optimisation</td>
<td>Trouver un appel lent que vous avez ajouté exprès\xA0; puis des examens blancs</td>
</tr>
</tbody></table>
</div>
<p>Construisez de vos mains\xA0: vous retiendrez bien mieux un <code>502</code> que vous avez réparé qu&#39;une erreur décrite dans un livre. Créez d&#39;abord une <strong>alerte de budget</strong> sur votre compte, et supprimez les stacks quand vous avez fini.</p>
<p>Passez un examen blanc en semaine 5, pas le dernier jour. Relisez <strong>chaque</strong> question, même celles que vous avez réussies par chance, et revenez au domaine le plus faible.</p>
<h2 id="le-jour-j">Le jour J</h2>
<ul>
<li>Deux minutes par question. Si vous êtes bloqué, choisissez, <strong>marquez-la</strong> à revoir, et continuez.</li>
<li>Ne changez pas une réponse sans vraie raison.</li>
<li>L&#39;anglais n&#39;est pas votre langue maternelle\xA0? Vous pouvez demander 30 minutes de plus à AWS. Faites-le <strong>avant</strong> de réserver.</li>
<li>Pour un examen en ligne, testez votre ordinateur et rangez votre bureau la veille.</li>
</ul>
<p>Vous êtes prêt quand vous obtenez 75 à 80\xA0% à des examens blancs que vous n&#39;avez jamais vus, et que vous savez dire pourquoi les autres réponses sont fausses.</p>
`,headings:[{id:`l-examen-en-bref`,text:`L'examen en bref`},{id:`les-quatre-domaines`,text:`Les quatre domaines`},{id:`ce-qui-a-change-depuis-dva-c02`,text:`Ce qui a changé depuis DVA-C02`},{id:`quel-service-pour-quels-mots`,text:`Quel service pour quels mots\xA0?`},{id:`comment-lire-une-question`,text:`Comment lire une question`},{id:`un-plan-de-six-semaines`,text:`Un plan de six semaines`},{id:`le-jour-j`,text:`Le jour J`}],parents:[],related:[{title:`AWS SAM et CloudFormation pour les développeurs\xA0: l'infrastructure as code`,description:`Décrire votre app AWS dans un modèle\xA0: paramètres, fonctions, outputs, change sets et rollbacks de CloudFormation, ce qu'AWS SAM ajoute pour les apps serverless, la comparaison avec le CDK, et un seul modèle pour plusieurs environnements.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-sam-and-cloudformation/`},{title:`Chiffrement et secrets sur AWS\xA0: KMS, chiffrement d'enveloppe et Secrets Manager`,description:`Comment marchent KMS et le chiffrement d'enveloppe, les options de chiffrement de S3, les certificats avec ACM et AWS Private CA, Secrets Manager comparé à Parameter Store, et comment trouver et masquer les données personnelles.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-encryption-and-secrets/`},{title:`CI/CD sur AWS\xA0: CodePipeline, CodeBuild et CodeDeploy`,description:`Construire un pipeline sur AWS\xA0: les stages et les artefacts de CodePipeline, le buildspec.yml de CodeBuild, l'appspec.yml et les hooks de CodeDeploy, les approbations, les tests et les rollbacks, avec des schémas et des exemples.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-cicd-codepipeline-codebuild-codedeploy/`},{title:`Dépanner des applications AWS\xA0: codes d'erreur, déploiements ratés et health checks`,description:`Une méthode pour trouver la cause racine d'un problème sur AWS\xA0: lire les erreurs HTTP et SDK, distinguer un problème de permission d'un problème de réseau, déboguer les déploiements ratés et les flux d'événements, et concevoir des health checks utiles.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/troubleshooting-aws-applications/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-developer-associate-study-guide/`,stepNumber:65,stepCount:69,stageNumber:11,stageTitle:`Entraînement à l'examen`,previous:{href:`/fr/learning-paths/aws-developer-associate/aws-interview-questions/`,title:`Questions d'entretien AWS`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-developer-associate-cheat-sheet/`,title:`Aide-mémoire AWS Developer Associate\xA0: tout l'examen (DVA-C03)`}}]})})}));