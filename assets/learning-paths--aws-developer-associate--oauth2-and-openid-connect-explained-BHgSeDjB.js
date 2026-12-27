import{A as e,t}from"./LoaderHider-C0H9JPCF.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./LearningPathPage-Bp4n1Mp6.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`aws-developer-associate`,name:`AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,keywords:`aws developer associate, dva-c03, aws certified developer associate study guide, aws developer associate learning path, dva-c03 preparation, dva-c03 bedrock kiro, aws lambda dynamodb exam, aws developer certification roadmap, how to pass aws developer associate`,level:`Intermediate`,added:`2026-12-14`,prerequisites:`You can write code in one language (Python, JavaScript or Java) and know what an HTTP API is.`,accentClassName:`bg-yellow-500`,stages:[{title:`AWS Foundations`,description:`Before building on AWS, know the basics: regions, core services, and how your code proves who it is with IAM.`,steps:[{id:`aws-cloud-practitioner-practice-exam`,href:`/exams/aws-cloud-practitioner/`,url:`/learning-paths/aws-developer-associate/aws-cloud-practitioner-practice-exam/`,note:`A quick check of the cloud basics the Developer exam takes for granted: regions, core services, pricing and shared responsibility.`,minutes:60,title:`AWS Cloud Practitioner Practice Exam (CLF-C02)`,kind:`Practice exam`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/learning-paths/aws-developer-associate/aws-iam-explained/`,note:`Every exam domain uses IAM: roles for Lambda and EC2, policy evaluation, least privilege, and why code should never hold long-lived keys.`,minutes:45,title:`AWS IAM Explained: Users, Roles and Policies for Developers`,kind:`Article`},{id:`aws-cli-and-sdks`,href:`/blog/aws/aws-cli-and-sdks/`,url:`/learning-paths/aws-developer-associate/aws-cli-and-sdks/`,note:`How the SDK finds credentials, retries with exponential backoff, and pages through results: questions the exam loves.`,minutes:30,title:`AWS CLI and SDKs: Credentials, Regions, Retries and Pagination`,kind:`Article`},{id:`aws-iam-and-sdk-quiz`,href:`/quiz/aws-iam-and-sdk/`,url:`/learning-paths/aws-developer-associate/aws-iam-and-sdk-quiz/`,note:`Ten exam-style questions on roles, policy evaluation, STS and the SDK, with an explanation for every answer.`,minutes:15,title:`AWS IAM and SDK Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Serverless APIs With Lambda`,description:`Domain 1 is the largest part of the exam (30%), and Lambda sits at its center. Learn how functions run, get triggered and get exposed as APIs.`,steps:[{id:`aws-lambda-explained`,href:`/blog/aws/aws-lambda-explained/`,url:`/learning-paths/aws-developer-associate/aws-lambda-explained/`,note:`The function lifecycle, the execution environment, environment variables, layers, and container images as a deployment package.`,minutes:45,title:`AWS Lambda Explained: Handlers, Events, Layers and Environment Variables`,kind:`Article`},{id:`lambda-invocations-explained`,href:`/blog/aws/lambda-invocations-explained/`,url:`/learning-paths/aws-developer-associate/lambda-invocations-explained/`,note:`Who retries on failure in each mode, destinations and dead-letter queues, and batch processing from SQS, Kinesis and DynamoDB Streams.`,minutes:40,title:`Lambda Invocations: Synchronous, Asynchronous and Event Source Mappings`,kind:`Article`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/aws-developer-associate/rest-api-design-best-practices/`,note:`URLs, status codes, errors and pagination: the API design the exam expects behind API Gateway.`,minutes:20,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`},{id:`amazon-api-gateway-explained`,href:`/blog/aws/amazon-api-gateway-explained/`,url:`/learning-paths/aws-developer-associate/amazon-api-gateway-explained/`,note:`Integrations, stages and stage variables, throttling, caching, authorizers and CORS on API Gateway.`,minutes:40,title:`Amazon API Gateway Explained: REST, HTTP and WebSocket APIs`,kind:`Article`},{id:`cors-explained`,href:`/blog/web/cors-explained/`,url:`/learning-paths/aws-developer-associate/cors-explained/`,note:`The browser error behind many API Gateway questions, and the headers that fix it.`,minutes:20,title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,kind:`Article`},{id:`aws-lambda-and-api-gateway-quiz`,href:`/quiz/aws-lambda-and-api-gateway/`,url:`/learning-paths/aws-developer-associate/aws-lambda-and-api-gateway-quiz/`,note:`Ten exam-style questions on Lambda settings, failed invocations, stages, authorizers and CORS.`,minutes:15,title:`AWS Lambda and API Gateway Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Data Stores`,description:`Pick the right store and use it well: DynamoDB key design, S3 from code, and caching in front of both.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/learning-paths/aws-developer-associate/sql-vs-nosql/`,note:`Relational versus key-value and document stores, so DynamoDB's trade-offs make sense.`,minutes:30,title:`SQL vs NoSQL: How to Choose a Database`,kind:`Article`},{id:`amazon-dynamodb-for-developers`,href:`/blog/aws/amazon-dynamodb-for-developers/`,url:`/learning-paths/aws-developer-associate/amazon-dynamodb-for-developers/`,note:`Partition and sort keys, GSIs and LSIs, query versus scan, conditional writes, TTL, streams and capacity modes: the most tested data topic.`,minutes:60,title:`Amazon DynamoDB for Developers: Keys, Indexes, Queries and Capacity`,kind:`Article`},{id:`amazon-s3-for-developers`,href:`/blog/aws/amazon-s3-for-developers/`,url:`/learning-paths/aws-developer-associate/amazon-s3-for-developers/`,note:`Multipart uploads, presigned URLs, storage classes, lifecycle rules and S3 events that trigger Lambda.`,minutes:40,title:`Amazon S3 for Developers: Uploads, Presigned URLs and Events`,kind:`Article`},{id:`distributed-cache`,href:`/blog/system-design/distributed-cache/`,url:`/learning-paths/aws-developer-associate/distributed-cache/`,note:`Cache-aside, write-through and TTLs: the patterns behind ElastiCache and DAX questions.`,minutes:40,title:`Design a Distributed Cache`,kind:`Article`},{id:`aws-caching-and-relational-databases`,href:`/blog/aws/aws-caching-and-relational-databases/`,url:`/learning-paths/aws-developer-associate/aws-caching-and-relational-databases/`,note:`Pick a store from the access pattern, then cache in front of it: replicas and RDS Proxy, lazy loading and write-through, DAX, and CloudFront's cache key.`,minutes:40,title:`RDS, ElastiCache, DAX and CloudFront: Data and Caching on AWS`,kind:`Article`},{id:`aws-data-stores-quiz`,href:`/quiz/aws-data-stores/`,url:`/learning-paths/aws-developer-associate/aws-data-stores-quiz/`,note:`Ten exam-style questions on keys, indexes, capacity, uploads and caches.`,minutes:15,title:`AWS Data Stores Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Networking, Compute and Analytics`,description:`The services around your code that the exam also lists: how a request travels through a network, where apps and files live, and how to search and analyze data.`,steps:[{id:`aws-networking-for-developers`,href:`/blog/aws/aws-networking-for-developers/`,url:`/learning-paths/aws-developer-associate/aws-networking-for-developers/`,note:`Subnets, security groups, VPC endpoints and PrivateLink, load balancers and their 502, 503 and 504 errors, Route 53 and WAF: enough to know what blocks a request.`,minutes:45,title:`AWS Networking for Developers: VPC, Load Balancers, Route 53, PrivateLink and WAF`,kind:`Article`},{id:`aws-compute-and-storage-for-developers`,href:`/blog/aws/aws-compute-and-storage-for-developers/`,url:`/learning-paths/aws-developer-associate/aws-compute-and-storage-for-developers/`,note:`EC2 and Auto Scaling, Elastic Beanstalk and its deployment policies, Amplify, CloudShell, and when to use EBS, EFS or S3.`,minutes:45,title:`EC2, Elastic Beanstalk, Amplify, EBS and EFS: Compute and Storage for Developers`,kind:`Article`},{id:`aws-search-and-analytics-for-developers`,href:`/blog/aws/aws-search-and-analytics-for-developers/`,url:`/learning-paths/aws-developer-associate/aws-search-and-analytics-for-developers/`,note:`Athena for SQL on S3, OpenSearch for text search, Aurora's endpoints and Data API, and Amazon Quick for dashboards.`,minutes:35,title:`Athena, OpenSearch, Aurora and Amazon Quick: Search and Analytics for Developers`,kind:`Article`},{id:`aws-networking-and-compute-quiz`,href:`/quiz/aws-networking-and-compute/`,url:`/learning-paths/aws-developer-associate/aws-networking-and-compute-quiz/`,note:`Ten exam-style questions on networks, load balancers, Elastic Beanstalk, storage and search.`,minutes:15,title:`AWS Networking, Compute and Analytics Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Messaging and Event-Driven Apps`,description:`Decouple services with queues, topics and events, and make them safe to retry.`,steps:[{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/aws-developer-associate/message-queues-explained/`,note:`Queues, topics, at-least-once delivery and dead-letter queues, before the AWS names for them.`,minutes:30,title:`Message Queues and Event Streaming Explained`,kind:`Article`},{id:`sqs-sns-eventbridge`,href:`/blog/aws/sqs-sns-eventbridge/`,url:`/learning-paths/aws-developer-associate/sqs-sns-eventbridge/`,note:`Standard versus FIFO queues, visibility timeout, long polling, SNS fan-out and EventBridge rules: which one each scenario calls for.`,minutes:45,title:`SQS, SNS and EventBridge: Choosing the Right AWS Messaging Service`,kind:`Article`},{id:`kinesis-data-streams-and-firehose`,href:`/blog/aws/kinesis-data-streams-and-firehose/`,url:`/learning-paths/aws-developer-associate/kinesis-data-streams-and-firehose/`,note:`Shards, partition keys, several consumers and replay, and when Firehose does the job with no code.`,minutes:35,title:`Kinesis Data Streams and Firehose: Streaming Data on AWS`,kind:`Article`},{id:`aws-step-functions-explained`,href:`/blog/aws/aws-step-functions-explained/`,url:`/learning-paths/aws-developer-associate/aws-step-functions-explained/`,note:`State machines, retries and error handling, and when to use Standard or Express workflows.`,minutes:30,title:`AWS Step Functions Explained: Orchestrating Lambda Workflows`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/aws-developer-associate/idempotent-order-api/`,note:`Retries mean duplicates: idempotency keys make a handler safe to run twice, as at-least-once delivery requires.`,minutes:30,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`},{id:`aws-messaging-quiz`,href:`/quiz/aws-messaging/`,url:`/learning-paths/aws-developer-associate/aws-messaging-quiz/`,note:`Ten exam-style questions: which messaging service to choose, and what to do when a message fails.`,minutes:15,title:`AWS Messaging and Events Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`AI Services: Bedrock, AgentCore and Kiro`,description:`New in DVA-C03: call AI models from your app, keep them safe, run agents, and develop with AI tools, in every domain of the exam.`,steps:[{id:`amazon-bedrock-for-developers`,href:`/blog/aws/amazon-bedrock-for-developers/`,url:`/learning-paths/aws-developer-associate/amazon-bedrock-for-developers/`,note:"Call a model with `Converse`, stream the answer, let it use tools, answer from your documents with a knowledge base, and handle throttling and cost.",minutes:50,title:`Amazon Bedrock for Developers: Converse, Streaming, Tools and Knowledge Bases`,kind:`Article`},{id:`securing-ai-services-bedrock`,href:`/blog/aws/securing-ai-services-bedrock/`,url:`/learning-paths/aws-developer-associate/securing-ai-services-bedrock/`,note:`New in DVA-C03: the risks of calling AI services from your code, and how IAM, guardrails and input checks reduce them.`,minutes:30,title:`Securing AI Services in Your App: Amazon Bedrock, Guardrails and Prompt Injection`,kind:`Article`},{id:`amazon-bedrock-agentcore-explained`,href:`/blog/aws/amazon-bedrock-agentcore-explained/`,url:`/learning-paths/aws-developer-associate/amazon-bedrock-agentcore-explained/`,note:`What it takes to run an agent for real users: isolated sessions, memory, tools, identity and traces, and when you don't need an agent.`,minutes:35,title:`Amazon Bedrock AgentCore Explained: Running AI Agents in Production`,kind:`Article`},{id:`kiro-explained`,href:`/blog/aws/kiro-explained/`,url:`/learning-paths/aws-developer-associate/kiro-explained/`,note:`AWS's AI coding tool: specs you review before the code, steering files for the team's rules, hooks, MCP servers, and safe habits.`,minutes:40,title:`Kiro Explained: Specs, Steering, Hooks and MCP on AWS`,kind:`Article`},{id:`ai-assisted-development-on-aws`,href:`/blog/aws/ai-assisted-development-on-aws/`,url:`/learning-paths/aws-developer-associate/ai-assisted-development-on-aws/`,note:`New in DVA-C03: AI tools for code, tests, pipelines and troubleshooting, calling AI services from your app, and what to check before you trust the result.`,minutes:25,title:`AI-Assisted Development on AWS: Code, Tests, Pipelines and Troubleshooting`,kind:`Article`},{id:`aws-ai-services-quiz`,href:`/quiz/aws-ai-services/`,url:`/learning-paths/aws-developer-associate/aws-ai-services-quiz/`,note:`Ten exam-style questions on Bedrock, AgentCore and Kiro.`,minutes:15,title:`AWS AI Services and Kiro Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Security`,description:`Domain 2 (26%): authenticate users, authorize calls, encrypt data and keep secrets safe.`,steps:[{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/learning-paths/aws-developer-associate/jwt-explained/`,note:`The tokens Cognito issues and API Gateway checks: what's inside and how they're verified.`,minutes:25,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,kind:`Article`},{id:`oauth2-and-openid-connect-explained`,href:`/blog/web/oauth2-and-openid-connect-explained/`,url:`/learning-paths/aws-developer-associate/oauth2-and-openid-connect-explained/`,note:`The flows behind Cognito's hosted sign-in and federation with Google or a corporate identity provider.`,minutes:35,title:`OAuth 2.0 and OpenID Connect Explained: The Authorization Code Flow With PKCE`,kind:`Article`},{id:`amazon-cognito-explained`,href:`/blog/aws/amazon-cognito-explained/`,url:`/learning-paths/aws-developer-associate/amazon-cognito-explained/`,note:`Signing users in with user pools, getting temporary AWS credentials with identity pools, and protecting an API with them.`,minutes:40,title:`Amazon Cognito Explained: User Pools and Identity Pools`,kind:`Article`},{id:`aws-encryption-and-secrets`,href:`/blog/aws/aws-encryption-and-secrets/`,url:`/learning-paths/aws-developer-associate/aws-encryption-and-secrets/`,note:`Encryption at rest and in transit, envelope encryption with KMS, and Secrets Manager versus Parameter Store.`,minutes:45,title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`,kind:`Article`},{id:`aws-security-quiz`,href:`/quiz/aws-security/`,url:`/learning-paths/aws-developer-associate/aws-security-quiz/`,note:`Ten exam-style questions on Cognito, KMS, secrets, certificates and AI services.`,minutes:15,title:`AWS Security Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Containers, Templates and Tests`,description:`Domain 3 (22%), first half: package code and containers, describe the infrastructure in a template, and test at every level.`,steps:[{id:`docker`,href:`/blog/cheatsheet/docker/`,url:`/learning-paths/aws-developer-associate/docker/`,note:`The Docker commands you need to build and run the container images that Lambda, ECS and App Runner deploy.`,minutes:20,title:`Docker CheatSheet`,kind:`Cheat sheet`},{id:`dockerize-a-spring-boot-app`,href:`/blog/java/dockerize-a-spring-boot-app/`,url:`/learning-paths/aws-developer-associate/dockerize-a-spring-boot-app/`,note:`A real Dockerfile, multi-stage builds and image size: the container build skills DVA-C03 added.`,minutes:30,title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,kind:`Article`},{id:`containers-on-aws`,href:`/blog/aws/containers-on-aws/`,url:`/learning-paths/aws-developer-associate/containers-on-aws/`,note:`ECR, task definitions, the two ECS roles, Fargate or EC2, and health probes on EKS: containers count more in DVA-C03.`,minutes:45,title:`Containers on AWS: ECR, ECS, Fargate and EKS for Developers`,kind:`Article`},{id:`aws-sam-and-cloudformation`,href:`/blog/aws/aws-sam-and-cloudformation/`,url:`/learning-paths/aws-developer-associate/aws-sam-and-cloudformation/`,note:"Templates, SAM's serverless shortcuts, `sam local` for testing, and stacks across dev, test and prod environments.",minutes:45,title:`AWS SAM and CloudFormation for Developers: Infrastructure as Code`,kind:`Article`},{id:`testing-applications-on-aws`,href:`/blog/aws/testing-applications-on-aws/`,url:`/learning-paths/aws-developer-associate/testing-applications-on-aws/`,note:"Unit tests with mocks, `sam local` with test events, a test stack per pull request, and settings changed at run time with AppConfig.",minutes:35,title:`Testing Applications on AWS: Mocks, Test Events and Environments`,kind:`Article`},{id:`aws-containers-and-testing-quiz`,href:`/quiz/aws-containers-and-testing/`,url:`/learning-paths/aws-developer-associate/aws-containers-and-testing-quiz/`,note:`Ten exam-style questions on ECR, ECS, templates, local tests and feature flags.`,minutes:15,title:`AWS Containers, SAM and Testing Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`CI/CD and Safe Releases`,description:`Domain 3, second half: automate builds and deployments, and release to a few users first.`,steps:[{id:`aws-cicd-codepipeline-codebuild-codedeploy`,href:`/blog/aws/aws-cicd-codepipeline-codebuild-codedeploy/`,url:`/learning-paths/aws-developer-associate/aws-cicd-codepipeline-codebuild-codedeploy/`,note:"`buildspec.yml`, `appspec.yml`, pipeline stages and automated tests before each deployment.",minutes:45,title:`CI/CD on AWS: CodePipeline, CodeBuild and CodeDeploy`,kind:`Article`},{id:`aws-deployment-strategies`,href:`/blog/aws/aws-deployment-strategies/`,url:`/learning-paths/aws-developer-associate/aws-deployment-strategies/`,note:`All-at-once, rolling, blue/green and canary, Lambda versions and aliases with traffic shifting, and how to roll back.`,minutes:35,title:`Deployment Strategies on AWS: Blue/Green, Canary and Lambda Aliases`,kind:`Article`},{id:`aws-cicd-quiz`,href:`/quiz/aws-cicd/`,url:`/learning-paths/aws-developer-associate/aws-cicd-quiz/`,note:`Ten exam-style questions on pipelines, traffic shifting, rollbacks and generated code.`,minutes:15,title:`AWS CI/CD and Deployment Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Troubleshooting and Optimization`,description:`Domain 4 (22%): find the root cause with logs, metrics and traces, then tune performance and cost.`,steps:[{id:`amazon-cloudwatch-for-developers`,href:`/blog/aws/amazon-cloudwatch-for-developers/`,url:`/learning-paths/aws-developer-associate/amazon-cloudwatch-for-developers/`,note:`Structured logging, Logs Insights queries, embedded metric format and alarms that notify on the right events.`,minutes:45,title:`Amazon CloudWatch for Developers: Structured Logs, Custom Metrics and Alarms`,kind:`Article`},{id:`aws-x-ray-tracing`,href:`/blog/aws/aws-x-ray-tracing/`,url:`/learning-paths/aws-developer-associate/aws-x-ray-tracing/`,note:`Segments, subsegments, annotations and the service map, to see where a request spends its time.`,minutes:30,title:`Tracing With AWS X-Ray: Find the Slow Call`,kind:`Article`},{id:`troubleshooting-aws-applications`,href:`/blog/aws/troubleshooting-aws-applications/`,url:`/learning-paths/aws-developer-associate/troubleshooting-aws-applications/`,note:`A method for the scenario questions: read the error, tell a permission from a network problem, follow a lost event, debug a failed deployment.`,minutes:40,title:`Troubleshooting AWS Applications: Error Codes, Failed Deployments and Health Checks`,kind:`Article`},{id:`tuning-aws-lambda`,href:`/blog/aws/tuning-aws-lambda/`,url:`/learning-paths/aws-developer-associate/tuning-aws-lambda/`,note:`Memory and CPU, reserved and provisioned concurrency, connection reuse and SnapStart.`,minutes:35,title:`Tuning AWS Lambda: Memory, Concurrency and Cold Starts`,kind:`Article`},{id:`http-caching-explained`,href:`/blog/web/http-caching-explained/`,url:`/learning-paths/aws-developer-associate/http-caching-explained/`,note:`Cache-Control and TTLs, the base of CloudFront and API Gateway caching questions.`,minutes:25,title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,kind:`Article`},{id:`aws-troubleshooting-and-optimization-quiz`,href:`/quiz/aws-troubleshooting-and-optimization/`,url:`/learning-paths/aws-developer-associate/aws-troubleshooting-and-optimization-quiz/`,note:`Ten exam-style questions on metrics, traces, error codes, health checks and concurrency.`,minutes:15,title:`AWS Troubleshooting and Optimization Quiz (DVA-C03)`,kind:`Quiz`}]},{title:`Exam Practice`,description:`Check what you know, fill the gaps, and get used to the exam's scenario questions.`,steps:[{id:`aws-quiz`,href:`/quiz/aws/`,url:`/learning-paths/aws-developer-associate/aws-quiz/`,note:`A short quiz on core AWS services, with an explanation for every answer.`,minutes:10,title:`AWS Quiz`,kind:`Quiz`},{id:`aws-interview-questions`,href:`/interview/aws/`,url:`/learning-paths/aws-developer-associate/aws-interview-questions/`,note:`Interview questions on IAM, VPC networking, databases, messaging and design, to check you can explain the why.`,minutes:30,title:`AWS interview questions`,kind:`Interview questions`},{id:`aws-developer-associate-study-guide`,href:`/blog/aws/aws-developer-associate-study-guide/`,url:`/learning-paths/aws-developer-associate/aws-developer-associate-study-guide/`,note:`The four domains and their weights, the services that come up most, and how to read scenario questions.`,minutes:30,title:`AWS Developer Associate (DVA-C03) Study Guide: Domains, Services and Tips`,kind:`Article`},{id:`aws-developer-associate-practice-exam`,href:`/exams/aws-developer-associate/`,url:`/learning-paths/aws-developer-associate/aws-developer-associate-practice-exam/`,note:`65 scenario questions in 130 minutes, like the real exam, weighted by domain, with a score per domain and an explanation for every answer. Aim for 72% or more.`,minutes:130,title:`AWS Developer Associate Practice Exam (DVA-C03)`,kind:`Practice exam`}]}]},stepId:`oauth2-and-openid-connect-explained`,html:`<p>You click &quot;Sign in with Google&quot; on a website. A Google page opens, you say yes, and you&#39;re back on the site, logged in. The site never saw your Google password. That dance is <strong>OAuth 2.0</strong>, and the part that tells the site who you are is <strong>OpenID Connect</strong>. Both are everywhere, and both are easy to get slightly wrong.</p>
<h2 id="oauth-vs-openid-connect">OAuth vs OpenID Connect</h2>
<p>The two names are often mixed up, because they almost always travel together.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>OAuth 2.0</th>
<th>OpenID Connect (OIDC)</th>
</tr>
</thead>
<tbody><tr>
<td>What it answers</td>
<td>&quot;Can this app do X for the user?&quot;</td>
<td>&quot;Who is the user?&quot;</td>
</tr>
<tr>
<td>Main result</td>
<td>An <strong>access token</strong>, for calling an API</td>
<td>An <strong>ID token</strong>, describing the login</td>
</tr>
<tr>
<td>Meant to be read by</td>
<td>The API (resource server)</td>
<td>The app (client)</td>
</tr>
<tr>
<td>Typical use</td>
<td>Let an app read your calendar or GitHub</td>
<td>&quot;Sign in with Google / Microsoft / Apple&quot;</td>
</tr>
<tr>
<td>Defined in</td>
<td>RFC 6749 (2012), plus many follow-up RFCs</td>
<td>OpenID Connect Core 1.0, built on OAuth</td>
</tr>
</tbody></table>
</div>
<p>So OAuth is about <strong>authorization</strong> (what an app may do), and OIDC adds <strong>authentication</strong> (who logged in) on top. If you only need a login, you use OIDC; under the hood it still runs an OAuth flow.</p>
<p>A hotel comparison helps: the front desk (the authorization server) checks your passport once and gives you a key card (the access token). The key card opens your room and the gym, but not the other rooms, and it stops working when you check out. The doors never see your passport.</p>
<h2 id="the-four-roles">The Four Roles</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Role</th>
<th>Who it is in &quot;Sign in with Google&quot; for a photo printing site</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Resource owner</strong></td>
<td>You, the user</td>
</tr>
<tr>
<td><strong>Client</strong></td>
<td>The photo printing site</td>
</tr>
<tr>
<td><strong>Authorization server</strong></td>
<td>Google&#39;s login and consent pages, and its token endpoint</td>
</tr>
<tr>
<td><strong>Resource server</strong></td>
<td>The Google Photos API, which accepts access tokens</td>
</tr>
</tbody></table>
</div>
<p>Before anything works, the client <strong>registers</strong> with the authorization server and gets a <code>client_id</code>, and, if it runs on a server, a <code>client_secret</code>. It also registers its <strong>redirect URIs</strong>: the exact addresses where users may be sent back.</p>
<h2 id="the-authorization-code-flow-step-by-step">The Authorization Code Flow, Step by Step</h2>
<p>This is the flow you should use for almost every app with a user: server-side web apps, single-page apps and mobile apps.</p>
<h3 id="1-the-app-sends-the-user-to-the-authorization-server">1. The App Sends the User to the Authorization Server</h3>
<p>The browser goes to a URL like this (split over lines to read it):</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>https://auth.example.com/authorize</span></span>
<span class="line"><span>  ?response_type=code</span></span>
<span class="line"><span>  &#x26;client_id=photo-print-app</span></span>
<span class="line"><span>  &#x26;redirect_uri=https://print.example.net/callback</span></span>
<span class="line"><span>  &#x26;scope=openid profile email photos.read</span></span>
<span class="line"><span>  &#x26;state=f3Kx9q2LmZ</span></span>
<span class="line"><span>  &#x26;code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM</span></span>
<span class="line"><span>  &#x26;code_challenge_method=S256</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li><code>scope</code> lists what the app asks for. <code>openid</code> turns on OpenID Connect; <code>photos.read</code> is an API permission.</li>
<li><code>state</code> is a random value the app remembers. It comes back in step 3, and the app checks that it matches, which blocks forged callbacks (a form of CSRF).</li>
<li><code>code_challenge</code> is the PKCE part, explained below.</li>
</ul>
<h3 id="2-the-user-logs-in-and-agrees">2. The User Logs In and Agrees</h3>
<p>The authorization server shows its own login page, then a consent screen: &quot;Photo Print wants to see your profile and read your photos.&quot; The app never sees the password, and the user can say no.</p>
<h3 id="3-the-user-comes-back-with-a-code">3. The User Comes Back With a Code</h3>
<p>The authorization server redirects the browser to the registered address:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>https://print.example.net/callback?code=SplxlOBeZQQYbYS6WxSbIA&#x26;state=f3Kx9q2LmZ</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The <strong>authorization code</strong> is short-lived (often 30 to 60 seconds) and works once. It&#39;s not a token yet: it went through the browser&#39;s address bar, so it could end up in history or logs, and it&#39;s useless on its own.</p>
<h3 id="4-the-app-swaps-the-code-for-tokens">4. The App Swaps the Code for Tokens</h3>
<p>The app calls the token endpoint directly, server to server for a web app, or from the app itself for a mobile or single-page app:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -X</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> POST</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://auth.example.com/token</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> grant_type=authorization_code</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> code=SplxlOBeZQQYbYS6WxSbIA</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> redirect_uri=https://print.example.net/callback</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> client_id=photo-print-app</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> client_secret=...</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> code_verifier=dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The answer:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "access_token"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"eyJhbGciOiJSUzI1NiIs..."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "token_type"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Bearer"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "expires_in"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">900</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "refresh_token"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"8xLOxBtZp8..."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "id_token"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"eyJhbGciOiJSUzI1NiIs..."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "scope"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"openid profile email photos.read"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h3 id="5-the-app-calls-the-api">5. The App Calls the API</h3>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://photos.example.com/v1/albums</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Authorization: Bearer eyJhbGciOiJSUzI1NiIs..."</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The API checks the token (signature, expiry, audience, scopes) and answers. When the access token expires, the app uses the refresh token to get a new one, without sending the user through the login again.</p>
<h2 id="pkce-why-the-code-needs-a-secret">PKCE: Why the Code Needs a Secret</h2>
<p><strong>PKCE</strong> (Proof Key for Code Exchange, said &quot;pixy&quot;, RFC 7636) protects the code in step 3. Without it, a malicious app on the same phone that registered the same custom URL scheme, or anything that reads the redirect URL, could grab the code and swap it for tokens.</p>
<p>The trick is simple:</p>
<ol>
<li>Before step 1, the app makes a random secret, the <strong>code verifier</strong> (43 to 128 characters).</li>
<li>It sends only its SHA-256 hash, the <strong>code challenge</strong>, in step 1.</li>
<li>In step 4, it sends the verifier itself. The server hashes it and compares it with the challenge it saved.</li>
</ol>
<p>Someone who stole the code doesn&#39;t have the verifier, and can&#39;t work it out from the hash. Here is how a browser app makes the pair:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> base64Url</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">bytes</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> btoa</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">fromCharCode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">...</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">bytes))</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">replace</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#116329;--shiki-light-font-weight:bold;--shiki-dark:#7EE787;--shiki-dark-font-weight:bold">\\+</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#CF222E;--shiki-dark:#FF7B72">g</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"-"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">replace</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#116329;--shiki-light-font-weight:bold;--shiki-dark:#7EE787;--shiki-dark-font-weight:bold">\\/</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#CF222E;--shiki-dark:#FF7B72">g</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"_"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">replace</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/=</span><span style="color:#CF222E;--shiki-dark:#FF7B72">+$</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">""</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">async</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> createPkcePair</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> verifier</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> base64Url</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(crypto.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getRandomValues</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Uint8Array</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">32</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> hash</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> crypto.subtle.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">digest</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    "SHA-256"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> TextEncoder</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">encode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(verifier),</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  );</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> challenge</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> base64Url</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Uint8Array</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(hash));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { verifier, challenge };</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>32 random bytes give a 43-character verifier. Keep it in <code>sessionStorage</code> (or the server session) until the callback, and always use <code>S256</code>, not <code>plain</code>.</p>
<p>PKCE was first meant for mobile apps, but the current OAuth security advice (RFC 9700, published in January 2025) and the OAuth 2.1 draft ask for it on <strong>every</strong> authorization code flow, even for server apps with a client secret.</p>
<h2 id="the-three-tokens">The Three Tokens</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Token</th>
<th>Format</th>
<th>Read by</th>
<th>Lifetime</th>
<th>Used for</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Access token</strong></td>
<td>Often a JWT, sometimes opaque</td>
<td>The API</td>
<td>Minutes to 1 h</td>
<td>Calling APIs, with <code>Bearer</code></td>
</tr>
<tr>
<td><strong>Refresh token</strong></td>
<td>Opaque random string, usually</td>
<td>The auth server</td>
<td>Days to months</td>
<td>Getting new access tokens</td>
</tr>
<tr>
<td><strong>ID token</strong></td>
<td>Always a JWT (OIDC)</td>
<td>The client app</td>
<td>Minutes</td>
<td>Knowing who logged in, and when</td>
</tr>
</tbody></table>
</div>
<p>Two rules people break all the time:</p>
<ul>
<li><strong>Don&#39;t send the ID token to your API as if it were an access token.</strong> Its <code>aud</code> (audience) is your client ID, not the API, and it says nothing about permissions.</li>
<li><strong>Don&#39;t read the access token in the client.</strong> To the app, it&#39;s an opaque string; its format can change. Use the ID token or the <code>userinfo</code> endpoint to learn about the user.</li>
</ul>
<p>A decoded ID token looks like this (paste one in a <a href="/tools/jwt-decoder/">JWT decoder</a> to see yours):</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "iss"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "sub"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"248289761001"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "aud"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"photo-print-app"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "exp"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796345600</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "iat"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796342000</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "nonce"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"n-0S6_WzA2Mj"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "email"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"ana@example.org"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "name"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Ana Lopez"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Identify users by <code>iss</code> plus <code>sub</code>, never by email: emails change, and some providers let users pick any unverified address. The <code>nonce</code> is like <code>state</code>, but for the ID token: the app sends it in step 1 and checks it comes back unchanged.</p>
<h2 id="which-flow-for-which-app">Which Flow for Which App</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>App</th>
<th>Flow</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>Server-rendered web app</td>
<td>Authorization code + PKCE</td>
<td>The server keeps the client secret and the tokens</td>
</tr>
<tr>
<td>Single-page app (React, Angular, Vue)</td>
<td>Authorization code + PKCE</td>
<td>No secret possible in the browser; PKCE replaces it</td>
</tr>
<tr>
<td>SPA, safest option</td>
<td>Backend-for-frontend (BFF)</td>
<td>A small server holds tokens; the browser has a cookie</td>
</tr>
<tr>
<td>Mobile or desktop app</td>
<td>Authorization code + PKCE</td>
<td>Open the system browser, not an embedded web view</td>
</tr>
<tr>
<td>Service calling another service</td>
<td>Client credentials</td>
<td>No user: the service logs in with its own ID and secret</td>
</tr>
<tr>
<td>TV, console, CLI tool</td>
<td>Device authorization (RFC 8628)</td>
<td>Shows a code to type on a phone, no keyboard needed</td>
</tr>
<tr>
<td><del>Implicit flow</del></td>
<td>Don&#39;t use</td>
<td>Tokens in the URL; replaced by code + PKCE</td>
</tr>
<tr>
<td><del>Resource owner password</del></td>
<td>Don&#39;t use</td>
<td>The app sees the password, which OAuth exists to avoid</td>
</tr>
</tbody></table>
</div>
<p>The <strong>client credentials</strong> flow is the simplest one, with no browser at all:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -X</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> POST</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://auth.example.com/token</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -u</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> billing-service:its-secret</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> grant_type=client_credentials</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -d</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> scope=invoices.write</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="oauth-in-spring-boot">OAuth in Spring Boot</h2>
<p>Spring Security does both sides with a dependency and a few properties.</p>
<p>To let users <strong>sign in</strong> (the client side), add <code>spring-boot-starter-oauth2-client</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">spring</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  security</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    oauth2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      client</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        registration</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          google</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">            client-id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">\${GOOGLE_CLIENT_ID}</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">            client-secret</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">\${GOOGLE_CLIENT_SECRET}</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">            scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">openid, profile, email</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Bean</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">SecurityFilterChain </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">security</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(HttpSecurity http) throws Exception {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    http</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">authorizeHttpRequests</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(auth </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> auth</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">requestMatchers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/public/**"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">permitAll</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">anyRequest</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">authenticated</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">())</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">oauth2Login</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(Customizer.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">withDefaults</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">());</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> http.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">build</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Spring builds the authorize URL, the <code>state</code> and the <code>nonce</code>, handles the callback at <code>/login/oauth2/code/google</code>, swaps the code, checks the ID token and puts the user in the session. It always adds PKCE for public clients (no secret), and recent versions can turn it on for clients with a secret too.</p>
<p>To <strong>protect an API</strong> (the resource server side), add <code>spring-boot-starter-oauth2-resource-server</code> and point it to the issuer; it downloads the public keys and checks each access token. The setup is in <a href="/blog/java/securing-a-spring-boot-api/">Securing a Spring Boot API</a>.</p>
<h2 id="discovery-the-provider-s-business-card">Discovery: The Provider&#39;s Business Card</h2>
<p>Every OIDC provider publishes its settings at a fixed address:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>https://accounts.google.com/.well-known/openid-configuration</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>It lists the <code>authorization_endpoint</code>, <code>token_endpoint</code>, <code>userinfo_endpoint</code>, <code>jwks_uri</code> (the public keys for checking tokens), the supported scopes and more. That&#39;s why Spring only needs an <code>issuer-uri</code>: it reads the rest from there.</p>
<h2 id="common-mistakes">Common Mistakes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>What goes wrong</th>
<th>What happens</th>
<th>Fix</th>
</tr>
</thead>
<tbody><tr>
<td>No <code>state</code>, or not checking it</td>
<td>An attacker logs the victim into the attacker&#39;s account</td>
<td>Random <code>state</code> per login, compared on the callback</td>
</tr>
<tr>
<td>No PKCE</td>
<td>A stolen authorization code becomes tokens</td>
<td>PKCE with <code>S256</code> on every code flow</td>
</tr>
<tr>
<td>Loose redirect URI matching (wildcards, prefix)</td>
<td>The code is sent to an attacker&#39;s page</td>
<td>Register exact URIs; the server compares them exactly</td>
</tr>
<tr>
<td>Using the implicit flow in a SPA</td>
<td>Access tokens in the URL, history and <code>Referer</code> headers</td>
<td>Authorization code + PKCE, or a BFF</td>
</tr>
<tr>
<td>Client secret inside a SPA or mobile app</td>
<td>Anyone can extract it from the bundle or the app file</td>
<td>Public client with PKCE; secrets only on servers</td>
</tr>
<tr>
<td>ID token sent to the API</td>
<td>The API trusts a token that wasn&#39;t made for it</td>
<td>APIs accept access tokens and check <code>aud</code></td>
</tr>
<tr>
<td>Users matched by email</td>
<td>Account takeover through an unverified or reused address</td>
<td>Key on <code>iss</code> + <code>sub</code></td>
</tr>
<tr>
<td>Asking for every scope at sign-in</td>
<td>Users refuse a scary consent screen; stolen tokens can do more</td>
<td>Ask for the least, and more later when a feature needs it</td>
</tr>
<tr>
<td>Long-lived access tokens, no refresh rotation</td>
<td>A leaked token works for days</td>
<td>Short access tokens, rotating refresh tokens</td>
</tr>
<tr>
<td>Login in an embedded web view in a mobile app</td>
<td>The app could read the password; Google blocks it</td>
<td>Open the system browser (Custom Tabs, ASWebAuthenticationSession)</td>
</tr>
</tbody></table>
</div>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>OAuth 2.0 gives an app an <strong>access token</strong> to call an API for the user, without the user&#39;s password. OpenID Connect adds an <strong>ID token</strong> that says who logged in.</li>
<li>Four roles: the user, the client app, the authorization server and the resource server (the API).</li>
<li>Use the <strong>authorization code flow with PKCE</strong> for web, single-page and mobile apps: redirect to log in, get a short code back, swap it for tokens with the code verifier.</li>
<li>Always send and check <code>state</code> (and <code>nonce</code> with OIDC), and register exact redirect URIs.</li>
<li>Access tokens go to APIs, ID tokens stay in the app, refresh tokens only go to the authorization server.</li>
<li>Use <strong>client credentials</strong> between services and the <strong>device flow</strong> for TVs and CLIs. Don&#39;t use the implicit or password flows.</li>
<li>In Spring Boot, <code>oauth2Login()</code> signs users in, and the resource server starter checks access tokens on your API.</li>
</ol>
`,headings:[{id:`oauth-vs-openid-connect`,text:`OAuth vs OpenID Connect`},{id:`the-four-roles`,text:`The Four Roles`},{id:`the-authorization-code-flow-step-by-step`,text:`The Authorization Code Flow, Step by Step`},{id:`pkce-why-the-code-needs-a-secret`,text:`PKCE: Why the Code Needs a Secret`},{id:`the-three-tokens`,text:`The Three Tokens`},{id:`which-flow-for-which-app`,text:`Which Flow for Which App`},{id:`oauth-in-spring-boot`,text:`OAuth in Spring Boot`},{id:`discovery-the-provider-s-business-card`,text:`Discovery: The Provider's Business Card`},{id:`common-mistakes`,text:`Common Mistakes`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/web/oauth2-and-openid-connect-explained/`,date:`2026-12-03`}})})}));