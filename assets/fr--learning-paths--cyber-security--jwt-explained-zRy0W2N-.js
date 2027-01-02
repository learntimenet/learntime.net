import{j as e,t}from"./LoaderHider-BeSmDfr_.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./LearningPathPage-BIGTlkhW.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`cyber-security`,name:`la cybersécurité`,description:`Une roadmap de cybersécurité pas à pas pour débutants\xA0: réseaux, Linux, scripts, chiffrement, HTTPS, authentification et contrôle d'accès, OWASP Top 10, attaques web et leurs corrections, sécurité du cloud, réponse à incident, certifications et questions d'entretien.`,keywords:`roadmap cybersécurité, apprendre la cybersécurité, cybersécurité débutant, se former à la cybersécurité, formation cybersécurité gratuite, parcours cybersécurité, devenir analyste soc, hacking éthique, sécurité web, entretien cybersécurité`,level:`Beginner`,prerequisites:`aucun prérequis. Pas besoin de savoir programmer\xA0: vous lirez un peu de code en chemin, et vous écrirez de petits scripts.`,accentClassName:`bg-red-500`,stages:[{title:`Comment les ordinateurs communiquent`,description:`La plupart des attaques passent par un réseau. Avant de repérer un trafic étrange, il faut savoir à quoi ressemble un trafic normal.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/fr/learning-paths/cyber-security/what-happens-when-you-type-a-url/`,note:`Suivez une page de la barre d'adresse jusqu'à l'écran. Chaque étape du trajet (le DNS, la connexion, le serveur) est aussi un endroit à attaquer ou à défendre.`,minutes:25,title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`,kind:`Article`},{id:`tcp-vs-udp`,href:`/blog/web/tcp-vs-udp/`,url:`/fr/learning-paths/cyber-security/tcp-vs-udp/`,note:`Paquets, adresses IP et ports. Un port ouvert est une porte d'entrée vers une machine\xA0: un travail de sécurité commence souvent par en faire la liste.`,minutes:20,title:`TCP ou UDP, la différence expliquée simplement`,kind:`Article`},{id:`how-dns-works`,href:`/blog/web/how-dns-works/`,url:`/fr/learning-paths/cyber-security/how-dns-works/`,note:`Le DNS transforme un nom en adresse. Celui qui peut modifier cette réponse peut envoyer vos visiteurs sur un faux site.`,minutes:25,title:`Comment fonctionne le DNS, expliqué étape par étape`,kind:`Article`},{id:`forward-proxy-vs-reverse-proxy`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,url:`/fr/learning-paths/cyber-security/forward-proxy-vs-reverse-proxy/`,note:`Les entreprises placent un proxy entre les utilisateurs et les serveurs pour filtrer et enregistrer le trafic. Apprenez quel côté protège chaque type de proxy.`,minutes:20,title:`Forward proxy ou reverse proxy, la différence expliquée simplement`,kind:`Article`},{id:`computer-networks-quiz`,href:`/quiz/computer-networks/`,url:`/fr/learning-paths/cyber-security/computer-networks-quiz/`,note:"Sous-réseaux, routes, NAT et `traceroute`. Relisez l'explication de chaque question ratée\xA0: ces notions reviennent dans toutes les parties suivantes.",minutes:10,title:`Quiz Réseaux informatiques`,kind:`Quiz`}]},{title:`Linux et petits scripts`,description:`Beaucoup de serveurs tournent sous Linux, et beaucoup d'outils de sécurité aussi. Prenez vos marques dans un terminal, puis laissez un script faire le travail répétitif.`,steps:[{id:`linux-command-line`,href:`/blog/cheatsheet/linux-command-line/`,url:`/fr/learning-paths/cyber-security/linux-command-line/`,note:`Lisez-le une fois, puis gardez-le ouvert. Les parties sur la recherche et le réseau sont celles qui vous serviront le plus en sécurité.`,minutes:20,title:`Aide-mémoire de la ligne de commande Linux`,kind:`Cheat sheet`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/fr/learning-paths/cyber-security/linux-playground/`,note:"Un terminal Linux dans votre navigateur, où vous ne pouvez rien casser. Ne sautez pas `Chercher dans un log`, `Protéger une clé privée` et `Trouver le visiteur le plus actif`\xA0: ce sont de petites versions de vraies tâches de sécurité.",minutes:60,title:`Bac à sable terminal Linux`,kind:`Playground`},{id:`linux-file-permissions-explained`,href:`/blog/essentials/linux-file-permissions-explained/`,url:`/fr/learning-paths/cyber-security/linux-file-permissions-explained/`,note:"Qui peut lire, modifier ou exécuter un fichier. Voyez pourquoi `chmod 777` est une mauvaise solution, et pourquoi les attaquants cherchent les fichiers `setuid`.",minutes:30,title:`Comprendre les permissions des fichiers Linux, de chmod 755 à 644`,kind:`Article`},{id:`how-ssh-works`,href:`/blog/essentials/how-ssh-works/`,url:`/fr/learning-paths/cyber-security/how-ssh-works/`,note:"La façon habituelle de se connecter à un serveur. Lisez bien la partie sur sa sécurisation\xA0: des clés uniquement, et pas de connexion directe en `root`.",minutes:30,title:`Comment fonctionne SSH, expliqué étape par étape`,kind:`Article`},{id:`python-playground`,href:`/playgrounds/python/`,url:`/fr/learning-paths/cyber-security/python-playground/`,note:"Python est un choix courant pour les scripts de sécurité. `Compter les mots` repose sur la même idée que compter les connexions échouées de chaque adresse.",minutes:60,title:`Bac à sable Python`,kind:`Playground`}]},{title:`Garder les données secrètes`,description:`Le chiffrement cache les données, et le hachage prouve qu'elles n'ont pas changé. Les confondre est à l'origine de nombreuses fuites de mots de passe.`,steps:[{id:`hashing-vs-encryption-vs-encoding`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,url:`/fr/learning-paths/cyber-security/hashing-vs-encryption-vs-encoding/`,note:`Trois mots que l'on confond souvent. Base64 ne protège rien, et un mot de passe doit être haché, jamais chiffré.`,minutes:25,title:`Hachage, chiffrement et encodage expliqués simplement`,kind:`Article`},{id:`how-https-works`,href:`/blog/web/how-https-works/`,url:`/fr/learning-paths/cyber-security/how-https-works/`,note:`Voyez comment un navigateur et un serveur se mettent d'accord sur une clé secrète devant tout le monde, et ce qu'un certificat prouve vraiment.`,minutes:30,title:`Comment fonctionne HTTPS et son handshake TLS`,kind:`Article`},{id:`aws-encryption-and-secrets`,href:`/blog/aws/aws-encryption-and-secrets/`,url:`/fr/learning-paths/cyber-security/aws-encryption-and-secrets/`,note:`Les mêmes idées à l'œuvre dans un vrai cloud\xA0: des clés que vous ne voyez jamais, des données chiffrées sur le disque, et un endroit sûr pour les mots de passe.`,minutes:35,title:`Chiffrement et secrets sur AWS\xA0: KMS, chiffrement d'enveloppe et Secrets Manager`,kind:`Article`}]},{title:`Connexions et droits d'accès`,description:`Voler un mot de passe est souvent plus facile que de forcer un serveur. Apprenez comment une application vérifie qui vous êtes, puis ce que vous avez le droit de faire.`,steps:[{id:`authentication-patterns`,href:`/blog/web/authentication-patterns/`,url:`/fr/learning-paths/cyber-security/authentication-patterns/`,note:`Cookies, jetons, clés d'API, seconds facteurs et passkeys. Pour chacun, demandez-vous ce qui se passe si quelqu'un le vole.`,minutes:30,title:`7 méthodes d'authentification que tout développeur devrait connaître`,kind:`Article`},{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/fr/learning-paths/cyber-security/jwt-explained/`,note:`Tout le monde peut lire un JWT\xA0; seule la signature empêche de le modifier. Les erreurs courantes, à la fin, sont de vrais bugs que les testeurs recherchent.`,minutes:30,title:`JWT expliqué, son fonctionnement et quand s'en passer`,kind:`Article`},{id:`oauth2-and-openid-connect-explained`,href:`/blog/web/oauth2-and-openid-connect-explained/`,url:`/fr/learning-paths/cyber-security/oauth2-and-openid-connect-explained/`,note:`Ce qui se passe derrière «\xA0Se connecter avec Google\xA0», et pourquoi l'application ne voit jamais votre mot de passe.`,minutes:35,title:`OAuth 2.0 et OpenID Connect expliqués, avec le flux authorization code et PKCE`,kind:`Article`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/fr/learning-paths/cyber-security/aws-iam-explained/`,note:`Donnez à chaque personne et à chaque programme seulement les droits nécessaires. Dans le cloud, une seule règle trop large peut tout ouvrir.`,minutes:35,title:`AWS IAM expliqué\xA0: utilisateurs, rôles et politiques pour les développeurs`,kind:`Article`}]},{title:`Les attaques web et leurs corrections`,description:`Apprenez chaque attaque avec sa correction. Ne testez que des systèmes qui vous appartiennent, ou pour lesquels vous avez une autorisation écrite\xA0: sans elle, même un scan sans danger peut être illégal.`,steps:[{id:`the-owasp-top-10-explained-with-examples`,href:`#coming-soon-l-owasp-top-10-expliqu-avec-des-exemples`,url:`/fr/learning-paths/cyber-security/the-owasp-top-10-explained-with-examples/`,note:`La liste la plus connue des risques de sécurité web. Elle vous donne la carte, et les mots qu'emploient les équipes de sécurité.`,minutes:45,title:`L'OWASP Top 10 expliqué avec des exemples`,kind:`Coming soon`,comingSoon:!0},{id:`sql-injection-and-prepared-statements`,href:`#coming-soon-injection-sql-et-requ-tes-pr-par-es`,url:`/fr/learning-paths/cyber-security/sql-injection-and-prepared-statements/`,note:`Un champ de connexion qui répond avec toute la table des utilisateurs. Voyez comment cela arrive, et la seule habitude à prendre pour l'éviter.`,minutes:30,title:`Injection SQL et requêtes préparées`,kind:`Coming soon`,comingSoon:!0},{id:`xss-and-csrf-explained-two-attacks-on-your-visitors`,href:`#coming-soon-xss-et-csrf-expliqu-s-deux-attaques-contre-vos-visiteurs`,url:`/fr/learning-paths/cyber-security/xss-and-csrf-explained-two-attacks-on-your-visitors/`,note:`L'une exécute le code de l'attaquant dans votre page. L'autre envoie une requête au nom de votre visiteur. Elles demandent des défenses différentes.`,minutes:40,title:`XSS et CSRF expliqués\xA0: deux attaques contre vos visiteurs`,kind:`Coming soon`,comingSoon:!0},{id:`cors-explained`,href:`/blog/web/cors-explained/`,url:`/fr/learning-paths/cyber-security/cors-explained/`,note:`Le navigateur empêche un site de lire les réponses d'un autre. Lisez bien la partie sur ce que CORS ne fait pas\xA0: beaucoup de gens pensent qu'il protège le serveur.`,minutes:25,title:`Pourquoi CORS bloque votre fetch et comment le corriger`,kind:`Article`},{id:`cyber-security-quiz`,href:`/quiz/cyber-security/`,url:`/fr/learning-paths/cyber-security/cyber-security-quiz/`,note:`Liens de phishing, requêtes dangereuses, clé divulguée, rançongiciel. Dites pourquoi chaque mauvaise réponse est fausse avant de lire l'explication.`,minutes:10,title:`Quiz Cybersécurité`,kind:`Quiz`},{id:`build-a-home-security-lab-practice-attacks-safely-and-legally`,href:`#coming-soon-cr-er-un-labo-de-s-curit-chez-soi-s-exercer-aux-attaques-sans-danger-et-en-toute-l-galit-`,url:`/fr/learning-paths/cyber-security/build-a-home-security-lab-practice-attacks-safely-and-legally/`,note:`Lancez une application vulnérable exprès, sur un réseau coupé du reste. Vous pouvez l'attaquer autant que vous voulez, puis la corriger.`,minutes:90,title:`Créer un labo de sécurité chez soi\xA0: s'exercer aux attaques sans danger et en toute légalité`,kind:`Coming soon`,comingSoon:!0}]},{title:`Protéger, détecter, réagir`,description:`Aucune défense n'arrête tout. Une bonne équipe complique les attaques, les remarque tôt, et sait quoi faire le jour où cela tourne mal.`,steps:[{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/fr/learning-paths/cyber-security/rate-limiter/`,note:`Un programme peut essayer des milliers de mots de passe par minute. Une limite par compte et par adresse le ralentit beaucoup.`,minutes:40,title:`Concevoir un rate limiter pour une API`,kind:`Article`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/fr/learning-paths/cyber-security/git-playground/`,note:`Travailler en sécurité, c'est aussi lire le code des autres et son historique. Apprenez ici les commits et les branches, avant l'étape suivante.`,minutes:45,title:`Bac à sable Git`,kind:`Playground`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/fr/learning-paths/cyber-security/gitleaks-explained/`,note:`Trouvez les mots de passe et les clés oubliés dans un dépôt Git, y compris dans les anciens commits. Si vous en trouvez une, remplacez d'abord la clé, puis faites le ménage.`,minutes:25,title:`Gitleaks expliqué\xA0: trouver les secrets dans votre dépôt Git`,kind:`Article`},{id:`reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,href:`#coming-soon-lire-les-logs-de-s-curit-quoi-sert-un-siem-et-comment-rep-rer-une-attaque`,url:`/fr/learning-paths/cyber-security/reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack/`,note:`Cent connexions échouées, puis une qui réussit. Apprenez à voir l'histoire derrière les lignes, et à distinguer une vraie alerte du bruit.`,minutes:45,title:`Lire les logs de sécurité\xA0: à quoi sert un SIEM et comment repérer une attaque`,kind:`Coming soon`,comingSoon:!0},{id:`incident-response-step-by-step-contain-remove-recover-learn`,href:`#coming-soon-la-r-ponse-incident-pas-pas-contenir-liminer-r-tablir-apprendre`,url:`/fr/learning-paths/cyber-security/incident-response-step-by-step-contain-remove-recover-learn/`,note:`Qui appeler, quoi débrancher et que garder comme preuve. Décidez-le avant l'attaque, pas pendant.`,minutes:40,title:`La réponse à incident pas à pas\xA0: contenir, éliminer, rétablir, apprendre`,kind:`Coming soon`,comingSoon:!0}]},{title:`Décrocher un premier poste en sécurité`,description:`La sécurité regroupe plusieurs métiers. Choisissez celui que vous visez, prouvez ce que vous savez faire, et préparez-vous à l'expliquer simplement.`,steps:[{id:`cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,href:`#coming-soon-les-m-tiers-de-la-cybers-curit-compar-s-analyste-soc-pentester-ing-nieur-s-curit-`,url:`/fr/learning-paths/cyber-security/cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer/`,note:`L'un surveille les alertes, l'autre attaque avec une autorisation, le troisième construit les défenses. Comparez leurs journées avant de choisir.`,minutes:25,title:`Les métiers de la cybersécurité comparés\xA0: analyste SOC, pentester, ingénieur sécurité`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-certifications-for-beginners-which-one-to-choose`,href:`#coming-soon-les-certifications-de-cybers-curit-pour-d-butants-laquelle-choisir`,url:`/fr/learning-paths/cyber-security/cyber-security-certifications-for-beginners-which-one-to-choose/`,note:`Une certification peut aider votre CV à être lu, mais ne remplace pas la pratique. Regardez ce que demandent les offres d'emploi près de chez vous avant de payer.`,minutes:25,title:`Les certifications de cybersécurité pour débutants\xA0: laquelle choisir`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-interview-questions-and-answers`,href:`#coming-soon-questions-d-entretien-en-cybers-curit-avec-r-ponses`,url:`/fr/learning-paths/cyber-security/cyber-security-interview-questions-and-answers/`,note:`Attendez-vous à expliquer une attaque et sa correction avec des mots simples, et à dire ce que vous feriez en premier après une alerte.`,minutes:60,title:`Questions d'entretien en cybersécurité, avec réponses`,kind:`Coming soon`,comingSoon:!0},{id:`devops-interview-questions`,href:`/interview/devops/`,url:`/fr/learning-paths/cyber-security/devops-interview-questions/`,note:`Les équipes de sécurité travaillent tous les jours avec les équipes DevOps. Lisez les questions sur les secrets, les attaques de la chaîne d'approvisionnement, les logs et les alertes.`,minutes:45,title:`Questions d'entretien DevOps`,kind:`Interview questions`}]}]},stepId:`jwt-explained`,html:`<p>Vous vous connectez à une application, et chaque requête suivante porte un en-tête comme celui-ci :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0MiIsIm5hbWUiOiJBZGEiLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3OTYwODMyMDAsImV4cCI6MTc5NjA4NDEwMH0.fhxvWk-bJyHw_H62ZAv4wwYoMks7Z7WAvv42GO6YTIk</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Cette longue chaîne est un <strong>JWT</strong> (JSON Web Token, prononcé « jot » en anglais). Elle dit au serveur qui vous êtes, et le serveur peut lui faire confiance sans rien aller chercher ailleurs. Voici comment cela fonctionne, et où cela peut mal tourner.</p>
<h2 id="les-trois-parties">Les trois parties</h2>
<p>Un JWT, ce sont trois chaînes en Base64URL reliées par des points : <code>header.payload.signature</code>. Décodez les deux premières et vous obtenez du simple JSON. Collez le jeton ci-dessus dans le <a href="/fr/tools/jwt-decoder/">décodeur JWT</a> pour le voir.</p>
<p><strong>L&#39;en-tête (header)</strong> : comment le jeton est signé.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{ </span><span style="color:#116329;--shiki-dark:#7EE787">"alg"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"HS256"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"typ"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"JWT"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>Le contenu (payload)</strong> : les <strong>claims</strong>, c&#39;est-à-dire les informations que le jeton affirme.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "sub"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "name"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Ada"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "role"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "iat"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796083200</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "exp"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1796084100</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><strong>La signature</strong> : l&#39;en-tête et le contenu, signés avec une clé que seul l&#39;émetteur possède. Pour <code>HS256</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>HMACSHA256(base64url(header) + "." + base64url(payload), secret)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le point le plus important : <strong>le contenu est encodé, pas chiffré.</strong> Quiconque possède le jeton peut le lire. Ne mettez jamais de mots de passe, de numéros de carte ou d&#39;autres secrets dans un JWT. La signature ne cache rien : elle prouve que personne ne l&#39;a modifié.</p>
<h2 id="les-claims-standard">Les claims standard</h2>
<p>Le standard JWT (RFC 7519) réserve quelques noms de claims courts. La plupart des librairies en vérifient certains pour vous, si vous les configurez.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Claim</th>
<th>Nom</th>
<th>Signification</th>
<th>Exemple</th>
</tr>
</thead>
<tbody><tr>
<td><code>iss</code></td>
<td>Issuer</td>
<td>Qui a créé le jeton</td>
<td><code>https://auth.example.com</code></td>
</tr>
<tr>
<td><code>sub</code></td>
<td>Subject</td>
<td>De qui parle le jeton, en général un ID d&#39;utilisateur</td>
<td><code>42</code></td>
</tr>
<tr>
<td><code>aud</code></td>
<td>Audience</td>
<td>À quelle API le jeton est destiné</td>
<td><code>orders-api</code></td>
</tr>
<tr>
<td><code>exp</code></td>
<td>Expiration</td>
<td>À refuser après cette heure (secondes depuis 1970)</td>
<td><code>1796084100</code></td>
</tr>
<tr>
<td><code>iat</code></td>
<td>Issued at</td>
<td>Quand il a été créé</td>
<td><code>1796083200</code></td>
</tr>
<tr>
<td><code>nbf</code></td>
<td>Not before</td>
<td>À refuser avant cette heure</td>
<td><code>1796083200</code></td>
</tr>
<tr>
<td><code>jti</code></td>
<td>JWT ID</td>
<td>Un ID unique, pratique pour les listes de blocage</td>
<td><code>a1b2c3</code></td>
</tr>
</tbody></table>
</div>
<p>Tout le reste, comme <code>role</code> ou <code>name</code>, est un claim personnalisé. Gardez-en peu : le jeton voyage avec chaque requête.</p>
<h2 id="comment-le-serveur-verifie-un-jeton">Comment le serveur vérifie un jeton</h2>
<p>Quand une requête arrive avec <code>Authorization: Bearer &lt;token&gt;</code>, le serveur :</p>
<ol>
<li>Découpe le jeton en trois parties.</li>
<li>Recalcule la signature avec la clé en laquelle il a confiance, avec l&#39;algorithme <strong>qu&#39;il attend</strong>, et non celui qu&#39;annonce l&#39;en-tête.</li>
<li>Refuse le jeton si les signatures ne correspondent pas.</li>
<li>Vérifie <code>exp</code> (et <code>nbf</code>), en tolérant quelques secondes de décalage entre les horloges.</li>
<li>Vérifie <code>iss</code> et <code>aud</code>, pour refuser un jeton créé pour une autre application ou une autre API.</li>
<li>Ensuite seulement, lit <code>sub</code> et <code>role</code> pour décider de ce que l&#39;appelant a le droit de faire.</li>
</ol>
<p>Aucun appel à la base de données, aucun stockage de sessions partagé. C&#39;est tout l&#39;intérêt : n&#39;importe quel serveur qui possède la clé peut vérifier n&#39;importe quel jeton tout seul.</p>
<h2 id="hs256-ou-rs256">HS256 ou RS256</h2>
<p>L&#39;algorithme décide de qui peut <strong>créer</strong> des jetons et de qui peut les <strong>vérifier</strong>.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Algorithme</th>
<th>Clé</th>
<th>Qui peut signer</th>
<th>Qui peut vérifier</th>
<th>Adapté à</th>
</tr>
</thead>
<tbody><tr>
<td><code>HS256</code></td>
<td>Un secret partagé</td>
<td>Quiconque a le secret</td>
<td>Quiconque a le secret</td>
<td>Un seul service qui émet et vérifie les jetons</td>
</tr>
<tr>
<td><code>RS256</code> / <code>ES256</code></td>
<td>Clé privée + clé publique</td>
<td>Seulement la clé privée</td>
<td>Quiconque a la clé publique</td>
<td>Un serveur d&#39;authentification et de nombreuses API</td>
</tr>
</tbody></table>
</div>
<p>Avec <code>HS256</code>, chaque service qui vérifie les jetons pourrait aussi en fabriquer de faux. Avec <code>RS256</code> ou <code>ES256</code>, le serveur d&#39;authentification garde la clé privée, et les API téléchargent les clés publiques depuis une URL <strong>JWKS</strong> (comme <code>https://auth.example.com/.well-known/jwks.json</code>). Le <code>kid</code> de l&#39;en-tête dit quelle clé a signé le jeton, ce qui permet de renouveler les clés. Les fournisseurs d&#39;identité comme Keycloak, Auth0 et Okta fonctionnent ainsi.</p>
<p>Si vous utilisez <code>HS256</code>, le secret doit être long et aléatoire, d&#39;au moins 256 bits. Un secret court comme <code>secret123</code> peut être trouvé par force brute, hors ligne, à partir d&#39;un seul jeton.</p>
<h2 id="signer-et-verifier-dans-le-code">Signer et vérifier dans le code</h2>
<p>En Java avec <strong>jjwt 0.12</strong> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">SecretKey</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> key</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Jwts.SIG.HS256.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">key</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">build</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// en production, chargez-la depuis la configuration</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> token</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Jwts.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">builder</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">issuer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">subject</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">audience</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orders-api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">).</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">and</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">claim</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"role"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">issuedAt</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Date</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">())</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">expiration</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Date</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(System.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">currentTimeMillis</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 15</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> *</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 60</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> *</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1000</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">))</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">signWith</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">compact</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">Claims</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> claims</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Jwts.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">parser</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">verifyWith</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">requireIssuer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">requireAudience</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orders-api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">build</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">parseSignedClaims</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(token) </span><span style="color:#6E7781;--shiki-dark:#8B949E">// lève une exception si la signature ou exp est incorrecte</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        .</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getPayload</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> userId</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> claims.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getSubject</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>En Node.js avec <strong>jsonwebtoken</strong> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> jwt </span><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "jsonwebtoken"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> token</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> jwt.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">sign</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ role: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }, process.env.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">JWT_SECRET</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  algorithm: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"HS256"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  subject: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  audience: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orders-api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  issuer: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  expiresIn: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"15m"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> claims</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> jwt.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">verify</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(token, process.env.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">JWT_SECRET</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  algorithms: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"HS256"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">], </span><span style="color:#6E7781;--shiki-dark:#8B949E">// ne vous fiez jamais au alg de l'en-tête</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  audience: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"orders-api"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  issuer: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"https://auth.example.com"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Avec Spring Boot, vous n&#39;écrivez en général rien de tout cela. Laissez un fournisseur d&#39;identité émettre les jetons, et vérifiez-les en tant que resource server OAuth2, comme dans l&#39;article <a href="/fr/blog/java/securing-a-spring-boot-api/">Sécuriser une API Spring Boot</a>.</p>
<h2 id="jetons-d-acces-et-refresh-tokens">Jetons d&#39;accès et refresh tokens</h2>
<p>Un JWT ne peut pas être repris une fois émis : il reste valable jusqu&#39;à <code>exp</code>. Donnez-lui donc une durée de vie courte, et associez-lui un second jeton, le <strong>refresh token</strong> (jeton de rafraîchissement) :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Jeton</th>
<th>Durée de vie</th>
<th>Envoyé à</th>
<th>Stocké dans</th>
<th>Sert à</th>
</tr>
</thead>
<tbody><tr>
<td>Jeton d&#39;accès</td>
<td>5 à 15 min</td>
<td>Chaque appel d&#39;API</td>
<td>La mémoire, ou un cookie</td>
<td>Prouver qui vous êtes</td>
</tr>
<tr>
<td>Refresh token</td>
<td>Des jours ou des semaines</td>
<td>Seulement le serveur d&#39;authentification</td>
<td>Un cookie <code>HttpOnly</code></td>
<td>Obtenir un nouveau jeton d&#39;accès</td>
</tr>
</tbody></table>
</div>
<p>Le déroulement :</p>
<ol>
<li>L&#39;utilisateur se connecte et reçoit les deux jetons.</li>
<li>L&#39;application appelle les API avec le jeton d&#39;accès.</li>
<li>Quand une API répond <code>401</code> parce que le jeton a expiré, l&#39;application appelle <code>/token/refresh</code> avec le refresh token et reçoit un nouveau jeton d&#39;accès.</li>
<li>En cas de déconnexion ou de compte volé, le serveur supprime le refresh token. Le jeton d&#39;accès fonctionne encore, mais quelques minutes au plus.</li>
</ol>
<p>La plupart des serveurs d&#39;authentification pratiquent aussi la <strong>rotation</strong> des refresh tokens : chaque rafraîchissement en renvoie un nouveau et invalide l&#39;ancien. Si un ancien refresh token est réutilisé, c&#39;est que quelqu&#39;un l&#39;a copié, et le serveur peut mettre fin à toute la session.</p>
<h2 id="ou-stocker-un-jwt-dans-le-navigateur">Où stocker un JWT dans le navigateur</h2>
<p>Il n&#39;y a pas de réponse parfaite, seulement des compromis.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Où</th>
<th>Volable par une faille XSS ?</th>
<th>Risque de CSRF ?</th>
<th>Remarques</th>
</tr>
</thead>
<tbody><tr>
<td><code>localStorage</code></td>
<td>Oui</td>
<td>Non</td>
<td>Simple, mais tout script injecté peut le lire</td>
</tr>
<tr>
<td>Mémoire JavaScript</td>
<td>Plus difficilement</td>
<td>Non</td>
<td>Perdu au rechargement de la page, à combiner avec un cookie de rafraîchissement</td>
</tr>
<tr>
<td>Cookie <code>HttpOnly</code> <code>Secure</code></td>
<td>Non</td>
<td>Oui, sauf avec <code>SameSite</code></td>
<td>Utilisez <code>SameSite=Lax</code> ou <code>Strict</code>, ou un jeton CSRF</td>
</tr>
</tbody></table>
</div>
<p>Une configuration courante pour les single-page apps : le refresh token dans un cookie <code>HttpOnly; Secure; SameSite=Strict</code> limité au chemin de rafraîchissement, et le jeton d&#39;accès en mémoire. Autre choix répandu, le pattern <strong>backend-for-frontend</strong> : le navigateur n&#39;a qu&#39;un cookie de session classique, et un petit serveur garde les jetons et appelle les API.</p>
<p>N&#39;oubliez pas que si un attaquant peut exécuter du JavaScript sur votre page (XSS), il peut envoyer des requêtes au nom de l&#39;utilisateur, où que se trouve le jeton. Corriger les failles XSS compte plus que le choix du stockage.</p>
<h2 id="jwt-ou-cookies-de-session">JWT ou cookies de session</h2>
<p>Une session classique stocke l&#39;état de l&#39;utilisateur sur le serveur et donne au navigateur un ID aléatoire dans un cookie. Un JWT met cet état dans le jeton lui-même.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Cookie de session</th>
<th>JWT</th>
</tr>
</thead>
<tbody><tr>
<td>Où est l&#39;état de l&#39;utilisateur ?</td>
<td>Sur le serveur (mémoire, Redis, base de données)</td>
<td>Dans le jeton</td>
</tr>
<tr>
<td>Une recherche à chaque requête ?</td>
<td>Oui, par ID de session</td>
<td>Non, une simple vérification de signature</td>
</tr>
<tr>
<td>Déconnecter un utilisateur tout de suite ?</td>
<td>Supprimez la session</td>
<td>Difficile : attendre <code>exp</code>, ou tenir une liste de blocage</td>
</tr>
<tr>
<td>Taille de chaque requête</td>
<td>~40 octets</td>
<td>Souvent de 500 octets à plus de 1 Ko</td>
</tr>
<tr>
<td>Plusieurs services ou API</td>
<td>Il leur faut le stockage de sessions partagé</td>
<td>Chacun vérifie le jeton tout seul</td>
</tr>
<tr>
<td>Des données périmées ?</td>
<td>Non, elles sont relues à chaque fois</td>
<td>Oui, un changement de rôle n&#39;apparaît qu&#39;au jeton suivant</td>
</tr>
</tbody></table>
</div>
<p>La règle générale : pour une seule application web avec son propre backend, de simples cookies de session sont plus faciles et plus sûrs. Les JWT sont à leur place quand <strong>plusieurs services</strong> ou des <strong>API tierces</strong> doivent faire confiance à la même connexion, ou avec des applications mobiles et des fournisseurs OAuth2 / OpenID Connect.</p>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Le problème</th>
<th>Ce qui se passe</th>
<th>La solution</th>
</tr>
</thead>
<tbody><tr>
<td>Accepter <code>&quot;alg&quot;: &quot;none&quot;</code></td>
<td>L&#39;attaquant retire la signature, et le jeton est accepté</td>
<td>Fixez les algorithmes autorisés sur le serveur</td>
</tr>
<tr>
<td>Laisser l&#39;en-tête choisir l&#39;algorithme</td>
<td>Une clé publique RS256 sert de secret HS256 pour fabriquer de faux jetons</td>
<td>La même : un seul algorithme attendu par clé</td>
</tr>
<tr>
<td>Décoder au lieu de vérifier</td>
<td><code>jwt.decode()</code> lit n&#39;importe quel jeton, même un faux</td>
<td>Appelez toujours la méthode de vérification</td>
</tr>
<tr>
<td>Ne pas vérifier <code>aud</code> ou <code>iss</code></td>
<td>Un jeton destiné à une autre API fonctionne sur la vôtre</td>
<td>Exigez les deux</td>
</tr>
<tr>
<td>Des jetons d&#39;accès valables plusieurs jours</td>
<td>Un jeton volé reste utilisable plusieurs jours</td>
<td>5 à 15 minutes, plus des refresh tokens</td>
</tr>
<tr>
<td>Des secrets ou des données personnelles dans le contenu</td>
<td>Quiconque a le jeton peut les lire</td>
<td>Seulement des ID et des rôles ; chiffrez (JWE) si c&#39;est vraiment nécessaire</td>
</tr>
<tr>
<td>Un secret <code>HS256</code> faible</td>
<td>Le secret est cassé hors ligne, et l&#39;attaquant signe n&#39;importe quel jeton</td>
<td>Un secret aléatoire de 256 bits, ou RS256/ES256</td>
</tr>
<tr>
<td>Des jetons dans les URL</td>
<td>Ils finissent dans les logs, l&#39;historique et les en-têtes <code>Referer</code></td>
<td>Envoyez-les dans l&#39;en-tête <code>Authorization</code></td>
</tr>
</tbody></table>
</div>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>Un JWT, c&#39;est <code>header.payload.signature</code>, encodé en Base64URL. Tout le monde peut lire le contenu ; la signature prouve seulement qu&#39;il n&#39;a pas été modifié.</li>
<li>Le serveur vérifie la signature avec un algorithme et une clé fixés d&#39;avance, puis <code>exp</code>, <code>iss</code> et <code>aud</code>, sans interroger de base de données.</li>
<li>Utilisez <code>HS256</code> avec un long secret aléatoire quand un seul service signe et vérifie ; utilisez <code>RS256</code> ou <code>ES256</code> avec une URL JWKS quand de nombreux services vérifient.</li>
<li>Donnez aux jetons d&#39;accès une durée de vie courte et utilisez des refresh tokens avec rotation, car un JWT ne peut pas être révoqué avant son expiration.</li>
<li>Dans les navigateurs, préférez les cookies <code>HttpOnly</code>, <code>Secure</code> et <code>SameSite</code> ou un backend-for-frontend à <code>localStorage</code>, et corrigez d&#39;abord les failles XSS.</li>
<li>Pour une seule application avec son propre backend, les cookies de session sont souvent le choix le plus simple.</li>
</ol>
`,headings:[{id:`les-trois-parties`,text:`Les trois parties`},{id:`les-claims-standard`,text:`Les claims standard`},{id:`comment-le-serveur-verifie-un-jeton`,text:`Comment le serveur vérifie un jeton`},{id:`hs256-ou-rs256`,text:`HS256 ou RS256`},{id:`signer-et-verifier-dans-le-code`,text:`Signer et vérifier dans le code`},{id:`jetons-d-acces-et-refresh-tokens`,text:`Jetons d'accès et refresh tokens`},{id:`ou-stocker-un-jwt-dans-le-navigateur`,text:`Où stocker un JWT dans le navigateur`},{id:`jwt-ou-cookies-de-session`,text:`JWT ou cookies de session`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],article:{urlPath:`/fr/blog/web/jwt-explained/`,date:`2026-12-22`}})})}));