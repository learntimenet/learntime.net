import{A as e,t}from"./LoaderHider-DmUubmjU.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-BaVCBY7n.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`,description:`How KMS and envelope encryption work, the S3 encryption options, certificates with ACM and AWS Private CA, Secrets Manager compared with Parameter Store, and how to find and mask personal data.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-encryption-and-secrets/`,html:`<p>A database password in a Git repository, a disk copied without encryption, a log full of card numbers: most leaks are simple mistakes. AWS has a tool for each. You need to know which one, and how KMS works underneath.</p>
<h2 id="kms-keys-you-never-see">KMS: Keys You Never See</h2>
<p>AWS KMS keeps your keys in special hardware and never gives them out. You send data, KMS answers with the result.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Kind of key</th>
<th>Who controls it</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td>AWS owned key</td>
<td>AWS</td>
<td>Free and invisible</td>
</tr>
<tr>
<td>AWS managed key</td>
<td>AWS</td>
<td>Named like <code>aws/s3</code>; you can&#39;t change its policy</td>
</tr>
<tr>
<td>Customer managed key</td>
<td>You</td>
<td>Your policy, rotation and cross-account use; monthly price</td>
</tr>
</tbody></table>
</div>
<p>A key has a <strong>key policy</strong>, and it&#39;s the main authority: without it, even an administrator&#39;s IAM policy gives no access. <strong>Grants</strong> give temporary, narrow permissions, mostly to AWS services. Deleting a key takes a waiting period of 7 to 30 days, because everything encrypted with it is lost.</p>
<h2 id="envelope-encryption">Envelope Encryption</h2>
<p><code>Encrypt</code> accepts <strong>4 KB</strong> at most. For more, KMS makes a <strong>data key</strong>, and you encrypt the data yourself with it:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 460 251" width="460" style="min-width:331px" role="img" aria-label="Envelope encryption: the data key protects the data, the KMS key protects the data key. Your app: forgets the plain key after use. AWS KMS: returns the data key twice: plain and encrypted. File: encrypted with the data key. Stored together: encrypted file + encrypted data key. Your app → AWS KMS (Generate DataKey). AWS KMS → Your app (data key). Your app → File (encrypt). File → Stored together"><defs><marker id="arrow-envelope-encryption-the-data-key-protects-the-data-the-kms-key-protects-the-data-key" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 58.5H276" data-d="edge" marker-end="url(#arrow-envelope-encryption-the-data-key-protects-the-data-the-kms-key-protects-the-data-key)"/><path d="M276 74.5H184" data-d="edge" marker-end="url(#arrow-envelope-encryption-the-data-key-protects-the-data-the-kms-key-protects-the-data-key)"/><path d="M104 109V157" data-d="edge" marker-end="url(#arrow-envelope-encryption-the-data-key-protects-the-data-the-kms-key-protects-the-data-key)"/><path d="M184 192H276" data-d="edge" marker-end="url(#arrow-envelope-encryption-the-data-key-protects-the-data-the-kms-key-protects-the-data-key)"/><rect x="24" y="24" width="160" height="85" rx="12" data-d="box" data-tone="plain"/><text x="104" y="55.5" data-d="title">Your app</text><text x="104" y="71.5" data-d="detail">forgets the plain key</text><text x="104" y="86.5" data-d="detail">after use</text><rect x="276" y="24" width="160" height="85" rx="12" data-d="box" data-tone="brand"/><text x="356" y="48" data-d="title">AWS KMS</text><text x="356" y="64" data-d="detail">returns the data key</text><text x="356" y="79" data-d="detail">twice: plain and</text><text x="356" y="94" data-d="detail">encrypted</text><rect x="24" y="157" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="104" y="181" data-d="title">File</text><text x="104" y="197" data-d="detail">encrypted with the data</text><text x="104" y="212" data-d="detail">key</text><rect x="276" y="157" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="356" y="181" data-d="title">Stored together</text><text x="356" y="197" data-d="detail">encrypted file +</text><text x="356" y="212" data-d="detail">encrypted data key</text><text x="230" y="38.5" data-d="label">Generate</text><text x="230" y="51.5" data-d="label">DataKey</text><text x="230" y="89.5" data-d="label">data key</text><text x="111" y="137" data-d="label-start">encrypt</text></svg></div><figcaption>Envelope encryption: the data key protects the data, the KMS key protects the data key</figcaption></figure>
<p>To read the file: send the <strong>encrypted data key</strong> to <code>Decrypt</code>, get the plain key, decrypt the file, forget the key. Two reasons to do this: the large file never travels to KMS, and there&#39;s one KMS call instead of thousands.</p>
<p>The <strong>AWS Encryption SDK</strong> does all of it for you, and can cache data keys. If you get a <code>ThrottlingException</code> from KMS, you make too many calls: cache data keys, or turn on S3 Bucket Keys.</p>
<p>An <strong>encryption context</strong> is a set of names and values, like <code>{&quot;orderId&quot;: &quot;42&quot;}</code>, that must be the same to decrypt. It isn&#39;t secret, and it shows in CloudTrail.</p>
<h2 id="at-rest-the-choices-with-s3">At Rest: the Choices With S3</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Option</th>
<th>Who has the key</th>
<th>Choose it when</th>
</tr>
</thead>
<tbody><tr>
<td><strong>SSE-S3</strong></td>
<td>S3</td>
<td>You just want encryption (the default)</td>
</tr>
<tr>
<td><strong>SSE-KMS</strong></td>
<td>KMS</td>
<td>You need control of the key, and a trace of its use</td>
</tr>
<tr>
<td><strong>DSSE-KMS</strong></td>
<td>KMS, two layers</td>
<td>A rule asks for two layers</td>
</tr>
<tr>
<td><strong>SSE-C</strong></td>
<td>You, sent in each request</td>
<td>You must keep the keys outside AWS</td>
</tr>
<tr>
<td><strong>Client-side</strong></td>
<td>You</td>
<td>AWS must never see the plain data</td>
</tr>
</tbody></table>
</div>
<p>With <strong>server-side</strong> encryption, the service encrypts after it receives the data. With <strong>client-side</strong>, your code encrypts before sending. To read an SSE-KMS object, you need <code>s3:GetObject</code> <strong>and</strong> <code>kms:Decrypt</code>: forgetting the second is a common cause of <code>AccessDenied</code>.</p>
<h2 id="in-transit-certificates">In Transit: Certificates</h2>
<ul>
<li><strong>AWS Certificate Manager</strong> (ACM) gives free public TLS certificates and renews them. They work on CloudFront, load balancers and API Gateway. With DNS validation, renewal needs nothing from you.</li>
<li>A certificate for <strong>CloudFront</strong> must be in <strong><code>us-east-1</code></strong>. For a load balancer, it must be in the load balancer&#39;s region.</li>
<li><strong>AWS Private CA</strong> issues certificates for names inside your company, such as services that prove their identity to each other (<strong>mutual TLS</strong>).</li>
</ul>
<p>For development, make your own certificate and SSH key:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> req</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -x509</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -newkey</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rsa:2048</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -nodes</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -days</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 30</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -keyout</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> dev.key</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -out</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> dev.crt</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -subj</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "/CN=localhost"</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ssh-keygen</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -t</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> ed25519</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> ~/.ssh/dev_key</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -C</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "dev key"</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>A browser warns about this certificate, since no authority signed it. That&#39;s fine on <code>localhost</code>, never in production.</p>
<h2 id="secrets-manager-or-parameter-store">Secrets Manager or Parameter Store?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Secrets Manager</th>
<th>Parameter Store</th>
</tr>
</thead>
<tbody><tr>
<td>Made for</td>
<td>Passwords, API keys</td>
<td>Configuration, and secrets (<code>SecureString</code>)</td>
</tr>
<tr>
<td>Automatic rotation</td>
<td><strong>Yes</strong>, built in for RDS and others</td>
<td>No</td>
</tr>
<tr>
<td>Price</td>
<td>Per secret and per call</td>
<td>Free for standard parameters</td>
</tr>
<tr>
<td>Largest value</td>
<td>64 KB</td>
<td>4 KB, or 8 KB (advanced)</td>
</tr>
<tr>
<td>Copy to other regions</td>
<td>Yes</td>
<td>No</td>
</tr>
<tr>
<td>Hierarchy</td>
<td>Names</td>
<td>Paths, like <code>/shop/prod/db-url</code></td>
</tr>
</tbody></table>
</div>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 221" width="712" style="min-width:513px" role="img" aria-label="Reading a secret at run time, not from an environment variable. Lambda: caches it for a few minutes. Rotation function: every 30 days. Lambda → Secrets Manager (GetSecretValue). Secrets Manager → Lambda (password). Rotation function → Secrets Manager (new password). Rotation function → Database (changes it there too)"><defs><marker id="arrow-reading-a-secret-at-run-time-not-from-an-environment-variable" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 51H276" data-d="edge" marker-end="url(#arrow-reading-a-secret-at-run-time-not-from-an-environment-variable)"/><path d="M276 67H184" data-d="edge" stroke-dasharray="5 5" marker-end="url(#arrow-reading-a-secret-at-run-time-not-from-an-environment-variable)"/><path d="M356 142V94" data-d="edge" marker-end="url(#arrow-reading-a-secret-at-run-time-not-from-an-environment-variable)"/><path d="M436 169.5H482V59H528" data-d="edge" marker-end="url(#arrow-reading-a-secret-at-run-time-not-from-an-environment-variable)"/><rect x="24" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="104" y="48" data-d="title">Lambda</text><text x="104" y="64" data-d="detail">caches it for a few</text><text x="104" y="79" data-d="detail">minutes</text><rect x="276" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="356" y="63" data-d="title">Secrets Manager</text><rect x="528" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="608" y="63" data-d="title">Database</text><rect x="276" y="142" width="160" height="55" rx="12" data-d="box" data-tone="plain"/><text x="356" y="166" data-d="title">Rotation function</text><text x="356" y="182" data-d="detail">every 30 days</text><text x="230" y="44" data-d="label">GetSecretValue</text><text x="230" y="82" data-d="label">password</text><text x="363" y="122" data-d="label-start">new password</text><text x="482" y="39" data-d="label">changes it</text><text x="482" y="52" data-d="label">there too</text></svg></div><figcaption>Reading a secret at run time, not from an environment variable</figcaption></figure>
<p>Don&#39;t call Secrets Manager on every request: cache the value, with AWS&#39;s caching library or the Lambda extension. Then, if the login fails, read the secret again, since it may have rotated.</p>
<h2 id="finding-and-hiding-personal-data">Finding and Hiding Personal Data</h2>
<ul>
<li><strong>Amazon Macie</strong> scans S3 buckets for personal data (<strong>PII</strong>), like names and card numbers.</li>
<li><strong>Amazon Comprehend</strong> finds PII in a text that you send it.</li>
<li><strong>CloudWatch Logs data protection</strong> masks it in logs. Only people with <code>logs:Unmask</code> see the real values.</li>
<li>In your code, log an ID rather than an email address. In DynamoDB, encrypt the sensitive attributes on the client, and use IAM conditions to limit who reads which attributes.</li>
</ul>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>Encrypt a file of 1 GB with KMS → <code>GenerateDataKey</code>, not <code>Encrypt</code>.</li>
<li>&quot;Rotate database passwords automatically&quot; → Secrets Manager.</li>
<li>&quot;Lowest cost, no rotation&quot; → Parameter Store <code>SecureString</code>.</li>
<li>&quot;Audit who used the key&quot; → SSE-KMS with a customer managed key, and CloudTrail.</li>
<li>&quot;Data must be encrypted before it leaves the app&quot; → client-side encryption.</li>
</ul>
`,headings:[{id:`kms-keys-you-never-see`,text:`KMS: Keys You Never See`},{id:`envelope-encryption`,text:`Envelope Encryption`},{id:`at-rest-the-choices-with-s3`,text:`At Rest: the Choices With S3`},{id:`in-transit-certificates`,text:`In Transit: Certificates`},{id:`secrets-manager-or-parameter-store`,text:`Secrets Manager or Parameter Store?`},{id:`finding-and-hiding-personal-data`,text:`Finding and Hiding Personal Data`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Kinesis Data Streams and Firehose: Streaming Data on AWS`,description:`Handle streaming data on AWS: shards and partition keys, several consumers and replay with Kinesis Data Streams, delivery to S3 with Amazon Data Firehose, and how streams differ from SQS.`,date:`2026-12-25`,urlPath:`/blog/aws/kinesis-data-streams-and-firehose/`},{title:`Lambda Invocations: Synchronous, Asynchronous and Event Source Mappings`,description:`Who calls your Lambda function, who retries when it fails, and where failed events go: synchronous and asynchronous calls, SQS and stream event source mappings, destinations, dead-letter queues and partial batches.`,date:`2026-12-25`,urlPath:`/blog/aws/lambda-invocations-explained/`},{title:`RDS, ElastiCache, DAX and CloudFront: Data and Caching on AWS`,description:`Choose an AWS data store from the access pattern, use RDS replicas and RDS Proxy, add ElastiCache or DAX with the right caching strategy, and cache at the edge with CloudFront.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-caching-and-relational-databases/`},{title:`Securing AI Services in Your App: Amazon Bedrock, Guardrails and Prompt Injection`,description:`Call AI models from your app safely: IAM permissions for Amazon Bedrock, private endpoints, Guardrails for content and personal data, prompt injection, safe agents and clean logs, with diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/securing-ai-services-bedrock/`}],relatedPages:[{title:`AWS Security Quiz (DVA-C03)`,description:`Exam-style questions on Cognito, KMS and envelope encryption, Secrets Manager, certificates, personal data, and securing AI services with Amazon Bedrock.`,urlPath:`/quiz/aws-security/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`Hash Generator`,description:`Generate MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text or files online for free, and check a file against its checksum. Runs in your browser.`,urlPath:`/tools/hash-generator/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-encryption-and-secrets/`,stepNumber:26,stepCount:48,stageNumber:5,stageTitle:`Security`,previous:{href:`/learning-paths/aws-developer-associate/amazon-cognito-explained/`,title:`Amazon Cognito Explained: User Pools and Identity Pools`},next:{href:`/learning-paths/aws-developer-associate/securing-ai-services-bedrock/`,title:`Securing AI Services in Your App: Amazon Bedrock, Guardrails and Prompt Injection`}}]})})}));