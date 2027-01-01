import{j as e,t}from"./LoaderHider-BydkUP_d.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-CMvT__pQ.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`devops`,name:`DevOps`,description:`A step-by-step DevOps roadmap for beginners: Linux, Git, networking, Docker, CI/CD pipelines, the cloud and infrastructure as code, Kubernetes, monitoring, and interview questions.`,keywords:`devops roadmap, learn devops, devops learning path, devops for beginners, devops engineer roadmap, how to become a devops engineer, devops tutorial step by step, ci cd pipeline tutorial, docker and kubernetes roadmap, devops interview preparation`,level:`Beginner`,added:`2026-12-29`,prerequisites:`You have built a small app in any language. No Linux or server experience needed.`,accentClassName:`bg-rose-500`,stages:[{title:`Linux and the Shell`,description:`Almost every server, container and pipeline runs Linux. Get comfortable in a terminal before anything else.`,steps:[{id:`linux-command-line`,href:`/blog/cheatsheet/linux-command-line/`,url:`/learning-paths/devops/linux-command-line/`,note:`Files, processes, disk space and logs: the commands you will type every day on a server. Read it once, then keep it open for the next step.`,minutes:30,title:`Linux Command Line Cheat Sheet`,kind:`Cheat sheet`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/learning-paths/devops/linux-playground/`,note:`Practice in a simulated terminal, where nothing can break: search a log for errors, run a deploy script, stop a stuck program.`,minutes:45,title:`Linux Terminal Playground`,kind:`Playground`},{id:`linux-file-permissions-explained`,href:`/blog/essentials/linux-file-permissions-explained/`,url:`/learning-paths/devops/linux-file-permissions-explained/`,note:"Many failed deployments end in `Permission denied`. Learn to read `ls -l` and to fix the right file, instead of using `chmod 777`.",minutes:20,title:`Linux File Permissions Explained: chmod 755, 644 and More`,kind:`Article`},{id:`bash-scripting-for-devops-variables-loops-exit-codes-and-errors`,href:`#coming-soon-bash-scripting-for-devops-variables-loops-exit-codes-and-errors`,url:`/learning-paths/devops/bash-scripting-for-devops-variables-loops-exit-codes-and-errors/`,note:"Put the commands you repeat into a script. `set -euo pipefail`, exit codes and quotes make the difference between a script that stops on an error and one that hides it.",minutes:40,title:`Bash Scripting for DevOps: Variables, Loops, Exit Codes and Errors`,kind:`Coming soon`,comingSoon:!0},{id:`cron-explainer-tool`,href:`/tools/cron-explainer/`,url:`/learning-paths/devops/cron-explainer-tool/`,note:"Backups and cleanups run on a schedule. Type `0 3 * * 1` and see what it means and when it runs next: Kubernetes CronJobs and GitHub Actions use the same five fields.",minutes:10,title:`Cron Expression Explainer`,kind:`Tool`},{id:`linux-quiz`,href:`/quiz/linux/`,url:`/learning-paths/devops/linux-quiz/`,note:"Pipes, redirections, `kill` and permissions. Go back to the playground for each answer you had to guess.",minutes:10,title:`Linux Commands Quiz`,kind:`Quiz`}]},{title:`Git and Teamwork`,description:`In DevOps, everything lives in Git: the code, the pipelines and the servers' configuration. A change starts with a commit.`,steps:[{id:`git`,href:`/blog/cheatsheet/git/`,url:`/learning-paths/devops/git/`,note:"The daily commands, from `clone` to `push`. You need branches and commits to be clear before a pipeline runs on them.",minutes:25,title:`Git CheatSheet`,kind:`Cheat sheet`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/devops/git-playground/`,note:`Make branches, merge them and undo mistakes, and watch the commit graph change after each command.`,minutes:40,title:`Git Playground`,kind:`Playground`},{id:`git-merge-vs-rebase`,href:`/blog/essentials/git-merge-vs-rebase/`,url:`/learning-paths/devops/git-merge-vs-rebase/`,note:`Teams choose one way to bring changes into the main branch. Understand both, and why you don't rebase a branch others use.`,minutes:20,title:`Git Merge vs Rebase, Explained`,kind:`Article`},{id:`how-to-undo-almost-anything-in-git`,href:`/blog/essentials/how-to-undo-almost-anything-in-git/`,url:`/learning-paths/devops/how-to-undo-almost-anything-in-git/`,note:"When a bad commit reaches production, `git revert` is often the fastest safe fix. Learn it before you need it at night.",minutes:25,title:`How to Undo Almost Anything in Git`,kind:`Article`},{id:`git-quiz`,href:`/quiz/git/`,url:`/learning-paths/devops/git-quiz/`,note:`Check the basics. The question on undoing a pushed commit matters most here.`,minutes:10,title:`Git Quiz`,kind:`Quiz`}]},{title:`Networking Basics`,description:`"The site is down" is often a network problem. Learn the path of a request, so you know where to look.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/devops/what-happens-when-you-type-a-url/`,note:`The whole trip of one request, from the browser to the server and back. The next steps look closer at each part.`,minutes:20,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`how-dns-works`,href:`/blog/web/how-dns-works/`,url:`/learning-paths/devops/how-dns-works/`,note:`Records, caches and TTLs: why a domain can still point to the old server after you changed it.`,minutes:20,title:`How DNS Works, Explained Step by Step`,kind:`Article`},{id:`how-https-works`,href:`/blog/web/how-https-works/`,url:`/learning-paths/devops/how-https-works/`,note:`What a certificate proves and who signs it. An expired certificate is one of the classic outages.`,minutes:25,title:`How HTTPS Works: the TLS Handshake, Explained`,kind:`Article`},{id:`how-ssh-works`,href:`/blog/essentials/how-ssh-works/`,url:`/learning-paths/devops/how-ssh-works/`,note:`How you log in to a remote server with a key and no password, and how to secure that server.`,minutes:30,title:`How SSH Works, Explained Step by Step`,kind:`Article`},{id:`forward-proxy-vs-reverse-proxy`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,url:`/learning-paths/devops/forward-proxy-vs-reverse-proxy/`,note:`Nginx in front of your app is a reverse proxy. See a working configuration, and what it adds.`,minutes:20,title:`Forward Proxy vs Reverse Proxy, Explained Simply`,kind:`Article`},{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/learning-paths/devops/load-balancers-explained/`,note:`Share the traffic between several servers, and stop sending requests to one that fails its health check. Kubernetes and the cloud reuse the same idea.`,minutes:20,title:`Load Balancers Explained`,kind:`Article`}]},{title:`Containers With Docker`,description:`Package an app with everything it needs, so that what you tested is exactly what runs in production.`,steps:[{id:`docker-vs-virtual-machines`,href:`/blog/architecture/docker-vs-virtual-machines/`,url:`/learning-paths/devops/docker-vs-virtual-machines/`,note:`What a container shares with its host and what it doesn't. It explains why containers start so fast.`,minutes:20,title:`Docker vs Virtual Machines: What's the Difference?`,kind:`Article`},{id:`docker`,href:`/blog/cheatsheet/docker/`,url:`/learning-paths/devops/docker/`,note:"Run, stop, inspect and clean up containers. Start an `nginx` container on your machine and try each command on it.",minutes:25,title:`Docker CheatSheet`,kind:`Cheat sheet`},{id:`how-to-write-a-dockerfile-from-copy-run-cmd-and-layer-caching`,href:`#coming-soon-how-to-write-a-dockerfile-from-copy-run-cmd-and-layer-caching`,url:`/learning-paths/devops/how-to-write-a-dockerfile-from-copy-run-cmd-and-layer-caching/`,note:`Write an image for a small app of yours. Copy the dependency file before the code, and the next builds take seconds.`,minutes:40,title:`How to Write a Dockerfile: FROM, COPY, RUN, CMD and Layer Caching`,kind:`Coming soon`,comingSoon:!0},{id:`docker-run-to-compose-tool`,href:`/tools/docker-run-to-compose/`,url:`/learning-paths/devops/docker-run-to-compose-tool/`,note:"Turn a long `docker run` command into a Compose file you can keep in Git and review.",minutes:10,title:`Docker Run to Docker Compose Converter`,kind:`Tool`},{id:`docker-quiz`,href:`/quiz/docker/`,url:`/learning-paths/devops/docker-quiz/`,note:`Images, ports, volumes and Compose. All of it comes back in the Kubernetes stage.`,minutes:10,title:`Docker Quiz`,kind:`Quiz`}]},{title:`CI/CD Pipelines`,description:`Let a machine test, build and deploy every change the same way. This is the heart of DevOps.`,steps:[{id:`ci-cd-explained-from-a-commit-to-production`,href:`#coming-soon-ci-cd-explained-from-a-commit-to-production`,url:`/learning-paths/devops/ci-cd-explained-from-a-commit-to-production/`,note:`Continuous integration, delivery and deployment are three different things. Learn what each one promises, and the usual stages of a pipeline.`,minutes:25,title:`CI/CD Explained: From a Commit to Production`,kind:`Coming soon`,comingSoon:!0},{id:`github-actions-explained-workflows-jobs-caches-and-secrets`,href:`#coming-soon-github-actions-explained-workflows-jobs-caches-and-secrets`,url:`/learning-paths/devops/github-actions-explained-workflows-jobs-caches-and-secrets/`,note:`Write your first pipeline: run the tests on every pull request, cache the dependencies, and build an image when the main branch changes.`,minutes:45,title:`GitHub Actions Explained: Workflows, Jobs, Caches and Secrets`,kind:`Coming soon`,comingSoon:!0},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/devops/gitleaks-explained/`,note:`A first security check for your pipeline: stop passwords and API keys before they reach the repository, with a ready GitHub Actions example.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`},{id:`aws-cicd-codepipeline-codebuild-codedeploy`,href:`/blog/aws/aws-cicd-codepipeline-codebuild-codedeploy/`,url:`/learning-paths/devops/aws-cicd-codepipeline-codebuild-codedeploy/`,note:`A complete pipeline in the cloud, with builds, approvals, tests and rollbacks. The names are from AWS, but every CI/CD tool has the same parts.`,minutes:40,title:`CI/CD on AWS: CodePipeline, CodeBuild and CodeDeploy`,kind:`Article`},{id:`aws-deployment-strategies`,href:`/blog/aws/aws-deployment-strategies/`,url:`/learning-paths/devops/aws-deployment-strategies/`,note:`Rolling, blue/green or canary: compare their cost, and how fast you can go back when a release is bad. The table at the top is worth learning.`,minutes:30,title:`Deployment Strategies on AWS: Blue/Green, Canary and Lambda Aliases`,kind:`Article`}]},{title:`Cloud and Infrastructure as Code`,description:`Rent servers instead of buying them, and describe them in files instead of clicking in a console.`,steps:[{id:`aws-compute-and-storage-for-developers`,href:`/blog/aws/aws-compute-and-storage-for-developers/`,url:`/learning-paths/devops/aws-compute-and-storage-for-developers/`,note:`Servers, managed platforms and disks on AWS, the most used cloud. Learn one cloud well: the others have the same building blocks under other names.`,minutes:40,title:`EC2, Elastic Beanstalk, Amplify, EBS and EFS: Compute and Storage for Developers`,kind:`Article`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/learning-paths/devops/aws-iam-explained/`,note:`Who may do what in the account. A pipeline that can deploy should be able to do that, and nothing more.`,minutes:40,title:`AWS IAM Explained: Users, Roles and Policies for Developers`,kind:`Article`},{id:`aws-sam-and-cloudformation`,href:`/blog/aws/aws-sam-and-cloudformation/`,url:`/learning-paths/devops/aws-sam-and-cloudformation/`,note:`Infrastructure as code with AWS's own tools: templates, a preview of the changes, rollbacks, and one template for several environments.`,minutes:35,title:`AWS SAM and CloudFormation for Developers: Infrastructure as Code`,kind:`Article`},{id:`terraform-for-beginners-providers-plan-apply-and-state`,href:`#coming-soon-terraform-for-beginners-providers-plan-apply-and-state`,url:`/learning-paths/devops/terraform-for-beginners-providers-plan-apply-and-state/`,note:"The most used infrastructure as code tool, and it works with every big cloud. Learn the loop `init`, `plan`, `apply`, and why the state file must be shared and locked.",minutes:60,title:`Terraform for Beginners: Providers, Plan, Apply and State`,kind:`Coming soon`,comingSoon:!0},{id:`aws-quiz`,href:`/quiz/aws/`,url:`/learning-paths/devops/aws-quiz/`,note:`Check the main services and what each one is for before you run containers on them.`,minutes:10,title:`AWS Quiz`,kind:`Quiz`}]},{title:`Kubernetes`,description:`Run containers on many machines: Kubernetes restarts the ones that crash, adds copies under load and updates them without downtime.`,steps:[{id:`docker-vs-kubernetes`,href:`/blog/architecture/docker-vs-kubernetes/`,url:`/learning-paths/devops/docker-vs-kubernetes/`,note:`What Kubernetes adds to Docker, how to try it on your laptop, and when Compose is enough. Many small teams don't need a cluster.`,minutes:20,title:`Docker vs Kubernetes: What Each One Does and When You Need Both`,kind:`Article`},{id:`kubernetes-for-beginners-pods-deployments-services-and-configmaps`,href:`#coming-soon-kubernetes-for-beginners-pods-deployments-services-and-configmaps`,url:`/learning-paths/devops/kubernetes-for-beginners-pods-deployments-services-and-configmaps/`,note:`Deploy a first app on a local cluster: a Deployment to keep the copies running, a Service to reach them, and a ConfigMap for the settings.`,minutes:60,title:`Kubernetes for Beginners: Pods, Deployments, Services and ConfigMaps`,kind:`Coming soon`,comingSoon:!0},{id:`kubectl`,href:`/blog/cheatsheet/kubectl/`,url:`/learning-paths/devops/kubectl/`,note:`Read logs, open a shell in a pod, follow a rollout and undo it. These are the commands you use when something breaks.`,minutes:30,title:`Kubectl Cheat Sheet`,kind:`Cheat sheet`},{id:`kubernetes-quiz`,href:`/quiz/kubernetes/`,url:`/learning-paths/devops/kubernetes-quiz/`,note:"Readiness probes, Service types and `CrashLoopBackOff`: the points that confuse most beginners.",minutes:10,title:`Kubernetes Quiz`,kind:`Quiz`}]},{title:`Monitoring and Interviews`,description:`Know that something is wrong before your users tell you. Then prepare for DevOps interviews.`,steps:[{id:`amazon-cloudwatch-for-developers`,href:`/blog/aws/amazon-cloudwatch-for-developers/`,url:`/learning-paths/devops/amazon-cloudwatch-for-developers/`,note:`Logs, metrics and alarms answer three different questions. The examples use CloudWatch, and the ideas work with any monitoring tool.`,minutes:35,title:`Amazon CloudWatch for Developers: Structured Logs, Custom Metrics and Alarms`,kind:`Article`},{id:`prometheus-and-grafana-explained-metrics-dashboards-and-alerts`,href:`#coming-soon-prometheus-and-grafana-explained-metrics-dashboards-and-alerts`,url:`/learning-paths/devops/prometheus-and-grafana-explained-metrics-dashboards-and-alerts/`,note:`The open source pair you will meet in most Kubernetes clusters: Prometheus collects the metrics, Grafana draws them, and alerts wake up the right person.`,minutes:45,title:`Prometheus and Grafana Explained: Metrics, Dashboards and Alerts`,kind:`Coming soon`,comingSoon:!0},{id:`docker-interview-questions`,href:`/interview/docker/`,url:`/learning-paths/devops/docker-interview-questions/`,note:"Layers, `CMD` and `ENTRYPOINT`, volumes and networks. Answer out loud before you open each answer.",minutes:60,title:`Docker interview questions`,kind:`Interview questions`},{id:`kubernetes-interview-questions`,href:`/interview/kubernetes/`,url:`/learning-paths/devops/kubernetes-interview-questions/`,note:`Rolling updates, probes, requests and limits, and how to debug a pod that keeps crashing: a favorite question for DevOps jobs.`,minutes:60,title:`Kubernetes interview questions`,kind:`Interview questions`},{id:`terraform-interview-questions`,href:`/interview/terraform/`,url:`/learning-paths/devops/terraform-interview-questions/`,note:"State, locks, `count` or `for_each`, and an apply that fails halfway. Start with the junior questions if Terraform is new to you.",minutes:60,title:`Terraform interview questions`,kind:`Interview questions`},{id:`devops-interview-questions`,href:`/interview/devops/`,url:`/learning-paths/devops/devops-interview-questions/`,note:`Pipelines, blue-green and canary releases, GitOps, alerts, and what to do when the site goes down: the questions that connect everything in this path.`,minutes:60,title:`DevOps interview questions`,kind:`Interview questions`},{id:`kubernetes-cloud-native-associate-practice-exam`,href:`/exams/kubernetes-cloud-native-associate/`,url:`/learning-paths/devops/kubernetes-cloud-native-associate-practice-exam/`,note:`Finish with a timed practice exam for the KCNA, the entry-level Kubernetes certification. Your score by domain shows what to study again.`,minutes:60,title:`KCNA Practice Exam (Kubernetes and Cloud Native Associate)`,kind:`Practice exam`}]}]},stepId:`how-https-works`,html:`<p>Look at your address bar: most sites start with <code>https://</code>. With plain <code>http://</code>, everything you send travels as readable text. Anyone on the path, like the Wi-Fi in a coffee shop, your internet provider or a compromised router, can read your passwords and cookies, and can even change the page before it reaches you. HTTPS fixes that, and it does it in a few milliseconds before the first byte of the page moves.</p>
<h2 id="http-vs-https">HTTP vs HTTPS</h2>
<p>HTTPS is not a different protocol for web pages. It is the same HTTP, the same <code>GET /</code> and <code>200 OK</code>, carried inside an encrypted connection made by <strong>TLS</strong> (Transport Layer Security).</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>HTTP</th>
<th>HTTPS</th>
</tr>
</thead>
<tbody><tr>
<td>Default port</td>
<td><code>80</code></td>
<td><code>443</code></td>
</tr>
<tr>
<td>Can others read it?</td>
<td>Yes, it&#39;s plain text</td>
<td>No, it&#39;s encrypted</td>
</tr>
<tr>
<td>Can others change it?</td>
<td>Yes, without anyone noticing</td>
<td>Any change is detected</td>
</tr>
<tr>
<td>Who answers?</td>
<td>No proof</td>
<td>The server proves its name with a certificate</td>
</tr>
<tr>
<td>Browser address bar</td>
<td>&quot;Not secure&quot;</td>
<td>Normal, sometimes a lock icon</td>
</tr>
</tbody></table>
</div>
<p>You may still hear &quot;SSL&quot;. SSL was the older protocol that TLS replaced in 1999. Every SSL version is now broken and turned off, but the name stuck: people say &quot;SSL certificate&quot; when they mean a TLS certificate. Today, most connections use TLS 1.3 (from 2018) or TLS 1.2 (from 2008).</p>
<h2 id="what-tls-gives-you">What TLS Gives You</h2>
<p>TLS makes three promises:</p>
<ol>
<li><strong>Encryption.</strong> Only your browser and the server can read the data. Someone who records the traffic sees random-looking bytes.</li>
<li><strong>Integrity.</strong> Each piece of data carries a check value. If someone changes a single byte on the way, the other side notices and drops the connection.</li>
<li><strong>Authentication.</strong> The server proves it really is <code>example.com</code>, with a certificate. Without this, you could have a perfectly encrypted connection to an attacker.</li>
</ol>
<p>Notice what TLS does <em>not</em> hide: the IP address you connect to, and, in most connections today, the site name, sent in the clear so the server knows which certificate to show. The path, the headers and the page itself are encrypted.</p>
<h2 id="the-tls-1-3-handshake-step-by-step">The TLS 1.3 Handshake, Step by Step</h2>
<p>Before the browser sends <code>GET /</code>, it and the server agree on keys. This is the <strong>handshake</strong>. Here is what happens with TLS 1.3 when you open <code>https://example.com</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Browser                                      Server</span></span>
<span class="line"><span>   |  TCP connection to port 443               |</span></span>
<span class="line"><span>   |------------------------------------------>|</span></span>
<span class="line"><span>   |  ClientHello: versions, ciphers,          |</span></span>
<span class="line"><span>   |  key share                                |</span></span>
<span class="line"><span>   |------------------------------------------>|</span></span>
<span class="line"><span>   |  ServerHello: chosen cipher, key share    |</span></span>
<span class="line"><span>   |&#x3C;------------------------------------------|</span></span>
<span class="line"><span>   |  (encrypted from here)                    |</span></span>
<span class="line"><span>   |  Certificate, CertificateVerify, Finished |</span></span>
<span class="line"><span>   |&#x3C;------------------------------------------|</span></span>
<span class="line"><span>   |  Finished + GET /                         |</span></span>
<span class="line"><span>   |------------------------------------------>|</span></span>
<span class="line"><span>   |  200 OK + the page                        |</span></span>
<span class="line"><span>   |&#x3C;------------------------------------------|</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ol>
<li><strong>TCP connection.</strong> First comes an ordinary TCP connection to port 443 (see the <a href="/visualizers/tcp-handshake/">TCP handshake visualizer</a>). Newer HTTP/3 connections run over QUIC instead, which has TLS 1.3 built in, but the steps below are the same idea.</li>
<li><strong>ClientHello.</strong> The browser says which TLS versions and ciphers it supports, sends a random value, the site name (so one server can host many sites), and a <strong>key share</strong>: its half of a key exchange.</li>
<li><strong>ServerHello.</strong> The server picks a version and a cipher, and sends its own key share.</li>
<li><strong>The shared secret.</strong> From the two key shares, each side computes the same secret. The secret itself never crosses the network, so someone who records both key shares still can&#39;t work it out. This is the <strong>Diffie-Hellman</strong> key exchange (in practice, its elliptic curve version, ECDHE). From now on, everything is encrypted.</li>
<li><strong>Certificate and proof.</strong> The server sends its certificate, then a <strong>CertificateVerify</strong> message: a signature over the whole handshake, made with the private key that belongs to the certificate. Anyone can copy a certificate, since it&#39;s public, but only the real owner has the private key, so only they can make that signature.</li>
<li><strong>Finished.</strong> Both sides send a <code>Finished</code> message, a check value over everything exchanged so far. If an attacker changed any handshake message, say to force a weaker cipher, the values won&#39;t match and the connection stops.</li>
<li><strong>The request.</strong> The browser sends its <code>Finished</code> and its first request together. The page comes back encrypted.</li>
</ol>
<p>That&#39;s <strong>one round trip</strong> before the request goes out. TLS 1.2 needed two. And when you come back to a site you visited recently, TLS 1.3 can resume the old session, and can even send the first request in the very first message (&quot;0-RTT&quot;), with some limits because that early data can be replayed.</p>
<h2 id="certificates-and-trust">Certificates and Trust</h2>
<p>A certificate is a small signed document that says, roughly: &quot;the public key in here belongs to <code>example.com</code>, until March 2027, signed: some certificate authority&quot;. You can see it with <code>curl -v</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -v</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://example.com</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -o</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /dev/null</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>* Connected to example.com (203.0.113.10) port 443</span></span>
<span class="line"><span>* SSL connection using TLSv1.3 / TLS_AES_256_GCM_SHA384</span></span>
<span class="line"><span>* Server certificate:</span></span>
<span class="line"><span>*  subject: CN=example.com</span></span>
<span class="line"><span>*  start date: Dec  4 00:00:00 2026 GMT</span></span>
<span class="line"><span>*  expire date: Mar  4 23:59:59 2027 GMT</span></span>
<span class="line"><span>*  subjectAltName: host "example.com" matched cert's "example.com"</span></span>
<span class="line"><span>*  issuer: C=US; O=Example CA; CN=Example Issuing CA</span></span>
<span class="line"><span>*  SSL certificate verify ok.</span></span>
<span class="line"><span>> GET / HTTP/2</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The exact lines depend on your curl version and the TLS library it uses. For a closer look, <code>openssl s_client</code> prints the whole chain:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> s_client</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -connect</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com:443</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -servername</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> &#x3C;</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/dev/null</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h3 id="how-your-browser-decides-to-trust-it">How your browser decides to trust it</h3>
<p>A <strong>certificate authority</strong> (CA) is an organization that checks you control a domain, usually by asking you to put a token on the site or in a DNS record, then signs your certificate. Your browser and your operating system ship with a list of a few dozen to a few hundred trusted <strong>root CAs</strong>.</p>
<p>Root CAs rarely sign site certificates directly. Instead there&#39;s a <strong>chain</strong>:</p>
<ol>
<li>The site&#39;s certificate is signed by an <strong>intermediate CA</strong>.</li>
<li>The intermediate&#39;s certificate is signed by a <strong>root CA</strong>.</li>
<li>The root is in your device&#39;s trust store, so the chain ends there.</li>
</ol>
<p>The server sends its certificate and the intermediates; the browser checks each signature up to a root it trusts. It also checks that:</p>
<ul>
<li>the name you typed is in the certificate (in the <em>Subject Alternative Name</em> list);</li>
<li>the certificate hasn&#39;t expired and isn&#39;t used before its start date;</li>
<li>the certificate hasn&#39;t been revoked, when the browser can tell.</li>
</ul>
<p>If any check fails, you get the full-page warning, like &quot;Your connection is not private&quot;. Most of the time the cause is boring: an expired certificate, a missing intermediate on the server, or a certificate for <code>www.example.com</code> used on <code>example.com</code>.</p>
<h3 id="getting-a-certificate">Getting a certificate</h3>
<p>Services like Let&#39;s Encrypt give out certificates for free, through the ACME protocol, and tools like Certbot or your web server renew them automatically. Certificate lifetimes keep getting shorter, so automatic renewal is the way to go. Most hosting platforms and CDNs do all of this for you.</p>
<h2 id="two-kinds-of-keys">Two Kinds of Keys</h2>
<p>TLS uses two kinds of cryptography, each where it&#39;s best.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Public-key (asymmetric)</th>
<th>Symmetric</th>
</tr>
</thead>
<tbody><tr>
<td>Keys</td>
<td>A key pair: a public key and a private key</td>
<td>One shared secret key</td>
</tr>
<tr>
<td>Used for</td>
<td>Proving who you are, agreeing on a secret</td>
<td>Encrypting all the data</td>
</tr>
<tr>
<td>Speed</td>
<td>Slow</td>
<td>Very fast, often done in hardware</td>
</tr>
<tr>
<td>Examples</td>
<td>ECDHE (key exchange), RSA or ECDSA (signatures)</td>
<td>AES-GCM, ChaCha20-Poly1305</td>
</tr>
</tbody></table>
</div>
<p>So the handshake uses public-key cryptography once, to prove the server&#39;s identity and to agree on a secret. Both sides then derive <strong>session keys</strong> from that secret, and the rest of the connection uses fast symmetric encryption. That&#39;s why HTTPS barely slows down video calls or big downloads.</p>
<h3 id="forward-secrecy">Forward secrecy</h3>
<p>In TLS 1.3, the key shares are fresh for every connection and thrown away afterwards. So if someone records your traffic today and steals the server&#39;s private key next year, they still can&#39;t decrypt the old recordings: the private key was only used to sign, never to protect the session keys. This is called <strong>forward secrecy</strong>. Old TLS setups that used RSA key exchange didn&#39;t have it, which is one reason TLS 1.3 removed that option.</p>
<h2 id="common-mistakes">Common Mistakes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Mistake</th>
<th>What happens</th>
<th>Fix</th>
</tr>
</thead>
<tbody><tr>
<td>The certificate expires</td>
<td>Every visitor gets a warning</td>
<td>Automate renewal, and monitor the expiry date</td>
</tr>
<tr>
<td>The server doesn&#39;t send the intermediate</td>
<td>Works in some browsers, fails in curl or on phones</td>
<td>Serve the full chain (<code>fullchain.pem</code> with Let&#39;s Encrypt)</td>
</tr>
<tr>
<td>Mixed content</td>
<td>An HTTPS page loads a script over HTTP; the browser blocks it</td>
<td>Load every resource over <code>https://</code></td>
</tr>
<tr>
<td>Turning off checks to &quot;make it work&quot;</td>
<td><code>curl -k</code> or <code>verify=False</code> in code accepts any certificate</td>
<td>Fix the certificate or add the right CA, never skip verification</td>
</tr>
<tr>
<td>HTTP still reachable</td>
<td>The first visit can be intercepted before the redirect</td>
<td>Redirect to HTTPS and send <code>Strict-Transport-Security</code></td>
</tr>
</tbody></table>
</div>
<p>A good <code>Strict-Transport-Security</code> header tells the browser to use HTTPS for your site from now on, even if someone types <code>http://</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Strict-Transport-Security: max-age=31536000; includeSubDomains</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>HTTPS is HTTP sent inside a TLS connection, on port 443 by default.</li>
<li>TLS gives encryption, integrity and authentication.</li>
<li>In the TLS 1.3 handshake, both sides exchange key shares and compute the same secret without sending it, in one round trip.</li>
<li>The server proves its identity with a certificate, and a signature made with the matching private key.</li>
<li>Your browser trusts the certificate if a chain of signatures leads to a root CA it already knows, the name matches, and the dates are valid.</li>
<li>After the handshake, fast symmetric encryption with fresh session keys protects all the data, which also gives forward secrecy.</li>
</ol>
`,headings:[{id:`http-vs-https`,text:`HTTP vs HTTPS`},{id:`what-tls-gives-you`,text:`What TLS Gives You`},{id:`the-tls-1-3-handshake-step-by-step`,text:`The TLS 1.3 Handshake, Step by Step`},{id:`certificates-and-trust`,text:`Certificates and Trust`},{id:`two-kinds-of-keys`,text:`Two Kinds of Keys`},{id:`common-mistakes`,text:`Common Mistakes`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/web/how-https-works/`,date:`2026-12-11`}})})}));