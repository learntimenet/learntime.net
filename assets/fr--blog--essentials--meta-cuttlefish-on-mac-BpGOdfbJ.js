import{j as e,t}from"./LoaderHider-BvKMzJAP.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C9r6rQ2R.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Comment Meta fait tourner l'émulateur Android Cuttlefish nativement sur les Mac Apple Silicon`,description:`Cuttlefish, l'appareil virtuel haute fidélité d'Android, ne tournait que sous Linux, alors que la plupart des développeurs d'applications utilisent des Mac. Ce qu'est Cuttlefish, comment les appareils virtuels tournent sur QEMU avec KVM ou le Hypervisor framework d'Apple, et ce que Meta a changé pour le porter sur macOS.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/meta-cuttlefish-on-mac/`,html:`<p>Les développeurs Android testent sur des appareils virtuels toute la journée. La plupart utilisent l&#39;Android Emulator, mais les équipes plateforme d&#39;Android utilisent aussi <strong>Cuttlefish</strong>, un appareil virtuel qui se comporte beaucoup plus comme un vrai téléphone. Le problème : Cuttlefish ne tournait que sous Linux, alors que beaucoup de développeurs d&#39;applications, y compris chez Meta, travaillent sur des Mac Apple Silicon. En novembre 2026, le blog engineering de Meta a expliqué comment ses équipes Reality Labs ont porté Cuttlefish sur macOS.</p>
<h2 id="deux-types-d-appareils-virtuels-android">Deux types d&#39;appareils virtuels Android</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Appareil virtuel</th>
<th>Conçu pour</th>
<th>Point fort</th>
</tr>
</thead>
<tbody><tr>
<td>Android Emulator (Goldfish)</td>
<td>Développeurs d&#39;applications</td>
<td>Rapide, simple, tourne sur Mac, Windows, Linux</td>
</tr>
<tr>
<td>Cuttlefish</td>
<td>Équipes plateforme et constructeurs</td>
<td>Proche du vrai matériel, scriptable, fait tourner de nombreux appareils sur des serveurs</td>
</tr>
</tbody></table>
</div>
<p>Utiliser les deux, c&#39;est avoir deux jeux d&#39;outils, deux jeux de scripts, et des bugs qui apparaissent sur l&#39;un et pas sur l&#39;autre. Meta voulait l&#39;appareil haute fidélité sur les machines que ses développeurs utilisent vraiment.</p>
<h2 id="comment-tourne-un-appareil-virtuel">Comment tourne un appareil virtuel</h2>
<p>Cuttlefish fait tourner Android dans <strong>QEMU</strong>, un émulateur de machine, avec l&#39;aide de l&#39;<strong>hyperviseur</strong> du système d&#39;exploitation, pour que le code de l&#39;invité s&#39;exécute directement sur le CPU au lieu d&#39;être lentement traduit :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Android (invité) ── périphériques virtuels : disque, réseau, écran, saisie</span></span>
<span class="line"><span>       │</span></span>
<span class="line"><span>     QEMU ── backends des périphériques (vhost-user)</span></span>
<span class="line"><span>       │</span></span>
<span class="line"><span>  Hyperviseur ── KVM sous Linux, Hypervisor.framework (HVF) sous macOS</span></span>
<span class="line"><span>       │</span></span>
<span class="line"><span>   Matériel ── CPU ARM sur Apple Silicon</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les Mac Apple Silicon ont des CPU ARM, comme la plupart des téléphones, donc un invité Android ARM peut tourner à une vitesse proche du natif grâce à Hypervisor.framework d&#39;Apple, l&#39;équivalent macOS de KVM sous Linux.</p>
<p><strong>vhost-user</strong> permet de faire tourner le backend d&#39;un périphérique virtuel, comme le réseau ou le disque, dans un processus séparé qui partage la mémoire avec QEMU, au lieu de le faire tourner dans QEMU lui-même. Cuttlefish s&#39;appuie dessus.</p>
<h2 id="ce-qui-ne-marchait-pas-sur-macos">Ce qui ne marchait pas sur macOS</h2>
<p>D&#39;après l&#39;article de Meta, trois hypothèses ne tenaient pas sur un Mac :</p>
<ol>
<li><strong>vhost-user était réservé à Linux</strong> dans le build, donc les backends des périphériques ne pouvaient pas passer la main à QEMU.</li>
<li><strong>L&#39;hyperviseur d&#39;Apple a des limites de ressources</strong> que QEMU n&#39;attendait pas.</li>
<li><strong>L&#39;affichage, le build et la signature du code</strong> pour macOS n&#39;existaient pas.</li>
</ol>
<h2 id="ce-que-meta-a-change">Ce que Meta a changé</h2>
<ul>
<li>Assoupli les restrictions du build pour que les <strong>composants vhost-user compilent sur macOS</strong>.</li>
<li>Lancé QEMU avec <strong>Hypervisor.framework au lieu de KVM</strong>.</li>
<li>Ajouté la prise en charge du <strong>format de pixels BGRA</strong> pour que l&#39;écran s&#39;affiche avec les bonnes couleurs.</li>
<li>Transformé les <strong>clics de souris en saisie tactile</strong>.</li>
<li>Construit un <strong>affichage Cocoa natif</strong>, la boîte à outils de fenêtres de macOS.</li>
<li>Mis en place des builds macOS avec l&#39;<strong>entitlement JIT</strong>, la signature du code et la notarisation, que macOS exige pour les applications qui exécutent du code généré à l&#39;exécution.</li>
</ul>
<p>Résultat : les développeurs de Meta font tourner le même appareil virtuel haute fidélité sur leurs Mac, et Meta le partage avec les développeurs externes qui créent des applications pour son écosystème.</p>
<h2 id="pourquoi-c-est-une-bonne-approche">Pourquoi c&#39;est une bonne approche</h2>
<p>Porter un outil là où les développeurs travaillent, au lieu de leur demander de changer de machine, est rentable quand :</p>
<ul>
<li>L&#39;<strong>écart entre les appareils de test et les vrais appareils</strong> provoque des bugs qui n&#39;apparaissent que tard.</li>
<li>Deux outils pour la même tâche signifient une <strong>double maintenance</strong>.</li>
<li>Les plateformes sont <strong>assez proches</strong>, ici ARM sur ARM, pour que le portage tourne vite.</li>
</ul>
<h2 id="a-retenir">À retenir</h2>
<ol>
<li>Cuttlefish est l&#39;appareil virtuel haute fidélité d&#39;Android ; jusqu&#39;ici, il fallait Linux.</li>
<li>Les appareils virtuels tournent dans QEMU, accélérés par KVM sous Linux ou par Hypervisor.framework sous macOS.</li>
<li>Apple Silicon et les téléphones Android partagent l&#39;architecture ARM, donc l&#39;invité tourne à une vitesse proche du natif.</li>
<li>Le portage de Meta a demandé vhost-user sur macOS, la gestion des limites de l&#39;hyperviseur, un affichage natif, la saisie tactile et la signature.</li>
<li>Un seul appareil virtuel fidèle partout vaut mieux que deux outils qui se comportent différemment.</li>
</ol>
<h2 id="source">Source</h2>
<p>D&#39;après <a href="https://engineering.fb.com/2026/11/13/android/cuttlefish-on-mac/">Cuttlefish on Mac: Running Android&#39;s Virtual Device Framework Natively on Apple Silicon</a>, Engineering at Meta, novembre 2026. Les explications sont les nôtres.</p>
`,headings:[{id:`deux-types-d-appareils-virtuels-android`,text:`Deux types d'appareils virtuels Android`},{id:`comment-tourne-un-appareil-virtuel`,text:`Comment tourne un appareil virtuel`},{id:`ce-qui-ne-marchait-pas-sur-macos`,text:`Ce qui ne marchait pas sur macOS`},{id:`ce-que-meta-a-change`,text:`Ce que Meta a changé`},{id:`pourquoi-c-est-une-bonne-approche`,text:`Pourquoi c'est une bonne approche`},{id:`a-retenir`,text:`À retenir`},{id:`source`,text:`Source`}],parents:[],related:[{title:`Comment publier votre première app Expo sur le Google Play Store`,description:`Un guide étape par étape pour publier une app Expo React Native sur Google Play. Configurer app.json, construire un Android App Bundle avec EAS Build, créer la fiche dans la Play Console, réussir le test fermé à 12 testeurs, passer en production et publier des mises à jour.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/publish-expo-app-google-play/`},{title:`Comment Uber teste des milliers de skills d'agents IA, et ce que vous pouvez en retenir`,description:`Uber est passé d'un skill d'agent IA à plus de 5 000 en un an, utilisés un million de fois par mois. Ce qu'est un skill d'agent, pourquoi les skills ont besoin d'evals, comment Uber les mesure et les classe, et comment commencer à évaluer vos propres prompts et skills.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/uber-agent-skills-evals/`},{title:`Gitleaks expliqué\xA0: trouver les secrets dans votre dépôt Git`,description:`Comment utiliser Gitleaks pour trouver les clés d'API, tokens et mots de passe dans votre code et votre historique Git, les bloquer avec un hook pre-commit et en CI, gérer les faux positifs, et que faire quand un secret a fuité.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/gitleaks-explained/`},{title:`L'algorithme de recherche A*, expliqué pas à pas`,description:`Comment A* trouve le plus court chemin sur une grille ou une carte. Le score f = g + h, les listes ouverte et fermée, un exemple complet autour d'un mur, pourquoi l'heuristique ne doit jamais surestimer, et une implémentation Python testée.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/a-star-search-algorithm/`}],relatedPages:[]}})})}));