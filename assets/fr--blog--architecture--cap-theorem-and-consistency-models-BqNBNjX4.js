import{j as e,t}from"./LoaderHider-BuEi95o1.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-B2RdBKVH.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Le théorème CAP et les modèles de cohérence, expliqués`,description:`Ce que dit vraiment le théorème CAP, pourquoi « choisir deux sur trois » est trompeur, et les modèles de cohérence entre lesquels vous choisirez vraiment, de la cohérence forte à la cohérence à terme, avec PACELC.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/cap-theorem-and-consistency-models/`,html:`<p>Stockez des données sur plusieurs machines et vous faites face à une question qu&#39;une base de données unique ne pose jamais : quand les machines ne sont pas d&#39;accord, quelle réponse est la bonne ? Le théorème CAP nomme le compromis, et les modèles de cohérence décrivent les choix possibles.</p>
<h2 id="le-theoreme-cap">Le théorème CAP</h2>
<p>Les trois lettres :</p>
<ul>
<li><strong>Cohérence (C, Consistency) :</strong> chaque lecture voit la dernière écriture, comme s&#39;il n&#39;existait qu&#39;une seule copie des données.</li>
<li><strong>Disponibilité (A, Availability) :</strong> chaque requête envoyée à un nœud en état de marche reçoit une réponse, pas une erreur.</li>
<li><strong>Tolérance au partitionnement (P, Partition tolerance) :</strong> le système continue de fonctionner quand le réseau entre les nœuds est coupé.</li>
</ul>
<p>Le théorème dit : <strong>quand le réseau est partitionné, vous devez choisir entre la cohérence et la disponibilité.</strong></p>
<h3 id="pourquoi-choisir-deux-sur-trois-est-trompeur">Pourquoi « choisir deux sur trois » est trompeur</h3>
<p>Vous ne pouvez pas choisir d&#39;ignorer les partitions : les réseaux tombent en panne, donc tout système distribué doit les tolérer. Le vrai choix porte seulement sur <strong>ce qui se passe pendant une partition</strong> :</p>
<ul>
<li><strong>CP :</strong> refuser certaines requêtes (renvoyer une erreur ou attendre) plutôt que de risquer des données obsolètes ou contradictoires.</li>
<li><strong>AP :</strong> continuer à répondre des deux côtés, en acceptant que les réponses soient obsolètes ou contradictoires, et réconcilier plus tard.</li>
</ul>
<p>Quand le réseau va bien, un bon système vous donne les deux.</p>
<h3 id="un-exemple">Un exemple</h3>
<p>Deux data centers, chacun avec une copie d&#39;un solde de compte de 100 €. Le lien entre eux est coupé. Un retrait de 80 € arrive dans chacun.</p>
<ul>
<li>Une banque <strong>CP</strong> refuse le retrait dans un data center (ou les deux) jusqu&#39;au retour du lien. Certains utilisateurs voient des erreurs, mais le compte ne passe jamais sous zéro.</li>
<li>Un panier d&#39;achat <strong>AP</strong> accepte les ajouts des deux côtés et fusionne les paniers plus tard. Personne ne voit d&#39;erreur ; un article supprimé peut réapparaître.</li>
</ul>
<p>L&#39;argent, les stocks et les réservations demandent en général du CP. Les paniers, les likes, les compteurs de vues et les fils d&#39;actualité s&#39;accommodent en général très bien de l&#39;AP.</p>
<h2 id="pacelc-le-compromis-sans-panne">PACELC : le compromis sans panne</h2>
<p>CAP ne parle que des partitions. <strong>PACELC</strong> ajoute le cas de tous les jours :</p>
<blockquote>
<p>S&#39;il y a une <strong>P</strong>artition, choisissez <strong>A</strong> ou <strong>C</strong>. Sinon (<strong>E</strong>lse), choisissez la latence (<strong>L</strong>atency) ou la <strong>C</strong>ohérence.</p>
</blockquote>
<p>Même avec un réseau en bonne santé, garder des réplicas fortement cohérents oblige à attendre d&#39;autres machines à chaque écriture. Les systèmes qui privilégient une faible latence acceptent donc souvent une cohérence plus faible en permanence, pas seulement pendant les pannes.</p>
<h2 id="les-modeles-de-coherence">Les modèles de cohérence</h2>
<p>« Cohérent » n&#39;est pas tout ou rien. Du plus fort au plus faible :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Modèle</th>
<th>Ce qu&#39;une lecture garantit</th>
</tr>
</thead>
<tbody><tr>
<td>Forte (linéarisable)</td>
<td>La dernière écriture, comme s&#39;il n&#39;y avait qu&#39;une copie</td>
</tr>
<tr>
<td>Séquentielle</td>
<td>Tout le monde voit les écritures dans le même ordre, peut-être avec un peu de retard</td>
</tr>
<tr>
<td>Causale</td>
<td>Si B a été causé par A (une réponse à un post), tout le monde voit A d&#39;abord</td>
</tr>
<tr>
<td>Lire ses propres écritures</td>
<td>Vous voyez toujours vos propres changements, les autres peut-être plus tard</td>
</tr>
<tr>
<td>Lectures monotones</td>
<td>Vous ne voyez jamais les données revenir en arrière</td>
</tr>
<tr>
<td>À terme (eventual)</td>
<td>Si les écritures s&#39;arrêtent, toutes les copies finissent identiques, un peu plus tard</td>
</tr>
</tbody></table>
</div>
<p>Les modèles plus faibles coûtent moins cher et vont plus vite. Beaucoup d&#39;applications les mélangent : cohérence forte pour les paiements, lire-ses-propres-écritures pour les profils, cohérence à terme pour les compteurs de likes.</p>
<h2 id="comment-les-systemes-obtiennent-une-coherence-forte">Comment les systèmes obtiennent une cohérence forte</h2>
<ul>
<li><strong>Un seul leader</strong> par donnée : toutes les écritures passent par lui, dans l&#39;ordre.</li>
<li><strong>Les quorums :</strong> avec N copies, une écriture attend W d&#39;entre elles et une lecture en interroge R. Si <strong>W + R &gt; N</strong>, chaque lecture recoupe au moins une copie qui a la dernière écriture. Avec N = 3, W = 2 et R = 2 est un choix courant.</li>
<li><strong>Les protocoles de consensus</strong> comme Raft ou Paxos, utilisés par etcd, ZooKeeper et beaucoup de bases de données distribuées, pour se mettre d&#39;accord sur un seul ordre des écritures même quand des machines tombent en panne.</li>
</ul>
<h2 id="quoi-dire-en-entretien">Quoi dire en entretien</h2>
<p>Ne dites pas seulement « on choisit AP ». Dites quelles données ont besoin de quelle garantie, et pourquoi :</p>
<blockquote>
<p>« Les commandes et les paiements vont dans une base fortement cohérente. Le catalogue produits et les compteurs d&#39;avis sont servis depuis des caches et des réplicas, cohérents à terme, parce que quelques secondes de retard ne posent pas de problème ici. »</p>
</blockquote>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>CAP : pendant une partition réseau, un système doit choisir entre la cohérence et la disponibilité.</li>
<li>Les partitions sont inévitables, donc le vrai choix est CP ou AP, et seulement tant que le réseau est coupé.</li>
<li>PACELC ajoute le cas normal : sans panne, choisissez entre la latence et la cohérence.</li>
<li>La cohérence est une échelle, de forte à « à terme » ; lire-ses-propres-écritures et causale se situent entre les deux.</li>
<li>Choisissez selon le type de données : forte pour l&#39;argent et les stocks, à terme pour les compteurs et les fils d&#39;actualité.</li>
</ol>
`,headings:[{id:`le-theoreme-cap`,text:`Le théorème CAP`},{id:`pacelc-le-compromis-sans-panne`,text:`PACELC : le compromis sans panne`},{id:`les-modeles-de-coherence`,text:`Les modèles de cohérence`},{id:`comment-les-systemes-obtiennent-une-coherence-forte`,text:`Comment les systèmes obtiennent une cohérence forte`},{id:`quoi-dire-en-entretien`,text:`Quoi dire en entretien`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Monolithe ou microservices\xA0: comment choisir, avec des exemples Spring Boot`,description:`Ce que coûtent vraiment les microservices, quand un monolithe est le meilleur choix, et comment un monolithe modulaire vous donne l'essentiel des avantages. Propriété des données, pannes réseau, sagas, timeouts et circuit breakers, et comment découper un monolithe sans risque.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/monolith-vs-microservices/`},{title:`Forward proxy ou reverse proxy, la différence expliquée simplement`,description:`Ce qu'est un serveur proxy, la différence entre un forward proxy et un reverse proxy, à quoi sert chacun, une configuration Nginx de reverse proxy qui fonctionne, curl à travers un proxy, X-Forwarded-For, et le lien entre un reverse proxy, un load balancer et une API gateway.`,date:`2026-12-22`,urlPath:`/fr/blog/architecture/forward-proxy-vs-reverse-proxy/`},{title:`Architecture en couches, hexagonale ou vertical slices\xA0: comment choisir\xA0?`,description:`Les trois façons courantes de structurer une application Spring Boot, comparées sur la même fonctionnalité : l'organisation du code, la place des règles métier, les tests, ce que coûte chacune, et laquelle choisir pour votre projet.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/layered-vs-hexagonal-vs-vertical-slice/`},{title:`Comment aborder un entretien de system design`,description:`Un plan à réutiliser pour un entretien de system design de 45 minutes, des exigences et des estimations jusqu'à l'architecture générale, aux points approfondis et aux compromis, avec les erreurs qui coûtent le plus cher aux candidats.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/how-to-approach-a-system-design-interview/`}],relatedPages:[]},learningPaths:[{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/architecture/cap-theorem-and-consistency-models/`,stepNumber:15,stepCount:22,stageNumber:4,stageTitle:`Cohérence et fiabilité`,previous:{href:`/fr/learning-paths/system-design/rate-limiter/`,title:`Concevoir un rate limiter pour une API`},next:{href:`/fr/learning-paths/system-design/prevent-overselling/`,title:`Ne vendre le dernier billet qu'une seule fois`}}]})})}));