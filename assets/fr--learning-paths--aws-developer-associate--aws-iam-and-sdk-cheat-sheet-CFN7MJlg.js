import{j as e,t}from"./LoaderHider-BeSmDfr_.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./LearningPathPage-BIGTlkhW.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`aws-developer-associate`,name:`AWS Developer Associate`,description:`Un parcours pas à pas pour réussir l'examen AWS Certified Developer – Associate (DVA-C03)\xA0: Lambda, DynamoDB, S3, la messagerie, le réseau, Bedrock et Kiro, la sécurité, le CI/CD, la surveillance et l'optimisation, en suivant les quatre domaines du guide de l'examen.`,keywords:`aws developer associate, dva-c03, guide de révision aws certified developer associate, parcours aws developer associate, préparation dva-c03, dva-c03 bedrock kiro, examen aws lambda dynamodb, roadmap certification développeur aws, comment réussir aws developer associate`,level:`Intermediate`,prerequisites:`savoir programmer dans un langage (Python, JavaScript ou Java) et savoir ce qu'est une API HTTP.`,accentClassName:`bg-yellow-500`,stages:[{title:`Les bases d'AWS`,description:`Avant de construire sur AWS, connaissez les bases\xA0: les régions, les services principaux, et comment votre code prouve son identité avec IAM.`,steps:[{id:`aws-cloud-practitioner-practice-exam`,href:`/exams/aws-cloud-practitioner/`,url:`/fr/learning-paths/aws-developer-associate/aws-cloud-practitioner-practice-exam/`,note:`Une vérification rapide des bases du cloud que l'examen Developer suppose acquises\xA0: les régions, les services principaux, la tarification et la responsabilité partagée.`,minutes:60,title:`AWS Cloud Practitioner (CLF-C02)\xA0: examen blanc`,kind:`Practice exam`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/fr/learning-paths/aws-developer-associate/aws-iam-explained/`,note:`Chaque domaine de l'examen utilise IAM\xA0: les rôles pour Lambda et EC2, l'évaluation des politiques, le moindre privilège, et pourquoi le code ne devrait jamais contenir de clés à longue durée de vie.`,minutes:45,title:`AWS IAM expliqué\xA0: utilisateurs, rôles et politiques pour les développeurs`,kind:`Article`},{id:`aws-cli-and-sdks`,href:`/blog/aws/aws-cli-and-sdks/`,url:`/fr/learning-paths/aws-developer-associate/aws-cli-and-sdks/`,note:`Comment le SDK trouve les identifiants, réessaie avec un délai exponentiel et parcourt les résultats page par page\xA0: des questions que l'examen adore.`,minutes:30,title:`AWS CLI et SDK\xA0: identifiants, régions, nouvelles tentatives et pagination`,kind:`Article`},{id:`aws-iam-and-sdk-cheat-sheet`,href:`/blog/aws/aws-iam-and-sdk-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-iam-and-sdk-cheat-sheet/`,note:`La section sur une page\xA0: quelle politique l'emporte, les appels STS, l'ordre des identifiants, et quoi réessayer.`,minutes:10,title:`Aide-mémoire AWS IAM et SDK (DVA-C03)`,kind:`Article`},{id:`aws-iam-and-sdk-quiz`,href:`/quiz/aws-iam-and-sdk/`,url:`/fr/learning-paths/aws-developer-associate/aws-iam-and-sdk-quiz/`,note:`Dix questions comme à l'examen sur les rôles, l'évaluation des politiques, STS et le SDK, avec une explication pour chaque réponse.`,minutes:15,title:`Quiz AWS IAM et SDK (DVA-C03)`,kind:`Quiz`}]},{title:`Des API serverless avec Lambda`,description:`Le domaine 1 est la plus grande partie de l'examen (30\xA0%), et Lambda est en son centre. Apprenez comment les fonctions s'exécutent, sont déclenchées et sont exposées sous forme d'API.`,steps:[{id:`aws-lambda-explained`,href:`/blog/aws/aws-lambda-explained/`,url:`/fr/learning-paths/aws-developer-associate/aws-lambda-explained/`,note:`Le cycle de vie d'une fonction, l'environnement d'exécution, les variables d'environnement, les layers, et les images de conteneur comme package de déploiement.`,minutes:45,title:`AWS Lambda expliqué\xA0: handlers, événements, layers et variables d'environnement`,kind:`Article`},{id:`lambda-invocations-explained`,href:`/blog/aws/lambda-invocations-explained/`,url:`/fr/learning-paths/aws-developer-associate/lambda-invocations-explained/`,note:`Qui réessaie en cas d'échec dans chaque mode, les destinations et les dead-letter queues, et le traitement par lots depuis SQS, Kinesis et DynamoDB Streams.`,minutes:40,title:`Invocations Lambda\xA0: synchrones, asynchrones et event source mappings`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/fr/learning-paths/aws-developer-associate/rest-api-design-best-practices/`,note:`Les URL, les codes de statut, les erreurs et la pagination\xA0: la conception d'API que l'examen attend derrière API Gateway.`,minutes:20,title:`10 règles pour concevoir une API REST qui vieillit bien`,kind:`Article`},{id:`amazon-api-gateway-explained`,href:`/blog/aws/amazon-api-gateway-explained/`,url:`/fr/learning-paths/aws-developer-associate/amazon-api-gateway-explained/`,note:`Les intégrations, les stages et leurs variables, le throttling, le cache, les authorizers et CORS sur API Gateway.`,minutes:40,title:`Amazon API Gateway expliqué\xA0: API REST, HTTP et WebSocket`,kind:`Article`},{id:`cors-explained`,href:`/blog/web/cors-explained/`,url:`/fr/learning-paths/aws-developer-associate/cors-explained/`,note:`L'erreur du navigateur qui se cache derrière beaucoup de questions sur API Gateway, et les en-têtes qui la corrigent.`,minutes:20,title:`Pourquoi CORS bloque votre fetch et comment le corriger`,kind:`Article`},{id:`aws-lambda-api-gateway-cheat-sheet`,href:`/blog/aws/aws-lambda-api-gateway-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-lambda-api-gateway-cheat-sheet/`,note:`La section sur une page\xA0: les limites, qui réessaie, HTTP API ou REST API, les autorisations et les codes d'erreur.`,minutes:10,title:`Aide-mémoire AWS Lambda et API Gateway (DVA-C03)`,kind:`Article`},{id:`aws-lambda-and-api-gateway-quiz`,href:`/quiz/aws-lambda-and-api-gateway/`,url:`/fr/learning-paths/aws-developer-associate/aws-lambda-and-api-gateway-quiz/`,note:`Dix questions comme à l'examen sur les réglages de Lambda, les invocations en échec, les stages, les authorizers et CORS.`,minutes:15,title:`Quiz AWS Lambda et API Gateway (DVA-C03)`,kind:`Quiz`}]},{title:`Le stockage des données`,description:`Choisissez le bon stockage et utilisez-le bien\xA0: la conception des clés DynamoDB, S3 depuis le code, et un cache devant les deux.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/fr/learning-paths/aws-developer-associate/sql-vs-nosql/`,note:`Les bases relationnelles face aux bases clé-valeur et orientées documents, pour comprendre les compromis de DynamoDB.`,minutes:30,title:`SQL ou NoSQL\xA0: comment choisir sa base de données`,kind:`Article`},{id:`amazon-dynamodb-for-developers`,href:`/blog/aws/amazon-dynamodb-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/amazon-dynamodb-for-developers/`,note:`Les clés de partition et de tri, les GSI et les LSI, query face à scan, les écritures conditionnelles, le TTL, les streams et les modes de capacité\xA0: le sujet le plus testé sur les données.`,minutes:60,title:`Amazon DynamoDB pour les développeurs\xA0: clés, index, requêtes et capacité`,kind:`Article`},{id:`amazon-s3-for-developers`,href:`/blog/aws/amazon-s3-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/amazon-s3-for-developers/`,note:`Les envois multipart, les URL présignées, les classes de stockage, les règles de cycle de vie et les événements S3 qui déclenchent Lambda.`,minutes:40,title:`Amazon S3 pour les développeurs\xA0: envois, URL présignées et événements`,kind:`Article`},{id:`distributed-cache`,href:`/blog/system-design/distributed-cache/`,url:`/fr/learning-paths/aws-developer-associate/distributed-cache/`,note:`Le cache-aside, le write-through et les TTL\xA0: les patterns derrière les questions sur ElastiCache et DAX.`,minutes:40,title:`Concevoir un cache distribué`,kind:`Article`},{id:`aws-caching-and-relational-databases`,href:`/blog/aws/aws-caching-and-relational-databases/`,url:`/fr/learning-paths/aws-developer-associate/aws-caching-and-relational-databases/`,note:`Choisissez une base selon la façon dont vous lisez les données, puis placez un cache devant\xA0: réplicas et RDS Proxy, lazy loading et write-through, DAX, et la clé de cache de CloudFront.`,minutes:40,title:`RDS, ElastiCache, DAX et CloudFront\xA0: données et cache sur AWS`,kind:`Article`},{id:`aws-data-stores-cheat-sheet`,href:`/blog/aws/aws-data-stores-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-data-stores-cheat-sheet/`,note:`La section sur une page\xA0: le calcul de capacité, GSI ou LSI, les classes de stockage S3, et quel cache choisir.`,minutes:10,title:`Aide-mémoire DynamoDB, S3 et cache (DVA-C03)`,kind:`Article`},{id:`aws-data-stores-quiz`,href:`/quiz/aws-data-stores/`,url:`/fr/learning-paths/aws-developer-associate/aws-data-stores-quiz/`,note:`Dix questions comme à l'examen sur les clés, les index, la capacité, les envois de fichiers et les caches.`,minutes:15,title:`Quiz AWS\xA0: stockage et bases de données (DVA-C03)`,kind:`Quiz`}]},{title:`Réseau, calcul et analyse de données`,description:`Les services autour de votre code, eux aussi au programme de l'examen\xA0: comment une requête traverse un réseau, où vivent les applications et les fichiers, et comment chercher et analyser des données.`,steps:[{id:`aws-networking-for-developers`,href:`/blog/aws/aws-networking-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/aws-networking-for-developers/`,note:`Les sous-réseaux, les security groups, les VPC endpoints et PrivateLink, les load balancers et leurs erreurs 502, 503 et 504, Route 53 et WAF\xA0: de quoi savoir ce qui bloque une requête.`,minutes:45,title:`Le réseau AWS pour les développeurs\xA0: VPC, load balancers, Route 53, PrivateLink et WAF`,kind:`Article`},{id:`aws-compute-and-storage-for-developers`,href:`/blog/aws/aws-compute-and-storage-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/aws-compute-and-storage-for-developers/`,note:`EC2 et l'Auto Scaling, Elastic Beanstalk et ses modes de déploiement, Amplify, CloudShell, et quand utiliser EBS, EFS ou S3.`,minutes:45,title:`EC2, Elastic Beanstalk, Amplify, EBS et EFS\xA0: calcul et stockage pour les développeurs`,kind:`Article`},{id:`aws-search-and-analytics-for-developers`,href:`/blog/aws/aws-search-and-analytics-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/aws-search-and-analytics-for-developers/`,note:`Athena pour faire du SQL sur S3, OpenSearch pour la recherche de texte, les endpoints et la Data API d'Aurora, et Amazon Quick pour les tableaux de bord.`,minutes:35,title:`Athena, OpenSearch, Aurora et Amazon Quick\xA0: recherche et analyse pour les développeurs`,kind:`Article`},{id:`aws-networking-compute-cheat-sheet`,href:`/blog/aws/aws-networking-compute-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-networking-compute-cheat-sheet/`,note:`La section sur une page\xA0: comment sortir d'un sous-réseau privé, les erreurs du load balancer, les déploiements Beanstalk, et EBS, EFS ou S3.`,minutes:10,title:`Aide-mémoire réseau et calcul AWS (DVA-C03)`,kind:`Article`},{id:`aws-networking-and-compute-quiz`,href:`/quiz/aws-networking-and-compute/`,url:`/fr/learning-paths/aws-developer-associate/aws-networking-and-compute-quiz/`,note:`Dix questions comme à l'examen sur les réseaux, les load balancers, Elastic Beanstalk, le stockage et la recherche.`,minutes:15,title:`Quiz AWS\xA0: réseau, calcul et analyse de données (DVA-C03)`,kind:`Quiz`}]},{title:`Messagerie et applications pilotées par les événements`,description:`Découplez les services avec des files, des topics et des événements, et faites en sorte qu'ils puissent être relancés sans risque.`,steps:[{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/fr/learning-paths/aws-developer-associate/message-queues-explained/`,note:`Les files, les topics, la livraison at-least-once (au moins une fois) et les dead-letter queues, avant de voir leurs noms chez AWS.`,minutes:30,title:`Files de messages et event streaming expliqués`,kind:`Article`},{id:`sqs-sns-eventbridge`,href:`/blog/aws/sqs-sns-eventbridge/`,url:`/fr/learning-paths/aws-developer-associate/sqs-sns-eventbridge/`,note:`Les files standard face aux files FIFO, le visibility timeout, le long polling, la diffusion (fan-out) avec SNS et les règles EventBridge\xA0: lequel choisir dans chaque scénario.`,minutes:45,title:`SQS, SNS et EventBridge\xA0: choisir le bon service de messagerie AWS`,kind:`Article`},{id:`kinesis-data-streams-and-firehose`,href:`/blog/aws/kinesis-data-streams-and-firehose/`,url:`/fr/learning-paths/aws-developer-associate/kinesis-data-streams-and-firehose/`,note:`Les shards, les clés de partition, plusieurs consommateurs et la relecture, et quand Firehose fait le travail sans code.`,minutes:35,title:`Kinesis Data Streams et Firehose\xA0: les données en streaming sur AWS`,kind:`Article`},{id:`aws-step-functions-explained`,href:`/blog/aws/aws-step-functions-explained/`,url:`/fr/learning-paths/aws-developer-associate/aws-step-functions-explained/`,note:`Les machines à états, les nouvelles tentatives et la gestion des erreurs, et quand utiliser les workflows Standard ou Express.`,minutes:30,title:`AWS Step Functions expliqué\xA0: orchestrer des workflows Lambda`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/fr/learning-paths/aws-developer-associate/idempotent-order-api/`,note:`Qui dit nouvelles tentatives dit doublons\xA0: grâce aux clés d'idempotence, un handler peut s'exécuter deux fois sans risque, comme l'exige la livraison at-least-once.`,minutes:30,title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`,kind:`Article`},{id:`aws-messaging-cheat-sheet`,href:`/blog/aws/aws-messaging-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-messaging-cheat-sheet/`,note:`La section sur une page\xA0: quel service choisir, les symptômes de SQS et leurs remèdes, et comment compter les shards Kinesis.`,minutes:10,title:`Aide-mémoire SQS, SNS, EventBridge et Kinesis (DVA-C03)`,kind:`Article`},{id:`aws-messaging-quiz`,href:`/quiz/aws-messaging/`,url:`/fr/learning-paths/aws-developer-associate/aws-messaging-quiz/`,note:`Dix questions comme à l'examen\xA0: quel service de messagerie choisir, et que faire quand un message échoue.`,minutes:15,title:`Quiz AWS\xA0: messagerie et événements (DVA-C03)`,kind:`Quiz`}]},{title:`Les services d'IA\xA0: Bedrock, AgentCore et Kiro`,description:`Nouveau dans DVA-C03\xA0: appelez des modèles d'IA depuis votre application, protégez-les, faites tourner des agents et développez avec des outils d'IA, dans tous les domaines de l'examen.`,steps:[{id:`amazon-bedrock-for-developers`,href:`/blog/aws/amazon-bedrock-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/amazon-bedrock-for-developers/`,note:"Appelez un modèle avec `Converse`, affichez la réponse au fil de l'eau, laissez-le utiliser des outils, répondez à partir de vos documents avec une knowledge base, et gérez le throttling et les coûts.",minutes:50,title:`Amazon Bedrock pour les développeurs\xA0: Converse, streaming, outils et bases de connaissances`,kind:`Article`},{id:`securing-ai-services-bedrock`,href:`/blog/aws/securing-ai-services-bedrock/`,url:`/fr/learning-paths/aws-developer-associate/securing-ai-services-bedrock/`,note:`Nouveau dans DVA-C03\xA0: les risques liés aux appels de services d'IA depuis votre code, et comment IAM, les garde-fous (guardrails) et le contrôle des entrées les réduisent.`,minutes:30,title:`Sécuriser l'IA dans votre application\xA0: Amazon Bedrock, Guardrails et injection de prompt`,kind:`Article`},{id:`amazon-bedrock-agentcore-explained`,href:`/blog/aws/amazon-bedrock-agentcore-explained/`,url:`/fr/learning-paths/aws-developer-associate/amazon-bedrock-agentcore-explained/`,note:`Ce qu'il faut pour faire tourner un agent avec de vrais utilisateurs\xA0: des sessions isolées, une mémoire, des outils, une identité et des traces, et quand un agent est inutile.`,minutes:35,title:`Amazon Bedrock AgentCore expliqué\xA0: exécuter des agents IA en production`,kind:`Article`},{id:`kiro-explained`,href:`/blog/aws/kiro-explained/`,url:`/fr/learning-paths/aws-developer-associate/kiro-explained/`,note:`L'outil de développement avec l'IA d'AWS\xA0: des specs que vous relisez avant le code, des fichiers de steering pour les règles de l'équipe, des hooks, des serveurs MCP et de bonnes habitudes.`,minutes:40,title:`Kiro expliqué\xA0: specs, steering, hooks et MCP sur AWS`,kind:`Article`},{id:`ai-assisted-development-on-aws`,href:`/blog/aws/ai-assisted-development-on-aws/`,url:`/fr/learning-paths/aws-developer-associate/ai-assisted-development-on-aws/`,note:`Nouveau dans DVA-C03\xA0: les outils d'IA pour le code, les tests, les pipelines et le dépannage, l'appel de services d'IA depuis votre application, et ce qu'il faut vérifier avant de faire confiance au résultat.`,minutes:25,title:`Développer avec l'IA sur AWS\xA0: code, tests, pipelines et dépannage`,kind:`Article`},{id:`aws-ai-services-cheat-sheet`,href:`/blog/aws/aws-ai-services-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-ai-services-cheat-sheet/`,note:`La section sur une page\xA0: Bedrock, AgentCore ou Kiro, les erreurs à connaître, et quel guardrail bloque quoi.`,minutes:10,title:`Aide-mémoire Bedrock, AgentCore et Kiro (DVA-C03)`,kind:`Article`},{id:`aws-ai-services-quiz`,href:`/quiz/aws-ai-services/`,url:`/fr/learning-paths/aws-developer-associate/aws-ai-services-quiz/`,note:`Dix questions comme à l'examen sur Bedrock, AgentCore et Kiro.`,minutes:15,title:`Quiz AWS\xA0: services d'IA et Kiro (DVA-C03)`,kind:`Quiz`}]},{title:`Sécurité`,description:`Domaine 2 (26\xA0%)\xA0: authentifiez les utilisateurs, autorisez les appels, chiffrez les données et protégez les secrets.`,steps:[{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/fr/learning-paths/aws-developer-associate/jwt-explained/`,note:`Les jetons que Cognito émet et qu'API Gateway vérifie\xA0: ce qu'ils contiennent et comment ils sont vérifiés.`,minutes:25,title:`JWT expliqué, son fonctionnement et quand s'en passer`,kind:`Article`},{id:`oauth2-and-openid-connect-explained`,href:`/blog/web/oauth2-and-openid-connect-explained/`,url:`/fr/learning-paths/aws-developer-associate/oauth2-and-openid-connect-explained/`,note:`Les flux derrière la page de connexion hébergée de Cognito et la fédération avec Google ou le fournisseur d'identité d'une entreprise.`,minutes:35,title:`OAuth 2.0 et OpenID Connect expliqués, avec le flux authorization code et PKCE`,kind:`Article`},{id:`amazon-cognito-explained`,href:`/blog/aws/amazon-cognito-explained/`,url:`/fr/learning-paths/aws-developer-associate/amazon-cognito-explained/`,note:`Connectez des utilisateurs avec les user pools, obtenez des identifiants AWS temporaires avec les identity pools, et protégez une API avec les deux.`,minutes:40,title:`Amazon Cognito expliqué\xA0: user pools et identity pools`,kind:`Article`},{id:`aws-encryption-and-secrets`,href:`/blog/aws/aws-encryption-and-secrets/`,url:`/fr/learning-paths/aws-developer-associate/aws-encryption-and-secrets/`,note:`Le chiffrement au repos et en transit, le chiffrement d'enveloppe avec KMS, et Secrets Manager face à Parameter Store.`,minutes:45,title:`Chiffrement et secrets sur AWS\xA0: KMS, chiffrement d'enveloppe et Secrets Manager`,kind:`Article`},{id:`aws-security-cheat-sheet`,href:`/blog/aws/aws-security-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-security-cheat-sheet/`,note:`La section sur une page\xA0: les deux pools de Cognito, le chiffrement d'enveloppe, le chiffrement S3, et où garder un secret.`,minutes:10,title:`Aide-mémoire Cognito, KMS et secrets (DVA-C03)`,kind:`Article`},{id:`aws-security-quiz`,href:`/quiz/aws-security/`,url:`/fr/learning-paths/aws-developer-associate/aws-security-quiz/`,note:`Dix questions comme à l'examen sur Cognito, KMS, les secrets, les certificats et les services d'IA.`,minutes:15,title:`Quiz AWS\xA0: sécurité (DVA-C03)`,kind:`Quiz`}]},{title:`Conteneurs, templates et tests`,description:`Le domaine 3 (22\xA0%), première partie\xA0: empaqueter le code et les conteneurs, décrire l'infrastructure dans un template, et tester à chaque niveau.`,steps:[{id:`docker`,href:`/blog/cheatsheet/docker/`,url:`/fr/learning-paths/aws-developer-associate/docker/`,note:`Les commandes Docker nécessaires pour construire et lancer les images de conteneur que Lambda, ECS et App Runner déploient.`,minutes:20,title:`Aide-mémoire Docker`,kind:`Cheat sheet`},{id:`dockerize-a-spring-boot-app`,href:`/blog/java/dockerize-a-spring-boot-app/`,url:`/fr/learning-paths/aws-developer-associate/dockerize-a-spring-boot-app/`,note:`Un vrai Dockerfile, les builds multi-stage et la taille des images\xA0: les compétences de build de conteneurs ajoutées par DVA-C03.`,minutes:30,title:`Dockeriser une app Spring Boot\xA0: Dockerfile et Docker Compose avec PostgreSQL`,kind:`Article`},{id:`containers-on-aws`,href:`/blog/aws/containers-on-aws/`,url:`/fr/learning-paths/aws-developer-associate/containers-on-aws/`,note:`ECR, les task definitions, les deux rôles d'ECS, Fargate ou EC2, et les probes sur EKS\xA0: les conteneurs comptent davantage dans DVA-C03.`,minutes:45,title:`Les conteneurs sur AWS\xA0: ECR, ECS, Fargate et EKS pour les développeurs`,kind:`Article`},{id:`aws-sam-and-cloudformation`,href:`/blog/aws/aws-sam-and-cloudformation/`,url:`/fr/learning-paths/aws-developer-associate/aws-sam-and-cloudformation/`,note:"Les templates, les raccourcis serverless de SAM, `sam local` pour les tests, et des stacks pour les environnements de dev, de test et de prod.",minutes:45,title:`AWS SAM et CloudFormation pour les développeurs\xA0: l'infrastructure as code`,kind:`Article`},{id:`testing-applications-on-aws`,href:`/blog/aws/testing-applications-on-aws/`,url:`/fr/learning-paths/aws-developer-associate/testing-applications-on-aws/`,note:"Des tests unitaires avec des mocks, `sam local` avec des événements de test, une stack de test par pull request, et des réglages modifiés à chaud avec AppConfig.",minutes:35,title:`Tester des applications sur AWS\xA0: mocks, événements de test et environnements`,kind:`Article`},{id:`aws-containers-sam-cheat-sheet`,href:`/blog/aws/aws-containers-sam-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-containers-sam-cheat-sheet/`,note:`La section sur une page\xA0: les deux rôles ECS, pourquoi un conteneur échoue, les erreurs CloudFormation et les commandes SAM.`,minutes:10,title:`Aide-mémoire conteneurs, SAM et CloudFormation (DVA-C03)`,kind:`Article`},{id:`aws-containers-and-testing-quiz`,href:`/quiz/aws-containers-and-testing/`,url:`/fr/learning-paths/aws-developer-associate/aws-containers-and-testing-quiz/`,note:`Dix questions comme à l'examen sur ECR, ECS, les templates, les tests en local et les feature flags.`,minutes:15,title:`Quiz AWS\xA0: conteneurs, SAM et tests (DVA-C03)`,kind:`Quiz`}]},{title:`CI/CD et mises en production sûres`,description:`Le domaine 3, seconde partie\xA0: automatiser les builds et les déploiements, et livrer d'abord à quelques utilisateurs.`,steps:[{id:`aws-cicd-codepipeline-codebuild-codedeploy`,href:`/blog/aws/aws-cicd-codepipeline-codebuild-codedeploy/`,url:`/fr/learning-paths/aws-developer-associate/aws-cicd-codepipeline-codebuild-codedeploy/`,note:"`buildspec.yml`, `appspec.yml`, les étapes d'un pipeline et les tests automatisés avant chaque déploiement.",minutes:45,title:`CI/CD sur AWS\xA0: CodePipeline, CodeBuild et CodeDeploy`,kind:`Article`},{id:`aws-deployment-strategies`,href:`/blog/aws/aws-deployment-strategies/`,url:`/fr/learning-paths/aws-developer-associate/aws-deployment-strategies/`,note:`Les déploiements all-at-once, rolling, blue/green et canary, les versions et les alias Lambda avec bascule progressive du trafic, et comment revenir en arrière.`,minutes:35,title:`Stratégies de déploiement sur AWS\xA0: blue/green, canary et alias Lambda`,kind:`Article`},{id:`aws-cicd-cheat-sheet`,href:`/blog/aws/aws-cicd-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-cicd-cheat-sheet/`,note:`La section sur une page\xA0: quel service utilise quel fichier, les stratégies de déploiement, les hooks et les retours en arrière.`,minutes:10,title:`Aide-mémoire CI/CD et déploiements AWS (DVA-C03)`,kind:`Article`},{id:`aws-cicd-quiz`,href:`/quiz/aws-cicd/`,url:`/fr/learning-paths/aws-developer-associate/aws-cicd-quiz/`,note:`Dix questions comme à l'examen sur les pipelines, le transfert progressif du trafic, les rollbacks et le code généré.`,minutes:15,title:`Quiz AWS\xA0: CI/CD et déploiements (DVA-C03)`,kind:`Quiz`}]},{title:`Dépannage et optimisation`,description:`Domaine 4 (22\xA0%)\xA0: trouvez la cause racine avec les logs, les métriques et les traces, puis optimisez les performances et les coûts.`,steps:[{id:`amazon-cloudwatch-for-developers`,href:`/blog/aws/amazon-cloudwatch-for-developers/`,url:`/fr/learning-paths/aws-developer-associate/amazon-cloudwatch-for-developers/`,note:`Les logs structurés, les requêtes Logs Insights, l'embedded metric format et des alarmes qui préviennent pour les bons événements.`,minutes:45,title:`Amazon CloudWatch pour les développeurs\xA0: logs structurés, métriques et alarmes`,kind:`Article`},{id:`aws-x-ray-tracing`,href:`/blog/aws/aws-x-ray-tracing/`,url:`/fr/learning-paths/aws-developer-associate/aws-x-ray-tracing/`,note:`Les segments, les sous-segments, les annotations et la service map, pour voir où une requête passe son temps.`,minutes:30,title:`Le tracing avec AWS X-Ray\xA0: trouver l'appel lent`,kind:`Article`},{id:`troubleshooting-aws-applications`,href:`/blog/aws/troubleshooting-aws-applications/`,url:`/fr/learning-paths/aws-developer-associate/troubleshooting-aws-applications/`,note:`Une méthode pour les questions de mise en situation\xA0: lire l'erreur, distinguer un problème de permission d'un problème de réseau, suivre un événement perdu, comprendre un déploiement en échec.`,minutes:40,title:`Dépanner des applications AWS\xA0: codes d'erreur, déploiements ratés et health checks`,kind:`Article`},{id:`tuning-aws-lambda`,href:`/blog/aws/tuning-aws-lambda/`,url:`/fr/learning-paths/aws-developer-associate/tuning-aws-lambda/`,note:`La mémoire et le processeur, la concurrence réservée et provisionnée, la réutilisation des connexions et SnapStart.`,minutes:35,title:`Optimiser AWS Lambda\xA0: mémoire, concurrence et cold starts`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/fr/learning-paths/aws-developer-associate/http-caching-explained/`,note:`Cache-Control et les TTL, la base des questions sur le cache de CloudFront et d'API Gateway.`,minutes:25,title:`Le cache HTTP expliqué avec Cache-Control et ETag`,kind:`Article`},{id:`aws-troubleshooting-cheat-sheet`,href:`/blog/aws/aws-troubleshooting-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-troubleshooting-cheat-sheet/`,note:`La section sur une page\xA0: quel outil répond à quelle question, les codes d'erreur, et la concurrence réservée ou provisionnée.`,minutes:10,title:`Aide-mémoire dépannage et optimisation AWS (DVA-C03)`,kind:`Article`},{id:`aws-troubleshooting-and-optimization-quiz`,href:`/quiz/aws-troubleshooting-and-optimization/`,url:`/fr/learning-paths/aws-developer-associate/aws-troubleshooting-and-optimization-quiz/`,note:`Dix questions comme à l'examen sur les métriques, les traces, les codes d'erreur, les health checks et la concurrence.`,minutes:15,title:`Quiz AWS\xA0: dépannage et optimisation (DVA-C03)`,kind:`Quiz`}]},{title:`Entraînement à l'examen`,description:`Vérifiez ce que vous savez, comblez vos lacunes et habituez-vous aux questions à scénario de l'examen.`,steps:[{id:`aws-quiz`,href:`/quiz/aws/`,url:`/fr/learning-paths/aws-developer-associate/aws-quiz/`,note:`Un court quiz sur les principaux services AWS, avec une explication pour chaque réponse.`,minutes:10,title:`Quiz AWS`,kind:`Quiz`},{id:`aws-interview-questions`,href:`/interview/aws/`,url:`/fr/learning-paths/aws-developer-associate/aws-interview-questions/`,note:`Des questions d'entretien sur IAM, le réseau VPC, les bases de données, la messagerie et la conception, pour vérifier que vous savez expliquer le pourquoi.`,minutes:30,title:`Questions d'entretien AWS`,kind:`Interview questions`},{id:`aws-developer-associate-study-guide`,href:`/blog/aws/aws-developer-associate-study-guide/`,url:`/fr/learning-paths/aws-developer-associate/aws-developer-associate-study-guide/`,note:`Les quatre domaines et leur poids, les services qui reviennent le plus souvent, et comment lire les questions à scénario.`,minutes:30,title:`AWS Developer Associate (DVA-C03)\xA0: le guide de révision`,kind:`Article`},{id:`aws-developer-associate-cheat-sheet`,href:`/blog/aws/aws-developer-associate-cheat-sheet/`,url:`/fr/learning-paths/aws-developer-associate/aws-developer-associate-cheat-sheet/`,note:`Tout l'examen sur une page\xA0: les nombres à connaître par cœur, les paires que l'on confond, et les réflexes. À lire la veille.`,minutes:15,title:`Aide-mémoire AWS Developer Associate\xA0: tout l'examen (DVA-C03)`,kind:`Article`},{id:`aws-developer-associate-practice-exam`,href:`/exams/aws-developer-associate/`,url:`/fr/learning-paths/aws-developer-associate/aws-developer-associate-practice-exam/`,note:`65 questions à scénario en 130 minutes, comme au vrai examen, réparties selon le poids des domaines, avec un score par domaine et une explication pour chaque réponse. Visez 72\xA0% ou plus.`,minutes:130,title:`AWS Developer Associate (DVA-C03)\xA0: examen blanc`,kind:`Practice exam`},{id:`aws-developer-associate-2-practice-exam`,href:`/exams/aws-developer-associate-2/`,url:`/fr/learning-paths/aws-developer-associate/aws-developer-associate-2-practice-exam/`,note:`45 nouvelles questions en 90 minutes, au même rythme. À faire quelques jours après le premier, une fois votre domaine le plus faible revu.`,minutes:90,title:`AWS Developer Associate 2 (DVA-C03)\xA0: examen blanc`,kind:`Practice exam`},{id:`aws-developer-associate-3-practice-exam`,href:`/exams/aws-developer-associate-3/`,url:`/fr/learning-paths/aws-developer-associate/aws-developer-associate-3-practice-exam/`,note:`Les 45 dernières questions, en 90 minutes. À faire dans la semaine avant l'examen, en reprenant chaque question ratée.`,minutes:90,title:`AWS Developer Associate 3 (DVA-C03)\xA0: examen blanc`,kind:`Practice exam`}]}]},stepId:`aws-iam-and-sdk-cheat-sheet`,html:`<p>Tous les domaines de l&#39;examen utilisent IAM. Lisez cette page la veille, et cachez la colonne de droite pour vous tester.</p>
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
`,headings:[{id:`mots-cles-et-reponses`,text:`Mots-clés et réponses`},{id:`quelle-politique-l-emporte`,text:`Quelle politique l'emporte`},{id:`a-ne-pas-confondre`,text:`À ne pas confondre`},{id:`les-appels-sts`,text:`Les appels STS`},{id:`ou-le-sdk-trouve-les-identifiants`,text:`Où le SDK trouve les identifiants`},{id:`reessayer-ou-non`,text:`Réessayer ou non ?`},{id:`la-cli-et-les-pages-de-resultats`,text:`La CLI et les pages de résultats`},{id:`les-pieges-de-derniere-minute`,text:`Les pièges de dernière minute`}],article:{urlPath:`/fr/blog/aws/aws-iam-and-sdk-cheat-sheet/`,date:`2026-12-28`}})})}));