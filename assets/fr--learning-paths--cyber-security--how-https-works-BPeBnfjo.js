import{j as e,t}from"./LoaderHider-CjjCCztx.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-2y9u7xNk.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`cyber-security`,name:`la cybersécurité`,description:`Une roadmap de cybersécurité pas à pas pour débutants\xA0: réseaux, Linux, scripts, chiffrement, HTTPS, authentification et contrôle d'accès, OWASP Top 10, attaques web et leurs corrections, sécurité du cloud, réponse à incident, certifications et questions d'entretien.`,keywords:`roadmap cybersécurité, apprendre la cybersécurité, cybersécurité débutant, se former à la cybersécurité, formation cybersécurité gratuite, parcours cybersécurité, devenir analyste soc, hacking éthique, sécurité web, entretien cybersécurité`,level:`Beginner`,prerequisites:`aucun prérequis. Pas besoin de savoir programmer\xA0: vous lirez un peu de code en chemin, et vous écrirez de petits scripts.`,accentClassName:`bg-red-500`,stages:[{title:`Comment les ordinateurs communiquent`,description:`La plupart des attaques passent par un réseau. Avant de repérer un trafic étrange, il faut savoir à quoi ressemble un trafic normal.`,steps:[{id:`what-happens-when-you-type-a-url`,href:`/blog/web/what-happens-when-you-type-a-url/`,url:`/fr/learning-paths/cyber-security/what-happens-when-you-type-a-url/`,note:`Suivez une page de la barre d'adresse jusqu'à l'écran. Chaque étape du trajet (le DNS, la connexion, le serveur) est aussi un endroit à attaquer ou à défendre.`,minutes:25,title:`Que se passe-t-il quand vous tapez une URL et appuyez sur Entrée`,kind:`Article`},{id:`tcp-vs-udp`,href:`/blog/web/tcp-vs-udp/`,url:`/fr/learning-paths/cyber-security/tcp-vs-udp/`,note:`Paquets, adresses IP et ports. Un port ouvert est une porte d'entrée vers une machine\xA0: un travail de sécurité commence souvent par en faire la liste.`,minutes:20,title:`TCP ou UDP, la différence expliquée simplement`,kind:`Article`},{id:`how-dns-works`,href:`/blog/web/how-dns-works/`,url:`/fr/learning-paths/cyber-security/how-dns-works/`,note:`Le DNS transforme un nom en adresse. Celui qui peut modifier cette réponse peut envoyer vos visiteurs sur un faux site.`,minutes:25,title:`Comment fonctionne le DNS, expliqué étape par étape`,kind:`Article`},{id:`forward-proxy-vs-reverse-proxy`,href:`/blog/architecture/forward-proxy-vs-reverse-proxy/`,url:`/fr/learning-paths/cyber-security/forward-proxy-vs-reverse-proxy/`,note:`Les entreprises placent un proxy entre les utilisateurs et les serveurs pour filtrer et enregistrer le trafic. Apprenez quel côté protège chaque type de proxy.`,minutes:20,title:`Forward proxy ou reverse proxy, la différence expliquée simplement`,kind:`Article`},{id:`computer-networks-quiz`,href:`/quiz/computer-networks/`,url:`/fr/learning-paths/cyber-security/computer-networks-quiz/`,note:"Sous-réseaux, routes, NAT et `traceroute`. Relisez l'explication de chaque question ratée\xA0: ces notions reviennent dans toutes les parties suivantes.",minutes:10,title:`Quiz Réseaux informatiques`,kind:`Quiz`}]},{title:`Linux et petits scripts`,description:`Beaucoup de serveurs tournent sous Linux, et beaucoup d'outils de sécurité aussi. Prenez vos marques dans un terminal, puis laissez un script faire le travail répétitif.`,steps:[{id:`linux-command-line`,href:`/blog/cheatsheet/linux-command-line/`,url:`/fr/learning-paths/cyber-security/linux-command-line/`,note:`Lisez-le une fois, puis gardez-le ouvert. Les parties sur la recherche et le réseau sont celles qui vous serviront le plus en sécurité.`,minutes:20,title:`Aide-mémoire de la ligne de commande Linux`,kind:`Cheat sheet`},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/fr/learning-paths/cyber-security/linux-playground/`,note:"Un terminal Linux dans votre navigateur, où vous ne pouvez rien casser. Ne sautez pas `Chercher dans un log`, `Protéger une clé privée` et `Trouver le visiteur le plus actif`\xA0: ce sont de petites versions de vraies tâches de sécurité.",minutes:60,title:`Bac à sable terminal Linux`,kind:`Playground`},{id:`linux-file-permissions-explained`,href:`/blog/essentials/linux-file-permissions-explained/`,url:`/fr/learning-paths/cyber-security/linux-file-permissions-explained/`,note:"Qui peut lire, modifier ou exécuter un fichier. Voyez pourquoi `chmod 777` est une mauvaise solution, et pourquoi les attaquants cherchent les fichiers `setuid`.",minutes:30,title:`Comprendre les permissions des fichiers Linux, de chmod 755 à 644`,kind:`Article`},{id:`how-ssh-works`,href:`/blog/essentials/how-ssh-works/`,url:`/fr/learning-paths/cyber-security/how-ssh-works/`,note:"La façon habituelle de se connecter à un serveur. Lisez bien la partie sur sa sécurisation\xA0: des clés uniquement, et pas de connexion directe en `root`.",minutes:30,title:`Comment fonctionne SSH, expliqué étape par étape`,kind:`Article`},{id:`python-playground`,href:`/playgrounds/python/`,url:`/fr/learning-paths/cyber-security/python-playground/`,note:"Python est un choix courant pour les scripts de sécurité. `Compter les mots` repose sur la même idée que compter les connexions échouées de chaque adresse.",minutes:60,title:`Bac à sable Python`,kind:`Playground`}]},{title:`Garder les données secrètes`,description:`Le chiffrement cache les données, et le hachage prouve qu'elles n'ont pas changé. Les confondre est à l'origine de nombreuses fuites de mots de passe.`,steps:[{id:`hashing-vs-encryption-vs-encoding`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,url:`/fr/learning-paths/cyber-security/hashing-vs-encryption-vs-encoding/`,note:`Trois mots que l'on confond souvent. Base64 ne protège rien, et un mot de passe doit être haché, jamais chiffré.`,minutes:25,title:`Hachage, chiffrement et encodage expliqués simplement`,kind:`Article`},{id:`how-https-works`,href:`/blog/web/how-https-works/`,url:`/fr/learning-paths/cyber-security/how-https-works/`,note:`Voyez comment un navigateur et un serveur se mettent d'accord sur une clé secrète devant tout le monde, et ce qu'un certificat prouve vraiment.`,minutes:30,title:`Comment fonctionne HTTPS et son handshake TLS`,kind:`Article`},{id:`aws-encryption-and-secrets`,href:`/blog/aws/aws-encryption-and-secrets/`,url:`/fr/learning-paths/cyber-security/aws-encryption-and-secrets/`,note:`Les mêmes idées à l'œuvre dans un vrai cloud\xA0: des clés que vous ne voyez jamais, des données chiffrées sur le disque, et un endroit sûr pour les mots de passe.`,minutes:35,title:`Chiffrement et secrets sur AWS\xA0: KMS, chiffrement d'enveloppe et Secrets Manager`,kind:`Article`}]},{title:`Connexions et droits d'accès`,description:`Voler un mot de passe est souvent plus facile que de forcer un serveur. Apprenez comment une application vérifie qui vous êtes, puis ce que vous avez le droit de faire.`,steps:[{id:`authentication-patterns`,href:`/blog/web/authentication-patterns/`,url:`/fr/learning-paths/cyber-security/authentication-patterns/`,note:`Cookies, jetons, clés d'API, seconds facteurs et passkeys. Pour chacun, demandez-vous ce qui se passe si quelqu'un le vole.`,minutes:30,title:`7 méthodes d'authentification que tout développeur devrait connaître`,kind:`Article`},{id:`jwt-explained`,href:`/blog/web/jwt-explained/`,url:`/fr/learning-paths/cyber-security/jwt-explained/`,note:`Tout le monde peut lire un JWT\xA0; seule la signature empêche de le modifier. Les erreurs courantes, à la fin, sont de vrais bugs que les testeurs recherchent.`,minutes:30,title:`JWT expliqué, son fonctionnement et quand s'en passer`,kind:`Article`},{id:`oauth2-and-openid-connect-explained`,href:`/blog/web/oauth2-and-openid-connect-explained/`,url:`/fr/learning-paths/cyber-security/oauth2-and-openid-connect-explained/`,note:`Ce qui se passe derrière «\xA0Se connecter avec Google\xA0», et pourquoi l'application ne voit jamais votre mot de passe.`,minutes:35,title:`OAuth 2.0 et OpenID Connect expliqués, avec le flux authorization code et PKCE`,kind:`Article`},{id:`aws-iam-explained`,href:`/blog/aws/aws-iam-explained/`,url:`/fr/learning-paths/cyber-security/aws-iam-explained/`,note:`Donnez à chaque personne et à chaque programme seulement les droits nécessaires. Dans le cloud, une seule règle trop large peut tout ouvrir.`,minutes:35,title:`AWS IAM expliqué\xA0: utilisateurs, rôles et politiques pour les développeurs`,kind:`Article`}]},{title:`Les attaques web et leurs corrections`,description:`Apprenez chaque attaque avec sa correction. Ne testez que des systèmes qui vous appartiennent, ou pour lesquels vous avez une autorisation écrite\xA0: sans elle, même un scan sans danger peut être illégal.`,steps:[{id:`the-owasp-top-10-explained-with-examples`,href:`#coming-soon-l-owasp-top-10-expliqu-avec-des-exemples`,url:`/fr/learning-paths/cyber-security/the-owasp-top-10-explained-with-examples/`,note:`La liste la plus connue des risques de sécurité web. Elle vous donne la carte, et les mots qu'emploient les équipes de sécurité.`,minutes:45,title:`L'OWASP Top 10 expliqué avec des exemples`,kind:`Coming soon`,comingSoon:!0},{id:`sql-injection-and-prepared-statements`,href:`#coming-soon-injection-sql-et-requ-tes-pr-par-es`,url:`/fr/learning-paths/cyber-security/sql-injection-and-prepared-statements/`,note:`Un champ de connexion qui répond avec toute la table des utilisateurs. Voyez comment cela arrive, et la seule habitude à prendre pour l'éviter.`,minutes:30,title:`Injection SQL et requêtes préparées`,kind:`Coming soon`,comingSoon:!0},{id:`xss-and-csrf-explained-two-attacks-on-your-visitors`,href:`#coming-soon-xss-et-csrf-expliqu-s-deux-attaques-contre-vos-visiteurs`,url:`/fr/learning-paths/cyber-security/xss-and-csrf-explained-two-attacks-on-your-visitors/`,note:`L'une exécute le code de l'attaquant dans votre page. L'autre envoie une requête au nom de votre visiteur. Elles demandent des défenses différentes.`,minutes:40,title:`XSS et CSRF expliqués\xA0: deux attaques contre vos visiteurs`,kind:`Coming soon`,comingSoon:!0},{id:`cors-explained`,href:`/blog/web/cors-explained/`,url:`/fr/learning-paths/cyber-security/cors-explained/`,note:`Le navigateur empêche un site de lire les réponses d'un autre. Lisez bien la partie sur ce que CORS ne fait pas\xA0: beaucoup de gens pensent qu'il protège le serveur.`,minutes:25,title:`Pourquoi CORS bloque votre fetch et comment le corriger`,kind:`Article`},{id:`cyber-security-quiz`,href:`/quiz/cyber-security/`,url:`/fr/learning-paths/cyber-security/cyber-security-quiz/`,note:`Liens de phishing, requêtes dangereuses, clé divulguée, rançongiciel. Dites pourquoi chaque mauvaise réponse est fausse avant de lire l'explication.`,minutes:10,title:`Quiz Cybersécurité`,kind:`Quiz`},{id:`build-a-home-security-lab-practice-attacks-safely-and-legally`,href:`#coming-soon-cr-er-un-labo-de-s-curit-chez-soi-s-exercer-aux-attaques-sans-danger-et-en-toute-l-galit-`,url:`/fr/learning-paths/cyber-security/build-a-home-security-lab-practice-attacks-safely-and-legally/`,note:`Lancez une application vulnérable exprès, sur un réseau coupé du reste. Vous pouvez l'attaquer autant que vous voulez, puis la corriger.`,minutes:90,title:`Créer un labo de sécurité chez soi\xA0: s'exercer aux attaques sans danger et en toute légalité`,kind:`Coming soon`,comingSoon:!0}]},{title:`Protéger, détecter, réagir`,description:`Aucune défense n'arrête tout. Une bonne équipe complique les attaques, les remarque tôt, et sait quoi faire le jour où cela tourne mal.`,steps:[{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/fr/learning-paths/cyber-security/rate-limiter/`,note:`Un programme peut essayer des milliers de mots de passe par minute. Une limite par compte et par adresse le ralentit beaucoup.`,minutes:40,title:`Concevoir un rate limiter pour une API`,kind:`Article`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/fr/learning-paths/cyber-security/git-playground/`,note:`Travailler en sécurité, c'est aussi lire le code des autres et son historique. Apprenez ici les commits et les branches, avant l'étape suivante.`,minutes:45,title:`Bac à sable Git`,kind:`Playground`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/fr/learning-paths/cyber-security/gitleaks-explained/`,note:`Trouvez les mots de passe et les clés oubliés dans un dépôt Git, y compris dans les anciens commits. Si vous en trouvez une, remplacez d'abord la clé, puis faites le ménage.`,minutes:25,title:`Gitleaks expliqué\xA0: trouver les secrets dans votre dépôt Git`,kind:`Article`},{id:`reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack`,href:`#coming-soon-lire-les-logs-de-s-curit-quoi-sert-un-siem-et-comment-rep-rer-une-attaque`,url:`/fr/learning-paths/cyber-security/reading-security-logs-what-a-siem-does-and-how-to-spot-an-attack/`,note:`Cent connexions échouées, puis une qui réussit. Apprenez à voir l'histoire derrière les lignes, et à distinguer une vraie alerte du bruit.`,minutes:45,title:`Lire les logs de sécurité\xA0: à quoi sert un SIEM et comment repérer une attaque`,kind:`Coming soon`,comingSoon:!0},{id:`incident-response-step-by-step-contain-remove-recover-learn`,href:`#coming-soon-la-r-ponse-incident-pas-pas-contenir-liminer-r-tablir-apprendre`,url:`/fr/learning-paths/cyber-security/incident-response-step-by-step-contain-remove-recover-learn/`,note:`Qui appeler, quoi débrancher et que garder comme preuve. Décidez-le avant l'attaque, pas pendant.`,minutes:40,title:`La réponse à incident pas à pas\xA0: contenir, éliminer, rétablir, apprendre`,kind:`Coming soon`,comingSoon:!0}]},{title:`Décrocher un premier poste en sécurité`,description:`La sécurité regroupe plusieurs métiers. Choisissez celui que vous visez, prouvez ce que vous savez faire, et préparez-vous à l'expliquer simplement.`,steps:[{id:`cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer`,href:`#coming-soon-les-m-tiers-de-la-cybers-curit-compar-s-analyste-soc-pentester-ing-nieur-s-curit-`,url:`/fr/learning-paths/cyber-security/cyber-security-jobs-compared-soc-analyst-penetration-tester-security-engineer/`,note:`L'un surveille les alertes, l'autre attaque avec une autorisation, le troisième construit les défenses. Comparez leurs journées avant de choisir.`,minutes:25,title:`Les métiers de la cybersécurité comparés\xA0: analyste SOC, pentester, ingénieur sécurité`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-certifications-for-beginners-which-one-to-choose`,href:`#coming-soon-les-certifications-de-cybers-curit-pour-d-butants-laquelle-choisir`,url:`/fr/learning-paths/cyber-security/cyber-security-certifications-for-beginners-which-one-to-choose/`,note:`Une certification peut aider votre CV à être lu, mais ne remplace pas la pratique. Regardez ce que demandent les offres d'emploi près de chez vous avant de payer.`,minutes:25,title:`Les certifications de cybersécurité pour débutants\xA0: laquelle choisir`,kind:`Coming soon`,comingSoon:!0},{id:`cyber-security-interview-questions-and-answers`,href:`#coming-soon-questions-d-entretien-en-cybers-curit-avec-r-ponses`,url:`/fr/learning-paths/cyber-security/cyber-security-interview-questions-and-answers/`,note:`Attendez-vous à expliquer une attaque et sa correction avec des mots simples, et à dire ce que vous feriez en premier après une alerte.`,minutes:60,title:`Questions d'entretien en cybersécurité, avec réponses`,kind:`Coming soon`,comingSoon:!0},{id:`devops-interview-questions`,href:`/interview/devops/`,url:`/fr/learning-paths/cyber-security/devops-interview-questions/`,note:`Les équipes de sécurité travaillent tous les jours avec les équipes DevOps. Lisez les questions sur les secrets, les attaques de la chaîne d'approvisionnement, les logs et les alertes.`,minutes:45,title:`Questions d'entretien DevOps`,kind:`Interview questions`}]}]},stepId:`how-https-works`,html:`<p>Regardez votre barre d&#39;adresse : la plupart des sites commencent par <code>https://</code>. Avec un simple <code>http://</code>, tout ce que vous envoyez circule en texte lisible. Quiconque se trouve sur le chemin, comme le Wi-Fi d&#39;un café, votre fournisseur d&#39;accès à internet ou un routeur piraté, peut lire vos mots de passe et vos cookies, et même modifier la page avant qu&#39;elle ne vous parvienne. HTTPS règle ce problème, en quelques millisecondes, avant que le premier octet de la page ne circule.</p>
<h2 id="http-et-https">HTTP et HTTPS</h2>
<p>HTTPS n&#39;est pas un autre protocole pour les pages web. C&#39;est le même HTTP, avec les mêmes <code>GET /</code> et <code>200 OK</code>, transporté dans une connexion chiffrée créée par <strong>TLS</strong> (Transport Layer Security).</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>HTTP</th>
<th>HTTPS</th>
</tr>
</thead>
<tbody><tr>
<td>Port par défaut</td>
<td><code>80</code></td>
<td><code>443</code></td>
</tr>
<tr>
<td>D&#39;autres peuvent-ils le lire ?</td>
<td>Oui, c&#39;est du texte en clair</td>
<td>Non, c&#39;est chiffré</td>
</tr>
<tr>
<td>Peuvent-ils le modifier ?</td>
<td>Oui, sans que personne ne le voie</td>
<td>Toute modification est détectée</td>
</tr>
<tr>
<td>Qui répond ?</td>
<td>Aucune preuve</td>
<td>Le serveur prouve son nom avec un certificat</td>
</tr>
<tr>
<td>Barre d&#39;adresse du navigateur</td>
<td>« Non sécurisé »</td>
<td>Normale, parfois avec un cadenas</td>
</tr>
</tbody></table>
</div>
<p>Vous entendrez encore parler de « SSL ». SSL était l&#39;ancien protocole, que TLS a remplacé en 1999. Toutes les versions de SSL sont aujourd&#39;hui cassées et désactivées, mais le nom est resté : on dit « certificat SSL » pour parler d&#39;un certificat TLS. Aujourd&#39;hui, la plupart des connexions utilisent TLS 1.3 (de 2018) ou TLS 1.2 (de 2008).</p>
<h2 id="ce-que-tls-vous-apporte">Ce que TLS vous apporte</h2>
<p>TLS fait trois promesses :</p>
<ol>
<li><strong>Le chiffrement.</strong> Seuls votre navigateur et le serveur peuvent lire les données. Quelqu&#39;un qui enregistre le trafic ne voit que des octets qui semblent aléatoires.</li>
<li><strong>L&#39;intégrité.</strong> Chaque morceau de données porte une valeur de contrôle. Si quelqu&#39;un change un seul octet en route, l&#39;autre côté s&#39;en aperçoit et coupe la connexion.</li>
<li><strong>L&#39;authentification.</strong> Le serveur prouve qu&#39;il est bien <code>example.com</code>, avec un certificat. Sans cela, vous pourriez avoir une connexion parfaitement chiffrée avec un attaquant.</li>
</ol>
<p>Notez ce que TLS <em>ne cache pas</em> : l&#39;adresse IP à laquelle vous vous connectez et, dans la plupart des connexions actuelles, le nom du site, envoyé en clair pour que le serveur sache quel certificat présenter. Le chemin, les en-têtes et la page elle-même sont chiffrés.</p>
<h2 id="le-handshake-tls-1-3-etape-par-etape">Le handshake TLS 1.3, étape par étape</h2>
<p>Avant que le navigateur n&#39;envoie <code>GET /</code>, le serveur et lui se mettent d&#39;accord sur des clés. C&#39;est le <strong>handshake</strong> (la « poignée de main »). Voici ce qui se passe avec TLS 1.3 quand vous ouvrez <code>https://example.com</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Navigateur                                   Serveur</span></span>
<span class="line"><span>   |  Connexion TCP au port 443                |</span></span>
<span class="line"><span>   |------------------------------------------>|</span></span>
<span class="line"><span>   |  ClientHello : versions, algorithmes,     |</span></span>
<span class="line"><span>   |  key share                                |</span></span>
<span class="line"><span>   |------------------------------------------>|</span></span>
<span class="line"><span>   |  ServerHello : algorithme choisi,         |</span></span>
<span class="line"><span>   |  key share                                |</span></span>
<span class="line"><span>   |&#x3C;------------------------------------------|</span></span>
<span class="line"><span>   |  (chiffré à partir d'ici)                 |</span></span>
<span class="line"><span>   |  Certificate, CertificateVerify, Finished |</span></span>
<span class="line"><span>   |&#x3C;------------------------------------------|</span></span>
<span class="line"><span>   |  Finished + GET /                         |</span></span>
<span class="line"><span>   |------------------------------------------>|</span></span>
<span class="line"><span>   |  200 OK + la page                         |</span></span>
<span class="line"><span>   |&#x3C;------------------------------------------|</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ol>
<li><strong>La connexion TCP.</strong> Tout commence par une connexion TCP ordinaire au port 443 (voir le <a href="/fr/visualizers/tcp-handshake/">visualiseur du handshake TCP</a>). Les connexions HTTP/3, plus récentes, passent par QUIC, qui intègre TLS 1.3, mais l&#39;idée des étapes ci-dessous reste la même.</li>
<li><strong>ClientHello.</strong> Le navigateur annonce les versions de TLS et les algorithmes de chiffrement qu&#39;il accepte, et envoie une valeur aléatoire, le nom du site (car un serveur peut héberger beaucoup de sites) et une <strong>key share</strong> : sa moitié d&#39;un échange de clés.</li>
<li><strong>ServerHello.</strong> Le serveur choisit une version et un algorithme, et envoie sa propre key share.</li>
<li><strong>Le secret partagé.</strong> À partir des deux key shares, chaque côté calcule le même secret. Le secret lui-même ne traverse jamais le réseau : quelqu&#39;un qui enregistre les deux key shares ne peut toujours pas le retrouver. C&#39;est l&#39;échange de clés <strong>Diffie-Hellman</strong> (en pratique, sa version à courbes elliptiques, ECDHE). À partir de là, tout est chiffré.</li>
<li><strong>Le certificat et la preuve.</strong> Le serveur envoie son certificat, puis un message <strong>CertificateVerify</strong> : une signature de tout le handshake, faite avec la clé privée qui correspond au certificat. N&#39;importe qui peut copier un certificat, puisqu&#39;il est public, mais seul son vrai propriétaire a la clé privée, donc lui seul peut produire cette signature.</li>
<li><strong>Finished.</strong> Les deux côtés envoient un message <code>Finished</code>, une valeur de contrôle calculée sur tout ce qui a été échangé jusque-là. Si un attaquant a modifié un message du handshake, par exemple pour imposer un algorithme plus faible, les valeurs ne correspondent pas et la connexion s&#39;arrête.</li>
<li><strong>La requête.</strong> Le navigateur envoie son <code>Finished</code> et sa première requête ensemble. La page revient chiffrée.</li>
</ol>
<p>Cela fait <strong>un seul aller-retour</strong> avant l&#39;envoi de la requête. TLS 1.2 en demandait deux. Et quand vous revenez sur un site visité récemment, TLS 1.3 peut reprendre l&#39;ancienne session, et même envoyer la première requête dans le tout premier message (« 0-RTT »), avec quelques limites, car ces données envoyées en avance peuvent être rejouées.</p>
<h2 id="les-certificats-et-la-confiance">Les certificats et la confiance</h2>
<p>Un certificat est un petit document signé qui dit, en gros : « la clé publique que voici appartient à <code>example.com</code>, jusqu&#39;en mars 2027, signé : une autorité de certification ». Vous pouvez le voir avec <code>curl -v</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -v</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> https://example.com</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -o</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> /dev/null</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>* Connected to example.com (203.0.113.10) port 443</span></span>
<span class="line"><span>* SSL connection using TLSv1.3 / TLS_AES_256_GCM_SHA384</span></span>
<span class="line"><span>* Server certificate:</span></span>
<span class="line"><span>*  subject: CN=example.com</span></span>
<span class="line"><span>*  start date: Dec  4 00:00:00 2026 GMT</span></span>
<span class="line"><span>*  expire date: Mar  4 23:59:59 2027 GMT</span></span>
<span class="line"><span>*  subjectAltName: host "example.com" matched cert's "example.com"</span></span>
<span class="line"><span>*  issuer: C=US; O=Example CA; CN=Example Issuing CA</span></span>
<span class="line"><span>*  SSL certificate verify ok.</span></span>
<span class="line"><span>> GET / HTTP/2</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Les lignes exactes dépendent de votre version de curl et de la librairie TLS qu&#39;il utilise. Pour regarder de plus près, <code>openssl s_client</code> affiche toute la chaîne :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> s_client</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -connect</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com:443</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -servername</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> example.com</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> &#x3C;</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/dev/null</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h3 id="comment-votre-navigateur-decide-de-faire-confiance">Comment votre navigateur décide de faire confiance</h3>
<p>Une <strong>autorité de certification</strong> (CA, pour certificate authority) est une organisation qui vérifie que vous contrôlez un domaine, en général en vous demandant de placer un jeton sur le site ou dans un enregistrement DNS, puis signe votre certificat. Votre navigateur et votre système d&#39;exploitation sont livrés avec une liste de quelques dizaines à quelques centaines de <strong>CA racines</strong> de confiance.</p>
<p>Les CA racines signent rarement les certificats des sites directement. Il y a plutôt une <strong>chaîne</strong> :</p>
<ol>
<li>Le certificat du site est signé par une <strong>CA intermédiaire</strong>.</li>
<li>Le certificat de l&#39;intermédiaire est signé par une <strong>CA racine</strong>.</li>
<li>La racine est dans le magasin de confiance de votre appareil, donc la chaîne s&#39;arrête là.</li>
</ol>
<p>Le serveur envoie son certificat et les intermédiaires ; le navigateur vérifie chaque signature jusqu&#39;à une racine à laquelle il fait confiance. Il vérifie aussi que :</p>
<ul>
<li>le nom que vous avez tapé figure dans le certificat (dans la liste <em>Subject Alternative Name</em>) ;</li>
<li>le certificat n&#39;a pas expiré et n&#39;est pas utilisé avant sa date de début ;</li>
<li>le certificat n&#39;a pas été révoqué, quand le navigateur peut le savoir.</li>
</ul>
<p>Si une vérification échoue, vous voyez l&#39;avertissement en pleine page, du genre « Votre connexion n&#39;est pas privée ». La plupart du temps, la cause est banale : un certificat expiré, un intermédiaire manquant sur le serveur, ou un certificat pour <code>www.example.com</code> utilisé sur <code>example.com</code>.</p>
<h3 id="obtenir-un-certificat">Obtenir un certificat</h3>
<p>Des services comme Let&#39;s Encrypt délivrent des certificats gratuitement, par le protocole ACME, et des outils comme Certbot, ou votre serveur web, les renouvellent automatiquement. La durée de vie des certificats ne cesse de raccourcir : le renouvellement automatique est la bonne solution. La plupart des hébergeurs et des CDN s&#39;occupent de tout cela pour vous.</p>
<h2 id="deux-sortes-de-cles">Deux sortes de clés</h2>
<p>TLS utilise deux sortes de cryptographie, chacune là où elle est la meilleure.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>À clé publique (asymétrique)</th>
<th>Symétrique</th>
</tr>
</thead>
<tbody><tr>
<td>Clés</td>
<td>Une paire : une clé publique et une clé privée</td>
<td>Une seule clé secrète partagée</td>
</tr>
<tr>
<td>Sert à</td>
<td>Prouver qui vous êtes, se mettre d&#39;accord sur un secret</td>
<td>Chiffrer toutes les données</td>
</tr>
<tr>
<td>Vitesse</td>
<td>Lente</td>
<td>Très rapide, souvent assurée par le matériel</td>
</tr>
<tr>
<td>Exemples</td>
<td>ECDHE (échange de clés), RSA ou ECDSA (signatures)</td>
<td>AES-GCM, ChaCha20-Poly1305</td>
</tr>
</tbody></table>
</div>
<p>Le handshake utilise donc la cryptographie à clé publique une seule fois, pour prouver l&#39;identité du serveur et se mettre d&#39;accord sur un secret. Les deux côtés tirent ensuite des <strong>clés de session</strong> de ce secret, et le reste de la connexion utilise un chiffrement symétrique rapide. Voilà pourquoi HTTPS ralentit à peine les appels vidéo et les gros téléchargements.</p>
<h3 id="la-confidentialite-persistante">La confidentialité persistante</h3>
<p>Dans TLS 1.3, les key shares sont neuves à chaque connexion, puis jetées. Si quelqu&#39;un enregistre votre trafic aujourd&#39;hui et vole la clé privée du serveur l&#39;année prochaine, il ne peut toujours pas déchiffrer les anciens enregistrements : la clé privée n&#39;a servi qu&#39;à signer, jamais à protéger les clés de session. C&#39;est la <strong>confidentialité persistante</strong> (forward secrecy). Les anciennes configurations TLS qui utilisaient l&#39;échange de clés RSA ne l&#39;avaient pas, et c&#39;est une des raisons pour lesquelles TLS 1.3 a supprimé cette option.</p>
<h2 id="les-erreurs-courantes">Les erreurs courantes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Erreur</th>
<th>Ce qui se passe</th>
<th>Solution</th>
</tr>
</thead>
<tbody><tr>
<td>Le certificat expire</td>
<td>Chaque visiteur voit un avertissement</td>
<td>Automatiser le renouvellement, et surveiller la date d&#39;expiration</td>
</tr>
<tr>
<td>Le serveur n&#39;envoie pas l&#39;intermédiaire</td>
<td>Marche dans certains navigateurs, échoue dans curl ou sur téléphone</td>
<td>Servir la chaîne complète (<code>fullchain.pem</code> avec Let&#39;s Encrypt)</td>
</tr>
<tr>
<td>Contenu mixte</td>
<td>Une page HTTPS charge un script en HTTP ; le navigateur le bloque</td>
<td>Charger chaque ressource en <code>https://</code></td>
</tr>
<tr>
<td>Désactiver les vérifications « pour que ça marche »</td>
<td><code>curl -k</code> ou <code>verify=False</code> dans le code accepte n&#39;importe quel certificat</td>
<td>Corriger le certificat ou ajouter la bonne CA, ne jamais sauter la vérification</td>
</tr>
<tr>
<td>HTTP toujours accessible</td>
<td>La première visite peut être interceptée avant la redirection</td>
<td>Rediriger vers HTTPS et envoyer <code>Strict-Transport-Security</code></td>
</tr>
</tbody></table>
</div>
<p>Un bon en-tête <code>Strict-Transport-Security</code> dit au navigateur d&#39;utiliser désormais HTTPS pour votre site, même si quelqu&#39;un tape <code>http://</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Strict-Transport-Security: max-age=31536000; includeSubDomains</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li>HTTPS, c&#39;est HTTP envoyé dans une connexion TLS, sur le port 443 par défaut.</li>
<li>TLS apporte le chiffrement, l&#39;intégrité et l&#39;authentification.</li>
<li>Dans le handshake TLS 1.3, les deux côtés échangent des key shares et calculent le même secret sans jamais l&#39;envoyer, en un seul aller-retour.</li>
<li>Le serveur prouve son identité avec un certificat, et une signature faite avec la clé privée correspondante.</li>
<li>Votre navigateur fait confiance au certificat si une chaîne de signatures mène à une CA racine qu&#39;il connaît déjà, si le nom correspond et si les dates sont valides.</li>
<li>Après le handshake, un chiffrement symétrique rapide avec des clés de session neuves protège toutes les données, ce qui apporte aussi la confidentialité persistante.</li>
</ol>
`,headings:[{id:`http-et-https`,text:`HTTP et HTTPS`},{id:`ce-que-tls-vous-apporte`,text:`Ce que TLS vous apporte`},{id:`le-handshake-tls-1-3-etape-par-etape`,text:`Le handshake TLS 1.3, étape par étape`},{id:`les-certificats-et-la-confiance`,text:`Les certificats et la confiance`},{id:`deux-sortes-de-cles`,text:`Deux sortes de clés`},{id:`les-erreurs-courantes`,text:`Les erreurs courantes`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],article:{urlPath:`/fr/blog/web/how-https-works/`,date:`2026-12-22`}})})}));