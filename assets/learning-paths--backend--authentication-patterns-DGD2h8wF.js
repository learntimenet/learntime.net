import{j as e,t}from"./LoaderHider-BOXMkhFM.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-DakK8f8g.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`backend`,name:`Backend Development`,description:`A step-by-step backend developer roadmap for beginners: HTTP, Linux, Git, Java, SQL databases, REST APIs with Spring Boot, login and security, tests, Docker, caching, message queues and interview questions.`,keywords:`backend developer roadmap, learn backend development, how to become a backend developer, backend roadmap for beginners, backend development for beginners, java backend developer roadmap, spring boot roadmap, backend developer skills, backend learning path, backend developer interview questions`,level:`Beginner`,added:`2027-01-01`,prerequisites:`None. You learn to program along the way, with one language, Java, from the first line of code to a tested API.`,accentClassName:`bg-teal-500`,stages:[{title:`How Servers Work, and Your Tools`,description:`A backend is a program that waits for requests and answers them. See what reaches it, then get used to the terminal and Git, which you'll use every day.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/backend/what-happens-when-you-type-a-url/`,note:`Follow one request from the browser to the server and back. The backend is the part that receives it, does the work and sends the answer.`,minutes:30,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`http-status-codes-explained`,href:`/blog/web/http-status-codes-explained/`,url:`/learning-paths/backend/http-status-codes-explained/`,note:"Every answer of your server starts with a number. `200` means it worked, `404` that nothing is there, `500` that your code broke.",minutes:25,title:`HTTP Status Codes Explained: 200, 301, 404, 500 and More`,kind:`Article`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/learning-paths/backend/linux-playground/`,note:`Most servers run Linux and have no screen or mouse. Practice moving around, reading logs and searching files in a simulated terminal.`,minutes:45,title:`Linux Terminal Playground`,kind:`Playground`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/backend/git-playground/`,note:`Commit, branch and merge in a practice repository where you can't break anything. Then save every exercise of this path with Git.`,minutes:45,title:`Git Playground`,kind:`Playground`}]},{title:`One Language: Java Basics`,description:`Pick one backend language and learn it well. This path uses Java, which many companies run on their servers. The ideas of the later stages also apply to Python, Node.js, Go or C#.`,steps:[{id:`getting-started-with-java-install-the-jdk-and-run-your-first-program`,href:`#coming-soon-getting-started-with-java-install-the-jdk-and-run-your-first-program`,url:`/learning-paths/backend/getting-started-with-java-install-the-jdk-and-run-your-first-program/`,note:`Install the JDK, write a few lines and run them from the terminal you just practiced.`,minutes:45,title:`Getting Started with Java: Install the JDK and Run Your First Program`,kind:`Coming soon`,comingSoon:!0},{id:`java-variables-types-and-operators`,href:`/blog/java/java-variables-types-and-operators/`,url:`/learning-paths/backend/java-variables-types-and-operators/`,note:"Numbers, text and true or false values. Watch out for decimals: a price stored in a `double` can be wrong by a cent.",minutes:45,title:`Java Basics: Variables, Types and Operators`,kind:`Article`},{id:`java-control-flow-if-switch-loops`,href:`/blog/java/java-control-flow-if-switch-loops/`,url:`/learning-paths/backend/java-control-flow-if-switch-loops/`,note:"Make decisions with `if` and `switch`, and repeat work with loops. Most of the rules of an application are written this way.",minutes:45,title:`Control Flow in Java: if, switch and Loops`,kind:`Article`},{id:`java-classes-and-objects`,href:`/blog/java/java-classes-and-objects/`,url:`/learning-paths/backend/java-classes-and-objects/`,note:`Describe a user or an order as a class, and keep its rules next to its data. A Java backend is made of classes that work together.`,minutes:60,title:`Classes and Objects in Java`,kind:`Article`},{id:`java-quiz`,href:`/quiz/java/`,url:`/learning-paths/backend/java-quiz/`,note:`A short check before you go on. Run the code of any question you miss, and change it until the result makes sense.`,minutes:10,title:`Java Quiz`,kind:`Quiz`}]},{title:`Java for Real Programs`,description:`Real programs handle lists of data, fail sometimes, and use code written by others. Learn these parts before you open a framework.`,steps:[{id:`java-inheritance-interfaces-polymorphism`,href:`/blog/java/java-inheritance-interfaces-polymorphism/`,url:`/learning-paths/backend/java-inheritance-interfaces-polymorphism/`,note:`An interface says what a class can do, without saying how. Spring relies on this idea everywhere, so take your time here.`,minutes:45,title:`Inheritance, Interfaces and Polymorphism in Java`,kind:`Article`},{id:`java-collections-explained`,href:`/blog/java/java-collections-explained/`,url:`/learning-paths/backend/java-collections-explained/`,note:"`List`, `Set` and `Map` hold the data you read from a database before you send it back. Learn when to pick each one.",minutes:45,title:`Java Collections Explained: List, Set, Map and Queue`,kind:`Article`},{id:`java-streams-and-lambdas-explained`,href:`/blog/java/java-streams-and-lambdas-explained/`,url:`/learning-paths/backend/java-streams-and-lambdas-explained/`,note:`Filter, sort and group a list of orders in a few lines. You'll meet lambdas again in the Spring Security setup.`,minutes:45,title:`Java Streams and Lambdas Explained With Real Examples`,kind:`Article`},{id:`java-exceptions-explained`,href:`/blog/java/java-exceptions-explained/`,url:`/learning-paths/backend/java-exceptions-explained/`,note:"A file is missing, a database doesn't answer: decide what your program does then, and never hide an error in an empty `catch`.",minutes:40,title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,kind:`Article`},{id:`how-to-read-a-stack-trace`,href:`/blog/essentials/how-to-read-a-stack-trace/`,url:`/learning-paths/backend/how-to-read-a-stack-trace/`,note:`When a server breaks, a stack trace in the logs is often your first clue. Find the line that matters in it.`,minutes:20,title:`How to Read a Stack Trace Without Panicking`,kind:`Article`},{id:`maven-and-gradle-basics`,href:`/blog/java/maven-and-gradle-basics/`,url:`/learning-paths/backend/maven-and-gradle-basics/`,note:`Add a library, run the tests and package the app with one command. Start with Maven: the projects of the next stages use it.`,minutes:35,title:`Maven and Gradle Basics for Java Projects`,kind:`Article`}]},{title:`Databases and SQL`,description:`Your program forgets everything when it stops. A database keeps the data, and SQL is how you ask for it.`,steps:[{id:`sql-playground`,href:`/playgrounds/sql/`,url:`/learning-paths/backend/sql-playground/`,note:"Write real queries on a small shop's database, in your browser. Do the exercises from the first `SELECT` to `GROUP BY` and `UPDATE`.",minutes:60,title:`SQL Playground`,kind:`Playground`},{id:`sql-joins-explained`,href:`/blog/databases/sql-joins-explained/`,url:`/learning-paths/backend/sql-joins-explained/`,note:"Customers are in one table and their orders in another. A join puts them side by side, and a `LEFT JOIN` also keeps the customers with no order.",minutes:30,title:`SQL Joins Explained With One Small Example`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/backend/database-indexes-explained/`,note:"A slow endpoint is often a query that reads the whole table. Learn to see it with `EXPLAIN`, and to fix it with the right index.",minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`sql-transactions-and-acid-explained`,href:`#coming-soon-sql-transactions-and-acid-explained`,url:`/learning-paths/backend/sql-transactions-and-acid-explained/`,note:`Take money from one account and add it to another: both changes must happen, or neither. That's what a transaction is for.`,minutes:25,title:`SQL Transactions and ACID, Explained`,kind:`Coming soon`,comingSoon:!0},{id:`jdbc-and-jpa-basics`,href:`/blog/java/jdbc-and-jpa-basics/`,url:`/learning-paths/backend/jdbc-and-jpa-basics/`,note:"Call the database from Java, first with plain SQL, then with objects. Passing values with a `PreparedStatement` also protects you from SQL injection.",minutes:50,title:`JDBC and JPA Basics: How Java Talks to a Database`,kind:`Article`},{id:`sql-quiz`,href:`/quiz/sql/`,url:`/learning-paths/backend/sql-quiz/`,note:"Joins, `NULL` and indexes. Try the questions you miss in the SQL playground.",minutes:10,title:`SQL Quiz`,kind:`Quiz`}]},{title:`A REST API with Spring Boot`,description:`Put it together: a server that receives requests, applies your rules, stores the data and answers in JSON.`,steps:[{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/backend/rest-api-design-best-practices/`,note:`Choose the URLs, the methods and one error format before you write code. They're hard to change once other apps use your API.`,minutes:30,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`},{id:`spring-dependency-injection-explained`,href:`/blog/java/spring-dependency-injection-explained/`,url:`/learning-paths/backend/spring-dependency-injection-explained/`,note:`Spring creates your objects and connects them for you. Without this idea, a Spring project looks like magic.`,minutes:35,title:`Dependency Injection in Spring, Explained`,kind:`Article`},{id:`build-a-rest-api-with-spring-boot`,href:`/blog/java/build-a-rest-api-with-spring-boot/`,url:`/learning-paths/backend/build-a-rest-api-with-spring-boot/`,note:`The main project of this path: an API that manages books. Type the code yourself, then add a feature that isn't in the article.`,minutes:120,title:`Build a REST API With Spring Boot, Step by Step`,kind:`Article`},{id:`layered-architecture-explained`,href:`/blog/architecture/layered-architecture-explained/`,url:`/learning-paths/backend/layered-architecture-explained/`,note:`Your project has a controller, a service and a repository. See what belongs in each one, so the code stays easy to change.`,minutes:30,title:`Layered Architecture Explained: Controller, Service, Repository`,kind:`Article`},{id:`unit-testing-java-with-junit`,href:`/blog/java/unit-testing-java-with-junit/`,url:`/learning-paths/backend/unit-testing-java-with-junit/`,note:`Test the rules of your service: a normal case, a limit and an error. You can then change the code without fear.`,minutes:50,title:`Unit Testing in Java With JUnit: A Beginner's Guide`,kind:`Article`},{id:`rest-api-quiz`,href:`/quiz/rest-api/`,url:`/learning-paths/backend/rest-api-quiz/`,note:"`PUT` or `PATCH`, `401` or `403`, and how to split a long list into pages. These questions also come up in interviews.",minutes:10,title:`REST API Quiz`,kind:`Quiz`}]},{title:`Login and Security`,description:`Anyone can send a request to a public API. Know who is calling, decide what they may do, and protect their data.`,steps:[{id:`hashing-vs-encryption-vs-encoding`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,url:`/learning-paths/backend/hashing-vs-encryption-vs-encoding/`,note:`Store a slow, salted hash of each password, never the password itself. If your database leaks, it makes the passwords much harder to recover.`,minutes:30,title:`Hashing vs Encryption vs Encoding, Explained Simply`,kind:`Article`},{id:`authentication-patterns`,href:`/blog/web/authentication-patterns/`,url:`/learning-paths/backend/authentication-patterns/`,note:`Session cookies, tokens, API keys, sign-in with Google: see what each one is good for before you choose.`,minutes:40,title:`7 Authentication Patterns Every Developer Should Know`,kind:`Article`},{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/learning-paths/backend/jwt-explained/`,note:`Many APIs use signed tokens. Learn what the server must check, and why anyone can read what's inside.`,minutes:35,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,kind:`Article`},{id:`securing-a-spring-boot-api`,href:`/blog/java/securing-a-spring-boot-api/`,url:`/learning-paths/backend/securing-a-spring-boot-api/`,note:"Add a login and roles to your book API, then write tests that prove a stranger gets `401` and a user without the right role gets `403`.",minutes:60,title:`Securing a Spring Boot API: Authentication Basics`,kind:`Article`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/backend/gitleaks-explained/`,note:`A database password pushed to Git stays in its history, even after you delete the line. Find leaks before they leave your computer.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`}]},{title:`Ship It and Handle More Traffic`,description:`Run your API on a server the same way as on your laptop. Then learn the two tools most backends add when they grow: a cache and a queue.`,steps:[{id:`docker-playground`,href:`/playgrounds/docker/`,url:`/learning-paths/backend/docker-playground/`,note:`Build an image, run a container and read its logs in a simulated terminal, with nothing to install.`,minutes:45,title:`Docker Playground`,kind:`Playground`},{id:`dockerize-a-spring-boot-app`,href:`/blog/java/dockerize-a-spring-boot-app/`,url:`/learning-paths/backend/dockerize-a-spring-boot-app/`,note:`Package your API in an image, and start it next to PostgreSQL with one command.`,minutes:60,title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,kind:`Article`},{id:`github-actions-explained-workflows-jobs-caches-and-secrets`,href:`#coming-soon-github-actions-explained-workflows-jobs-caches-and-secrets`,url:`/learning-paths/backend/github-actions-explained-workflows-jobs-caches-and-secrets/`,note:`Run your tests on each push, and build the image only when they pass.`,minutes:45,title:`GitHub Actions Explained: Workflows, Jobs, Caches and Secrets`,kind:`Coming soon`,comingSoon:!0},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/backend/caching-without-stale-data/`,note:`Keep the answers people ask for most in Redis, and the database has less work. The hard part is to refresh them when the data changes.`,minutes:40,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/backend/message-queues-explained/`,note:`Sending an email or making a PDF can wait. Put the job in a queue and answer the user right away.`,minutes:30,title:`Message Queues and Event Streaming Explained`,kind:`Article`}]},{title:`Get Ready for Interviews`,description:`Backend interviews mix your language, databases and the design of a whole system. Answer out loud before you read each answer.`,steps:[{id:`java-interview-questions`,href:`/interview/java/`,url:`/learning-paths/backend/java-interview-questions/`,note:`Start with the junior questions. Collections, equality and exceptions come up again and again.`,minutes:60,title:`Java interview questions`,kind:`Interview questions`},{id:`spring-interview-questions`,href:`/interview/spring/`,url:`/learning-paths/backend/spring-interview-questions/`,note:`Beans, transactions and JPA. Use your book API as the example in your answers.`,minutes:60,title:`Spring interview questions`,kind:`Interview questions`},{id:`sql-interview-questions`,href:`/interview/sql/`,url:`/learning-paths/backend/sql-interview-questions/`,note:`You're often asked to write a query live. Practice joins and grouping until you can do them without notes.`,minutes:60,title:`SQL interview questions`,kind:`Interview questions`},{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/backend/how-to-approach-a-system-design-interview/`,note:`A plan to follow when the question is as wide as "design a chat app": requirements first, boxes and arrows later.`,minutes:30,title:`How to Approach a System Design Interview`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/backend/idempotent-order-api/`,note:`A customer clicks "Pay" twice. Make sure you create one order only: a very common backend problem, in real jobs and in interviews.`,minutes:45,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`}]}]},stepId:`authentication-patterns`,html:`<p>Every app has to answer one question before anything else: <strong>who is making this request?</strong> That&#39;s authentication. (What they&#39;re allowed to do is authorization, a separate step.) There are a handful of common ways to answer it, and most real apps combine two or three. Here are the seven you&#39;ll meet most often, how each works, and when to use it.</p>
<h2 id="1-session-cookies">1. Session Cookies</h2>
<p>The classic pattern, and still the default for web apps.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /login                 { email, password }</span></span>
<span class="line"><span>← 200 OK</span></span>
<span class="line"><span>  Set-Cookie: session=7f3a9c…; HttpOnly; Secure; SameSite=Lax</span></span>
<span class="line"><span></span></span>
<span class="line"><span>GET /orders</span></span>
<span class="line"><span>  Cookie: session=7f3a9c…</span></span>
<span class="line"><span>← 200 OK                    [ your orders ]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ol>
<li>The user sends an email and a password.</li>
<li>The server checks the password against its stored hash, creates a <strong>session</strong> (a row in a database or Redis: session ID, user ID, expiry), and sends the random session ID back in a cookie.</li>
<li>The browser sends the cookie with every request to that site. The server looks up the session and knows who it is.</li>
</ol>
<p><strong>Good:</strong> logging out or banning a user works instantly: delete the session. The cookie holds nothing but a random ID, so there&#39;s nothing to read or forge.</p>
<p><strong>Watch out for:</strong></p>
<ul>
<li>Set <code>HttpOnly</code> (scripts can&#39;t read the cookie, so an XSS bug can&#39;t steal it), <code>Secure</code> (HTTPS only) and <code>SameSite=Lax</code> or <code>Strict</code> (protection against cross-site request forgery).</li>
<li>Make a <strong>new session ID after login</strong>, so an ID planted before login (session fixation) is useless.</li>
<li>Store passwords with a slow hash made for passwords, like Argon2id or bcrypt, never plain SHA-256.</li>
</ul>
<p><strong>Use it for:</strong> server-rendered web apps, and single-page apps served from the same domain as their API.</p>
<h2 id="2-tokens-jwt">2. Tokens (JWT)</h2>
<p>Instead of a random ID that points to data on the server, the server gives the client a <strong>signed token</strong> that carries the data itself. The usual format is a <a href="/blog/web/jwt-explained/">JWT</a> (JSON Web Token).</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /login                 { email, password }</span></span>
<span class="line"><span>← 200 OK                    { "access_token": "eyJhbGciOi…", "expires_in": 900 }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>GET /orders</span></span>
<span class="line"><span>  Authorization: Bearer eyJhbGciOi…</span></span>
<span class="line"><span>← 200 OK                    [ your orders ]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The middle part of a JWT is readable JSON:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{ </span><span style="color:#116329;--shiki-dark:#7EE787">"sub"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"role"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"exp"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1767225600</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Any server that has the key checks the signature and the expiry (<code>exp</code>), and trusts the content, <strong>without a database lookup</strong>. That&#39;s why tokens are popular for mobile apps and APIs spread over many servers or services.</p>
<p><strong>Watch out for:</strong></p>
<ul>
<li>A JWT is <strong>signed, not encrypted</strong>: anyone can read it. Never put secrets in it.</li>
<li>You can&#39;t easily take a token back. Keep access tokens short-lived (5 to 15 minutes) and use a <strong>refresh token</strong>, stored safely and revocable on the server, to get new ones.</li>
<li>Check the algorithm, the signature, <code>exp</code>, and the issuer and audience on every request. Use a library; don&#39;t parse tokens by hand.</li>
</ul>
<p><strong>Use it for:</strong> mobile apps, APIs called by many clients, and service-to-service calls. For a plain web app, a session cookie is usually simpler and at least as safe.</p>
<h2 id="3-api-keys">3. API Keys</h2>
<p>For programs, not people. A script, a backend or a partner&#39;s server sends a long random key with each request:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://api.example.com/v1/weather</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "X-API-Key: sk_live_8f2k…"</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The key identifies <strong>which app</strong> is calling. That lets you count usage, apply rate limits and bill per client, and turn off one client without touching the others.</p>
<p><strong>Watch out for:</strong></p>
<ul>
<li>Generate keys with a secure random generator, and store only a <strong>hash</strong> of each key, like a password. Show the full key once, when it&#39;s created.</li>
<li>Add a readable prefix like <code>sk_live_</code>, so leaked keys are easy to spot (secret scanners look for them) and easy to tell apart from test keys.</li>
<li>Let users have several keys and <strong>rotate</strong> them: create a new one, switch over, delete the old one.</li>
<li>Never put an API key in frontend or mobile code: anyone can read it there. A key in a browser is public.</li>
</ul>
<p>A key only says which app is calling, not which user. When an app acts on behalf of a user, you need the next pattern.</p>
<h2 id="4-oauth-2-0-and-openid-connect">4. OAuth 2.0 and OpenID Connect</h2>
<p>The &quot;Log in with Google&quot; button. The user logs in <strong>on Google&#39;s site</strong>, not yours, so your app never sees their Google password.</p>
<ol>
<li>Your app redirects the user to Google: <code>/authorize?client_id=…&amp;scope=openid email&amp;…</code>.</li>
<li>The user logs in there and agrees to share their identity.</li>
<li>Google redirects back with a short-lived <code>code</code>.</li>
<li>Your server trades the code for tokens at Google&#39;s <code>/token</code> endpoint.</li>
<li>With <strong>OpenID Connect</strong>, the answer includes an <code>id_token</code>: a JWT that says who logged in (<code>sub</code>, <code>email</code>).</li>
</ol>
<p>Two names, two jobs:</p>
<ul>
<li><strong>OAuth 2.0</strong> is about <strong>access</strong>: &quot;let this app read my calendar&quot;. It gives an <code>access_token</code> for an API.</li>
<li><strong>OpenID Connect (OIDC)</strong> is a layer on top for <strong>identity</strong>: &quot;this is Sam&quot;. It adds the <code>id_token</code>.</li>
</ul>
<p>Inside companies, the same idea is <strong>single sign-on (SSO)</strong>: employees log in once with the company&#39;s identity provider (with OIDC, or the older SAML) and get into every internal app.</p>
<p><strong>Watch out for:</strong> use the authorization code flow with <strong>PKCE</strong>, check the <code>state</code> parameter, and validate the <code>id_token</code> (signature, issuer, audience, expiry) with a library. The <a href="/blog/web/oauth2-and-openid-connect-explained/">OAuth 2.0 and OpenID Connect article</a> walks through the flow step by step.</p>
<p><strong>Use it for:</strong> social login, company SSO, and letting other apps access your users&#39; data in your API.</p>
<h2 id="5-magic-links">5. Magic Links</h2>
<p>Login without a password: the user types an email address, and gets a link.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /login/email           { email: "sam@example.com" }</span></span>
<span class="line"><span>← 200 OK                    "Check your inbox"</span></span>
<span class="line"><span></span></span>
<span class="line"><span>   (email) https://app.example.com/login?token=k9x2…</span></span>
<span class="line"><span></span></span>
<span class="line"><span>GET /login?token=k9x2…</span></span>
<span class="line"><span>← 302 Found</span></span>
<span class="line"><span>  Set-Cookie: session=…</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Clicking the link proves the user can read that inbox. The server then starts a normal session. A one-time code sent by email works the same way.</p>
<p><strong>Watch out for:</strong></p>
<ul>
<li>The token must be random, <strong>single-use</strong>, and valid for a few minutes only. Store a hash of it, not the token itself.</li>
<li>Give the same answer whether the email exists or not, so the form doesn&#39;t reveal who has an account.</li>
<li>Some email scanners open links to check them, which can use up a single-use token. A common fix: the link opens a page with a &quot;Log in&quot; button, and the token is spent on the button&#39;s request.</li>
</ul>
<p><strong>Use it for:</strong> apps people use now and then, where they&#39;d forget a password anyway. It&#39;s only as safe as the user&#39;s email account.</p>
<h2 id="6-multi-factor-authentication-mfa">6. Multi-Factor Authentication (MFA)</h2>
<p>Not a login method on its own, but a second step on top of one. A login needs two different kinds of proof:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Factor</th>
<th>Examples</th>
</tr>
</thead>
<tbody><tr>
<td>Something you know</td>
<td>A password, a PIN</td>
</tr>
<tr>
<td>Something you have</td>
<td>A phone with an authenticator app, a security key</td>
</tr>
<tr>
<td>Something you are</td>
<td>A fingerprint, a face</td>
</tr>
</tbody></table>
</div>
<p>The most common second factor is a <strong>TOTP</strong> code: a 6-digit number from an authenticator app. When the user turns on MFA, the server and the app share a secret (that&#39;s what the QR code holds). Both compute a code from the secret and the current time, and the code changes every 30 seconds. A stolen password alone is no longer enough.</p>
<p><strong>Watch out for:</strong></p>
<ul>
<li><strong>SMS codes</strong> are better than nothing, but they can be stolen through SIM swapping. Prefer an app or a security key.</li>
<li>Rate-limit code attempts: there are only a million 6-digit codes.</li>
<li>Give users <strong>recovery codes</strong> when they turn MFA on, and make account recovery as strict as the login itself. A weak &quot;forgot my phone&quot; flow undoes the whole thing.</li>
</ul>
<p><strong>Use it for:</strong> admin accounts always, and any account with money, personal data or the power to change other accounts.</p>
<h2 id="7-passkeys">7. Passkeys</h2>
<p>The newest pattern, built on the WebAuthn standard and supported by current browsers and phones. No password at all.</p>
<ol>
<li>When the user signs up, their device creates a <strong>key pair</strong> for your site. The private key stays on the device (often synced through the user&#39;s password manager or platform account). The server stores only the <strong>public key</strong>.</li>
<li>To log in, the server sends a random challenge. The user unlocks the private key with a fingerprint, face or PIN, and the device signs the challenge.</li>
<li>The server checks the signature with the public key.</li>
</ol>
<p>Why it&#39;s strong:</p>
<ul>
<li><strong>Nothing to steal on the server.</strong> A database leak gives attackers public keys, which can&#39;t be used to log in.</li>
<li><strong>Phishing-resistant.</strong> A passkey is bound to your site&#39;s domain, so a fake login page on another domain can&#39;t use it.</li>
<li><strong>Nothing to guess or reuse.</strong> There&#39;s no shared secret at all.</li>
</ul>
<p><strong>Watch out for:</strong> use a well-tested WebAuthn library on the server, and keep a recovery path (another passkey, or a strict account-recovery flow) for users who lose their device. Because the device checks a fingerprint, face or PIN before it signs, a passkey counts as two factors in one: something you have, unlocked by something you know or are.</p>
<p><strong>Use it for:</strong> any consumer or business app that can offer it, usually next to an existing login while users switch over.</p>
<h2 id="comparing-them">Comparing Them</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Pattern</th>
<th>Who it&#39;s for</th>
<th>Where the proof lives</th>
<th>Can you revoke it instantly?</th>
</tr>
</thead>
<tbody><tr>
<td>Session cookies</td>
<td>People in a browser</td>
<td>A session on the server</td>
<td>Yes</td>
</tr>
<tr>
<td>JWT tokens</td>
<td>Mobile apps, APIs, services</td>
<td>Inside the signed token</td>
<td>Not easily: keep them short</td>
</tr>
<tr>
<td>API keys</td>
<td>Scripts, backends, partners</td>
<td>A hash of the key on the server</td>
<td>Yes</td>
</tr>
<tr>
<td>OAuth and OIDC</td>
<td>People, through another provider</td>
<td>The provider, then your session or tokens</td>
<td>Through your own session</td>
</tr>
<tr>
<td>Magic links</td>
<td>People with an email address</td>
<td>A one-time token, then a session</td>
<td>Yes</td>
</tr>
<tr>
<td>MFA</td>
<td>People, as a second step</td>
<td>A shared secret or a device</td>
<td>It protects the login itself</td>
</tr>
<tr>
<td>Passkeys</td>
<td>People on a modern device</td>
<td>A private key on the user&#39;s device</td>
<td>Yes, remove the public key</td>
</tr>
</tbody></table>
</div>
<h2 id="which-one-should-you-use">Which One Should You Use?</h2>
<p>Most apps combine patterns. Some common setups:</p>
<ul>
<li><strong>A web app:</strong> session cookies, plus &quot;Log in with Google&quot; if your users have Google accounts. Offer passkeys or MFA, and require MFA for admins.</li>
<li><strong>A mobile app with an API:</strong> short-lived access tokens and refresh tokens, issued after a login through OIDC or your own login page.</li>
<li><strong>A public API for developers:</strong> API keys for server-to-server calls, OAuth when third-party apps act for your users.</li>
<li><strong>Internal company tools:</strong> SSO with the company&#39;s identity provider, so nobody has a separate password for each tool.</li>
</ul>
<p>And whatever you pick: don&#39;t write your own crypto. Use your framework&#39;s session support, a maintained JWT, OAuth or WebAuthn library, or a managed identity service.</p>
<h2 id="in-short">In Short</h2>
<ol>
<li><strong>Session cookies</strong>: a random ID in an <code>HttpOnly</code>, <code>Secure</code> cookie, data on the server. Simple, and easy to revoke.</li>
<li><strong>Tokens</strong>: a signed JWT that servers check without a lookup. Short-lived, with refresh tokens.</li>
<li><strong>API keys</strong>: for programs. Random, stored hashed, rotatable, never in frontend code.</li>
<li><strong>OAuth and OIDC</strong>: another provider logs your users in; OIDC&#39;s <code>id_token</code> says who they are.</li>
<li><strong>Magic links</strong>: a one-time link by email instead of a password.</li>
<li><strong>MFA</strong>: a second proof, like a TOTP code or a security key, on top of the password.</li>
<li><strong>Passkeys</strong>: a key pair on the user&#39;s device, with nothing to steal on the server and nothing to phish.</li>
</ol>
`,headings:[{id:`1-session-cookies`,text:`1. Session Cookies`},{id:`2-tokens-jwt`,text:`2. Tokens (JWT)`},{id:`3-api-keys`,text:`3. API Keys`},{id:`4-oauth-2-0-and-openid-connect`,text:`4. OAuth 2.0 and OpenID Connect`},{id:`5-magic-links`,text:`5. Magic Links`},{id:`6-multi-factor-authentication-mfa`,text:`6. Multi-Factor Authentication (MFA)`},{id:`7-passkeys`,text:`7. Passkeys`},{id:`comparing-them`,text:`Comparing Them`},{id:`which-one-should-you-use`,text:`Which One Should You Use?`},{id:`in-short`,text:`In Short`}],article:{urlPath:`/blog/web/authentication-patterns/`,date:`2026-12-12`}})})}));