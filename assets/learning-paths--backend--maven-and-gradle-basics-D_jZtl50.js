import{j as e,t}from"./LoaderHider-iuDbayVh.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-BJAj3ykG.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`backend`,name:`Backend Development`,description:`A step-by-step backend developer roadmap for beginners: HTTP, Linux, Git, Java, SQL databases, REST APIs with Spring Boot, login and security, tests, Docker, caching, message queues and interview questions.`,keywords:`backend developer roadmap, learn backend development, how to become a backend developer, backend roadmap for beginners, backend development for beginners, java backend developer roadmap, spring boot roadmap, backend developer skills, backend learning path, backend developer interview questions`,level:`Beginner`,added:`2027-01-01`,prerequisites:`None. You learn to program along the way, with one language, Java, from the first line of code to a tested API.`,accentClassName:`bg-teal-500`,stages:[{title:`How Servers Work, and Your Tools`,description:`A backend is a program that waits for requests and answers them. See what reaches it, then get used to the terminal and Git, which you'll use every day.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/learning-paths/backend/what-happens-when-you-type-a-url/`,note:`Follow one request from the browser to the server and back. The backend is the part that receives it, does the work and sends the answer.`,minutes:30,title:`What Happens When You Type a URL and Press Enter`,kind:`Article`},{id:`http-status-codes-explained`,href:`/blog/web/http-status-codes-explained/`,url:`/learning-paths/backend/http-status-codes-explained/`,note:"Every answer of your server starts with a number. `200` means it worked, `404` that nothing is there, `500` that your code broke.",minutes:25,title:`HTTP Status Codes Explained: 200, 301, 404, 500 and More`,kind:`Article`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/learning-paths/backend/linux-playground/`,note:`Most servers run Linux and have no screen or mouse. Practice moving around, reading logs and searching files in a simulated terminal.`,minutes:45,title:`Linux Terminal Playground`,kind:`Playground`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/backend/git-playground/`,note:`Commit, branch and merge in a practice repository where you can't break anything. Then save every exercise of this path with Git.`,minutes:45,title:`Git Playground`,kind:`Playground`}]},{title:`One Language: Java Basics`,description:`Pick one backend language and learn it well. This path uses Java, which many companies run on their servers. The ideas of the later stages also apply to Python, Node.js, Go or C#.`,steps:[{id:`getting-started-with-java-install-the-jdk-and-run-your-first-program`,href:`#coming-soon-getting-started-with-java-install-the-jdk-and-run-your-first-program`,url:`/learning-paths/backend/getting-started-with-java-install-the-jdk-and-run-your-first-program/`,note:`Install the JDK, write a few lines and run them from the terminal you just practiced.`,minutes:45,title:`Getting Started with Java: Install the JDK and Run Your First Program`,kind:`Coming soon`,comingSoon:!0},{id:`java-variables-types-and-operators`,href:`/blog/java/java-variables-types-and-operators/`,url:`/learning-paths/backend/java-variables-types-and-operators/`,note:"Numbers, text and true or false values. Watch out for decimals: a price stored in a `double` can be wrong by a cent.",minutes:45,title:`Java Basics: Variables, Types and Operators`,kind:`Article`},{id:`java-control-flow-if-switch-loops`,href:`/blog/java/java-control-flow-if-switch-loops/`,url:`/learning-paths/backend/java-control-flow-if-switch-loops/`,note:"Make decisions with `if` and `switch`, and repeat work with loops. Most of the rules of an application are written this way.",minutes:45,title:`Control Flow in Java: if, switch and Loops`,kind:`Article`},{id:`java-classes-and-objects`,href:`/blog/java/java-classes-and-objects/`,url:`/learning-paths/backend/java-classes-and-objects/`,note:`Describe a user or an order as a class, and keep its rules next to its data. A Java backend is made of classes that work together.`,minutes:60,title:`Classes and Objects in Java`,kind:`Article`},{id:`java-quiz`,href:`/quiz/java/`,url:`/learning-paths/backend/java-quiz/`,note:`A short check before you go on. Run the code of any question you miss, and change it until the result makes sense.`,minutes:10,title:`Java Quiz`,kind:`Quiz`}]},{title:`Java for Real Programs`,description:`Real programs handle lists of data, fail sometimes, and use code written by others. Learn these parts before you open a framework.`,steps:[{id:`java-inheritance-interfaces-polymorphism`,href:`/blog/java/java-inheritance-interfaces-polymorphism/`,url:`/learning-paths/backend/java-inheritance-interfaces-polymorphism/`,note:`An interface says what a class can do, without saying how. Spring relies on this idea everywhere, so take your time here.`,minutes:45,title:`Inheritance, Interfaces and Polymorphism in Java`,kind:`Article`},{id:`java-collections-explained`,href:`/blog/java/java-collections-explained/`,url:`/learning-paths/backend/java-collections-explained/`,note:"`List`, `Set` and `Map` hold the data you read from a database before you send it back. Learn when to pick each one.",minutes:45,title:`Java Collections Explained: List, Set, Map and Queue`,kind:`Article`},{id:`java-streams-and-lambdas-explained`,href:`/blog/java/java-streams-and-lambdas-explained/`,url:`/learning-paths/backend/java-streams-and-lambdas-explained/`,note:`Filter, sort and group a list of orders in a few lines. You'll meet lambdas again in the Spring Security setup.`,minutes:45,title:`Java Streams and Lambdas Explained With Real Examples`,kind:`Article`},{id:`java-exceptions-explained`,href:`/blog/java/java-exceptions-explained/`,url:`/learning-paths/backend/java-exceptions-explained/`,note:"A file is missing, a database doesn't answer: decide what your program does then, and never hide an error in an empty `catch`.",minutes:40,title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,kind:`Article`},{id:`how-to-read-a-stack-trace`,href:`/blog/essentials/how-to-read-a-stack-trace/`,url:`/learning-paths/backend/how-to-read-a-stack-trace/`,note:`When a server breaks, a stack trace in the logs is often your first clue. Find the line that matters in it.`,minutes:20,title:`How to Read a Stack Trace Without Panicking`,kind:`Article`},{id:`maven-and-gradle-basics`,href:`/blog/java/maven-and-gradle-basics/`,url:`/learning-paths/backend/maven-and-gradle-basics/`,note:`Add a library, run the tests and package the app with one command. Start with Maven: the projects of the next stages use it.`,minutes:35,title:`Maven and Gradle Basics for Java Projects`,kind:`Article`}]},{title:`Databases and SQL`,description:`Your program forgets everything when it stops. A database keeps the data, and SQL is how you ask for it.`,steps:[{id:`sql-playground`,href:`/playgrounds/sql/`,url:`/learning-paths/backend/sql-playground/`,note:"Write real queries on a small shop's database, in your browser. Do the exercises from the first `SELECT` to `GROUP BY` and `UPDATE`.",minutes:60,title:`SQL Playground`,kind:`Playground`},{id:`sql-joins-explained`,href:`/blog/databases/sql-joins-explained/`,url:`/learning-paths/backend/sql-joins-explained/`,note:"Customers are in one table and their orders in another. A join puts them side by side, and a `LEFT JOIN` also keeps the customers with no order.",minutes:30,title:`SQL Joins Explained With One Small Example`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/backend/database-indexes-explained/`,note:"A slow endpoint is often a query that reads the whole table. Learn to see it with `EXPLAIN`, and to fix it with the right index.",minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`sql-transactions-and-acid-explained`,href:`#coming-soon-sql-transactions-and-acid-explained`,url:`/learning-paths/backend/sql-transactions-and-acid-explained/`,note:`Take money from one account and add it to another: both changes must happen, or neither. That's what a transaction is for.`,minutes:25,title:`SQL Transactions and ACID, Explained`,kind:`Coming soon`,comingSoon:!0},{id:`jdbc-and-jpa-basics`,href:`/blog/java/jdbc-and-jpa-basics/`,url:`/learning-paths/backend/jdbc-and-jpa-basics/`,note:"Call the database from Java, first with plain SQL, then with objects. Passing values with a `PreparedStatement` also protects you from SQL injection.",minutes:50,title:`JDBC and JPA Basics: How Java Talks to a Database`,kind:`Article`},{id:`sql-quiz`,href:`/quiz/sql/`,url:`/learning-paths/backend/sql-quiz/`,note:"Joins, `NULL` and indexes. Try the questions you miss in the SQL playground.",minutes:10,title:`SQL Quiz`,kind:`Quiz`}]},{title:`A REST API with Spring Boot`,description:`Put it together: a server that receives requests, applies your rules, stores the data and answers in JSON.`,steps:[{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/backend/rest-api-design-best-practices/`,note:`Choose the URLs, the methods and one error format before you write code. They're hard to change once other apps use your API.`,minutes:30,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`},{id:`spring-dependency-injection-explained`,href:`/blog/java/spring-dependency-injection-explained/`,url:`/learning-paths/backend/spring-dependency-injection-explained/`,note:`Spring creates your objects and connects them for you. Without this idea, a Spring project looks like magic.`,minutes:35,title:`Dependency Injection in Spring, Explained`,kind:`Article`},{id:`build-a-rest-api-with-spring-boot`,href:`/blog/java/build-a-rest-api-with-spring-boot/`,url:`/learning-paths/backend/build-a-rest-api-with-spring-boot/`,note:`The main project of this path: an API that manages books. Type the code yourself, then add a feature that isn't in the article.`,minutes:120,title:`Build a REST API With Spring Boot, Step by Step`,kind:`Article`},{id:`layered-architecture-explained`,href:`/blog/architecture/layered-architecture-explained/`,url:`/learning-paths/backend/layered-architecture-explained/`,note:`Your project has a controller, a service and a repository. See what belongs in each one, so the code stays easy to change.`,minutes:30,title:`Layered Architecture Explained: Controller, Service, Repository`,kind:`Article`},{id:`unit-testing-java-with-junit`,href:`/blog/java/unit-testing-java-with-junit/`,url:`/learning-paths/backend/unit-testing-java-with-junit/`,note:`Test the rules of your service: a normal case, a limit and an error. You can then change the code without fear.`,minutes:50,title:`Unit Testing in Java With JUnit: A Beginner's Guide`,kind:`Article`},{id:`rest-api-quiz`,href:`/quiz/rest-api/`,url:`/learning-paths/backend/rest-api-quiz/`,note:"`PUT` or `PATCH`, `401` or `403`, and how to split a long list into pages. These questions also come up in interviews.",minutes:10,title:`REST API Quiz`,kind:`Quiz`}]},{title:`Login and Security`,description:`Anyone can send a request to a public API. Know who is calling, decide what they may do, and protect their data.`,steps:[{id:`hashing-vs-encryption-vs-encoding`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,url:`/learning-paths/backend/hashing-vs-encryption-vs-encoding/`,note:`Store a slow, salted hash of each password, never the password itself. If your database leaks, it makes the passwords much harder to recover.`,minutes:30,title:`Hashing vs Encryption vs Encoding, Explained Simply`,kind:`Article`},{id:`authentication-patterns`,href:`/blog/web/authentication-patterns/`,url:`/learning-paths/backend/authentication-patterns/`,note:`Session cookies, tokens, API keys, sign-in with Google: see what each one is good for before you choose.`,minutes:40,title:`7 Authentication Patterns Every Developer Should Know`,kind:`Article`},{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/learning-paths/backend/jwt-explained/`,note:`Many APIs use signed tokens. Learn what the server must check, and why anyone can read what's inside.`,minutes:35,title:`JWT Explained: How JSON Web Tokens Work, and When Not to Use Them`,kind:`Article`},{id:`securing-a-spring-boot-api`,href:`/blog/java/securing-a-spring-boot-api/`,url:`/learning-paths/backend/securing-a-spring-boot-api/`,note:"Add a login and roles to your book API, then write tests that prove a stranger gets `401` and a user without the right role gets `403`.",minutes:60,title:`Securing a Spring Boot API: Authentication Basics`,kind:`Article`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/backend/gitleaks-explained/`,note:`A database password pushed to Git stays in its history, even after you delete the line. Find leaks before they leave your computer.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`}]},{title:`Ship It and Handle More Traffic`,description:`Run your API on a server the same way as on your laptop. Then learn the two tools most backends add when they grow: a cache and a queue.`,steps:[{id:`docker-playground`,href:`/playgrounds/docker/`,url:`/learning-paths/backend/docker-playground/`,note:`Build an image, run a container and read its logs in a simulated terminal, with nothing to install.`,minutes:45,title:`Docker Playground`,kind:`Playground`},{id:`dockerize-a-spring-boot-app`,href:`/blog/java/dockerize-a-spring-boot-app/`,url:`/learning-paths/backend/dockerize-a-spring-boot-app/`,note:`Package your API in an image, and start it next to PostgreSQL with one command.`,minutes:60,title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,kind:`Article`},{id:`github-actions-explained-workflows-jobs-caches-and-secrets`,href:`#coming-soon-github-actions-explained-workflows-jobs-caches-and-secrets`,url:`/learning-paths/backend/github-actions-explained-workflows-jobs-caches-and-secrets/`,note:`Run your tests on each push, and build the image only when they pass.`,minutes:45,title:`GitHub Actions Explained: Workflows, Jobs, Caches and Secrets`,kind:`Coming soon`,comingSoon:!0},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/backend/caching-without-stale-data/`,note:`Keep the answers people ask for most in Redis, and the database has less work. The hard part is to refresh them when the data changes.`,minutes:40,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/backend/message-queues-explained/`,note:`Sending an email or making a PDF can wait. Put the job in a queue and answer the user right away.`,minutes:30,title:`Message Queues and Event Streaming Explained`,kind:`Article`}]},{title:`Get Ready for Interviews`,description:`Backend interviews mix your language, databases and the design of a whole system. Answer out loud before you read each answer.`,steps:[{id:`java-interview-questions`,href:`/interview/java/`,url:`/learning-paths/backend/java-interview-questions/`,note:`Start with the junior questions. Collections, equality and exceptions come up again and again.`,minutes:60,title:`Java interview questions`,kind:`Interview questions`},{id:`spring-interview-questions`,href:`/interview/spring/`,url:`/learning-paths/backend/spring-interview-questions/`,note:`Beans, transactions and JPA. Use your book API as the example in your answers.`,minutes:60,title:`Spring interview questions`,kind:`Interview questions`},{id:`sql-interview-questions`,href:`/interview/sql/`,url:`/learning-paths/backend/sql-interview-questions/`,note:`You're often asked to write a query live. Practice joins and grouping until you can do them without notes.`,minutes:60,title:`SQL interview questions`,kind:`Interview questions`},{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/backend/how-to-approach-a-system-design-interview/`,note:`A plan to follow when the question is as wide as "design a chat app": requirements first, boxes and arrows later.`,minutes:30,title:`How to Approach a System Design Interview`,kind:`Article`},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/backend/idempotent-order-api/`,note:`A customer clicks "Pay" twice. Make sure you create one order only: a very common backend problem, in real jobs and in interviews.`,minutes:45,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`}]}]},stepId:`maven-and-gradle-basics`,html:`<p>Compiling one Java file with <code>javac</code> is easy. A real project has hundreds of files, dozens of libraries, tests, and a JAR to produce. A <strong>build tool</strong> does all of that with one command, the same way on every machine. In Java, that&#39;s almost always Maven or Gradle.</p>
<h2 id="what-a-build-tool-does">What a Build Tool Does</h2>
<ul>
<li><strong>Downloads libraries</strong> (dependencies) and the libraries they need, from Maven Central.</li>
<li><strong>Compiles</strong> your code and your tests.</li>
<li><strong>Runs the tests</strong>, and stops the build if one fails.</li>
<li><strong>Packages</strong> the result, usually as a JAR file.</li>
<li>Makes the build <strong>repeatable</strong>: a new teammate or the CI server runs the same command and gets the same result.</li>
</ul>
<h2 id="the-standard-layout">The Standard Layout</h2>
<p>Both tools expect the same folders, so you rarely configure paths:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>my-app/</span></span>
<span class="line"><span>├── pom.xml                (Maven)  or  build.gradle.kts (Gradle)</span></span>
<span class="line"><span>└── src/</span></span>
<span class="line"><span>    ├── main/</span></span>
<span class="line"><span>    │   ├── java/           your code: com/example/App.java</span></span>
<span class="line"><span>    │   └── resources/      config files, like application.properties</span></span>
<span class="line"><span>    └── test/</span></span>
<span class="line"><span>        └── java/           your tests: com/example/AppTest.java</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="maven-pom-xml">Maven: pom.xml</h2>
<p>Maven describes the project in an XML file, the <strong>POM</strong> (Project Object Model):</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">project</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> xmlns</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"http://maven.apache.org/POM/4.0.0"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">modelVersion</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>4.0.0&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">modelVersion</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>com.example&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>my-app&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>1.0&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">maven.compiler.release</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>21&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">maven.compiler.release</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">project.build.sourceEncoding</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>UTF-8&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">project.build.sourceEncoding</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependencies</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>org.junit.jupiter&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>junit-jupiter&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>6.1.3&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>test&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependencies</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">project</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li><code>groupId</code>, <code>artifactId</code> and <code>version</code> identify your project, like a library&#39;s coordinates.</li>
<li><code>maven.compiler.release</code> sets the Java version.</li>
<li>Each <code>dependency</code> is a library, found by its coordinates on Maven Central.</li>
</ul>
<h3 id="maven-commands">Maven Commands</h3>
<div data-table-scroll><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>mvn compile</code></td>
<td>Compiles the main code</td>
</tr>
<tr>
<td><code>mvn test</code></td>
<td>Compiles and runs the tests</td>
</tr>
<tr>
<td><code>mvn package</code></td>
<td>Tests, then builds the JAR in <code>target/</code></td>
</tr>
<tr>
<td><code>mvn install</code></td>
<td>Also copies the JAR to your local repository, for other projects</td>
</tr>
<tr>
<td><code>mvn clean</code></td>
<td>Deletes <code>target/</code>, for a fresh build</td>
</tr>
<tr>
<td><code>mvn dependency:tree</code></td>
<td>Shows every library and what brought it in</td>
</tr>
</tbody></table>
</div>
<p>Commands run a <strong>lifecycle</strong>: <code>mvn package</code> also runs <code>compile</code> and <code>test</code> first. <code>mvn clean package</code> is the usual &quot;build everything from scratch&quot;.</p>
<h2 id="gradle-build-gradle-kts">Gradle: build.gradle.kts</h2>
<p>Gradle describes the build in code, usually Kotlin (<code>build.gradle.kts</code>), sometimes Groovy (<code>build.gradle</code>):</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>plugins {</span></span>
<span class="line"><span>    application</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>repositories {</span></span>
<span class="line"><span>    mavenCentral()</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>dependencies {</span></span>
<span class="line"><span>    implementation("com.google.guava:guava:33.4.5-jre")</span></span>
<span class="line"><span>    testImplementation("org.junit.jupiter:junit-jupiter:5.12.1")</span></span>
<span class="line"><span>    testRuntimeOnly("org.junit.platform:junit-platform-launcher")</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>java {</span></span>
<span class="line"><span>    toolchain {</span></span>
<span class="line"><span>        languageVersion = JavaLanguageVersion.of(21)</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>application {</span></span>
<span class="line"><span>    mainClass = "com.example.App"</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>tasks.test {</span></span>
<span class="line"><span>    useJUnitPlatform()</span></span>
<span class="line"><span>}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The <code>java</code> toolchain even downloads the right JDK version if it isn&#39;t installed. <code>gradle init</code> creates a project like this for you.</p>
<h3 id="gradle-commands">Gradle Commands</h3>
<div data-table-scroll><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>./gradlew build</code></td>
<td>Compiles, tests and packages (JAR in <code>build/libs/</code>)</td>
</tr>
<tr>
<td><code>./gradlew test</code></td>
<td>Runs the tests</td>
</tr>
<tr>
<td><code>./gradlew run</code></td>
<td>Runs the application</td>
</tr>
<tr>
<td><code>./gradlew clean</code></td>
<td>Deletes <code>build/</code></td>
</tr>
<tr>
<td><code>./gradlew dependencies</code></td>
<td>Shows the dependency tree</td>
</tr>
</tbody></table>
</div>
<p>Gradle only redoes what changed, and caches results, so repeat builds are fast.</p>
<h2 id="dependency-scopes">Dependency Scopes</h2>
<p>Not every library is needed everywhere:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Needed for…</th>
<th>Maven scope</th>
<th>Gradle configuration</th>
</tr>
</thead>
<tbody><tr>
<td>Compiling and running the app</td>
<td><code>compile</code> (default)</td>
<td><code>implementation</code></td>
</tr>
<tr>
<td>Tests only</td>
<td><code>test</code></td>
<td><code>testImplementation</code></td>
</tr>
<tr>
<td>Running, not compiling (drivers)</td>
<td><code>runtime</code></td>
<td><code>runtimeOnly</code></td>
</tr>
<tr>
<td>Compiling, provided by the server</td>
<td><code>provided</code></td>
<td><code>compileOnly</code></td>
</tr>
</tbody></table>
</div>
<p>Putting JUnit in the test scope keeps it out of your production JAR.</p>
<h2 id="the-wrapper-mvnw-and-gradlew">The Wrapper: mvnw and gradlew</h2>
<p>Projects usually include a <strong>wrapper</strong> script (<code>./mvnw</code> or <code>./gradlew</code>) and commit it. It downloads the exact Maven or Gradle version the project needs, so nobody has to install anything, and everyone builds with the same version. Use the wrapper instead of a globally installed <code>mvn</code> or <code>gradle</code>.</p>
<h2 id="maven-or-gradle">Maven or Gradle?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Maven</th>
<th>Gradle</th>
</tr>
</thead>
<tbody><tr>
<td>Configuration</td>
<td>XML, declarative, very uniform</td>
<td>Kotlin or Groovy code, flexible</td>
</tr>
<tr>
<td>Learning curve</td>
<td>Gentle</td>
<td>Steeper for custom builds</td>
</tr>
<tr>
<td>Build speed</td>
<td>Good</td>
<td>Faster on big projects (caching)</td>
</tr>
<tr>
<td>Common in</td>
<td>Enterprise and Spring projects</td>
<td>Android, large multi-module builds</td>
</tr>
</tbody></table>
</div>
<p>Both are excellent. Use whichever your team or project already uses. For a new Spring Boot app, either works; start.spring.io offers both.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A build tool downloads libraries, compiles, tests and packages your project with one command.</li>
<li>Both use the same layout: <code>src/main/java</code> for code, <code>src/test/java</code> for tests.</li>
<li>Maven uses <code>pom.xml</code> and commands like <code>mvn clean package</code>; Gradle uses <code>build.gradle.kts</code> and <code>./gradlew build</code>.</li>
<li>Use scopes so test libraries stay out of the production JAR.</li>
<li>Commit and use the wrapper, so everyone builds with the same version.</li>
</ol>
`,headings:[{id:`what-a-build-tool-does`,text:`What a Build Tool Does`},{id:`the-standard-layout`,text:`The Standard Layout`},{id:`maven-pom-xml`,text:`Maven: pom.xml`},{id:`gradle-build-gradle-kts`,text:`Gradle: build.gradle.kts`},{id:`dependency-scopes`,text:`Dependency Scopes`},{id:`the-wrapper-mvnw-and-gradlew`,text:`The Wrapper: mvnw and gradlew`},{id:`maven-or-gradle`,text:`Maven or Gradle?`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/java/maven-and-gradle-basics/`,date:`2026-11-24`}})})}));