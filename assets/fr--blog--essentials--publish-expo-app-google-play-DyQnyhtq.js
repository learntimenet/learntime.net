import{j as e,t}from"./LoaderHider-2tAVcjwp.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-CdJxj3hM.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Comment publier votre première app Expo sur le Google Play Store`,description:`Un guide étape par étape pour publier une app Expo React Native sur Google Play. Configurer app.json, construire un Android App Bundle avec EAS Build, créer la fiche dans la Play Console, réussir le test fermé à 12 testeurs, passer en production et publier des mises à jour.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/publish-expo-app-google-play/`,html:`<p>Votre app Expo tourne sur votre téléphone avec Expo Go ou un development build, et vous voulez maintenant la mettre sur Google Play, où tout le monde peut l&#39;installer. Le processus a plus d&#39;étapes qu&#39;un déploiement web : un compte développeur, un build signé, une fiche sur le store, quelques formulaires et, pour les nouveaux comptes personnels, un test de deux semaines avec de vrais testeurs. Rien de tout cela n&#39;est difficile une fois que vous connaissez l&#39;ordre.</p>
<p>Ce guide utilise <strong>EAS</strong> (Expo Application Services) pour construire et signer l&#39;app, donc vous n&#39;avez pas besoin d&#39;Android Studio.</p>
<h2 id="ce-qu-il-vous-faut">Ce qu&#39;il vous faut</h2>
<ul>
<li>Une app Expo qui fonctionne sur Android. Testez-la d&#39;abord sur un vrai appareil.</li>
<li>Un <a href="https://expo.dev/signup">compte Expo</a> gratuit.</li>
<li>Un <strong>compte développeur Google Play</strong> : 25\xA0$ à payer une seule fois, et Google vérifie votre identité, ce qui peut prendre quelques jours. Commencez par là.</li>
<li>L&#39;URL d&#39;une <strong>politique de confidentialité</strong>. Google en demande une pour chaque app, même pour une app qui ne collecte rien. Une simple page sur votre site ou un document public suffit.</li>
<li>Des images pour le store : une icône PNG de 512×512, une image de présentation de 1024×500, et au moins deux captures d&#39;écran de téléphone.</li>
</ul>
<h2 id="compte-personnel-ou-compte-d-organisation">Compte personnel ou compte d&#39;organisation ?</h2>
<p>Quand vous créez le compte développeur, vous choisissez entre deux types :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Type de compte</th>
<th>Pour qui</th>
<th>Exigence supplémentaire</th>
</tr>
</thead>
<tbody><tr>
<td>Personnel</td>
<td>Particuliers et projets perso</td>
<td>Test fermé avec au moins 12 testeurs pendant 14 jours avant la production</td>
</tr>
<tr>
<td>Organisation</td>
<td>Entreprises, avec un numéro D-U-N-S</td>
<td>Pas d&#39;exigence de test, mais la vérification de l&#39;entreprise prend plus de temps</td>
</tr>
</tbody></table>
</div>
<p>La plupart des premières apps passent par un compte personnel. Prévoyez le test fermé : c&#39;est l&#39;étape la plus longue.</p>
<h2 id="1-configurer-app-json">1. Configurer app.json</h2>
<p>Ouvrez <code>app.json</code> (ou <code>app.config.js</code>) et vérifiez les champs Android :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "expo"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "name"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Habit Tracker"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "slug"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"habit-tracker"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "version"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"1.0.0"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "icon"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"./assets/icon.png"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "android"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "package"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"com.yourname.habittracker"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "adaptiveIcon"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        "foregroundImage"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"./assets/adaptive-icon.png"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        "backgroundColor"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"#ffffff"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      },</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "permissions"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: []</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li><strong><code>android.package</code></strong> est l&#39;identifiant permanent de l&#39;app sur Google Play. Choisissez-le avec soin : une fois qu&#39;un build est envoyé, il ne peut plus jamais changer. Utilisez le style nom de domaine inversé, en minuscules, comme <code>com.yourname.appname</code>.</li>
<li><strong><code>version</code></strong> est la version que voient les utilisateurs, comme <code>1.0.0</code>.</li>
<li><strong><code>permissions</code></strong> : une liste vide ne demande que les permissions dont vos bibliothèques ont besoin. Chaque permission en plus signifie plus de questions dans la Play Console et moins de confiance de la part des utilisateurs.</li>
</ul>
<p>Android a aussi besoin d&#39;un <strong>version code</strong>, un nombre entier qui doit augmenter à chaque envoi. Vous laisserez EAS s&#39;en occuper à l&#39;étape suivante.</p>
<h2 id="2-construire-un-android-app-bundle-avec-eas">2. Construire un Android App Bundle avec EAS</h2>
<p>Installez la CLI d&#39;EAS, connectez-vous et créez la configuration de build :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">npm</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> install</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -g</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> eas-cli</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">eas</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> login</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">eas</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> build:configure</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Cela crée <code>eas.json</code>. Faites en sorte que le profil de production augmente le version code tout seul :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "cli"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "appVersionSource"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"remote"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  },</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "build"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "preview"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "android"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: { </span><span style="color:#116329;--shiki-dark:#7EE787">"buildType"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"apk"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    },</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    "production"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: {</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      "autoIncrement"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">true</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Avec <code>appVersionSource</code> à <code>remote</code>, EAS garde le version code sur ses serveurs, et <code>autoIncrement</code> ajoute un à chaque build de production. Vous n&#39;aurez jamais l&#39;erreur « version code has already been used ».</p>
<p>Lancez maintenant le build :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">eas</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> build</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --platform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> android</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --profile</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> production</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La première fois, EAS propose de <strong>générer un keystore</strong> : répondez oui. Le keystore est la clé qui signe votre app, et EAS la conserve en sécurité sur ses serveurs. Google Play n&#39;accepte que des mises à jour signées avec la même clé, alors ne la perdez pas si un jour vous la gérez vous-même.</p>
<p>Le build tourne dans le cloud et prend de 10 à 20 minutes, parfois plus avec l&#39;offre gratuite, qui a une file d&#39;attente et une limite de builds par mois. À la fin, vous obtenez un lien vers un <strong>fichier <code>.aab</code></strong> (Android App Bundle), le format que Google Play exige pour les nouvelles apps.</p>
<h3 id="tester-d-abord-le-vrai-build">Tester d&#39;abord le vrai build</h3>
<p>Le profil <code>preview</code> ci-dessus construit un <strong><code>.apk</code></strong> que vous pouvez installer directement sur n&#39;importe quel téléphone Android :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">eas</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> build</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --platform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> android</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --profile</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> preview</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Ouvrez le lien sur votre téléphone, installez l&#39;app et testez-la comme le ferait un utilisateur. Un build de production n&#39;a pas de menu de développement et parle à votre vrai backend, donc des bugs jamais vus en développement apparaissent souvent ici.</p>
<h2 id="3-creer-l-app-dans-la-play-console">3. Créer l&#39;app dans la Play Console</h2>
<p>Dans la <a href="https://play.google.com/console">Google Play Console</a>, cliquez sur <strong>Créer une application</strong> :</p>
<ol>
<li>Saisissez le nom de l&#39;app, la langue par défaut, et choisissez <strong>Application</strong> et <strong>Gratuite</strong> (une app gratuite ne peut jamais devenir payante par la suite).</li>
<li>Acceptez les déclarations et créez-la.</li>
</ol>
<p>Le tableau de bord affiche maintenant une checklist de tâches de configuration. Google renomme ses menus de temps en temps : si une page citée plus bas a bougé, suivez cette checklist. Deux groupes comptent pour la première publication.</p>
<h3 id="fiche-play-store">Fiche Play Store</h3>
<p>Sur la page <strong>Fiche principale du Play Store</strong> (dans Présence sur le Play Store), remplissez :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Champ</th>
<th>Limite et conseils</th>
</tr>
</thead>
<tbody><tr>
<td>Nom de l&#39;app</td>
<td>30 caractères. Le nom que les gens recherchent</td>
</tr>
<tr>
<td>Description courte</td>
<td>80 caractères. Affichée en premier : dites ce que fait l&#39;app</td>
</tr>
<tr>
<td>Description complète</td>
<td>4 000 caractères. Les fonctionnalités, à qui elle s&#39;adresse, avec des mots simples</td>
</tr>
<tr>
<td>Icône de l&#39;app</td>
<td>PNG de 512×512, jusqu&#39;à 1 Mo</td>
</tr>
<tr>
<td>Image de présentation</td>
<td>1024×500, affichée en haut de votre page</td>
</tr>
<tr>
<td>Captures d&#39;écran (phone)</td>
<td>Au moins 2. Montrez les écrans principaux, du vrai contenu, pas d&#39;écrans vides</td>
</tr>
</tbody></table>
</div>
<h3 id="contenu-de-l-application">Contenu de l&#39;application</h3>
<p>Sur la page <strong>Contenu de l&#39;application</strong>, Google pose une série de questions. Répondez honnêtement à chacune, car une mauvaise réponse est une cause fréquente de refus :</p>
<ul>
<li><strong>Politique de confidentialité</strong> : l&#39;URL de votre politique.</li>
<li><strong>Accès à l&#39;application</strong> : si certaines parties de l&#39;app demandent une connexion, donnez un compte de test aux examinateurs.</li>
<li><strong>Annonces</strong> : si l&#39;app affiche de la publicité.</li>
<li><strong>Classification du contenu</strong> : un questionnaire sur la violence, le contenu créé par les utilisateurs, etc. Il donne à votre app sa classification par âge.</li>
<li><strong>Public cible</strong> : les tranches d&#39;âge. Choisir les enfants ajoute des règles supplémentaires strictes.</li>
<li><strong>Sécurité des données</strong> : quelles données l&#39;app et ses bibliothèques collectent, pourquoi, et si elles sont partagées. Vérifiez ce que collectent vos bibliothèques d&#39;analytics, de rapports de crash et de connexion, pas seulement votre propre code.</li>
</ul>
<h2 id="4-envoyer-le-premier-build-a-la-main">4. Envoyer le premier build à la main</h2>
<p>Google exige que le <strong>premier envoi</strong> d&#39;une app se fasse dans la Play Console, pas par l&#39;API. Téléchargez le <code>.aab</code> depuis la page du build sur EAS, puis :</p>
<ol>
<li>Ouvrez <strong>Tests → Tests internes</strong> et créez une release.</li>
<li>Acceptez la <strong>signature d&#39;application Play</strong> quand on vous la propose. Google signe alors l&#39;app livrée aux utilisateurs, et votre clé EAS devient la <em>clé d&#39;importation</em>. Si vous perdez un jour la clé d&#39;importation, Google peut la réinitialiser, ce qui n&#39;était pas possible autrefois.</li>
<li>Envoyez le <code>.aab</code>, ajoutez des notes de version comme « Première version », et déployez-la.</li>
<li>Dans l&#39;onglet <strong>Testeurs</strong>, ajoutez votre propre adresse e-mail dans une liste, puis ouvrez le lien d&#39;inscription sur votre téléphone.</li>
</ol>
<p>Les tests internes sont rapides, souvent quelques minutes, et vous permettent de vérifier l&#39;app installée depuis le vrai store avant que quelqu&#39;un d&#39;autre ne la voie.</p>
<h2 id="5-faire-le-test-ferme-comptes-personnels">5. Faire le test fermé (comptes personnels)</h2>
<p>Pour un compte personnel créé après novembre 2023, Google n&#39;ouvre pas la production tant que vous n&#39;avez pas fait un <strong>test fermé avec au moins 12 testeurs qui restent inscrits 14 jours d&#39;affilée</strong>. Ensuite, vous demandez l&#39;accès à la production et répondez à quelques questions sur le test.</p>
<ol>
<li>Ouvrez <strong>Tests → Tests fermés</strong>, créez un canal, et faites-y passer votre build ou envoyez-en un nouveau.</li>
<li>Ajoutez des testeurs par liste d&#39;e-mails ou par groupe Google. Il leur faut un compte Google et un téléphone Android.</li>
<li>Partagez le lien d&#39;inscription. Chaque testeur doit accepter, puis installer l&#39;app depuis Google Play.</li>
<li>Attendez 14 jours. Les testeurs doivent rester inscrits tout du long ; si quelqu&#39;un part, le compte baisse.</li>
</ol>
<p>Des conseils qui évitent de tout recommencer :</p>
<ul>
<li><strong>Invitez plus de 12 personnes</strong>, disons 15 à 20. Certaines oublieront de s&#39;inscrire ou désinstalleront l&#39;app.</li>
<li>Demandez aux testeurs d&#39;<strong>utiliser</strong> vraiment l&#39;app et d&#39;envoyer leurs retours. Google demande ce que vous avez appris et changé, et une app que personne n&#39;a ouverte peut être refusée.</li>
<li>Publiez une ou deux mises à jour pendant le test, avec les corrections des problèmes trouvés. Cela montre que le test était réel.</li>
</ul>
<h2 id="6-passer-en-production">6. Passer en production</h2>
<p>Une fois l&#39;accès à la production accordé :</p>
<ol>
<li>Ouvrez <strong>Production</strong> et créez une release avec votre dernier build.</li>
<li>Choisissez les <strong>pays</strong> où l&#39;app est disponible.</li>
<li>Rédigez les notes de version, relisez le récapitulatif et cliquez sur <strong>Envoyer pour examen</strong>.</li>
</ol>
<p>Le premier examen prend en général de quelques heures à quelques jours, parfois jusqu&#39;à une semaine. Vous recevez un e-mail quand l&#39;app est approuvée, et elle est en ligne peu après. Si elle est refusée, l&#39;e-mail indique quel règlement est en cause : corrigez, répondez dans la Console et renvoyez-la.</p>
<h2 id="publier-des-mises-a-jour">Publier des mises à jour</h2>
<p>Pour chaque nouvelle version, augmentez <code>version</code> dans <code>app.json</code> si vous voulez que les utilisateurs voient un nouveau numéro, puis lancez le build et envoyez-le :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">eas</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> build</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --platform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> android</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --profile</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> production</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">eas</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> submit</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --platform</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> android</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --latest</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>eas submit</code> envoie le dernier build sur Google Play à votre place. Il lui faut une <strong>clé de compte de service Google</strong> : créez un compte de service dans Google Cloud, donnez-lui l&#39;accès dans la Play Console sous <strong>Utilisateurs et autorisations</strong>, et indiquez à EAS sa clé JSON quand il la demande. Vous pouvez aussi continuer à envoyer le <code>.aab</code> à la main.</p>
<h3 id="corriger-le-javascript-sans-examen-du-store">Corriger le JavaScript sans examen du store</h3>
<p>Si une modification ne touche que du JavaScript, des styles ou des images, <strong>EAS Update</strong> l&#39;envoie directement aux apps installées, sans nouveau build :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">npx</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> expo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> install</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> expo-updates</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">eas</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> update</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --channel</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> production</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --message</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Fix crash on empty list"</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les utilisateurs reçoivent la correction la prochaine fois qu&#39;ils ouvrent l&#39;app. Une modification qui ajoute une bibliothèque native, une permission ou une nouvelle version du SDK Expo demande toujours un build complet et un examen du store. Servez-vous des mises à jour pour corriger, pas pour changer la nature de l&#39;app : les règles du store s&#39;appliquent toujours.</p>
<h2 id="problemes-frequents">Problèmes fréquents</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Problème</th>
<th>Ce qui s&#39;est passé</th>
<th>Solution</th>
</tr>
</thead>
<tbody><tr>
<td>« Version code has already been used »</td>
<td>Même version code qu&#39;un envoi précédent</td>
<td>Mettez <code>appVersionSource: remote</code> et <code>autoIncrement: true</code></td>
</tr>
<tr>
<td>« Package name already exists »</td>
<td>Une autre app utilise ce <code>android.package</code></td>
<td>Choisissez un nouveau nom de package unique avant le premier envoi</td>
</tr>
<tr>
<td>Envoi refusé : mauvaise clé de signature</td>
<td>Le build a été signé avec un autre keystore</td>
<td>Construisez avec le même projet EAS, ou demandez à Google de réinitialiser la clé d&#39;importation</td>
</tr>
<tr>
<td>L&#39;app plante seulement dans le build du store</td>
<td>Variables d&#39;environnement manquantes, ou code réservé au dev</td>
<td>Testez l&#39;APK <code>preview</code> ; définissez les variables dans EAS pour chaque profil</td>
</tr>
<tr>
<td>Avertissement « Target API level »</td>
<td>Google relève chaque année la version minimale d&#39;Android</td>
<td>Passez à un SDK Expo récent, qui cible un niveau accepté par Play</td>
</tr>
<tr>
<td>Accès à la production refusé après le test fermé</td>
<td>Trop peu de testeurs actifs, ou pas de vrais retours</td>
<td>Refaites le test avec des testeurs plus impliqués et publiez des corrections</td>
</tr>
</tbody></table>
</div>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Créez d&#39;abord un compte développeur Google Play : il coûte 25\xA0$ une seule fois et la vérification prend des jours.</li>
<li>Définissez un <code>android.package</code> permanent dans <code>app.json</code>, et laissez EAS gérer le version code avec <code>appVersionSource: remote</code> et <code>autoIncrement</code>.</li>
<li>Construisez un <code>.aab</code> avec <code>eas build --platform android --profile production</code>, et testez un APK <code>preview</code> sur un vrai téléphone.</li>
<li>Créez l&#39;app dans la Play Console, remplissez honnêtement la fiche du store et chaque formulaire de Contenu de l&#39;application, puis envoyez le premier build à la main en tests internes.</li>
<li>Avec un compte personnel, faites un test fermé avec au moins 12 testeurs pendant 14 jours, puis demandez l&#39;accès à la production et envoyez la release pour examen.</li>
<li>Publiez les nouvelles versions avec <code>eas build</code> et <code>eas submit</code>, et les corrections purement JavaScript avec <code>eas update</code>.</li>
</ol>
`,headings:[{id:`ce-qu-il-vous-faut`,text:`Ce qu'il vous faut`},{id:`compte-personnel-ou-compte-d-organisation`,text:`Compte personnel ou compte d'organisation ?`},{id:`1-configurer-app-json`,text:`1. Configurer app.json`},{id:`2-construire-un-android-app-bundle-avec-eas`,text:`2. Construire un Android App Bundle avec EAS`},{id:`3-creer-l-app-dans-la-play-console`,text:`3. Créer l'app dans la Play Console`},{id:`4-envoyer-le-premier-build-a-la-main`,text:`4. Envoyer le premier build à la main`},{id:`5-faire-le-test-ferme-comptes-personnels`,text:`5. Faire le test fermé (comptes personnels)`},{id:`6-passer-en-production`,text:`6. Passer en production`},{id:`publier-des-mises-a-jour`,text:`Publier des mises à jour`},{id:`problemes-frequents`,text:`Problèmes fréquents`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`Comment Uber teste des milliers de skills d'agents IA, et ce que vous pouvez en retenir`,description:`Uber est passé d'un skill d'agent IA à plus de 5 000 en un an, utilisés un million de fois par mois. Ce qu'est un skill d'agent, pourquoi les skills ont besoin d'evals, comment Uber les mesure et les classe, et comment commencer à évaluer vos propres prompts et skills.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/uber-agent-skills-evals/`},{title:`Gitleaks expliqué\xA0: trouver les secrets dans votre dépôt Git`,description:`Comment utiliser Gitleaks pour trouver les clés d'API, tokens et mots de passe dans votre code et votre historique Git, les bloquer avec un hook pre-commit et en CI, gérer les faux positifs, et que faire quand un secret a fuité.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/gitleaks-explained/`},{title:`L'algorithme de recherche A*, expliqué pas à pas`,description:`Comment A* trouve le plus court chemin sur une grille ou une carte. Le score f = g + h, les listes ouverte et fermée, un exemple complet autour d'un mur, pourquoi l'heuristique ne doit jamais surestimer, et une implémentation Python testée.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/a-star-search-algorithm/`},{title:`Les processus d'équipe à définir quand on est tech lead d'une équipe agile`,description:`Les processus courants qu'un tech lead ou un team lead devrait définir avec une équipe agile, de la Definition of Done et la revue de code aux mises en production, aux incidents et à la dette technique, avec des modèles à copier.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/team-processes-to-agree-on-as-a-tech-lead/`}],relatedPages:[]}})})}));