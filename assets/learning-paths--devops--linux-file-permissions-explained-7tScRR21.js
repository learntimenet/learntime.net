import{j as e,t}from"./LoaderHider-BOXMkhFM.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-DakK8f8g.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`devops`,name:`DevOps`,description:`A step-by-step DevOps roadmap for beginners: Linux, Git, networking, Docker, CI/CD pipelines, the cloud and infrastructure as code, Kubernetes, monitoring, and interview questions.`,keywords:`devops roadmap, learn devops, devops learning path, devops for beginners, devops engineer roadmap, how to become a devops engineer, devops tutorial step by step, ci cd pipeline tutorial, docker and kubernetes roadmap, devops interview preparation`,level:`Beginner`,added:`2026-12-29`,prerequisites:`You have built a small app in any language. No Linux or server experience needed.`,accentClassName:`bg-rose-500`,stages:[{title:`Linux and the Shell`,description:`Almost every server, container and pipeline runs Linux. Get comfortable in a terminal before anything else.`,steps:[{id:`linux-command-line`,href:`/blog/cheatsheet/linux-command-line/`,url:`/learning-paths/devops/linux-command-line/`,note:`Files, processes, disk space and logs: the commands you will type every day on a server. Read it once, then keep it open for the next step.`,minutes:30,title:`Linux Command Line Cheat Sheet`,kind:`Cheat sheet`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/learning-paths/devops/linux-playground/`,note:`Practice in a simulated terminal, where nothing can break: search a log for errors, run a deploy script, stop a stuck program.`,minutes:45,title:`Linux Terminal Playground`,kind:`Playground`},{id:`linux-file-permissions-explained`,href:`/blog/essentials/linux-file-permissions-explained/`,url:`/learning-paths/devops/linux-file-permissions-explained/`,note:"Many failed deployments end in `Permission denied`. Learn to read `ls -l` and to fix the right file, instead of using `chmod 777`.",minutes:20,title:`Linux File Permissions Explained: chmod 755, 644 and More`,kind:`Article`},{id:`bash-scripting-for-devops-variables-loops-exit-codes-and-errors`,href:`#coming-soon-bash-scripting-for-devops-variables-loops-exit-codes-and-errors`,url:`/learning-paths/devops/bash-scripting-for-devops-variables-loops-exit-codes-and-errors/`,note:"Put the commands you repeat into a script. `set -euo pipefail`, exit codes and quotes make the difference between a script that stops on an error and one that hides it.",minutes:40,title:`Bash Scripting for DevOps: Variables, Loops, Exit Codes and Errors`,kind:`Coming soon`,comingSoon:!0},{id:`cron-explainer-tool`,href:`/tools/cron-explainer/`,url:`/learning-paths/devops/cron-explainer-tool/`,note:"Backups and cleanups run on a schedule. Type `0 3 * * 1` and see what it means and when it runs next: Kubernetes CronJobs and GitHub Actions use the same five fields.",minutes:10,title:`Cron Expression Explainer`,kind:`Tool`},{id:`linux-quiz`,href:`/quiz/linux/`,url:`/learning-paths/devops/linux-quiz/`,note:"Pipes, redirections, `kill` and permissions. Go back to the playground for each answer you had to guess.",minutes:10,title:`Linux Commands Quiz`,kind:`Quiz`}]},{title:`Git and Teamwork`,description:`In DevOps, everything lives in Git: the code, the pipelines and the servers' configuration. A change starts with a commit.`,steps:[{id:`git`,href:`/blog/cheatsheet/git/`,url:`/learning-paths/devops/git/`,note:"The daily commands, from `clone` to `push`. You need branches and commits to be clear before a pipeline runs on them.",minutes:25,title:`Git CheatSheet`,kind:`Cheat sheet`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/devops/git-playground/`,note:`Make branches, merge them and undo mistakes, and watch the commit graph change after each command.`,minutes:40,title:`Git Playground`,kind:`Playground`},{id:`git-merge-vs-rebase`,href:`/blog/essentials/git-merge-vs-rebase/`,url:`/learning-paths/devops/git-merge-vs-rebase/`,note:`Teams choose one way to bring changes into the main branch. Understand both, and why you don't rebase a branch others use.`,minutes:20,title:`Git Merge vs Rebase, Explained`,kind:`Article`},{id:`how-to-undo-almost-anything-in-git`,href:`/blog/essentials/how-to-undo-almost-anything-in-git/`,url:`/learning-paths/devops/how-to-undo-almost-anything-in-git/`,note:"When a bad commit reaches production, `git revert` is often the fastest safe fix. Learn it before you need it at night.",minutes:25,title:`How to Undo Almost Anything in Git`,kind:`Article`},{id:`git-quiz`,href:`/quiz/git/`,url:`/learning-paths/devops/git-quiz/`,note:`Check the basics. The question on undoing a pushed commit matters most here.`,minutes:10,title:`Git Quiz`,kind:`Quiz`}]},{title:`Networking Basics`,description:`"The site is down" is often a network problem. Learn the path of a request, so you know where to look.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/devops/what-happens-when-you-type-a-url/`,note:`The whole trip of one request, from the browser to the server and back. The next steps look closer at each part.`,minutes:20,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`how-dns-works`,href:`/blog/web/how-dns-works/`,url:`/learning-paths/devops/how-dns-works/`,note:`Records, caches and TTLs: why a domain can still point to the old server after you changed it.`,minutes:20,title:`How DNS Works, Explained Step by Step`,kind:`Article`},{id:`how-https-works`,href:`/blog/web/how-https-works/`,url:`/learning-paths/devops/how-https-works/`,note:`What a certificate proves and who signs it. An expired certificate is one of the classic outages.`,minutes:25,title:`How HTTPS Works: the TLS Handshake, Explained`,kind:`Article`},{id:`how-ssh-works`,href:`/blog/essentials/how-ssh-works/`,url:`/learning-paths/devops/how-ssh-works/`,note:`How you log in to a remote server with a key and no password, and how to secure that server.`,minutes:30,title:`How SSH Works, Explained Step by Step`,kind:`Article`},{id:`forward-proxy-vs-reverse-proxy`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,url:`/learning-paths/devops/forward-proxy-vs-reverse-proxy/`,note:`Nginx in front of your app is a reverse proxy. See a working configuration, and what it adds.`,minutes:20,title:`Forward Proxy vs Reverse Proxy, Explained Simply`,kind:`Article`},{id:`load-balancers-explained`,href:`/blog/architecture/load-balancers-explained/`,url:`/learning-paths/devops/load-balancers-explained/`,note:`Share the traffic between several servers, and stop sending requests to one that fails its health check. Kubernetes and the cloud reuse the same idea.`,minutes:20,title:`Load Balancers Explained`,kind:`Article`}]},{title:`Containers With Docker`,description:`Package an app with everything it needs, so that what you tested is exactly what runs in production.`,steps:[{id:`docker-vs-virtual-machines`,href:`/blog/architecture/docker-vs-virtual-machines/`,url:`/learning-paths/devops/docker-vs-virtual-machines/`,note:`What a container shares with its host and what it doesn't. It explains why containers start so fast.`,minutes:20,title:`Docker vs Virtual Machines: What's the Difference?`,kind:`Article`},{id:`docker`,href:`/blog/cheatsheet/docker/`,url:`/learning-paths/devops/docker/`,note:"Run, stop, inspect and clean up containers. Start an `nginx` container on your machine and try each command on it.",minutes:25,title:`Docker CheatSheet`,kind:`Cheat sheet`},{id:`how-to-write-a-dockerfile-from-copy-run-cmd-and-layer-caching`,href:`#coming-soon-how-to-write-a-dockerfile-from-copy-run-cmd-and-layer-caching`,url:`/learning-paths/devops/how-to-write-a-dockerfile-from-copy-run-cmd-and-layer-caching/`,note:`Write an image for a small app of yours. Copy the dependency file before the code, and the next builds take seconds.`,minutes:40,title:`How to Write a Dockerfile: FROM, COPY, RUN, CMD and Layer Caching`,kind:`Coming soon`,comingSoon:!0},{id:`docker-run-to-compose-tool`,href:`/tools/docker-run-to-compose/`,url:`/learning-paths/devops/docker-run-to-compose-tool/`,note:"Turn a long `docker run` command into a Compose file you can keep in Git and review.",minutes:10,title:`Docker Run to Docker Compose Converter`,kind:`Tool`},{id:`docker-quiz`,href:`/quiz/docker/`,url:`/learning-paths/devops/docker-quiz/`,note:`Images, ports, volumes and Compose. All of it comes back in the Kubernetes stage.`,minutes:10,title:`Docker Quiz`,kind:`Quiz`}]},{title:`CI/CD Pipelines`,description:`Let a machine test, build and deploy every change the same way. This is the heart of DevOps.`,steps:[{id:`ci-cd-explained-from-a-commit-to-production`,href:`#coming-soon-ci-cd-explained-from-a-commit-to-production`,url:`/learning-paths/devops/ci-cd-explained-from-a-commit-to-production/`,note:`Continuous integration, delivery and deployment are three different things. Learn what each one promises, and the usual stages of a pipeline.`,minutes:25,title:`CI/CD Explained: From a Commit to Production`,kind:`Coming soon`,comingSoon:!0},{id:`github-actions-explained-workflows-jobs-caches-and-secrets`,href:`#coming-soon-github-actions-explained-workflows-jobs-caches-and-secrets`,url:`/learning-paths/devops/github-actions-explained-workflows-jobs-caches-and-secrets/`,note:`Write your first pipeline: run the tests on every pull request, cache the dependencies, and build an image when the main branch changes.`,minutes:45,title:`GitHub Actions Explained: Workflows, Jobs, Caches and Secrets`,kind:`Coming soon`,comingSoon:!0},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/devops/gitleaks-explained/`,note:`A first security check for your pipeline: stop passwords and API keys before they reach the repository, with a ready GitHub Actions example.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`},{id:`aws-cicd-codepipeline-codebuild-codedeploy`,href:`/blog/aws/aws-cicd-codepipeline-codebuild-codedeploy/`,url:`/learning-paths/devops/aws-cicd-codepipeline-codebuild-codedeploy/`,note:`A complete pipeline in the cloud, with builds, approvals, tests and rollbacks. The names are from AWS, but every CI/CD tool has the same parts.`,minutes:40,title:`CI/CD on AWS: CodePipeline, CodeBuild and CodeDeploy`,kind:`Article`},{id:`aws-deployment-strategies`,href:`/blog/aws/aws-deployment-strategies/`,url:`/learning-paths/devops/aws-deployment-strategies/`,note:`Rolling, blue/green or canary: compare their cost, and how fast you can go back when a release is bad. The table at the top is worth learning.`,minutes:30,title:`Deployment Strategies on AWS: Blue/Green, Canary and Lambda Aliases`,kind:`Article`}]},{title:`Cloud and Infrastructure as Code`,description:`Rent servers instead of buying them, and describe them in files instead of clicking in a console.`,steps:[{id:`aws-compute-and-storage-for-developers`,href:`/blog/aws/aws-compute-and-storage-for-developers/`,url:`/learning-paths/devops/aws-compute-and-storage-for-developers/`,note:`Servers, managed platforms and disks on AWS, the most used cloud. Learn one cloud well: the others have the same building blocks under other names.`,minutes:40,title:`EC2, Elastic Beanstalk, Amplify, EBS and EFS: Compute and Storage for Developers`,kind:`Article`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/learning-paths/devops/aws-iam-explained/`,note:`Who may do what in the account. A pipeline that can deploy should be able to do that, and nothing more.`,minutes:40,title:`AWS IAM Explained: Users, Roles and Policies for Developers`,kind:`Article`},{id:`aws-sam-and-cloudformation`,href:`/blog/aws/aws-sam-and-cloudformation/`,url:`/learning-paths/devops/aws-sam-and-cloudformation/`,note:`Infrastructure as code with AWS's own tools: templates, a preview of the changes, rollbacks, and one template for several environments.`,minutes:35,title:`AWS SAM and CloudFormation for Developers: Infrastructure as Code`,kind:`Article`},{id:`terraform-for-beginners-providers-plan-apply-and-state`,href:`#coming-soon-terraform-for-beginners-providers-plan-apply-and-state`,url:`/learning-paths/devops/terraform-for-beginners-providers-plan-apply-and-state/`,note:"The most used infrastructure as code tool, and it works with every big cloud. Learn the loop `init`, `plan`, `apply`, and why the state file must be shared and locked.",minutes:60,title:`Terraform for Beginners: Providers, Plan, Apply and State`,kind:`Coming soon`,comingSoon:!0},{id:`aws-quiz`,href:`/quiz/aws/`,url:`/learning-paths/devops/aws-quiz/`,note:`Check the main services and what each one is for before you run containers on them.`,minutes:10,title:`AWS Quiz`,kind:`Quiz`}]},{title:`Kubernetes`,description:`Run containers on many machines: Kubernetes restarts the ones that crash, adds copies under load and updates them without downtime.`,steps:[{id:`docker-vs-kubernetes`,href:`/blog/architecture/docker-vs-kubernetes/`,url:`/learning-paths/devops/docker-vs-kubernetes/`,note:`What Kubernetes adds to Docker, how to try it on your laptop, and when Compose is enough. Many small teams don't need a cluster.`,minutes:20,title:`Docker vs Kubernetes: What Each One Does and When You Need Both`,kind:`Article`},{id:`kubernetes-for-beginners-pods-deployments-services-and-configmaps`,href:`#coming-soon-kubernetes-for-beginners-pods-deployments-services-and-configmaps`,url:`/learning-paths/devops/kubernetes-for-beginners-pods-deployments-services-and-configmaps/`,note:`Deploy a first app on a local cluster: a Deployment to keep the copies running, a Service to reach them, and a ConfigMap for the settings.`,minutes:60,title:`Kubernetes for Beginners: Pods, Deployments, Services and ConfigMaps`,kind:`Coming soon`,comingSoon:!0},{id:`kubectl`,href:`/blog/cheatsheet/kubectl/`,url:`/learning-paths/devops/kubectl/`,note:`Read logs, open a shell in a pod, follow a rollout and undo it. These are the commands you use when something breaks.`,minutes:30,title:`Kubectl Cheat Sheet`,kind:`Cheat sheet`},{id:`kubernetes-playground`,href:`/playgrounds/kubernetes/`,url:`/learning-paths/devops/kubernetes-playground/`,note:"Practice on a simulated cluster, with nothing to install: run three copies of a site, undo a release that fails, and find out why a pod is in `CrashLoopBackOff`.",minutes:45,title:`Kubernetes Playground`,kind:`Playground`},{id:`kubernetes-quiz`,href:`/quiz/kubernetes/`,url:`/learning-paths/devops/kubernetes-quiz/`,note:"Readiness probes, Service types and `CrashLoopBackOff`: the points that confuse most beginners.",minutes:10,title:`Kubernetes Quiz`,kind:`Quiz`}]},{title:`Monitoring and Interviews`,description:`Know that something is wrong before your users tell you. Then prepare for DevOps interviews.`,steps:[{id:`amazon-cloudwatch-for-developers`,href:`/blog/aws/amazon-cloudwatch-for-developers/`,url:`/learning-paths/devops/amazon-cloudwatch-for-developers/`,note:`Logs, metrics and alarms answer three different questions. The examples use CloudWatch, and the ideas work with any monitoring tool.`,minutes:35,title:`Amazon CloudWatch for Developers: Structured Logs, Custom Metrics and Alarms`,kind:`Article`},{id:`prometheus-and-grafana-explained-metrics-dashboards-and-alerts`,href:`#coming-soon-prometheus-and-grafana-explained-metrics-dashboards-and-alerts`,url:`/learning-paths/devops/prometheus-and-grafana-explained-metrics-dashboards-and-alerts/`,note:`The open source pair you will meet in most Kubernetes clusters: Prometheus collects the metrics, Grafana draws them, and alerts wake up the right person.`,minutes:45,title:`Prometheus and Grafana Explained: Metrics, Dashboards and Alerts`,kind:`Coming soon`,comingSoon:!0},{id:`docker-interview-questions`,href:`/interview/docker/`,url:`/learning-paths/devops/docker-interview-questions/`,note:"Layers, `CMD` and `ENTRYPOINT`, volumes and networks. Answer out loud before you open each answer.",minutes:60,title:`Docker interview questions`,kind:`Interview questions`},{id:`kubernetes-interview-questions`,href:`/interview/kubernetes/`,url:`/learning-paths/devops/kubernetes-interview-questions/`,note:`Rolling updates, probes, requests and limits, and how to debug a pod that keeps crashing: a favorite question for DevOps jobs.`,minutes:60,title:`Kubernetes interview questions`,kind:`Interview questions`},{id:`terraform-interview-questions`,href:`/interview/terraform/`,url:`/learning-paths/devops/terraform-interview-questions/`,note:"State, locks, `count` or `for_each`, and an apply that fails halfway. Start with the junior questions if Terraform is new to you.",minutes:60,title:`Terraform interview questions`,kind:`Interview questions`},{id:`devops-interview-questions`,href:`/interview/devops/`,url:`/learning-paths/devops/devops-interview-questions/`,note:`Pipelines, blue-green and canary releases, GitOps, alerts, and what to do when the site goes down: the questions that connect everything in this path.`,minutes:60,title:`DevOps interview questions`,kind:`Interview questions`},{id:`kubernetes-cloud-native-associate-practice-exam`,href:`/exams/kubernetes-cloud-native-associate/`,url:`/learning-paths/devops/kubernetes-cloud-native-associate-practice-exam/`,note:`Finish with a timed practice exam for the KCNA, the entry-level Kubernetes certification. Your score by domain shows what to study again.`,minutes:60,title:`KCNA Practice Exam (Kubernetes and Cloud Native Associate)`,kind:`Practice exam`}]}]},stepId:`linux-file-permissions-explained`,html:`<p>You write a small script, run <code>./deploy.sh</code>, and the terminal answers <code>Permission denied</code>. Or SSH refuses your key because it is &quot;too open&quot;. Or a web server can&#39;t read a file you can open just fine. All three come from the same place: <strong>file permissions</strong>, the rules Linux (and macOS, and every Unix-like system) uses to decide who can read, change or run each file. They look cryptic at first, like <code>-rwxr-xr-x</code> or <code>chmod 755</code>, but there are only a few ideas behind them. This guide explains them one at a time.</p>
<h2 id="who-owner-group-and-others">Who: Owner, Group and Others</h2>
<p>Every file and folder has an <strong>owner</strong> (a user) and a <strong>group</strong>. A group is a named list of users, like <code>developers</code> or <code>www-data</code>. When you try to open a file, Linux puts you in one of three classes:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Class</th>
<th>Letter</th>
<th>Who</th>
</tr>
</thead>
<tbody><tr>
<td>Owner</td>
<td><code>u</code></td>
<td>The user who owns the file (usually who made it)</td>
</tr>
<tr>
<td>Group</td>
<td><code>g</code></td>
<td>Members of the file&#39;s group, except the owner</td>
</tr>
<tr>
<td>Others</td>
<td><code>o</code></td>
<td>Everyone else on the machine</td>
</tr>
</tbody></table>
</div>
<p>Each class gets its own set of permissions. That&#39;s why you see them three times in a row.</p>
<p>There&#39;s one detail that surprises people: Linux checks the classes <strong>in order</strong> and stops at the first one that matches. If you&#39;re the owner, only the owner permissions apply to you, even if the group has more. A file with <code>----rwx---</code> can&#39;t be read by its own owner, while its group can.</p>
<h2 id="what-read-write-and-execute">What: Read, Write and Execute</h2>
<p>There are three permissions, and each is either on or off:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Permission</th>
<th>Letter</th>
<th>On a file</th>
<th>On a folder</th>
</tr>
</thead>
<tbody><tr>
<td>Read</td>
<td><code>r</code></td>
<td>See what&#39;s inside</td>
<td>List the names of the files in it</td>
</tr>
<tr>
<td>Write</td>
<td><code>w</code></td>
<td>Change what&#39;s inside</td>
<td>Create, delete and rename files in it</td>
</tr>
<tr>
<td>Execute</td>
<td><code>x</code></td>
<td>Run it as a program or script</td>
<td>Enter it with <code>cd</code> and open the files inside it</td>
</tr>
</tbody></table>
</div>
<p>The folder column matters more than it looks:</p>
<ul>
<li>To open <code>/srv/app/config.json</code>, you need <code>x</code> on <code>/</code>, on <code>/srv</code> and on <code>/srv/app</code>, then <code>r</code> on the file itself. One folder on the way without <code>x</code> and you get <code>Permission denied</code>, whatever the file&#39;s own permissions say.</li>
<li><strong>Deleting a file is a change to its folder</strong>, not to the file. With <code>w</code> and <code>x</code> on a folder you can delete a file in it, even one you can&#39;t read. (The sticky bit, below, is the exception.)</li>
<li><code>r</code> without <code>x</code> on a folder lets you see the names but not open anything. <code>x</code> without <code>r</code> lets you open a file if you already know its exact name, but not list the folder.</li>
</ul>
<h2 id="reading-ls-l">Reading ls -l</h2>
<p><code>ls -l</code> shows the permissions as the first column:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ls</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -l</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>-rwxr-xr-x 1 sam developers  812 Dec 18 09:12 deploy.sh</span></span>
<span class="line"><span>-rw-r--r-- 1 sam developers 2048 Dec 18 09:10 notes.txt</span></span>
<span class="line"><span>drwxr-xr-x 2 sam developers 4096 Dec 18 09:05 site</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Take <code>-rwxr-xr-x</code> apart. It&#39;s one character for the type, then three groups of three:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span> -    rwx    r-x    r-x</span></span>
<span class="line"><span>type  owner  group  others</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li>The first character is the type: <code>-</code> for a regular file, <code>d</code> for a directory, <code>l</code> for a symbolic link.</li>
<li><code>rwx</code>: the owner <code>sam</code> can read, write and run <code>deploy.sh</code>.</li>
<li><code>r-x</code>: members of <code>developers</code> can read and run it, but not change it. A <code>-</code> means &quot;this one is off&quot;.</li>
<li><code>r-x</code>: everyone else can also read and run it.</li>
</ul>
<p>The next columns are the number of links, the owner, the group, the size in bytes, the date it was last changed and the name. On macOS you may also see a <code>@</code> or <code>+</code> after the permissions: extra attributes and access control lists, which this guide comes back to at the end.</p>
<h2 id="permissions-as-numbers-755-644-and-friends">Permissions as Numbers: 755, 644 and Friends</h2>
<p>Each permission has a value: <strong>read is 4, write is 2, execute is 1</strong>. Add up the ones that are on, and every class becomes a single digit from 0 to 7:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Digit</th>
<th>Letters</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>7</td>
<td><code>rwx</code></td>
<td>4 + 2 + 1: everything</td>
</tr>
<tr>
<td>6</td>
<td><code>rw-</code></td>
<td>4 + 2: read and write</td>
</tr>
<tr>
<td>5</td>
<td><code>r-x</code></td>
<td>4 + 1: read and run</td>
</tr>
<tr>
<td>4</td>
<td><code>r--</code></td>
<td>read only</td>
</tr>
<tr>
<td>0</td>
<td><code>---</code></td>
<td>nothing</td>
</tr>
</tbody></table>
</div>
<p>Three digits, one per class, in the order owner, group, others. So <code>rwxr-xr-x</code> is <code>7</code> <code>5</code> <code>5</code>, or <strong>755</strong>. Why these values? 4, 2 and 1 are the three bits of a binary number, so every combination gives a different sum. That&#39;s also why this form is called <strong>octal</strong> notation: each digit is a number in base 8.</p>
<p>The modes you&#39;ll use most of the time:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Mode</th>
<th>Letters</th>
<th>Typical use</th>
</tr>
</thead>
<tbody><tr>
<td><code>644</code></td>
<td><code>rw-r--r--</code></td>
<td>Normal files: you edit, everyone can read (HTML, config, code)</td>
</tr>
<tr>
<td><code>755</code></td>
<td><code>rwxr-xr-x</code></td>
<td>Scripts, programs and folders: everyone can run or enter</td>
</tr>
<tr>
<td><code>600</code></td>
<td><code>rw-------</code></td>
<td>Secrets only you may read: SSH private keys, <code>.env</code> files</td>
</tr>
<tr>
<td><code>700</code></td>
<td><code>rwx------</code></td>
<td>Private folders, like <code>~/.ssh</code></td>
</tr>
<tr>
<td><code>400</code></td>
<td><code>r--------</code></td>
<td>Read-only secrets, so you can&#39;t overwrite them by mistake</td>
</tr>
<tr>
<td><code>777</code></td>
<td><code>rwxrwxrwx</code></td>
<td>Anyone can do anything. Almost always the wrong answer</td>
</tr>
</tbody></table>
</div>
<p>To print a file&#39;s mode as a number on Linux, use <code>stat</code> (on macOS it&#39;s <code>stat -f &#39;%A %N&#39;</code> instead):</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">stat</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -c</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> '%a %A %n'</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> notes.txt</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>755 -rwxr-xr-x deploy.sh</span></span>
<span class="line"><span>644 -rw-r--r-- notes.txt</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>To turn a mode into letters and back without doing the sums, use the <a href="/tools/chmod-calculator/">chmod calculator</a>.</p>
<h2 id="changing-permissions-with-chmod">Changing Permissions With chmod</h2>
<p><code>chmod</code> (change mode) changes the permissions. You can only change the mode of files you own, unless you&#39;re root. It takes either a number or letters.</p>
<p><strong>With a number</strong>, you set all nine permissions at once:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 755</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">     # rwxr-xr-x</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 644</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> index.html</span><span style="color:#6E7781;--shiki-dark:#8B949E">    # rw-r--r--</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 600</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> ~/.ssh/id_ed25519</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>With letters</strong>, you change only what you name. The form is <em>who</em>, then <code>+</code> (add), <code>-</code> (remove) or <code>=</code> (set exactly), then the permissions:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +x</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">      # add execute for everyone (respects umask)</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> u+x</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">     # add execute for the owner only</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> g-w</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> report.csv</span><span style="color:#6E7781;--shiki-dark:#8B949E">    # remove write from the group</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> o=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> secrets.txt</span><span style="color:#6E7781;--shiki-dark:#8B949E">    # others get nothing</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> u=rw,go=r</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> a.txt</span><span style="color:#6E7781;--shiki-dark:#8B949E">   # same as 644</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>u</code>, <code>g</code> and <code>o</code> are the three classes, and <code>a</code> means all of them. Letters are handy when you want to add one thing without touching the rest; numbers are clearer when you want an exact result.</p>
<p>This fixes the script from the introduction:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">./deploy.sh</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>bash: ./deploy.sh: Permission denied</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +x</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">./deploy.sh</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Without <code>x</code>, you can still run it with <code>bash deploy.sh</code>, because then it&#39;s <code>bash</code> that runs, and it only needs to <em>read</em> the file.</p>
<h3 id="changing-a-whole-folder">Changing a Whole Folder</h3>
<p><code>chmod -R</code> changes a folder and everything inside it. Be careful with numbers here: <code>chmod -R 755 site/</code> also makes every HTML and image file executable, which is untidy and sometimes a risk. Two better ways:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Capital X: execute only for folders (and files that already have it)</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -R</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> u=rwX,go=rX</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> site/</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Or folders and files separately</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">find</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> site</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -type</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> d</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -exec</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 755</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> {}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">find</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> site</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -type</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> f</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -exec</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 644</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> {}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="changing-the-owner-with-chown">Changing the Owner With chown</h2>
<p><code>chown</code> (change owner) gives a file to another user, and optionally another group. Only root can give a file away, so you&#39;ll nearly always use <code>sudo</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">sudo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chown</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> sam</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">             # new owner</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">sudo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chown</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> sam:developers</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">  # new owner and group</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">sudo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chown</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -R</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> www-data:www-data</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /var/www/site</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>To change only the group, use <code>chgrp developers deploy.sh</code>, or <code>chown :developers deploy.sh</code>. You can move your own files to any group you&#39;re a member of without <code>sudo</code>. To see your user and your groups, run <code>id</code>.</p>
<p>A common real case: a web server like nginx runs as the user <code>www-data</code> (on Debian and Ubuntu). If your files are <code>600</code> and owned by you, it can&#39;t read them, and visitors get a 403 error. Making them <code>644</code>, or giving the group to <code>www-data</code>, fixes it. Making them <code>777</code> also &quot;fixes&quot; it, and lets every process on the machine rewrite your site.</p>
<h2 id="default-permissions-umask">Default Permissions: umask</h2>
<p>When a program creates a file, it usually asks for <code>666</code> (<code>rw-rw-rw-</code>), and for a folder <code>777</code>. The <strong>umask</strong> then removes some bits. Most systems use a umask of <code>022</code>, which takes away write for group and others:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Created</th>
<th>Asked for</th>
<th>umask <code>022</code> removes</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td>File</td>
<td><code>666</code></td>
<td><code>022</code></td>
<td><code>644</code></td>
</tr>
<tr>
<td>Folder</td>
<td><code>777</code></td>
<td><code>022</code></td>
<td><code>755</code></td>
</tr>
</tbody></table>
</div>
<p>That&#39;s why new files are <code>644</code> and new folders <code>755</code> on most machines. Check yours with <code>umask</code>. A umask of <code>077</code> makes everything you create private (<code>600</code> and <code>700</code>), which suits a shared server.</p>
<p>New files never get <code>x</code> from the umask: a program has to ask for it, or you add it with <code>chmod +x</code>. That&#39;s why your new scripts can&#39;t run until you do.</p>
<h2 id="the-special-bits-setuid-setgid-and-sticky">The Special Bits: setuid, setgid and Sticky</h2>
<p>There is a fourth digit, written before the other three, for three special bits. You&#39;ll see them more than you&#39;ll set them:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Bit</th>
<th>Value</th>
<th>On a file</th>
<th>On a folder</th>
</tr>
</thead>
<tbody><tr>
<td>setuid</td>
<td>4</td>
<td>The program runs as the file&#39;s owner</td>
<td>Ignored on Linux</td>
</tr>
<tr>
<td>setgid</td>
<td>2</td>
<td>The program runs with the file&#39;s group</td>
<td>New files inside get the folder&#39;s group</td>
</tr>
<tr>
<td>sticky</td>
<td>1</td>
<td>Ignored on Linux</td>
<td>Only a file&#39;s owner can delete or rename it in there</td>
</tr>
</tbody></table>
</div>
<p>Two examples you can see on almost any Linux machine:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ls</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -l</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /usr/bin/passwd</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ls</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -ld</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /tmp</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>-rwsr-xr-x 1 root root 64152 May 30  2024 /usr/bin/passwd</span></span>
<span class="line"><span>drwxrwxrwt 5 root root  4096 Dec 18 09:20 /tmp</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li>The <code>s</code> in place of the owner&#39;s <code>x</code> is setuid (mode <code>4755</code>). <code>passwd</code> is owned by root, so it runs as root, which lets you change your own password in <code>/etc/shadow</code>, a file you can&#39;t normally read.</li>
<li>The <code>t</code> at the end of <code>/tmp</code> is the sticky bit (mode <code>1777</code>). Everyone can write in <code>/tmp</code>, but nobody can delete someone else&#39;s files there.</li>
<li>A setgid folder (<code>chmod 2775 shared/</code>) is useful for team folders: every file created inside belongs to the team&#39;s group, not each person&#39;s own group.</li>
</ul>
<p>A capital <code>S</code> or <code>T</code> means the special bit is on but the <code>x</code> under it is off, which is usually a mistake.</p>
<h2 id="where-you-meet-permissions-every-day">Where You Meet Permissions Every Day</h2>
<ul>
<li><strong>SSH keys.</strong> SSH refuses a private key that others can read, with <code>WARNING: UNPROTECTED PRIVATE KEY FILE!</code>. Fix it with <code>chmod 600 ~/.ssh/id_ed25519</code> and <code>chmod 700 ~/.ssh</code>. See <a href="/blog/essentials/how-ssh-works/">how SSH works</a>.</li>
<li><strong>Git.</strong> Git stores only one permission: whether a file is executable. It shows as mode <code>100755</code> or <code>100644</code> in a diff. If a teammate on Windows can&#39;t set it, run <code>git update-index --chmod=+x deploy.sh</code> and commit.</li>
<li><strong>Docker.</strong> A script copied into an image keeps its mode, so <code>exec ./entrypoint.sh: permission denied</code> means it lost its <code>x</code> on the way. Run <code>chmod +x</code> before the build, or use <code>COPY --chmod=755 entrypoint.sh /app/</code> (it needs BuildKit, the default builder in recent Docker versions).</li>
<li><strong>Root.</strong> The root user skips the read and write checks entirely. For execute, root still needs at least one <code>x</code> bit somewhere on the file. This is why <code>sudo</code> &quot;fixes&quot; permission errors, and why running everything with <code>sudo</code> hides real problems.</li>
</ul>
<h2 id="beyond-rwx-acls">Beyond rwx: ACLs</h2>
<p>The owner-group-others model can&#39;t say &quot;Sam and Lee can write, nobody else&quot;. For that, Linux has <strong>access control lists</strong> (ACLs): extra rules for named users and groups, shown with <code>getfacl</code> and set with <code>setfacl</code>. A <code>+</code> after the permissions in <code>ls -l</code> tells you a file has one. Most projects never need them; when you do, the classic permissions above still apply as the base. Windows uses a different system built entirely on ACLs, which is why permissions can look odd on files shared between the two.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Every file has an owner, a group, and three sets of permissions: for the owner, the group and everyone else.</li>
<li>Each set is <code>r</code> (read), <code>w</code> (write) and <code>x</code> (execute). On a folder, <code>x</code> lets you enter it and <code>w</code> lets you create and delete files in it.</li>
<li>In numbers, read is 4, write is 2 and execute is 1, so <code>755</code> is <code>rwxr-xr-x</code> and <code>644</code> is <code>rw-r--r--</code>.</li>
<li><code>chmod</code> changes permissions (<code>chmod 644 file</code>, <code>chmod u+x script.sh</code>), <code>chown</code> changes the owner, and the umask (usually <code>022</code>) sets the defaults.</li>
<li>Use <code>644</code> for files, <code>755</code> for scripts and folders, <code>600</code> for secrets, and avoid <code>777</code>.</li>
</ol>
`,headings:[{id:`who-owner-group-and-others`,text:`Who: Owner, Group and Others`},{id:`what-read-write-and-execute`,text:`What: Read, Write and Execute`},{id:`reading-ls-l`,text:`Reading ls -l`},{id:`permissions-as-numbers-755-644-and-friends`,text:`Permissions as Numbers: 755, 644 and Friends`},{id:`changing-permissions-with-chmod`,text:`Changing Permissions With chmod`},{id:`changing-the-owner-with-chown`,text:`Changing the Owner With chown`},{id:`default-permissions-umask`,text:`Default Permissions: umask`},{id:`the-special-bits-setuid-setgid-and-sticky`,text:`The Special Bits: setuid, setgid and Sticky`},{id:`where-you-meet-permissions-every-day`,text:`Where You Meet Permissions Every Day`},{id:`beyond-rwx-acls`,text:`Beyond rwx: ACLs`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/essentials/linux-file-permissions-explained/`,date:`2026-12-18`}})})}));