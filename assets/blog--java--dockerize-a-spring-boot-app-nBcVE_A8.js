import{O as e,t}from"./LoaderHider-BbBP5pfk.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-nObS_eK4.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,description:`Package a Spring Boot app in a small, fast-building Docker image with a multi-stage Dockerfile, run it next to PostgreSQL with Docker Compose, and avoid the usual mistakes with localhost, memory and root users.`,date:`2026-11-29`,urlPath:`/blog/java/dockerize-a-spring-boot-app/`,html:`<p>Your Spring Boot app runs fine on your laptop. On the server, the Java version is different, the database URL is wrong, and someone has to remember the exact start command. A <strong>Docker image</strong> packs the app with the right Java and the start command, and <strong>Docker Compose</strong> starts it with its database in one command.</p>
<p>We&#39;ll use a Maven project with Spring Web and Spring Data JPA, talking to PostgreSQL. The steps are the same for Gradle, with other build commands.</p>
<h2 id="the-simplest-dockerfile">The Simplest Dockerfile</h2>
<p>Build the jar on your machine, then copy it into an image that has Java:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> eclipse-temurin:21-jre</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">COPY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> target/*.jar app.jar</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ENTRYPOINT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"java"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"-jar"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"/app.jar"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>It works, but it depends on whoever built the jar, with whatever JDK they had. Better: let Docker build it too.</p>
<h2 id="a-multi-stage-dockerfile">A Multi-Stage Dockerfile</h2>
<p>A <strong>multi-stage build</strong> uses one image to build and another, smaller one to run. Only what you copy from the first stage ends up in the final image: no JDK, no Maven, no source code.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># syntax=docker/dockerfile:1</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Stage 1: build the jar with a full JDK</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> eclipse-temurin:21-jdk </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> build</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WORKDIR</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> /workspace</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">COPY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> .mvn .mvn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">COPY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> mvnw pom.xml ./</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">COPY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> src src</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">RUN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> --mount=type=cache,target=/root/.m2 ./mvnw package -DskipTests</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Stage 2: run it with only a JRE</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> eclipse-temurin:21-jre</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WORKDIR</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> /app</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">RUN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> useradd --system --uid 1001 spring</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">USER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> spring</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">COPY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> --from=build /workspace/target/*.jar app.jar</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">EXPOSE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> 8080</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ENTRYPOINT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"java"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"-jar"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"app.jar"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Line by line, what matters:</p>
<ul>
<li><strong><code>--mount=type=cache,target=/root/.m2</code></strong> keeps Maven&#39;s downloaded dependencies between builds. Without it, every change to one Java file downloads the whole internet again.</li>
<li><strong><code>-DskipTests</code></strong>: run the tests in your CI pipeline, before building the image, not inside it.</li>
<li><strong><code>eclipse-temurin:21-jre</code></strong> has the Java runtime only. It&#39;s much smaller than the JDK image.</li>
<li><strong><code>useradd</code> and <code>USER spring</code></strong>: the app runs as a normal user, not root. If someone breaks into the app, they don&#39;t get root in the container.</li>
<li><strong>The exec form</strong> <code>[&quot;java&quot;, &quot;-jar&quot;, &quot;app.jar&quot;]</code>, with brackets, makes Java the main process. It receives the stop signal directly, so Spring Boot can shut down gracefully.</li>
</ul>
<p>Add a <code>.dockerignore</code> next to the Dockerfile, so Docker doesn&#39;t send your old build output and IDE files to the build:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>target/</span></span>
<span class="line"><span>.idea/</span></span>
<span class="line"><span>.vscode/</span></span>
<span class="line"><span>*.log</span></span>
<span class="line"><span>.git/</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Build and run it:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">docker</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> build</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -t</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> orders-api</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> .</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">docker</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> run</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --rm</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -p</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> 8080:8080</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> orders-api</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="faster-rebuilds-with-layers">Faster Rebuilds With Layers</h2>
<p>A Docker image is made of layers, and Docker reuses a layer when its input hasn&#39;t changed. The jar from stage 1 is one big file: change one line of code, and the whole 60 MB layer changes, dependencies included.</p>
<p>Spring Boot can split the jar into layers: dependencies, which rarely change, and your code, which changes all the time. From Spring Boot 3.3, replace the second stage with this:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> eclipse-temurin:21-jre </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> extract</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WORKDIR</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> /extract</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">COPY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> --from=build /workspace/target/*.jar app.jar</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">RUN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> java -Djarmode=tools -jar app.jar extract --layers --destination extracted</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> eclipse-temurin:21-jre</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WORKDIR</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> /app</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">RUN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> useradd --system --uid 1001 spring</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">USER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> spring</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">COPY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> --from=extract /extract/extracted/dependencies/ ./</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">COPY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> --from=extract /extract/extracted/spring-boot-loader/ ./</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">COPY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> --from=extract /extract/extracted/snapshot-dependencies/ ./</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">COPY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> --from=extract /extract/extracted/application/ ./</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">EXPOSE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> 8080</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ENTRYPOINT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"java"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"-jar"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"app.jar"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Now a code change rebuilds and pushes only the small <code>application</code> layer.</p>
<p>If you&#39;d rather not write a Dockerfile at all, <code>./mvnw spring-boot:build-image</code> builds a layered image with Cloud Native Buildpacks. It&#39;s a fine choice; the Dockerfile just gives you more control.</p>
<h2 id="add-postgresql-with-docker-compose">Add PostgreSQL With Docker Compose</h2>
<p>Create <code>compose.yaml</code> next to the Dockerfile:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">services</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  db</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    image</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">postgres:17</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    environment</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      POSTGRES_DB</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">orders</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      POSTGRES_USER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">orders</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      POSTGRES_PASSWORD</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">secret</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    volumes</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">db-data:/var/lib/postgresql/data</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    healthcheck</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      test</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"CMD-SHELL"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"pg_isready -U orders -d orders"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      interval</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">5s</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      retries</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">10</span></span>
<span class="line"></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  app</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    build</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">.</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    ports</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"8080:8080"</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    environment</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      SPRING_DATASOURCE_URL</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">jdbc:postgresql://db:5432/orders</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      SPRING_DATASOURCE_USERNAME</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">orders</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      SPRING_DATASOURCE_PASSWORD</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">secret</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      JAVA_TOOL_OPTIONS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">-XX:MaxRAMPercentage=75</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    depends_on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      db</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        condition</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">service_healthy</span></span>
<span class="line"></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">volumes</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  db-data</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Start everything:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">docker</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> compose</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> up</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --build</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>What each part does:</p>
<ul>
<li><strong><code>db</code> in the URL, not <code>localhost</code>.</strong> Compose puts both containers on one network, where each service is reachable by its name. Inside the app container, <code>localhost</code> is the app container itself.</li>
<li><strong>Environment variables override <code>application.properties</code>.</strong> Spring Boot maps <code>SPRING_DATASOURCE_URL</code> to <code>spring.datasource.url</code>, so the same image runs anywhere, with different settings.</li>
<li><strong><code>depends_on</code> with <code>service_healthy</code></strong> waits until PostgreSQL accepts connections. A plain <code>depends_on</code> only waits for the container to start, and the app could fail to connect during the first seconds.</li>
<li><strong>The named volume <code>db-data</code></strong> keeps the data when you run <code>docker compose down</code>. <code>docker compose down -v</code> deletes it.</li>
</ul>
<p>The password in the file is fine for local development. In production, pass secrets from your platform&#39;s secret store, not from a file in Git.</p>
<h2 id="memory-tell-java-about-the-container">Memory: Tell Java About the Container</h2>
<p>Java has read the container&#39;s memory limit since Java 10, but by default it uses only <strong>25%</strong> of it for the heap. In a container with 1 GB, that&#39;s 256 MB of heap and 750 MB unused.</p>
<p><code>-XX:MaxRAMPercentage=75</code> gives the heap 75%, leaving the rest for threads, metaspace and native memory. Passing it through <code>JAVA_TOOL_OPTIONS</code> means you can change it without rebuilding the image.</p>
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
<td><code>jdbc:postgresql://localhost:5432</code> in the app</td>
<td>Connection refused</td>
<td>Use the service name: <code>db:5432</code></td>
</tr>
<tr>
<td>No <code>.dockerignore</code></td>
<td>Slow builds, old jars copied in</td>
<td>Ignore <code>target/</code>, <code>.git/</code> and IDE folders</td>
</tr>
<tr>
<td>One stage with the JDK and Maven</td>
<td>Image of 500 MB or more</td>
<td>Multi-stage build, JRE in the final stage</td>
</tr>
<tr>
<td><code>ENTRYPOINT java -jar app.jar</code> (shell form)</td>
<td>Stop signal goes to the shell; slow, hard shutdown</td>
<td>Exec form with brackets</td>
</tr>
<tr>
<td>Running as root</td>
<td>A hacked app gets root in the container</td>
<td>Add a user and <code>USER</code></td>
</tr>
<tr>
<td>No memory setting</td>
<td>Heap at 25% of the limit, or out-of-memory kills</td>
<td><code>-XX:MaxRAMPercentage=75</code>, and set a container limit</td>
</tr>
<tr>
<td>Tag <code>latest</code> in production</td>
<td>Nobody knows which version runs</td>
<td>Tag images with the version or the Git commit</td>
</tr>
</tbody></table>
</div>
<h2 id="for-development-spring-boot-s-compose-support">For Development: Spring Boot&#39;s Compose Support</h2>
<p>From Spring Boot 3.1, the <code>spring-boot-docker-compose</code> dependency starts the services in <code>compose.yaml</code> when you run the app from your IDE, and sets the datasource properties for you. Handy for local development: you run only the database in Docker, and the app with your IDE&#39;s debugger.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Use a multi-stage Dockerfile: build with a JDK, run with a JRE.</li>
<li>Cache Maven&#39;s dependencies with a cache mount, and add a <code>.dockerignore</code>.</li>
<li>Run as a non-root user, with the exec form of <code>ENTRYPOINT</code>.</li>
<li>Split the jar into layers so code changes rebuild only a small layer.</li>
<li>In Compose, reach the database by its service name, and wait for it with a health check.</li>
<li>Configure the app with environment variables, and set <code>-XX:MaxRAMPercentage</code>.</li>
</ol>
`,headings:[{id:`the-simplest-dockerfile`,text:`The Simplest Dockerfile`},{id:`a-multi-stage-dockerfile`,text:`A Multi-Stage Dockerfile`},{id:`faster-rebuilds-with-layers`,text:`Faster Rebuilds With Layers`},{id:`add-postgresql-with-docker-compose`,text:`Add PostgreSQL With Docker Compose`},{id:`memory-tell-java-about-the-container`,text:`Memory: Tell Java About the Container`},{id:`common-mistakes`,text:`Common Mistakes`},{id:`for-development-spring-boot-s-compose-support`,text:`For Development: Spring Boot's Compose Support`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Java Virtual Threads Explained: When and How to Use Them`,description:`What virtual threads are, how they differ from platform threads, how to start them, how to turn them on in Spring Boot, and the traps to avoid: pooling, pinning, ThreadLocal and CPU-heavy work.`,date:`2026-11-29`,urlPath:`/blog/java/java-virtual-threads-explained/`},{title:`Classes and Objects in Java`,description:`Model your own data in Java. Classes and objects, fields and methods, constructors and this, private fields with methods that protect the rules, static members, toString, and how object references work.`,date:`2026-11-24`,urlPath:`/blog/java/java-classes-and-objects/`},{title:`Control Flow in Java: if, switch and Loops`,description:`Make decisions and repeat work in Java. if and else, the ternary operator, the modern switch expression with patterns and guards, for, for-each, while and do-while loops, and break and continue.`,date:`2026-11-24`,urlPath:`/blog/java/java-control-flow-if-switch-loops/`},{title:`Dependency Injection in Spring, Explained`,description:`Why Spring creates your objects for you. Dependency injection and the container, beans with @Component and @Service, constructor injection, @Bean methods, choosing between implementations with @Primary and @Qualifier, scopes, and testing without Spring.`,date:`2026-11-24`,urlPath:`/blog/java/spring-dependency-injection-explained/`}],relatedPages:[{title:`Docker interview questions`,description:`Practice Docker interview questions on images and containers, layers and caching, CMD and ENTRYPOINT, and volumes, with clear answers.`,urlPath:`/interview/docker/`},{title:`Docker Quiz`,description:`Test your Docker knowledge: images, containers, Dockerfiles, volumes, ports, and Docker Compose.`,urlPath:`/quiz/docker/`},{title:`Spring interview questions`,description:`Practice Spring Boot and microservices interview questions on dependency injection, startup, transactions, error handling, HTTP clients, and REST or Kafka, with clear answers.`,urlPath:`/interview/spring/`},{title:`Docker CheatSheet`,description:`A comprehensive guide to essential Docker commands, tips, and best practices. Perfect for developers and DevOps professionals to streamline containerization efficiently`,urlPath:`/blog/cheatsheet/docker/`}]},learningPaths:[{slug:`docker`,name:`Docker`,href:`/blog/java/dockerize-a-spring-boot-app/`,stepNumber:7,stepCount:18,stageNumber:3,stageTitle:`Writing Dockerfiles`,previous:{href:`/learning-paths/docker/how-to-write-a-dockerfile-from-copy-run-cmd-and-layer-caching/`,title:`How to Write a Dockerfile: FROM, COPY, RUN, CMD and Layer Caching`},next:{href:`/learning-paths/docker/multi-stage-builds-and-small-secure-docker-images/`,title:`Multi-Stage Builds and Small, Secure Docker Images`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/java/dockerize-a-spring-boot-app/`,stepNumber:23,stepCount:34,stageNumber:6,stageTitle:`Testing and Deployment`,previous:{href:`/learning-paths/aws-developer-associate/docker/`,title:`Docker CheatSheet`},next:{href:`/learning-paths/aws-developer-associate/aws-sam-and-cloudformation-for-developers-infrastructure-as-code/`,title:`AWS SAM and CloudFormation for Developers: Infrastructure as Code`}}]})})}));