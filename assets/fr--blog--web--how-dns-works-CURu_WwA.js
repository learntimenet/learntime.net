import{j as e,t}from"./LoaderHider-Bv2I8lsq.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CGXIm78H.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Comment fonctionne le DNS, expliqué étape par étape`,description:`Comment un nom comme example.com devient une adresse IP. Les résolveurs, les serveurs racine, les TLD, les serveurs faisant autorité, le cache et le TTL, les types d'enregistrements à connaître, et des commandes dig à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/how-dns-works/`,html:`<p>Vous tapez <code>example.com</code>, et une page s&#39;affiche en un clin d&#39;œil. Pourtant, sur internet, les ordinateurs ne se trouvent pas par leur nom. Ils utilisent des numéros, les <strong>adresses IP</strong>, comme <code>203.0.113.10</code>. Quelque chose doit transformer le nom en numéro, à chaque fois, pour chaque site, en quelques millisecondes.</p>
<p>Ce quelque chose, c&#39;est le <strong>DNS</strong>, le Domain Name System (système de noms de domaine). Il ressemble à l&#39;application Contacts de votre téléphone : vous touchez un nom, et elle compose le numéro. Voici comment il fonctionne, de la première question à la réponse, et pourquoi un changement DNS semble parfois prendre une éternité.</p>
<h2 id="interrogez-le-dns-vous-meme">Interrogez le DNS vous-même</h2>
<p>Vous pouvez faire une requête DNS depuis un terminal. Sur macOS et Linux, <code>dig</code> affiche la réponse et la façon dont il l&#39;a obtenue. <code>+short</code> ne garde que la réponse :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">dig</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +short</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>203.0.113.10</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Sans <code>+short</code>, vous voyez la réponse complète :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">dig</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>;; ANSWER SECTION:</span></span>
<span class="line"><span>example.com.    3600    IN    A    203.0.113.10</span></span>
<span class="line"><span></span></span>
<span class="line"><span>;; Query time: 24 msec</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Lisez la ligne de réponse de gauche à droite : le nom, son <strong>TTL</strong> (le nombre de secondes pendant lesquelles la réponse peut être gardée, ici une heure), la classe (<code>IN</code>, pour internet), le type d&#39;enregistrement (<code>A</code>, une adresse IPv4) et la valeur. Sur Windows, <code>nslookup example.com</code> fait le même travail.</p>
<p>Les adresses de cet article viennent de <code>203.0.113.0/24</code>, une plage réservée aux exemples. Lancez les commandes sur un vrai domaine, et vous verrez de vraies adresses.</p>
<h2 id="les-quatre-serveurs-d-une-resolution">Les quatre serveurs d&#39;une résolution</h2>
<p>Une résolution fait intervenir jusqu&#39;à quatre sortes de serveurs DNS, chacun avec une tâche plus petite que la précédente :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Serveur</th>
<th>Ce qu&#39;il sait</th>
<th>Exemple</th>
</tr>
</thead>
<tbody><tr>
<td>Résolveur récursif</td>
<td>Rien de sûr, mais il demande jusqu&#39;à trouver</td>
<td>Celui de votre opérateur ou <code>1.1.1.1</code></td>
</tr>
<tr>
<td>Serveur racine</td>
<td>Qui est responsable de chaque domaine de premier niveau</td>
<td><code>a.root-servers.net</code></td>
</tr>
<tr>
<td>Serveur de TLD</td>
<td>Qui est responsable de chaque domaine situé sous son TLD</td>
<td>Les serveurs de <code>.com</code></td>
</tr>
<tr>
<td>Serveur de noms faisant autorité</td>
<td>Les enregistrements du domaine lui-même</td>
<td><code>ns1.example.com</code></td>
</tr>
</tbody></table>
</div>
<p>Le <strong>résolveur</strong> est celui auquel votre appareil s&#39;adresse. Il est en général géré par votre fournisseur d&#39;accès à internet, ou par un service public comme <code>1.1.1.1</code> (Cloudflare) ou <code>8.8.8.8</code> (Google). Votre box donne son adresse à vos appareils quand ils rejoignent le réseau.</p>
<p>Le <strong>domaine de premier niveau</strong>, ou <strong>TLD</strong> (top-level domain), est la dernière partie d&#39;un nom : <code>.com</code>, <code>.net</code>, <code>.org</code>, <code>.fr</code>, <code>.dev</code>.</p>
<h2 id="la-resolution-etape-par-etape">La résolution, étape par étape</h2>
<p>Voici ce qui se passe la première fois qu&#39;une personne utilisant votre résolveur cherche <code>example.com</code> :</p>
<ol>
<li><strong>Votre navigateur interroge le résolveur</strong> : quelle est l&#39;adresse de <code>example.com</code> ?</li>
<li><strong>Le résolveur interroge un serveur racine.</strong> La racine ne connaît pas <code>example.com</code>, mais elle connaît les serveurs de <code>.com</code>, et elle répond avec leurs noms et leurs adresses. Cette réponse s&#39;appelle un <strong>renvoi</strong> (referral).</li>
<li><strong>Le résolveur interroge un serveur de <code>.com</code>.</strong> Lui non plus ne connaît pas l&#39;adresse, mais il sait quels serveurs de noms le propriétaire de <code>example.com</code> a choisis en enregistrant le domaine : disons <code>ns1.example.com</code>. Encore un renvoi.</li>
<li><strong>Le résolveur interroge <code>ns1.example.com</code>.</strong> Ce serveur <strong>fait autorité</strong> pour le domaine : il détient les enregistrements, donc il donne la vraie réponse, un enregistrement <code>A</code> avec <code>203.0.113.10</code>.</li>
<li><strong>Le résolveur renvoie l&#39;adresse</strong> à votre navigateur, et en garde une copie.</li>
</ol>
<p>Le navigateur peut maintenant ouvrir une connexion vers <code>203.0.113.10</code> et demander la page. Cette partie relève de TCP, TLS et HTTP : c&#39;est la suite de l&#39;histoire, racontée dans l&#39;article <a href="/fr/blog/web/what-happens-when-you-type-a-url/">Que se passe-t-il quand vous tapez une URL</a>.</p>
<p>C&#39;est le résolveur qui pose toutes les questions, d&#39;où son nom de <strong>récursif</strong> : votre appareil pose une seule question et reçoit une seule réponse finale. Les serveurs racine et de TLD ne font qu&#39;indiquer le chemin.</p>
<p>Vous pouvez suivre tout le parcours avec <code>dig +trace</code>, qui part de la racine et suit lui-même chaque renvoi :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">dig</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +trace</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h3 id="comment-le-resolveur-trouve-t-il-la-racine">Comment le résolveur trouve-t-il la racine ?</h3>
<p>Il existe 13 noms de serveurs racine, de <code>a.root-servers.net</code> à <code>m.root-servers.net</code>, et leurs adresses changent rarement. Chaque résolveur est livré avec elles dans un petit fichier, les <strong>root hints</strong>. Un nom ne correspond pas à une seule machine : il est copié sur des centaines de serveurs dans le monde qui partagent la même adresse (<strong>anycast</strong>), et votre question va au plus proche. En tout, il y a bien plus de mille machines serveurs racine.</p>
<h2 id="le-cache-et-le-ttl">Le cache et le TTL</h2>
<p>Interroger quatre serveurs pour chaque page serait lent, et les serveurs racine crouleraient sous les questions. Alors tout le monde met en cache :</p>
<ul>
<li><strong>Le navigateur</strong> garde les réponses récentes un court moment.</li>
<li><strong>Le système d&#39;exploitation</strong> a son propre cache, et lit le fichier <code>hosts</code> (<code>/etc/hosts</code> sur macOS et Linux) avant de demander à qui que ce soit.</li>
<li><strong>Le résolveur</strong> garde chaque réponse reçue : l&#39;adresse, mais aussi les renvois. Une fois qu&#39;il connaît les serveurs de <code>.com</code>, il se passe de la racine pour tous les autres noms en <code>.com</code>.</li>
</ul>
<p>Chaque réponse arrive avec son <strong>TTL</strong>, en secondes, fixé par le propriétaire du domaine. Tant qu&#39;il n&#39;est pas écoulé, un cache peut répondre seul. Lancez <code>dig example.com</code> deux fois : la seconde fois, le temps de réponse tombe à presque rien et le TTL a diminué. La réponse venait du cache du résolveur.</p>
<p>La plupart des résolutions trouvent leur réponse dans un cache quelque part. C&#39;est pourquoi le DNS ne prend en général que quelques millisecondes.</p>
<h3 id="pourquoi-les-changements-dns-semblent-lents">Pourquoi les changements DNS semblent lents</h3>
<p>Quand vous modifiez un enregistrement, le serveur faisant autorité a aussitôt la nouvelle valeur. Mais chaque résolveur qui avait déjà l&#39;ancienne en cache la garde jusqu&#39;à la fin de son TTL. Avec un TTL d&#39;un jour, certains visiteurs peuvent voir l&#39;ancienne adresse pendant une journée entière. On parle de « propagation DNS », mais rien ne se propage : les anciennes réponses expirent, tout simplement.</p>
<p>La solution est d&#39;anticiper. Un jour ou deux avant de déplacer un site, baissez le TTL à quelques minutes (<code>300</code>). Attendez que l&#39;ancien TTL soit écoulé, faites le changement, vérifiez que tout fonctionne, puis remontez le TTL.</p>
<h2 id="les-types-d-enregistrements">Les types d&#39;enregistrements</h2>
<p>Un nom peut avoir plusieurs enregistrements, de types différents. Voici ceux que vous croiserez le plus :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Type</th>
<th>Ce qu&#39;il contient</th>
<th>Exemple de valeur</th>
</tr>
</thead>
<tbody><tr>
<td><code>A</code></td>
<td>Une adresse IPv4</td>
<td><code>203.0.113.10</code></td>
</tr>
<tr>
<td><code>AAAA</code></td>
<td>Une adresse IPv6</td>
<td><code>2001:db8::10</code></td>
</tr>
<tr>
<td><code>CNAME</code></td>
<td>« Ce nom est un alias, cherchez cet autre nom »</td>
<td><code>www</code> → <code>example.com</code></td>
</tr>
<tr>
<td><code>MX</code></td>
<td>Les serveurs de messagerie du domaine, avec une priorité</td>
<td><code>10 mail.example.com</code></td>
</tr>
<tr>
<td><code>TXT</code></td>
<td>Du texte libre : preuve de propriété d&#39;un domaine, SPF, DKIM</td>
<td><code>v=spf1 include:_spf.example.com -all</code></td>
</tr>
<tr>
<td><code>NS</code></td>
<td>Les serveurs de noms qui font autorité pour le domaine</td>
<td><code>ns1.example.com</code></td>
</tr>
</tbody></table>
</div>
<p>Pour demander un type précis, ajoutez-le à <code>dig</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">dig</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +short</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> MX</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">dig</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> +short</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> www.example.com</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> CNAME</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h3 id="a-ou-cname">A ou CNAME ?</h3>
<p>Utilisez un <code>CNAME</code> quand l&#39;adresse appartient à quelqu&#39;un d&#39;autre et peut changer : faites pointer <code>www.example.com</code> vers <code>yourname.github.io</code>, et quand GitHub déplace ses serveurs, votre site suit. Utilisez des enregistrements <code>A</code> et <code>AAAA</code> quand vous connaissez les adresses.</p>
<p>Un piège : un nom qui a un <code>CNAME</code> ne peut avoir aucun autre enregistrement. Le domaine nu, <code>example.com</code>, a toujours des enregistrements <code>NS</code>, donc il ne peut pas être un <code>CNAME</code>. Beaucoup de fournisseurs DNS contournent la limite avec leur propre type d&#39;enregistrement, appelé <code>ALIAS</code>, <code>ANAME</code> ou « CNAME flattening », qu&#39;ils transforment pour vous en enregistrements <code>A</code>.</p>
<h2 id="sur-quoi-repose-le-dns">Sur quoi repose le DNS</h2>
<p>La plupart des questions et des réponses DNS tiennent dans un seul paquet <strong>UDP</strong>, sur le port 53 : aucune connexion à ouvrir, donc c&#39;est rapide. Les grandes réponses passent en TCP, sur le même port.</p>
<p>Le DNS classique n&#39;est pas chiffré : quiconque se trouve sur le chemin réseau peut voir les noms que vous cherchez. Deux protocoles plus récents règlent ce problème : <strong>DNS over HTTPS</strong> (DoH), que la plupart des navigateurs savent utiliser, et <strong>DNS over TLS</strong> (DoT), sur le port 853. Ils protègent la question entre vous et le résolveur ; le résolveur, lui, la voit toujours.</p>
<h2 id="les-problemes-dns-courants">Les problèmes DNS courants</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Ce qui ne va pas</th>
<th>Ce qui se passe</th>
<th>Que faire</th>
</tr>
</thead>
<tbody><tr>
<td>Un enregistrement modifié avec un TTL long</td>
<td>Des visiteurs arrivent sur l&#39;ancien serveur pendant des heures</td>
<td>Baisser le TTL avant le changement</td>
</tr>
<tr>
<td>Une faute de frappe dans un enregistrement</td>
<td><code>NXDOMAIN</code> (ce nom n&#39;existe pas) ou un mauvais serveur</td>
<td>Vérifier avec <code>dig</code> sur le serveur faisant autorité : <code>dig @ns1.example.com example.com</code></td>
</tr>
<tr>
<td>Votre résolveur est en panne ou lent</td>
<td>Tous les sites semblent en panne, mais les adresses IP marchent</td>
<td>Essayer un autre résolveur : <code>dig @1.1.1.1 example.com</code></td>
</tr>
<tr>
<td>Une entrée périmée dans le cache de votre ordinateur</td>
<td>Vous êtes la seule personne à voir l&#39;ancien site</td>
<td>Vider le cache du système, ou vérifier le fichier <code>hosts</code></td>
</tr>
<tr>
<td>Le domaine a expiré</td>
<td>Le TLD ne pointe plus vers vos serveurs de noms</td>
<td>Le renouveler, et activer le renouvellement automatique</td>
</tr>
</tbody></table>
</div>
<p><code>dig @serveur</code> envoie la question au serveur que vous nommez, au lieu de votre résolveur habituel. Interroger directement le serveur faisant autorité montre ce que dit le domaine en ce moment même, sans aucun cache entre les deux.</p>
<h2 id="le-dns-en-bref">Le DNS en bref</h2>
<ol>
<li>Le DNS transforme des noms comme <code>example.com</code> en adresses IP.</li>
<li>Votre appareil interroge un <strong>résolveur récursif</strong>, qui trouve la réponse pour vous.</li>
<li>Le résolveur interroge un <strong>serveur racine</strong>, puis les serveurs du <strong>TLD</strong>, puis le <strong>serveur de noms faisant autorité</strong> pour le domaine, qui détient les vrais enregistrements.</li>
<li>Chaque réponse est <strong>mise en cache</strong> pendant son <strong>TTL</strong>, en secondes. Les résolutions en deviennent rapides, et les changements lents.</li>
<li>Les enregistrements ont des types : <code>A</code>, <code>AAAA</code>, <code>CNAME</code>, <code>MX</code>, <code>TXT</code> et <code>NS</code> sont ceux que vous utiliserez le plus.</li>
<li><code>dig</code> (ou <code>nslookup</code> sur Windows) vous montre tout cela : <code>+short</code> pour la réponse, <code>+trace</code> pour tout le parcours, <code>@serveur</code> pour interroger un serveur précis.</li>
</ol>
`,headings:[{id:`interrogez-le-dns-vous-meme`,text:`Interrogez le DNS vous-même`},{id:`les-quatre-serveurs-d-une-resolution`,text:`Les quatre serveurs d'une résolution`},{id:`la-resolution-etape-par-etape`,text:`La résolution, étape par étape`},{id:`le-cache-et-le-ttl`,text:`Le cache et le TTL`},{id:`les-types-d-enregistrements`,text:`Les types d'enregistrements`},{id:`sur-quoi-repose-le-dns`,text:`Sur quoi repose le DNS`},{id:`les-problemes-dns-courants`,text:`Les problèmes DNS courants`},{id:`le-dns-en-bref`,text:`Le DNS en bref`}],parents:[],related:[{title:`Hachage, chiffrement et encodage expliqués simplement`,description:`Ce que font l'encodage, le chiffrement et le hachage, avec des commandes à essayer (base64, openssl, sha256sum), pourquoi Base64 n'est pas une protection, comment stocker les mots de passe avec un hash lent et salé, et comment choisir.`,date:`2026-12-22`,urlPath:`/fr/blog/web/hashing-vs-encryption-vs-encoding/`},{title:`JWT expliqué, son fonctionnement et quand s'en passer`,description:`De quoi est fait un JWT, comment sa signature est vérifiée, quels claims valider, où stocker les jetons dans un navigateur, jetons d'accès et refresh tokens, JWT ou cookies de session, et les erreurs qui transforment les jetons en failles de sécurité.`,date:`2026-12-22`,urlPath:`/fr/blog/web/jwt-explained/`},{title:`Le cache HTTP expliqué avec Cache-Control et ETag`,description:`Comment les navigateurs et les CDN décident de réutiliser une réponse, avec Cache-Control, ETag, Last-Modified et 304 Not Modified. Et les réglages qui marchent pour le HTML, les assets versionnés, les API et les données privées.`,date:`2026-12-22`,urlPath:`/fr/blog/web/http-caching-explained/`},{title:`Les backlinks expliqués aux développeurs`,description:`Ce que sont les backlinks, pourquoi les moteurs de recherche s'y intéressent, ce que changent nofollow, sponsored et ugc, comment voir qui pointe vers votre site, et des moyens honnêtes d'obtenir des liens sans risquer de pénalité.`,date:`2026-12-22`,urlPath:`/fr/blog/web/backlinks-explained/`}],relatedPages:[]},learningPaths:[{slug:`full-stack`,name:`le développement full stack`,href:`/blog/web/how-dns-works/`,stepNumber:38,stepCount:45,stageNumber:7,stageTitle:`Mettre l'application en ligne`,previous:{href:`/fr/learning-paths/full-stack/forward-proxy-vs-reverse-proxy/`,title:`Forward proxy ou reverse proxy, la différence expliquée simplement`},next:{href:`/fr/learning-paths/full-stack/github-actions-explained-workflows-jobs-caches-and-secrets/`,title:`GitHub Actions expliqué\xA0: workflows, jobs, caches et secrets`}},{slug:`devops`,name:`le DevOps`,href:`/blog/web/how-dns-works/`,stepNumber:13,stepCount:44,stageNumber:3,stageTitle:`Les bases du réseau`,previous:{href:`/fr/learning-paths/devops/what-happens-when-you-type-a-url/`,title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`},next:{href:`/fr/learning-paths/devops/how-https-works/`,title:`Comment fonctionne HTTPS et son handshake TLS`}},{slug:`cyber-security`,name:`la cybersécurité`,href:`/blog/web/how-dns-works/`,stepNumber:3,stepCount:32,stageNumber:1,stageTitle:`Comment les ordinateurs communiquent`,previous:{href:`/fr/learning-paths/cyber-security/tcp-vs-udp/`,title:`TCP ou UDP, la différence expliquée simplement`},next:{href:`/fr/learning-paths/cyber-security/forward-proxy-vs-reverse-proxy/`,title:`Forward proxy ou reverse proxy, la différence expliquée simplement`}}]})})}));