import{j as e,t}from"./LoaderHider-Bv2I8lsq.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./LearningPathPage-B5W53wS6.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`backend`,name:`Backend Development`,description:`A step-by-step backend developer roadmap for beginners: HTTP, Linux, Git, Java, SQL databases, REST APIs with Spring Boot, login and security, tests, Docker, caching, message queues and interview questions.`,keywords:`backend developer roadmap, learn backend development, how to become a backend developer, backend roadmap for beginners, backend development for beginners, java backend developer roadmap, spring boot roadmap, backend developer skills, backend learning path, backend developer interview questions`,level:`Beginner`,added:`2027-01-01`,prerequisites:`None. You learn to program along the way, with one language, Java, from the first line of code to a tested API.`,accentClassName:`bg-teal-500`,stages:[{title:`How Servers Work, and Your Tools`,description:`A backend is a program that waits for requests and answers them. See what reaches it, then get used to the terminal and Git, which you'll use every day.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/backend/what-happens-when-you-type-a-url/`,note:`Follow one request from the browser to the server and back. The backend is the part that receives it, does the work and sends the answer.`,minutes:30,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`http-status-codes-explained`,href:`/blog/web/http-status-codes-explained/`,url:`/learning-paths/backend/http-status-codes-explained/`,note:"Every answer of your server starts with a number. `200` means it worked, `404` that nothing is there, `500` that your code broke.",minutes:25,title:`HTTP Status Codes Explained: 200, 301, 404, 500 and More`,kind:`Article`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/learning-paths/backend/linux-playground/`,note:`Most servers run Linux and have no screen or mouse. Practice moving around, reading logs and searching files in a simulated terminal.`,minutes:45,title:`Linux Terminal Playground`,kind:`Playground`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/backend/git-playground/`,note:`Commit, branch and merge in a practice repository where you can't break anything. Then save every exercise of this path with Git.`,minutes:45,title:`Git Playground`,kind:`Playground`}]},{title:`One Language: Java Basics`,description:`Pick one backend language and learn it well. This path uses Java, which many companies run on their servers. The ideas of the later stages also apply to Python, Node.js, Go or C#.`,steps:[{id:`getting-started-with-java-install-the-jdk-and-run-your-first-program`,href:`#coming-soon-getting-started-with-java-install-the-jdk-and-run-your-first-program`,url:`/learning-paths/backend/getting-started-with-java-install-the-jdk-and-run-your-first-program/`,note:`Install the JDK, write a few lines and run them from the terminal you just practiced.`,minutes:45,title:`Getting Started with Java: Install the JDK and Run Your First Program`,kind:`Coming soon`,comingSoon:!0},{id:`java-variables-types-and-operators`,href:`/blog/java/java-variables-types-and-operators/`,url:`/learning-paths/backend/java-variables-types-and-operators/`,note:"Numbers, text and true or false values. Watch out for decimals: a price stored in a `double` can be wrong by a cent.",minutes:45,title:`Java Basics: Variables, Types and Operators`,kind:`Article`},{id:`java-control-flow-if-switch-loops`,href:`/blog/java/java-control-flow-if-switch-loops/`,url:`/learning-paths/backend/java-control-flow-if-switch-loops/`,note:"Make decisions with `if` and `switch`, and repeat work with loops. Most of the rules of an application are written this way.",minutes:45,title:`Control Flow in Java: if, switch and Loops`,kind:`Article`},{id:`java-classes-and-objects`,href:`/blog/java/java-classes-and-objects/`,url:`/learning-paths/backend/java-classes-and-objects/`,note:`Describe a user or an order as a class, and keep its rules next to its data. A Java backend is made of classes that work together.`,minutes:60,title:`Classes and Objects in Java`,kind:`Article`},{id:`java-quiz`,href:`/quiz/java/`,url:`/learning-paths/backend/java-quiz/`,note:`A short check before you go on. Run the code of any question you miss, and change it until the result makes sense.`,minutes:10,title:`Java Quiz`,kind:`Quiz`}]},{title:`Java for Real Programs`,description:`Real programs handle lists of data, fail sometimes, and use code written by others. Learn these parts before you open a framework.`,steps:[{id:`java-inheritance-interfaces-polymorphism`,href:`/blog/java/java-inheritance-interfaces-polymorphism/`,url:`/learning-paths/backend/java-inheritance-interfaces-polymorphism/`,note:`An interface says what a class can do, without saying how. Spring relies on this idea everywhere, so take your time here.`,minutes:45,title:`Inheritance, Interfaces and Polymorphism in Java`,kind:`Article`},{id:`java-collections-explained`,href:`/blog/java/java-collections-explained/`,url:`/learning-paths/backend/java-collections-explained/`,note:"`List`, `Set` and `Map` hold the data you read from a database before you send it back. Learn when to pick each one.",minutes:45,title:`Java Collections Explained: List, Set, Map and Queue`,kind:`Article`},{id:`java-streams-and-lambdas-explained`,href:`/blog/java/java-streams-and-lambdas-explained/`,url:`/learning-paths/backend/java-streams-and-lambdas-explained/`,note:`Filter, sort and group a list of orders in a few lines. You'll meet lambdas again in the Spring Security setup.`,minutes:45,title:`Java Streams and Lambdas Explained With Real Examples`,kind:`Article`},{id:`java-exceptions-explained`,href:`/blog/java/java-exceptions-explained/`,url:`/learning-paths/backend/java-exceptions-explained/`,note:"A file is missing, a database doesn't answer: decide what your program does then, and never hide an error in an empty `catch`.",minutes:40,title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,kind:`Article`},{id:`how-to-read-a-stack-trace`,href:`/blog/essentials/how-to-read-a-stack-trace/`,url:`/learning-paths/backend/how-to-read-a-stack-trace/`,note:`When a server breaks, a stack trace in the logs is often your first clue. Find the line that matters in it.`,minutes:20,title:`How to Read a Stack Trace Without Panicking`,kind:`Article`},{id:`maven-and-gradle-basics`,href:`/blog/java/maven-and-gradle-basics/`,url:`/learning-paths/backend/maven-and-gradle-basics/`,note:`Add a library, run the tests and package the app with one command. Start with Maven: the projects of the next stages use it.`,minutes:35,title:`Maven and Gradle Basics for Java Projects`,kind:`Article`}]},{title:`Databases and SQL`,description:`Your program forgets everything when it stops. A database keeps the data, and SQL is how you ask for it.`,steps:[{id:`sql-playground`,href:`/playgrounds/sql/`,url:`/learning-paths/backend/sql-playground/`,note:"Write real queries on a small shop's database, in your browser. Do the exercises from the first `SELECT` to `GROUP BY` and `UPDATE`.",minutes:60,title:`SQL Playground`,kind:`Playground`},{id:`sql-joins-explained`,href:`/blog/databases/sql-joins-explained/`,url:`/learning-paths/backend/sql-joins-explained/`,note:"Customers are in one table and their orders in another. A join puts them side by side, and a `LEFT JOIN` also keeps the customers with no order.",minutes:30,title:`SQL Joins Explained With One Small Example`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/backend/database-indexes-explained/`,note:"A slow endpoint is often a query that reads the whole table. Learn to see it with `EXPLAIN`, and to fix it with the right index.",minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`sql-transactions-and-acid-explained`,href:`#coming-soon-sql-transactions-and-acid-explained`,url:`/learning-paths/backend/sql-transactions-and-acid-explained/`,note:`Take money from one account and add it to another: both changes must happen, or neither. That's what a transaction is for.`,minutes:25,title:`SQL Transactions and ACID, Explained`,kind:`Coming soon`,comingSoon:!0},{id:`jdbc-and-jpa-basics`,href:`/blog/java/jdbc-and-jpa-basics/`,url:`/learning-paths/backend/jdbc-and-jpa-basics/`,note:"Call the database from Java, first with plain SQL, then with objects. Passing values with a `PreparedStatement` also protects you from SQL injection.",minutes:50,title:`JDBC and JPA Basics: How Java Talks to a Database`,kind:`Article`},{id:`sql-quiz`,href:`/quiz/sql/`,url:`/learning-paths/backend/sql-quiz/`,note:"Joins, `NULL` and indexes. Try the questions you miss in the SQL playground.",minutes:10,title:`SQL Quiz`,kind:`Quiz`}]},{title:`A REST API with Spring Boot`,description:`Put it together: a server that receives requests, applies your rules, stores the data and answers in JSON.`,steps:[{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/backend/rest-api-design-best-practices/`,note:`Choose the URLs, the methods and one error format before you write code. They're hard to change once other apps use your API.`,minutes:30,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`},{id:`spring-dependency-injection-explained`,href:`/blog/java/spring-dependency-injection-explained/`,url:`/learning-paths/backend/spring-dependency-injection-explained/`,note:`Spring creates your objects and connects them for you. Without this idea, a Spring project looks like magic.`,minutes:35,title:`Dependency Injection in Spring, Explained`,kind:`Article`},{id:`build-a-rest-api-with-spring-boot`,href:`/blog/java/build-a-rest-api-with-spring-boot/`,url:`/learning-paths/backend/build-a-rest-api-with-spring-boot/`,note:`The main project of this path: an API that manages books. Type the code yourself, then add a feature that isn't in the article.`,minutes:120,title:`Build a REST API With Spring Boot, Step by Step`,kind:`Article`},{id:`layered-architecture-explained`,href:`/blog/architecture/layered-architecture-explained/`,url:`/learning-paths/backend/layered-architecture-explained/`,note:`Your project has a controller, a service and a repository. See what belongs in each one, so the code stays easy to change.`,minutes:30,title:`Layered Architecture Explained: Controller, Service, Repository`,kind:`Article`},{id:`unit-testing-java-with-junit`,href:`/blog/java/unit-testing-java-with-junit/`,url:`/learning-paths/backend/unit-testing-java-with-junit/`,note:`Test the rules of your service: a normal case, a limit and an error. You can then change the code without fear.`,minutes:50,title:`Unit Testing in Java With JUnit: A Beginner's Guide`,kind:`Article`},{id:`rest-api-quiz`,href:`/quiz/rest-api/`,url:`/learning-paths/backend/rest-api-quiz/`,note:"`PUT` or `PATCH`, `401` or `403`, and how to split a long list into pages. These questions also come up in interviews.",minutes:10,title:`REST API Quiz`,kind:`Quiz`}]},{title:`Login and Security`,description:`Anyone can send a request to a public API. Know who is calling, decide what they may do, and protect their data.`,steps:[{id:`hashing-vs-encryption-vs-encoding`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,url:`/learning-paths/backend/hashing-vs-encryption-vs-encoding/`,note:`Store a slow, salted hash of each password, never the password itself. If your database leaks, it makes the passwords much harder to recover.`,minutes:30,title:`Hashing vs Encryption vs Encoding, Explained Simply`,kind:`Article`},{id:`authentication-patterns`,href:`/blog/web/authentication-patterns/`,url:`/learning-paths/backend/authentication-patterns/`,note:`Session cookies, tokens, API keys, sign-in with Google: see what each one is good for before you choose.`,minutes:40,title:`7 Authentication Patterns Every Developer Should Know`,kind:`Article`},{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/learning-paths/backend/jwt-explained/`,note:`Many APIs use signed tokens. Learn what the server must check, and why anyone can read what's inside.`,minutes:35,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,kind:`Article`},{id:`securing-a-spring-boot-api`,href:`/blog/java/securing-a-spring-boot-api/`,url:`/learning-paths/backend/securing-a-spring-boot-api/`,note:"Add a login and roles to your book API, then write tests that prove a stranger gets `401` and a user without the right role gets `403`.",minutes:60,title:`Securing a Spring Boot API: Authentication Basics`,kind:`Article`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/backend/gitleaks-explained/`,note:`A database password pushed to Git stays in its history, even after you delete the line. Find leaks before they leave your computer.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`}]},{title:`Ship It and Handle More Traffic`,description:`Run your API on a server the same way as on your laptop. Then learn the two tools most backends add when they grow: a cache and a queue.`,steps:[{id:`docker-playground`,href:`/playgrounds/docker/`,url:`/learning-paths/backend/docker-playground/`,note:`Build an image, run a container and read its logs in a simulated terminal, with nothing to install.`,minutes:45,title:`Docker Playground`,kind:`Playground`},{id:`dockerize-a-spring-boot-app`,href:`/blog/java/dockerize-a-spring-boot-app/`,url:`/learning-paths/backend/dockerize-a-spring-boot-app/`,note:`Package your API in an image, and start it next to PostgreSQL with one command.`,minutes:60,title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,kind:`Article`},{id:`github-actions-explained-workflows-jobs-caches-and-secrets`,href:`#coming-soon-github-actions-explained-workflows-jobs-caches-and-secrets`,url:`/learning-paths/backend/github-actions-explained-workflows-jobs-caches-and-secrets/`,note:`Run your tests on each push, and build the image only when they pass.`,minutes:45,title:`GitHub Actions Explained: Workflows, Jobs, Caches and Secrets`,kind:`Coming soon`,comingSoon:!0},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/backend/caching-without-stale-data/`,note:`Keep the answers people ask for most in Redis, and the database has less work. The hard part is to refresh them when the data changes.`,minutes:40,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/backend/message-queues-explained/`,note:`Sending an email or making a PDF can wait. Put the job in a queue and answer the user right away.`,minutes:30,title:`Message Queues and Event Streaming Explained`,kind:`Article`}]},{title:`Get Ready for Interviews`,description:`Backend interviews mix your language, databases and the design of a whole system. Answer out loud before you read each answer.`,steps:[{id:`java-interview-questions`,href:`/interview/java/`,url:`/learning-paths/backend/java-interview-questions/`,note:`Start with the junior questions. Collections, equality and exceptions come up again and again.`,minutes:60,title:`Java interview questions`,kind:`Interview questions`},{id:`spring-interview-questions`,href:`/interview/spring/`,url:`/learning-paths/backend/spring-interview-questions/`,note:`Beans, transactions and JPA. Use your book API as the example in your answers.`,minutes:60,title:`Spring interview questions`,kind:`Interview questions`},{id:`sql-interview-questions`,href:`/interview/sql/`,url:`/learning-paths/backend/sql-interview-questions/`,note:`You're often asked to write a query live. Practice joins and grouping until you can do them without notes.`,minutes:60,title:`SQL interview questions`,kind:`Interview questions`},{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/backend/how-to-approach-a-system-design-interview/`,note:`A plan to follow when the question is as wide as "design a chat app": requirements first, boxes and arrows later.`,minutes:30,title:`How to Approach a System Design Interview`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/backend/idempotent-order-api/`,note:`A customer clicks "Pay" twice. Make sure you create one order only: a very common backend problem, in real jobs and in interviews.`,minutes:45,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`}]}]},stepId:`jwt-explained`,html:`<p>You log in to an app, and every request after that carries a header like this:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0MiIsIm5hbWUiOiJBZGEiLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3OTYwODMyMDAsImV4cCI6MTc5NjA4NDEwMH0.fhxvWk-bJyHw_H62ZAv4wwYoMks7Z7WAvv42GO6YTIk</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>That long string is a <strong>JWT</strong> (JSON Web Token, said &quot;jot&quot;). It tells the server who you are, and the server can trust it without looking anything up. Here&#39;s how that works, and where it goes wrong.</p>
<h2 id="the-three-parts">The Three Parts</h2>
<p>A JWT is three Base64URL strings joined by dots: <code>header.payload.signature</code>. Decode the first two and you get plain JSON. Paste the token above into the <a href="/tools/jwt-decoder/">JWT decoder</a> to see it.</p>
<p><strong>Header</strong>: how the token is signed.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{ </span><span style="color:#116329;--shiki-dark:#7EE787">"alg"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"HS256"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"typ"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"JWT"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Payload</strong>: the <strong>claims</strong>, the facts the token states.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "sub"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "name"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Ada"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "role"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "iat"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796083200</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "exp"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796084100</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Signature</strong>: the header and payload, signed with a key only the issuer has. For <code>HS256</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>HMACSHA256(base64url(header) + "." + base64url(payload), secret)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The most important thing to know: <strong>the payload is encoded, not encrypted.</strong> Anyone holding the token can read it. Never put passwords, card numbers or other secrets in a JWT. The signature doesn&#39;t hide anything: it proves nobody changed it.</p>
<h2 id="standard-claims">Standard Claims</h2>
<p>The JWT standard (RFC 7519) reserves a few short claim names. Most libraries check some of them for you, if you set them up.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Claim</th>
<th>Name</th>
<th>Means</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>iss</code></td>
<td>Issuer</td>
<td>Who created the token</td>
<td><code>https://auth.example.com</code></td>
</tr>
<tr>
<td><code>sub</code></td>
<td>Subject</td>
<td>Who the token is about, usually a user ID</td>
<td><code>42</code></td>
</tr>
<tr>
<td><code>aud</code></td>
<td>Audience</td>
<td>Which API the token is meant for</td>
<td><code>orders-api</code></td>
</tr>
<tr>
<td><code>exp</code></td>
<td>Expiration</td>
<td>Reject after this time (seconds since 1970)</td>
<td><code>1796084100</code></td>
</tr>
<tr>
<td><code>iat</code></td>
<td>Issued at</td>
<td>When it was created</td>
<td><code>1796083200</code></td>
</tr>
<tr>
<td><code>nbf</code></td>
<td>Not before</td>
<td>Reject before this time</td>
<td><code>1796083200</code></td>
</tr>
<tr>
<td><code>jti</code></td>
<td>JWT ID</td>
<td>A unique ID, handy for blocklists</td>
<td><code>a1b2c3</code></td>
</tr>
</tbody></table>
</div>
<p>Everything else, like <code>role</code> or <code>name</code>, is a custom claim. Keep them few: the token travels with every request.</p>
<h2 id="how-the-server-checks-a-token">How the Server Checks a Token</h2>
<p>When a request arrives with <code>Authorization: Bearer &lt;token&gt;</code>, the server:</p>
<ol>
<li>Splits the token into its three parts.</li>
<li>Recomputes the signature with the key it trusts, using the algorithm <strong>it expects</strong>, not whatever the header says.</li>
<li>Rejects the token if the signatures don&#39;t match.</li>
<li>Checks <code>exp</code> (and <code>nbf</code>), allowing a few seconds of clock skew.</li>
<li>Checks <code>iss</code> and <code>aud</code>, so a token made for another app or API is refused.</li>
<li>Only then reads <code>sub</code> and <code>role</code> to decide what the caller may do.</li>
</ol>
<p>No database call, no shared session store. That&#39;s the whole appeal: any server that has the key can check any token on its own.</p>
<h2 id="hs256-vs-rs256">HS256 vs RS256</h2>
<p>The algorithm decides who can <strong>create</strong> tokens and who can <strong>check</strong> them.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Algorithm</th>
<th>Key</th>
<th>Who can sign</th>
<th>Who can verify</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td><code>HS256</code></td>
<td>One shared secret</td>
<td>Anyone with secret</td>
<td>Anyone with secret</td>
<td>One service that issues and checks tokens</td>
</tr>
<tr>
<td><code>RS256</code> / <code>ES256</code></td>
<td>Private key + public key</td>
<td>Only the private key</td>
<td>Anyone with the public key</td>
<td>An auth server and many APIs</td>
</tr>
</tbody></table>
</div>
<p>With <code>HS256</code>, every service that checks tokens could also forge them. With <code>RS256</code> or <code>ES256</code>, the auth server keeps the private key, and APIs download the public keys from a <strong>JWKS</strong> URL (like <code>https://auth.example.com/.well-known/jwks.json</code>). The header&#39;s <code>kid</code> says which key signed the token, so keys can be rotated. Identity providers like Keycloak, Auth0 and Okta work this way.</p>
<p>If you use <code>HS256</code>, the secret must be long and random, at least 256 bits. A short secret like <code>secret123</code> can be brute-forced offline from a single token.</p>
<h2 id="signing-and-checking-in-code">Signing and Checking in Code</h2>
<p>In Java with <strong>jjwt 0.12</strong>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">SecretKey</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> key</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Jwts.SIG.HS256.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">key</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">build</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// in real apps, load it from config</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> token</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Jwts.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">builder</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">issuer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">subject</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">audience</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orders-api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">and</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">claim</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"role"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">issuedAt</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Date</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">())</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">expiration</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Date</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(System.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">currentTimeMillis</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 15</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> *</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 60</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> *</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1000</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">))</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">signWith</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">compact</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">Claims</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> claims</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Jwts.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">parser</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">verifyWith</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">requireIssuer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">requireAudience</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orders-api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">build</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">parseSignedClaims</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(token) </span><span style="color:#6E7781;--shiki-dark:#8B949E">// throws if the signature or exp is wrong</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getPayload</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> userId</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> claims.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getSubject</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>In Node.js with <strong>jsonwebtoken</strong>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> jwt </span><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "jsonwebtoken"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> token</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> jwt.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">sign</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ role: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }, process.env.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">JWT_SECRET</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  algorithm: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"HS256"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  subject: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  audience: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orders-api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  issuer: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  expiresIn: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"15m"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> claims</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> jwt.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">verify</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(token, process.env.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">JWT_SECRET</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  algorithms: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"HS256"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">], </span><span style="color:#6E7781;--shiki-dark:#8B949E">// never trust the header's alg</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  audience: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orders-api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  issuer: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>In Spring Boot, you usually don&#39;t write any of this. Let an identity provider issue tokens, and check them as an OAuth2 resource server, as shown in <a href="/blog/java/securing-a-spring-boot-api/">Securing a Spring Boot API</a>.</p>
<h2 id="access-tokens-and-refresh-tokens">Access Tokens and Refresh Tokens</h2>
<p>A JWT can&#39;t be taken back once it&#39;s issued: it stays valid until <code>exp</code>. So keep it short-lived, and pair it with a second token:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Token</th>
<th>Lives</th>
<th>Sent to</th>
<th>Stored</th>
<th>Used for</th>
</tr>
</thead>
<tbody><tr>
<td>Access token</td>
<td>5 to 15 min</td>
<td>Every API call</td>
<td>Memory, or a cookie</td>
<td>Proving who you are</td>
</tr>
<tr>
<td>Refresh token</td>
<td>Days or weeks</td>
<td>Only the auth server</td>
<td><code>HttpOnly</code> cookie</td>
<td>Getting a new access token</td>
</tr>
</tbody></table>
</div>
<p>The flow:</p>
<ol>
<li>The user logs in and gets both tokens.</li>
<li>The app calls APIs with the access token.</li>
<li>When an API answers <code>401</code> because the token expired, the app calls <code>/token/refresh</code> with the refresh token and gets a new access token.</li>
<li>On logout or a stolen account, the server deletes the refresh token. The access token still works for at most a few minutes.</li>
</ol>
<p>Most auth servers also <strong>rotate</strong> refresh tokens: each refresh returns a new one and invalidates the old one. If an old refresh token is used again, someone copied it, and the server can end the whole session.</p>
<h2 id="where-to-store-a-jwt-in-the-browser">Where to Store a JWT in the Browser</h2>
<p>There&#39;s no perfect answer, only trade-offs.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Where</th>
<th>XSS can steal it?</th>
<th>CSRF risk?</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><code>localStorage</code></td>
<td>Yes</td>
<td>No</td>
<td>Simple, but any injected script can read it</td>
</tr>
<tr>
<td>JavaScript memory</td>
<td>Harder</td>
<td>No</td>
<td>Lost on page reload, so pair with a refresh cookie</td>
</tr>
<tr>
<td><code>HttpOnly</code> <code>Secure</code> cookie</td>
<td>No</td>
<td>Yes, unless <code>SameSite</code></td>
<td>Use <code>SameSite=Lax</code> or <code>Strict</code>, or a CSRF token</td>
</tr>
</tbody></table>
</div>
<p>A common setup for single-page apps: the refresh token in an <code>HttpOnly; Secure; SameSite=Strict</code> cookie scoped to the refresh path, and the access token in memory. Another popular choice is the <strong>backend-for-frontend</strong> pattern: the browser only has a normal session cookie, and a small server keeps the tokens and calls the APIs.</p>
<p>Remember that if an attacker can run JavaScript on your page (XSS), they can make requests as the user wherever the token lives. Fixing XSS matters more than picking the storage.</p>
<h2 id="jwt-vs-session-cookies">JWT vs Session Cookies</h2>
<p>A classic session stores the user&#39;s state on the server and gives the browser a random ID in a cookie. A JWT puts the state inside the token.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Session cookie</th>
<th>JWT</th>
</tr>
</thead>
<tbody><tr>
<td>Where is the user&#39;s state?</td>
<td>Server (memory, Redis, database)</td>
<td>In the token</td>
</tr>
<tr>
<td>Lookup on each request?</td>
<td>Yes, by session ID</td>
<td>No, just a signature check</td>
</tr>
<tr>
<td>Log out a user right now?</td>
<td>Delete the session</td>
<td>Hard: wait for <code>exp</code>, or keep a blocklist</td>
</tr>
<tr>
<td>Size of each request</td>
<td>~40 bytes</td>
<td>Often 500 bytes to 1 KB+</td>
</tr>
<tr>
<td>Several services or APIs</td>
<td>They need the shared session store</td>
<td>Each one checks the token on its own</td>
</tr>
<tr>
<td>Data gets stale?</td>
<td>No, read fresh each time</td>
<td>Yes, a role change shows up on next token</td>
</tr>
</tbody></table>
</div>
<p>Rule of thumb: for one web app with its own back end, plain session cookies are simpler and safer. JWTs shine when <strong>several services</strong> or <strong>third-party APIs</strong> must trust the same login, or with mobile apps and OAuth2 / OpenID Connect providers.</p>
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
<td>Accepting <code>&quot;alg&quot;: &quot;none&quot;</code></td>
<td>Attacker removes the signature, token is accepted</td>
<td>Fix the allowed algorithms on the server</td>
</tr>
<tr>
<td>Letting the header pick the algorithm</td>
<td>An RS256 public key is used as an HS256 secret to forge tokens</td>
<td>Same: one expected algorithm per key</td>
</tr>
<tr>
<td>Decoding instead of verifying</td>
<td><code>jwt.decode()</code> reads any token, even a forged one</td>
<td>Always call the verify method</td>
</tr>
<tr>
<td>Not checking <code>aud</code> or <code>iss</code></td>
<td>A token for another API works on yours</td>
<td>Require both</td>
</tr>
<tr>
<td>Access tokens that live for days</td>
<td>A stolen token stays useful for days</td>
<td>5 to 15 minutes, plus refresh tokens</td>
</tr>
<tr>
<td>Secrets or personal data in the payload</td>
<td>Anyone with the token can read it</td>
<td>Only IDs and roles; encrypt (JWE) if you really must</td>
</tr>
<tr>
<td>Weak <code>HS256</code> secret</td>
<td>Secret cracked offline, attacker signs any token</td>
<td>256-bit random secret, or RS256/ES256</td>
</tr>
<tr>
<td>Tokens in URLs</td>
<td>They end up in logs, history and <code>Referer</code> headers</td>
<td>Send them in the <code>Authorization</code> header</td>
</tr>
</tbody></table>
</div>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A JWT is <code>header.payload.signature</code>, Base64URL-encoded. The payload is readable by anyone; the signature only proves it wasn&#39;t changed.</li>
<li>The server checks the signature with a fixed algorithm and key, then <code>exp</code>, <code>iss</code> and <code>aud</code>, without any database lookup.</li>
<li>Use <code>HS256</code> with a long random secret when one service signs and checks; use <code>RS256</code> or <code>ES256</code> with a JWKS URL when many services check.</li>
<li>Keep access tokens short-lived and use rotating refresh tokens, because a JWT can&#39;t be revoked before it expires.</li>
<li>In browsers, prefer <code>HttpOnly</code>, <code>Secure</code>, <code>SameSite</code> cookies or a backend-for-frontend over <code>localStorage</code>, and fix XSS first.</li>
<li>For a single app with its own back end, session cookies are often the simpler choice.</li>
</ol>
`,headings:[{id:`the-three-parts`,text:`The Three Parts`},{id:`standard-claims`,text:`Standard Claims`},{id:`how-the-server-checks-a-token`,text:`How the Server Checks a Token`},{id:`hs256-vs-rs256`,text:`HS256 vs RS256`},{id:`signing-and-checking-in-code`,text:`Signing and Checking in Code`},{id:`access-tokens-and-refresh-tokens`,text:`Access Tokens and Refresh Tokens`},{id:`where-to-store-a-jwt-in-the-browser`,text:`Where to Store a JWT in the Browser`},{id:`jwt-vs-session-cookies`,text:`JWT vs Session Cookies`},{id:`common-mistakes`,text:`Common Mistakes`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/web/jwt-explained/`,date:`2026-12-01`}})})}));