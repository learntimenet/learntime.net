import{j as e,t}from"./LoaderHider-B0HV-NL0.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-jUtVcNWt.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Concevoir une messagerie comme WhatsApp`,description:`Concevez un chat en temps réel, à deux ou en groupe, pour des centaines de millions d'utilisateurs. Gateways WebSocket, ordre des messages, accusés de réception, utilisateurs hors ligne, diffusion aux groupes, présence et plusieurs appareils.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/chat-system/`,html:`<p>Une question de conception classique, qui teste les connexions en temps réel, l&#39;ordre des messages et la gestion des pannes :</p>
<blockquote>
<p>Concevez une application de messagerie. Les utilisateurs envoient des <strong>messages texte</strong> à une personne ou à des <strong>groupes de 500 personnes au plus</strong>. Les messages arrivent <strong>instantanément</strong> quand le destinataire est en ligne, et <strong>à son retour</strong> quand il est hors ligne. Affichez les accusés <strong>envoyé, distribué et lu</strong>. Environ <strong>500 millions d&#39;utilisateurs par jour</strong>, qui envoient en moyenne <strong>40 messages par jour</strong>.</p>
</blockquote>
<h2 id="les-chiffres-d-abord">Les chiffres d&#39;abord</h2>
<ul>
<li>500 millions d&#39;utilisateurs × 40 messages font <strong>20 milliards de messages par jour</strong>, soit environ <strong>230 000 par seconde</strong> en moyenne, et deux ou trois fois plus aux heures de pointe.</li>
<li>À 100 octets de texte et de métadonnées par message, cela fait <strong>2 To par jour</strong> de nouveaux messages, sans compter les réplicas.</li>
<li>Si 20 % des utilisateurs sont connectés en même temps, cela fait <strong>100 millions de connexions ouvertes</strong>. Un serveur bien réglé en tient de quelques dizaines à quelques centaines de milliers ; disons 100 000. Il faut donc environ <strong>1 000 serveurs de connexion</strong>.</li>
</ul>
<p>En clair : un nombre énorme de connexions longues, beaucoup d&#39;écritures, et des données qui grossissent sans fin.</p>
<h2 id="la-version-naive">La version naïve</h2>
<p>L&#39;application envoie chaque message à une API HTTP qui le stocke dans une base de données, et chaque client demande toutes les quelques secondes « du nouveau pour moi ? » :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /messages            { to: "bob", text: "Salut" }</span></span>
<span class="line"><span>GET  /messages?since=...  toutes les 3 secondes, depuis chaque client</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Cela casse vite :</p>
<ul>
<li><strong>Ce n&#39;est pas instantané.</strong> Un message attend jusqu&#39;à 3 secondes, 1,5 en moyenne.</li>
<li><strong>La charge est gaspillée.</strong> 100 millions de clients qui interrogent le serveur toutes les 3 secondes, cela fait 33 millions de requêtes par seconde, qui répondent presque toutes « rien de nouveau ».</li>
<li><strong>Une seule base de données.</strong> 230 000 écritures par seconde, qui s&#39;accumulent sans fin, ne tiennent pas sur une machine.</li>
<li><strong>Ni accusés, ni présence.</strong> Le serveur n&#39;a aucun canal pour prévenir un client de quoi que ce soit.</li>
</ul>
<h2 id="la-conception">La conception</h2>
<h3 id="1-garder-une-connexion-ouverte-les-gateways-websocket">1. Garder une connexion ouverte : les gateways WebSocket</h3>
<p>Chaque client ouvre une connexion <strong>WebSocket</strong> vers un serveur <strong>gateway</strong> (une passerelle) et la garde ouverte. Le serveur peut alors pousser les messages dès leur arrivée. Un load balancer répartit les nouvelles connexions entre les gateways.</p>
<p>Les gateways en font le moins possible : authentifier la connexion, recevoir et envoyer des trames, et transmettre les messages au <strong>service de chat</strong> derrière elles. Comme elles tiennent des connexions mais aucune logique métier, vous pouvez les redémarrer et en ajouter indépendamment du reste.</p>
<h3 id="2-savoir-ou-est-chaque-utilisateur-le-registre-des-sessions">2. Savoir où est chaque utilisateur : le registre des sessions</h3>
<p>Pour livrer un message à Bob, le système doit savoir quelle gateway tient la connexion de Bob. Quand un client se connecte, sa gateway l&#39;inscrit dans un <strong>registre des sessions</strong>, en général Redis :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>session:bob  →  { device: "phone-1", gateway: "gw-417" }   (expire dans 60 s, renouvelé par les heartbeats)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>L&#39;expiration fait le ménage après le plantage d&#39;une gateway : ses entrées disparaissent en moins d&#39;une minute.</p>
<h3 id="3-envoyer-un-message">3. Envoyer un message</h3>
<p>Quand Alice envoie « Salut » à Bob :</p>
<ol>
<li>L&#39;application d&#39;Alice crée un <strong>identifiant de message côté client</strong> (un UUID) et envoie le message à la gateway <code>gw-12</code>.</li>
<li>Le service de chat lui donne un <strong>numéro de séquence</strong> dans la conversation, et le stocke.</li>
<li>Une fois le message stocké, et pas avant, le serveur confirme à Alice : une coche grise, <strong>envoyé</strong>.</li>
<li>Le service de chat cherche Bob dans le registre, trouve <code>gw-417</code> et y transmet le message.</li>
<li><code>gw-417</code> le pousse dans le WebSocket de Bob. L&#39;application de Bob confirme, et le serveur prévient Alice : deux coches, <strong>distribué</strong>.</li>
<li>Quand Bob ouvre la conversation, son application envoie « lu jusqu&#39;à la séquence 42 », et Alice voit <strong>lu</strong>.</li>
</ol>
<p>Stocker avant de confirmer est la règle essentielle : dès qu&#39;Alice voit une coche, le message ne peut plus être perdu.</p>
<h3 id="4-les-utilisateurs-hors-ligne">4. Les utilisateurs hors ligne</h3>
<p>Si Bob n&#39;est pas dans le registre, le message est déjà stocké : rien n&#39;est perdu. Le service de chat envoie une <strong>notification push</strong> par le service d&#39;Apple ou de Google, pour que le téléphone de Bob l&#39;affiche.</p>
<p>Quand l&#39;application de Bob se reconnecte, elle donne au serveur le dernier numéro de séquence qu&#39;elle possède pour chaque conversation, et télécharge tout ce qui suit. La même <strong>synchronisation</strong> gère une connexion instable, un téléphone éteint pendant une semaine et un nouvel appareil.</p>
<h3 id="5-le-stockage">5. Le stockage</h3>
<p>Les messages sont écrits en permanence, et lus surtout par conversation, du plus récent au plus ancien. Une base orientée colonnes comme Cassandra ou ScyllaDB convient bien :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">CREATE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> TABLE</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> messages</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  conversation_id  </span><span style="color:#CF222E;--shiki-dark:#FF7B72">text</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  seq              </span><span style="color:#CF222E;--shiki-dark:#FF7B72">bigint</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  sender_id        </span><span style="color:#CF222E;--shiki-dark:#FF7B72">text</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  client_msg_id    uuid,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  body             </span><span style="color:#CF222E;--shiki-dark:#FF7B72">text</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  sent_at          </span><span style="color:#CF222E;--shiki-dark:#FF7B72">timestamp</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  PRIMARY KEY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ((conversation_id), seq)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">WITH</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> CLUSTERING </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (seq </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li>La <strong>clé de partition</strong> <code>conversation_id</code> garde une conversation ensemble sur quelques nœuds, et répartit les conversations dans le cluster.</li>
<li>Le <strong>tri par <code>seq</code> décroissant</strong> (clustering) fait des « 50 derniers messages » une seule lecture rapide.</li>
<li>Les groupes très actifs peuvent être découpés davantage, par conversation et par mois, pour qu&#39;aucune partition ne grossisse sans limite.</li>
</ul>
<h3 id="6-l-ordre-des-messages">6. L&#39;ordre des messages</h3>
<p>Les horloges des téléphones et des serveurs ne sont pas d&#39;accord entre elles : l&#39;heure ne permet donc pas d&#39;ordonner les messages. À la place, chaque conversation a un <strong>numéro de séquence</strong> croissant, donné par le serveur quand le message est stocké. Tous les participants voient alors le même ordre.</p>
<p>La façon la plus simple d&#39;en obtenir un est d&#39;envoyer tous les messages d&#39;une conversation à la même instance du service de chat (par un hash de l&#39;identifiant de conversation), qui tient un compteur pour elle. Un <code>INCR</code> Redis par conversation marche aussi.</p>
<p>L&#39;ordre ne compte qu&#39;<strong>à l&#39;intérieur</strong> d&#39;une conversation. Un ordre global entre toutes les conversations est inutile, et ce serait un énorme goulot d&#39;étranglement.</p>
<h3 id="7-les-groupes">7. Les groupes</h3>
<p>Un message envoyé à un groupe de 300 personnes est stocké <strong>une seule fois</strong>, dans la conversation du groupe. Puis le service de chat le <strong>diffuse</strong> (fan-out) : il cherche les 300 membres dans le registre, les regroupe par gateway et envoie un seul lot à chaque gateway. Les membres hors ligne reçoivent une notification push et se rattrapent à la synchronisation.</p>
<p>Avec une limite de 500 membres, diffuser à l&#39;écriture convient très bien. Des chaînes avec des millions d&#39;abonnés demanderaient un autre modèle, où ce sont les lecteurs qui vont chercher les messages, comme un fil d&#39;actualité.</p>
<p>Placez une file, comme Kafka, entre le stockage et la diffusion, partitionnée par identifiant de conversation. Le stockage reste rapide, les workers de diffusion peuvent prendre un peu de retard pendant un pic sans rien perdre, et la partition garde les messages de chaque conversation dans l&#39;ordre.</p>
<h3 id="8-la-presence-en-ligne-et-vu-a">8. La présence : « en ligne » et « vu à »</h3>
<p>Les clients envoient un <strong>heartbeat</strong> (un signal de vie) toutes les 30 secondes environ ; le serveur stocke <code>last_seen</code> avec une expiration. Pas de heartbeat pendant une minute veut dire hors ligne.</p>
<p>Ne poussez pas chaque changement de statut à tous les contacts : un utilisateur avec 500 contacts qui se connecte et se déconnecte provoquerait une tempête. N&#39;envoyez la présence qu&#39;aux personnes qui ont une conversation ouverte avec lui à ce moment-là, et laissez les autres la demander quand elles en ouvrent une.</p>
<h3 id="9-plusieurs-appareils">9. Plusieurs appareils</h3>
<p>Avec un téléphone, un ordinateur portable et une tablette, le registre contient une entrée par appareil, et un message est livré à chacun. Chaque appareil garde sa propre « dernière séquence vue » par conversation : la synchronisation marche donc appareil par appareil. Un message « lu » sur un appareil est signalé aux autres, pour qu&#39;ils effacent le compteur de messages non lus.</p>
<h2 id="les-doublons-et-les-nouvelles-tentatives">Les doublons et les nouvelles tentatives</h2>
<p>Les réseaux perdent des confirmations. L&#39;application d&#39;Alice n&#39;a pas reçu « envoyé », alors elle renvoie « Salut ». Sans précaution, Bob en reçoit deux.</p>
<p>L&#39;<strong>identifiant de message côté client</strong> règle le problème : le serveur le stocke avec le message, et quand le même identifiant revient pour la même conversation, il renvoie le message existant et son numéro de séquence au lieu d&#39;en stocker un nouveau. De l&#39;autre côté, l&#39;application de Bob ignore aussi un numéro de séquence qu&#39;elle a déjà. La livraison a lieu <strong>au moins une fois</strong> sur le réseau, et <strong>exactement une fois</strong> à l&#39;écran.</p>
<h2 id="chaque-panne-et-ce-qui-se-passe">Chaque panne, et ce qui se passe</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Le problème</th>
<th>Ce qui se passe</th>
<th>Résultat</th>
</tr>
</thead>
<tbody><tr>
<td>Une gateway plante</td>
<td>Ses clients se reconnectent à une autre gateway et se synchronisent</td>
<td>Quelques secondes de retard, aucun message perdu</td>
</tr>
<tr>
<td>La confirmation à l&#39;expéditeur est perdue</td>
<td>L&#39;application renvoie le message avec le même identifiant client</td>
<td>Le serveur dédoublonne ; un seul message s&#39;affiche</td>
</tr>
<tr>
<td>Le destinataire est hors ligne</td>
<td>Le message reste stocké ; une notification push est envoyée</td>
<td>Livré à la prochaine synchronisation</td>
</tr>
<tr>
<td>Une entrée du registre est périmée</td>
<td>La livraison à l&#39;ancienne gateway échoue</td>
<td>Traité comme hors ligne ; synchronisé au retour</td>
</tr>
<tr>
<td>Les workers de diffusion prennent du retard</td>
<td>Les messages attendent dans Kafka, dans l&#39;ordre par conversation</td>
<td>Messages de groupe en retard, mais pas perdus</td>
</tr>
<tr>
<td>Un nœud de stockage tombe</td>
<td>Les réplicas (3 par partition) assurent les lectures et les écritures</td>
<td>Aucun effet visible</td>
</tr>
</tbody></table>
</div>
<h2 id="les-details-que-demandent-les-recruteurs">Les détails que demandent les recruteurs</h2>
<ul>
<li><strong>Le chiffrement de bout en bout.</strong> Avec un protocole comme celui de Signal, chaque appareil a ses propres clés, et le serveur ne fait que stocker et transmettre des octets chiffrés. Il ne peut ni lire, ni chercher, ni modérer le contenu, et les messages de groupe sont chiffrés pour les appareils de chaque membre.</li>
<li><strong>Les médias.</strong> Les photos et les vidéos ne passent pas par le WebSocket. L&#39;application les envoie vers un stockage objet (avec une URL pré-signée), et le message ne porte que le lien.</li>
<li><strong>La durée de conservation des messages.</strong> Certaines applications gardent tout sur le serveur ; celles du type WhatsApp ne gardent les messages que jusqu&#39;à leur livraison à tous les appareils, et l&#39;historique vit sur les téléphones et dans les sauvegardes des utilisateurs. Ce choix change la taille du stockage de plusieurs ordres de grandeur.</li>
<li><strong>Pourquoi WebSocket et pas le long polling.</strong> Les deux marchent ; WebSocket ajoute moins de données à chaque message et transporte les deux sens sur une seule connexion. Les applications mobiles utilisent souvent un protocole maison sur TCP, ou MQTT, pour la même raison.</li>
<li><strong>Déployer les gateways.</strong> Redémarrer une gateway coupe 100 000 connexions d&#39;un coup. Videz-la lentement, et faites reconnecter les clients après un délai aléatoire, pour qu&#39;ils n&#39;arrivent pas tous sur la gateway suivante à la même seconde.</li>
</ul>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Gardez un WebSocket par appareil vers une gateway sans logique métier, derrière un load balancer.</li>
<li>Suivez la gateway de chaque appareil dans un registre dont les entrées expirent.</li>
<li>Stockez chaque message avant de le confirmer, avec un numéro de séquence par conversation.</li>
<li>Livrez aux appareils en ligne par leur gateway ; envoyez des notifications push aux autres.</li>
<li>Laissez les clients se synchroniser par « dernière séquence vue », pour les reconnexions et les nouveaux appareils.</li>
<li>Stockez les messages dans une base orientée colonnes, partitionnée par conversation.</li>
<li>Diffusez les messages de groupe par une file partitionnée par conversation.</li>
<li>Dédoublonnez les nouvelles tentatives avec un identifiant de message côté client, et limitez les mises à jour de présence.</li>
</ol>
`,headings:[{id:`les-chiffres-d-abord`,text:`Les chiffres d'abord`},{id:`la-version-naive`,text:`La version naïve`},{id:`la-conception`,text:`La conception`},{id:`les-doublons-et-les-nouvelles-tentatives`,text:`Les doublons et les nouvelles tentatives`},{id:`chaque-panne-et-ce-qui-se-passe`,text:`Chaque panne, et ce qui se passe`},{id:`les-details-que-demandent-les-recruteurs`,text:`Les détails que demandent les recruteurs`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Ne vendre le dernier billet qu'une seule fois`,description:`Des milliers de personnes veulent acheter les dernières places au même moment. Apprenez à ne jamais vendre plus que votre stock, avec les mises à jour atomiques, les verrous, les versions et les contraintes d'unicité, et à réserver une place pendant le paiement.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/prevent-overselling/`},{title:`Shard Manager d'Uber\xA0: équilibrer la charge, pas le nombre de shards`,description:`Donner le même nombre de shards à chaque serveur ne leur donne pas la même charge. Les limites du hachage cohérent, ce que fait un shard manager à la place, et comment celui d'Uber, open source, a réduit le CPU des hôtes les plus chargés et la taille du parc.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/uber-shard-manager/`},{title:`Agent Host Protocol de GitHub\xA0: des sessions d'agent qui vous suivent d'un appareil à l'autre`,description:`Lancez un agent de code dans votre éditeur, suivez-le depuis votre téléphone, approuvez l'étape suivante dans le navigateur. Comment l'Agent Host Protocol, le protocole ouvert de GitHub et Microsoft, y arrive en sortant la session de l'éditeur pour la confier à un hôte auquel plusieurs clients s'attachent.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/github-agent-host-protocol/`},{title:`Ajouter un cache sans servir de données périmées`,description:`Un cache rend rapide un endpoint lent, jusqu'au jour où il sert un ancien prix ou fait tomber la base de données en se vidant. Découvrez le cache-aside, pourquoi supprimer plutôt que mettre à jour, et comment éviter le stampede, la pénétration et l'avalanche.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/caching-without-stale-data/`}],relatedPages:[]}})})}));