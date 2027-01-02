import{j as e,t}from"./LoaderHider-CjjCCztx.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C5tdVgf9.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Comprendre les permissions des fichiers Linux, de chmod 755 à 644`,description:`Comment fonctionnent les permissions des fichiers sous Linux, expliqué simplement : lire rwxr-xr-x dans ls -l, le propriétaire, le groupe et les autres, ce que lecture, écriture et exécution veulent dire pour un fichier et un dossier, chmod avec des chiffres (755, 644, 600) et des lettres (u+x), chown, umask et les bits spéciaux.`,date:`2026-12-22`,urlPath:`/fr/blog/essentials/linux-file-permissions-explained/`,html:`<p>Vous écrivez un petit script, vous lancez <code>./deploy.sh</code>, et le terminal répond <code>Permission denied</code>. Ou bien SSH refuse votre clé parce qu&#39;elle est « trop ouverte ». Ou encore un serveur web n&#39;arrive pas à lire un fichier que vous ouvrez sans problème. Ces trois cas ont la même origine : les <strong>permissions des fichiers</strong>, c&#39;est-à-dire les règles que Linux (comme macOS et tous les systèmes de type Unix) applique pour décider qui peut lire, modifier ou exécuter chaque fichier. Elles paraissent obscures au début, avec leurs <code>-rwxr-xr-x</code> et leurs <code>chmod 755</code>, mais elles reposent sur quelques idées seulement. Ce guide les explique une par une.</p>
<h2 id="qui-le-proprietaire-le-groupe-et-les-autres">Qui : le propriétaire, le groupe et les autres</h2>
<p>Chaque fichier et chaque dossier a un <strong>propriétaire</strong> (un utilisateur) et un <strong>groupe</strong>. Un groupe est une liste d&#39;utilisateurs qui porte un nom, comme <code>developers</code> ou <code>www-data</code>. Quand vous essayez d&#39;ouvrir un fichier, Linux vous range dans l&#39;une de ces trois classes :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Classe</th>
<th>Lettre</th>
<th>Qui</th>
</tr>
</thead>
<tbody><tr>
<td>Propriétaire</td>
<td><code>u</code></td>
<td>L&#39;utilisateur à qui appartient le fichier (souvent, son créateur)</td>
</tr>
<tr>
<td>Groupe</td>
<td><code>g</code></td>
<td>Les membres du groupe du fichier, sauf le propriétaire</td>
</tr>
<tr>
<td>Autres</td>
<td><code>o</code></td>
<td>Tous les autres utilisateurs de la machine</td>
</tr>
</tbody></table>
</div>
<p>Chaque classe a ses propres permissions. C&#39;est pour cela que vous les voyez trois fois de suite.</p>
<p>Un détail surprend souvent : Linux examine les classes <strong>dans l&#39;ordre</strong> et s&#39;arrête à la première qui correspond. Si vous êtes le propriétaire, seules les permissions du propriétaire s&#39;appliquent à vous, même si le groupe en a davantage. Un fichier en <code>----rwx---</code> ne peut pas être lu par son propre propriétaire, alors que son groupe peut le lire.</p>
<h2 id="quoi-lecture-ecriture-et-execution">Quoi : lecture, écriture et exécution</h2>
<p>Il existe trois permissions, et chacune est soit activée, soit désactivée :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Permission</th>
<th>Lettre</th>
<th>Sur un fichier</th>
<th>Sur un dossier</th>
</tr>
</thead>
<tbody><tr>
<td>Lecture</td>
<td><code>r</code></td>
<td>Voir son contenu</td>
<td>Lister les noms des fichiers qu&#39;il contient</td>
</tr>
<tr>
<td>Écriture</td>
<td><code>w</code></td>
<td>Modifier son contenu</td>
<td>Y créer, supprimer et renommer des fichiers</td>
</tr>
<tr>
<td>Exécution</td>
<td><code>x</code></td>
<td>Le lancer comme un programme ou un script</td>
<td>Y entrer avec <code>cd</code> et ouvrir les fichiers qu&#39;il contient</td>
</tr>
</tbody></table>
</div>
<p>La colonne des dossiers est plus importante qu&#39;il n&#39;y paraît :</p>
<ul>
<li>Pour ouvrir <code>/srv/app/config.json</code>, il vous faut <code>x</code> sur <code>/</code>, sur <code>/srv</code> et sur <code>/srv/app</code>, puis <code>r</code> sur le fichier lui-même. Il suffit d&#39;un dossier sans <code>x</code> sur le chemin pour obtenir <code>Permission denied</code>, quelles que soient les permissions du fichier.</li>
<li><strong>Supprimer un fichier, c&#39;est modifier son dossier</strong>, pas le fichier. Avec <code>w</code> et <code>x</code> sur un dossier, vous pouvez y supprimer un fichier, même un fichier que vous ne pouvez pas lire. (Le sticky bit, présenté plus bas, est l&#39;exception.)</li>
<li><code>r</code> sans <code>x</code> sur un dossier permet de voir les noms, mais pas d&#39;ouvrir quoi que ce soit. <code>x</code> sans <code>r</code> permet d&#39;ouvrir un fichier dont vous connaissez déjà le nom exact, mais pas de lister le dossier.</li>
</ul>
<h2 id="lire-ls-l">Lire ls -l</h2>
<p><code>ls -l</code> affiche les permissions dans la première colonne :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ls</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -l</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>-rwxr-xr-x 1 sam developers  812 Dec 18 09:12 deploy.sh</span></span>
<span class="line"><span>-rw-r--r-- 1 sam developers 2048 Dec 18 09:10 notes.txt</span></span>
<span class="line"><span>drwxr-xr-x 2 sam developers 4096 Dec 18 09:05 site</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Décomposons <code>-rwxr-xr-x</code> : un caractère pour le type, puis trois groupes de trois.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span> -    rwx           r-x     r-x</span></span>
<span class="line"><span>type  propriétaire  groupe  autres</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li>Le premier caractère est le type : <code>-</code> pour un fichier ordinaire, <code>d</code> pour un dossier (directory), <code>l</code> pour un lien symbolique.</li>
<li><code>rwx</code> : le propriétaire, <code>sam</code>, peut lire, modifier et lancer <code>deploy.sh</code>.</li>
<li><code>r-x</code> : les membres de <code>developers</code> peuvent le lire et le lancer, mais pas le modifier. Un <code>-</code> signifie « cette permission est désactivée ».</li>
<li><code>r-x</code> : tous les autres peuvent aussi le lire et le lancer.</li>
</ul>
<p>Les colonnes suivantes sont le nombre de liens, le propriétaire, le groupe, la taille en octets, la date de dernière modification et le nom. Sous macOS, vous verrez parfois un <code>@</code> ou un <code>+</code> après les permissions : ce sont des attributs étendus et des listes de contrôle d&#39;accès, dont ce guide reparle à la fin.</p>
<h2 id="les-permissions-en-chiffres-755-644-et-les-autres">Les permissions en chiffres : 755, 644 et les autres</h2>
<p>Chaque permission a une valeur : <strong>la lecture vaut 4, l&#39;écriture vaut 2, l&#39;exécution vaut 1</strong>. Additionnez celles qui sont activées, et chaque classe devient un seul chiffre de 0 à 7 :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Chiffre</th>
<th>Lettres</th>
<th>Signifie</th>
</tr>
</thead>
<tbody><tr>
<td>7</td>
<td><code>rwx</code></td>
<td>4 + 2 + 1 : tout</td>
</tr>
<tr>
<td>6</td>
<td><code>rw-</code></td>
<td>4 + 2 : lecture et écriture</td>
</tr>
<tr>
<td>5</td>
<td><code>r-x</code></td>
<td>4 + 1 : lecture et exécution</td>
</tr>
<tr>
<td>4</td>
<td><code>r--</code></td>
<td>lecture seule</td>
</tr>
<tr>
<td>0</td>
<td><code>---</code></td>
<td>rien</td>
</tr>
</tbody></table>
</div>
<p>Trois chiffres, un par classe, dans l&#39;ordre propriétaire, groupe, autres. <code>rwxr-xr-x</code> donne donc <code>7</code> <code>5</code> <code>5</code>, soit <strong>755</strong>. Pourquoi ces valeurs ? 4, 2 et 1 sont les trois bits d&#39;un nombre binaire : chaque combinaison donne donc une somme différente. C&#39;est aussi pour cela que cette écriture s&#39;appelle la notation <strong>octale</strong> : chaque chiffre est un nombre en base 8.</p>
<p>Voici les modes que vous utiliserez la plupart du temps :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Mode</th>
<th>Lettres</th>
<th>Usage courant</th>
</tr>
</thead>
<tbody><tr>
<td><code>644</code></td>
<td><code>rw-r--r--</code></td>
<td>Fichiers ordinaires : vous modifiez, tout le monde peut lire (HTML, configuration, code)</td>
</tr>
<tr>
<td><code>755</code></td>
<td><code>rwxr-xr-x</code></td>
<td>Scripts, programmes et dossiers : tout le monde peut les lancer ou y entrer</td>
</tr>
<tr>
<td><code>600</code></td>
<td><code>rw-------</code></td>
<td>Secrets que vous seul pouvez lire : clés privées SSH, fichiers <code>.env</code></td>
</tr>
<tr>
<td><code>700</code></td>
<td><code>rwx------</code></td>
<td>Dossiers privés, comme <code>~/.ssh</code></td>
</tr>
<tr>
<td><code>400</code></td>
<td><code>r--------</code></td>
<td>Secrets en lecture seule, pour ne pas les écraser par erreur</td>
</tr>
<tr>
<td><code>777</code></td>
<td><code>rwxrwxrwx</code></td>
<td>Tout le monde peut tout faire. Presque toujours la mauvaise réponse</td>
</tr>
</tbody></table>
</div>
<p>Pour afficher le mode d&#39;un fichier en chiffres sous Linux, utilisez <code>stat</code> (sous macOS, c&#39;est <code>stat -f &#39;%A %N&#39;</code>) :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">stat</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -c</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> '%a %A %n'</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> notes.txt</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>755 -rwxr-xr-x deploy.sh</span></span>
<span class="line"><span>644 -rw-r--r-- notes.txt</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Pour passer des chiffres aux lettres, et inversement, sans faire les additions, utilisez le <a href="/fr/tools/chmod-calculator/">calculateur chmod</a>.</p>
<h2 id="changer-les-permissions-avec-chmod">Changer les permissions avec chmod</h2>
<p><code>chmod</code> (change mode) change les permissions. Vous ne pouvez changer le mode que des fichiers qui vous appartiennent, sauf si vous êtes root. La commande accepte soit un nombre, soit des lettres.</p>
<p><strong>Avec un nombre</strong>, vous définissez les neuf permissions d&#39;un coup :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 755</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">     # rwxr-xr-x</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 644</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> index.html</span><span style="color:#6E7781;--shiki-dark:#8B949E">    # rw-r--r--</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 600</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> ~/.ssh/id_ed25519</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Avec des lettres</strong>, vous ne changez que ce que vous nommez. On écrit <em>qui</em>, puis <code>+</code> (ajouter), <code>-</code> (retirer) ou <code>=</code> (définir exactement), puis les permissions :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +x</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">      # ajoute l'exécution pour tous (respecte l'umask)</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> u+x</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">     # ajoute l'exécution pour le propriétaire seulement</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> g-w</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> report.csv</span><span style="color:#6E7781;--shiki-dark:#8B949E">    # retire l'écriture au groupe</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> o=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> secrets.txt</span><span style="color:#6E7781;--shiki-dark:#8B949E">    # les autres n'ont aucun droit</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> u=rw,go=r</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> a.txt</span><span style="color:#6E7781;--shiki-dark:#8B949E">   # équivaut à 644</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>u</code>, <code>g</code> et <code>o</code> sont les trois classes, et <code>a</code> (all) les désigne toutes. Les lettres sont pratiques pour ajouter une permission sans toucher au reste ; les chiffres sont plus clairs quand vous voulez un résultat exact.</p>
<p>Voici comment réparer le script de l&#39;introduction :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">./deploy.sh</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>bash: ./deploy.sh: Permission denied</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +x</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">./deploy.sh</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Sans <code>x</code>, vous pouvez quand même le lancer avec <code>bash deploy.sh</code> : c&#39;est alors <code>bash</code> qui s&#39;exécute, et il a seulement besoin de <em>lire</em> le fichier.</p>
<h3 id="changer-tout-un-dossier">Changer tout un dossier</h3>
<p><code>chmod -R</code> change un dossier et tout ce qu&#39;il contient. Attention aux chiffres ici : <code>chmod -R 755 site/</code> rend aussi exécutables tous les fichiers HTML et toutes les images, ce qui n&#39;est pas propre et parfois risqué. Il y a deux meilleures façons de faire :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># X majuscule : exécution seulement pour les dossiers (et les fichiers qui l'ont déjà)</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -R</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> u=rwX,go=rX</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> site/</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Ou les dossiers et les fichiers séparément</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">find</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> site</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -type</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> d</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -exec</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 755</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> {}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">find</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> site</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -type</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> f</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -exec</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chmod</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 644</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> {}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="changer-le-proprietaire-avec-chown">Changer le propriétaire avec chown</h2>
<p><code>chown</code> (change owner) donne un fichier à un autre utilisateur et, si vous le souhaitez, à un autre groupe. Seul root peut donner un fichier à quelqu&#39;un d&#39;autre : vous utiliserez donc presque toujours <code>sudo</code>.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">sudo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chown</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> sam</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">             # nouveau propriétaire</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">sudo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chown</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> sam:developers</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> deploy.sh</span><span style="color:#6E7781;--shiki-dark:#8B949E">  # nouveau propriétaire et nouveau groupe</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">sudo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> chown</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -R</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> www-data:www-data</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /var/www/site</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Pour ne changer que le groupe, utilisez <code>chgrp developers deploy.sh</code> ou <code>chown :developers deploy.sh</code>. Vous pouvez attribuer vos propres fichiers à n&#39;importe quel groupe dont vous êtes membre, sans <code>sudo</code>. Pour voir votre utilisateur et vos groupes, lancez <code>id</code>.</p>
<p>Un cas réel fréquent : un serveur web comme nginx s&#39;exécute avec l&#39;utilisateur <code>www-data</code> (sur Debian et Ubuntu). Si vos fichiers sont en <code>600</code> et vous appartiennent, il ne peut pas les lire, et les visiteurs reçoivent une erreur 403. Les passer en <code>644</code>, ou donner le groupe à <code>www-data</code>, règle le problème. Les passer en <code>777</code> le « règle » aussi, mais permet à n&#39;importe quel processus de la machine de réécrire votre site.</p>
<h2 id="les-permissions-par-defaut-umask">Les permissions par défaut : umask</h2>
<p>Quand un programme crée un fichier, il demande en général <code>666</code> (<code>rw-rw-rw-</code>), et <code>777</code> pour un dossier. L&#39;<strong>umask</strong> retire ensuite certains bits. La plupart des systèmes utilisent un umask de <code>022</code>, qui retire l&#39;écriture au groupe et aux autres :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Création</th>
<th>Demandé</th>
<th>Retiré par l&#39;umask <code>022</code></th>
<th>Résultat</th>
</tr>
</thead>
<tbody><tr>
<td>Fichier</td>
<td><code>666</code></td>
<td><code>022</code></td>
<td><code>644</code></td>
</tr>
<tr>
<td>Dossier</td>
<td><code>777</code></td>
<td><code>022</code></td>
<td><code>755</code></td>
</tr>
</tbody></table>
</div>
<p>C&#39;est pour cela que, sur la plupart des machines, les nouveaux fichiers sont en <code>644</code> et les nouveaux dossiers en <code>755</code>. Vérifiez le vôtre avec <code>umask</code>. Un umask de <code>077</code> rend privé tout ce que vous créez (<code>600</code> et <code>700</code>), ce qui convient bien à un serveur partagé.</p>
<p>L&#39;umask n&#39;ajoute jamais <code>x</code> aux nouveaux fichiers : un programme doit le demander, ou bien vous l&#39;ajoutez avec <code>chmod +x</code>. C&#39;est pour cela que vos nouveaux scripts ne peuvent pas être lancés tant que vous ne l&#39;avez pas fait.</p>
<h2 id="les-bits-speciaux-setuid-setgid-et-sticky">Les bits spéciaux : setuid, setgid et sticky</h2>
<p>Il existe un quatrième chiffre, écrit avant les trois autres, pour trois bits spéciaux. Vous les verrez plus souvent que vous ne les définirez :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Bit</th>
<th>Valeur</th>
<th>Sur un fichier</th>
<th>Sur un dossier</th>
</tr>
</thead>
<tbody><tr>
<td>setuid</td>
<td>4</td>
<td>Le programme s&#39;exécute avec l&#39;identité du propriétaire</td>
<td>Ignoré sous Linux</td>
</tr>
<tr>
<td>setgid</td>
<td>2</td>
<td>Le programme s&#39;exécute avec le groupe du fichier</td>
<td>Les nouveaux fichiers créés dedans reçoivent le groupe du dossier</td>
</tr>
<tr>
<td>sticky</td>
<td>1</td>
<td>Ignoré sous Linux</td>
<td>Seul le propriétaire d&#39;un fichier peut l&#39;y supprimer ou le renommer</td>
</tr>
</tbody></table>
</div>
<p>Voici deux exemples visibles sur presque toutes les machines Linux :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ls</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -l</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /usr/bin/passwd</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ls</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -ld</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /tmp</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>-rwsr-xr-x 1 root root 64152 May 30  2024 /usr/bin/passwd</span></span>
<span class="line"><span>drwxrwxrwt 5 root root  4096 Dec 18 09:20 /tmp</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li>Le <code>s</code> à la place du <code>x</code> du propriétaire est le setuid (mode <code>4755</code>). <code>passwd</code> appartient à root et s&#39;exécute donc en tant que root, ce qui vous permet de changer votre propre mot de passe dans <code>/etc/shadow</code>, un fichier que vous ne pouvez normalement pas lire.</li>
<li>Le <code>t</code> à la fin des permissions de <code>/tmp</code> est le sticky bit (mode <code>1777</code>). Tout le monde peut écrire dans <code>/tmp</code>, mais personne ne peut y supprimer les fichiers des autres.</li>
<li>Un dossier setgid (<code>chmod 2775 shared/</code>) est utile pour une équipe : chaque fichier créé dedans appartient au groupe de l&#39;équipe, et non au groupe de la personne qui l&#39;a créé.</li>
</ul>
<p>Un <code>S</code> ou un <code>T</code> majuscule signifie que le bit spécial est activé, mais que le <code>x</code> en dessous ne l&#39;est pas. C&#39;est en général une erreur.</p>
<h2 id="ou-vous-rencontrez-les-permissions-au-quotidien">Où vous rencontrez les permissions au quotidien</h2>
<ul>
<li><strong>Les clés SSH.</strong> SSH refuse une clé privée que d&#39;autres peuvent lire, avec le message <code>WARNING: UNPROTECTED PRIVATE KEY FILE!</code>. Corrigez cela avec <code>chmod 600 ~/.ssh/id_ed25519</code> et <code>chmod 700 ~/.ssh</code>. Voir <a href="/fr/blog/essentials/how-ssh-works/">comment fonctionne SSH</a>.</li>
<li><strong>Git.</strong> Git n&#39;enregistre qu&#39;une seule permission : si un fichier est exécutable ou non. Elle apparaît sous la forme du mode <code>100755</code> ou <code>100644</code> dans un diff. Si un collègue sous Windows ne peut pas la définir, lancez <code>git update-index --chmod=+x deploy.sh</code>, puis faites un commit.</li>
<li><strong>Docker.</strong> Un script copié dans une image garde son mode : <code>exec ./entrypoint.sh: permission denied</code> signifie donc qu&#39;il a perdu son <code>x</code> en route. Lancez <code>chmod +x</code> avant le build, ou utilisez <code>COPY --chmod=755 entrypoint.sh /app/</code> (il faut BuildKit, le builder par défaut des versions récentes de Docker).</li>
<li><strong>Root.</strong> L&#39;utilisateur root échappe complètement aux vérifications de lecture et d&#39;écriture. Pour l&#39;exécution, il faut quand même au moins un bit <code>x</code> quelque part sur le fichier. C&#39;est pour cela que <code>sudo</code> « règle » les erreurs de permission, et que tout lancer avec <code>sudo</code> cache les vrais problèmes.</li>
</ul>
<h2 id="au-dela-de-rwx-les-acl">Au-delà de rwx : les ACL</h2>
<p>Le modèle propriétaire-groupe-autres ne permet pas de dire « Sam et Lee peuvent écrire, et personne d&#39;autre ». Pour cela, Linux propose les <strong>listes de contrôle d&#39;accès</strong> (ACL, access control lists) : des règles supplémentaires pour des utilisateurs et des groupes précis, que l&#39;on affiche avec <code>getfacl</code> et que l&#39;on définit avec <code>setfacl</code>. Un <code>+</code> après les permissions dans <code>ls -l</code> indique qu&#39;un fichier en a une. La plupart des projets n&#39;en ont jamais besoin ; quand c&#39;est le cas, les permissions classiques présentées plus haut restent la base. Windows utilise un système différent, entièrement construit sur des ACL : c&#39;est pour cela que les permissions peuvent sembler étranges sur des fichiers partagés entre les deux.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Chaque fichier a un propriétaire, un groupe et trois jeux de permissions : pour le propriétaire, pour le groupe et pour tous les autres.</li>
<li>Chaque jeu se compose de <code>r</code> (lecture), <code>w</code> (écriture) et <code>x</code> (exécution). Sur un dossier, <code>x</code> permet d&#39;y entrer et <code>w</code> d&#39;y créer et d&#39;y supprimer des fichiers.</li>
<li>En chiffres, la lecture vaut 4, l&#39;écriture 2 et l&#39;exécution 1 : <code>755</code> correspond donc à <code>rwxr-xr-x</code> et <code>644</code> à <code>rw-r--r--</code>.</li>
<li><code>chmod</code> change les permissions (<code>chmod 644 file</code>, <code>chmod u+x script.sh</code>), <code>chown</code> change le propriétaire, et l&#39;umask (en général <code>022</code>) fixe les valeurs par défaut.</li>
<li>Utilisez <code>644</code> pour les fichiers, <code>755</code> pour les scripts et les dossiers, <code>600</code> pour les secrets, et évitez <code>777</code>.</li>
</ol>
`,headings:[{id:`qui-le-proprietaire-le-groupe-et-les-autres`,text:`Qui : le propriétaire, le groupe et les autres`},{id:`quoi-lecture-ecriture-et-execution`,text:`Quoi : lecture, écriture et exécution`},{id:`lire-ls-l`,text:`Lire ls -l`},{id:`les-permissions-en-chiffres-755-644-et-les-autres`,text:`Les permissions en chiffres : 755, 644 et les autres`},{id:`changer-les-permissions-avec-chmod`,text:`Changer les permissions avec chmod`},{id:`changer-le-proprietaire-avec-chown`,text:`Changer le propriétaire avec chown`},{id:`les-permissions-par-defaut-umask`,text:`Les permissions par défaut : umask`},{id:`les-bits-speciaux-setuid-setgid-et-sticky`,text:`Les bits spéciaux : setuid, setgid et sticky`},{id:`ou-vous-rencontrez-les-permissions-au-quotidien`,text:`Où vous rencontrez les permissions au quotidien`},{id:`au-dela-de-rwx-les-acl`,text:`Au-delà de rwx : les ACL`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Processus ou thread, la différence expliquée simplement`,description:`La différence entre un processus et un thread en termes simples : ce que chacun possède, ce que les threads partagent, comment les voir avec ps et /proc, les changements de contexte, les race conditions, et quand utiliser des processus ou des threads.`,date:`2026-12-22`,urlPath:`/fr/blog/essentials/processes-vs-threads/`},{title:`12 projets web concrets pour maîtriser HTML, CSS et JavaScript`,description:`Construisez et déployez 12 applications web concrètes : liste de tâches, application météo, lecteur audio, générateur de QR code et bien d'autres. Parfait pour votre portfolio, avec le code source complet !`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/12-practical-web-projects-using-html-css-and-javascript/`},{title:`Claude Certified Associate (Foundations)\xA0: guide de révision`,description:`Ce que couvre l'examen Claude Certified Associate – Foundations, domaine par domaine, avec les notions à connaître, des conseils pour l'examen, un plan de révision et un examen blanc gratuit pour vérifier que vous êtes prêt.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/claude-certified-associate-foundations-study-guide/`},{title:`Comment annuler presque tout dans Git`,description:`Un commit sur la mauvaise branche, une branche supprimée, ou un push que vous n'auriez pas dû faire ? Voici comment réparer les erreurs Git courantes, des changements non indexés aux commits perdus, et quelles commandes sont sûres sur une branche partagée.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/how-to-undo-almost-anything-in-git/`}],relatedPages:[]},learningPaths:[{slug:`docker`,name:`Docker`,href:`/blog/essentials/linux-file-permissions-explained/`,stepNumber:10,stepCount:19,stageNumber:3,stageTitle:`Écrire des Dockerfiles`,previous:{href:`/fr/learning-paths/docker/multi-stage-builds-and-small-secure-docker-images/`,title:`Les builds multi-stage et les images Docker légères et sûres`},next:{href:`/fr/learning-paths/docker/docker-volumes-and-bind-mounts-explained/`,title:`Les volumes et les bind mounts Docker, expliqués`}},{slug:`devops`,name:`le DevOps`,href:`/blog/essentials/linux-file-permissions-explained/`,stepNumber:3,stepCount:44,stageNumber:1,stageTitle:`Linux et le shell`,previous:{href:`/fr/learning-paths/devops/linux-playground/`,title:`Bac à sable terminal Linux`},next:{href:`/fr/learning-paths/devops/bash-scripting-for-devops-variables-loops-exit-codes-and-errors/`,title:`Les scripts Bash pour le DevOps\xA0: variables, boucles, codes de sortie et erreurs`}},{slug:`cyber-security`,name:`la cybersécurité`,href:`/blog/essentials/linux-file-permissions-explained/`,stepNumber:8,stepCount:32,stageNumber:2,stageTitle:`Linux et petits scripts`,previous:{href:`/fr/learning-paths/cyber-security/linux-playground/`,title:`Bac à sable terminal Linux`},next:{href:`/fr/learning-paths/cyber-security/how-ssh-works/`,title:`Comment fonctionne SSH, expliqué étape par étape`}}]})})}));