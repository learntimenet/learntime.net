import{j as e,t}from"./LoaderHider-BTANuO5-.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-NcN57E26.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`cyber-security`,name:`la cybersécurité`,description:`Une roadmap de cybersécurité pas à pas pour débutants\xA0: réseaux, Linux, scripts, chiffrement, HTTPS, authentification et contrôle d'accès, OWASP Top 10, attaques web et leurs corrections, sécurité du cloud, réponse à incident, certifications et questions d'entretien.`,keywords:`roadmap cybersécurité, apprendre la cybersécurité, cybersécurité débutant, se former à la cybersécurité, formation cybersécurité gratuite, parcours cybersécurité, devenir analyste soc, hacking éthique, sécurité web, entretien cybersécurité`,level:`Beginner`,prerequisites:`aucun prérequis. Pas besoin de savoir programmer\xA0: vous lirez un peu de code en chemin, et vous écrirez de petits scripts.`,accentClassName:`bg-red-500`,stages:[{title:`Comment les ordinateurs communiquent`,description:`La plupart des attaques passent par un réseau. Avant de repérer un trafic étrange, il faut savoir à quoi ressemble un trafic normal.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/fr/learning-paths/cyber-security/what-happens-when-you-type-a-url/`,note:`Suivez une page de la barre d'adresse jusqu'à l'écran. Chaque étape du trajet (le DNS, la connexion, le serveur) est aussi un endroit à attaquer ou à défendre.`,minutes:25,title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`,kind:`Article`},{id:`tcp-vs-udp`,href:`/blog/web/tcp-vs-udp/`,url:`/fr/learning-paths/cyber-security/tcp-vs-udp/`,note:`Paquets, adresses IP et ports. Un port ouvert est une porte d'entrée vers une machine\xA0: un travail de sécurité commence souvent par en faire la liste.`,minutes:20,title:`TCP ou UDP, la différence expliquée simplement`,kind:`Article`},{id:`how-dns-works`,href:`/blog/web/how-dns-works/`,url:`/fr/learning-paths/cyber-security/how-dns-works/`,note:`Le DNS transforme un nom en adresse. Celui qui peut modifier cette réponse peut envoyer vos visiteurs sur un faux site.`,minutes:25,title:`Comment fonctionne le DNS, expliqué étape par étape`,kind:`Article`},{id:`forward-proxy-vs-reverse-proxy`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,url:`/fr/learning-paths/cyber-security/forward-proxy-vs-reverse-proxy/`,note:`Les entreprises placent un proxy entre les utilisateurs et les serveurs pour filtrer et enregistrer le trafic. Apprenez quel côté protège chaque type de proxy.`,minutes:20,title:`Forward proxy ou reverse proxy, la différence expliquée simplement`,kind:`Article`},{id:`computer-networks-quiz`,href:`/quiz/computer-networks/`,url:`/fr/learning-paths/cyber-security/computer-networks-quiz/`,note:"Sous-réseaux, routes, NAT et `traceroute`. Relisez l'explication de chaque question ratée\xA0: ces notions reviennent dans toutes les parties suivantes.",minutes:10,title:`Quiz Réseaux informatiques`,kind:`Quiz`}]},{title:`Linux et petits scripts`,description:`Beaucoup de serveurs tournent sous Linux, et beaucoup d'outils de sécurité aussi. Prenez vos marques dans un terminal, puis laissez un script faire le travail répétitif.`,steps:[{id:`linux-command-line`,href:`/blog/cheatsheet/linux-command-line/`,url:`/fr/learning-paths/cyber-security/linux-command-line/`,note:`Lisez-le une fois, puis gardez-le ouvert. Les parties sur la recherche et le réseau sont celles qui vous serviront le plus en sécurité.`,minutes:20,title:`Aide-mémoire de la ligne de commande Linux`,kind:`Cheat sheet`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/fr/learning-paths/cyber-security/linux-playground/`,note:"Un terminal Linux dans votre navigateur, où vous ne pouvez rien casser. Ne sautez pas `Chercher dans un log`, `Protéger une clé privée` et `Trouver le visiteur le plus actif`\xA0: ce sont de petites versions de vraies tâches de sécurité.",minutes:60,title:`Bac à sable terminal Linux`,kind:`Playground`},{id:`linux-file-permissions-explained`,href:`/blog/essentials/linux-file-permissions-explained/`,url:`/fr/learning-paths/cyber-security/linux-file-permissions-explained/`,note:"Qui peut lire, modifier ou exécuter un fichier. Voyez pourquoi `chmod 777` est une mauvaise solution, et pourquoi les attaquants cherchent les fichiers `setuid`.",minutes:30,title:`Comprendre les permissions des fichiers Linux, de chmod 755 à 644`,kind:`Article`},{id:`how-ssh-works`,href:`/blog/essentials/how-ssh-works/`,url:`/fr/learning-paths/cyber-security/how-ssh-works/`,note:"La façon habituelle de se connecter à un serveur. Lisez bien la partie sur sa sécurisation\xA0: des clés uniquement, et pas de connexion directe en `root`.",minutes:30,title:`Comment fonctionne SSH, expliqué étape par étape`,kind:`Article`},{id:`python-playground`,href:`/playgrounds/python/`,url:`/fr/learning-paths/cyber-security/python-playground/`,note:"Python est un choix courant pour les scripts de sécurité. `Compter les mots` repose sur la même idée que compter les connexions échouées de chaque adresse.",minutes:60,title:`Bac à sable Python`,kind:`Playground`}]},{title:`Garder les données secrètes`,description:`Le chiffrement cache les données, et le hachage prouve qu'elles n'ont pas changé. Les confondre est à l'origine de nombreuses fuites de mots de passe.`,steps:[{id:`hashing-vs-encryption-vs-encoding`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,url:`/fr/learning-paths/cyber-security/hashing-vs-encryption-vs-encoding/`,note:`Trois mots que l'on confond souvent. Base64 ne protège rien, et un mot de passe doit être haché, jamais chiffré.`,minutes:25,title:`Hachage, chiffrement et encodage expliqués simplement`,kind:`Article`},{id:`how-https-works`,href:`/blog/web/how-https-works/`,url:`/fr/learning-paths/cyber-security/how-https-works/`,note:`Voyez comment un navigateur et un serveur se mettent d'accord sur une clé secrète devant tout le monde, et ce qu'un certificat prouve vraiment.`,minutes:30,title:`Comment fonctionne HTTPS et son handshake TLS`,kind:`Article`},{id:`aws-encryption-and-secrets`,href:`/blog/aws/aws-encryption-and-secrets/`,url:`/fr/learning-paths/cyber-security/aws-encryption-and-secrets/`,note:`Les mêmes idées à l'œuvre dans un vrai cloud\xA0: des clés que vous ne voyez jamais, des données chiffrées sur le disque, et un endroit sûr pour les mots de passe.`,minutes:35,title:`Chiffrement et secrets sur AWS\xA0: KMS, chiffrement d'enveloppe et Secrets Manager`,kind:`Article`}]},{title:`Connexions et droits d'accès`,description:`Voler un mot de passe est souvent plus facile que de forcer un serveur. Apprenez comment une application vérifie qui vous êtes, puis ce que vous avez le droit de faire.`,steps:[{id:`authentication-patterns`,href:`/blog/web/authentication-patterns/`,url:`/fr/learning-paths/cyber-security/authentication-patterns/`,note:`Cookies, jetons, clés d'API, seconds facteurs et passkeys. Pour chacun, demandez-vous ce qui se passe si quelqu'un le vole.`,minutes:30,title:`7 méthodes d'authentification que tout développeur devrait connaître`,kind:`Article`},{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/fr/learning-paths/cyber-security/jwt-explained/`,note:`Tout le monde peut lire un JWT\xA0; seule la signature empêche de le modifier. Les erreurs courantes, à la fin, sont de vrais bugs que les testeurs recherchent.`,minutes:30,title:`JWT expliqué, son fonctionnement et quand s'en passer`,kind:`Article`},{id:`oauth2-and-openid-connect-explained`,href:`/blog/web/oauth2-and-openid-connect-explained/`,url:`/fr/learning-paths/cyber-security/oauth2-and-openid-connect-explained/`,note:`Ce qui se passe derrière «\xA0Se connecter avec Google\xA0», et pourquoi l'application ne voit jamais votre mot de passe.`,minutes:35,title:`OAuth 2.0 et OpenID Connect expliqués, avec le flux authorization code et PKCE`,kind:`Article`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/fr/learning-paths/cyber-security/aws-iam-explained/`,note:`Donnez à chaque personne et à chaque programme seulement les droits nécessaires. Dans le cloud, une seule règle trop large peut tout ouvrir.`,minutes:35,title:`AWS IAM expliqué\xA0: utilisateurs, rôles et politiques pour les développeurs`,kind:`Article`}]},{title:`Les attaques web et leurs corrections`,description:`Apprenez chaque attaque avec sa correction. Ne testez que des systèmes qui vous appartiennent, ou pour lesquels vous avez une autorisation écrite\xA0: sans elle, même un scan sans danger peut être illégal.`,steps:[{id:`the-owasp-top-10-explained-with-examples`,href:`#coming-soon-l-owasp-top-10-expliqu-avec-des-exemples`,url:`/fr/learning-paths/cyber-security/the-owasp-top-10-explained-with-examples/`,note:`La liste la plus connue des risques de sécurité web. Elle vous donne la carte, et les mots qu'emploient les équipes de sécurité.`,minutes:45,title:`L'OWASP Top 10 expliqué avec des exemples`,kind:`Coming soon`,comingSoon:!0},{id:`sql-injection-and-prepared-statements`,href:`#coming-soon-injection-sql-et-requ-tes-pr-par-es`,url:`/fr/learning-paths/cyber-security/sql-injection-and-prepared-statements/`,note:`Un champ de connexion qui répond avec toute la table des utilisateurs. Voyez comment cela arrive, et la seule habitude à prendre pour l'éviter.`,minutes:30,title:`Injection SQL et requêtes préparées`,kind:`Coming soon`,comingSoon:!0},{id:`xss-and-csrf-explained-two-attacks-on-your-visitors`,href:`#coming-soon-xss-et-csrf-expliqu-s-deux-attaques-contre-vos-visiteurs`,url:`/fr/learning-paths/cyber-security/xss-and-csrf-explained-two-attacks-on-your-visitors/`,note:`L'une exécute le code de l'attaquant dans votre page. L'autre envoie une requête au nom de votre visiteur. Elles demandent des défenses différentes.`,minutes:40,title:`XSS et CSRF expliqués\xA0: deux attaques contre vos visiteurs`,kind:`Coming soon`,comingSoon:!0},{id:`cors-explained`,href:`/blog/web/cors-explained/`,url:`/fr/learning-paths/cyber-security/cors-explained/`,note:`Le navigateur empêche un site de lire les réponses d'un autre. Lisez bien la partie sur ce que CORS ne fait pas\xA0: beaucoup de gens pensent qu'il protège le serveur.`,minutes:25,title:`Pourquoi CORS bloque votre fetch et comment le corriger`,kind:`Article`},{id:`cyber-security-quiz`,href:`/quiz/cyber-security/`,url:`/fr/learning-paths/cyber-security/cyber-security-quiz/`,note:`Liens de phishing, requêtes dangereuses, clé divulguée, rançongiciel. Dites pourquoi chaque mauvaise réponse est fausse avant de lire l'explication.`,minutes:10,title:`Quiz Cybersécurité`,kind:`Quiz`},{id:`build-a-home-security-lab-practice-attacks-safely-and-legally`,href:`#coming-soon-cr-er-un-labo-de-s-curit-chez-soi-s-exercer-aux-attaques-sans-danger-et-en-toute-l-galit-`,url:`/fr/learning-paths/cyber-security/build-a-home-security-lab-practice-attacks-safely-and-legally/`,note:`Lancez une application vulnérable exprès, sur un réseau coupé du reste. Vous pouvez l'attaquer autant que vous voulez, puis la corriger.`,minutes:90,title:`Créer un labo de sécurité chez soi\xA0: s'exercer aux attaques sans danger et en toute légalité`,kind:`Coming soon`,comingSoon:!0}]},{title:`Protéger, détecter, réagir`,description:`Aucune défense n'arrête tout. Une bonne équipe complique les attaques, les remarque tôt, et sait quoi faire le jour où cela tourne mal.`,steps:[{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/fr/learning-paths/cyber-security/rate-limiter/`,note:`Un programme peut essayer des milliers de mots de passe par minute. Une limite par compte et par adresse le ralentit beaucoup.`,minutes:40,title:`Concevoir un rate limiter pour une API`,kind:`Article`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/fr/learning-paths/cyber-security/git-playground/`,note:`Travailler en sécurité, c'est aussi lire le code des autres et son historique. Apprenez ici les commits et les branches, avant l'étape suivante.`,minutes:45,title:`Bac à sable Git`,kind:`Playground`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/fr/learning-paths/cyber-security/gitleaks-explained/`,note:`Trouvez les mots de passe et les clés oubliés dans un dépôt Git, y compris dans les anciens commits. Si vous en trouvez une, remplacez d'abord la clé, puis faites le ménage.`,minutes:25,title:`Gitleaks expliqué\xA0: trouver les secrets dans votre dépôt Git`,kind:`Article`},{id:`reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,href:`#coming-soon-lire-les-logs-de-s-curit-quoi-sert-un-siem-et-comment-rep-rer-une-attaque`,url:`/fr/learning-paths/cyber-security/reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack/`,note:`Cent connexions échouées, puis une qui réussit. Apprenez à voir l'histoire derrière les lignes, et à distinguer une vraie alerte du bruit.`,minutes:45,title:`Lire les logs de sécurité\xA0: à quoi sert un SIEM et comment repérer une attaque`,kind:`Coming soon`,comingSoon:!0},{id:`incident-response-step-by-step-contain-remove-recover-learn`,href:`#coming-soon-la-r-ponse-incident-pas-pas-contenir-liminer-r-tablir-apprendre`,url:`/fr/learning-paths/cyber-security/incident-response-step-by-step-contain-remove-recover-learn/`,note:`Qui appeler, quoi débrancher et que garder comme preuve. Décidez-le avant l'attaque, pas pendant.`,minutes:40,title:`La réponse à incident pas à pas\xA0: contenir, éliminer, rétablir, apprendre`,kind:`Coming soon`,comingSoon:!0}]},{title:`Décrocher un premier poste en sécurité`,description:`La sécurité regroupe plusieurs métiers. Choisissez celui que vous visez, prouvez ce que vous savez faire, et préparez-vous à l'expliquer simplement.`,steps:[{id:`cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,href:`#coming-soon-les-m-tiers-de-la-cybers-curit-compar-s-analyste-soc-pentester-ing-nieur-s-curit-`,url:`/fr/learning-paths/cyber-security/cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer/`,note:`L'un surveille les alertes, l'autre attaque avec une autorisation, le troisième construit les défenses. Comparez leurs journées avant de choisir.`,minutes:25,title:`Les métiers de la cybersécurité comparés\xA0: analyste SOC, pentester, ingénieur sécurité`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-certifications-for-beginners-which-one-to-choose`,href:`#coming-soon-les-certifications-de-cybers-curit-pour-d-butants-laquelle-choisir`,url:`/fr/learning-paths/cyber-security/cyber-security-certifications-for-beginners-which-one-to-choose/`,note:`Une certification peut aider votre CV à être lu, mais ne remplace pas la pratique. Regardez ce que demandent les offres d'emploi près de chez vous avant de payer.`,minutes:25,title:`Les certifications de cybersécurité pour débutants\xA0: laquelle choisir`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-interview-questions-and-answers`,href:`#coming-soon-questions-d-entretien-en-cybers-curit-avec-r-ponses`,url:`/fr/learning-paths/cyber-security/cyber-security-interview-questions-and-answers/`,note:`Attendez-vous à expliquer une attaque et sa correction avec des mots simples, et à dire ce que vous feriez en premier après une alerte.`,minutes:60,title:`Questions d'entretien en cybersécurité, avec réponses`,kind:`Coming soon`,comingSoon:!0},{id:`devops-interview-questions`,href:`/interview/devops/`,url:`/fr/learning-paths/cyber-security/devops-interview-questions/`,note:`Les équipes de sécurité travaillent tous les jours avec les équipes DevOps. Lisez les questions sur les secrets, les attaques de la chaîne d'approvisionnement, les logs et les alertes.`,minutes:45,title:`Questions d'entretien DevOps`,kind:`Interview questions`}]}]},stepId:`authentication-patterns`,html:`<p>Avant toute chose, chaque application doit répondre à une question : <strong>qui envoie cette requête ?</strong> C&#39;est l&#39;authentification. (Ce que cette personne a le droit de faire, c&#39;est l&#39;autorisation, une étape à part.) Il existe quelques façons courantes d&#39;y répondre, et la plupart des applications réelles en combinent deux ou trois. Voici les sept que vous croiserez le plus souvent, comment chacune fonctionne et quand l&#39;utiliser.</p>
<h2 id="1-les-cookies-de-session">1. Les cookies de session</h2>
<p>La méthode classique, et toujours le choix par défaut pour les applications web.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /login                 { email, password }</span></span>
<span class="line"><span>← 200 OK</span></span>
<span class="line"><span>  Set-Cookie: session=7f3a9c…; HttpOnly; Secure; SameSite=Lax</span></span>
<span class="line"><span></span></span>
<span class="line"><span>GET /orders</span></span>
<span class="line"><span>  Cookie: session=7f3a9c…</span></span>
<span class="line"><span>← 200 OK                    [ vos commandes ]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ol>
<li>L&#39;utilisateur envoie son adresse e-mail et son mot de passe.</li>
<li>Le serveur compare le mot de passe au hash enregistré, crée une <strong>session</strong> (une ligne dans une base de données ou dans Redis : ID de session, ID d&#39;utilisateur, date d&#39;expiration) et renvoie l&#39;ID de session aléatoire dans un cookie.</li>
<li>Le navigateur envoie le cookie avec chaque requête vers ce site. Le serveur retrouve la session et sait de qui il s&#39;agit.</li>
</ol>
<p><strong>Avantages :</strong> déconnecter ou bannir un utilisateur prend effet tout de suite : il suffit de supprimer la session. Le cookie ne contient qu&#39;un ID aléatoire, il n&#39;y a donc rien à lire ni à falsifier.</p>
<p><strong>Points d&#39;attention :</strong></p>
<ul>
<li>Activez <code>HttpOnly</code> (les scripts ne peuvent pas lire le cookie, donc une faille XSS ne peut pas le voler), <code>Secure</code> (HTTPS uniquement) et <code>SameSite=Lax</code> ou <code>Strict</code> (protection contre la falsification de requête intersites, ou CSRF).</li>
<li>Créez un <strong>nouvel ID de session après la connexion</strong>, pour qu&#39;un ID placé avant la connexion (fixation de session) ne serve à rien.</li>
<li>Stockez les mots de passe avec un hash lent conçu pour eux, comme Argon2id ou bcrypt, jamais avec un simple SHA-256.</li>
</ul>
<p><strong>À utiliser pour :</strong> les applications web rendues côté serveur, et les single-page apps servies depuis le même domaine que leur API.</p>
<h2 id="2-les-jetons-jwt">2. Les jetons (JWT)</h2>
<p>Au lieu d&#39;un ID aléatoire qui renvoie à des données sur le serveur, le serveur donne au client un <strong>jeton signé</strong> (token) qui contient lui-même les données. Le format habituel est le <a href="/fr/blog/web/jwt-explained/">JWT</a> (JSON Web Token).</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /login                 { email, password }</span></span>
<span class="line"><span>← 200 OK                    { "access_token": "eyJhbGciOi…", "expires_in": 900 }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>GET /orders</span></span>
<span class="line"><span>  Authorization: Bearer eyJhbGciOi…</span></span>
<span class="line"><span>← 200 OK                    [ vos commandes ]</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La partie centrale d&#39;un JWT est du JSON lisible :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{ </span><span style="color:#116329;--shiki-dark:#7EE787">"sub"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"42"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"role"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"admin"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"exp"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1767225600</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Tout serveur qui possède la clé vérifie la signature et l&#39;expiration (<code>exp</code>), puis fait confiance au contenu, <strong>sans interroger la base de données</strong>. C&#39;est pour cela que les jetons sont appréciés pour les applications mobiles et les API réparties sur de nombreux serveurs ou services.</p>
<p><strong>Points d&#39;attention :</strong></p>
<ul>
<li>Un JWT est <strong>signé, pas chiffré</strong> : n&#39;importe qui peut le lire. N&#39;y mettez jamais de secrets.</li>
<li>Il est difficile de reprendre un jeton déjà émis. Donnez aux jetons d&#39;accès une durée de vie courte (5 à 15 minutes) et utilisez un <strong>refresh token</strong> (jeton de rafraîchissement), stocké en lieu sûr et révocable côté serveur, pour en obtenir de nouveaux.</li>
<li>Vérifiez l&#39;algorithme, la signature, <code>exp</code>, l&#39;émetteur et l&#39;audience à chaque requête. Utilisez une librairie, n&#39;analysez pas les jetons à la main.</li>
</ul>
<p><strong>À utiliser pour :</strong> les applications mobiles, les API appelées par de nombreux clients et les appels entre services. Pour une simple application web, un cookie de session est en général plus simple et au moins aussi sûr.</p>
<h2 id="3-les-cles-d-api">3. Les clés d&#39;API</h2>
<p>Pour les programmes, pas pour les personnes. Un script, un backend ou le serveur d&#39;un partenaire envoie une longue clé aléatoire avec chaque requête :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://api.example.com/v1/weather</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "X-API-Key: sk_live_8f2k…"</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La clé identifie <strong>quelle application</strong> appelle. Vous pouvez ainsi mesurer l&#39;usage, appliquer des limites de débit et facturer par client, ou couper un client sans toucher aux autres.</p>
<p><strong>Points d&#39;attention :</strong></p>
<ul>
<li>Générez les clés avec un générateur aléatoire sécurisé et ne stockez qu&#39;un <strong>hash</strong> de chaque clé, comme pour un mot de passe. Affichez la clé complète une seule fois, à sa création.</li>
<li>Ajoutez un préfixe lisible comme <code>sk_live_</code> : les clés qui ont fuité sont ainsi faciles à repérer (les scanners de secrets les cherchent) et à distinguer des clés de test.</li>
<li>Permettez aux utilisateurs d&#39;avoir plusieurs clés et de les <strong>renouveler</strong> (rotation) : en créer une nouvelle, basculer dessus, supprimer l&#39;ancienne.</li>
<li>Ne mettez jamais une clé d&#39;API dans du code frontend ou mobile : tout le monde peut l&#39;y lire. Une clé dans un navigateur est publique.</li>
</ul>
<p>Une clé dit seulement quelle application appelle, pas quel utilisateur. Quand une application agit au nom d&#39;un utilisateur, il vous faut la méthode suivante.</p>
<h2 id="4-oauth-2-0-et-openid-connect">4. OAuth 2.0 et OpenID Connect</h2>
<p>Le bouton « Se connecter avec Google ». L&#39;utilisateur se connecte <strong>sur le site de Google</strong>, pas sur le vôtre : votre application ne voit donc jamais son mot de passe Google.</p>
<ol>
<li>Votre application redirige l&#39;utilisateur vers Google : <code>/authorize?client_id=…&amp;scope=openid email&amp;…</code>.</li>
<li>L&#39;utilisateur s&#39;y connecte et accepte de partager son identité.</li>
<li>Google le redirige vers votre site avec un <code>code</code> à courte durée de vie.</li>
<li>Votre serveur échange ce code contre des jetons auprès de l&#39;endpoint <code>/token</code> de Google.</li>
<li>Avec <strong>OpenID Connect</strong>, la réponse contient un <code>id_token</code> : un JWT qui dit qui s&#39;est connecté (<code>sub</code>, <code>email</code>).</li>
</ol>
<p>Deux noms, deux rôles :</p>
<ul>
<li><strong>OAuth 2.0</strong> concerne l&#39;<strong>accès</strong> : « laisser cette application lire mon agenda ». Il fournit un <code>access_token</code> pour une API.</li>
<li><strong>OpenID Connect (OIDC)</strong> est une couche ajoutée par-dessus pour l&#39;<strong>identité</strong> : « voici Sam ». Il ajoute l&#39;<code>id_token</code>.</li>
</ul>
<p>En entreprise, la même idée s&#39;appelle l&#39;<strong>authentification unique (SSO)</strong> : les employés se connectent une fois auprès du fournisseur d&#39;identité de l&#39;entreprise (avec OIDC, ou SAML, plus ancien) et accèdent à toutes les applications internes.</p>
<p><strong>Points d&#39;attention :</strong> utilisez le flux « authorization code » avec <strong>PKCE</strong>, vérifiez le paramètre <code>state</code> et validez l&#39;<code>id_token</code> (signature, émetteur, audience, expiration) avec une librairie. L&#39;<a href="/fr/blog/web/oauth2-and-openid-connect-explained/">article sur OAuth 2.0 et OpenID Connect</a> détaille le flux étape par étape.</p>
<p><strong>À utiliser pour :</strong> la connexion avec un compte Google ou autre, le SSO d&#39;entreprise, et l&#39;accès d&#39;autres applications aux données de vos utilisateurs dans votre API.</p>
<h2 id="5-les-liens-magiques">5. Les liens magiques</h2>
<p>Une connexion sans mot de passe : l&#39;utilisateur saisit son adresse e-mail et reçoit un lien.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /login/email           { email: "sam@example.com" }</span></span>
<span class="line"><span>← 200 OK                    "Consultez votre boîte de réception"</span></span>
<span class="line"><span></span></span>
<span class="line"><span>   (e-mail) https://app.example.com/login?token=k9x2…</span></span>
<span class="line"><span></span></span>
<span class="line"><span>GET /login?token=k9x2…</span></span>
<span class="line"><span>← 302 Found</span></span>
<span class="line"><span>  Set-Cookie: session=…</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Cliquer sur le lien prouve que l&#39;utilisateur a accès à cette boîte de réception. Le serveur ouvre alors une session normale. Un code à usage unique envoyé par e-mail fonctionne de la même façon.</p>
<p><strong>Points d&#39;attention :</strong></p>
<ul>
<li>Le jeton doit être aléatoire, <strong>à usage unique</strong> et valable quelques minutes seulement. Stockez son hash, pas le jeton lui-même.</li>
<li>Donnez la même réponse, que l&#39;adresse existe ou non, pour que le formulaire ne révèle pas qui a un compte.</li>
<li>Certains scanners d&#39;e-mails ouvrent les liens pour les vérifier, ce qui peut consommer un jeton à usage unique. Une solution courante : le lien ouvre une page avec un bouton « Se connecter », et le jeton n&#39;est consommé que par la requête du bouton.</li>
</ul>
<p><strong>À utiliser pour :</strong> les applications que l&#39;on ouvre de temps en temps, où l&#39;on oublierait de toute façon son mot de passe. La sécurité ne dépasse pas celle du compte e-mail de l&#39;utilisateur.</p>
<h2 id="6-l-authentification-multifacteur-mfa">6. L&#39;authentification multifacteur (MFA)</h2>
<p>Ce n&#39;est pas une méthode de connexion à elle seule, mais une seconde étape ajoutée à une autre. La connexion demande deux preuves de nature différente :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Facteur</th>
<th>Exemples</th>
</tr>
</thead>
<tbody><tr>
<td>Ce que vous savez</td>
<td>Un mot de passe, un code PIN</td>
</tr>
<tr>
<td>Ce que vous possédez</td>
<td>Un téléphone avec une application d&#39;authentification, une clé de sécurité</td>
</tr>
<tr>
<td>Ce que vous êtes</td>
<td>Une empreinte digitale, un visage</td>
</tr>
</tbody></table>
</div>
<p>Le second facteur le plus courant est un code <strong>TOTP</strong> : un nombre à 6 chiffres donné par une application d&#39;authentification. Quand l&#39;utilisateur active la MFA, le serveur et l&#39;application partagent un secret (c&#39;est ce que contient le QR code). Tous deux calculent un code à partir du secret et de l&#39;heure, et ce code change toutes les 30 secondes. Un mot de passe volé ne suffit plus.</p>
<p><strong>Points d&#39;attention :</strong></p>
<ul>
<li><strong>Les codes par SMS</strong> valent mieux que rien, mais ils peuvent être volés par SIM swapping (le détournement du numéro vers une autre carte SIM). Préférez une application ou une clé de sécurité.</li>
<li>Limitez le nombre d&#39;essais : il n&#39;existe qu&#39;un million de codes à 6 chiffres.</li>
<li>Donnez des <strong>codes de récupération</strong> à l&#39;activation de la MFA, et rendez la récupération de compte aussi stricte que la connexion elle-même. Une procédure « téléphone perdu » trop laxiste réduit tout à néant.</li>
</ul>
<p><strong>À utiliser pour :</strong> les comptes administrateur, toujours, et tout compte qui touche à de l&#39;argent, à des données personnelles ou qui peut modifier d&#39;autres comptes.</p>
<h2 id="7-les-passkeys">7. Les passkeys</h2>
<p>La méthode la plus récente, basée sur le standard WebAuthn et prise en charge par les navigateurs et téléphones actuels. On les appelle aussi clés d&#39;accès. Plus aucun mot de passe.</p>
<ol>
<li>À l&#39;inscription, l&#39;appareil de l&#39;utilisateur crée une <strong>paire de clés</strong> pour votre site. La clé privée reste sur l&#39;appareil (elle est souvent synchronisée par le gestionnaire de mots de passe ou le compte de la plateforme). Le serveur ne stocke que la <strong>clé publique</strong>.</li>
<li>À la connexion, le serveur envoie un défi (challenge) aléatoire. L&#39;utilisateur déverrouille la clé privée avec son empreinte, son visage ou un code PIN, et l&#39;appareil signe le défi.</li>
<li>Le serveur vérifie la signature avec la clé publique.</li>
</ol>
<p>Pourquoi c&#39;est solide :</p>
<ul>
<li><strong>Rien à voler sur le serveur.</strong> Une fuite de la base ne donne aux attaquants que des clés publiques, inutilisables pour se connecter.</li>
<li><strong>Résistant au phishing.</strong> Une passkey est liée au domaine de votre site : une fausse page de connexion sur un autre domaine ne peut pas s&#39;en servir.</li>
<li><strong>Rien à deviner ni à réutiliser.</strong> Il n&#39;y a aucun secret partagé.</li>
</ul>
<p><strong>Points d&#39;attention :</strong> utilisez une librairie WebAuthn éprouvée côté serveur et prévoyez un moyen de récupération (une autre passkey, ou une procédure stricte) pour les utilisateurs qui perdent leur appareil. Comme l&#39;appareil vérifie une empreinte, un visage ou un code PIN avant de signer, une passkey compte pour deux facteurs en un : ce que vous possédez, déverrouillé par ce que vous savez ou ce que vous êtes.</p>
<p><strong>À utiliser pour :</strong> toute application, grand public ou professionnelle, qui peut la proposer, en général à côté d&#39;une connexion existante le temps que les utilisateurs changent.</p>
<h2 id="comparaison">Comparaison</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Méthode</th>
<th>Pour qui</th>
<th>Où se trouve la preuve</th>
<th>Révocable immédiatement ?</th>
</tr>
</thead>
<tbody><tr>
<td>Cookies de session</td>
<td>Des personnes dans un navigateur</td>
<td>Une session sur le serveur</td>
<td>Oui</td>
</tr>
<tr>
<td>Jetons JWT</td>
<td>Applications mobiles, API, services</td>
<td>Dans le jeton signé</td>
<td>Difficilement : durée courte</td>
</tr>
<tr>
<td>Clés d&#39;API</td>
<td>Scripts, backends, partenaires</td>
<td>Un hash de la clé sur le serveur</td>
<td>Oui</td>
</tr>
<tr>
<td>OAuth et OIDC</td>
<td>Des personnes, via un autre fournisseur</td>
<td>Chez le fournisseur, puis votre session ou vos jetons</td>
<td>Par votre propre session</td>
</tr>
<tr>
<td>Liens magiques</td>
<td>Des personnes avec une adresse e-mail</td>
<td>Un jeton à usage unique, puis une session</td>
<td>Oui</td>
</tr>
<tr>
<td>MFA</td>
<td>Des personnes, en seconde étape</td>
<td>Un secret partagé ou un appareil</td>
<td>Elle protège la connexion elle-même</td>
</tr>
<tr>
<td>Passkeys</td>
<td>Des personnes avec un appareil récent</td>
<td>Une clé privée sur l&#39;appareil de l&#39;utilisateur</td>
<td>Oui, supprimez la clé publique</td>
</tr>
</tbody></table>
</div>
<h2 id="laquelle-choisir">Laquelle choisir ?</h2>
<p>La plupart des applications combinent plusieurs méthodes. Quelques configurations courantes :</p>
<ul>
<li><strong>Une application web :</strong> des cookies de session, plus « Se connecter avec Google » si vos utilisateurs ont un compte Google. Proposez les passkeys ou la MFA, et exigez la MFA pour les administrateurs.</li>
<li><strong>Une application mobile avec une API :</strong> des jetons d&#39;accès à courte durée de vie et des refresh tokens, émis après une connexion par OIDC ou par votre propre page.</li>
<li><strong>Une API publique pour développeurs :</strong> des clés d&#39;API pour les appels de serveur à serveur, OAuth quand des applications tierces agissent pour vos utilisateurs.</li>
<li><strong>Des outils internes d&#39;entreprise :</strong> le SSO avec le fournisseur d&#39;identité de l&#39;entreprise, pour que personne n&#39;ait un mot de passe par outil.</li>
</ul>
<p>Et quel que soit votre choix : n&#39;écrivez pas votre propre cryptographie. Utilisez la gestion des sessions de votre framework, une librairie JWT, OAuth ou WebAuthn maintenue, ou un service d&#39;identité managé.</p>
<h2 id="en-bref">En bref</h2>
<ol>
<li><strong>Cookies de session</strong> : un ID aléatoire dans un cookie <code>HttpOnly</code> et <code>Secure</code>, les données sur le serveur. Simple et facile à révoquer.</li>
<li><strong>Jetons</strong> : un JWT signé que les serveurs vérifient sans interroger de base. Durée de vie courte, avec des refresh tokens.</li>
<li><strong>Clés d&#39;API</strong> : pour les programmes. Aléatoires, stockées sous forme de hash, renouvelables, jamais dans du code frontend.</li>
<li><strong>OAuth et OIDC</strong> : un autre fournisseur connecte vos utilisateurs ; l&#39;<code>id_token</code> d&#39;OIDC dit qui ils sont.</li>
<li><strong>Liens magiques</strong> : un lien à usage unique par e-mail à la place d&#39;un mot de passe.</li>
<li><strong>MFA</strong> : une seconde preuve, comme un code TOTP ou une clé de sécurité, en plus du mot de passe.</li>
<li><strong>Passkeys</strong> : une paire de clés sur l&#39;appareil de l&#39;utilisateur, avec rien à voler sur le serveur et aucune prise pour le phishing.</li>
</ol>
`,headings:[{id:`1-les-cookies-de-session`,text:`1. Les cookies de session`},{id:`2-les-jetons-jwt`,text:`2. Les jetons (JWT)`},{id:`3-les-cles-d-api`,text:`3. Les clés d'API`},{id:`4-oauth-2-0-et-openid-connect`,text:`4. OAuth 2.0 et OpenID Connect`},{id:`5-les-liens-magiques`,text:`5. Les liens magiques`},{id:`6-l-authentification-multifacteur-mfa`,text:`6. L'authentification multifacteur (MFA)`},{id:`7-les-passkeys`,text:`7. Les passkeys`},{id:`comparaison`,text:`Comparaison`},{id:`laquelle-choisir`,text:`Laquelle choisir ?`},{id:`en-bref`,text:`En bref`}],article:{urlPath:`/fr/blog/web/authentication-patterns/`,date:`2026-12-22`}})})}));