import{j as e,t}from"./LoaderHider-Bv2I8lsq.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CGXIm78H.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Files de messages et event streaming expliqués`,description:`Pourquoi les systèmes placent une file entre leurs services. Files de messages ou flux d'événements comme Kafka, livraison au moins une fois et consommateurs idempotents, retries et dead-letter queues, ordre des messages et backpressure.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/message-queues-explained/`,html:`<p>Un utilisateur s&#39;inscrit, et votre application doit créer le compte, envoyer un e-mail de bienvenue, redimensionner sa photo et mettre à jour les statistiques. Si la requête d&#39;inscription fait tout cela, elle est lente, et elle échoue dès que le service d&#39;e-mail est en panne. Une file de messages permet à la requête de faire l&#39;essentiel et de confier le reste à d&#39;autres.</p>
<h2 id="ce-que-fait-une-file">Ce que fait une file</h2>
<p>Un <strong>producteur</strong> dépose un message dans une file. Un <strong>consommateur</strong> le récupère et fait le travail, plus tard et séparément.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>inscription ──► [ file : "user-created" ] ──► worker e-mail</span></span>
<span class="line"><span>                                         └──► worker photo</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Vous y gagnez :</p>
<ul>
<li><strong>Des réponses plus rapides :</strong> l&#39;inscription répond dès que le compte existe.</li>
<li><strong>De la résilience :</strong> si le service d&#39;e-mail est en panne, les messages attendent dans la file au lieu de faire échouer l&#39;inscription.</li>
<li><strong>L&#39;absorption des pics :</strong> un afflux de 10 000 commandes par minute est traité au rythme que les workers peuvent tenir.</li>
<li><strong>Une montée en charge indépendante :</strong> ajoutez des workers photo sans toucher au reste.</li>
</ul>
<h2 id="files-de-messages-ou-flux-d-evenements">Files de messages ou flux d&#39;événements</h2>
<p>Il existe deux grands modèles, qui ne se comportent pas de la même façon.</p>
<h3 id="les-files-de-messages-rabbitmq-amazon-sqs">Les files de messages (RabbitMQ, Amazon SQS)</h3>
<ul>
<li>Un message va à <strong>un seul</strong> consommateur et est <strong>supprimé</strong> une fois acquitté.</li>
<li>Plusieurs workers se partagent la charge d&#39;une même file.</li>
<li>Idéal pour des <strong>tâches</strong> : envoyer cet e-mail, redimensionner cette image.</li>
</ul>
<h3 id="les-flux-d-evenements-kafka-amazon-kinesis-redis-streams">Les flux d&#39;événements (Kafka, Amazon Kinesis, Redis Streams)</h3>
<ul>
<li>Les messages sont ajoutés à la fin d&#39;un <strong>journal</strong> (log) et <strong>conservés</strong> pendant une durée fixée, par exemple 7 jours.</li>
<li>Chaque groupe de consommateurs lit à sa propre position (l&#39;offset), et plusieurs groupes lisent les mêmes événements chacun de leur côté.</li>
<li>Un topic est découpé en <strong>partitions</strong> ; l&#39;ordre est garanti à l&#39;intérieur d&#39;une partition, et chaque partition est lue par un seul consommateur d&#39;un groupe.</li>
<li>Idéal pour des <strong>événements</strong> qui intéressent plusieurs systèmes, et pour rejouer l&#39;historique après la correction d&#39;un bug.</li>
</ul>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>File (RabbitMQ, SQS)</th>
<th>Flux (Kafka)</th>
</tr>
</thead>
<tbody><tr>
<td>Après lecture, le message est</td>
<td>Supprimé</td>
<td>Conservé, jusqu&#39;à la fin de la rétention</td>
</tr>
<tr>
<td>Plusieurs types de consommateurs</td>
<td>Une file chacun</td>
<td>Un topic, plusieurs groupes</td>
</tr>
<tr>
<td>Rejouer d&#39;anciens messages</td>
<td>Non</td>
<td>Oui</td>
</tr>
<tr>
<td>Ordre</td>
<td>Surtout par file</td>
<td>Par partition</td>
</tr>
</tbody></table>
</div>
<h2 id="les-garanties-de-livraison">Les garanties de livraison</h2>
<p>Le réseau tombe en panne, et les consommateurs plantent en plein travail. Un broker fait donc l&#39;une de ces promesses :</p>
<ul>
<li><strong>Au plus une fois (at most once) :</strong> un message peut être perdu, mais jamais traité deux fois.</li>
<li><strong>Au moins une fois (at least once) :</strong> un message n&#39;est jamais perdu, mais peut être traité <strong>deux fois</strong>, par exemple si le consommateur plante après avoir fait le travail mais avant de l&#39;acquitter.</li>
<li><strong>Exactement une fois (exactly once) :</strong> possible à l&#39;intérieur de certains systèmes (comme les transactions Kafka), mais dès qu&#39;il y a de vrais effets de bord, comme l&#39;envoi d&#39;un e-mail, vous avez quand même besoin du point suivant.</li>
</ul>
<p>La plupart des systèmes choisissent <strong>au moins une fois</strong>, et rendent les consommateurs <strong>idempotents</strong> : traiter deux fois le même message a le même effet que le traiter une fois. Enregistrez les identifiants des messages déjà traités, ou rendez l&#39;opération naturellement répétable, comme « passer le statut à payé » au lieu de « ajouter 10 au solde ».</p>
<h2 id="retries-et-dead-letter-queues">Retries et dead-letter queues</h2>
<p>Quand le traitement échoue :</p>
<ol>
<li><strong>Réessayez</strong> avec un délai qui augmente (exponential backoff), car beaucoup d&#39;échecs sont temporaires.</li>
<li>Après quelques tentatives, déplacez le message dans une <strong>dead-letter queue</strong> (DLQ), pour qu&#39;un seul mauvais message ne bloque pas tous ceux qui suivent.</li>
<li><strong>Déclenchez une alerte</strong> sur la DLQ, corrigez la cause, puis rejouez les messages.</li>
</ol>
<h2 id="l-ordre-des-messages">L&#39;ordre des messages</h2>
<p>Garantir un ordre strict dans tout un système coûte cher. En général, vous n&#39;avez besoin de l&#39;ordre que <strong>par entité</strong> : tous les événements d&#39;une commande, dans l&#39;ordre. Avec Kafka, utilisez l&#39;identifiant de la commande comme clé du message : tous ses événements arrivent alors dans la même partition, dans l&#39;ordre.</p>
<h2 id="la-backpressure">La backpressure</h2>
<p>Si les producteurs vont plus vite que les consommateurs, la file grossit. Surveillez la <strong>longueur de la file</strong> ou le <strong>retard des consommateurs</strong> (consumer lag) : s&#39;il augmente sans cesse, il vous faut plus de consommateurs, ou des consommateurs plus rapides. Une file absorbe les pics ; elle ne répare pas un système qui est toujours trop lent.</p>
<h2 id="quand-ne-pas-utiliser-de-file">Quand ne pas utiliser de file</h2>
<p>Si l&#39;utilisateur a besoin du résultat tout de suite, comme « ce mot de passe est-il correct ? », une file ne fait qu&#39;ajouter du délai. Les files servent au travail qui peut se faire un peu plus tard.</p>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Une file découple les producteurs des consommateurs : réponses plus rapides, résilience et absorption des pics.</li>
<li>Les files (RabbitMQ, SQS) suppriment les messages une fois traités ; les flux (Kafka) les conservent et permettent à plusieurs groupes de les lire et de les rejouer.</li>
<li>La plupart des systèmes livrent au moins une fois : rendez donc vos consommateurs idempotents.</li>
<li>Réessayez avec un backoff, puis envoyez les messages qui échouent toujours dans une dead-letter queue.</li>
<li>Gardez l&#39;ordre par entité avec une clé de message, et surveillez la longueur de la file ou le retard des consommateurs.</li>
</ol>
`,headings:[{id:`ce-que-fait-une-file`,text:`Ce que fait une file`},{id:`files-de-messages-ou-flux-d-evenements`,text:`Files de messages ou flux d'événements`},{id:`les-garanties-de-livraison`,text:`Les garanties de livraison`},{id:`retries-et-dead-letter-queues`,text:`Retries et dead-letter queues`},{id:`l-ordre-des-messages`,text:`L'ordre des messages`},{id:`la-backpressure`,text:`La backpressure`},{id:`quand-ne-pas-utiliser-de-file`,text:`Quand ne pas utiliser de file`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`L'architecture en couches expliquée\xA0: controller, service, repository`,description:`Comment fonctionne l'architecture classique controller → service → repository dans Spring Boot, ce que chaque couche doit faire ou non, les problèmes qu'elle rencontre quand l'application grandit, et comment la garder propre.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/layered-architecture-explained/`},{title:`L'architecture en vertical slices expliquée, avec Spring Boot`,description:`Ce qu'est l'architecture en vertical slices, comment regrouper le code par fonctionnalité plutôt que par couche dans un projet Spring Boot, comment les slices partagent du code sans couplage, comment les tester, et quand elle fait mieux que l'architecture en couches et l'architecture hexagonale.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/vertical-slice-architecture-explained/`},{title:`L'architecture hexagonale, expliquée\xA0: ports et adaptateurs dans Spring Boot`,description:`Ce qu'est l'architecture hexagonale (ports et adaptateurs), comment le domaine reste indépendant de Spring, JPA et HTTP, comment l'organiser dans un projet Spring Boot, comment la tester, et quand elle vaut le code en plus.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/hexagonal-architecture-explained/`},{title:`La montée en charge expliquée\xA0: verticale ou horizontale, et serveurs sans état`,description:`Votre application ralentit sous la charge. Faut-il un plus gros serveur ou plus de serveurs ? Découvrez la montée en charge verticale et horizontale, pourquoi des serveurs sans état la rendent facile, et où mettre les sessions et les fichiers à la place.`,date:`2026-12-17`,urlPath:`/fr/blog/architecture/vertical-vs-horizontal-scaling/`}],relatedPages:[]},learningPaths:[{slug:`data-engineer`,name:`le data engineering`,href:`/blog/architecture/message-queues-explained/`,stepNumber:28,stepCount:36,stageNumber:7,stageTitle:`Des données qui n'arrêtent jamais d'arriver`,previous:{href:`/fr/learning-paths/data-engineer/apache-spark-for-beginners-dataframes-partitions-and-shuffles/`,title:`Apache Spark pour débutants\xA0: DataFrames, partitions et shuffles`},next:{href:`/fr/learning-paths/data-engineer/range-partitioning-vs-consistent-hashing/`,title:`Partitionnement par plages ou hachage cohérent`}},{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/architecture/message-queues-explained/`,stepNumber:13,stepCount:22,stageNumber:3,stageTitle:`Les briques de base`,previous:{href:`/fr/learning-paths/system-design/caching-without-stale-data/`,title:`Ajouter un cache sans servir de données périmées`},next:{href:`/fr/learning-paths/system-design/rate-limiter/`,title:`Concevoir un rate limiter pour une API`}},{slug:`backend`,name:`le développement backend`,href:`/blog/architecture/message-queues-explained/`,stepNumber:37,stepCount:42,stageNumber:7,stageTitle:`Mettre en ligne et tenir la charge`,previous:{href:`/fr/learning-paths/backend/caching-without-stale-data/`,title:`Ajouter un cache sans servir de données périmées`},next:{href:`/fr/learning-paths/backend/java-interview-questions/`,title:`Questions d'entretien Java`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/architecture/message-queues-explained/`,stepNumber:25,stepCount:69,stageNumber:5,stageTitle:`Messagerie et applications pilotées par les événements`,previous:{href:`/fr/learning-paths/aws-developer-associate/aws-networking-and-compute-quiz/`,title:`Quiz AWS\xA0: réseau, calcul et analyse de données (DVA-C03)`},next:{href:`/fr/learning-paths/aws-developer-associate/sqs-sns-eventbridge/`,title:`SQS, SNS et EventBridge\xA0: choisir le bon service de messagerie AWS`}}]})})}));