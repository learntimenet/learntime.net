import{j as e,t}from"./LoaderHider-CjjCCztx.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-2y9u7xNk.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`aws-developer-associate`,name:`AWS Developer Associate`,description:`Un parcours pas à pas pour réussir l'examen AWS Certified Developer – Associate (DVA-C03)\xA0: Lambda, DynamoDB, S3, la messagerie, le réseau, Bedrock et Kiro, la sécurité, le CI/CD, la surveillance et l'optimisation, en suivant les quatre domaines du guide de l'examen.`,keywords:`aws developer associate, dva-c03, guide de révision aws certified developer associate, parcours aws developer associate, préparation dva-c03, dva-c03 bedrock kiro, examen aws lambda dynamodb, roadmap certification développeur aws, comment réussir aws developer associate`,level:`Intermediate`,prerequisites:`savoir programmer dans un langage (Python, JavaScript ou Java) et savoir ce qu'est une API HTTP.`,accentClassName:`bg-yellow-500`,stages:[{title:`Les bases d'AWS`,description:`Avant de construire sur AWS, connaissez les bases\xA0: les régions, les services principaux, et comment votre code prouve son identité avec IAM.`,steps:[{id:`aws-cloud-practitioner-practice-exam`,href:`/exams/aws-cloud-practitioner/`,url:`/fr/learning-paths/aws-developer-associate/aws-cloud-practitioner-practice-exam/`,note:`Une vérification rapide des bases du cloud que l'examen Developer suppose acquises\xA0: les régions, les services principaux, la tarification et la responsabilité partagée.`,minutes:60,title:`AWS Cloud Practitioner (CLF-C02)\xA0: examen blanc`,kind:`Practice exam`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/fr/learning-paths/aws-developer-associate/aws-iam-explained/`,note:`Chaque domaine de l'examen utilise IAM\xA0: les rôles pour Lambda et EC2, l'évaluation des politiques, le moindre privilège, et pourquoi le code ne devrait jamais contenir de clés à longue durée de vie.`,minutes:45,title:`AWS IAM expliqué\xA0: utilisateurs, rôles et politiques pour les développeurs`,kind:`Article`},{id:`aws-cli-and-sdks`,href:`/blog/aws/aws-cli-and-sdks/`,url:`/fr/learning-paths/aws-developer-associate/aws-cli-and-sdks/`,note:`Comment le SDK trouve les identifiants, réessaie avec un délai exponentiel et parcourt les résultats page par page\xA0: des questions que l'examen adore.`,minutes:30,title:`AWS CLI et SDK\xA0: identifiants, régions, nouvelles tentatives et pagination`,kind:`Article`},{id:`aws-iam-and-sdk-cheat-sheet`,href:`/blog/aws/aws-iam-and-sdk-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-iam-and-sdk-cheat-sheet/`,note:`La section sur une page\xA0: quelle politique l'emporte, les appels STS, l'ordre des identifiants, et quoi réessayer.`,minutes:10,title:`Aide-mémoire AWS IAM et SDK (DVA-C03)`,kind:`Article`},{id:`aws-iam-and-sdk-quiz`,href:`/quiz/aws-iam-and-sdk/`,url:`/fr/learning-paths/aws-developer-associate/aws-iam-and-sdk-quiz/`,note:`Dix questions comme à l'examen sur les rôles, l'évaluation des politiques, STS et le SDK, avec une explication pour chaque réponse.`,minutes:15,title:`Quiz AWS IAM et SDK (DVA-C03)`,kind:`Quiz`}]},{title:`Des API serverless avec Lambda`,description:`Le domaine 1 est la plus grande partie de l'examen (30\xA0%), et Lambda est en son centre. Apprenez comment les fonctions s'exécutent, sont déclenchées et sont exposées sous forme d'API.`,steps:[{id:`aws-lambda-explained`,href:`/blog/aws/aws-lambda-explained/`,url:`/fr/learning-paths/aws-developer-associate/aws-lambda-explained/`,note:`Le cycle de vie d'une fonction, l'environnement d'exécution, les variables d'environnement, les layers, et les images de conteneur comme package de déploiement.`,minutes:45,title:`AWS Lambda expliqué\xA0: handlers, événements, layers et variables d'environnement`,kind:`Article`},{id:`lambda-invocations-explained`,href:`/blog/aws/lambda-invocations-explained/`,url:`/fr/learning-paths/aws-developer-associate/lambda-invocations-explained/`,note:`Qui réessaie en cas d'échec dans chaque mode, les destinations et les dead-letter queues, et le traitement par lots depuis SQS, Kinesis et DynamoDB Streams.`,minutes:40,title:`Invocations Lambda\xA0: synchrones, asynchrones et event source mappings`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/fr/learning-paths/aws-developer-associate/rest-api-design-best-practices/`,note:`Les URL, les codes de statut, les erreurs et la pagination\xA0: la conception d'API que l'examen attend derrière API Gateway.`,minutes:20,title:`10 règles pour concevoir une API REST qui vieillit bien`,kind:`Article`},{id:`amazon-api-gateway-explained`,href:`/blog/aws/amazon-api-gateway-explained/`,url:`/fr/learning-paths/aws-developer-associate/amazon-api-gateway-explained/`,note:`Les intégrations, les stages et leurs variables, le throttling, le cache, les authorizers et CORS sur API Gateway.`,minutes:40,title:`Amazon API Gateway expliqué\xA0: API REST, HTTP et WebSocket`,kind:`Article`},{id:`cors-explained`,href:`/blog/web/cors-explained/`,url:`/fr/learning-paths/aws-developer-associate/cors-explained/`,note:`L'erreur du navigateur qui se cache derrière beaucoup de questions sur API Gateway, et les en-têtes qui la corrigent.`,minutes:20,title:`Pourquoi CORS bloque votre fetch et comment le corriger`,kind:`Article`},{id:`aws-lambda-api-gateway-cheat-sheet`,href:`/blog/aws/aws-lambda-api-gateway-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-lambda-api-gateway-cheat-sheet/`,note:`La section sur une page\xA0: les limites, qui réessaie, HTTP API ou REST API, les autorisations et les codes d'erreur.`,minutes:10,title:`Aide-mémoire AWS Lambda et API Gateway (DVA-C03)`,kind:`Article`},{id:`aws-lambda-and-api-gateway-quiz`,href:`/quiz/aws-lambda-and-api-gateway/`,url:`/fr/learning-paths/aws-developer-associate/aws-lambda-and-api-gateway-quiz/`,note:`Dix questions comme à l'examen sur les réglages de Lambda, les invocations en échec, les stages, les authorizers et CORS.`,minutes:15,title:`Quiz AWS Lambda et API Gateway (DVA-C03)`,kind:`Quiz`}]},{title:`Le stockage des données`,description:`Choisissez le bon stockage et utilisez-le bien\xA0: la conception des clés DynamoDB, S3 depuis le code, et un cache devant les deux.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/fr/learning-paths/aws-developer-associate/sql-vs-nosql/`,note:`Les bases relationnelles face aux bases clé-valeur et orientées documents, pour comprendre les compromis de DynamoDB.`,minutes:30,title:`SQL ou NoSQL\xA0: comment choisir sa base de données`,kind:`Article`},{id:`amazon-dynamodb-for-developers`,href:`/blog/aws/amazon-dynamodb-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/amazon-dynamodb-for-developers/`,note:`Les clés de partition et de tri, les GSI et les LSI, query face à scan, les écritures conditionnelles, le TTL, les streams et les modes de capacité\xA0: le sujet le plus testé sur les données.`,minutes:60,title:`Amazon DynamoDB pour les développeurs\xA0: clés, index, requêtes et capacité`,kind:`Article`},{id:`amazon-s3-for-developers`,href:`/blog/aws/amazon-s3-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/amazon-s3-for-developers/`,note:`Les envois multipart, les URL présignées, les classes de stockage, les règles de cycle de vie et les événements S3 qui déclenchent Lambda.`,minutes:40,title:`Amazon S3 pour les développeurs\xA0: envois, URL présignées et événements`,kind:`Article`},{id:`distributed-cache`,href:`/blog/system-design/distributed-cache/`,url:`/fr/learning-paths/aws-developer-associate/distributed-cache/`,note:`Le cache-aside, le write-through et les TTL\xA0: les patterns derrière les questions sur ElastiCache et DAX.`,minutes:40,title:`Concevoir un cache distribué`,kind:`Article`},{id:`aws-caching-and-relational-databases`,href:`/blog/aws/aws-caching-and-relational-databases/`,url:`/fr/learning-paths/aws-developer-associate/aws-caching-and-relational-databases/`,note:`Choisissez une base selon la façon dont vous lisez les données, puis placez un cache devant\xA0: réplicas et RDS Proxy, lazy loading et write-through, DAX, et la clé de cache de CloudFront.`,minutes:40,title:`RDS, ElastiCache, DAX et CloudFront\xA0: données et cache sur AWS`,kind:`Article`},{id:`aws-data-stores-cheat-sheet`,href:`/blog/aws/aws-data-stores-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-data-stores-cheat-sheet/`,note:`La section sur une page\xA0: le calcul de capacité, GSI ou LSI, les classes de stockage S3, et quel cache choisir.`,minutes:10,title:`Aide-mémoire DynamoDB, S3 et cache (DVA-C03)`,kind:`Article`},{id:`aws-data-stores-quiz`,href:`/quiz/aws-data-stores/`,url:`/fr/learning-paths/aws-developer-associate/aws-data-stores-quiz/`,note:`Dix questions comme à l'examen sur les clés, les index, la capacité, les envois de fichiers et les caches.`,minutes:15,title:`Quiz AWS\xA0: stockage et bases de données (DVA-C03)`,kind:`Quiz`}]},{title:`Réseau, calcul et analyse de données`,description:`Les services autour de votre code, eux aussi au programme de l'examen\xA0: comment une requête traverse un réseau, où vivent les applications et les fichiers, et comment chercher et analyser des données.`,steps:[{id:`aws-networking-for-developers`,href:`/blog/aws/aws-networking-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/aws-networking-for-developers/`,note:`Les sous-réseaux, les security groups, les VPC endpoints et PrivateLink, les load balancers et leurs erreurs 502, 503 et 504, Route 53 et WAF\xA0: de quoi savoir ce qui bloque une requête.`,minutes:45,title:`Le réseau AWS pour les développeurs\xA0: VPC, load balancers, Route 53, PrivateLink et WAF`,kind:`Article`},{id:`aws-compute-and-storage-for-developers`,href:`/blog/aws/aws-compute-and-storage-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/aws-compute-and-storage-for-developers/`,note:`EC2 et l'Auto Scaling, Elastic Beanstalk et ses modes de déploiement, Amplify, CloudShell, et quand utiliser EBS, EFS ou S3.`,minutes:45,title:`EC2, Elastic Beanstalk, Amplify, EBS et EFS\xA0: calcul et stockage pour les développeurs`,kind:`Article`},{id:`aws-search-and-analytics-for-developers`,href:`/blog/aws/aws-search-and-analytics-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/aws-search-and-analytics-for-developers/`,note:`Athena pour faire du SQL sur S3, OpenSearch pour la recherche de texte, les endpoints et la Data API d'Aurora, et Amazon Quick pour les tableaux de bord.`,minutes:35,title:`Athena, OpenSearch, Aurora et Amazon Quick\xA0: recherche et analyse pour les développeurs`,kind:`Article`},{id:`aws-networking-compute-cheat-sheet`,href:`/blog/aws/aws-networking-compute-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-networking-compute-cheat-sheet/`,note:`La section sur une page\xA0: comment sortir d'un sous-réseau privé, les erreurs du load balancer, les déploiements Beanstalk, et EBS, EFS ou S3.`,minutes:10,title:`Aide-mémoire réseau et calcul AWS (DVA-C03)`,kind:`Article`},{id:`aws-networking-and-compute-quiz`,href:`/quiz/aws-networking-and-compute/`,url:`/fr/learning-paths/aws-developer-associate/aws-networking-and-compute-quiz/`,note:`Dix questions comme à l'examen sur les réseaux, les load balancers, Elastic Beanstalk, le stockage et la recherche.`,minutes:15,title:`Quiz AWS\xA0: réseau, calcul et analyse de données (DVA-C03)`,kind:`Quiz`}]},{title:`Messagerie et applications pilotées par les événements`,description:`Découplez les services avec des files, des topics et des événements, et faites en sorte qu'ils puissent être relancés sans risque.`,steps:[{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/fr/learning-paths/aws-developer-associate/message-queues-explained/`,note:`Les files, les topics, la livraison at-least-once (au moins une fois) et les dead-letter queues, avant de voir leurs noms chez AWS.`,minutes:30,title:`Files de messages et event streaming expliqués`,kind:`Article`},{id:`sqs-sns-eventbridge`,href:`/blog/aws/sqs-sns-eventbridge/`,url:`/fr/learning-paths/aws-developer-associate/sqs-sns-eventbridge/`,note:`Les files standard face aux files FIFO, le visibility timeout, le long polling, la diffusion (fan-out) avec SNS et les règles EventBridge\xA0: lequel choisir dans chaque scénario.`,minutes:45,title:`SQS, SNS et EventBridge\xA0: choisir le bon service de messagerie AWS`,kind:`Article`},{id:`kinesis-data-streams-and-firehose`,href:`/blog/aws/kinesis-data-streams-and-firehose/`,url:`/fr/learning-paths/aws-developer-associate/kinesis-data-streams-and-firehose/`,note:`Les shards, les clés de partition, plusieurs consommateurs et la relecture, et quand Firehose fait le travail sans code.`,minutes:35,title:`Kinesis Data Streams et Firehose\xA0: les données en streaming sur AWS`,kind:`Article`},{id:`aws-step-functions-explained`,href:`/blog/aws/aws-step-functions-explained/`,url:`/fr/learning-paths/aws-developer-associate/aws-step-functions-explained/`,note:`Les machines à états, les nouvelles tentatives et la gestion des erreurs, et quand utiliser les workflows Standard ou Express.`,minutes:30,title:`AWS Step Functions expliqué\xA0: orchestrer des workflows Lambda`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/fr/learning-paths/aws-developer-associate/idempotent-order-api/`,note:`Qui dit nouvelles tentatives dit doublons\xA0: grâce aux clés d'idempotence, un handler peut s'exécuter deux fois sans risque, comme l'exige la livraison at-least-once.`,minutes:30,title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`,kind:`Article`},{id:`aws-messaging-cheat-sheet`,href:`/blog/aws/aws-messaging-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-messaging-cheat-sheet/`,note:`La section sur une page\xA0: quel service choisir, les symptômes de SQS et leurs remèdes, et comment compter les shards Kinesis.`,minutes:10,title:`Aide-mémoire SQS, SNS, EventBridge et Kinesis (DVA-C03)`,kind:`Article`},{id:`aws-messaging-quiz`,href:`/quiz/aws-messaging/`,url:`/fr/learning-paths/aws-developer-associate/aws-messaging-quiz/`,note:`Dix questions comme à l'examen\xA0: quel service de messagerie choisir, et que faire quand un message échoue.`,minutes:15,title:`Quiz AWS\xA0: messagerie et événements (DVA-C03)`,kind:`Quiz`}]},{title:`Les services d'IA\xA0: Bedrock, AgentCore et Kiro`,description:`Nouveau dans DVA-C03\xA0: appelez des modèles d'IA depuis votre application, protégez-les, faites tourner des agents et développez avec des outils d'IA, dans tous les domaines de l'examen.`,steps:[{id:`amazon-bedrock-for-developers`,href:`/blog/aws/amazon-bedrock-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/amazon-bedrock-for-developers/`,note:"Appelez un modèle avec `Converse`, affichez la réponse au fil de l'eau, laissez-le utiliser des outils, répondez à partir de vos documents avec une knowledge base, et gérez le throttling et les coûts.",minutes:50,title:`Amazon Bedrock pour les développeurs\xA0: Converse, streaming, outils et bases de connaissances`,kind:`Article`},{id:`securing-ai-services-bedrock`,href:`/blog/aws/securing-ai-services-bedrock/`,url:`/fr/learning-paths/aws-developer-associate/securing-ai-services-bedrock/`,note:`Nouveau dans DVA-C03\xA0: les risques liés aux appels de services d'IA depuis votre code, et comment IAM, les garde-fous (guardrails) et le contrôle des entrées les réduisent.`,minutes:30,title:`Sécuriser l'IA dans votre application\xA0: Amazon Bedrock, Guardrails et injection de prompt`,kind:`Article`},{id:`amazon-bedrock-agentcore-explained`,href:`/blog/aws/amazon-bedrock-agentcore-explained/`,url:`/fr/learning-paths/aws-developer-associate/amazon-bedrock-agentcore-explained/`,note:`Ce qu'il faut pour faire tourner un agent avec de vrais utilisateurs\xA0: des sessions isolées, une mémoire, des outils, une identité et des traces, et quand un agent est inutile.`,minutes:35,title:`Amazon Bedrock AgentCore expliqué\xA0: exécuter des agents IA en production`,kind:`Article`},{id:`kiro-explained`,href:`/blog/aws/kiro-explained/`,url:`/fr/learning-paths/aws-developer-associate/kiro-explained/`,note:`L'outil de développement avec l'IA d'AWS\xA0: des specs que vous relisez avant le code, des fichiers de steering pour les règles de l'équipe, des hooks, des serveurs MCP et de bonnes habitudes.`,minutes:40,title:`Kiro expliqué\xA0: specs, steering, hooks et MCP sur AWS`,kind:`Article`},{id:`ai-assisted-development-on-aws`,href:`/blog/aws/ai-assisted-development-on-aws/`,url:`/fr/learning-paths/aws-developer-associate/ai-assisted-development-on-aws/`,note:`Nouveau dans DVA-C03\xA0: les outils d'IA pour le code, les tests, les pipelines et le dépannage, l'appel de services d'IA depuis votre application, et ce qu'il faut vérifier avant de faire confiance au résultat.`,minutes:25,title:`Développer avec l'IA sur AWS\xA0: code, tests, pipelines et dépannage`,kind:`Article`},{id:`aws-ai-services-cheat-sheet`,href:`/blog/aws/aws-ai-services-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-ai-services-cheat-sheet/`,note:`La section sur une page\xA0: Bedrock, AgentCore ou Kiro, les erreurs à connaître, et quel guardrail bloque quoi.`,minutes:10,title:`Aide-mémoire Bedrock, AgentCore et Kiro (DVA-C03)`,kind:`Article`},{id:`aws-ai-services-quiz`,href:`/quiz/aws-ai-services/`,url:`/fr/learning-paths/aws-developer-associate/aws-ai-services-quiz/`,note:`Dix questions comme à l'examen sur Bedrock, AgentCore et Kiro.`,minutes:15,title:`Quiz AWS\xA0: services d'IA et Kiro (DVA-C03)`,kind:`Quiz`}]},{title:`Sécurité`,description:`Domaine 2 (26\xA0%)\xA0: authentifiez les utilisateurs, autorisez les appels, chiffrez les données et protégez les secrets.`,steps:[{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/fr/learning-paths/aws-developer-associate/jwt-explained/`,note:`Les jetons que Cognito émet et qu'API Gateway vérifie\xA0: ce qu'ils contiennent et comment ils sont vérifiés.`,minutes:25,title:`JWT expliqué, son fonctionnement et quand s'en passer`,kind:`Article`},{id:`oauth2-and-openid-connect-explained`,href:`/blog/web/oauth2-and-openid-connect-explained/`,url:`/fr/learning-paths/aws-developer-associate/oauth2-and-openid-connect-explained/`,note:`Les flux derrière la page de connexion hébergée de Cognito et la fédération avec Google ou le fournisseur d'identité d'une entreprise.`,minutes:35,title:`OAuth 2.0 et OpenID Connect expliqués, avec le flux authorization code et PKCE`,kind:`Article`},{id:`amazon-cognito-explained`,href:`/blog/aws/amazon-cognito-explained/`,url:`/fr/learning-paths/aws-developer-associate/amazon-cognito-explained/`,note:`Connectez des utilisateurs avec les user pools, obtenez des identifiants AWS temporaires avec les identity pools, et protégez une API avec les deux.`,minutes:40,title:`Amazon Cognito expliqué\xA0: user pools et identity pools`,kind:`Article`},{id:`aws-encryption-and-secrets`,href:`/blog/aws/aws-encryption-and-secrets/`,url:`/fr/learning-paths/aws-developer-associate/aws-encryption-and-secrets/`,note:`Le chiffrement au repos et en transit, le chiffrement d'enveloppe avec KMS, et Secrets Manager face à Parameter Store.`,minutes:45,title:`Chiffrement et secrets sur AWS\xA0: KMS, chiffrement d'enveloppe et Secrets Manager`,kind:`Article`},{id:`aws-security-cheat-sheet`,href:`/blog/aws/aws-security-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-security-cheat-sheet/`,note:`La section sur une page\xA0: les deux pools de Cognito, le chiffrement d'enveloppe, le chiffrement S3, et où garder un secret.`,minutes:10,title:`Aide-mémoire Cognito, KMS et secrets (DVA-C03)`,kind:`Article`},{id:`aws-security-quiz`,href:`/quiz/aws-security/`,url:`/fr/learning-paths/aws-developer-associate/aws-security-quiz/`,note:`Dix questions comme à l'examen sur Cognito, KMS, les secrets, les certificats et les services d'IA.`,minutes:15,title:`Quiz AWS\xA0: sécurité (DVA-C03)`,kind:`Quiz`}]},{title:`Conteneurs, templates et tests`,description:`Le domaine 3 (22\xA0%), première partie\xA0: empaqueter le code et les conteneurs, décrire l'infrastructure dans un template, et tester à chaque niveau.`,steps:[{id:`docker`,href:`/blog/cheatsheet/docker/`,url:`/fr/learning-paths/aws-developer-associate/docker/`,note:`Les commandes Docker nécessaires pour construire et lancer les images de conteneur que Lambda, ECS et App Runner déploient.`,minutes:20,title:`Aide-mémoire Docker`,kind:`Cheat sheet`},{id:`dockerize-a-spring-boot-app`,href:`/blog/java/dockerize-a-spring-boot-app/`,url:`/fr/learning-paths/aws-developer-associate/dockerize-a-spring-boot-app/`,note:`Un vrai Dockerfile, les builds multi-stage et la taille des images\xA0: les compétences de build de conteneurs ajoutées par DVA-C03.`,minutes:30,title:`Dockeriser une app Spring Boot\xA0: Dockerfile et Docker Compose avec PostgreSQL`,kind:`Article`},{id:`containers-on-aws`,href:`/blog/aws/containers-on-aws/`,url:`/fr/learning-paths/aws-developer-associate/containers-on-aws/`,note:`ECR, les task definitions, les deux rôles d'ECS, Fargate ou EC2, et les probes sur EKS\xA0: les conteneurs comptent davantage dans DVA-C03.`,minutes:45,title:`Les conteneurs sur AWS\xA0: ECR, ECS, Fargate et EKS pour les développeurs`,kind:`Article`},{id:`aws-sam-and-cloudformation`,href:`/blog/aws/aws-sam-and-cloudformation/`,url:`/fr/learning-paths/aws-developer-associate/aws-sam-and-cloudformation/`,note:"Les templates, les raccourcis serverless de SAM, `sam local` pour les tests, et des stacks pour les environnements de dev, de test et de prod.",minutes:45,title:`AWS SAM et CloudFormation pour les développeurs\xA0: l'infrastructure as code`,kind:`Article`},{id:`testing-applications-on-aws`,href:`/blog/aws/testing-applications-on-aws/`,url:`/fr/learning-paths/aws-developer-associate/testing-applications-on-aws/`,note:"Des tests unitaires avec des mocks, `sam local` avec des événements de test, une stack de test par pull request, et des réglages modifiés à chaud avec AppConfig.",minutes:35,title:`Tester des applications sur AWS\xA0: mocks, événements de test et environnements`,kind:`Article`},{id:`aws-containers-sam-cheat-sheet`,href:`/blog/aws/aws-containers-sam-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-containers-sam-cheat-sheet/`,note:`La section sur une page\xA0: les deux rôles ECS, pourquoi un conteneur échoue, les erreurs CloudFormation et les commandes SAM.`,minutes:10,title:`Aide-mémoire conteneurs, SAM et CloudFormation (DVA-C03)`,kind:`Article`},{id:`aws-containers-and-testing-quiz`,href:`/quiz/aws-containers-and-testing/`,url:`/fr/learning-paths/aws-developer-associate/aws-containers-and-testing-quiz/`,note:`Dix questions comme à l'examen sur ECR, ECS, les templates, les tests en local et les feature flags.`,minutes:15,title:`Quiz AWS\xA0: conteneurs, SAM et tests (DVA-C03)`,kind:`Quiz`}]},{title:`CI/CD et mises en production sûres`,description:`Le domaine 3, seconde partie\xA0: automatiser les builds et les déploiements, et livrer d'abord à quelques utilisateurs.`,steps:[{id:`aws-cicd-codepipeline-codebuild-codedeploy`,href:`/blog/aws/aws-cicd-codepipeline-codebuild-codedeploy/`,url:`/fr/learning-paths/aws-developer-associate/aws-cicd-codepipeline-codebuild-codedeploy/`,note:"`buildspec.yml`, `appspec.yml`, les étapes d'un pipeline et les tests automatisés avant chaque déploiement.",minutes:45,title:`CI/CD sur AWS\xA0: CodePipeline, CodeBuild et CodeDeploy`,kind:`Article`},{id:`aws-deployment-strategies`,href:`/blog/aws/aws-deployment-strategies/`,url:`/fr/learning-paths/aws-developer-associate/aws-deployment-strategies/`,note:`Les déploiements all-at-once, rolling, blue/green et canary, les versions et les alias Lambda avec bascule progressive du trafic, et comment revenir en arrière.`,minutes:35,title:`Stratégies de déploiement sur AWS\xA0: blue/green, canary et alias Lambda`,kind:`Article`},{id:`aws-cicd-cheat-sheet`,href:`/blog/aws/aws-cicd-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-cicd-cheat-sheet/`,note:`La section sur une page\xA0: quel service utilise quel fichier, les stratégies de déploiement, les hooks et les retours en arrière.`,minutes:10,title:`Aide-mémoire CI/CD et déploiements AWS (DVA-C03)`,kind:`Article`},{id:`aws-cicd-quiz`,href:`/quiz/aws-cicd/`,url:`/fr/learning-paths/aws-developer-associate/aws-cicd-quiz/`,note:`Dix questions comme à l'examen sur les pipelines, le transfert progressif du trafic, les rollbacks et le code généré.`,minutes:15,title:`Quiz AWS\xA0: CI/CD et déploiements (DVA-C03)`,kind:`Quiz`}]},{title:`Dépannage et optimisation`,description:`Domaine 4 (22\xA0%)\xA0: trouvez la cause racine avec les logs, les métriques et les traces, puis optimisez les performances et les coûts.`,steps:[{id:`amazon-cloudwatch-for-developers`,href:`/blog/aws/amazon-cloudwatch-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/amazon-cloudwatch-for-developers/`,note:`Les logs structurés, les requêtes Logs Insights, l'embedded metric format et des alarmes qui préviennent pour les bons événements.`,minutes:45,title:`Amazon CloudWatch pour les développeurs\xA0: logs structurés, métriques et alarmes`,kind:`Article`},{id:`aws-x-ray-tracing`,href:`/blog/aws/aws-x-ray-tracing/`,url:`/fr/learning-paths/aws-developer-associate/aws-x-ray-tracing/`,note:`Les segments, les sous-segments, les annotations et la service map, pour voir où une requête passe son temps.`,minutes:30,title:`Le tracing avec AWS X-Ray\xA0: trouver l'appel lent`,kind:`Article`},{id:`troubleshooting-aws-applications`,href:`/blog/aws/troubleshooting-aws-applications/`,url:`/fr/learning-paths/aws-developer-associate/troubleshooting-aws-applications/`,note:`Une méthode pour les questions de mise en situation\xA0: lire l'erreur, distinguer un problème de permission d'un problème de réseau, suivre un événement perdu, comprendre un déploiement en échec.`,minutes:40,title:`Dépanner des applications AWS\xA0: codes d'erreur, déploiements ratés et health checks`,kind:`Article`},{id:`tuning-aws-lambda`,href:`/blog/aws/tuning-aws-lambda/`,url:`/fr/learning-paths/aws-developer-associate/tuning-aws-lambda/`,note:`La mémoire et le processeur, la concurrence réservée et provisionnée, la réutilisation des connexions et SnapStart.`,minutes:35,title:`Optimiser AWS Lambda\xA0: mémoire, concurrence et cold starts`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/fr/learning-paths/aws-developer-associate/http-caching-explained/`,note:`Cache-Control et les TTL, la base des questions sur le cache de CloudFront et d'API Gateway.`,minutes:25,title:`Le cache HTTP expliqué avec Cache-Control et ETag`,kind:`Article`},{id:`aws-troubleshooting-cheat-sheet`,href:`/blog/aws/aws-troubleshooting-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-troubleshooting-cheat-sheet/`,note:`La section sur une page\xA0: quel outil répond à quelle question, les codes d'erreur, et la concurrence réservée ou provisionnée.`,minutes:10,title:`Aide-mémoire dépannage et optimisation AWS (DVA-C03)`,kind:`Article`},{id:`aws-troubleshooting-and-optimization-quiz`,href:`/quiz/aws-troubleshooting-and-optimization/`,url:`/fr/learning-paths/aws-developer-associate/aws-troubleshooting-and-optimization-quiz/`,note:`Dix questions comme à l'examen sur les métriques, les traces, les codes d'erreur, les health checks et la concurrence.`,minutes:15,title:`Quiz AWS\xA0: dépannage et optimisation (DVA-C03)`,kind:`Quiz`}]},{title:`Entraînement à l'examen`,description:`Vérifiez ce que vous savez, comblez vos lacunes et habituez-vous aux questions à scénario de l'examen.`,steps:[{id:`aws-quiz`,href:`/quiz/aws/`,url:`/fr/learning-paths/aws-developer-associate/aws-quiz/`,note:`Un court quiz sur les principaux services AWS, avec une explication pour chaque réponse.`,minutes:10,title:`Quiz AWS`,kind:`Quiz`},{id:`aws-interview-questions`,href:`/interview/aws/`,url:`/fr/learning-paths/aws-developer-associate/aws-interview-questions/`,note:`Des questions d'entretien sur IAM, le réseau VPC, les bases de données, la messagerie et la conception, pour vérifier que vous savez expliquer le pourquoi.`,minutes:30,title:`Questions d'entretien AWS`,kind:`Interview questions`},{id:`aws-developer-associate-study-guide`,href:`/blog/aws/aws-developer-associate-study-guide/`,url:`/fr/learning-paths/aws-developer-associate/aws-developer-associate-study-guide/`,note:`Les quatre domaines et leur poids, les services qui reviennent le plus souvent, et comment lire les questions à scénario.`,minutes:30,title:`AWS Developer Associate (DVA-C03)\xA0: le guide de révision`,kind:`Article`},{id:`aws-developer-associate-cheat-sheet`,href:`/blog/aws/aws-developer-associate-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-developer-associate-cheat-sheet/`,note:`Tout l'examen sur une page\xA0: les nombres à connaître par cœur, les paires que l'on confond, et les réflexes. À lire la veille.`,minutes:15,title:`Aide-mémoire AWS Developer Associate\xA0: tout l'examen (DVA-C03)`,kind:`Article`},{id:`aws-developer-associate-practice-exam`,href:`/exams/aws-developer-associate/`,url:`/fr/learning-paths/aws-developer-associate/aws-developer-associate-practice-exam/`,note:`65 questions à scénario en 130 minutes, comme au vrai examen, réparties selon le poids des domaines, avec un score par domaine et une explication pour chaque réponse. Visez 72\xA0% ou plus.`,minutes:130,title:`AWS Developer Associate (DVA-C03)\xA0: examen blanc`,kind:`Practice exam`},{id:`aws-developer-associate-2-practice-exam`,href:`/exams/aws-developer-associate-2/`,url:`/fr/learning-paths/aws-developer-associate/aws-developer-associate-2-practice-exam/`,note:`45 nouvelles questions en 90 minutes, au même rythme. À faire quelques jours après le premier, une fois votre domaine le plus faible revu.`,minutes:90,title:`AWS Developer Associate 2 (DVA-C03)\xA0: examen blanc`,kind:`Practice exam`},{id:`aws-developer-associate-3-practice-exam`,href:`/exams/aws-developer-associate-3/`,url:`/fr/learning-paths/aws-developer-associate/aws-developer-associate-3-practice-exam/`,note:`Les 45 dernières questions, en 90 minutes. À faire dans la semaine avant l'examen, en reprenant chaque question ratée.`,minutes:90,title:`AWS Developer Associate 3 (DVA-C03)\xA0: examen blanc`,kind:`Practice exam`}]}]},stepId:`aws-containers-sam-cheat-sheet`,html:`<p>Les conteneurs comptent plus dans DVA-C03 qu&#39;avant. Apprenez d&#39;abord les deux rôles d&#39;ECS\xA0: ils reviennent dans beaucoup de questions.</p>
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
`,headings:[{id:`mots-cles-et-reponses`,text:`Mots-clés et réponses`},{id:`les-deux-roles-d-ecs`,text:`Les deux rôles d'ECS`},{id:`les-mots-d-ecs`,text:`Les mots d'ECS`},{id:`un-conteneur-echoue-pourquoi`,text:`Un conteneur échoue\xA0: pourquoi\xA0?`},{id:`les-fonctions-de-cloudformation`,text:`Les fonctions de CloudFormation`},{id:`une-stack-echoue-que-faire`,text:`Une stack échoue\xA0: que faire\xA0?`},{id:`les-commandes-sam`,text:`Les commandes SAM`},{id:`ou-mettre-un-reglage`,text:`Où mettre un réglage\xA0?`},{id:`les-pieges-de-derniere-minute`,text:`Les pièges de dernière minute`}],article:{urlPath:`/fr/blog/aws/aws-containers-sam-cheat-sheet/`,date:`2026-12-29`}})})}));