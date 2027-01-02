import{j as e,t}from"./LoaderHider-CjjCCztx.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C5tdVgf9.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Encryption and Secrets on AWS: KMS, Envelope Encryption and Secrets Manager`,description:`How KMS and envelope encryption work, the S3 encryption options, certificates with ACM and AWS Private CA, Secrets Manager compared with Parameter Store, and how to find and mask personal data.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-encryption-and-secrets/`,html:`<p>A database password in a Git repository, a disk copied without encryption, a log full of card numbers: most leaks are simple mistakes. AWS has a tool for each. You need to know which one, and how KMS works underneath.</p>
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
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 460 293" width="460" style="min-width:331px" role="img" aria-label="Envelope encryption: the data key protects the data, the KMS key protects the data key. Your app: forgets the plain key after use. AWS KMS: returns the data key twice: plain and encrypted. File: encrypted with the data key. Stored together: encrypted file + encrypted data key. Your app → AWS KMS (Generate DataKey). AWS KMS → Your app (data key). Your app → File (encrypt). File → Stored together"><defs><marker id="arrow-envelope-encryption-the-data-key-protects-the-data-the-kms-key-protects-the-data-key" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 79.5H276" data-d="edge" marker-end="url(#arrow-envelope-encryption-the-data-key-protects-the-data-the-kms-key-protects-the-data-key)"/><path d="M276 95.5H184" data-d="edge" marker-end="url(#arrow-envelope-encryption-the-data-key-protects-the-data-the-kms-key-protects-the-data-key)"/><path d="M104 151V199" data-d="edge" marker-end="url(#arrow-envelope-encryption-the-data-key-protects-the-data-the-kms-key-protects-the-data-key)"/><path d="M184 234H276" data-d="edge" marker-end="url(#arrow-envelope-encryption-the-data-key-protects-the-data-the-kms-key-protects-the-data-key)"/><rect x="24" y="24" width="160" height="127" rx="12" data-d="box" data-tone="plain"/><text x="104" y="76.5" data-d="title">Your app</text><text x="104" y="92.5" data-d="detail">forgets the plain key</text><text x="104" y="107.5" data-d="detail">after use</text><rect x="276" y="24" width="160" height="127" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="339" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#dd344c" d="M0 0h64v64H0z"/><path fill="#fff" d="M42.84 41.997h6v-2h-6zm-8 0h6v-2h-6zm-8 0h6v-2h-6zm10-6.5a1.501 1.501 0 1 1 1.5 1.5c-.826 0-1.5-.673-1.5-1.5m5 0c0-1.93-1.57-3.5-3.5-3.5-1.928 0-3.5 1.57-3.5 3.5s1.572 3.5 3.5 3.5c1.93 0 3.5-1.57 3.5-3.5m-11.5 1.5c-.826 0-1.5-.673-1.5-1.5s.674-1.5 1.5-1.5a1.501 1.501 0 0 1 0 3m0-5c-1.928 0-3.5 1.57-3.5 3.5s1.572 3.5 3.5 3.5c1.93 0 3.5-1.57 3.5-3.5s-1.57-3.5-3.5-3.5m23.5-6v20a1 1 0 0 1-1 1h-26v-2h25v-18h-19v-2h20a1 1 0 0 1 1 1m-32.936-2.105a1.98 1.98 0 0 1-1.98-1.98c0-1.09.889-1.978 1.98-1.978a1.98 1.98 0 0 1 1.978 1.979 1.98 1.98 0 0 1-1.978 1.979m0-5.958a3.984 3.984 0 0 0-3.98 3.979 3.984 3.984 0 0 0 3.98 3.979 3.983 3.983 0 0 0 3.978-3.98 3.983 3.983 0 0 0-3.978-3.978m2.63 12.112a1 1 0 0 0-.693.95v18.58l-1.94 1.9-2.06-2.807v-2.63a1 1 0 0 0-.351-.761l-2.106-1.792 2.106-1.791c.223-.19.35-.47.35-.762V39.23c0-.293-.127-.572-.35-.762l-2.106-1.791 2.106-1.792c.223-.19.35-.47.35-.762v-3.127a1 1 0 0 0-.697-.953c-4.38-1.388-6.886-5.653-5.958-10.142.67-3.246 3.166-5.848 6.359-6.631 2.718-.668 5.509-.085 7.652 1.596a8.74 8.74 0 0 1 3.369 6.917 8.67 8.67 0 0 1-6.031 8.262m8.03-8.262a10.73 10.73 0 0 0-4.134-8.491c-2.628-2.062-6.04-2.78-9.363-1.964-3.937.965-7.015 4.17-7.841 8.168a10.75 10.75 0 0 0 6.615 12.206v1.96l-2.648 2.253a1.002 1.002 0 0 0 0 1.523l2.648 2.254v.778l-2.648 2.254a1 1 0 0 0 0 1.523L16.84 46.5v2.496c0 .213.069.42.195.592l2.936 4a1 1 0 0 0 .806.408 1 1 0 0 0 .699-.286l3.064-3a1 1 0 0 0 .3-.714v-18.3a10.66 10.66 0 0 0 6.724-9.913"/></g></svg><text x="356" y="90" data-d="title">AWS KMS</text><text x="356" y="106" data-d="detail">returns the data key</text><text x="356" y="121" data-d="detail">twice: plain and</text><text x="356" y="136" data-d="detail">encrypted</text><rect x="24" y="199" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="104" y="223" data-d="title">File</text><text x="104" y="239" data-d="detail">encrypted with the data</text><text x="104" y="254" data-d="detail">key</text><rect x="276" y="199" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="356" y="223" data-d="title">Stored together</text><text x="356" y="239" data-d="detail">encrypted file +</text><text x="356" y="254" data-d="detail">encrypted data key</text><text x="230" y="59.5" data-d="label">Generate</text><text x="230" y="72.5" data-d="label">DataKey</text><text x="230" y="110.5" data-d="label">data key</text><text x="111" y="179" data-d="label-start">encrypt</text></svg></div><figcaption>Envelope encryption: the data key protects the data, the KMS key protects the data key</figcaption></figure>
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
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 305" width="712" style="min-width:513px" role="img" aria-label="Reading a secret at run time, not from an environment variable. Lambda: caches it for a few minutes. Rotation function: every 30 days. Lambda → Secrets Manager (GetSecretValue). Secrets Manager → Lambda (password). Rotation function → Secrets Manager (new password). Rotation function → Database (changes it there too)"><defs><marker id="arrow-reading-a-secret-at-run-time-not-from-an-environment-variable" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 72H276" data-d="edge" marker-end="url(#arrow-reading-a-secret-at-run-time-not-from-an-environment-variable)"/><path d="M276 88H184" data-d="edge" stroke-dasharray="5 5" marker-end="url(#arrow-reading-a-secret-at-run-time-not-from-an-environment-variable)"/><path d="M356 184V136" data-d="edge" marker-end="url(#arrow-reading-a-secret-at-run-time-not-from-an-environment-variable)"/><path d="M436 232.5H482V80H528" data-d="edge" marker-end="url(#arrow-reading-a-secret-at-run-time-not-from-an-environment-variable)"/><rect x="24" y="24" width="160" height="112" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="87" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="104" y="90" data-d="title">Lambda</text><text x="104" y="106" data-d="detail">caches it for a few</text><text x="104" y="121" data-d="detail">minutes</text><rect x="276" y="24" width="160" height="112" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="339" y="50" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#dd344c" d="M0 0h64v64H0z"/><path fill="#fff" d="M31.24 34.64a.76.76 0 0 0 1.52 0 .76.76 0 0 0-1.52 0m-2 0A2.763 2.763 0 0 1 32 31.88a2.764 2.764 0 0 1 2.76 2.76A2.76 2.76 0 0 1 33 37.205V40h-2v-2.795a2.76 2.76 0 0 1-1.76-2.565M39 31H25v10h14v-2h-2v-2h2v-2h-2v-2h2zm-12-2h9.999L37 25c0-.865-.576-1.859-1.543-2.659-1.014-.84-2.305-1.341-3.454-1.341h-.002c-2.383 0-5 2.093-5.001 4zm12-4-.001 4H40a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H24a1 1 0 0 1-1-1V30a1 1 0 0 1 1-1h1v-4c.001-3.029 3.469-6 7.001-6h.002c1.625 0 3.348.657 4.729 1.801C38.174 21.994 39.001 23.525 39 25M15.489 43.95l1.621-1.173A18.2 18.2 0 0 1 13.676 33H16v-2h-2.322a18.2 18.2 0 0 1 3.432-9.719l-1.621-1.173A20.18 20.18 0 0 0 11.678 31H10v2h1.676c.185 3.962 1.484 7.731 3.813 10.95m27.258 2.968A18.2 18.2 0 0 1 33 50.35V48h-2v2.35a18.2 18.2 0 0 1-9.75-3.432l-1.172 1.62A20.17 20.17 0 0 0 31 52.35V54h2v-1.65c3.951-.19 7.709-1.488 10.919-3.812zM21.25 17.14A18.2 18.2 0 0 1 31 13.707V16h2v-2.293a18.2 18.2 0 0 1 9.747 3.433l1.172-1.62A20.16 20.16 0 0 0 33 11.707V10h-2v1.707a20.17 20.17 0 0 0-10.922 3.813zM52.319 31a20.17 20.17 0 0 0-3.81-10.892l-1.622 1.173A18.16 18.16 0 0 1 50.319 31H48v2h2.322a18.2 18.2 0 0 1-3.435 9.777l1.622 1.173c2.329-3.219 3.627-6.988 3.813-10.95H54v-2zm-7.293-10.584 6.159-6.16-1.414-1.414-6.159 6.16zM18.971 43.642l-6.16 6.16 1.414 1.414 6.161-6.16zm4.275-21.809-11.66-11.66-1.414 1.414 11.66 11.66zM43.303 41.89l10.523 10.523-1.414 1.414-10.524-10.523z"/></g></svg><text x="356" y="105" data-d="title">Secrets Manager</text><rect x="528" y="24" width="160" height="112" rx="12" data-d="box" data-tone="teal"/><text x="608" y="84" data-d="title">Database</text><rect x="276" y="184" width="160" height="97" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="339" y="195" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="356" y="250" data-d="title">Rotation function</text><text x="356" y="266" data-d="detail">every 30 days</text><text x="230" y="65" data-d="label">GetSecretValue</text><text x="230" y="103" data-d="label">password</text><text x="363" y="164" data-d="label-start">new password</text><text x="482" y="60" data-d="label">changes it</text><text x="482" y="73" data-d="label">there too</text></svg></div><figcaption>Reading a secret at run time, not from an environment variable</figcaption></figure>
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
`,headings:[{id:`kms-keys-you-never-see`,text:`KMS: Keys You Never See`},{id:`envelope-encryption`,text:`Envelope Encryption`},{id:`at-rest-the-choices-with-s3`,text:`At Rest: the Choices With S3`},{id:`in-transit-certificates`,text:`In Transit: Certificates`},{id:`secrets-manager-or-parameter-store`,text:`Secrets Manager or Parameter Store?`},{id:`finding-and-hiding-personal-data`,text:`Finding and Hiding Personal Data`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Kinesis Data Streams and Firehose: Streaming Data on AWS`,description:`Handle streaming data on AWS: shards and partition keys, several consumers and replay with Kinesis Data Streams, delivery to S3 with Amazon Data Firehose, and how streams differ from SQS.`,date:`2026-12-25`,urlPath:`/blog/aws/kinesis-data-streams-and-firehose/`},{title:`Lambda Invocations: Synchronous, Asynchronous and Event Source Mappings`,description:`Who calls your Lambda function, who retries when it fails, and where failed events go: synchronous and asynchronous calls, SQS and stream event source mappings, destinations, dead-letter queues and partial batches.`,date:`2026-12-25`,urlPath:`/blog/aws/lambda-invocations-explained/`},{title:`RDS, ElastiCache, DAX and CloudFront: Data and Caching on AWS`,description:`Choose an AWS data store from the access pattern, use RDS replicas and RDS Proxy, add ElastiCache or DAX with the right caching strategy, and cache at the edge with CloudFront.`,date:`2026-12-25`,urlPath:`/blog/aws/aws-caching-and-relational-databases/`},{title:`Securing AI Services in Your App: Amazon Bedrock, Guardrails and Prompt Injection`,description:`Call AI models from your app safely: IAM permissions for Amazon Bedrock, private endpoints, Guardrails for content and personal data, prompt injection, safe agents and clean logs, with diagrams.`,date:`2026-12-25`,urlPath:`/blog/aws/securing-ai-services-bedrock/`}],relatedPages:[{title:`AWS Security Quiz (DVA-C03)`,description:`Exam-style questions on Cognito, KMS and envelope encryption, Secrets Manager, certificates, personal data, and securing AI services with Amazon Bedrock.`,urlPath:`/quiz/aws-security/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`Hash Generator`,description:`Generate MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text or files online for free, and check a file against its checksum. Runs in your browser.`,urlPath:`/tools/hash-generator/`}],youtubeId:`0fNfQPV0YMw`},learningPaths:[{slug:`cyber-security`,name:`Cyber Security`,href:`/blog/aws/aws-encryption-and-secrets/`,stepNumber:13,stepCount:32,stageNumber:3,stageTitle:`Keep Data Secret`,previous:{href:`/learning-paths/cyber-security/how-https-works/`,title:`How HTTPS Works: the TLS Handshake, Explained`},next:{href:`/learning-paths/cyber-security/authentication-patterns/`,title:`7 Authentication Patterns Every Developer Should Know`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-encryption-and-secrets/`,stepNumber:42,stepCount:69,stageNumber:7,stageTitle:`Security`,previous:{href:`/learning-paths/aws-developer-associate/amazon-cognito-explained/`,title:`Amazon Cognito Explained: User Pools and Identity Pools`},next:{href:`/learning-paths/aws-developer-associate/aws-security-cheat-sheet/`,title:`Cognito, KMS and Secrets Cheat Sheet (DVA-C03)`}}]})})}));