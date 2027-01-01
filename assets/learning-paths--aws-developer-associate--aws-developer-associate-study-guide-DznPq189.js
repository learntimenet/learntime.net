import{j as e,t}from"./LoaderHider-BZd0pg-V.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-BpOfPqxy.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`aws-developer-associate`,name:`AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,keywords:`aws developer associate, dva-c03, aws certified developer associate study guide, aws developer associate learning path, dva-c03 preparation, dva-c03 bedrock kiro, aws lambda dynamodb exam, aws developer certification roadmap, how to pass aws developer associate`,level:`Intermediate`,added:`2026-12-14`,prerequisites:`You can write code in one language (Python, JavaScript or Java) and know what an HTTP API is.`,accentClassName:`bg-yellow-500`,stages:[{title:`AWS Foundations`,description:`Before building on AWS, know the basics: regions, core services, and how your code proves who it is with IAM.`,steps:[{id:`aws-cloud-practitioner-practice-exam`,href:`/exams/aws-cloud-practitioner/`,url:`/learning-paths/aws-developer-associate/aws-cloud-practitioner-practice-exam/`,note:`A quick check of the cloud basics the Developer exam takes for granted: regions, core services, pricing and shared responsibility.`,minutes:60,title:`AWS Cloud Practitioner Practice Exam (CLF-C02)`,kind:`Practice exam`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/learning-paths/aws-developer-associate/aws-iam-explained/`,note:`Every exam domain uses IAM: roles for Lambda and EC2, policy evaluation, least privilege, and why code should never hold long-lived keys.`,minutes:45,title:`AWS IAM Explained: Users, Roles and Policies for Developers`,kind:`Article`},{id:`aws-cli-and-sdks`,href:`/blog/aws/aws-cli-and-sdks/`,url:`/learning-paths/aws-developer-associate/aws-cli-and-sdks/`,note:`How the SDK finds credentials, retries with exponential backoff, and pages through results: questions the exam loves.`,minutes:30,title:`AWS CLI and SDKs: Credentials, Regions, Retries and Pagination`,kind:`Article`},{id:`aws-iam-and-sdk-cheat-sheet`,href:`/blog/aws/aws-iam-and-sdk-cheat-sheet/`,url:`/learning-paths/aws-developer-associate/aws-iam-and-sdk-cheat-sheet/`,note:`The section on one page: which policy wins, STS calls, the credentials order, and what to retry.`,minutes:10,title:`AWS IAM and SDK Cheat Sheet (DVA-C03)`,kind:`Article`},{id:`aws-iam-and-sdk-quiz`,href:`/quiz/aws-iam-and-sdk/`,url:`/learning-paths/aws-developer-associate/aws-iam-and-sdk-quiz/`,note:`Ten exam-style questions on roles, policy evaluation, STS and the SDK, with an explanation for every answer.`,minutes:15,title:`AWS IAM and SDK Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Serverless APIs With Lambda`,description:`Domain 1 is the largest part of the exam (30%), and Lambda sits at its center. Learn how functions run, get triggered and get exposed as APIs.`,steps:[{id:`aws-lambda-explained`,href:`/blog/aws/aws-lambda-explained/`,url:`/learning-paths/aws-developer-associate/aws-lambda-explained/`,note:`The function lifecycle, the execution environment, environment variables, layers, and container images as a deployment package.`,minutes:45,title:`AWS Lambda Explained: Handlers, Events, Layers and Environment Variables`,kind:`Article`},{id:`lambda-invocations-explained`,href:`/blog/aws/lambda-invocations-explained/`,url:`/learning-paths/aws-developer-associate/lambda-invocations-explained/`,note:`Who retries on failure in each mode, destinations and dead-letter queues, and batch processing from SQS, Kinesis and DynamoDB Streams.`,minutes:40,title:`Lambda Invocations: Synchronous, Asynchronous and Event Source Mappings`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/aws-developer-associate/rest-api-design-best-practices/`,note:`URLs, status codes, errors and pagination: the API design the exam expects behind API Gateway.`,minutes:20,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`},{id:`amazon-api-gateway-explained`,href:`/blog/aws/amazon-api-gateway-explained/`,url:`/learning-paths/aws-developer-associate/amazon-api-gateway-explained/`,note:`Integrations, stages and stage variables, throttling, caching, authorizers and CORS on API Gateway.`,minutes:40,title:`Amazon API Gateway Explained: REST, HTTP and WebSocket APIs`,kind:`Article`},{id:`cors-explained`,href:`/blog/web/cors-explained/`,url:`/learning-paths/aws-developer-associate/cors-explained/`,note:`The browser error behind many API Gateway questions, and the headers that fix it.`,minutes:20,title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,kind:`Article`},{id:`aws-lambda-api-gateway-cheat-sheet`,href:`/blog/aws/aws-lambda-api-gateway-cheat-sheet/`,url:`/learning-paths/aws-developer-associate/aws-lambda-api-gateway-cheat-sheet/`,note:`The section on one page: limits, who retries, HTTP or REST API, authorizers and error codes.`,minutes:10,title:`AWS Lambda and API Gateway Cheat Sheet (DVA-C03)`,kind:`Article`},{id:`aws-lambda-and-api-gateway-quiz`,href:`/quiz/aws-lambda-and-api-gateway/`,url:`/learning-paths/aws-developer-associate/aws-lambda-and-api-gateway-quiz/`,note:`Ten exam-style questions on Lambda settings, failed invocations, stages, authorizers and CORS.`,minutes:15,title:`AWS Lambda and API Gateway Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Data Stores`,description:`Pick the right store and use it well: DynamoDB key design, S3 from code, and caching in front of both.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/learning-paths/aws-developer-associate/sql-vs-nosql/`,note:`Relational versus key-value and document stores, so DynamoDB's trade-offs make sense.`,minutes:30,title:`SQL vs NoSQL: How to Choose a Database`,kind:`Article`},{id:`amazon-dynamodb-for-developers`,href:`/blog/aws/amazon-dynamodb-for-developers/`,url:`/learning-paths/aws-developer-associate/amazon-dynamodb-for-developers/`,note:`Partition and sort keys, GSIs and LSIs, query versus scan, conditional writes, TTL, streams and capacity modes: the most tested data topic.`,minutes:60,title:`Amazon DynamoDB for Developers: Keys, Indexes, Queries and Capacity`,kind:`Article`},{id:`amazon-s3-for-developers`,href:`/blog/aws/amazon-s3-for-developers/`,url:`/learning-paths/aws-developer-associate/amazon-s3-for-developers/`,note:`Multipart uploads, presigned URLs, storage classes, lifecycle rules and S3 events that trigger Lambda.`,minutes:40,title:`Amazon S3 for Developers: Uploads, Presigned URLs and Events`,kind:`Article`},{id:`distributed-cache`,href:`/blog/system-design/distributed-cache/`,url:`/learning-paths/aws-developer-associate/distributed-cache/`,note:`Cache-aside, write-through and TTLs: the patterns behind ElastiCache and DAX questions.`,minutes:40,title:`Design a Distributed Cache`,kind:`Article`},{id:`aws-caching-and-relational-databases`,href:`/blog/aws/aws-caching-and-relational-databases/`,url:`/learning-paths/aws-developer-associate/aws-caching-and-relational-databases/`,note:`Pick a store from the access pattern, then cache in front of it: replicas and RDS Proxy, lazy loading and write-through, DAX, and CloudFront's cache key.`,minutes:40,title:`RDS, ElastiCache, DAX and CloudFront: Data and Caching on AWS`,kind:`Article`},{id:`aws-data-stores-cheat-sheet`,href:`/blog/aws/aws-data-stores-cheat-sheet/`,url:`/learning-paths/aws-developer-associate/aws-data-stores-cheat-sheet/`,note:`The section on one page: capacity math, GSI or LSI, S3 storage classes, and which cache to choose.`,minutes:10,title:`DynamoDB, S3 and Caching Cheat Sheet (DVA-C03)`,kind:`Article`},{id:`aws-data-stores-quiz`,href:`/quiz/aws-data-stores/`,url:`/learning-paths/aws-developer-associate/aws-data-stores-quiz/`,note:`Ten exam-style questions on keys, indexes, capacity, uploads and caches.`,minutes:15,title:`AWS Data Stores Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Networking, Compute and Analytics`,description:`The services around your code that the exam also lists: how a request travels through a network, where apps and files live, and how to search and analyze data.`,steps:[{id:`aws-networking-for-developers`,href:`/blog/aws/aws-networking-for-developers/`,url:`/learning-paths/aws-developer-associate/aws-networking-for-developers/`,note:`Subnets, security groups, VPC endpoints and PrivateLink, load balancers and their 502, 503 and 504 errors, Route 53 and WAF: enough to know what blocks a request.`,minutes:45,title:`AWS Networking for Developers: VPC, Load Balancers, Route 53, PrivateLink and WAF`,kind:`Article`},{id:`aws-compute-and-storage-for-developers`,href:`/blog/aws/aws-compute-and-storage-for-developers/`,url:`/learning-paths/aws-developer-associate/aws-compute-and-storage-for-developers/`,note:`EC2 and Auto Scaling, Elastic Beanstalk and its deployment policies, Amplify, CloudShell, and when to use EBS, EFS or S3.`,minutes:45,title:`EC2, Elastic Beanstalk, Amplify, EBS and EFS: Compute and Storage for Developers`,kind:`Article`},{id:`aws-search-and-analytics-for-developers`,href:`/blog/aws/aws-search-and-analytics-for-developers/`,url:`/learning-paths/aws-developer-associate/aws-search-and-analytics-for-developers/`,note:`Athena for SQL on S3, OpenSearch for text search, Aurora's endpoints and Data API, and Amazon Quick for dashboards.`,minutes:35,title:`Athena, OpenSearch, Aurora and Amazon Quick: Search and Analytics for Developers`,kind:`Article`},{id:`aws-networking-compute-cheat-sheet`,href:`/blog/aws/aws-networking-compute-cheat-sheet/`,url:`/learning-paths/aws-developer-associate/aws-networking-compute-cheat-sheet/`,note:`The section on one page: ways out of a private subnet, load balancer errors, Beanstalk policies, and EBS, EFS or S3.`,minutes:10,title:`AWS Networking and Compute Cheat Sheet (DVA-C03)`,kind:`Article`},{id:`aws-networking-and-compute-quiz`,href:`/quiz/aws-networking-and-compute/`,url:`/learning-paths/aws-developer-associate/aws-networking-and-compute-quiz/`,note:`Ten exam-style questions on networks, load balancers, Elastic Beanstalk, storage and search.`,minutes:15,title:`AWS Networking, Compute and Analytics Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Messaging and Event-Driven Apps`,description:`Decouple services with queues, topics and events, and make them safe to retry.`,steps:[{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/aws-developer-associate/message-queues-explained/`,note:`Queues, topics, at-least-once delivery and dead-letter queues, before the AWS names for them.`,minutes:30,title:`Message Queues and Event Streaming Explained`,kind:`Article`},{id:`sqs-sns-eventbridge`,href:`/blog/aws/sqs-sns-eventbridge/`,url:`/learning-paths/aws-developer-associate/sqs-sns-eventbridge/`,note:`Standard versus FIFO queues, visibility timeout, long polling, SNS fan-out and EventBridge rules: which one each scenario calls for.`,minutes:45,title:`SQS, SNS and EventBridge: Choosing the Right AWS Messaging Service`,kind:`Article`},{id:`kinesis-data-streams-and-firehose`,href:`/blog/aws/kinesis-data-streams-and-firehose/`,url:`/learning-paths/aws-developer-associate/kinesis-data-streams-and-firehose/`,note:`Shards, partition keys, several consumers and replay, and when Firehose does the job with no code.`,minutes:35,title:`Kinesis Data Streams and Firehose: Streaming Data on AWS`,kind:`Article`},{id:`aws-step-functions-explained`,href:`/blog/aws/aws-step-functions-explained/`,url:`/learning-paths/aws-developer-associate/aws-step-functions-explained/`,note:`State machines, retries and error handling, and when to use Standard or Express workflows.`,minutes:30,title:`AWS Step Functions Explained: Orchestrating Lambda Workflows`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/aws-developer-associate/idempotent-order-api/`,note:`Retries mean duplicates: idempotency keys make a handler safe to run twice, as at-least-once delivery requires.`,minutes:30,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`},{id:`aws-messaging-cheat-sheet`,href:`/blog/aws/aws-messaging-cheat-sheet/`,url:`/learning-paths/aws-developer-associate/aws-messaging-cheat-sheet/`,note:`The section on one page: which service to choose, SQS symptoms and cures, and how to count Kinesis shards.`,minutes:10,title:`SQS, SNS, EventBridge and Kinesis Cheat Sheet (DVA-C03)`,kind:`Article`},{id:`aws-messaging-quiz`,href:`/quiz/aws-messaging/`,url:`/learning-paths/aws-developer-associate/aws-messaging-quiz/`,note:`Ten exam-style questions: which messaging service to choose, and what to do when a message fails.`,minutes:15,title:`AWS Messaging and Events Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`AI Services: Bedrock, AgentCore and Kiro`,description:`New in DVA-C03: call AI models from your app, keep them safe, run agents, and develop with AI tools, in every domain of the exam.`,steps:[{id:`amazon-bedrock-for-developers`,href:`/blog/aws/amazon-bedrock-for-developers/`,url:`/learning-paths/aws-developer-associate/amazon-bedrock-for-developers/`,note:"Call a model with `Converse`, stream the answer, let it use tools, answer from your documents with a knowledge base, and handle throttling and cost.",minutes:50,title:`Amazon Bedrock for Developers: Converse, Streaming, Tools and Knowledge Bases`,kind:`Article`},{id:`securing-ai-services-bedrock`,href:`/blog/aws/securing-ai-services-bedrock/`,url:`/learning-paths/aws-developer-associate/securing-ai-services-bedrock/`,note:`New in DVA-C03: the risks of calling AI services from your code, and how IAM, guardrails and input checks reduce them.`,minutes:30,title:`Securing AI Services in Your App: Amazon Bedrock, Guardrails and Prompt Injection`,kind:`Article`},{id:`amazon-bedrock-agentcore-explained`,href:`/blog/aws/amazon-bedrock-agentcore-explained/`,url:`/learning-paths/aws-developer-associate/amazon-bedrock-agentcore-explained/`,note:`What it takes to run an agent for real users: isolated sessions, memory, tools, identity and traces, and when you don't need an agent.`,minutes:35,title:`Amazon Bedrock AgentCore Explained: Running AI Agents in Production`,kind:`Article`},{id:`kiro-explained`,href:`/blog/aws/kiro-explained/`,url:`/learning-paths/aws-developer-associate/kiro-explained/`,note:`AWS's AI coding tool: specs you review before the code, steering files for the team's rules, hooks, MCP servers, and safe habits.`,minutes:40,title:`Kiro Explained: Specs, Steering, Hooks and MCP on AWS`,kind:`Article`},{id:`ai-assisted-development-on-aws`,href:`/blog/aws/ai-assisted-development-on-aws/`,url:`/learning-paths/aws-developer-associate/ai-assisted-development-on-aws/`,note:`New in DVA-C03: AI tools for code, tests, pipelines and troubleshooting, calling AI services from your app, and what to check before you trust the result.`,minutes:25,title:`AI-Assisted Development on AWS: Code, Tests, Pipelines and Troubleshooting`,kind:`Article`},{id:`aws-ai-services-cheat-sheet`,href:`/blog/aws/aws-ai-services-cheat-sheet/`,url:`/learning-paths/aws-developer-associate/aws-ai-services-cheat-sheet/`,note:`The section on one page: Bedrock, AgentCore or Kiro, the errors to know, and which guardrail stops what.`,minutes:10,title:`Bedrock, AgentCore and Kiro Cheat Sheet (DVA-C03)`,kind:`Article`},{id:`aws-ai-services-quiz`,href:`/quiz/aws-ai-services/`,url:`/learning-paths/aws-developer-associate/aws-ai-services-quiz/`,note:`Ten exam-style questions on Bedrock, AgentCore and Kiro.`,minutes:15,title:`AWS AI Services and Kiro Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Security`,description:`Domain 2 (26%): authenticate users, authorize calls, encrypt data and keep secrets safe.`,steps:[{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/learning-paths/aws-developer-associate/jwt-explained/`,note:`The tokens Cognito issues and API Gateway checks: what's inside and how they're verified.`,minutes:25,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,kind:`Article`},{id:`oauth2-and-openid-connect-explained`,href:`/blog/web/oauth2-and-openid-connect-explained/`,url:`/learning-paths/aws-developer-associate/oauth2-and-openid-connect-explained/`,note:`The flows behind Cognito's hosted sign-in and federation with Google or a corporate identity provider.`,minutes:35,title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`,kind:`Article`},{id:`amazon-cognito-explained`,href:`/blog/aws/amazon-cognito-explained/`,url:`/learning-paths/aws-developer-associate/amazon-cognito-explained/`,note:`Signing users in with user pools, getting temporary AWS credentials with identity pools, and protecting an API with them.`,minutes:40,title:`Amazon Cognito Explained: User Pools and Identity Pools`,kind:`Article`},{id:`aws-encryption-and-secrets`,href:`/blog/aws/aws-encryption-and-secrets/`,url:`/learning-paths/aws-developer-associate/aws-encryption-and-secrets/`,note:`Encryption at rest and in transit, envelope encryption with KMS, and Secrets Manager versus Parameter Store.`,minutes:45,title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`,kind:`Article`},{id:`aws-security-cheat-sheet`,href:`/blog/aws/aws-security-cheat-sheet/`,url:`/learning-paths/aws-developer-associate/aws-security-cheat-sheet/`,note:`The section on one page: the two Cognito pools, envelope encryption, S3 encryption, and where to keep a secret.`,minutes:10,title:`Cognito, KMS and Secrets Cheat Sheet (DVA-C03)`,kind:`Article`},{id:`aws-security-quiz`,href:`/quiz/aws-security/`,url:`/learning-paths/aws-developer-associate/aws-security-quiz/`,note:`Ten exam-style questions on Cognito, KMS, secrets, certificates and AI services.`,minutes:15,title:`AWS Security Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Containers, Templates and Tests`,description:`Domain 3 (22%), first half: package code and containers, describe the infrastructure in a template, and test at every level.`,steps:[{id:`docker`,href:`/blog/cheatsheet/docker/`,url:`/learning-paths/aws-developer-associate/docker/`,note:`The Docker commands you need to build and run the container images that Lambda, ECS and App Runner deploy.`,minutes:20,title:`Docker CheatSheet`,kind:`Cheat sheet`},{id:`dockerize-a-spring-boot-app`,href:`/blog/java/dockerize-a-spring-boot-app/`,url:`/learning-paths/aws-developer-associate/dockerize-a-spring-boot-app/`,note:`A real Dockerfile, multi-stage builds and image size: the container build skills DVA-C03 added.`,minutes:30,title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,kind:`Article`},{id:`containers-on-aws`,href:`/blog/aws/containers-on-aws/`,url:`/learning-paths/aws-developer-associate/containers-on-aws/`,note:`ECR, task definitions, the two ECS roles, Fargate or EC2, and health probes on EKS: containers count more in DVA-C03.`,minutes:45,title:`Containers on AWS: ECR, ECS, Fargate and EKS for Developers`,kind:`Article`},{id:`aws-sam-and-cloudformation`,href:`/blog/aws/aws-sam-and-cloudformation/`,url:`/learning-paths/aws-developer-associate/aws-sam-and-cloudformation/`,note:"Templates, SAM's serverless shortcuts, `sam local` for testing, and stacks across dev, test and prod environments.",minutes:45,title:`AWS SAM and CloudFormation for Developers: Infrastructure as Code`,kind:`Article`},{id:`testing-applications-on-aws`,href:`/blog/aws/testing-applications-on-aws/`,url:`/learning-paths/aws-developer-associate/testing-applications-on-aws/`,note:"Unit tests with mocks, `sam local` with test events, a test stack per pull request, and settings changed at run time with AppConfig.",minutes:35,title:`Testing Applications on AWS: Mocks, Test Events and Environments`,kind:`Article`},{id:`aws-containers-sam-cheat-sheet`,href:`/blog/aws/aws-containers-sam-cheat-sheet/`,url:`/learning-paths/aws-developer-associate/aws-containers-sam-cheat-sheet/`,note:`The section on one page: the two ECS roles, why a container fails, CloudFormation errors and SAM commands.`,minutes:10,title:`Containers, SAM and CloudFormation Cheat Sheet (DVA-C03)`,kind:`Article`},{id:`aws-containers-and-testing-quiz`,href:`/quiz/aws-containers-and-testing/`,url:`/learning-paths/aws-developer-associate/aws-containers-and-testing-quiz/`,note:`Ten exam-style questions on ECR, ECS, templates, local tests and feature flags.`,minutes:15,title:`AWS Containers, SAM and Testing Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`CI/CD and Safe Releases`,description:`Domain 3, second half: automate builds and deployments, and release to a few users first.`,steps:[{id:`aws-cicd-codepipeline-codebuild-codedeploy`,href:`/blog/aws/aws-cicd-codepipeline-codebuild-codedeploy/`,url:`/learning-paths/aws-developer-associate/aws-cicd-codepipeline-codebuild-codedeploy/`,note:"`buildspec.yml`, `appspec.yml`, pipeline stages and automated tests before each deployment.",minutes:45,title:`CI/CD on AWS: CodePipeline, CodeBuild and CodeDeploy`,kind:`Article`},{id:`aws-deployment-strategies`,href:`/blog/aws/aws-deployment-strategies/`,url:`/learning-paths/aws-developer-associate/aws-deployment-strategies/`,note:`All-at-once, rolling, blue/green and canary, Lambda versions and aliases with traffic shifting, and how to roll back.`,minutes:35,title:`Deployment Strategies on AWS: Blue/Green, Canary and Lambda Aliases`,kind:`Article`},{id:`aws-cicd-cheat-sheet`,href:`/blog/aws/aws-cicd-cheat-sheet/`,url:`/learning-paths/aws-developer-associate/aws-cicd-cheat-sheet/`,note:`The section on one page: which service uses which file, the deployment strategies, hooks and rollbacks.`,minutes:10,title:`AWS CI/CD and Deployments Cheat Sheet (DVA-C03)`,kind:`Article`},{id:`aws-cicd-quiz`,href:`/quiz/aws-cicd/`,url:`/learning-paths/aws-developer-associate/aws-cicd-quiz/`,note:`Ten exam-style questions on pipelines, traffic shifting, rollbacks and generated code.`,minutes:15,title:`AWS CI/CD and Deployment Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Troubleshooting and Optimization`,description:`Domain 4 (22%): find the root cause with logs, metrics and traces, then tune performance and cost.`,steps:[{id:`amazon-cloudwatch-for-developers`,href:`/blog/aws/amazon-cloudwatch-for-developers/`,url:`/learning-paths/aws-developer-associate/amazon-cloudwatch-for-developers/`,note:`Structured logging, Logs Insights queries, embedded metric format and alarms that notify on the right events.`,minutes:45,title:`Amazon CloudWatch for Developers: Structured Logs, Custom Metrics and Alarms`,kind:`Article`},{id:`aws-x-ray-tracing`,href:`/blog/aws/aws-x-ray-tracing/`,url:`/learning-paths/aws-developer-associate/aws-x-ray-tracing/`,note:`Segments, subsegments, annotations and the service map, to see where a request spends its time.`,minutes:30,title:`Tracing With AWS X-Ray: Find the Slow Call`,kind:`Article`},{id:`troubleshooting-aws-applications`,href:`/blog/aws/troubleshooting-aws-applications/`,url:`/learning-paths/aws-developer-associate/troubleshooting-aws-applications/`,note:`A method for the scenario questions: read the error, tell a permission from a network problem, follow a lost event, debug a failed deployment.`,minutes:40,title:`Troubleshooting AWS Applications: Error Codes, Failed Deployments and Health Checks`,kind:`Article`},{id:`tuning-aws-lambda`,href:`/blog/aws/tuning-aws-lambda/`,url:`/learning-paths/aws-developer-associate/tuning-aws-lambda/`,note:`Memory and CPU, reserved and provisioned concurrency, connection reuse and SnapStart.`,minutes:35,title:`Tuning AWS Lambda: Memory, Concurrency and Cold Starts`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/learning-paths/aws-developer-associate/http-caching-explained/`,note:`Cache-Control and TTLs, the base of CloudFront and API Gateway caching questions.`,minutes:25,title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,kind:`Article`},{id:`aws-troubleshooting-cheat-sheet`,href:`/blog/aws/aws-troubleshooting-cheat-sheet/`,url:`/learning-paths/aws-developer-associate/aws-troubleshooting-cheat-sheet/`,note:`The section on one page: which tool answers which question, error codes, and reserved or provisioned concurrency.`,minutes:10,title:`AWS Troubleshooting and Optimization Cheat Sheet (DVA-C03)`,kind:`Article`},{id:`aws-troubleshooting-and-optimization-quiz`,href:`/quiz/aws-troubleshooting-and-optimization/`,url:`/learning-paths/aws-developer-associate/aws-troubleshooting-and-optimization-quiz/`,note:`Ten exam-style questions on metrics, traces, error codes, health checks and concurrency.`,minutes:15,title:`AWS Troubleshooting and Optimization Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Exam Practice`,description:`Check what you know, fill the gaps, and get used to the exam's scenario questions.`,steps:[{id:`aws-quiz`,href:`/quiz/aws/`,url:`/learning-paths/aws-developer-associate/aws-quiz/`,note:`A short quiz on core AWS services, with an explanation for every answer.`,minutes:10,title:`AWS Quiz`,kind:`Quiz`},{id:`aws-interview-questions`,href:`/interview/aws/`,url:`/learning-paths/aws-developer-associate/aws-interview-questions/`,note:`Interview questions on IAM, VPC networking, databases, messaging and design, to check you can explain the why.`,minutes:30,title:`AWS interview questions`,kind:`Interview questions`},{id:`aws-developer-associate-study-guide`,href:`/blog/aws/aws-developer-associate-study-guide/`,url:`/learning-paths/aws-developer-associate/aws-developer-associate-study-guide/`,note:`The four domains and their weights, the services that come up most, and how to read scenario questions.`,minutes:30,title:`AWS Developer Associate (DVA-C03) Study Guide: Domains, Services and Tips`,kind:`Article`},{id:`aws-developer-associate-cheat-sheet`,href:`/blog/aws/aws-developer-associate-cheat-sheet/`,url:`/learning-paths/aws-developer-associate/aws-developer-associate-cheat-sheet/`,note:`The whole exam on one page: numbers to know by heart, pairs people mix up, and reflexes. Read it the evening before.`,minutes:15,title:`AWS Developer Associate Cheat Sheet: The Whole Exam (DVA-C03)`,kind:`Article`},{id:`aws-developer-associate-practice-exam`,href:`/exams/aws-developer-associate/`,url:`/learning-paths/aws-developer-associate/aws-developer-associate-practice-exam/`,note:`65 scenario questions in 130 minutes, like the real exam, weighted by domain, with a score per domain and an explanation for every answer. Aim for 72% or more.`,minutes:130,title:`AWS Developer Associate Practice Exam (DVA-C03)`,kind:`Practice exam`},{id:`aws-developer-associate-2-practice-exam`,href:`/exams/aws-developer-associate-2/`,url:`/learning-paths/aws-developer-associate/aws-developer-associate-2-practice-exam/`,note:`45 new questions in 90 minutes, the same pace. Take it a few days after the first one, once you have gone back over your weakest domain.`,minutes:90,title:`AWS Developer Associate Practice Exam 2 (DVA-C03)`,kind:`Practice exam`},{id:`aws-developer-associate-3-practice-exam`,href:`/exams/aws-developer-associate-3/`,url:`/learning-paths/aws-developer-associate/aws-developer-associate-3-practice-exam/`,note:`The last 45 questions, in 90 minutes. Take it in the week before the exam, and go back over each question you miss.`,minutes:90,title:`AWS Developer Associate Practice Exam 3 (DVA-C03)`,kind:`Practice exam`}]}]},stepId:`aws-developer-associate-study-guide`,html:`<p>The AWS Certified Developer – Associate exam checks that you can build, secure, ship and repair an application on AWS. Its current version, <strong>DVA-C03</strong>, replaced DVA-C02 on 1 December 2026. This guide tells you what is in it, how to prepare, and how to read its questions.</p>
<h2 id="the-exam-at-a-glance">The Exam at a Glance</h2>
<ul>
<li><strong>65 questions in 130 minutes</strong>: two minutes each. 50 count, and 15 are being tried out for later exams; you can&#39;t tell which.</li>
<li>A score from 100 to 1,000. You pass with <strong>720</strong>.</li>
<li>You don&#39;t need to pass each domain, only the whole.</li>
<li>A wrong answer costs nothing more than an empty one, so answer everything.</li>
</ul>
<p>Check the price, the languages and the full list of services in <a href="https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html">AWS&#39;s official exam guide</a> before you book: they can change.</p>
<h2 id="the-four-domains">The Four Domains</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 121" width="964" style="min-width:694px" role="img" aria-label="The four domains follow the life of an application. 1. Development: 30%. 2. Security: 26%. 3. Testing and deployment: 22%. 4. Troubleshooting and optimization: 22%. 1. Development → 2. Security (build). 2. Security → 3. Testing and deployment (protect). 3. Testing and deployment → 4. Troubleshooting and optimization (ship)"><defs><marker id="arrow-the-four-domains-follow-the-life-of-an-application" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 60.5H276" data-d="edge" marker-end="url(#arrow-the-four-domains-follow-the-life-of-an-application)"/><path d="M436 60.5H528" data-d="edge" marker-end="url(#arrow-the-four-domains-follow-the-life-of-an-application)"/><path d="M688 60.5H780" data-d="edge" marker-end="url(#arrow-the-four-domains-follow-the-life-of-an-application)"/><rect x="24" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="104" y="57" data-d="title">1. Development</text><text x="104" y="73" data-d="detail">30%</text><rect x="276" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="356" y="57" data-d="title">2. Security</text><text x="356" y="73" data-d="detail">26%</text><rect x="528" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="608" y="48" data-d="title">3. Testing and</text><text x="608" y="66" data-d="title">deployment</text><text x="608" y="82" data-d="detail">22%</text><rect x="780" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="860" y="48" data-d="title">4. Troubleshooting</text><text x="860" y="66" data-d="title">and optimization</text><text x="860" y="82" data-d="detail">22%</text><text x="230" y="53.5" data-d="label">build</text><text x="482" y="53.5" data-d="label">protect</text><text x="734" y="53.5" data-d="label">ship</text></svg></div><figcaption>The four domains follow the life of an application</figcaption></figure>
<div data-table-scroll><table>
<thead>
<tr>
<th>Domain</th>
<th>What you must be able to do</th>
</tr>
</thead>
<tbody><tr>
<td><strong>1. Development</strong></td>
<td>Write apps that call AWS; use Lambda; choose and use data stores, messages, streams and AI services</td>
</tr>
<tr>
<td><strong>2. Security</strong></td>
<td>Sign users in; give the right permissions; encrypt; protect secrets and personal data; secure AI services</td>
</tr>
<tr>
<td><strong>3. Testing and deployment</strong></td>
<td>Prepare packages and container images; test in AWS; automate with templates and CI/CD</td>
</tr>
<tr>
<td><strong>4. Troubleshooting and optimization</strong></td>
<td>Find the root cause; add logs, metrics and traces; tune speed and cost</td>
</tr>
</tbody></table>
</div>
<h2 id="what-changed-from-dva-c02">What Changed From DVA-C02</h2>
<ul>
<li><strong>Securing AI services</strong> is a new task: access to models, private data, guardrails, safe agents, clean logs.</li>
<li><strong>AI tools</strong> for developers appear in several places: code, tests, pipelines, troubleshooting.</li>
<li><strong>Containers</strong> count more: building images, ECR, ECS and EKS.</li>
<li><strong>Troubleshooting</strong> went from 18% to 22%, while Development and Deployment each lost two points.</li>
<li>Some subjects moved. For instance, tuning Lambda is now in domain 4.</li>
<li><strong>New services</strong> on the list include Amazon Bedrock, Bedrock AgentCore, Kiro, Data Firehose and PrivateLink. Training models, designing prompts and choosing between models are <strong>not</strong> in the exam.</li>
</ul>
<p>A good DVA-C02 course is still useful for most of the content. Add the AI and container parts.</p>
<h2 id="which-service-for-which-words">Which Service for Which Words?</h2>
<p>Most questions describe a need and hide the service&#39;s name. Learn these pairs:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>The question says</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Decouple, absorb a burst</td>
<td>SQS</td>
</tr>
<tr>
<td>One message, many receivers</td>
<td>SNS, with SQS behind it</td>
</tr>
<tr>
<td>React to an AWS event, route by content</td>
<td>EventBridge</td>
</tr>
<tr>
<td>Real time, in order, replay</td>
<td>Kinesis Data Streams</td>
</tr>
<tr>
<td>Load a stream into S3 with little work</td>
<td>Data Firehose</td>
</tr>
<tr>
<td>Several steps with retries, or an approval</td>
<td>Step Functions</td>
</tr>
<tr>
<td>Microseconds in front of DynamoDB</td>
<td>DAX</td>
</tr>
<tr>
<td>Too many database connections</td>
<td>RDS Proxy</td>
</tr>
<tr>
<td>Rotate a password by itself</td>
<td>Secrets Manager</td>
</tr>
<tr>
<td>Sign in users / give them AWS credentials</td>
<td>User pool / identity pool</td>
</tr>
<tr>
<td>A limited link to one file</td>
<td>Presigned URL</td>
</tr>
<tr>
<td>Encrypt a large file with KMS</td>
<td><code>GenerateDataKey</code></td>
</tr>
<tr>
<td>Personal data in S3 / in a model&#39;s answers</td>
<td>Macie / Bedrock Guardrails</td>
</tr>
<tr>
<td>Change a setting without a deployment</td>
<td>AppConfig</td>
</tr>
<tr>
<td>Containers without servers</td>
<td>Fargate</td>
</tr>
<tr>
<td>A small share of traffic first</td>
<td>Canary</td>
</tr>
<tr>
<td>Which call is slow? / Who did it?</td>
<td>X-Ray / CloudTrail</td>
</tr>
<tr>
<td>Text answers from a model, one API</td>
<td>Bedrock (<code>Converse</code>)</td>
</tr>
<tr>
<td>Answers from the company&#39;s documents</td>
<td>Bedrock knowledge base</td>
</tr>
<tr>
<td>Run an AI agent, sessions kept apart</td>
<td>Bedrock AgentCore</td>
</tr>
<tr>
<td>An AI tool that helps the developer</td>
<td>Kiro</td>
</tr>
<tr>
<td>Private access to an AWS service</td>
<td>VPC endpoint (PrivateLink)</td>
</tr>
<tr>
<td>A web app online, with little setup</td>
<td>Elastic Beanstalk</td>
</tr>
<tr>
<td>Files shared by several instances</td>
<td>EFS</td>
</tr>
<tr>
<td>SQL on files in S3 / search in text</td>
<td>Athena / OpenSearch</td>
</tr>
</tbody></table>
</div>
<h2 id="how-to-read-a-question">How to Read a Question</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 121" width="964" style="min-width:694px" role="img" aria-label="Four steps for a scenario question. Read the last sentence: what do they ask?. Find the constraint: cheapest? least work?. Remove the wrong ones: usually two. Choose: the simplest that fits. Read the last sentence → Find the constraint. Find the constraint → Remove the wrong ones. Remove the wrong ones → Choose"><defs><marker id="arrow-four-steps-for-a-scenario-question" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 60.5H276" data-d="edge" marker-end="url(#arrow-four-steps-for-a-scenario-question)"/><path d="M436 60.5H528" data-d="edge" marker-end="url(#arrow-four-steps-for-a-scenario-question)"/><path d="M688 60.5H780" data-d="edge" marker-end="url(#arrow-four-steps-for-a-scenario-question)"/><rect x="24" y="24" width="160" height="73" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">Read the last</text><text x="104" y="66" data-d="title">sentence</text><text x="104" y="82" data-d="detail">what do they ask?</text><rect x="276" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">Find the</text><text x="356" y="66" data-d="title">constraint</text><text x="356" y="82" data-d="detail">cheapest? least work?</text><rect x="528" y="24" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="608" y="48" data-d="title">Remove the wrong</text><text x="608" y="66" data-d="title">ones</text><text x="608" y="82" data-d="detail">usually two</text><rect x="780" y="24" width="160" height="73" rx="12" data-d="box" data-tone="teal"/><text x="860" y="57" data-d="title">Choose</text><text x="860" y="73" data-d="detail">the simplest that fits</text></svg></div><figcaption>Four steps for a scenario question</figcaption></figure>
<p>Often, several answers would work. The <strong>constraint</strong> decides:</p>
<ul>
<li><strong>&quot;Least operational overhead&quot;</strong> → the managed or serverless option, not a script on EC2.</li>
<li><strong>&quot;Most cost-effective&quot;</strong> → watch for provisioned capacity that sits idle.</li>
<li><strong>&quot;Without changing the code&quot;</strong> → a setting, not a library.</li>
<li><strong>&quot;Most secure&quot;</strong> → a role, least privilege, nothing stored.</li>
<li><strong>&quot;Near real time&quot;</strong> → a few seconds are acceptable.</li>
</ul>
<p>For questions with several answers, the text says how many to choose. You need all of them.</p>
<h2 id="a-six-week-plan">A Six-Week Plan</h2>
<p>For about eight hours a week, if you already write code:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Week</th>
<th>Learn</th>
<th>Build</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>IAM, SDK, Lambda</td>
<td>A function that reads a table, with a role limited to it</td>
</tr>
<tr>
<td>2</td>
<td>API Gateway, DynamoDB, S3</td>
<td>An API with a list, a detail and an upload by presigned URL</td>
</tr>
<tr>
<td>3</td>
<td>SQS, SNS, EventBridge, Kinesis, Step Functions</td>
<td>Orders sent through a topic to two queues, with a DLQ</td>
</tr>
<tr>
<td>4</td>
<td>Networking, Bedrock and Kiro, Cognito, KMS</td>
<td>A sign-in in front of your API, and a summary made by a model</td>
</tr>
<tr>
<td>5</td>
<td>SAM, containers, CI/CD, deployments</td>
<td>The same app from a template, with a canary and an alarm</td>
</tr>
<tr>
<td>6</td>
<td>CloudWatch, X-Ray, tuning</td>
<td>Find a slow call you added on purpose; then practice exams</td>
</tr>
</tbody></table>
</div>
<p>Build with your hands: you remember a <code>502</code> you repaired much better than one you read about. Set a <strong>budget alert</strong> on your account first, and delete the stacks when you finish.</p>
<p>Take a practice exam in week 5, not on the last day. Go over <strong>every</strong> question, also those you got right by luck, and go back to the weakest domain.</p>
<h2 id="on-the-day">On the Day</h2>
<ul>
<li>Two minutes per question. If you&#39;re stuck, choose, <strong>flag</strong> it, and go on.</li>
<li>Don&#39;t change an answer without a real reason.</li>
<li>English isn&#39;t your first language? You can ask AWS for 30 more minutes. Do it <strong>before</strong> you book.</li>
<li>For an online exam, test your computer and clear your desk the day before.</li>
</ul>
<p>You&#39;re ready when you score 75 to 80% on practice exams you haven&#39;t seen before, and can say why the other answers are wrong.</p>
`,headings:[{id:`the-exam-at-a-glance`,text:`The Exam at a Glance`},{id:`the-four-domains`,text:`The Four Domains`},{id:`what-changed-from-dva-c02`,text:`What Changed From DVA-C02`},{id:`which-service-for-which-words`,text:`Which Service for Which Words?`},{id:`how-to-read-a-question`,text:`How to Read a Question`},{id:`a-six-week-plan`,text:`A Six-Week Plan`},{id:`on-the-day`,text:`On the Day`}],article:{urlPath:`/blog/aws/aws-developer-associate-study-guide/`,date:`2026-12-25`}})})}));