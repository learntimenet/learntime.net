import{j as e,t}from"./LoaderHider-BydkUP_d.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-qjOzS6iE.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Dépanner des applications AWS\xA0: codes d'erreur, déploiements ratés et health checks`,description:`Une méthode pour trouver la cause racine d'un problème sur AWS\xA0: lire les erreurs HTTP et SDK, distinguer un problème de permission d'un problème de réseau, déboguer les déploiements ratés et les flux d'événements, et concevoir des health checks utiles.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/troubleshooting-aws-applications/`,html:`<p>Quelque chose est cassé en production. Le pire à faire est de changer trois réglages pour voir. Un quart des questions de l&#39;examen ressemblent à cela, alors apprenez une méthode\xA0: partez du symptôme, laissez l&#39;erreur vous dire où regarder, changez une seule chose.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 254" width="964" style="min-width:694px" role="img" aria-label="Du symptôme à la cause. Qu'est-ce qui a changé\xA0?: déploiement, trafic, config. Où\xA0?: métriques, trace map. Pourquoi\xA0?: logs de ce service. Rollback d'abord: si les utilisateurs souffrent. Qu'est-ce qui a changé\xA0? → Où\xA0?. Où\xA0? → Pourquoi\xA0?. Pourquoi\xA0? → Corriger, puis ajouter une alarme. Qu'est-ce qui a changé\xA0? → Rollback d'abord (tout juste déployé)"><defs><marker id="arrow-du-sympt-me-la-cause" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 68H276" data-d="edge" marker-end="url(#arrow-du-sympt-me-la-cause)"/><path d="M436 68H528" data-d="edge" marker-end="url(#arrow-du-sympt-me-la-cause)"/><path d="M688 68H780" data-d="edge" marker-end="url(#arrow-du-sympt-me-la-cause)"/><path d="M104 112V160" data-d="edge" marker-end="url(#arrow-du-sympt-me-la-cause)"/><rect x="24" y="24" width="160" height="88" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">Qu'est-ce qui a</text><text x="104" y="66" data-d="title">changé ?</text><text x="104" y="82" data-d="detail">déploiement, trafic,</text><text x="104" y="97" data-d="detail">config</text><rect x="276" y="24" width="160" height="88" rx="12" data-d="box" data-tone="brand"/><text x="356" y="64.5" data-d="title">Où ?</text><text x="356" y="80.5" data-d="detail">métriques, trace map</text><rect x="528" y="24" width="160" height="88" rx="12" data-d="box" data-tone="brand"/><text x="608" y="64.5" data-d="title">Pourquoi ?</text><text x="608" y="80.5" data-d="detail">logs de ce service</text><rect x="780" y="24" width="160" height="88" rx="12" data-d="box" data-tone="teal"/><text x="860" y="63" data-d="title">Corriger, puis</text><text x="860" y="81" data-d="title">ajouter une alarme</text><rect x="24" y="160" width="160" height="70" rx="12" data-d="box" data-tone="coral"/><text x="104" y="184" data-d="title">Rollback d'abord</text><text x="104" y="200" data-d="detail">si les utilisateurs</text><text x="104" y="215" data-d="detail">souffrent</text><text x="111" y="140" data-d="label-start">tout juste déployé</text></svg></div><figcaption>Du symptôme à la cause</figcaption></figure>
<h2 id="lisez-d-abord-l-erreur">Lisez d&#39;abord l&#39;erreur</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Erreur</th>
<th>Cause habituelle</th>
<th>Où regarder</th>
</tr>
</thead>
<tbody><tr>
<td><code>400 ValidationException</code></td>
<td>Une mauvaise requête</td>
<td>Les paramètres que vous envoyez</td>
</tr>
<tr>
<td><code>403 AccessDenied</code></td>
<td>Une permission manque, ou un refus (deny)</td>
<td>IAM, politique de ressource, politique de clé KMS</td>
</tr>
<tr>
<td><code>403 SignatureDoesNotMatch</code></td>
<td>Une mauvaise clé secrète, ou une requête modifiée</td>
<td>Les identifiants, les en-têtes de l&#39;URL présignée</td>
</tr>
<tr>
<td><code>403 ExpiredToken</code></td>
<td>Des identifiants temporaires trop vieux</td>
<td>Comment l&#39;app les renouvelle</td>
</tr>
<tr>
<td><code>404 ResourceNotFoundException</code></td>
<td>Un mauvais nom, une mauvaise <strong>région</strong> ou un mauvais compte</td>
<td>La région du client</td>
</tr>
<tr>
<td><code>429</code>, <code>ThrottlingException</code></td>
<td>Trop d&#39;appels</td>
<td>Backoff, quotas</td>
</tr>
<tr>
<td><code>500</code>, <code>503</code></td>
<td>Un problème du côté du service</td>
<td>Nouvelle tentative, AWS Health Dashboard</td>
</tr>
<tr>
<td><code>502</code> d&#39;API Gateway ou d&#39;un ALB</td>
<td>Le backend a planté ou a mal répondu</td>
<td>Les logs de la fonction</td>
</tr>
<tr>
<td><code>504</code></td>
<td>Le backend est trop lent</td>
<td>La trace\xA0; le timeout de l&#39;intégration</td>
</tr>
</tbody></table>
</div>
<p>Une règle qui fait gagner des heures\xA0: <strong>une erreur qui arrive vite est souvent une permission\xA0; un timeout est souvent le réseau.</strong></p>
<h2 id="permission-ou-reseau">Permission ou réseau\xA0?</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 281" width="712" style="min-width:513px" role="img" aria-label="Une fonction Lambda ne peut pas joindre la base de données\xA0: lequel des deux\xA0?. Tout de suite: AccessDenied. Après une longue attente: timeout. IAM: rôle, politique de ressource, KMS. Réseau: groupes de sécurité, routes, NAT. L'appel échoue → Tout de suite. L'appel échoue → Après une longue attente. Tout de suite → IAM. Après une longue attente → Réseau"><defs><marker id="arrow-une-fonction-lambda-ne-peut-pas-joindre-la-base-de-donn-es-lequel-des-deux-" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 80H276" data-d="edge" marker-end="url(#arrow-une-fonction-lambda-ne-peut-pas-joindre-la-base-de-donn-es-lequel-des-deux-)"/><path d="M184 80H230V220.5H276" data-d="edge" marker-end="url(#arrow-une-fonction-lambda-ne-peut-pas-joindre-la-base-de-donn-es-lequel-des-deux-)"/><path d="M436 80H528" data-d="edge" marker-end="url(#arrow-une-fonction-lambda-ne-peut-pas-joindre-la-base-de-donn-es-lequel-des-deux-)"/><path d="M436 220.5H528" data-d="edge" marker-end="url(#arrow-une-fonction-lambda-ne-peut-pas-joindre-la-base-de-donn-es-lequel-des-deux-)"/><rect x="24" y="24" width="160" height="112" rx="12" data-d="box" data-tone="plain"/><text x="104" y="84" data-d="title">L'appel échoue</text><rect x="276" y="24" width="160" height="112" rx="12" data-d="box" data-tone="brand"/><text x="356" y="76.5" data-d="title">Tout de suite</text><text x="356" y="92.5" data-d="detail">AccessDenied</text><rect x="276" y="184" width="160" height="73" rx="12" data-d="box" data-tone="brand"/><text x="356" y="208" data-d="title">Après une longue</text><text x="356" y="226" data-d="title">attente</text><text x="356" y="242" data-d="detail">timeout</text><rect x="528" y="24" width="160" height="112" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="591" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#dd344c" d="M0 0h64v64H0z"/><path fill="#fff" d="M12 47h40V18H12zm42-30v31a1 1 0 0 1-1 1H11a1 1 0 0 1-1-1V17a1 1 0 0 1 1-1h42a1 1 0 0 1 1 1M35 39h12v-2H35zm10-4h4v-2h-4zm-10 0h6v-2h-6zm-12.5 2.5a.5.5 0 1 0 1.002-.002.5.5 0 0 0-1.002.002m3 0a2.5 2.5 0 0 1-1.5 2.288V42h-2v-2.212a2.5 2.5 0 0 1-1.5-2.288c0-1.378 1.121-2.5 2.5-2.5s2.5 1.122 2.5 2.5M16 42.995 29.995 43l.001-2H27v-2h2.997l.001-2H27v-2h2.999L30 33.005 16.005 33zm2-11.994 10.001.003.001-5.004c0-1.024-.802-1.727-1.28-2.055-.875-.6-2.548-.945-3.72-.945H23c-2.127 0-4.997 1.232-4.998 3zm-3.707 13.7a1 1 0 0 1-.293-.707L14.005 32a1 1 0 0 1 1-1H16l.002-5c.001-3.089 3.874-5 6.998-5h.002c1.565 0 3.651.473 4.852 1.295 1.385.951 2.149 2.267 2.148 3.705l-.001 5.005.999.001a1 1 0 0 1 1 1L31.995 44a1 1 0 0 1-1 1L15 44.994a1 1 0 0 1-.707-.293M47 30h2v-2h-2zm-12 0h9v-2h-9z"/></g></svg><text x="608" y="90" data-d="title">IAM</text><text x="608" y="106" data-d="detail">rôle, politique de</text><text x="608" y="121" data-d="detail">ressource, KMS</text><rect x="528" y="184" width="160" height="73" rx="12" data-d="box" data-tone="plain"/><text x="608" y="209.5" data-d="title">Réseau</text><text x="608" y="225.5" data-d="detail">groupes de sécurité,</text><text x="608" y="240.5" data-d="detail">routes, NAT</text></svg></div><figcaption>Une fonction Lambda ne peut pas joindre la base de données\xA0: lequel des deux\xA0?</figcaption></figure>
<p>Pour le réseau, suivez le chemin dans l&#39;ordre\xA0:</p>
<ol>
<li>La fonction est-elle dans le VPC, et dans les bons sous-réseaux\xA0?</li>
<li>Le <strong>groupe de sécurité</strong> de la base de données accepte-t-il celui de la fonction sur ce port\xA0? Les groupes de sécurité sont stateful\xA0: la réponse repart toute seule.</li>
<li>Les <strong>network ACL</strong> autorisent-elles les deux sens\xA0? Elles sont stateless\xA0: les ports de la réponse doivent donc être ouverts aussi.</li>
<li>Pour Internet\xA0: y a-t-il une route vers une <strong>NAT gateway</strong>\xA0?</li>
</ol>
<p>Les <strong>VPC Flow Logs</strong> montrent si des paquets ont été acceptés ou rejetés, et <strong>Reachability Analyzer</strong> vous dit ce qui bloque un chemin.</p>
<h2 id="lambda">Lambda</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptôme</th>
<th>Cause et remède</th>
</tr>
</thead>
<tbody><tr>
<td><code>Task timed out after 3.00 seconds</code></td>
<td>Le timeout par défaut est court\xA0; trouvez l&#39;appel lent, puis augmentez-le</td>
</tr>
<tr>
<td><code>Runtime exited … signal: killed</code></td>
<td>Plus assez de mémoire\xA0: augmentez-la</td>
</tr>
<tr>
<td><code>Unable to import module</code></td>
<td>Une librairie manque, ou a été construite pour un autre système ou processeur</td>
</tr>
<tr>
<td><code>429 TooManyRequestsException</code></td>
<td>La limite de concurrence est atteinte</td>
</tr>
<tr>
<td>Aucun log</td>
<td>Le rôle ne peut pas écrire dans CloudWatch Logs, ou la fonction n&#39;a jamais été invoquée</td>
</tr>
<tr>
<td>Elle s&#39;exécute, mais personne ne reçoit le résultat</td>
<td>Un appel asynchrone a échoué\xA0: regardez la DLQ ou la destination</td>
</tr>
</tbody></table>
</div>
<h2 id="les-evenements-qui-disparaissent">Les événements qui disparaissent</h2>
<p>Dans une app pilotée par les événements, aucune erreur ne s&#39;affiche à l&#39;écran. Parcourez la chaîne, et trouvez la dernière étape qui a marché\xA0:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 290" width="964" style="min-width:694px" role="img" aria-label="Où l'événement s'est-il arrêté\xA0?. Source: a-t-il été envoyé\xA0?. Règle ou filtre: correspond-il\xA0?. File: âge, messages en cours. Fonction: invoquée\xA0? erreurs\xA0?. Dead-letter queue: regardez ici. Source → Règle ou filtre. Règle ou filtre → File. File → Fonction. File → Dead-letter queue"><defs><marker id="arrow-o-l-v-nement-s-est-il-arr-t-" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 72.5H276" data-d="edge" marker-end="url(#arrow-o-l-v-nement-s-est-il-arr-t-)"/><path d="M436 72.5H528" data-d="edge" marker-end="url(#arrow-o-l-v-nement-s-est-il-arr-t-)"/><path d="M688 72.5H780" data-d="edge" marker-end="url(#arrow-o-l-v-nement-s-est-il-arr-t-)"/><path d="M608 121V169" data-d="edge" marker-end="url(#arrow-o-l-v-nement-s-est-il-arr-t-)"/><rect x="24" y="24" width="160" height="97" rx="12" data-d="box" data-tone="plain"/><text x="104" y="69" data-d="title">Source</text><text x="104" y="85" data-d="detail">a-t-il été envoyé ?</text><rect x="276" y="24" width="160" height="97" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="339" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#e7157b" d="M0 0h64v64H0z"/><path fill="#fff" d="M43.262 52c-1.566 0-2.84-1.264-2.84-2.818s1.274-2.818 2.84-2.818 2.839 1.264 2.839 2.818S44.827 52 43.26 52m-6.718-13H28.4l-4.072-7 4.072-7h8.144l4.072 7zM22.746 17.636c-1.566 0-2.84-1.264-2.84-2.818S21.18 12 22.746 12s2.84 1.264 2.84 2.818-1.275 2.818-2.84 2.818m20.516 26.728c-.542 0-1.055.109-1.543.272l-3.103-5.198 4.036-6.938c.18-.31.18-.69 0-1l-4.654-8c-.18-.31-.512-.5-.873-.5h-8.324l-2.777-4.651c.963-.881 1.576-2.132 1.576-3.531 0-2.656-2.177-4.818-4.854-4.818s-4.855 2.162-4.855 4.818c0 2.657 2.177 4.818 4.855 4.818.542 0 1.055-.109 1.542-.272l2.566 4.295-4.561 7.841c-.18.31-.18.69 0 1l4.653 8c.18.31.512.5.873.5h9.306c.026 0 .05-.008.075-.01l2.783 4.661c-.962.881-1.575 2.132-1.575 3.531 0 2.656 2.177 4.818 4.854 4.818s4.854-2.162 4.854-4.818c0-2.657-2.177-4.818-4.854-4.818m4.672-18.728c-1.566 0-2.84-1.264-2.84-2.818S46.367 20 47.933 20c1.564 0 2.839 1.264 2.839 2.818s-1.275 2.818-2.84 2.818m3.045.903c1.094-.884 1.809-2.214 1.809-3.721 0-2.656-2.177-4.818-4.854-4.818a4.8 4.8 0 0 0-1.8.353l-2.73-3.921c-.189-.27-.499-.432-.83-.432h-9.067v2h8.54l2.41 3.466a4.78 4.78 0 0 0-1.379 3.352c0 2.657 2.178 4.818 4.856 4.818.434 0 .848-.075 1.25-.182L51.83 32l-3.85 6.616 1.746 1 4.139-7.116c.18-.31.18-.69 0-1zM17.71 43.636c-1.566 0-2.84-1.264-2.84-2.818S16.142 38 17.708 38c1.564 0 2.839 1.264 2.839 2.818s-1.275 2.818-2.84 2.818m2.913 1.011c1.17-.88 1.94-2.261 1.94-3.829 0-2.656-2.177-4.818-4.854-4.818-.7 0-1.364.155-1.965.421L13.17 32l4.472-7.689-1.745-1-4.763 8.189c-.18.31-.18.69 0 1l2.974 5.114c-.771.854-1.256 1.969-1.256 3.204 0 2.657 2.178 4.818 4.855 4.818.368 0 .723-.048 1.066-.125l2.821 4.057c.189.27.498.432.83.432h9.067v-2h-8.537z"/></g></svg><text x="356" y="90" data-d="title">Règle ou filtre</text><text x="356" y="106" data-d="detail">correspond-il ?</text><rect x="528" y="24" width="160" height="97" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="591" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#e7157b" d="M0 0h64v64H0z"/><path fill="#fff" d="m23.847 35.514 1.999-2.95a.98.98 0 0 0 .002-1.096l-2-2.976-1.665 1.092.96 1.429h-3.127v1.975h3.136l-.967 1.427zm17.996-.002 2-2.964a.98.98 0 0 0 0-1.096l-2-2.962-1.664 1.095.964 1.429h-3.131v1.975h3.13l-.963 1.427zM28.494 32c0 1.485-.232 2.896-.667 4.154a13.4 13.4 0 0 1 4.188-.654c1.44 0 2.879.218 4.188.654-.434-1.258-.667-2.669-.667-4.154 0-1.483.233-2.894.667-4.152-2.62.872-5.755.872-8.376 0 .435 1.258.667 2.669.667 4.152m-4.19 7.62a.98.98 0 0 1 0-1.397c1.372-1.356 2.19-3.682 2.19-6.223 0-2.539-.818-4.865-2.19-6.221a.98.98 0 0 1 0-1.397 1.007 1.007 0 0 1 1.413 0c2.942 2.907 9.654 2.907 12.597 0a1.007 1.007 0 0 1 1.414 0 .98.98 0 0 1 0 1.397c-1.373 1.356-2.193 3.682-2.193 6.221s.82 4.867 2.193 6.223a.98.98 0 0 1 0 1.397 1 1 0 0 1-.707.29 1 1 0 0 1-.707-.29c-2.943-2.907-9.655-2.907-12.597 0a1.007 1.007 0 0 1-1.414 0m26.969-9.357a2.5 2.5 0 0 0-1.764-.722 2.5 2.5 0 0 0-1.763.722 2.43 2.43 0 0 0-.731 1.741c0 .66.26 1.278.73 1.743a2.52 2.52 0 0 0 3.528 0 2.446 2.446 0 0 0 0-3.484m1.413 4.88a4.5 4.5 0 0 1-3.177 1.3 4.5 4.5 0 0 1-3.177-1.3 4.38 4.38 0 0 1-1.317-3.139c0-1.185.468-2.3 1.317-3.139a4.5 4.5 0 0 1 3.177-1.3c1.2 0 2.329.462 3.177 1.301a4.406 4.406 0 0 1 0 6.277M16.254 30.28a2.5 2.5 0 0 0-1.762-.721c-.667 0-1.293.256-1.765.72a2.447 2.447 0 0 0 0 3.486c.942.929 2.586.93 3.527 0a2.447 2.447 0 0 0 0-3.485m1.414 4.881a4.5 4.5 0 0 1-3.176 1.3 4.5 4.5 0 0 1-3.178-1.3 4.407 4.407 0 0 1 0-6.278 4.5 4.5 0 0 1 3.178-1.3c1.2 0 2.328.462 3.176 1.3a4.407 4.407 0 0 1 0 6.278m25.763 8.175c-6.329 6.253-16.627 6.253-22.956 0-1.634-1.614-2.651-3.275-3.513-5.732l-1.89.647c.968 2.762 2.125 4.64 3.99 6.481C22.616 48.245 27.284 50 31.952 50c4.67 0 9.338-1.755 12.892-5.268 1.989-1.964 3.22-3.904 4.111-6.485l-1.891-.64c-.788 2.279-1.874 3.991-3.633 5.729M16.96 26.399l-1.887-.649c.96-2.728 2.153-4.667 3.993-6.484 7.105-7.021 18.667-7.021 25.772 0 1.943 1.919 3.211 3.919 4.114 6.484l-1.887.649c-.81-2.3-1.899-4.016-3.64-5.737-6.327-6.25-16.62-6.25-22.946 0-1.633 1.614-2.653 3.277-3.519 5.737"/></g></svg><text x="608" y="90" data-d="title">File</text><text x="608" y="106" data-d="detail">âge, messages en cours</text><rect x="780" y="24" width="160" height="97" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="843" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="860" y="90" data-d="title">Fonction</text><text x="860" y="106" data-d="detail">invoquée ? erreurs ?</text><rect x="528" y="169" width="160" height="97" rx="12" data-d="box" data-tone="coral"/><svg data-d="icon" x="591" y="180" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#e7157b" d="M0 0h64v64H0z"/><path fill="#fff" d="m23.847 35.514 1.999-2.95a.98.98 0 0 0 .002-1.096l-2-2.976-1.665 1.092.96 1.429h-3.127v1.975h3.136l-.967 1.427zm17.996-.002 2-2.964a.98.98 0 0 0 0-1.096l-2-2.962-1.664 1.095.964 1.429h-3.131v1.975h3.13l-.963 1.427zM28.494 32c0 1.485-.232 2.896-.667 4.154a13.4 13.4 0 0 1 4.188-.654c1.44 0 2.879.218 4.188.654-.434-1.258-.667-2.669-.667-4.154 0-1.483.233-2.894.667-4.152-2.62.872-5.755.872-8.376 0 .435 1.258.667 2.669.667 4.152m-4.19 7.62a.98.98 0 0 1 0-1.397c1.372-1.356 2.19-3.682 2.19-6.223 0-2.539-.818-4.865-2.19-6.221a.98.98 0 0 1 0-1.397 1.007 1.007 0 0 1 1.413 0c2.942 2.907 9.654 2.907 12.597 0a1.007 1.007 0 0 1 1.414 0 .98.98 0 0 1 0 1.397c-1.373 1.356-2.193 3.682-2.193 6.221s.82 4.867 2.193 6.223a.98.98 0 0 1 0 1.397 1 1 0 0 1-.707.29 1 1 0 0 1-.707-.29c-2.943-2.907-9.655-2.907-12.597 0a1.007 1.007 0 0 1-1.414 0m26.969-9.357a2.5 2.5 0 0 0-1.764-.722 2.5 2.5 0 0 0-1.763.722 2.43 2.43 0 0 0-.731 1.741c0 .66.26 1.278.73 1.743a2.52 2.52 0 0 0 3.528 0 2.446 2.446 0 0 0 0-3.484m1.413 4.88a4.5 4.5 0 0 1-3.177 1.3 4.5 4.5 0 0 1-3.177-1.3 4.38 4.38 0 0 1-1.317-3.139c0-1.185.468-2.3 1.317-3.139a4.5 4.5 0 0 1 3.177-1.3c1.2 0 2.329.462 3.177 1.301a4.406 4.406 0 0 1 0 6.277M16.254 30.28a2.5 2.5 0 0 0-1.762-.721c-.667 0-1.293.256-1.765.72a2.447 2.447 0 0 0 0 3.486c.942.929 2.586.93 3.527 0a2.447 2.447 0 0 0 0-3.485m1.414 4.881a4.5 4.5 0 0 1-3.176 1.3 4.5 4.5 0 0 1-3.178-1.3 4.407 4.407 0 0 1 0-6.278 4.5 4.5 0 0 1 3.178-1.3c1.2 0 2.328.462 3.176 1.3a4.407 4.407 0 0 1 0 6.278m25.763 8.175c-6.329 6.253-16.627 6.253-22.956 0-1.634-1.614-2.651-3.275-3.513-5.732l-1.89.647c.968 2.762 2.125 4.64 3.99 6.481C22.616 48.245 27.284 50 31.952 50c4.67 0 9.338-1.755 12.892-5.268 1.989-1.964 3.22-3.904 4.111-6.485l-1.891-.64c-.788 2.279-1.874 3.991-3.633 5.729M16.96 26.399l-1.887-.649c.96-2.728 2.153-4.667 3.993-6.484 7.105-7.021 18.667-7.021 25.772 0 1.943 1.919 3.211 3.919 4.114 6.484l-1.887.649c-.81-2.3-1.899-4.016-3.64-5.737-6.327-6.25-16.62-6.25-22.946 0-1.633 1.614-2.653 3.277-3.519 5.737"/></g></svg><text x="608" y="235" data-d="title">Dead-letter queue</text><text x="608" y="251" data-d="detail">regardez ici</text></svg></div><figcaption>Où l'événement s'est-il arrêté\xA0?</figcaption></figure>
<ul>
<li><code>MatchedEvents</code> ou <code>Invocations</code> à zéro sur EventBridge → le motif ne correspond pas. Testez-le dans la console\xA0: il est sensible à la casse.</li>
<li><code>FailedInvocations</code> au-dessus de zéro → la politique de ressource de la cible n&#39;autorise pas EventBridge.</li>
<li>Des messages reviennent encore et encore → le délai de visibilité est trop court, ou le worker ne les supprime pas.</li>
<li>Une file chiffrée ne reçoit rien de SNS ou de S3 → la politique de la clé KMS doit autoriser ce service.</li>
</ul>
<h2 id="les-deploiements-rates">Les déploiements ratés</h2>
<ul>
<li><strong>CloudFormation</strong>\xA0: lisez les événements depuis le plus ancien, et trouvez le premier <code>FAILED</code>. Activez «\xA0preserve successfully provisioned resources\xA0» (garder les ressources déjà créées) pour regarder avant le rollback.</li>
<li><strong>CodeDeploy sur EC2</strong>\xA0: l&#39;agent ne tourne pas, ou le script d&#39;un hook a échoué. Ses logs sont dans <code>/opt/codedeploy-agent/deployment-root/</code>.</li>
<li><strong>CodeBuild</strong>\xA0: ouvrez la phase qui a échoué. «\xA0Ça marche sur ma machine\xA0» veut souvent dire une autre version du runtime.</li>
<li><strong>ECS</strong>\xA0: lisez la raison de l&#39;arrêt de la tâche (<strong>stopped reason</strong>). <code>CannotPullContainerError</code> concerne l&#39;image ou le réseau\xA0; <code>OutOfMemoryError</code> ou le code de sortie <code>137</code>, la mémoire\xA0; «\xA0failed ELB health checks\xA0» veut souvent dire que l&#39;app démarre trop lentement\xA0: donnez un <strong>délai de grâce</strong> au health check.</li>
<li><strong>API Gateway</strong>\xA0: le changement n&#39;a jamais été déployé sur le stage.</li>
</ul>
<p>Après un déploiement, lancez un <strong>smoke test</strong>\xA0: quelques appels qui prouvent que le parcours principal marche.</p>
<h2 id="les-health-checks">Les health checks</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Vérification</th>
<th>Question</th>
<th>En cas d&#39;échec</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Liveness</strong></td>
<td>Le processus est-il vivant\xA0?</td>
<td>Le redémarrer</td>
</tr>
<tr>
<td><strong>Readiness</strong></td>
<td>Peut-il traiter des requêtes maintenant\xA0?</td>
<td>Ne plus lui envoyer de trafic pendant un moment</td>
</tr>
<tr>
<td><strong>Approfondie</strong> (deep)</td>
<td>La base de données et les autres services marchent-ils\xA0?</td>
<td>Alerter quelqu&#39;un</td>
</tr>
</tbody></table>
</div>
<p>Gardez la première très légère. Si le health check d&#39;un load balancer teste la base de données, un seul problème de base lui fait retirer <strong>tous</strong> les serveurs, et un petit problème devient une panne totale.</p>
<h2 id="les-outils-qui-aident">Les outils qui aident</h2>
<ul>
<li><strong>CloudWatch Logs Insights</strong>\xA0: chercher dans plusieurs groupes de logs.</li>
<li><strong>X-Ray</strong>\xA0: quel appel est lent ou échoue.</li>
<li><strong>CloudTrail</strong>\xA0: qui a changé quoi, et quand.</li>
<li><strong>AWS Health Dashboard</strong>\xA0: est-ce que ça vient d&#39;AWS\xA0?</li>
<li><strong>Les assistants IA</strong> peuvent lire une erreur et des logs, et proposer des causes. Vérifiez chaque idée avec les données avant de changer la production.</li>
</ul>
<h2 id="a-l-examen">À l&#39;examen</h2>
<ul>
<li>«\xA0Depuis que la fonction est dans un VPC, les appels à une API externe finissent en timeout\xA0» → pas de NAT gateway.</li>
<li>«\xA0<code>AccessDenied</code> sur un objet chiffré, alors que S3 est autorisé\xA0» → il manque <code>kms:Decrypt</code>.</li>
<li>«\xA0<code>504</code> après 29 secondes\xA0» → rendez le travail asynchrone.</li>
<li>«\xA0Les nouvelles tâches sont arrêtées avant d&#39;être prêtes\xA0» → un délai de grâce.</li>
<li>«\xA0Les utilisateurs souffrent depuis la dernière version\xA0» → rollback d&#39;abord, enquête ensuite.</li>
</ul>
`,headings:[{id:`lisez-d-abord-l-erreur`,text:`Lisez d'abord l'erreur`},{id:`permission-ou-reseau`,text:`Permission ou réseau\xA0?`},{id:`lambda`,text:`Lambda`},{id:`les-evenements-qui-disparaissent`,text:`Les événements qui disparaissent`},{id:`les-deploiements-rates`,text:`Les déploiements ratés`},{id:`les-health-checks`,text:`Les health checks`},{id:`les-outils-qui-aident`,text:`Les outils qui aident`},{id:`a-l-examen`,text:`À l'examen`}],parents:[],related:[{title:`Le tracing avec AWS X-Ray\xA0: trouver l'appel lent`,description:`Suivre une requête à travers API Gateway, Lambda et DynamoDB avec AWS X-Ray\xA0: segments et sous-segments, annotations et métadonnées, échantillonnage, trace map, OpenTelemetry, et que faire quand des traces manquent.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-x-ray-tracing/`},{title:`Les conteneurs sur AWS\xA0: ECR, ECS, Fargate et EKS pour les développeurs`,description:`Construire une image, la stocker dans Amazon ECR et l'exécuter sur ECS ou EKS\xA0: définitions de tâche, services, rôles de tâche, Fargate ou EC2, health checks, rolling updates et tags d'image, avec des schémas.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/containers-on-aws/`},{title:`Optimiser AWS Lambda\xA0: mémoire, concurrence et cold starts`,description:`Rendre des fonctions AWS Lambda plus rapides et moins chères\xA0: choisir la mémoire à partir de mesures, calculer la concurrence, utiliser la concurrence réservée et provisionnée, réduire les cold starts avec SnapStart, et réutiliser les connexions.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/tuning-aws-lambda/`},{title:`Stratégies de déploiement sur AWS\xA0: blue/green, canary et alias Lambda`,description:`Comparer les déploiements all-at-once, rolling, immutable, blue/green, canary et linear, répartir le trafic entre des versions Lambda avec un alias, choisir sur ECS et Elastic Beanstalk, et revenir vite en arrière.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-deployment-strategies/`}],relatedPages:[]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/troubleshooting-aws-applications/`,stepNumber:58,stepCount:67,stageNumber:10,stageTitle:`Dépannage et optimisation`,previous:{href:`/fr/learning-paths/aws-developer-associate/aws-x-ray-tracing/`,title:`Le tracing avec AWS X-Ray\xA0: trouver l'appel lent`},next:{href:`/fr/learning-paths/aws-developer-associate/tuning-aws-lambda/`,title:`Optimiser AWS Lambda\xA0: mémoire, concurrence et cold starts`}}]})})}));