import{j as e,t}from"./LoaderHider-D6mFFCH-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-Dvl7sJTW.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`nginx2root\xA0: ce que les nouvelles failles de nginx apprennent sur la protection de votre origine`,description:`En novembre 2026, dix vulnérabilités de nginx ont été révélées, dont cinq bugs de corruption mémoire baptisés nginx2root. Pourquoi un proxy placé devant nginx protège de certaines et pas des autres, ce que veut dire «\xA0protéger l'origine\xA0», et la checklist pour sécuriser vos propres serveurs.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/cloudflare-nginx2root/`,html:`<p>nginx fait tourner une énorme part du web, comme serveur web, reverse proxy et load balancer. Le 18 novembre 2026, F5 et nginx.org ont révélé <strong>dix vulnérabilités de nginx</strong>, dont cinq bugs de corruption mémoire surnommés <strong>nginx2root</strong>. Ils peuvent permettre à un attaquant non connecté d&#39;exécuter des commandes sur le serveur. Le blog de Cloudflare a expliqué quels clients étaient protégés, et pourquoi. Ces raisons valent pour toute architecture avec un proxy devant un serveur.</p>
<h2 id="ce-qui-s-est-passe">Ce qui s&#39;est passé</h2>
<p>D&#39;après l&#39;article de Cloudflare et les bulletins de sécurité qu&#39;il résume :</p>
<ul>
<li>Les bugs les plus graves se trouvent dans la gestion de <strong>HTTP/2 et HTTP/3</strong> par nginx. Des requêtes spécialement construites les déclenchent.</li>
<li>Un bug se trouve dans le module <strong>mail proxy</strong> (IMAP, POP3, SMTP).</li>
<li>Au 19 novembre, Cloudflare disait n&#39;avoir vu aucune attaque exploitant les cinq failles nginx2root, même si une preuve de concept limitée avait été publiée.</li>
<li>La correction consiste à <strong>mettre à jour nginx et à le redémarrer</strong>. Les résumés publiés citent nginx 1.31.9 et 1.30.7 comme versions corrigées ; vérifiez sur <a href="https://nginx.org/">nginx.org</a> les versions qui vous concernent.</li>
</ul>
<h2 id="pourquoi-un-proxy-protege-de-certains-bugs">Pourquoi un proxy protège de certains bugs</h2>
<p>Quand un site est derrière le proxy de Cloudflare, le navigateur du visiteur ne parle jamais à votre nginx. Cloudflare <strong>termine la connexion HTTP/2 ou HTTP/3 du visiteur sur ses propres serveurs</strong> et ouvre une connexion séparée vers les vôtres. Une trame HTTP/2 malveillante atteint le logiciel de Cloudflare, pas le code HTTP/2 de nginx.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Navigateur ──HTTP/2──► Cloudflare edge ──nouvelle connexion──► votre nginx</span></span>
<span class="line"><span>          l'attaque s'arrête ici             requêtes saines uniquement</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Voilà pourquoi Cloudflare affirme que les origines derrière son proxy HTTP sont protégées des bugs HTTP/2 et HTTP/3, sans aucune règle à activer. Le même raisonnement vaut pour tout reverse proxy ou load balancer qui termine lui-même les connexions.</p>
<h2 id="pourquoi-il-ne-protege-pas-des-autres">Pourquoi il ne protège pas des autres</h2>
<p>Cette protection a des limites, et c&#39;est justement la partie utile :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Situation</th>
<th>Protégé par le proxy ?</th>
<th>Pourquoi</th>
</tr>
</thead>
<tbody><tr>
<td>Bug HTTP/2 ou HTTP/3, nom d&#39;hôte proxifié</td>
<td>Oui</td>
<td>La connexion s&#39;arrête au proxy</td>
</tr>
<tr>
<td>Bug du mail proxy (IMAP, POP3, SMTP)</td>
<td>Non</td>
<td>Le proxy HTTP ne transporte pas les mails</td>
</tr>
<tr>
<td>Enregistrement DNS seul (sans proxy)</td>
<td>Non</td>
<td>Les visiteurs se connectent directement à votre serveur</td>
</tr>
<tr>
<td>Origine joignable par son adresse IP</td>
<td>Non</td>
<td>Un attaquant contourne le proxy et s&#39;adresse au serveur</td>
</tr>
</tbody></table>
</div>
<p>C&#39;est la dernière ligne qu&#39;on oublie. Si votre serveur répond à tout le monde sur le port 443, un attaquant qui trouve son adresse IP (dans d&#39;anciens enregistrements DNS, des certificats ou des scans) envoie l&#39;attaque directement à nginx.</p>
<h2 id="verrouillez-l-origine">Verrouillez l&#39;origine</h2>
<p>Un proxy ne protège qu&#39;une origine <strong>impossible à joindre autrement</strong> :</p>
<ul>
<li><strong>Les tunnels sortants uniquement</strong>, comme Cloudflare Tunnel : votre serveur ouvre une connexion sortante vers le proxy et n&#39;expose aucun port entrant.</li>
<li><strong>Les listes d&#39;autorisation du pare-feu</strong> : acceptez HTTP et HTTPS uniquement depuis les plages d&#39;adresses IP publiées par le proxy.</li>
<li><strong>Les authenticated origin pulls</strong> : le proxy présente un certificat client, et l&#39;origine refuse les requêtes qui n&#39;en ont pas.</li>
</ul>
<h2 id="la-checklist">La checklist</h2>
<ol>
<li><strong>Mettez à jour d&#39;abord.</strong> Un proxy vous fait gagner du temps ; il ne remplace pas la mise à jour et le redémarrage de nginx.</li>
<li><strong>Trouvez tous vos nginx</strong> : les outils internes, la préproduction, les conteneurs et les sidecars comptent aussi.</li>
<li><strong>Désactivez ce que vous n&#39;utilisez pas</strong>, comme le module mail ou HTTP/3, pour réduire la surface d&#39;attaque.</li>
<li><strong>Rendez l&#39;origine privée</strong> avec un tunnel, une liste d&#39;autorisation ou des certificats clients.</li>
<li><strong>Vérifiez vos enregistrements DNS</strong> : tout enregistrement qui contourne le proxy expose le serveur qui se trouve derrière.</li>
</ol>
<h2 id="ce-qu-il-faut-retenir">Ce qu&#39;il faut retenir</h2>
<ol>
<li>Dix vulnérabilités de nginx ont été révélées le 18 novembre 2026 ; les plus graves, nginx2root, peuvent mener à une exécution de code à distance.</li>
<li>Un proxy qui termine les connexions protège l&#39;origine des bugs de protocole comme ces failles HTTP/2 et HTTP/3.</li>
<li>Il n&#39;aide pas pour le trafic qu&#39;il ne transporte pas, comme les mails, ni pour les origines que les attaquants peuvent joindre directement.</li>
<li>Protéger l&#39;origine, c&#39;est faire en sorte que le serveur ne soit joignable qu&#39;à travers le proxy.</li>
<li>La mise à jour reste obligatoire : la défense en profondeur, c&#39;est les deux à la fois.</li>
</ol>
<h2 id="source">Source</h2>
<p>D&#39;après <a href="https://blog.cloudflare.com/nginx2root/">nginx2root: five new nginx vulnerabilities, and how Cloudflare protects origins from the worst of them</a>, blog de Cloudflare, novembre 2026. Les explications sont les nôtres.</p>
`,headings:[{id:`ce-qui-s-est-passe`,text:`Ce qui s'est passé`},{id:`pourquoi-un-proxy-protege-de-certains-bugs`,text:`Pourquoi un proxy protège de certains bugs`},{id:`pourquoi-il-ne-protege-pas-des-autres`,text:`Pourquoi il ne protège pas des autres`},{id:`verrouillez-l-origine`,text:`Verrouillez l'origine`},{id:`la-checklist`,text:`La checklist`},{id:`ce-qu-il-faut-retenir`,text:`Ce qu'il faut retenir`},{id:`source`,text:`Source`}],parents:[],related:[{title:`Git merge ou rebase, expliqué`,description:`Merge et rebase apportent tous les deux les changements d'une branche dans une autre, mais ils laissent un historique différent. Voyez ce que chacun fait à vos commits, quand utiliser l'un ou l'autre, et la règle qui rend le rebase sûr.`,date:`2026-12-17`,urlPath:`/fr/blog/essentials/git-merge-vs-rebase/`},{title:`La notation Big O expliquée, avec des exemples`,description:`Comprenez la notation Big O simplement. Voyez O(1), O(log n), O(n), O(n log n), O(n²) et O(2ⁿ) avec des exemples en JavaScript, un tableau récapitulatif et des visualiseurs à regarder.`,date:`2026-12-17`,urlPath:`/fr/blog/essentials/big-o-notation-explained/`},{title:`Comprendre les permissions des fichiers Linux, de chmod 755 à 644`,description:`Comment fonctionnent les permissions des fichiers sous Linux, expliqué simplement : lire rwxr-xr-x dans ls -l, le propriétaire, le groupe et les autres, ce que lecture, écriture et exécution veulent dire pour un fichier et un dossier, chmod avec des chiffres (755, 644, 600) et des lettres (u+x), chown, umask et les bits spéciaux.`,date:`2026-12-22`,urlPath:`/fr/blog/essentials/linux-file-permissions-explained/`},{title:`Processus ou thread, la différence expliquée simplement`,description:`La différence entre un processus et un thread en termes simples : ce que chacun possède, ce que les threads partagent, comment les voir avec ps et /proc, les changements de contexte, les race conditions, et quand utiliser des processus ou des threads.`,date:`2026-12-22`,urlPath:`/fr/blog/essentials/processes-vs-threads/`}],relatedPages:[]}})})}));