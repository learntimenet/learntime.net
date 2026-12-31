import{j as e,t}from"./LoaderHider-DJ_UegGN.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DR_mOA4m.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Comment estimer l'espace disque d'une application`,description:`Une méthode pas à pas pour estimer l'espace disque dont une application a besoin. Comptez ce que vous stockez, mesurez la taille réelle des fichiers, ajoutez la durée de conservation, les copies, le surcoût du système de fichiers et une marge, avec des exemples détaillés pour les uploads, les logs et les bases de données.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/how-to-estimate-filesystem-storage/`,html:`<p>Quelqu&#39;un demande « il nous faut un disque de quelle taille ? », et la réponse honnête est un calcul, pas une devinette. Vous comptez ce que l&#39;application écrit, vous mesurez la taille de chaque élément, vous multipliez par la durée de conservation et par le nombre de copies, puis vous ajoutez de la place pour le système de fichiers et pour la croissance de l&#39;année à venir. Fait une fois avec de vrais chiffres, ça prend un quart d&#39;heure et ça vous évite un disque plein à 3 heures du matin.</p>
<h2 id="la-formule">La formule</h2>
<p>Presque toute estimation de stockage est la même multiplication :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>stockage = éléments par jour × taille par élément × jours conservés × copies ÷ taux de remplissage max</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-table-scroll><table>
<thead>
<tr>
<th>Élément</th>
<th>Question à laquelle il répond</th>
<th>Exemple</th>
</tr>
</thead>
<tbody><tr>
<td>Éléments par jour</td>
<td>Combien de fichiers, de lignes ou de lignes de log écrit-on par jour ?</td>
<td>30 000 photos</td>
</tr>
<tr>
<td>Taille par élément</td>
<td>Quelle taille fait un élément, en moyenne, avec tout ce qui va avec ?</td>
<td>2,8 Mo</td>
</tr>
<tr>
<td>Jours conservés</td>
<td>Au bout de combien de temps le supprime-t-on ? « Jamais » veut dire : prévoir par an</td>
<td>365</td>
</tr>
<tr>
<td>Copies</td>
<td>Réplicas, sauvegardes, anciennes versions</td>
<td>3</td>
</tr>
<tr>
<td>Remplissage max</td>
<td>Jusqu&#39;où le disque peut-il se remplir avant que ça fasse mal ?</td>
<td>0,7 (plein à 70 %)</td>
</tr>
</tbody></table>
</div>
<p>Faites le calcul séparément pour chaque type de données (uploads, logs, base de données, sauvegardes), car chacun a sa propre taille, sa propre durée de conservation et ses propres copies. Puis additionnez.</p>
<h2 id="etape-1-lister-ce-que-l-application-ecrit">Étape 1 : lister ce que l&#39;application écrit</h2>
<p>Parcourez l&#39;application et notez tout ce qui finit sur le disque. On se souvient des données principales et on oublie le reste :</p>
<ul>
<li><strong>Fichiers des utilisateurs</strong> : uploads, pièces jointes, avatars, exports.</li>
<li><strong>Fichiers dérivés</strong> : miniatures, images redimensionnées, vidéos transcodées, PDF générés.</li>
<li><strong>Base de données</strong> : données des tables, index, journal d&#39;écriture anticipée (WAL), fichiers temporaires pour les gros tris.</li>
<li><strong>Logs</strong> : logs de l&#39;application, logs d&#39;accès, logs d&#39;audit.</li>
<li><strong>Caches et files</strong> : caches locaux, segments des files de messages, index de recherche.</li>
<li><strong>Sauvegardes et snapshots</strong> : souvent le plus gros poste, et souvent sur le même disque par erreur.</li>
<li><strong>Le système lui-même</strong> : OS, images de conteneurs, artefacts de build, quelques Go qui ne partent jamais.</li>
</ul>
<h2 id="etape-2-mesurer-la-taille-d-un-element">Étape 2 : mesurer la taille d&#39;un élément</h2>
<p>Ne devinez pas les tailles : mesurez-les sur de vraies données. Si l&#39;application tourne déjà quelque part, quelques commandes vous donnent les chiffres :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Taille totale d'un dossier, telle que le disque la compte</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">du</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -sh</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /var/app/uploads</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Nombre de fichiers qu'il contient</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">find</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /var/app/uploads</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -type</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> f</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> |</span><span style="color:#953800;--shiki-dark:#FFA657"> wc</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -l</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Taille moyenne des fichiers, en octets</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">find</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /var/app/uploads</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -type</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> f</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -printf</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> '%s\\n'</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> |</span><span style="color:#953800;--shiki-dark:#FFA657"> awk</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> '{ s += $1 } END { print s / NR }'</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># Remplissage de chaque disque, en espace et en inodes</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">df</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -h</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">df</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -i</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Pour une base de données, demandez à la base. Dans PostgreSQL, par exemple :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> relname,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">       pg_size_pretty(pg_total_relation_size(relid)) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> total_with_indexes,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">       n_live_tup </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> rows</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> pg_stat_user_tables</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> pg_total_relation_size(relid) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">LIMIT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 10</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Divisez le total par le nombre de lignes pour obtenir le nombre d&#39;octets par ligne, <strong>index compris</strong>. Les index ajoutent souvent 30 % à 100 % aux données de la table : une ligne qui fait 200 octets de colonnes peut donc coûter 400 octets sur le disque.</p>
<p>Si rien ne tourne encore, construisez un échantillon : uploadez 50 fichiers typiques, insérez 10 000 lignes réalistes, écrivez une minute de logs, puis mesurez le tout. Utilisez la <strong>moyenne</strong> pour les totaux, et regardez aussi les plus gros fichiers : si 1 % des uploads sont des vidéos de 500 Mo, elles représentent peut-être la moitié de votre stockage.</p>
<h2 id="etape-3-multiplier-par-le-temps">Étape 3 : multiplier par le temps</h2>
<p>Transformez le trafic en éléments par jour. Il y a <strong>86 400 secondes dans une journée</strong>, un nombre à retenir :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Débit</th>
<th>Par jour</th>
<th>Par an</th>
</tr>
</thead>
<tbody><tr>
<td>1 par seconde</td>
<td>86 400</td>
<td>~31,5 millions</td>
</tr>
<tr>
<td>100 par seconde</td>
<td>8,64 M</td>
<td>~3,15 milliards</td>
</tr>
<tr>
<td>1 Mo par seconde</td>
<td>86,4 Go</td>
<td>~31,5 To</td>
</tr>
<tr>
<td>10 000 uploads par jour</td>
<td>10 000</td>
<td>3,65 millions</td>
</tr>
</tbody></table>
</div>
<p>Décidez ensuite combien de temps chaque type de données reste :</p>
<ul>
<li><strong>Logs</strong> : en général de 7 à 90 jours, puis supprimés ou déplacés vers un stockage moins cher.</li>
<li><strong>Fichiers des utilisateurs et lignes de la base</strong> : en général conservés jusqu&#39;à ce que l&#39;utilisateur les supprime, donc prévoyez <strong>par an</strong> et refaites l&#39;estimation chaque année.</li>
<li><strong>Sauvegardes</strong> : dépend de la politique, par exemple 7 quotidiennes + 4 hebdomadaires + 12 mensuelles.</li>
</ul>
<p>Ajoutez la croissance : si le nombre d&#39;utilisateurs augmente de 5 % par mois, le trafic en fin d&#39;année vaut environ 1,8 fois celui du début (1,05¹² ≈ 1,8). Dimensionnez donc l&#39;année sur le chiffre le plus haut, pas sur celui d&#39;aujourd&#39;hui.</p>
<h2 id="etape-4-compter-les-copies">Étape 4 : compter les copies</h2>
<p>Un fichier dans l&#39;application est rarement un seul fichier sur le disque :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Copie</th>
<th>Facteur habituel</th>
</tr>
</thead>
<tbody><tr>
<td>RAID 1 ou volume en miroir</td>
<td>×2</td>
</tr>
<tr>
<td>Réplica de base de données</td>
<td>×1 par réplica</td>
</tr>
<tr>
<td>Stockage distribué (HDFS…)</td>
<td>×3 par défaut</td>
</tr>
<tr>
<td>Erasure coding (par exemple 4+2)</td>
<td>×1,5</td>
</tr>
<tr>
<td>Versioning des objets</td>
<td>dépend de la fréquence de modification des fichiers</td>
</tr>
<tr>
<td>Sauvegardes</td>
<td>copie complète + modifications gardées selon la politique</td>
</tr>
</tbody></table>
</div>
<p>Un stockage managé comme S3 ou un disque cloud réplique déjà en coulisses, et vous payez la taille que vous stockez, pas leurs copies. Vos propres réplicas et sauvegardes comptent quand même.</p>
<h2 id="etape-5-ajouter-le-surcout-du-systeme-de-fichiers">Étape 5 : ajouter le surcoût du système de fichiers</h2>
<p>Le disque ne contient jamais exactement ce que montre <code>ls</code>. Quatre choses consomment de la place :</p>
<p><strong>La taille des blocs.</strong> La plupart des systèmes de fichiers (ext4, XFS, NTFS) stockent les fichiers dans des blocs de 4 Kio par défaut : un fichier de 1 Ko prend donc quand même 4 Kio. Un million de fichiers de 1 Ko, c&#39;est 1 Go de données mais environ 4 Go de disque. Comparez les deux avec <code>du</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">du</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -sh</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --apparent-size</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /var/app/thumbnails</span><span style="color:#6E7781;--shiki-dark:#8B949E">   # somme des tailles des fichiers</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">du</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -sh</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /var/app/thumbnails</span><span style="color:#6E7781;--shiki-dark:#8B949E">                   # ce que le disque utilise vraiment</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Les inodes.</strong> Chaque fichier utilise un inode, et ext4 en crée un nombre fixe au formatage du disque : par défaut un pour 16 Kio, soit environ 61 millions pour un disque de 1 To. Une application qui écrit des millions de minuscules fichiers peut manquer d&#39;inodes alors que <code>df -h</code> montre encore de l&#39;espace libre. <code>df -i</code> le montre. XFS et Btrfs allouent les inodes à la demande et n&#39;ont pas ce problème de la même façon.</p>
<p><strong>L&#39;espace réservé.</strong> Par défaut, ext4 réserve 5 % du disque à root : un disque de 1 To montre donc environ 50 Go d&#39;espace libre en moins à votre application (<code>tune2fs -m 1</code> réduit cette réserve sur les disques de données).</p>
<p><strong>Les unités.</strong> Les disques sont vendus en unités décimales, et les systèmes d&#39;exploitation affichent souvent des unités binaires. Un disque « 1 To » fait 10¹² octets, que <code>df -h</code> affiche comme environ 931 Gio : 7 % de moins avant même d&#39;écrire quoi que ce soit.</p>
<h2 id="etape-6-garder-une-marge">Étape 6 : garder une marge</h2>
<p>Ne prévoyez jamais de remplir un disque à 100 %. Beaucoup de systèmes ralentissent ou se comportent mal bien avant :</p>
<ul>
<li>Les bases de données ont besoin d&#39;espace libre pour le vacuum, la reconstruction des index et les gros tris. Le <code>VACUUM FULL</code> de PostgreSQL demande de la place pour une copie complète de la table.</li>
<li>Les systèmes de fichiers se fragmentent et ralentissent quand ils approchent du plein, et ceux en copy-on-write comme Btrfs et ZFS peuvent avoir besoin d&#39;espace libre même pour supprimer des fichiers.</li>
<li>Les logs explosent pendant les incidents, précisément quand vous ne voulez pas d&#39;un disque plein.</li>
</ul>
<p>Une règle courante consiste à prévoir un disque <strong>rempli à 60 % ou 70 %</strong> à la fin de la période, avec une alerte à 80 %. Diviser par 0,7 ajoute environ 43 % à l&#39;estimation.</p>
<h2 id="exemple-detaille-une-application-de-photos">Exemple détaillé : une application de photos</h2>
<p>Une application de 100 000 utilisateurs, dont 10 % uploadent 3 photos par jour.</p>
<p><strong>Uploads</strong></p>
<ol>
<li>Éléments : 10 000 utilisateurs × 3 = <strong>30 000 photos par jour</strong>.</li>
<li>Taille : l&#39;original moyen mesuré fait 2,5 Mo, et trois tailles de miniatures ajoutent 0,3 Mo, soit <strong>2,8 Mo par photo</strong>.</li>
<li>Par jour : 30 000 × 2,8 Mo = <strong>84 Go par jour</strong>.</li>
<li>Par an : 84 Go × 365 ≈ <strong>30,7 To</strong>.</li>
<li>Copies : stockage objet qui réplique pour vous, plus une copie de sauvegarde dans une autre région : ×2, soit <strong>61,4 To</strong>.</li>
</ol>
<p><strong>Base de données</strong> (une ligne par photo, plus les likes et les commentaires)</p>
<ol>
<li>Mesuré : 1,2 Ko par photo sur l&#39;ensemble des tables, index compris.</li>
<li>30 000 × 1,2 Ko × 365 ≈ <strong>13 Go par an</strong>. Minuscule à côté des photos, ce qui est typique : les fichiers pèsent plus lourd que les métadonnées.</li>
<li>Base principale + 1 réplica + sauvegardes de 7 quotidiennes (incrémentales, disons ×1,5) : 13 Go × 3,5 ≈ <strong>46 Go</strong>.</li>
<li>Avec 70 % de remplissage max : 46 ÷ 0,7 ≈ <strong>66 Go</strong> par serveur de base de données. Achetez 100 Go pour avoir de la place pour une deuxième année.</li>
</ol>
<p><strong>Logs</strong></p>
<ol>
<li>50 requêtes par seconde en moyenne, 1 Ko par ligne de log : 50 Ko/s × 86 400 ≈ <strong>4,3 Go par jour</strong>.</li>
<li>Gzip réduit en général les logs texte de 5 à 10 fois : disons <strong>0,6 Go par jour</strong> une fois compressés.</li>
<li>30 jours conservés : ≈ <strong>18 Go</strong>, plus le fichier non compressé du jour, donc prévoyez <strong>25 Go</strong>.</li>
</ol>
<p><strong>Total pour la première année</strong> : environ 61 To de stockage objet, plus environ 100 Go par serveur de base de données et 25 Go de disque de logs par serveur d&#39;application. Le gros chiffre, ce sont clairement les photos, et c&#39;est là qu&#39;il faut faire des efforts : une meilleure compression (miniatures en WebP ou AVIF), la suppression des originaux que personne ne regarde, ou le déplacement des anciennes photos vers une classe de stockage plus froide et moins chère.</p>
<h2 id="les-erreurs-courantes">Les erreurs courantes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Erreur</th>
<th>Ce qui se passe</th>
<th>Solution</th>
</tr>
</thead>
<tbody><tr>
<td>Oublier les index</td>
<td>La base fait deux fois la taille prévue</td>
<td>Mesurer avec <code>pg_total_relation_size</code> ou équivalent</td>
</tr>
<tr>
<td>Oublier les fichiers dérivés</td>
<td>Les miniatures et les versions doublent le stockage des uploads</td>
<td>Lister tout ce que l&#39;application écrit (étape 1)</td>
</tr>
<tr>
<td>Des millions de minuscules fichiers sur ext4</td>
<td>« No space left on device » alors que <code>df -h</code> montre de l&#39;espace libre</td>
<td>Vérifier <code>df -i</code>, regrouper les petits fichiers, ou utiliser XFS</td>
</tr>
<tr>
<td>Sauvegardes sur le même disque</td>
<td>Le disque se remplit deux fois plus vite, et les sauvegardes ne servent à rien</td>
<td>Sauvegarder sur un autre disque, serveur ou bucket</td>
</tr>
<tr>
<td>Pas de rotation des logs</td>
<td>Un seul fichier de log grossit jusqu&#39;à remplir le disque</td>
<td>Faire tourner, compresser et supprimer avec logrotate</td>
</tr>
<tr>
<td>Prévoir un disque plein à 100 %</td>
<td>Écritures lentes, vacuums qui échouent, panne lors d&#39;un pic</td>
<td>Prévoir 70 % de remplissage, alerter à 80 %</td>
</tr>
<tr>
<td>Prendre le trafic d&#39;aujourd&#39;hui pour toute l&#39;année</td>
<td>Le disque est plein au huitième mois</td>
<td>Multiplier par la croissance attendue</td>
</tr>
<tr>
<td>Confondre Go et Gio</td>
<td>7 % à 10 % d&#39;espace en moins que prévu</td>
<td>Utiliser une seule unité, et se rappeler que <code>df</code> affiche des Gio</td>
</tr>
</tbody></table>
</div>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Listez tout ce que l&#39;application écrit : fichiers des utilisateurs, fichiers dérivés, base de données, logs, caches, sauvegardes.</li>
<li>Mesurez la taille réelle d&#39;un élément, index et miniatures compris, avec <code>du</code>, <code>find</code> et les fonctions de taille de la base elle-même.</li>
<li>Multipliez par le nombre d&#39;éléments par jour et par le nombre de jours de conservation ; prévoyez par an pour les données gardées indéfiniment, et ajoutez la croissance.</li>
<li>Multipliez par les copies : réplicas, RAID, sauvegardes, versions.</li>
<li>Ajoutez le surcoût du système de fichiers : blocs de 4 Kio, inodes, espace réservé, et Go ou Gio.</li>
<li>Divisez par 0,7 pour que le disque soit rempli à 70 % au plus en fin de période, alertez à 80 %, et refaites l&#39;estimation avec de vrais chiffres tous les quelques mois.</li>
</ol>
`,headings:[{id:`la-formule`,text:`La formule`},{id:`etape-1-lister-ce-que-l-application-ecrit`,text:`Étape 1 : lister ce que l'application écrit`},{id:`etape-2-mesurer-la-taille-d-un-element`,text:`Étape 2 : mesurer la taille d'un élément`},{id:`etape-3-multiplier-par-le-temps`,text:`Étape 3 : multiplier par le temps`},{id:`etape-4-compter-les-copies`,text:`Étape 4 : compter les copies`},{id:`etape-5-ajouter-le-surcout-du-systeme-de-fichiers`,text:`Étape 5 : ajouter le surcoût du système de fichiers`},{id:`etape-6-garder-une-marge`,text:`Étape 6 : garder une marge`},{id:`exemple-detaille-une-application-de-photos`,text:`Exemple détaillé : une application de photos`},{id:`les-erreurs-courantes`,text:`Les erreurs courantes`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Docker ou Kubernetes\xA0: ce que fait chacun et quand il vous faut les deux`,description:`Docker crée et lance des conteneurs ; Kubernetes en fait tourner beaucoup sur plusieurs machines et les garde en bonne santé. Voyez ce que fait chacun, comment ils s'assemblent, les pods, deployments et services, et quand Docker Compose suffit.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/docker-vs-kubernetes/`},{title:`Docker ou machines virtuelles\xA0: quelle différence\xA0?`,description:`Une machine virtuelle fait tourner un système d'exploitation complet sur un hyperviseur ; un conteneur Docker est un processus qui partage le noyau de l'hôte. Découvrez comment chacun fonctionne, comment ils se comparent en taille, en vitesse et en isolation, et quand choisir l'un ou l'autre.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/docker-vs-virtual-machines/`},{title:`Files de messages et event streaming expliqués`,description:`Pourquoi les systèmes placent une file entre leurs services. Files de messages ou flux d'événements comme Kafka, livraison au moins une fois et consommateurs idempotents, retries et dead-letter queues, ordre des messages et backpressure.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/message-queues-explained/`},{title:`L'architecture en couches expliquée\xA0: controller, service, repository`,description:`Comment fonctionne l'architecture classique controller → service → repository dans Spring Boot, ce que chaque couche doit faire ou non, les problèmes qu'elle rencontre quand l'application grandit, et comment la garder propre.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/layered-architecture-explained/`}],relatedPages:[]}})})}));