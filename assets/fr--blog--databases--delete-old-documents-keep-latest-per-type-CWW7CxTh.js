import{j as e,t}from"./LoaderHider-BOXMkhFM.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BDuFYSw8.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Supprimer les anciens documents et garder seulement le plus récent par type`,description:`Un utilisateur a beaucoup de documents de types différents, et vous ne voulez garder que le plus récent de chaque type. Apprenez à trouver et supprimer les plus anciens sans risque dans PostgreSQL, MySQL et MongoDB, à garder les N derniers, et à empêcher les doublons de revenir.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/delete-old-documents-keep-latest-per-type/`,html:`<p>Un utilisateur envoie une carte d&#39;identité, puis une nouvelle carte d&#39;identité, puis un justificatif de domicile, puis encore une carte d&#39;identité. Votre table contient maintenant trois cartes d&#39;identité pour la même personne, et seule la plus récente vous intéresse. Vous voulez supprimer les anciens documents et ne garder que le plus récent de chaque type, pour chaque utilisateur.</p>
<p>C&#39;est un problème classique, souvent appelé « greatest N per group ». L&#39;astuce : arrêtez de penser à ce qu&#39;il faut supprimer, et répondez d&#39;abord à une question plus simple. Pour chaque utilisateur et chaque type, quelle ligne est la plus récente ?</p>
<h2 id="la-table-d-exemple">La table d&#39;exemple</h2>
<p>Voici la table utilisée dans tous les exemples ci-dessous :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">CREATE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> TABLE</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> documents</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  id         </span><span style="color:#CF222E;--shiki-dark:#FF7B72">BIGINT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> PRIMARY KEY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  user_id    </span><span style="color:#CF222E;--shiki-dark:#FF7B72">BIGINT</span><span style="color:#CF222E;--shiki-dark:#FF7B72">       NOT NULL</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  type</span><span style="color:#CF222E;--shiki-dark:#FF7B72">       VARCHAR</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">50</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)  </span><span style="color:#CF222E;--shiki-dark:#FF7B72">NOT NULL</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  file_name  </span><span style="color:#CF222E;--shiki-dark:#FF7B72">VARCHAR</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">255</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">NOT NULL</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">TIMESTAMP</span><span style="color:#CF222E;--shiki-dark:#FF7B72">    NOT NULL</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Et les données de l&#39;utilisateur 42 (la colonne <code>user_id</code> vaut 42 sur chaque ligne, elle n&#39;est donc pas affichée) :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>id</th>
<th>type</th>
<th>file_name</th>
<th>created_at</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>id_card</td>
<td>id-old.pdf</td>
<td>2024-01-10</td>
</tr>
<tr>
<td>2</td>
<td>proof_of_address</td>
<td>bill-jan.pdf</td>
<td>2024-01-12</td>
</tr>
<tr>
<td>3</td>
<td>id_card</td>
<td>id-2025.pdf</td>
<td>2025-03-02</td>
</tr>
<tr>
<td>4</td>
<td>proof_of_address</td>
<td>bill-jun.pdf</td>
<td>2025-06-20</td>
</tr>
<tr>
<td>5</td>
<td>id_card</td>
<td>id-new.pdf</td>
<td>2026-02-01</td>
</tr>
<tr>
<td>6</td>
<td>payslip</td>
<td>pay-oct.pdf</td>
<td>2026-10-31</td>
</tr>
</tbody></table>
</div>
<p>Le but est de garder les lignes 4, 5 et 6 (la plus récente de chaque type) et de supprimer les lignes 1, 2 et 3.</p>
<h2 id="etape-1-classer-les-lignes-de-chaque-groupe">Étape 1 : classer les lignes de chaque groupe</h2>
<p>Une fonction de fenêtrage (window function) donne un numéro à chaque ligne dans son groupe, sans fusionner les lignes comme le fait <code>GROUP BY</code>. <code>ROW_NUMBER()</code> avec <code>PARTITION BY user_id, type</code> repart de 1 pour chaque utilisateur et chaque type, et <code>ORDER BY created_at DESC</code> place la ligne la plus récente en premier :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id, user_id, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, created_at,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">         PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> user_id, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">         ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">       ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> user_id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 42</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-table-scroll><table>
<thead>
<tr>
<th>id</th>
<th>type</th>
<th>created_at</th>
<th>rn</th>
</tr>
</thead>
<tbody><tr>
<td>5</td>
<td>id_card</td>
<td>2026-02-01</td>
<td>1</td>
</tr>
<tr>
<td>3</td>
<td>id_card</td>
<td>2025-03-02</td>
<td>2</td>
</tr>
<tr>
<td>1</td>
<td>id_card</td>
<td>2024-01-10</td>
<td>3</td>
</tr>
<tr>
<td>6</td>
<td>payslip</td>
<td>2026-10-31</td>
<td>1</td>
</tr>
<tr>
<td>4</td>
<td>proof_of_address</td>
<td>2025-06-20</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>proof_of_address</td>
<td>2024-01-12</td>
<td>2</td>
</tr>
</tbody></table>
</div>
<p>Chaque ligne avec <code>rn = 1</code> est à garder. Chaque ligne avec <code>rn &gt; 1</code> est un ancien document.</p>
<p>Pourquoi <code>id DESC</code> comme deuxième clé de tri ? Si deux documents du même type ont exactement le même <code>created_at</code> (un import en lot, un double clic), <code>ROW_NUMBER()</code> choisirait l&#39;un des deux au hasard. Ajouter l&#39;id donne le même résultat à chaque exécution.</p>
<p>Les fonctions de fenêtrage existent dans PostgreSQL, MySQL 8.0 et plus, MariaDB 10.2 et plus, SQL Server, Oracle et SQLite 3.25 et plus. Vous pouvez les essayer dans le <a href="/fr/playgrounds/sql/">bac à sable SQL</a>.</p>
<h2 id="etape-2-regarder-avant-de-supprimer">Étape 2 : regarder avant de supprimer</h2>
<p>Lancez d&#39;abord la requête comme un simple <code>SELECT</code> et vérifiez la liste des lignes qui vont disparaître. Un delete avec une mauvaise condition est très difficile à annuler, et cette vérification prend dix secondes :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> *</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> d.</span><span style="color:#CF222E;--shiki-dark:#FF7B72">*</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">         ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> user_id, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">         ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents d</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) ranked</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Si le nombre de lignes vous paraît juste, vous pouvez passer à la suppression.</p>
<h2 id="etape-3-supprimer-les-anciennes-lignes">Étape 3 : supprimer les anciennes lignes</h2>
<p>La syntaxe du delete dépend de la base, car chacune a ses propres règles pour supprimer dans une table tout en la lisant.</p>
<h3 id="postgresql">PostgreSQL</h3>
<p>PostgreSQL vous permet de joindre les lignes classées avec <code>USING</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">DELETE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents d</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">USING</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">         ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> user_id, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">         ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) ranked</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> d</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> ranked</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  AND</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> ranked</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">rn</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">RETURNING </span><span style="color:#0550AE;--shiki-dark:#79C0FF">d</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">d</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">d</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">file_name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>RETURNING</code> affiche les lignes supprimées, ce qui est pratique pour un log ou pour supprimer les fichiers correspondants dans le stockage.</p>
<h3 id="mysql-8">MySQL 8</h3>
<p>MySQL refuse <code>DELETE … WHERE id IN (SELECT … FROM documents)</code> sur la même table (erreur 1093). Une jointure sur une table dérivée fonctionne, car MySQL construit d&#39;abord la liste classée :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">DELETE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> d</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents d</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">JOIN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">         ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> user_id, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">         ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) ranked </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ON</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> ranked</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> d</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> ranked</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">rn</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h3 id="n-importe-quelle-base-sans-fonctions-de-fenetrage">N&#39;importe quelle base, sans fonctions de fenêtrage</h3>
<p>Sur une base plus ancienne, vous pouvez dire la même chose avec des mots simples : « supprime un document s&#39;il existe un document plus récent du même type pour le même utilisateur ».</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">DELETE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> EXISTS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents newer</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  WHERE</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> newer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">user_id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> documents</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">user_id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    AND</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> newer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">type</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> documents</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">type</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    AND</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#0550AE;--shiki-dark:#79C0FF">newer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">created_at</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> documents</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">created_at</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">         OR</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#0550AE;--shiki-dark:#79C0FF">newer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">created_at</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> documents</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">created_at</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> AND</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> newer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> documents</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">))</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Cela fonctionne dans PostgreSQL, SQL Server, Oracle et SQLite. MySQL le rejette avec la même erreur 1093 : utilisez-y plutôt la version avec jointure.</p>
<h2 id="garder-les-n-derniers-au-lieu-d-un-seul">Garder les N derniers au lieu d&#39;un seul</h2>
<p>Vous voulez peut-être garder un peu d&#39;historique : les trois documents les plus récents de chaque type. Seul le nombre change :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> ranked</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">rn</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 3</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Avec la version <code>EXISTS</code>, c&#39;est plus compliqué : il faudrait compter les lignes plus récentes (<code>(SELECT COUNT(*) …) &gt;= 3</code>), ce qui est plus lent. Les fonctions de fenêtrage sont le meilleur outil ici.</p>
<h2 id="un-seul-utilisateur-ou-tout-le-monde">Un seul utilisateur, ou tout le monde</h2>
<p>Les requêtes ci-dessus nettoient toute la table. Pour nettoyer un seul utilisateur, par exemple juste après l&#39;envoi d&#39;un nouveau document, filtrez dans la liste classée :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> user_id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 42</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Mettez le filtre dans la requête interne, pas seulement dans la requête externe : la base classe alors quelques lignes au lieu de toute la table.</p>
<h2 id="mongodb">MongoDB</h2>
<p>Dans MongoDB, chaque document est un objet de type JSON dans une collection. Depuis MongoDB 5.0, <code>$setWindowFields</code> fait le même travail que <code>ROW_NUMBER()</code>. Trouvez les ids des anciens documents, puis supprimez-les :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> documents</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> db.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">collection</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"documents"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> oldOnes</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">aggregate</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">([</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    { $match: { userId: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">42</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> } },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      $setWindowFields: {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        partitionBy: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"$type"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        sortBy: { createdAt: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, _id: </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        output: { rank: { $documentNumber: {} } },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    { $match: { rank: { $gt: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> } } },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    { $project: { _id: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> } },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  ])</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">toArray</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">await</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">deleteMany</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ _id: { $in: oldOnes.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">map</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">((</span><span style="color:#953800;--shiki-dark:#FFA657">doc</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> doc._id) } });</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Pour nettoyer tous les utilisateurs d&#39;un coup, retirez le premier <code>$match</code> et utilisez <code>partitionBy: { userId: &quot;$userId&quot;, type: &quot;$type&quot; }</code>. Sur une grosse collection, supprimez les ids par paquets de quelques milliers au lieu d&#39;une énorme liste <code>$in</code>.</p>
<h2 id="une-suppression-sure-et-rapide">Une suppression sûre et rapide</h2>
<p>Supprimer des données en production mérite quelques précautions de plus.</p>
<p><strong>Ajoutez un index.</strong> Le classement lit les lignes par utilisateur, type et date. Un index dans cet ordre permet à la base de les lire déjà triées :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">CREATE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> INDEX</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> idx_documents_user_type_created</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  ON</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents (user_id, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Utilisez une transaction.</strong> Lancez le delete entre <code>BEGIN … COMMIT</code>. Si le nombre de lignes supprimées n&#39;est pas celui que vous attendiez, <code>ROLLBACK</code> remet tout en place.</p>
<p><strong>Supprimez par lots sur les grosses tables.</strong> Supprimer des millions de lignes en une seule requête garde des verrous longtemps et remplit le journal de transactions. Supprimez quelques milliers de lignes à la fois, et recommencez jusqu&#39;à ce qu&#39;il n&#39;en reste plus :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">DELETE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">IN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">           ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">             PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> user_id, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">             ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">           ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  ) ranked</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  LIMIT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 5000</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Cette forme fonctionne dans PostgreSQL. Dans MySQL, gardez la version avec jointure et ajoutez un filtre sur une plage d&#39;ids, comme <code>d.id BETWEEN 1 AND 100000</code>, puis déplacez la plage.</p>
<p><strong>N&#39;oubliez pas les fichiers.</strong> Les documents ont souvent un fichier dans un stockage (comme S3) à côté de la ligne. Récupérez d&#39;abord les noms de fichiers (avec <code>RETURNING</code> ou un <code>SELECT</code>), supprimez les lignes, puis supprimez les fichiers. Si la suppression d&#39;un fichier échoue, vous pouvez réessayer plus tard. Dans l&#39;autre sens, vous pourriez vous retrouver avec des lignes qui pointent vers des fichiers disparus.</p>
<p><strong>Pensez au soft delete.</strong> Si quelqu&#39;un risque de redemander un ancien document, ou si la loi vous oblige à le garder un certain temps, remplissez une colonne <code>deleted_at</code> au lieu de supprimer la ligne, et purgez-la plus tard.</p>
<h2 id="empecher-les-doublons-de-revenir">Empêcher les doublons de revenir</h2>
<p>Nettoyer une fois, c&#39;est bien. Ne plus avoir besoin de nettoyer, c&#39;est mieux.</p>
<p>Si un utilisateur ne doit jamais avoir qu&#39;<strong>un seul</strong> document par type, laissez la base l&#39;imposer avec une contrainte d&#39;unicité, et remplacez la ligne au lieu d&#39;en ajouter une nouvelle :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ALTER</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> TABLE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  ADD</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> CONSTRAINT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> uq_documents_user_type </span><span style="color:#CF222E;--shiki-dark:#FF7B72">UNIQUE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (user_id, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">INSERT INTO</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> documents (id, user_id, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, file_name, created_at)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">VALUES</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#0550AE;--shiki-dark:#79C0FF">7</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">42</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">'id_card'</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">'id-2026-11.pdf'</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">NOW</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">())</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ON</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> CONFLICT (user_id, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">DO </span><span style="color:#CF222E;--shiki-dark:#FF7B72">UPDATE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> SET</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> file_name </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> EXCLUDED</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">file_name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">              created_at </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> EXCLUDED</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">created_at</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>C&#39;est la syntaxe PostgreSQL. MySQL utilise <code>ON DUPLICATE KEY UPDATE</code>, et MongoDB utilise <code>updateOne(filter, update, { upsert: true })</code> avec un index unique sur <code>{ userId: 1, type: 1 }</code>.</p>
<p>Si vous voulez garder les N derniers, insérez le nouveau document et lancez la suppression « garder les N derniers » pour cet utilisateur dans la même transaction. Le nettoyage ne touche alors qu&#39;une poignée de lignes, donc il reste rapide.</p>
<h2 id="ce-qui-peut-mal-tourner">Ce qui peut mal tourner</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Erreur</th>
<th>Ce qui se passe</th>
<th>Solution</th>
</tr>
</thead>
<tbody><tr>
<td>Trier seulement par <code>created_at</code></td>
<td>Deux lignes avec la même date : une au hasard reste</td>
<td>Ajouter <code>id DESC</code> pour départager</td>
</tr>
<tr>
<td>Utiliser <code>MAX(created_at)</code> et <code>created_at</code></td>
<td>Les deux lignes avec la date max sont gardées</td>
<td>Utiliser <code>ROW_NUMBER()</code> et comparer les ids</td>
</tr>
<tr>
<td>Oublier <code>user_id</code> dans la partition</td>
<td>Garde un document par type pour toute la table</td>
<td><code>PARTITION BY user_id, type</code></td>
</tr>
<tr>
<td>Classer par <code>updated_at</code></td>
<td>Un vieux document modifié hier compte comme « récent »</td>
<td>Décider ce que « récent » veut dire : en général, la création</td>
</tr>
<tr>
<td>Supprimer sans regarder d&#39;abord</td>
<td>Mauvaise condition, données perdues</td>
<td>Lancer le <code>SELECT</code>, puis supprimer dans une transaction</td>
</tr>
<tr>
<td>Une énorme suppression sur une grosse table</td>
<td>Verrous longs, appli lente, journal de transactions énorme</td>
<td>Supprimer par lots</td>
</tr>
<tr>
<td>Supprimer les fichiers avant les lignes</td>
<td>Des lignes qui pointent vers des fichiers absents</td>
<td>Supprimer les lignes d&#39;abord, puis les fichiers, en réessayant</td>
</tr>
</tbody></table>
</div>
<h2 id="en-bref">En bref</h2>
<ol>
<li>Classez les documents de chaque utilisateur par type avec <code>ROW_NUMBER() OVER (PARTITION BY user_id, type ORDER BY created_at DESC, id DESC)</code>.</li>
<li>Les lignes de rang 1 sont les plus récentes. Les lignes de rang supérieur à 1 (ou à N) sont les anciennes.</li>
<li>Regardez-les avec un <code>SELECT</code> avant de supprimer quoi que ce soit.</li>
<li>Supprimez avec <code>DELETE … USING</code> dans PostgreSQL, <code>DELETE … JOIN</code> dans MySQL, ou <code>WHERE EXISTS (une ligne plus récente)</code> sur les bases plus anciennes. Dans MongoDB, utilisez <code>$setWindowFields</code> et <code>deleteMany</code>.</li>
<li>Ajoutez un index sur <code>(user_id, type, created_at)</code>, utilisez une transaction, et supprimez par lots sur les grosses tables.</li>
<li>Empêchez les nouveaux doublons avec une contrainte d&#39;unicité et un upsert, ou nettoyez un utilisateur juste après chaque insertion.</li>
</ol>
`,headings:[{id:`la-table-d-exemple`,text:`La table d'exemple`},{id:`etape-1-classer-les-lignes-de-chaque-groupe`,text:`Étape 1 : classer les lignes de chaque groupe`},{id:`etape-2-regarder-avant-de-supprimer`,text:`Étape 2 : regarder avant de supprimer`},{id:`etape-3-supprimer-les-anciennes-lignes`,text:`Étape 3 : supprimer les anciennes lignes`},{id:`garder-les-n-derniers-au-lieu-d-un-seul`,text:`Garder les N derniers au lieu d'un seul`},{id:`un-seul-utilisateur-ou-tout-le-monde`,text:`Un seul utilisateur, ou tout le monde`},{id:`mongodb`,text:`MongoDB`},{id:`une-suppression-sure-et-rapide`,text:`Une suppression sûre et rapide`},{id:`empecher-les-doublons-de-revenir`,text:`Empêcher les doublons de revenir`},{id:`ce-qui-peut-mal-tourner`,text:`Ce qui peut mal tourner`},{id:`en-bref`,text:`En bref`}],parents:[],related:[{title:`Base de données\xA0: monter en charge verticalement ou horizontalement\xA0?`,description:`Votre base de données est le goulot d'étranglement. Faut-il acheter une plus grosse machine ou la répartir sur plusieurs ? Comparez la montée en charge verticale et horizontale d'une base sur les limites, le coût, la complexité et le risque, et suivez un ordre étape par étape qui évite le sharding tant que vous n'en avez pas vraiment besoin.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/scale-database-vertically-or-horizontally/`},{title:`La réplication et le sharding expliqués`,description:`Des copies pour la sécurité et les lectures, des partitions pour la taille. Comment marche la réplication d'une base de données, ce que casse le retard de réplication, comment choisir une clé de sharding, et les problèmes qu'apporte le sharding.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/replication-and-sharding-explained/`},{title:`LEAD et LAG en SQL, expliqués avec des exemples`,description:`LEAD() OVER lit une valeur dans la ligne suivante, et LAG() dans la ligne précédente, sans auto-jointure. La syntaxe, PARTITION BY et ORDER BY, les arguments offset et default, et comment s'en servir pour le temps entre deux commandes, l'évolution d'un mois sur l'autre et la dernière ligne d'un groupe.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/lead-and-lag-in-sql/`},{title:`Les index de base de données expliqués`,description:`Pourquoi une requête sur un million de lignes prend des secondes sans index et quelques millisecondes avec. Comment fonctionnent les index B-tree, les index composites et l'ordre des colonnes, les index couvrants, et ce que coûtent les index à l'écriture.`,date:`2026-12-18`,urlPath:`/fr/blog/databases/database-indexes-explained/`}],relatedPages:[]}})})}));