import{j as e,t}from"./LoaderHider-Bv2I8lsq.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./LearningPathPage-B5W53wS6.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`backend`,name:`Backend Development`,description:`A step-by-step backend developer roadmap for beginners: HTTP, Linux, Git, Java, SQL databases, REST APIs with Spring Boot, login and security, tests, Docker, caching, message queues and interview questions.`,keywords:`backend developer roadmap, learn backend development, how to become a backend developer, backend roadmap for beginners, backend development for beginners, java backend developer roadmap, spring boot roadmap, backend developer skills, backend learning path, backend developer interview questions`,level:`Beginner`,added:`2027-01-01`,prerequisites:`None. You learn to program along the way, with one language, Java, from the first line of code to a tested API.`,accentClassName:`bg-teal-500`,stages:[{title:`How Servers Work, and Your Tools`,description:`A backend is a program that waits for requests and answers them. See what reaches it, then get used to the terminal and Git, which you'll use every day.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/backend/what-happens-when-you-type-a-url/`,note:`Follow one request from the browser to the server and back. The backend is the part that receives it, does the work and sends the answer.`,minutes:30,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`http-status-codes-explained`,href:`/blog/web/http-status-codes-explained/`,url:`/learning-paths/backend/http-status-codes-explained/`,note:"Every answer of your server starts with a number. `200` means it worked, `404` that nothing is there, `500` that your code broke.",minutes:25,title:`HTTP Status Codes Explained: 200, 301, 404, 500 and More`,kind:`Article`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/learning-paths/backend/linux-playground/`,note:`Most servers run Linux and have no screen or mouse. Practice moving around, reading logs and searching files in a simulated terminal.`,minutes:45,title:`Linux Terminal Playground`,kind:`Playground`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/backend/git-playground/`,note:`Commit, branch and merge in a practice repository where you can't break anything. Then save every exercise of this path with Git.`,minutes:45,title:`Git Playground`,kind:`Playground`}]},{title:`One Language: Java Basics`,description:`Pick one backend language and learn it well. This path uses Java, which many companies run on their servers. The ideas of the later stages also apply to Python, Node.js, Go or C#.`,steps:[{id:`getting-started-with-java-install-the-jdk-and-run-your-first-program`,href:`#coming-soon-getting-started-with-java-install-the-jdk-and-run-your-first-program`,url:`/learning-paths/backend/getting-started-with-java-install-the-jdk-and-run-your-first-program/`,note:`Install the JDK, write a few lines and run them from the terminal you just practiced.`,minutes:45,title:`Getting Started with Java: Install the JDK and Run Your First Program`,kind:`Coming soon`,comingSoon:!0},{id:`java-variables-types-and-operators`,href:`/blog/java/java-variables-types-and-operators/`,url:`/learning-paths/backend/java-variables-types-and-operators/`,note:"Numbers, text and true or false values. Watch out for decimals: a price stored in a `double` can be wrong by a cent.",minutes:45,title:`Java Basics: Variables, Types and Operators`,kind:`Article`},{id:`java-control-flow-if-switch-loops`,href:`/blog/java/java-control-flow-if-switch-loops/`,url:`/learning-paths/backend/java-control-flow-if-switch-loops/`,note:"Make decisions with `if` and `switch`, and repeat work with loops. Most of the rules of an application are written this way.",minutes:45,title:`Control Flow in Java: if, switch and Loops`,kind:`Article`},{id:`java-classes-and-objects`,href:`/blog/java/java-classes-and-objects/`,url:`/learning-paths/backend/java-classes-and-objects/`,note:`Describe a user or an order as a class, and keep its rules next to its data. A Java backend is made of classes that work together.`,minutes:60,title:`Classes and Objects in Java`,kind:`Article`},{id:`java-quiz`,href:`/quiz/java/`,url:`/learning-paths/backend/java-quiz/`,note:`A short check before you go on. Run the code of any question you miss, and change it until the result makes sense.`,minutes:10,title:`Java Quiz`,kind:`Quiz`}]},{title:`Java for Real Programs`,description:`Real programs handle lists of data, fail sometimes, and use code written by others. Learn these parts before you open a framework.`,steps:[{id:`java-inheritance-interfaces-polymorphism`,href:`/blog/java/java-inheritance-interfaces-polymorphism/`,url:`/learning-paths/backend/java-inheritance-interfaces-polymorphism/`,note:`An interface says what a class can do, without saying how. Spring relies on this idea everywhere, so take your time here.`,minutes:45,title:`Inheritance, Interfaces and Polymorphism in Java`,kind:`Article`},{id:`java-collections-explained`,href:`/blog/java/java-collections-explained/`,url:`/learning-paths/backend/java-collections-explained/`,note:"`List`, `Set` and `Map` hold the data you read from a database before you send it back. Learn when to pick each one.",minutes:45,title:`Java Collections Explained: List, Set, Map and Queue`,kind:`Article`},{id:`java-streams-and-lambdas-explained`,href:`/blog/java/java-streams-and-lambdas-explained/`,url:`/learning-paths/backend/java-streams-and-lambdas-explained/`,note:`Filter, sort and group a list of orders in a few lines. You'll meet lambdas again in the Spring Security setup.`,minutes:45,title:`Java Streams and Lambdas Explained With Real Examples`,kind:`Article`},{id:`java-exceptions-explained`,href:`/blog/java/java-exceptions-explained/`,url:`/learning-paths/backend/java-exceptions-explained/`,note:"A file is missing, a database doesn't answer: decide what your program does then, and never hide an error in an empty `catch`.",minutes:40,title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,kind:`Article`},{id:`how-to-read-a-stack-trace`,href:`/blog/essentials/how-to-read-a-stack-trace/`,url:`/learning-paths/backend/how-to-read-a-stack-trace/`,note:`When a server breaks, a stack trace in the logs is often your first clue. Find the line that matters in it.`,minutes:20,title:`How to Read a Stack Trace Without Panicking`,kind:`Article`},{id:`maven-and-gradle-basics`,href:`/blog/java/maven-and-gradle-basics/`,url:`/learning-paths/backend/maven-and-gradle-basics/`,note:`Add a library, run the tests and package the app with one command. Start with Maven: the projects of the next stages use it.`,minutes:35,title:`Maven and Gradle Basics for Java Projects`,kind:`Article`}]},{title:`Databases and SQL`,description:`Your program forgets everything when it stops. A database keeps the data, and SQL is how you ask for it.`,steps:[{id:`sql-playground`,href:`/playgrounds/sql/`,url:`/learning-paths/backend/sql-playground/`,note:"Write real queries on a small shop's database, in your browser. Do the exercises from the first `SELECT` to `GROUP BY` and `UPDATE`.",minutes:60,title:`SQL Playground`,kind:`Playground`},{id:`sql-joins-explained`,href:`/blog/databases/sql-joins-explained/`,url:`/learning-paths/backend/sql-joins-explained/`,note:"Customers are in one table and their orders in another. A join puts them side by side, and a `LEFT JOIN` also keeps the customers with no order.",minutes:30,title:`SQL Joins Explained With One Small Example`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/backend/database-indexes-explained/`,note:"A slow endpoint is often a query that reads the whole table. Learn to see it with `EXPLAIN`, and to fix it with the right index.",minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`sql-transactions-and-acid-explained`,href:`#coming-soon-sql-transactions-and-acid-explained`,url:`/learning-paths/backend/sql-transactions-and-acid-explained/`,note:`Take money from one account and add it to another: both changes must happen, or neither. That's what a transaction is for.`,minutes:25,title:`SQL Transactions and ACID, Explained`,kind:`Coming soon`,comingSoon:!0},{id:`jdbc-and-jpa-basics`,href:`/blog/java/jdbc-and-jpa-basics/`,url:`/learning-paths/backend/jdbc-and-jpa-basics/`,note:"Call the database from Java, first with plain SQL, then with objects. Passing values with a `PreparedStatement` also protects you from SQL injection.",minutes:50,title:`JDBC and JPA Basics: How Java Talks to a Database`,kind:`Article`},{id:`sql-quiz`,href:`/quiz/sql/`,url:`/learning-paths/backend/sql-quiz/`,note:"Joins, `NULL` and indexes. Try the questions you miss in the SQL playground.",minutes:10,title:`SQL Quiz`,kind:`Quiz`}]},{title:`A REST API with Spring Boot`,description:`Put it together: a server that receives requests, applies your rules, stores the data and answers in JSON.`,steps:[{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/backend/rest-api-design-best-practices/`,note:`Choose the URLs, the methods and one error format before you write code. They're hard to change once other apps use your API.`,minutes:30,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`},{id:`spring-dependency-injection-explained`,href:`/blog/java/spring-dependency-injection-explained/`,url:`/learning-paths/backend/spring-dependency-injection-explained/`,note:`Spring creates your objects and connects them for you. Without this idea, a Spring project looks like magic.`,minutes:35,title:`Dependency Injection in Spring, Explained`,kind:`Article`},{id:`build-a-rest-api-with-spring-boot`,href:`/blog/java/build-a-rest-api-with-spring-boot/`,url:`/learning-paths/backend/build-a-rest-api-with-spring-boot/`,note:`The main project of this path: an API that manages books. Type the code yourself, then add a feature that isn't in the article.`,minutes:120,title:`Build a REST API With Spring Boot, Step by Step`,kind:`Article`},{id:`layered-architecture-explained`,href:`/blog/architecture/layered-architecture-explained/`,url:`/learning-paths/backend/layered-architecture-explained/`,note:`Your project has a controller, a service and a repository. See what belongs in each one, so the code stays easy to change.`,minutes:30,title:`Layered Architecture Explained: Controller, Service, Repository`,kind:`Article`},{id:`unit-testing-java-with-junit`,href:`/blog/java/unit-testing-java-with-junit/`,url:`/learning-paths/backend/unit-testing-java-with-junit/`,note:`Test the rules of your service: a normal case, a limit and an error. You can then change the code without fear.`,minutes:50,title:`Unit Testing in Java With JUnit: A Beginner's Guide`,kind:`Article`},{id:`rest-api-quiz`,href:`/quiz/rest-api/`,url:`/learning-paths/backend/rest-api-quiz/`,note:"`PUT` or `PATCH`, `401` or `403`, and how to split a long list into pages. These questions also come up in interviews.",minutes:10,title:`REST API Quiz`,kind:`Quiz`}]},{title:`Login and Security`,description:`Anyone can send a request to a public API. Know who is calling, decide what they may do, and protect their data.`,steps:[{id:`hashing-vs-encryption-vs-encoding`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,url:`/learning-paths/backend/hashing-vs-encryption-vs-encoding/`,note:`Store a slow, salted hash of each password, never the password itself. If your database leaks, it makes the passwords much harder to recover.`,minutes:30,title:`Hashing vs Encryption vs Encoding, Explained Simply`,kind:`Article`},{id:`authentication-patterns`,href:`/blog/web/authentication-patterns/`,url:`/learning-paths/backend/authentication-patterns/`,note:`Session cookies, tokens, API keys, sign-in with Google: see what each one is good for before you choose.`,minutes:40,title:`7 Authentication Patterns Every Developer Should Know`,kind:`Article`},{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/learning-paths/backend/jwt-explained/`,note:`Many APIs use signed tokens. Learn what the server must check, and why anyone can read what's inside.`,minutes:35,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,kind:`Article`},{id:`securing-a-spring-boot-api`,href:`/blog/java/securing-a-spring-boot-api/`,url:`/learning-paths/backend/securing-a-spring-boot-api/`,note:"Add a login and roles to your book API, then write tests that prove a stranger gets `401` and a user without the right role gets `403`.",minutes:60,title:`Securing a Spring Boot API: Authentication Basics`,kind:`Article`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/backend/gitleaks-explained/`,note:`A database password pushed to Git stays in its history, even after you delete the line. Find leaks before they leave your computer.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`}]},{title:`Ship It and Handle More Traffic`,description:`Run your API on a server the same way as on your laptop. Then learn the two tools most backends add when they grow: a cache and a queue.`,steps:[{id:`docker-playground`,href:`/playgrounds/docker/`,url:`/learning-paths/backend/docker-playground/`,note:`Build an image, run a container and read its logs in a simulated terminal, with nothing to install.`,minutes:45,title:`Docker Playground`,kind:`Playground`},{id:`dockerize-a-spring-boot-app`,href:`/blog/java/dockerize-a-spring-boot-app/`,url:`/learning-paths/backend/dockerize-a-spring-boot-app/`,note:`Package your API in an image, and start it next to PostgreSQL with one command.`,minutes:60,title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,kind:`Article`},{id:`github-actions-explained-workflows-jobs-caches-and-secrets`,href:`#coming-soon-github-actions-explained-workflows-jobs-caches-and-secrets`,url:`/learning-paths/backend/github-actions-explained-workflows-jobs-caches-and-secrets/`,note:`Run your tests on each push, and build the image only when they pass.`,minutes:45,title:`GitHub Actions Explained: Workflows, Jobs, Caches and Secrets`,kind:`Coming soon`,comingSoon:!0},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/backend/caching-without-stale-data/`,note:`Keep the answers people ask for most in Redis, and the database has less work. The hard part is to refresh them when the data changes.`,minutes:40,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/backend/message-queues-explained/`,note:`Sending an email or making a PDF can wait. Put the job in a queue and answer the user right away.`,minutes:30,title:`Message Queues and Event Streaming Explained`,kind:`Article`}]},{title:`Get Ready for Interviews`,description:`Backend interviews mix your language, databases and the design of a whole system. Answer out loud before you read each answer.`,steps:[{id:`java-interview-questions`,href:`/interview/java/`,url:`/learning-paths/backend/java-interview-questions/`,note:`Start with the junior questions. Collections, equality and exceptions come up again and again.`,minutes:60,title:`Java interview questions`,kind:`Interview questions`},{id:`spring-interview-questions`,href:`/interview/spring/`,url:`/learning-paths/backend/spring-interview-questions/`,note:`Beans, transactions and JPA. Use your book API as the example in your answers.`,minutes:60,title:`Spring interview questions`,kind:`Interview questions`},{id:`sql-interview-questions`,href:`/interview/sql/`,url:`/learning-paths/backend/sql-interview-questions/`,note:`You're often asked to write a query live. Practice joins and grouping until you can do them without notes.`,minutes:60,title:`SQL interview questions`,kind:`Interview questions`},{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/backend/how-to-approach-a-system-design-interview/`,note:`A plan to follow when the question is as wide as "design a chat app": requirements first, boxes and arrows later.`,minutes:30,title:`How to Approach a System Design Interview`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/backend/idempotent-order-api/`,note:`A customer clicks "Pay" twice. Make sure you create one order only: a very common backend problem, in real jobs and in interviews.`,minutes:45,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`}]}]},stepId:`http-status-codes-explained`,html:`<p>Every time your browser, your app or a script asks a server for something, the server answers with a three-digit number before anything else: <code>200</code>, <code>404</code>, <code>500</code>. That number is the <strong>HTTP status code</strong>. It tells the client, at a glance, whether the request worked, moved somewhere else, or failed, and whose fault the failure was. Pick the right one in your own API and clients, caches, browsers and monitoring tools can react correctly without reading a word of the response body.</p>
<h2 id="where-the-code-lives">Where the Code Lives</h2>
<p>An HTTP exchange is a request and a response. The request has a <strong>method</strong> (<code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>DELETE</code>…) and a <strong>path</strong>. The response starts with a <strong>status line</strong>: the protocol version, the status code and, in HTTP/1.1, a short reason phrase.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>GET /users/octocat HTTP/1.1</span></span>
<span class="line"><span>Host: api.github.com</span></span>
<span class="line"><span></span></span>
<span class="line"><span>HTTP/1.1 200 OK</span></span>
<span class="line"><span>Content-Type: application/json; charset=utf-8</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The reason phrase (<code>OK</code>, <code>Not Found</code>) is only for humans: clients act on the number. HTTP/2 and HTTP/3 drop the phrase entirely and send just the number.</p>
<p>You can see the code with <code>curl</code>. The <code>-I</code> flag sends a <code>HEAD</code> request, which asks for the headers only:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -I</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://api.github.com/users/octocat</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>HTTP/2 200</span></span>
<span class="line"><span>content-type: application/json; charset=utf-8</span></span>
<span class="line"><span>...</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Ask for a path that doesn&#39;t exist, and the first line changes:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -I</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://api.github.com/nope</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>HTTP/2 404</span></span>
<span class="line"><span>...</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>To print only the number, which is handy in scripts and health checks:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -s</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -o</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /dev/null</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -w</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "%{http_code}\\n"</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://api.github.com/nope</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>In the browser, open the developer tools (F12), go to the <strong>Network</strong> tab and reload the page: the <strong>Status</strong> column shows the code of every request the page makes.</p>
<h2 id="the-five-classes">The Five Classes</h2>
<p>The first digit puts every code in one of five classes. If you only remember one thing, remember this table.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Class</th>
<th>Meaning</th>
<th>In plain words</th>
</tr>
</thead>
<tbody><tr>
<td><code>1xx</code></td>
<td>Informational</td>
<td>Hold on, more is coming</td>
</tr>
<tr>
<td><code>2xx</code></td>
<td>Success</td>
<td>It worked</td>
</tr>
<tr>
<td><code>3xx</code></td>
<td>Redirection</td>
<td>What you want is somewhere else</td>
</tr>
<tr>
<td><code>4xx</code></td>
<td>Client error</td>
<td>The request is wrong: fix it before retrying</td>
</tr>
<tr>
<td><code>5xx</code></td>
<td>Server error</td>
<td>The request may be fine, the server failed</td>
</tr>
</tbody></table>
</div>
<p>An easy way to remember the last two: <strong>4xx is the caller&#39;s fault, 5xx is the server&#39;s fault</strong>. That difference matters. Sending the same request again after a <code>4xx</code> gives the same error, while a <code>5xx</code> may go away on a retry.</p>
<p>Clients that meet a code they don&#39;t know treat it like the <code>x00</code> code of its class. An unknown <code>499</code> is handled like a <code>400</code>, an unknown <code>599</code> like a <code>500</code>. So if you ever send a rare code, at least its first digit has to be right.</p>
<h2 id="2xx-success">2xx: Success</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Code</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>200 OK</code></td>
<td>The request worked; the body has what you asked for</td>
</tr>
<tr>
<td><code>201 Created</code></td>
<td>A new resource was made, usually after a <code>POST</code></td>
</tr>
<tr>
<td><code>202 Accepted</code></td>
<td>The work was queued and will be done later</td>
</tr>
<tr>
<td><code>204 No Content</code></td>
<td>It worked and there&#39;s nothing to send back, often a <code>DELETE</code></td>
</tr>
</tbody></table>
</div>
<p><code>200 OK</code> is the one you see most. A <code>GET /users/42</code> that finds the user returns <code>200</code> with the user in the body.</p>
<p><code>201 Created</code> answers a <code>POST</code> that made something new. It usually has a <code>Location</code> header with the address of the new resource, like <code>Location: /users/43</code>, so the client knows where to find it.</p>
<p><code>202 Accepted</code> says &quot;I got it, I&#39;ll do it later&quot;. Use it when the work goes on a queue, like sending an export by email. The body often holds a link where the client can check progress.</p>
<p><code>204 No Content</code> means success with an empty body. It&#39;s common after a <code>DELETE</code>, or a <code>PUT</code> when the client doesn&#39;t need the updated resource back.</p>
<h2 id="3xx-redirects">3xx: Redirects</h2>
<p>A redirect tells the client to look at another URL, given in the <code>Location</code> header. Browsers follow redirects by themselves, so you rarely notice them.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Code</th>
<th>Moved</th>
<th>Keeps the method?</th>
</tr>
</thead>
<tbody><tr>
<td><code>301 Moved Permanently</code></td>
<td>For good</td>
<td>Not always</td>
</tr>
<tr>
<td><code>302 Found</code></td>
<td>For now</td>
<td>Not always</td>
</tr>
<tr>
<td><code>307 Temporary Redirect</code></td>
<td>For now</td>
<td>Yes</td>
</tr>
<tr>
<td><code>308 Permanent Redirect</code></td>
<td>For good</td>
<td>Yes</td>
</tr>
<tr>
<td><code>304 Not Modified</code></td>
<td>Not moved: use your cached copy</td>
<td>n/a</td>
</tr>
</tbody></table>
</div>
<p>Try it with plain HTTP on GitHub:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -I</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> http://github.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>HTTP/1.1 301 Moved Permanently</span></span>
<span class="line"><span>content-length: 0</span></span>
<span class="line"><span>location: https://github.com/</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>GitHub moves every plain-HTTP visitor to HTTPS, for good. Add <code>-L</code> and curl follows the redirect like a browser does.</p>
<p><strong>301 vs 302.</strong> Use <code>301</code> (or <code>308</code>) when a page has moved for good: an old URL after a redesign, <code>http://</code> to <code>https://</code>, <code>www</code> to no <code>www</code>. Search engines then index the new URL instead of the old one, and browsers may cache the redirect. Use <code>302</code> (or <code>307</code>) when the move is temporary, like sending a visitor to a login page or a maintenance page, and the old URL should stay the real one.</p>
<p><strong>Why 307 and 308 exist.</strong> For historical reasons, most browsers turn a <code>POST</code> into a <code>GET</code> when they follow a <code>301</code> or <code>302</code>, so the form data is lost. <code>307</code> and <code>308</code> forbid that: the client must repeat the same method with the same body. Use them in APIs when the method matters.</p>
<p><strong>304 Not Modified</strong> isn&#39;t really a move. When the browser already has a copy of a file, it asks &quot;has this changed?&quot; with an <code>If-None-Match</code> or <code>If-Modified-Since</code> header. If it hasn&#39;t, the server answers <code>304</code> with no body, and the browser uses its copy. That saves bandwidth on every repeat visit. The article on <a href="/blog/web/http-caching-explained/">HTTP caching</a> shows the headers in detail.</p>
<h2 id="4xx-client-errors">4xx: Client Errors</h2>
<p>A <code>4xx</code> says the request itself is wrong. Retrying the same request won&#39;t help; the client has to change something first.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Code</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>400 Bad Request</code></td>
<td>The request is malformed: broken JSON, missing fields</td>
</tr>
<tr>
<td><code>401 Unauthorized</code></td>
<td>Not logged in, or the token is missing, wrong or expired</td>
</tr>
<tr>
<td><code>403 Forbidden</code></td>
<td>Logged in, but not allowed to do this</td>
</tr>
<tr>
<td><code>404 Not Found</code></td>
<td>Nothing at this address</td>
</tr>
<tr>
<td><code>405 Method Not Allowed</code></td>
<td>The path exists, but not for this method</td>
</tr>
<tr>
<td><code>409 Conflict</code></td>
<td>It clashes with the current state, like a taken username</td>
</tr>
<tr>
<td><code>410 Gone</code></td>
<td>It existed, and was removed on purpose</td>
</tr>
<tr>
<td><code>415 Unsupported Media Type</code></td>
<td>The body is in a format the server doesn&#39;t accept</td>
</tr>
<tr>
<td><code>422 Unprocessable Content</code></td>
<td>Well-formed, but the values are invalid</td>
</tr>
<tr>
<td><code>429 Too Many Requests</code></td>
<td>Rate limit hit: wait and try again</td>
</tr>
</tbody></table>
</div>
<p><strong>400 vs 422.</strong> A <code>400</code> means the server can&#39;t even read the request, like JSON with a missing bracket. Many APIs use <code>422</code> when the JSON is fine but the values aren&#39;t, like an email address without an <code>@</code>. Others use <code>400</code> for both. Either is fine; pick one and stick to it.</p>
<p><strong>401 vs 403.</strong> The names are confusing. <code>401 Unauthorized</code> really means <strong>unauthenticated</strong>: the server doesn&#39;t know who you are. Log in or send a valid token, and it may work. <code>403 Forbidden</code> means the server knows exactly who you are, and you still aren&#39;t allowed: logging in again won&#39;t help. A user who calls <code>DELETE /users/7</code> without a token gets <code>401</code>; a logged-in user without admin rights gets <code>403</code>. A <code>401</code> response should also have a <code>WWW-Authenticate</code> header that says how to authenticate.</p>
<p><strong>404 vs 403 for private things.</strong> If you return <code>403</code> for a private repository, you tell the caller that it exists. That&#39;s why GitHub, for example, answers <code>404</code> when you aren&#39;t allowed to see a private repository: to someone without access, it doesn&#39;t exist.</p>
<p><strong>429 Too Many Requests</strong> means the client hit a rate limit. A good server adds a <code>Retry-After</code> header with the number of seconds to wait. A good client waits that long, instead of retrying in a tight loop. The <a href="/blog/system-design/rate-limiter/">rate limiter design</a> shows how the limit is counted.</p>
<h2 id="5xx-server-errors">5xx: Server Errors</h2>
<p>A <code>5xx</code> says the request may be perfectly fine, but the server couldn&#39;t handle it. These are the codes that should wake up whoever is on call.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Code</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>500 Internal Server Error</code></td>
<td>Something broke inside the app, usually an uncaught error</td>
</tr>
<tr>
<td><code>502 Bad Gateway</code></td>
<td>A proxy got a bad answer, or none, from the app behind it</td>
</tr>
<tr>
<td><code>503 Service Unavailable</code></td>
<td>Overloaded or down for maintenance, for now</td>
</tr>
<tr>
<td><code>504 Gateway Timeout</code></td>
<td>A proxy waited too long for the app behind it</td>
</tr>
</tbody></table>
</div>
<p><strong>500</strong> is the generic &quot;the server failed&quot;. In most frameworks, an exception that nobody catches turns into a <code>500</code>. If you see one in your own API, look at the server logs: there&#39;s a stack trace waiting for you.</p>
<p><strong>502 and 504</strong> don&#39;t come from your app. They come from what sits in front of it: a reverse proxy like Nginx, a <a href="/blog/architecture/load-balancers-explained/">load balancer</a>, a CDN. <code>502 Bad Gateway</code> means the app behind it crashed, refused the connection or sent back something that isn&#39;t valid HTTP. <code>504 Gateway Timeout</code> means the app took longer than the proxy&#39;s timeout. If your app logs show nothing at all, the request may never have reached it.</p>
<p><strong>503 Service Unavailable</strong> means &quot;not now&quot;: the server is overloaded, or down for planned maintenance. Like <code>429</code>, it can come with a <code>Retry-After</code> header. Load balancers also use health checks that expect a <code>200</code>: an instance that answers <code>503</code> is taken out of rotation until it recovers.</p>
<h2 id="1xx-informational">1xx: Informational</h2>
<p>You rarely see these, but two are worth knowing:</p>
<ul>
<li><strong>101 Switching Protocols</strong>: the server agrees to switch protocols. That&#39;s how a <a href="/blog/web/websockets-explained/">WebSocket</a> connection starts: an HTTP request with <code>Upgrade: websocket</code>, answered with <code>101</code>.</li>
<li><strong>100 Continue</strong>: a client about to upload a large body can first send <code>Expect: 100-continue</code>. The server answers <code>100</code> to say &quot;go ahead&quot;, or an error to save the upload.</li>
</ul>
<p>There&#39;s also <code>103 Early Hints</code>, which lets a server tell the browser which CSS and fonts to start loading while it&#39;s still building the page.</p>
<h2 id="picking-the-right-code-in-your-api">Picking the Right Code in Your API</h2>
<p>Here&#39;s what a small API handler might look like in Express, with a code for each outcome:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">app.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">post</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/users"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">async</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#953800;--shiki-dark:#FFA657">req</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">res</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { </span><span style="color:#0550AE;--shiki-dark:#79C0FF">username</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">email</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> req.body;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">!</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">username </span><span style="color:#CF222E;--shiki-dark:#FF7B72">||</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> !</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">email) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> res.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">status</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">400</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">json</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ error: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"username and email are required"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> });</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> users.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">exists</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(username)) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> res.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">status</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">409</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">json</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ error: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"username is already taken"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> });</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> user</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> users.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">create</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ username, email });</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  res.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">status</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">201</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">location</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">\`/users/\${</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">user</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">.</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">id</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">}\`</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">json</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(user);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">app.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">get</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/users/:id"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">async</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#953800;--shiki-dark:#FFA657">req</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">res</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> user</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> users.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">find</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(req.params.id);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">!</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">user) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> res.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">status</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">404</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">json</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ error: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"user not found"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> });</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  res.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">json</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(user); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// 200 by default</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>A few rules keep an API easy to use:</p>
<ul>
<li><strong>Don&#39;t return <code>200</code> with an error in the body</strong>, like <code>{ &quot;success&quot;: false }</code>. Clients, caches, retry logic and monitoring all trust the code. A failed request reported as <code>200</code> looks like success everywhere except in the body nobody reads.</li>
<li><strong>Use <code>401</code> when logging in would help, <code>403</code> when it wouldn&#39;t.</strong></li>
<li><strong>Send <code>4xx</code> for bad input, never <code>500</code>.</strong> A <code>500</code> tells the caller &quot;not your fault, try later&quot;, so they retry a request that will never work, and your alerts go off for nothing.</li>
<li><strong>Keep the codes few and consistent.</strong> You don&#39;t need forty codes. <code>200</code>, <code>201</code>, <code>204</code>, <code>400</code>, <code>401</code>, <code>403</code>, <code>404</code>, <code>409</code>, <code>429</code> and <code>500</code> cover most APIs.</li>
<li><strong>Add a short error body anyway.</strong> The code says what kind of problem it is; a JSON body like <code>{ &quot;error&quot;: &quot;username is already taken&quot; }</code> says which one. Many APIs follow RFC 9457 (&quot;Problem Details&quot;) for that body.</li>
</ul>
<p>The article on <a href="/blog/web/rest-api-design-best-practices/">REST API design</a> goes further, with error formats, pagination and versioning.</p>
<h2 id="cheat-sheet">Cheat Sheet</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Code</th>
<th>Name</th>
<th>Short meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>101</code></td>
<td>Switching Protocols</td>
<td>Upgrading, like to WebSocket</td>
</tr>
<tr>
<td><code>200</code></td>
<td>OK</td>
<td>Here it is</td>
</tr>
<tr>
<td><code>201</code></td>
<td>Created</td>
<td>Made something new</td>
</tr>
<tr>
<td><code>202</code></td>
<td>Accepted</td>
<td>Queued, done later</td>
</tr>
<tr>
<td><code>204</code></td>
<td>No Content</td>
<td>Done, nothing to send</td>
</tr>
<tr>
<td><code>301</code></td>
<td>Moved Permanently</td>
<td>New address for good</td>
</tr>
<tr>
<td><code>302</code></td>
<td>Found</td>
<td>New address for now</td>
</tr>
<tr>
<td><code>304</code></td>
<td>Not Modified</td>
<td>Your cached copy is fresh</td>
</tr>
<tr>
<td><code>307</code></td>
<td>Temporary Redirect</td>
<td>For now, keep the method</td>
</tr>
<tr>
<td><code>308</code></td>
<td>Permanent Redirect</td>
<td>For good, keep the method</td>
</tr>
<tr>
<td><code>400</code></td>
<td>Bad Request</td>
<td>Can&#39;t read the request</td>
</tr>
<tr>
<td><code>401</code></td>
<td>Unauthorized</td>
<td>Who are you? Log in</td>
</tr>
<tr>
<td><code>403</code></td>
<td>Forbidden</td>
<td>I know you, and no</td>
</tr>
<tr>
<td><code>404</code></td>
<td>Not Found</td>
<td>Nothing here</td>
</tr>
<tr>
<td><code>405</code></td>
<td>Method Not Allowed</td>
<td>Wrong method for this path</td>
</tr>
<tr>
<td><code>409</code></td>
<td>Conflict</td>
<td>Clashes with the current state</td>
</tr>
<tr>
<td><code>422</code></td>
<td>Unprocessable Content</td>
<td>Readable, but invalid values</td>
</tr>
<tr>
<td><code>429</code></td>
<td>Too Many Requests</td>
<td>Slow down</td>
</tr>
<tr>
<td><code>500</code></td>
<td>Internal Server Error</td>
<td>The app broke</td>
</tr>
<tr>
<td><code>502</code></td>
<td>Bad Gateway</td>
<td>The app behind the proxy failed</td>
</tr>
<tr>
<td><code>503</code></td>
<td>Service Unavailable</td>
<td>Overloaded or in maintenance</td>
</tr>
<tr>
<td><code>504</code></td>
<td>Gateway Timeout</td>
<td>The app behind the proxy was slow</td>
</tr>
</tbody></table>
</div>
<p>For every other code, with examples, the <a href="/tools/http-status-codes/">HTTP status codes tool</a> lets you search by number or name.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>An HTTP status code is the three-digit number at the start of every response.</li>
<li>The first digit gives the class: <code>1xx</code> informational, <code>2xx</code> success, <code>3xx</code> redirect, <code>4xx</code> client error, <code>5xx</code> server error.</li>
<li><code>200</code>, <code>201</code> and <code>204</code> are the everyday successes; <code>301</code> and <code>308</code> move for good, <code>302</code> and <code>307</code> for now, and <code>304</code> means &quot;use your cached copy&quot;.</li>
<li><code>401</code> means &quot;log in&quot;, <code>403</code> means &quot;logged in, still no&quot;, <code>404</code> means &quot;nothing here&quot; and <code>429</code> means &quot;slow down&quot;.</li>
<li><code>500</code> is a bug in the app; <code>502</code> and <code>504</code> come from a proxy in front of it; <code>503</code> means &quot;not now&quot;.</li>
<li>In your own API, return the code that matches what happened, never <code>200</code> for an error, and add a short error body.</li>
</ol>
`,headings:[{id:`where-the-code-lives`,text:`Where the Code Lives`},{id:`the-five-classes`,text:`The Five Classes`},{id:`2xx-success`,text:`2xx: Success`},{id:`3xx-redirects`,text:`3xx: Redirects`},{id:`4xx-client-errors`,text:`4xx: Client Errors`},{id:`5xx-server-errors`,text:`5xx: Server Errors`},{id:`1xx-informational`,text:`1xx: Informational`},{id:`picking-the-right-code-in-your-api`,text:`Picking the Right Code in Your API`},{id:`cheat-sheet`,text:`Cheat Sheet`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/web/http-status-codes-explained/`,date:`2026-12-17`}})})}));