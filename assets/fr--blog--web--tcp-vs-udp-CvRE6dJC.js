import{j as e,t}from"./LoaderHider-BTANuO5-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-h1jpwUev.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`TCP ou UDP, la différence expliquée simplement`,description:`Ce que sont TCP et UDP, comment fonctionnent le handshake en trois étapes, les accusés de réception et la retransmission de TCP, pourquoi UDP est plus rapide, et lequel choisir pour les pages web, les API, le DNS, les appels vidéo et les jeux, avec des commandes à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/tcp-vs-udp/`,html:`<p>Quand vous chargez une page, rejoignez un appel vidéo ou jouez en ligne, vos données sont découpées en petits morceaux et envoyées à travers de nombreux réseaux. Quelque chose doit décider quoi faire quand un morceau se perd ou arrive en retard. C&#39;est le rôle des deux grands protocoles de transport d&#39;internet : <strong>TCP</strong> (Transmission Control Protocol) et <strong>UDP</strong> (User Datagram Protocol). TCP s&#39;assure que tout arrive, dans l&#39;ordre. UDP envoie et espère que tout ira bien. Les deux sont utiles, et connaître la différence explique beaucoup de choses sur le comportement du web, du DNS et des applications en temps réel.</p>
<h2 id="la-reponse-courte">La réponse courte</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>TCP</th>
<th>UDP</th>
</tr>
</thead>
<tbody><tr>
<td>Connexion</td>
<td>Oui, ouverte par un handshake en trois étapes</td>
<td>Non, chaque paquet part seul</td>
</tr>
<tr>
<td>Données perdues</td>
<td>Détectées et renvoyées</td>
<td>Perdues pour de bon, personne n&#39;est prévenu</td>
</tr>
<tr>
<td>Ordre</td>
<td>Les octets arrivent dans l&#39;ordre d&#39;envoi</td>
<td>Les paquets peuvent arriver dans n&#39;importe quel ordre</td>
</tr>
<tr>
<td>Vitesse</td>
<td>Démarrage plus lent, plus de surcoût</td>
<td>Aucune mise en place, très peu de surcoût</td>
</tr>
<tr>
<td>Taille de l&#39;en-tête</td>
<td>20 à 60 octets</td>
<td>8 octets</td>
</tr>
<tr>
<td>Contrôle du trafic</td>
<td>Ralentit quand le récepteur ou le réseau est chargé</td>
<td>Envoie aussi vite que le programme le veut</td>
</tr>
<tr>
<td>Usages typiques</td>
<td>Pages web, API, e-mail, SSH, transfert de fichiers, bases de données</td>
<td>DNS, appels vidéo, jeux en ligne, diffusion en direct, QUIC</td>
</tr>
</tbody></table>
</div>
<h2 id="les-paquets-ip-et-les-ports">Les paquets, IP et les ports</h2>
<p>Les données circulent sur internet dans des <strong>paquets</strong> : de petits morceaux, le plus souvent de 1 500 octets environ au maximum. Le protocole <strong>IP</strong> (Internet Protocol) transporte chaque paquet d&#39;une adresse IP à une autre, étape par étape, à travers des routeurs. Mais IP ne promet rien. Un paquet peut être abandonné par un routeur surchargé, arriver deux fois, ou dépasser un paquet parti avant lui en passant par un chemin plus rapide.</p>
<p>TCP et UDP se placent au-dessus d&#39;IP. Tous deux ajoutent des <strong>ports</strong> : des numéros de 0 à 65535 qui disent à quel programme de la machine les données sont destinées. Un serveur à l&#39;adresse <code>203.0.113.10</code> peut faire tourner un serveur web sur le port <code>443</code> et un serveur DNS sur le port <code>53</code> en même temps, et le port indique au système d&#39;exploitation à qui remettre chaque paquet.</p>
<p>Vous pouvez voir une connexion TCP s&#39;ouvrir avec <code>curl -v</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -v</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> http://example.com</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># * Connected to example.com (203.0.113.10) port 80</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># > GET / HTTP/1.1</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># > Host: example.com</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>« Connected » veut dire que le handshake TCP est terminé, avant l&#39;envoi du moindre octet HTTP. Ensuite, TCP ajoute la fiabilité qui manque à IP, tandis qu&#39;UDP n&#39;ajoute presque rien.</p>
<h2 id="comment-fonctionne-tcp">Comment fonctionne TCP</h2>
<h3 id="le-handshake-en-trois-etapes">Le handshake en trois étapes</h3>
<p>Avant que la moindre donnée ne circule, les deux côtés ouvrent une <strong>connexion</strong> avec le <em>three-way handshake</em> :</p>
<ol>
<li>Le client envoie un <strong>SYN</strong> (synchronize), avec un numéro de départ aléatoire pour ses octets.</li>
<li>Le serveur répond par un <strong>SYN-ACK</strong> : il confirme le numéro du client et envoie le sien.</li>
<li>Le client envoie un <strong>ACK</strong>. La connexion est ouverte.</li>
</ol>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Client                          Serveur</span></span>
<span class="line"><span>  | ---------- SYN ------------>  |</span></span>
<span class="line"><span>  | &#x3C;-------- SYN-ACK ----------  |</span></span>
<span class="line"><span>  | ---------- ACK ------------>  |</span></span>
<span class="line"><span>  | --- GET / (octets 1-500) -->  |</span></span>
<span class="line"><span>  | &#x3C;-------- ACK 501 ----------  |</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Cela coûte un aller-retour avant le premier octet de données. Si un aller-retour vers le serveur prend 50 ms, la page ne peut pas commencer à se charger avant 50 ms, et HTTPS ajoute son propre handshake TLS par-dessus. Vous pouvez le suivre pas à pas dans le <a href="/fr/visualizers/tcp-handshake/">visualiseur du handshake TCP</a>.</p>
<h3 id="accuses-de-reception-et-retransmission">Accusés de réception et retransmission</h3>
<p>Chaque octet envoyé par TCP a un <strong>numéro de séquence</strong>. Le récepteur répond par un <strong>accusé de réception</strong> (ACK, pour acknowledgment) qui dit quel octet il attend ensuite : <code>ACK 501</code> veut dire « j&#39;ai tout reçu jusqu&#39;à l&#39;octet 500, envoyez le 501 ».</p>
<p>Si l&#39;émetteur ne reçoit pas d&#39;ACK dans un court délai, ou voit plusieurs fois de suite le même ACK, il sait qu&#39;un morceau s&#39;est perdu et le renvoie. Le récepteur remet aussi dans l&#39;ordre les morceaux arrivés en désordre. Le programme qui lit la connexion ne voit jamais qu&#39;un flux d&#39;octets propre et ordonné, sans trou.</p>
<h3 id="controle-de-flux-et-de-congestion">Contrôle de flux et de congestion</h3>
<p>TCP surveille aussi la vitesse à laquelle il peut aller :</p>
<ul>
<li><strong>Contrôle de flux</strong> : le récepteur dit combien de place il reste dans son buffer (sa mémoire tampon), pour qu&#39;un émetteur rapide ne submerge pas un récepteur lent.</li>
<li><strong>Contrôle de congestion</strong> : quand des paquets commencent à se perdre, TCP suppose que le réseau est surchargé et ralentit, puis accélère de nouveau petit à petit. C&#39;est en grande partie pour cela qu&#39;internet ne s&#39;effondre pas quand tout le monde regarde des vidéos en même temps.</li>
</ul>
<p>La connexion se termine par son propre échange de paquets <code>FIN</code> et <code>ACK</code>, pour que les deux côtés sachent que toutes les données sont arrivées.</p>
<h2 id="comment-fonctionne-udp">Comment fonctionne UDP</h2>
<p>UDP se passe de tout cela. Il n&#39;y a ni handshake ni connexion. Un programme envoie simplement un <strong>datagramme</strong> : un paquet avec un port source, un port de destination, une longueur et une somme de contrôle. C&#39;est tout ce que contient l&#39;en-tête de 8 octets.</p>
<ul>
<li>Pas de numéros de séquence, donc pas d&#39;ordre.</li>
<li>Pas d&#39;accusés de réception, donc pas de renvoi. Un datagramme perdu reste perdu, et l&#39;émetteur n&#39;en sait jamais rien.</li>
<li>Pas de contrôle de congestion dans UDP lui-même : le programme décide de la vitesse d&#39;envoi.</li>
</ul>
<p>Cela ressemble à une mauvaise affaire, mais cela veut dire <strong>aucun délai de mise en place et aucune attente des données perdues</strong>. Le programme reçoit chaque paquet dès son arrivée, et décide lui-même quoi faire de ceux qui manquent.</p>
<p>Vous utilisez UDP tous les jours à travers le DNS. Une recherche se résume en général à une petite question et une petite réponse :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">dig</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># ;; ANSWER SECTION:</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># example.com.   3600   IN   A   203.0.113.10</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># ;; Query time: 12 msec</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># ;; SERVER: 192.0.2.53#53(192.0.2.53) (UDP)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La dernière ligne montre que la réponse est venue du port <code>53</code>, en UDP. Ouvrir d&#39;abord une connexion TCP ajouterait un aller-retour à une requête qui tient dans un seul paquet. Si la réponse se perd, le résolveur repose simplement la question un instant plus tard. Le DNS passe bien à TCP pour les réponses trop grandes pour un paquet UDP, et pour copier des zones entières entre serveurs. Pour savoir ce que fait cette recherche, lisez <a href="/fr/blog/web/how-dns-works/">Comment fonctionne le DNS</a>.</p>
<h2 id="quand-utiliser-tcp-quand-utiliser-udp">Quand utiliser TCP, quand utiliser UDP</h2>
<p>Utilisez <strong>TCP</strong> quand chaque octet doit arriver, dans l&#39;ordre :</p>
<ul>
<li><strong>Les pages web et les API</strong> en HTTP/1.1 et HTTP/2. Un octet manquant dans une réponse JSON ou un fichier JavaScript le rend inutilisable.</li>
<li><strong>L&#39;e-mail</strong> (SMTP, IMAP), <strong>SSH</strong>, <strong>le téléchargement de fichiers</strong>.</li>
<li><strong>Les connexions aux bases de données</strong>, comme PostgreSQL sur le port <code>5432</code> ou MySQL sur le <code>3306</code>.</li>
</ul>
<p>Utilisez <strong>UDP</strong> quand recevoir les données <em>vite</em> compte plus que les recevoir <em>toutes</em> :</p>
<ul>
<li><strong>Les appels vidéo et audio.</strong> Une image qui arrive avec 300 ms de retard ne sert à rien : mieux vaut la sauter et afficher la suivante que figer l&#39;écran pendant que TCP la renvoie.</li>
<li><strong>Les jeux en ligne.</strong> La position la plus récente d&#39;un joueur compte ; une ancienne, non.</li>
<li><strong>La diffusion en direct</strong>, <strong>le DNS</strong>, et les protocoles de découverte comme DHCP, qui s&#39;adressent à plusieurs machines à la fois (TCP ne peut parler qu&#39;à une seule).</li>
</ul>
<p>La plupart du temps, vous ne choisissez pas directement. Vous choisissez un protocole, comme HTTP ou WebRTC, et c&#39;est lui qui choisit TCP ou UDP pour vous.</p>
<h3 id="udp-avec-sa-propre-fiabilite-quic-et-http-3">UDP avec sa propre fiabilité : QUIC et HTTP/3</h3>
<p>Certaines applications veulent la vitesse d&#39;UDP <em>et</em> une partie des garanties de TCP. Elles construisent ce dont elles ont besoin au-dessus d&#39;UDP. L&#39;exemple le plus connu est <strong>QUIC</strong>, le protocole sur lequel repose <strong>HTTP/3</strong>. QUIC fonctionne sur le port UDP <code>443</code> et ajoute ses propres accusés de réception, sa retransmission, son contrôle de congestion et son chiffrement. Il réunit les handshakes de connexion et TLS en un seul aller-retour, et un paquet perdu ne retarde que le flux auquel il appartient, pas tous les autres fichiers de la page. La plupart des grands navigateurs et beaucoup de grands sites utilisent HTTP/3 aujourd&#39;hui, et reviennent à TCP quand UDP est bloqué.</p>
<h2 id="idees-recues">Idées reçues</h2>
<ul>
<li><strong>« UDP n&#39;est pas fiable, donc il est mauvais. »</strong> UDP est <em>simple</em>, pas mauvais. Laisser la fiabilité au programme est exactement ce que veulent les applications en temps réel.</li>
<li><strong>« TCP garantit la livraison. »</strong> TCP garantit que vous recevrez les octets dans l&#39;ordre <em>ou</em> une erreur. Si le réseau est coupé, la connexion finit par échouer.</li>
<li><strong>« UDP est toujours plus rapide. »</strong> UDP a moins de surcoût, mais sur un réseau en bon état, une connexion TCP déjà lancée transfère de gros volumes tout aussi vite. Le vrai gain d&#39;UDP est de ne pas attendre les paquets perdus ni les handshakes.</li>
<li><strong>« Un port appartient à un seul protocole. »</strong> Le port TCP <code>53</code> et le port UDP <code>53</code> sont deux ports différents. Un serveur peut écouter sur les deux, comme le font les serveurs DNS.</li>
</ul>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>TCP et UDP fonctionnent tous deux au-dessus d&#39;IP et utilisent des ports pour remettre les données au bon programme.</li>
<li>TCP ouvre une connexion avec un handshake en trois étapes : SYN, SYN-ACK, ACK.</li>
<li>TCP numérote chaque octet, en accuse réception, renvoie ce qui est perdu et livre le tout dans l&#39;ordre.</li>
<li>TCP ralentit quand le récepteur ou le réseau est chargé.</li>
<li>UDP n&#39;a ni connexion, ni ordre, ni renvoi, et seulement un en-tête de 8 octets.</li>
<li>Utilisez TCP pour les pages web, les API, l&#39;e-mail, SSH, les fichiers et les bases de données.</li>
<li>Utilisez UDP pour le DNS, les appels vidéo, les jeux et la diffusion en direct, où des données en retard ne valent plus rien.</li>
<li>QUIC et HTTP/3 construisent la fiabilité au-dessus d&#39;UDP pour charger les pages plus vite.</li>
</ol>
`,headings:[{id:`la-reponse-courte`,text:`La réponse courte`},{id:`les-paquets-ip-et-les-ports`,text:`Les paquets, IP et les ports`},{id:`comment-fonctionne-tcp`,text:`Comment fonctionne TCP`},{id:`comment-fonctionne-udp`,text:`Comment fonctionne UDP`},{id:`quand-utiliser-tcp-quand-utiliser-udp`,text:`Quand utiliser TCP, quand utiliser UDP`},{id:`idees-recues`,text:`Idées reçues`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`10 règles pour concevoir une API REST qui vieillit bien`,description:`Noms de ressources, méthodes HTTP, codes de statut, erreurs, pagination, filtres, versions et idempotence. Dix règles pratiques pour des API que les clients utilisent facilement et que vous faites évoluer facilement.`,date:`2026-12-22`,urlPath:`/fr/blog/web/rest-api-design-best-practices/`},{title:`7 méthodes d'authentification que tout développeur devrait connaître`,description:`Cookies de session, jetons JWT, clés d'API, OAuth et OpenID Connect, liens magiques, authentification multifacteur et passkeys. Comment chaque méthode fonctionne, où elle convient, les erreurs à éviter et comment choisir la bonne pour votre application.`,date:`2026-12-22`,urlPath:`/fr/blog/web/authentication-patterns/`},{title:`Comment fonctionne HTTPS et son handshake TLS`,description:`Ce que fait vraiment le S de HTTPS. Le chiffrement, l'intégrité et les certificats, le handshake TLS 1.3 étape par étape, comment votre navigateur décide de faire confiance à un site, et les clés de session, avec des commandes à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/how-https-works/`},{title:`Comment fonctionne le DNS, expliqué étape par étape`,description:`Comment un nom comme example.com devient une adresse IP. Les résolveurs, les serveurs racine, les TLD, les serveurs faisant autorité, le cache et le TTL, les types d'enregistrements à connaître, et des commandes dig à lancer vous-même.`,date:`2026-12-22`,urlPath:`/fr/blog/web/how-dns-works/`}],relatedPages:[]},learningPaths:[{slug:`cyber-security`,name:`la cybersécurité`,href:`/blog/web/tcp-vs-udp/`,stepNumber:2,stepCount:32,stageNumber:1,stageTitle:`Comment les ordinateurs communiquent`,previous:{href:`/fr/learning-paths/cyber-security/what-happens-when-you-type-a-url/`,title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`},next:{href:`/fr/learning-paths/cyber-security/how-dns-works/`,title:`Comment fonctionne le DNS, expliqué étape par étape`}}]})})}));