import{j as e,t}from"./LoaderHider-v6nYwEk9.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DzXQCTs0.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Concevoir un raccourcisseur d'URL`,description:`Transformez de longs liens en codes courts et redirigez des millions de clics par jour, vite. Générez des codes uniques sans collision, mettez en cache les liens populaires, comptez les clics sans ralentir les redirections et choisissez entre 301 et 302.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/url-shortener/`,html:`<p>L&#39;une des questions d&#39;échauffement les plus fréquentes en entretien de system design :</p>
<blockquote>
<p>Concevez un service comme bit.ly. Les utilisateurs envoient une URL longue et en reçoivent une courte, comme <code>lt.io/aZ3k9Q</code>. Toute personne qui ouvre le lien court est redirigée vers l&#39;original. Prévoyez <strong>100 millions de nouveaux liens par mois</strong> et <strong>100 fois plus de clics que de nouveaux liens</strong>.</p>
</blockquote>
<h2 id="d-abord-les-chiffres">D&#39;abord les chiffres</h2>
<ul>
<li>100 millions de liens par mois, c&#39;est environ <strong>40 écritures par seconde</strong>.</li>
<li>100 fois plus de lectures : environ <strong>4 000 redirections par seconde</strong>, davantage aux heures de pointe.</li>
<li>À 500 octets par lien, un an de liens représente 100 M × 12 × 500 octets = <strong>600 Go</strong> : une seule base de données peut les contenir.</li>
<li>Des codes en base62 (<code>a-z</code>, <code>A-Z</code>, <code>0-9</code>) de 7 caractères donnent 62⁷ ≈ <strong>3 500 milliards</strong> de codes possibles.</li>
</ul>
<p>C&#39;est donc un système dominé par les lectures, avec un stockage modeste. Les parties difficiles sont de générer des codes uniques et de servir vite les redirections.</p>
<h2 id="la-version-naive">La version naïve</h2>
<p>Calculez le hash de l&#39;URL longue et gardez les 7 premiers caractères :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> hashlib</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> short_code</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(long_url):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    digest </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> hashlib.md5(long_url.encode()).hexdigest()</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> digest[:</span><span style="color:#0550AE;--shiki-dark:#79C0FF">7</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Elle échoue de deux façons :</p>
<ul>
<li><strong>Les collisions.</strong> Deux URL différentes peuvent avoir les mêmes 7 premiers caractères. Il faut interroger la base de données à chaque création, et choisir un autre code quand celui-ci est pris.</li>
<li><strong>Même URL, même code.</strong> Deux utilisateurs qui raccourcissent le même lien reçoivent le même code : la date d&#39;expiration ou les statistiques de l&#39;un ont donc un effet sur l&#39;autre.</li>
</ul>
<h2 id="generer-des-codes-uniques">Générer des codes uniques</h2>
<p>Donnez à chaque lien un nombre unique, puis encodez ce nombre en base62 :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">ALPHABET</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> base62</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(number):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    code </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> ""</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    while</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> number </span><span style="color:#CF222E;--shiki-dark:#FF7B72">></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        number, rest </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> divmod</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(number, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">62</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        code </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> ALPHABET</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">[rest] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> code</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> code </span><span style="color:#CF222E;--shiki-dark:#FF7B72">or</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "0"</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Un nombre unique ne peut pas provoquer de collision, donc aucune vérification n&#39;est nécessaire. D&#39;où viennent les nombres ?</p>
<ul>
<li><strong>Une séquence de base de données.</strong> C&#39;est simple, mais un compteur unique est un goulot d&#39;étranglement et un point de défaillance unique.</li>
<li><strong>Des plages.</strong> Un petit service de coordination donne à chaque serveur d&#39;application un bloc, comme de 1 à 1 000 000. Le serveur utilise son bloc depuis la mémoire, puis demande le suivant. Perdre un serveur ne gaspille que le reste de son bloc.</li>
<li><strong>Des identifiants de type Snowflake.</strong> Chaque serveur construit des identifiants de 64 bits à partir d&#39;un horodatage, de son numéro de worker et d&#39;un compteur, sans aucune coordination.</li>
</ul>
<p>Les codes qui se suivent sont faciles à deviner : quelqu&#39;un peut parcourir <code>aZ3k9Q</code>, <code>aZ3k9R</code>… et trouver des liens privés. Si c&#39;est important, mélangez les bits du nombre avec une fonction réversible avant de l&#39;encoder, ou ajoutez quelques caractères aléatoires.</p>
<h2 id="la-conception">La conception</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Client → Load balancer → Service de liens → Cache (Redis) → Base de données</span></span>
<span class="line"><span>                                ↓</span></span>
<span class="line"><span>                       Service de plages d'ID</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Créer un lien :</strong> le service de liens prend le nombre suivant de sa plage, l&#39;encode, stocke <code>code → long_url</code> dans la base de données et renvoie l&#39;URL courte.</p>
<p><strong>Suivre un lien :</strong> le service cherche le code dans le cache, puis dans la base de données s&#39;il n&#39;y est pas, et répond par une redirection. Quelques liens populaires reçoivent la plupart des clics : un cache des liens les plus demandés absorbe donc la plupart des lectures.</p>
<p>Les serveurs ne gardent aucun état : vous ajoutez donc des serveurs derrière le load balancer à mesure que le trafic augmente.</p>
<h2 id="301-ou-302">301 ou 302 ?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Redirection</th>
<th>Comportement du navigateur</th>
<th>Adapté pour</th>
</tr>
</thead>
<tbody><tr>
<td><code>301</code></td>
<td>Mise en cache : les clics suivants peuvent éviter votre serveur</td>
<td>Moins de charge, des liens permanents</td>
</tr>
<tr>
<td><code>302</code></td>
<td>Chaque clic revient à votre serveur</td>
<td>Compter les clics, des liens modifiables</td>
</tr>
</tbody></table>
</div>
<p>La plupart des raccourcisseurs utilisent <code>302</code> (ou <code>307</code>), car les statistiques et la possibilité de modifier ou de désactiver un lien comptent plus que les requêtes économisées.</p>
<h2 id="compter-les-clics-sans-ralentir-les-redirections">Compter les clics sans ralentir les redirections</h2>
<p>Mettre à jour une ligne de compteur à chaque clic ajoute une écriture sur le chemin le plus fréquenté, et les liens populaires font d&#39;une seule ligne un goulot d&#39;étranglement. À la place, la redirection envoie un petit événement de clic dans une file et répond immédiatement. Des workers lisent la file et mettent à jour les compteurs par lots, toutes les quelques secondes.</p>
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
<td>Le cache est en panne</td>
<td>Chaque redirection lit la base de données</td>
<td>Plus lent, mais cela marche si la base de données supporte la charge</td>
</tr>
<tr>
<td>Un serveur de liens tombe</td>
<td>Le load balancer cesse de lui envoyer du trafic</td>
<td>Le reste de sa plage d&#39;ID est perdu ; aucun doublon</td>
</tr>
<tr>
<td>Le service de plages d&#39;ID est en panne</td>
<td>Les serveurs continuent avec les plages qu&#39;ils ont</td>
<td>Les nouvelles plages attendent ; les plages en cours durent un moment</td>
</tr>
<tr>
<td>La file des clics est lente</td>
<td>Les événements attendent dans la file</td>
<td>Les compteurs prennent du retard ; les redirections restent rapides</td>
</tr>
<tr>
<td>Un lien est supprimé</td>
<td>Le cache peut encore le contenir</td>
<td>Supprimez aussi la clé du cache, ou attendez la fin de son TTL</td>
</tr>
</tbody></table>
</div>
<h2 id="les-details-que-demandent-les-recruteurs">Les détails que demandent les recruteurs</h2>
<ul>
<li><strong>Les alias personnalisés.</strong> Il faut vérifier que <code>lt.io/summer-sale</code> est unique à la création, et séparer ces alias des codes générés, par exemple avec un préfixe réservé ou une longueur minimale.</li>
<li><strong>L&#39;expiration.</strong> Stockez <code>expires_at</code>, vérifiez-le à chaque redirection et supprimez les liens expirés en arrière-plan.</li>
<li><strong>Les abus.</strong> Comparez les nouvelles URL à des listes de sites malveillants et de phishing, et limitez le nombre de créations par utilisateur ou par IP.</li>
<li><strong>Plusieurs régions.</strong> Répliquez les liens vers des réplicas de lecture proches des utilisateurs ; les écritures peuvent aller vers un seul primaire, puisqu&#39;elles sont rares.</li>
<li><strong>Le sharding.</strong> Inutile à 600 Go par an. Si le volume augmente, répartissez par code : chaque redirection connaît son code, donc elle connaît son shard.</li>
</ul>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Commencez par estimer : environ 40 écritures et 4 000 lectures par seconde, 600 Go par an.</li>
<li>Donnez à chaque lien un nombre unique tiré de plages attribuées d&#39;avance, et encodez-le en base62.</li>
<li>Stockez <code>code → long_url</code> dans une base de données, avec le code comme clé.</li>
<li>Servez les redirections à travers un cache, depuis des serveurs sans état derrière un load balancer.</li>
<li>Utilisez <code>302</code> pour garder les statistiques de clics, et comptez les clics à travers une file, par lots.</li>
<li>Ajoutez en plus les alias personnalisés, l&#39;expiration et la vérification des abus.</li>
</ol>
`,headings:[{id:`d-abord-les-chiffres`,text:`D'abord les chiffres`},{id:`la-version-naive`,text:`La version naïve`},{id:`generer-des-codes-uniques`,text:`Générer des codes uniques`},{id:`la-conception`,text:`La conception`},{id:`301-ou-302`,text:`301 ou 302 ?`},{id:`compter-les-clics-sans-ralentir-les-redirections`,text:`Compter les clics sans ralentir les redirections`},{id:`chaque-panne-et-ce-qui-se-passe`,text:`Chaque panne, et ce qui se passe`},{id:`les-details-que-demandent-les-recruteurs`,text:`Les détails que demandent les recruteurs`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Concevoir un rate limiter pour une API`,description:`Autorisez 100 requêtes par minute à chaque client, sur plusieurs serveurs, sans laisser passer les rafales ni ralentir chaque requête. Comparez fenêtres fixes, fenêtres glissantes et token bucket, puis construisez un rate limiter avec Redis.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/rate-limiter/`},{title:`Concevoir un système de notifications`,description:`Envoyez des notifications push, des e-mails et des SMS pour tous les services d'une entreprise, de façon fiable et sans spammer. Une file par canal, nouvelles tentatives sans doublons, préférences des utilisateurs, pics de plusieurs millions et priorités.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/notification-system/`},{title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`,description:`Un client réessaie, un utilisateur double-clique, un serveur plante à mi-chemin. Apprenez à concevoir un endpoint qui crée quand même une seule commande et envoie un seul e-mail, avec les clés d'idempotence et le pattern outbox.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/idempotent-order-api/`},{title:`Concevoir une messagerie comme WhatsApp`,description:`Concevez un chat en temps réel, à deux ou en groupe, pour des centaines de millions d'utilisateurs. Gateways WebSocket, ordre des messages, accusés de réception, utilisateurs hors ligne, diffusion aux groupes, présence et plusieurs appareils.`,date:`2026-12-21`,urlPath:`/fr/blog/system-design/chat-system/`}],relatedPages:[]},learningPaths:[{slug:`system-design`,name:`la conception de systèmes`,href:`/blog/system-design/url-shortener/`,stepNumber:18,stepCount:22,stageNumber:5,stageTitle:`Les problèmes de conception classiques`,previous:{href:`/fr/learning-paths/system-design/idempotent-order-api/`,title:`Concevoir une API de commande qui enregistre et envoie l'e-mail une seule fois`},next:{href:`/fr/learning-paths/system-design/notification-system/`,title:`Concevoir un système de notifications`}},{slug:`full-stack`,name:`le développement full stack`,href:`/blog/system-design/url-shortener/`,stepNumber:45,stepCount:45,stageNumber:8,stageTitle:`Préparer les entretiens`,previous:{href:`/fr/learning-paths/full-stack/sql-interview-questions/`,title:`Questions d'entretien SQL`}}]})})}));