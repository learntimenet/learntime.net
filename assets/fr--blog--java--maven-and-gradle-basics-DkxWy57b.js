import{j as e,t}from"./LoaderHider-BLLmzri8.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-BRVIPYL5.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Les bases de Maven et Gradle pour les projets Java`,description:`Ce qu'un outil de build fait pour un projet Java, et comment utiliser les deux plus courants. L'arborescence standard, pom.xml et build.gradle.kts, les dépendances et leurs scopes, les commandes de tous les jours et le wrapper.`,date:`2026-12-18`,urlPath:`/fr/blog/java/maven-and-gradle-basics/`,html:`<p>Compiler un seul fichier Java avec <code>javac</code>, c&#39;est facile. Un vrai projet compte des centaines de fichiers, des dizaines de librairies, des tests et un JAR à produire. Un <strong>outil de build</strong> fait tout cela en une seule commande, de la même façon sur chaque machine. En Java, c&#39;est presque toujours Maven ou Gradle.</p>
<h2 id="ce-que-fait-un-outil-de-build">Ce que fait un outil de build</h2>
<ul>
<li>Il <strong>télécharge les librairies</strong> (les dépendances), et les librairies dont elles ont besoin, depuis Maven Central.</li>
<li>Il <strong>compile</strong> votre code et vos tests.</li>
<li>Il <strong>lance les tests</strong>, et arrête le build si l&#39;un d&#39;eux échoue.</li>
<li>Il <strong>package</strong> le résultat, en général sous forme de fichier JAR.</li>
<li>Il rend le build <strong>reproductible</strong> : un nouveau collègue ou le serveur de CI lance la même commande et obtient le même résultat.</li>
</ul>
<h2 id="l-arborescence-standard">L&#39;arborescence standard</h2>
<p>Les deux outils attendent les mêmes dossiers, donc vous configurez rarement des chemins :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>my-app/</span></span>
<span class="line"><span>├── pom.xml                (Maven)  ou  build.gradle.kts (Gradle)</span></span>
<span class="line"><span>└── src/</span></span>
<span class="line"><span>    ├── main/</span></span>
<span class="line"><span>    │   ├── java/           votre code : com/example/App.java</span></span>
<span class="line"><span>    │   └── resources/      fichiers de config, comme application.properties</span></span>
<span class="line"><span>    └── test/</span></span>
<span class="line"><span>        └── java/           vos tests : com/example/AppTest.java</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="maven-pom-xml">Maven : pom.xml</h2>
<p>Maven décrit le projet dans un fichier XML, le <strong>POM</strong> (Project Object Model) :</p>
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
<li><code>groupId</code>, <code>artifactId</code> et <code>version</code> identifient votre projet, comme les coordonnées d&#39;une librairie.</li>
<li><code>maven.compiler.release</code> fixe la version de Java.</li>
<li>Chaque <code>dependency</code> est une librairie, trouvée grâce à ses coordonnées sur Maven Central.</li>
</ul>
<h3 id="les-commandes-maven">Les commandes Maven</h3>
<div data-table-scroll><table>
<thead>
<tr>
<th>Commande</th>
<th>Rôle</th>
</tr>
</thead>
<tbody><tr>
<td><code>mvn compile</code></td>
<td>Compile le code principal</td>
</tr>
<tr>
<td><code>mvn test</code></td>
<td>Compile et lance les tests</td>
</tr>
<tr>
<td><code>mvn package</code></td>
<td>Lance les tests, puis construit le JAR dans <code>target/</code></td>
</tr>
<tr>
<td><code>mvn install</code></td>
<td>Copie aussi le JAR dans votre dépôt local, pour d&#39;autres projets</td>
</tr>
<tr>
<td><code>mvn clean</code></td>
<td>Supprime <code>target/</code>, pour repartir de zéro</td>
</tr>
<tr>
<td><code>mvn dependency:tree</code></td>
<td>Affiche chaque librairie et ce qui l&#39;a fait venir</td>
</tr>
</tbody></table>
</div>
<p>Les commandes suivent un <strong>cycle de vie</strong> : <code>mvn package</code> lance d&#39;abord <code>compile</code> et <code>test</code>. <code>mvn clean package</code> est la commande habituelle pour « tout reconstruire de zéro ».</p>
<h2 id="gradle-build-gradle-kts">Gradle : build.gradle.kts</h2>
<p>Gradle décrit le build sous forme de code, en général en Kotlin (<code>build.gradle.kts</code>), parfois en Groovy (<code>build.gradle</code>) :</p>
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
<span class="line"><span>}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La toolchain <code>java</code> télécharge même la bonne version du JDK si elle n&#39;est pas installée. <code>gradle init</code> crée un projet de ce genre pour vous.</p>
<h3 id="les-commandes-gradle">Les commandes Gradle</h3>
<div data-table-scroll><table>
<thead>
<tr>
<th>Commande</th>
<th>Rôle</th>
</tr>
</thead>
<tbody><tr>
<td><code>./gradlew build</code></td>
<td>Compile, teste et package (JAR dans <code>build/libs/</code>)</td>
</tr>
<tr>
<td><code>./gradlew test</code></td>
<td>Lance les tests</td>
</tr>
<tr>
<td><code>./gradlew run</code></td>
<td>Lance l&#39;application</td>
</tr>
<tr>
<td><code>./gradlew clean</code></td>
<td>Supprime <code>build/</code></td>
</tr>
<tr>
<td><code>./gradlew dependencies</code></td>
<td>Affiche l&#39;arbre des dépendances</td>
</tr>
</tbody></table>
</div>
<p>Gradle ne refait que ce qui a changé et met les résultats en cache, donc les builds suivants sont rapides.</p>
<h2 id="les-scopes-de-dependances">Les scopes de dépendances</h2>
<p>Toutes les librairies ne sont pas utiles partout :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Nécessaire pour…</th>
<th>Scope Maven</th>
<th>Configuration Gradle</th>
</tr>
</thead>
<tbody><tr>
<td>Compiler et lancer l&#39;application</td>
<td><code>compile</code> (défaut)</td>
<td><code>implementation</code></td>
</tr>
<tr>
<td>Les tests uniquement</td>
<td><code>test</code></td>
<td><code>testImplementation</code></td>
</tr>
<tr>
<td>Lancer, pas compiler (drivers)</td>
<td><code>runtime</code></td>
<td><code>runtimeOnly</code></td>
</tr>
<tr>
<td>Compiler, fournie par le serveur</td>
<td><code>provided</code></td>
<td><code>compileOnly</code></td>
</tr>
</tbody></table>
</div>
<p>Mettre JUnit dans le scope test le garde hors de votre JAR de production.</p>
<h2 id="le-wrapper-mvnw-et-gradlew">Le wrapper : mvnw et gradlew</h2>
<p>Les projets incluent en général un script <strong>wrapper</strong> (<code>./mvnw</code> ou <code>./gradlew</code>) et le committent. Il télécharge la version exacte de Maven ou Gradle dont le projet a besoin : personne n&#39;a rien à installer, et tout le monde construit avec la même version. Utilisez le wrapper plutôt qu&#39;un <code>mvn</code> ou un <code>gradle</code> installé globalement.</p>
<h2 id="maven-ou-gradle">Maven ou Gradle ?</h2>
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
<td>XML, déclaratif, très uniforme</td>
<td>Code Kotlin ou Groovy, flexible</td>
</tr>
<tr>
<td>Prise en main</td>
<td>Facile</td>
<td>Plus difficile pour les builds sur mesure</td>
</tr>
<tr>
<td>Vitesse de build</td>
<td>Bonne</td>
<td>Plus rapide sur les gros projets (cache)</td>
</tr>
<tr>
<td>Courant dans</td>
<td>Projets d&#39;entreprise et Spring</td>
<td>Android, gros builds multi-modules</td>
</tr>
</tbody></table>
</div>
<p>Les deux sont excellents. Utilisez celui que votre équipe ou votre projet utilise déjà. Pour une nouvelle application Spring Boot, les deux conviennent : start.spring.io propose les deux.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Un outil de build télécharge les librairies, compile, teste et package votre projet en une seule commande.</li>
<li>Les deux utilisent la même arborescence : <code>src/main/java</code> pour le code, <code>src/test/java</code> pour les tests.</li>
<li>Maven utilise <code>pom.xml</code> et des commandes comme <code>mvn clean package</code>. Gradle utilise <code>build.gradle.kts</code> et <code>./gradlew build</code>.</li>
<li>Utilisez les scopes pour garder les librairies de test hors du JAR de production.</li>
<li>Committez et utilisez le wrapper, pour que tout le monde construise avec la même version.</li>
</ol>
`,headings:[{id:`ce-que-fait-un-outil-de-build`,text:`Ce que fait un outil de build`},{id:`l-arborescence-standard`,text:`L'arborescence standard`},{id:`maven-pom-xml`,text:`Maven : pom.xml`},{id:`gradle-build-gradle-kts`,text:`Gradle : build.gradle.kts`},{id:`les-scopes-de-dependances`,text:`Les scopes de dépendances`},{id:`le-wrapper-mvnw-et-gradlew`,text:`Le wrapper : mvnw et gradlew`},{id:`maven-ou-gradle`,text:`Maven ou Gradle ?`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Les collections Java expliquées\xA0: List, Set, Map et Queue`,description:`Quelle collection Java choisir, et pourquoi. ArrayList, HashSet, TreeSet, HashMap, TreeMap, ArrayDeque et PriorityQueue avec des exemples courts, plus les pièges à l'origine de la plupart des bugs.`,date:`2026-12-18`,urlPath:`/fr/blog/java/java-collections-explained/`},{title:`Les exceptions en Java\xA0: checked, unchecked et try-with-resources`,description:`Comment Java signale les erreurs, et comment bien les gérer. try, catch et finally, exceptions checked et unchecked, try-with-resources pour toujours fermer fichiers et connexions, exceptions personnalisées, conserver la cause, et les erreurs à éviter.`,date:`2026-12-18`,urlPath:`/fr/blog/java/java-exceptions-explained/`},{title:`Les principes SOLID expliqués avec des exemples Java`,description:`Les cinq principes SOLID de la conception orientée objet, en termes simples. Responsabilité unique, ouvert/fermé, substitution de Liskov, ségrégation des interfaces et inversion des dépendances, chacun avec un exemple Java qui l'enfreint et sa correction, et quand ne pas les appliquer.`,date:`2026-12-18`,urlPath:`/fr/blog/java/solid-principles-explained/`},{title:`Les streams et les lambdas Java expliqués avec des exemples concrets`,description:`Les lambdas, les références de méthode et l'API Stream sur une petite liste de commandes. Filtrer, transformer, trier, regrouper, additionner et Optional, plus le fonctionnement de l'évaluation paresseuse et les erreurs à éviter.`,date:`2026-12-18`,urlPath:`/fr/blog/java/java-streams-and-lambdas-explained/`}],relatedPages:[]},learningPaths:[{slug:`java`,name:`Java`,href:`/blog/java/maven-and-gradle-basics/`,stepNumber:12,stepCount:29,stageNumber:4,stageTitle:`Les tests et les outils de build`,previous:{href:`/fr/learning-paths/java/how-to-read-a-stack-trace/`,title:`Comment lire une stack trace sans paniquer`},next:{href:`/fr/learning-paths/java/unit-testing-java-with-junit/`,title:`Tests unitaires en Java avec JUnit\xA0: le guide du débutant`}},{slug:`backend`,name:`le développement backend`,href:`/blog/java/maven-and-gradle-basics/`,stepNumber:15,stepCount:42,stageNumber:3,stageTitle:`Java pour de vrais programmes`,previous:{href:`/fr/learning-paths/backend/how-to-read-a-stack-trace/`,title:`Comment lire une stack trace sans paniquer`},next:{href:`/fr/learning-paths/backend/sql-playground/`,title:`Bac à sable SQL`}}]})})}));