import{j as e,t}from"./LoaderHider-CjjCCztx.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C5tdVgf9.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Spring Modulith expliqué (créer un monolithe modulaire avec Spring Boot)`,description:`Spring Modulith vous aide à découper une application Spring Boot en modules aux frontières claires, à vérifier ces frontières dans un test, à faire communiquer les modules par des événements qui ne se perdent jamais, à tester un module à la fois et à dessiner les schémas de toute l'application.`,date:`2026-12-22`,urlPath:`/fr/blog/java/spring-modulith-explained/`,html:`<p>La plupart des applications Spring Boot démarrent proprement : quelques packages, quelques services. Deux ans plus tard, le code des commandes appelle directement le repository du stock, le code du stock lit les entités des commandes, et modifier une table casse trois fonctionnalités. Rien en Java ne l&#39;a empêché, car toute classe <code>public</code> peut être utilisée de n&#39;importe où. <strong>Spring Modulith</strong> donne des frontières à votre application : il vous permet de découper une application Spring Boot en modules, vérifie dans un test qu&#39;aucun module ne touche au code interne d&#39;un autre, et offre aux modules un moyen sûr de communiquer par des événements.</p>
<p>Vous gardez une seule application, un seul build et un seul déploiement. C&#39;est ce qu&#39;on appelle un <strong>monolithe modulaire</strong> : une application unique, découpée à l&#39;intérieur en parties qui pourront devenir des services séparés si vous en avez besoin un jour (voir <a href="/fr/blog/architecture/monolith-vs-microservices/">Monolithe vs microservices</a>).</p>
<h2 id="ce-que-vous-apporte-spring-modulith">Ce que vous apporte Spring Modulith</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Fonctionnalité</th>
<th>Ce qu&#39;elle fait</th>
</tr>
</thead>
<tbody><tr>
<td>Détection des modules</td>
<td>Chaque package placé directement sous votre package principal est un module</td>
</tr>
<tr>
<td><code>verify()</code></td>
<td>Un test échoue quand un module utilise le code interne d&#39;un autre, ou en cas de cycle</td>
</tr>
<tr>
<td><code>@ApplicationModuleListener</code></td>
<td>Les modules réagissent aux événements des autres après le commit de la transaction</td>
</tr>
<tr>
<td>Registre des publications</td>
<td>Garde chaque événement en base de données jusqu&#39;à ce que tous les listeners aient terminé</td>
</tr>
<tr>
<td><code>@ApplicationModuleTest</code></td>
<td>Démarre un seul module dans un test, pas toute l&#39;application</td>
</tr>
<tr>
<td><code>Documenter</code></td>
<td>Écrit les schémas et la documentation de vos modules et de leurs dépendances</td>
</tr>
</tbody></table>
</div>
<p>Les exemples ci-dessous utilisent <strong>Spring Boot 4.2</strong> et <strong>Spring Modulith 2.2</strong>, avec Java 21. Spring Modulith 2.x est la version pour Spring Boot 4 ; si vous êtes encore sur Spring Boot 3, utilisez Spring Modulith 1.x, qui repose sur les mêmes grandes idées.</p>
<h2 id="l-ajouter-a-un-projet">L&#39;ajouter à un projet</h2>
<p>Spring Modulith est un ensemble de petites librairies avec un BOM (« bill of materials », une liste qui garde leurs versions cohérentes entre elles). Dans un projet Maven :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">spring-modulith.version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>2.2.0&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">spring-modulith.version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependencies</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>org.springframework.modulith&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>spring-modulith-starter-core&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>org.springframework.modulith&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>spring-modulith-starter-jpa&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>org.springframework.modulith&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>spring-modulith-starter-test&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>test&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependencies</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependencyManagement</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependencies</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>org.springframework.modulith&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>spring-modulith-bom&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>\${spring-modulith.version}&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>pom&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>import&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependencies</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependencyManagement</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li><code>spring-modulith-starter-core</code> : la détection des modules, l&#39;annotation des listeners d&#39;événements et l&#39;API de base.</li>
<li><code>spring-modulith-starter-jpa</code> : stocke les événements dans votre base de données avec JPA (il existe aussi des versions JDBC, MongoDB et Neo4j).</li>
<li><code>spring-modulith-starter-test</code> : les outils de test <code>@ApplicationModuleTest</code> et <code>Scenario</code>.</li>
</ul>
<p>Vous pouvez aussi cocher <strong>Spring Modulith</strong> sur <a href="https://start.spring.io/">start.spring.io</a> à la création du projet.</p>
<h2 id="comment-definir-un-module">Comment définir un module</h2>
<p>Au début, il n&#39;y a aucune nouvelle annotation à apprendre : <strong>un module est un package placé directement sous le package de votre classe <code>@SpringBootApplication</code>.</strong> Prenons une petite boutique :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>com.example.shop</span></span>
<span class="line"><span>├── ShopApplication.java        ← @SpringBootApplication</span></span>
<span class="line"><span>├── order                       ← module « order »</span></span>
<span class="line"><span>│   ├── OrderService.java       ← API publique du module</span></span>
<span class="line"><span>│   ├── OrderPlaced.java        ← API publique (un événement)</span></span>
<span class="line"><span>│   └── internal</span></span>
<span class="line"><span>│       ├── Order.java          ← caché aux autres modules</span></span>
<span class="line"><span>│       └── OrderRepository.java</span></span>
<span class="line"><span>└── inventory                   ← module « inventory »</span></span>
<span class="line"><span>    └── InventoryService.java</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La règle est simple :</p>
<ul>
<li>Les types publics du <strong>package racine</strong> du module (<code>com.example.shop.order</code>) forment son API. Les autres modules peuvent les utiliser.</li>
<li>Tout ce qui se trouve dans un <strong>sous-package</strong> (<code>com.example.shop.order.internal</code>) est interne, même si la classe est <code>public</code> en Java. Les autres modules ne doivent pas y toucher.</li>
</ul>
<p><code>inventory</code> peut donc appeler <code>OrderService</code> ou écouter <code>OrderPlaced</code>, mais il ne peut pas injecter <code>OrderRepository</code> ni charger une entité <code>Order</code>.</p>
<h2 id="verifier-les-frontieres-avec-un-test">Vérifier les frontières avec un test</h2>
<p>Des frontières ne servent que si quelque chose les fait respecter. Ajoutez un test :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.junit.jupiter.api.Test;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.modulith.core.ApplicationModules;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> ModularityTests</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    ApplicationModules</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> modules</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ApplicationModules.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">of</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(ShopApplication.class);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Test</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> verifiesModularStructure</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        modules.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">verify</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>ApplicationModules.of(...)</code> lit vos classes compilées (sans démarrer Spring, donc c&#39;est rapide) et trouve les modules. <code>verify()</code> échoue quand :</p>
<ul>
<li>un module utilise un type interne d&#39;un autre module ;</li>
<li>des modules dépendent les uns des autres en formant un cycle (<code>order</code> → <code>inventory</code> → <code>order</code>) ;</li>
<li>un module utilise un module auquel il n&#39;a pas droit (voir la section suivante).</li>
</ul>
<p>Enfreignons la règle exprès. Cette classe de <code>inventory</code> injecte le repository du module <code>order</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.inventory;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order.internal.OrderRepository;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.stereotype.Component;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Component</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> Report</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> OrderRepository</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#8250DF;--shiki-dark:#D2A8FF">    Report</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(OrderRepository </span><span style="color:#953800;--shiki-dark:#FFA657">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        this</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.orders </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le code compile et l&#39;application démarre, mais le test échoue avec un message clair :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>org.springframework.modulith.core.Violations:</span></span>
<span class="line"><span>- Module 'inventory' depends on non-exposed type com.example.shop.order.internal.OrderRepository within module 'order'!</span></span>
<span class="line"><span>Report declares constructor Report(OrderRepository) in (Report.java:0)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Lancez ce test dans votre build, et les frontières restent en place, peu importe qui rejoint l&#39;équipe. Pour voir ce que Spring Modulith a trouvé, affichez les modules avec <code>modules.forEach(System.out::println)</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span># Order</span></span>
<span class="line"><span>> Logical name: order</span></span>
<span class="line"><span>> Base package: com.example.shop.order</span></span>
<span class="line"><span>> Spring beans:</span></span>
<span class="line"><span>  + ….OrderService</span></span>
<span class="line"><span>  o ….internal.OrderRepository</span></span>
<span class="line"><span># Inventory</span></span>
<span class="line"><span>> Logical name: inventory</span></span>
<span class="line"><span>> Base package: com.example.shop.inventory</span></span>
<span class="line"><span>> Spring beans:</span></span>
<span class="line"><span>  + ….InventoryService</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>+</code> signale un bean que les autres modules peuvent utiliser, <code>o</code> un bean interne.</p>
<h2 id="controler-qui-peut-dependre-de-qui">Contrôler qui peut dépendre de qui</h2>
<p>Par défaut, un module peut utiliser l&#39;API de n&#39;importe quel autre module. Pour être plus strict, placez une annotation <code>@ApplicationModule</code> dans le <code>package-info.java</code> du module :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ApplicationModule</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">allowedDependencies</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "order"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.inventory;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.modulith.ApplicationModule;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Désormais, <code>inventory</code> peut utiliser <code>order</code>, et <code>verify()</code> échoue s&#39;il se met à utiliser un autre module, comme <code>payment</code>.</p>
<p>Quand un module veut ouvrir un sous-package aux autres, annotez ce package avec <code>@NamedInterface(&quot;name&quot;)</code> dans son <code>package-info.java</code>. Les autres modules peuvent alors l&#39;utiliser, et <code>allowedDependencies</code> peut le désigner par <code>&quot;order :: name&quot;</code>.</p>
<h2 id="faire-communiquer-les-modules-par-des-evenements">Faire communiquer les modules par des événements</h2>
<p>Appeler directement le service d&#39;un autre module est permis, mais cela lie les deux modules : <code>OrderService</code> devrait connaître le stock, la livraison, les e-mails, les points de fidélité… Chaque nouvelle fonctionnalité oblige à modifier le code des commandes. Les événements inversent la situation. Le module <code>order</code> dit seulement « une commande a été passée », et tout module intéressé réagit.</p>
<p>L&#39;événement est un simple record dans l&#39;API du module <code>order</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> record</span><span style="color:#953800;--shiki-dark:#FFA657"> OrderPlaced</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(Long orderId, String productCode, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> quantity) {}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le service enregistre la commande et publie l&#39;événement avec l&#39;<code>ApplicationEventPublisher</code> de Spring :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order.internal.Order;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order.internal.OrderRepository;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.context.ApplicationEventPublisher;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.stereotype.Service;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.transaction.annotation.Transactional;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Service</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> class</span><span style="color:#953800;--shiki-dark:#FFA657"> OrderService</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> OrderRepository</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ApplicationEventPublisher</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> events;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#8250DF;--shiki-dark:#D2A8FF">    OrderService</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(OrderRepository </span><span style="color:#953800;--shiki-dark:#FFA657">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, ApplicationEventPublisher </span><span style="color:#953800;--shiki-dark:#FFA657">events</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        this</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.orders </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders;</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        this</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.events </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> events;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Transactional</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    public</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Long </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">placeOrder</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String </span><span style="color:#953800;--shiki-dark:#FFA657">productCode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">int</span><span style="color:#953800;--shiki-dark:#FFA657"> quantity</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        Order</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> order</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">save</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Order</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(productCode, quantity));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        events.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">publishEvent</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> OrderPlaced</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(order.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(), productCode, quantity));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> order.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le module <code>inventory</code> écoute avec <code>@ApplicationModuleListener</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.inventory;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order.OrderPlaced;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> java.util.Map;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> java.util.concurrent.ConcurrentHashMap;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.modulith.events.ApplicationModuleListener;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.stereotype.Service;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Service</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> class</span><span style="color:#953800;--shiki-dark:#FFA657"> InventoryService</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Map</span><span style="color:#953800;--shiki-dark:#FFA657">&#x3C;</span><span style="color:#CF222E;--shiki-dark:#FF7B72">String</span><span style="color:#953800;--shiki-dark:#FFA657">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">Integer</span><span style="color:#953800;--shiki-dark:#FFA657">> </span><span style="color:#1F2328;--shiki-dark:#E6EDF3">stock</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ConcurrentHashMap&#x3C;>(Map.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">of</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"BOOK-1"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">10</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ApplicationModuleListener</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(OrderPlaced </span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        stock.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">merge</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(event.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">productCode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(), </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">event.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">quantity</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(), Integer</span><span style="color:#CF222E;--shiki-dark:#FF7B72">::</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">sum);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> int</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> stockOf</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String </span><span style="color:#953800;--shiki-dark:#FFA657">productCode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> stock.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getOrDefault</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(productCode, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>OrderService</code> ne sait pas que <code>InventoryService</code> existe. Pour ajouter plus tard un module de livraison, il suffit d&#39;ajouter un listener, sans toucher au code des commandes.</p>
<p><code>@ApplicationModuleListener</code> est un raccourci pour trois annotations Spring :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Annotation</th>
<th>Pourquoi</th>
</tr>
</thead>
<tbody><tr>
<td><code>@TransactionalEventListener</code></td>
<td>S&#39;exécute seulement <strong>après</strong> le commit de la transaction de la commande, jamais après un rollback</td>
</tr>
<tr>
<td><code>@Async</code></td>
<td>S&#39;exécute sur un autre thread : passer la commande n&#39;attend pas la fin du listener</td>
</tr>
<tr>
<td><code>@Transactional(propagation = REQUIRES_NEW)</code></td>
<td>Le listener a sa propre transaction</td>
</tr>
</tbody></table>
</div>
<p>Ainsi, si l&#39;enregistrement de la commande échoue, <code>inventory</code> n&#39;en entend jamais parler, et si la mise à jour du stock échoue, la commande reste enregistrée. (Voir <a href="/fr/blog/java/spring-transactional-explained/">Spring @Transactional expliqué</a> pour comprendre <code>REQUIRES_NEW</code>.)</p>
<h2 id="ne-jamais-perdre-un-evenement-le-registre-des-publications">Ne jamais perdre un événement : le registre des publications</h2>
<p>Le listener s&#39;exécute après le commit, dans la même application. Et si l&#39;application plante entre le commit de la commande et la fin du listener ? Sans aide, l&#39;événement est perdu et le stock est faux.</p>
<p>Avec <code>spring-modulith-starter-jpa</code> dans le classpath, Spring Modulith tient un <strong>registre des publications d&#39;événements</strong> (« event publication registry ») :</p>
<ol>
<li>Quand l&#39;événement est publié, il enregistre une ligne par listener dans une table de publications, <strong>dans la même transaction</strong> que la commande. Les deux sont enregistrées, ou aucune.</li>
<li>Quand un listener se termine sans erreur, sa ligne est marquée comme terminée.</li>
<li>Si le listener lève une exception ou si l&#39;application s&#39;arrête brutalement, la ligne reste incomplète.</li>
</ol>
<p>Pour renvoyer les événements incomplets au redémarrage de l&#39;application, ajoutez ceci à <code>application.properties</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>spring.modulith.events.republish-outstanding-events-on-restart=true</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Vous pouvez aussi les renvoyer vous-même, par exemple depuis une tâche planifiée, avec le bean <code>IncompleteEventPublications</code>. Comme un événement peut être livré plusieurs fois, écrivez des listeners qu&#39;on peut exécuter deux fois sans dégât (ils doivent être <strong>idempotents</strong>).</p>
<p>Quand un autre système a besoin des événements, comme un topic Kafka, ajoutez la librairie <code>spring-modulith-events-*</code> correspondante (Kafka, AMQP, JMS et d&#39;autres) et annotez l&#39;événement avec <code>@Externalized(&quot;orders&quot;)</code>. Le même registre garantit que le message est envoyé après le commit.</p>
<h2 id="tester-un-module-a-la-fois">Tester un module à la fois</h2>
<p>Un <code>@SpringBootTest</code> démarre toute l&#39;application. <code>@ApplicationModuleTest</code> démarre seulement le module où se trouve la classe de test :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">package</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> com.example.shop.order;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> static</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.assertj.core.api.Assertions.assertThat;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.junit.jupiter.api.Test;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.beans.factory.annotation.Autowired;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.modulith.test.ApplicationModuleTest;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.springframework.modulith.test.Scenario;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ApplicationModuleTest</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">class</span><span style="color:#953800;--shiki-dark:#FFA657"> OrderModuleTests</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Autowired</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    OrderService</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orderService;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Test</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> publishesOrderPlaced</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(Scenario </span><span style="color:#953800;--shiki-dark:#FFA657">scenario</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        scenario.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">stimulate</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orderService.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">placeOrder</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"BOOK-1"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">))</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">andWaitForEventOfType</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(OrderPlaced.class)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">toArriveAndVerify</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(event </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-></span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> assertThat</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(event.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">quantity</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">isEqualTo</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li>Le test est dans le package <code>com.example.shop.order</code>, donc seuls les beans du module <code>order</code> sont démarrés. Ceux de <code>inventory</code> ne le sont pas : le test reste rapide et prouve que <code>order</code> fonctionne seul.</li>
<li><code>Scenario</code> exécute une action (<code>stimulate</code>), attend un événement, puis le vérifie. Il attend aussi les listeners asynchrones : pas besoin de <code>Thread.sleep</code>.</li>
</ul>
<p>Si un module a besoin des beans d&#39;un autre module, remplacez-les par des mocks avec <code>@MockitoBean</code>, ou démarrez aussi ses dépendances avec <code>@ApplicationModuleTest(mode = ApplicationModuleTest.BootstrapMode.DIRECT_DEPENDENCIES)</code>.</p>
<h2 id="dessiner-votre-architecture">Dessiner votre architecture</h2>
<p>Le même objet <code>ApplicationModules</code> peut écrire de la documentation :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Test</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> writesDocumentation</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Documenter</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(modules).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">writeDocumentation</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Ce code écrit des fichiers dans <code>target/spring-modulith-docs</code> : un schéma <code>components.puml</code> de tous les modules et de leurs dépendances, un schéma par module (<code>module-order.puml</code>, <code>module-inventory.puml</code>) et des pages AsciiDoc qui listent les beans, les événements et les listeners de chaque module. Les schémas utilisent PlantUML avec le style du modèle C4. Comme ils sont générés à partir du code, ils ne sont jamais périmés.</p>
<h2 id="quand-utiliser-spring-modulith">Quand utiliser Spring Modulith</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Utilisez-le quand</th>
<th>Passez-vous-en quand</th>
</tr>
</thead>
<tbody><tr>
<td>Une ou quelques équipes partagent une même application Spring Boot</td>
<td>L&#39;application est minuscule, avec une ou deux fonctionnalités</td>
</tr>
<tr>
<td>Le code grossit et les frontières deviennent floues</td>
<td>Des parties doivent monter en charge ou être déployées séparément dès aujourd&#39;hui</td>
</tr>
<tr>
<td>Vous passerez peut-être aux microservices plus tard, mais pas encore</td>
<td>Les équipes ont déjà des services séparés, avec des bases de données séparées</td>
</tr>
<tr>
<td>Vous voulez des événements entre fonctionnalités sans gérer de broker</td>
<td>Vous n&#39;utilisez pas Spring</td>
</tr>
</tbody></table>
</div>
<p>Une bonne façon de commencer sur une application existante : ajoutez le test <code>verify()</code>, regardez combien de violations il signale, puis déplacez des packages et corrigez-les une par une. Chaque correction rend le code plus facile à modifier, et si un module doit un jour devenir un service à part, ses frontières et ses événements sont déjà en place.</p>
<h2 id="spring-modulith-en-bref">Spring Modulith en bref</h2>
<ol>
<li>Un module est un package placé directement sous votre package principal. Son package racine est son API ; les sous-packages sont internes.</li>
<li><code>ApplicationModules.of(App.class).verify()</code> dans un test échoue en cas d&#39;accès interne, de cycle ou de dépendance interdite.</li>
<li><code>@ApplicationModule(allowedDependencies = …)</code> et <code>@NamedInterface</code> rendent les règles plus strictes ou ouvrent un sous-package.</li>
<li>Les modules communiquent par des événements. <code>@ApplicationModuleListener</code> s&#39;exécute après le commit, dans sa propre transaction, sur un autre thread.</li>
<li>Le registre des publications stocke chaque événement avec les données métier : un plantage ne le fait pas perdre. Les listeners doivent être idempotents.</li>
<li><code>@ApplicationModuleTest</code> et <code>Scenario</code> testent un module à la fois ; <code>Documenter</code> dessine l&#39;architecture à partir du code.</li>
</ol>
`,headings:[{id:`ce-que-vous-apporte-spring-modulith`,text:`Ce que vous apporte Spring Modulith`},{id:`l-ajouter-a-un-projet`,text:`L'ajouter à un projet`},{id:`comment-definir-un-module`,text:`Comment définir un module`},{id:`verifier-les-frontieres-avec-un-test`,text:`Vérifier les frontières avec un test`},{id:`controler-qui-peut-dependre-de-qui`,text:`Contrôler qui peut dépendre de qui`},{id:`faire-communiquer-les-modules-par-des-evenements`,text:`Faire communiquer les modules par des événements`},{id:`ne-jamais-perdre-un-evenement-le-registre-des-publications`,text:`Ne jamais perdre un événement : le registre des publications`},{id:`tester-un-module-a-la-fois`,text:`Tester un module à la fois`},{id:`dessiner-votre-architecture`,text:`Dessiner votre architecture`},{id:`quand-utiliser-spring-modulith`,text:`Quand utiliser Spring Modulith`},{id:`spring-modulith-en-bref`,text:`Spring Modulith en bref`}],parents:[],related:[{title:`Chiffrer les colonnes de la base avec une seule annotation\xA0: Hibernate @Encrypted`,description:`Hibernate ORM 8.1 ajoute @Encrypted, qui stocke un champ String ou byte[] sous forme de texte chiffré en AES-256 grâce aux fonctions de chiffrement de la base elle-même. Comment définir la clé, ce qui arrive dans la colonne, les blind index pour des recherches rapides, la configuration de la base et les limites à connaître.`,date:`2026-12-18`,urlPath:`/fr/blog/java/hibernate-encrypted-annotation/`},{title:`Classes et objets en Java`,description:`Modélisez vos propres données en Java. Classes et objets, champs et méthodes, constructeurs et this, champs privés avec des méthodes qui protègent les règles, membres static, toString, et le fonctionnement des références d'objets.`,date:`2026-12-18`,urlPath:`/fr/blog/java/java-classes-and-objects/`},{title:`Comment fonctionne HashMap en Java\xA0: buckets, hachage, redimensionnement et arbres`,description:`Ce qui se passe dans une HashMap Java quand vous appelez put et get. Les buckets, la fonction de hachage, les collisions, le facteur de charge de 0,75, le redimensionnement, les tree bins depuis Java 8, et les bugs causés par des equals et hashCode mal écrits.`,date:`2026-12-18`,urlPath:`/fr/blog/java/how-hashmap-works-in-java/`},{title:`Créer une API REST avec Spring Boot, étape par étape`,description:`Créez une petite API de livres avec Spring Boot 4. Un controller, un service, une entité et un repository JPA, la validation, des réponses d'erreur claires et un test, puis essayez-la avec curl.`,date:`2026-12-18`,urlPath:`/fr/blog/java/build-a-rest-api-with-spring-boot/`}],relatedPages:[]}})})}));