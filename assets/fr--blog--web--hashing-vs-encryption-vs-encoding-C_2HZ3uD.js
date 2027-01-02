import{j as e,t}from"./LoaderHider-CjjCCztx.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-C5tdVgf9.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Hachage, chiffrement et encodage expliqués simplement`,description:`Ce que font l'encodage, le chiffrement et le hachage, avec des commandes à essayer (base64, openssl, sha256sum), pourquoi Base64 n'est pas une protection, comment stocker les mots de passe avec un hash lent et salé, et comment choisir.`,date:`2026-12-22`,urlPath:`/fr/blog/web/hashing-vs-encryption-vs-encoding/`,html:`<p>L&#39;encodage, le chiffrement et le hachage transforment tous des données lisibles en une suite de lettres qui semble aléatoire. C&#39;est pour cela qu&#39;on les confond, et que des mots de passe finissent « protégés » par du Base64. Pourtant, leurs rôles sont très différents :</p>
<ul>
<li><strong>L&#39;encodage</strong> change la façon d&#39;écrire les données, pour qu&#39;un autre système puisse les transporter. Tout le monde peut revenir en arrière.</li>
<li><strong>Le chiffrement</strong> cache les données avec une clé. Seule une personne qui a la clé peut les retrouver.</li>
<li><strong>Le hachage</strong> calcule une empreinte de taille fixe des données. Personne ne peut revenir en arrière ; on peut seulement comparer.</li>
</ul>
<p>La suite de l&#39;article montre chacun avec des commandes à lancer dans un terminal (Linux, macOS ou WSL sous Windows), puis explique comment choisir.</p>
<h2 id="vue-d-ensemble">Vue d&#39;ensemble</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Encodage</th>
<th>Chiffrement</th>
<th>Hachage</th>
</tr>
</thead>
<tbody><tr>
<td>But</td>
<td>Transporter des données sans les abîmer</td>
<td>Garder des données secrètes</td>
<td>Vérifier des données sans les conserver</td>
</tr>
<tr>
<td>Clé nécessaire</td>
<td>Non</td>
<td>Oui</td>
<td>Non (un sel pour les mots de passe)</td>
</tr>
<tr>
<td>Réversible</td>
<td>Oui, par tout le monde</td>
<td>Oui, avec la clé</td>
<td>Non</td>
</tr>
<tr>
<td>Taille du résultat</td>
<td>Augmente avec l&#39;entrée</td>
<td>Augmente avec l&#39;entrée</td>
<td>Toujours la même (32 octets pour SHA-256)</td>
</tr>
<tr>
<td>Exemples</td>
<td>Base64, encodage d&#39;URL, UTF-8</td>
<td>AES, ChaCha20, RSA</td>
<td>SHA-256, bcrypt, Argon2</td>
</tr>
<tr>
<td>Usage typique</td>
<td>Pièces jointes, URL <code>data:</code>, parties d&#39;un JWT</td>
<td>Fichiers, disques, trafic HTTPS, jetons d&#39;API</td>
<td>Mots de passe, sommes de contrôle, commits Git</td>
</tr>
</tbody></table>
</div>
<h2 id="l-encodage-changer-le-format-pas-la-confidentialite">L&#39;encodage : changer le format, pas la confidentialité</h2>
<p>Certains systèmes ne savent traiter que du texte. Les e-mails, le JSON, les URL et les en-têtes HTTP ont tous été conçus pour un jeu de caractères limité : impossible d&#39;y déposer des octets bruts (une image, une clé, un fichier binaire). L&#39;encodage réécrit ces octets avec les seuls caractères que le système accepte.</p>
<p><strong>Base64</strong> est le plus courant. Il utilise 64 caractères sûrs (<code>A</code>–<code>Z</code>, <code>a</code>–<code>z</code>, <code>0</code>–<code>9</code>, <code>+</code> et <code>/</code>), avec <code>=</code> pour compléter la fin :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">echo</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -n</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> hello</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> |</span><span style="color:#953800;--shiki-dark:#FFA657"> base64</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># aGVsbG8=</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">echo</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> aGVsbG8=</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> |</span><span style="color:#953800;--shiki-dark:#FFA657"> base64</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -d</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># hello</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>-n</code> empêche <code>echo</code> d&#39;ajouter un retour à la ligne, qui changerait le résultat. Il n&#39;y a ni clé ni mot de passe : <code>base64 -d</code> décode tout ce qui est encodé en Base64. Le résultat est aussi plus gros d&#39;environ un tiers, car 3 octets deviennent 4 caractères.</p>
<p>Vous croisez Base64 dans les pièces jointes des e-mails, les URL <code>data:</code> en CSS et en HTML, les en-têtes d&#39;authentification HTTP Basic et les trois parties d&#39;un <a href="/fr/blog/web/jwt-explained/">JWT</a>. Collez n&#39;importe quel JWT dans un décodeur et vous pourrez lire son payload (contenu), car il est seulement encodé, pas chiffré.</p>
<p>D&#39;autres encodages que vous utilisez tous les jours :</p>
<ul>
<li><strong>L&#39;encodage d&#39;URL</strong> (percent encoding) : une espace devient <code>%20</code> et <code>&amp;</code> devient <code>%26</code>, pour ne pas casser l&#39;URL.</li>
<li><strong>UTF-8</strong> : transforme le texte en octets, par exemple <code>é</code> en deux octets, <code>C3 A9</code>.</li>
<li><strong>L&#39;hexadécimal</strong> : écrit chaque octet avec deux caractères parmi <code>0</code>–<code>9</code> et <code>a</code>–<code>f</code>.</li>
</ul>
<p>La règle : <strong>l&#39;encodage sert à la compatibilité, jamais à la sécurité.</strong> Si un fichier de configuration ou une base de données contient une chaîne en Base64, considérez-la comme du texte en clair, car tous ceux qui la voient peuvent la lire.</p>
<h2 id="le-chiffrement-cacher-des-donnees-avec-une-cle">Le chiffrement : cacher des données avec une clé</h2>
<p>Le chiffrement brouille les données pour que seule une personne qui a la bonne clé puisse les lire. Le résultat s&#39;appelle le texte chiffré. Ici, <code>openssl</code> chiffre <code>hello</code> avec AES-256 et le mot de passe <code>secret</code> :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">echo</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -n</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> hello</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ></span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.txt</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> aes256</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -pbkdf2</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -k</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> secret</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -in</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.txt</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># U2FsdGVkX1/tAr8WoKKYkER8ECzlwa7jWc6v8DfTMBk=</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> aes256</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -pbkdf2</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -k</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> secret</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -in</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.txt</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># U2FsdGVkX183BHetE1aW2dFRKQjGZLPFuKEjtmHwpgM=</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>La même entrée donne un résultat différent à chaque fois, car <code>openssl</code> y mélange un <strong>sel</strong> (salt) aléatoire. C&#39;est voulu : en voyant deux textes chiffrés, on ne peut pas savoir qu&#39;ils cachent le même message. Votre résultat sera différent de celui-ci pour la même raison. (<code>-pbkdf2</code> transforme le mot de passe en clé de façon lente et sûre, et <code>-a</code> affiche le résultat en Base64 : chiffrement et encodage sont donc utilisés ensemble ici.)</p>
<p>Pour relire le message, déchiffrez-le avec <code>-d</code> et le même mot de passe :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> aes256</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -pbkdf2</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -k</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> secret</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -in</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.txt</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> ></span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.enc</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> aes256</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -d</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -pbkdf2</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -k</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> secret</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -in</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.enc</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># hello</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> aes256</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -d</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -pbkdf2</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -a</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -k</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> wrong</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -in</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> msg.enc</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># bad decrypt</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Un mot de passe écrit dans une commande reste dans l&#39;historique du shell. Dans de vrais scripts, retirez donc <code>-k</code> et laissez <code>openssl</code> vous le demander.</p>
<h3 id="chiffrement-symetrique-et-asymetrique">Chiffrement symétrique et asymétrique</h3>
<p>Il existe deux familles :</p>
<ul>
<li>Le chiffrement <strong>symétrique</strong> utilise une seule clé pour verrouiller et déverrouiller, comme dans l&#39;exemple AES ci-dessus. Il est rapide et protège donc de gros volumes : fichiers, disques, bases de données et trafic d&#39;une connexion HTTPS. Le plus difficile est de partager la clé en toute sécurité.</li>
<li>Le chiffrement <strong>asymétrique</strong> (à clé publique) utilise une paire de clés. Tout le monde peut verrouiller des données avec votre <strong>clé publique</strong>, mais seule votre <strong>clé privée</strong> les déverrouille. RSA et la cryptographie sur les courbes elliptiques sont les plus répandus. Il est bien plus lent : il sert donc surtout à se mettre d&#39;accord sur des clés et à signer.</li>
</ul>
<p>HTTPS utilise les deux : la cryptographie à clé publique pendant le handshake TLS, pour prouver l&#39;identité du serveur et convenir d&#39;une clé partagée, puis le chiffrement symétrique pour le reste de la connexion. <a href="/fr/blog/web/how-https-works/">Comment fonctionne HTTPS</a> détaille les étapes.</p>
<p>Utilisez le chiffrement quand vous <strong>aurez besoin de retrouver les données d&#39;origine</strong> : un jeton d&#39;API que votre application envoie à un autre service, l&#39;adresse d&#39;un client, un fichier de sauvegarde.</p>
<h2 id="le-hachage-une-empreinte-a-sens-unique">Le hachage : une empreinte à sens unique</h2>
<p>Une fonction de hachage transforme n&#39;importe quelle entrée, un mot ou un fichier de 4 Go, en une courte empreinte de taille fixe, le hash. SHA-256 donne toujours 256 bits, écrits avec 64 caractères hexadécimaux :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">echo</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -n</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> hello</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> |</span><span style="color:#953800;--shiki-dark:#FFA657"> sha256sum</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824  -</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">echo</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -n</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> Hello</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> |</span><span style="color:#953800;--shiki-dark:#FFA657"> sha256sum</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># 185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969  -</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>(Sous macOS, utilisez <code>shasum -a 256</code> à la place de <code>sha256sum</code>.) Une bonne fonction de hachage a trois propriétés :</p>
<ol>
<li><strong>Déterministe</strong> : la même entrée donne toujours le même hash, sur n&#39;importe quelle machine.</li>
<li><strong>À sens unique</strong> : il n&#39;y a ni clé ni « dé-hachage ». Avec le hash seul, la seule façon de trouver l&#39;entrée est d&#39;essayer des valeurs et de les hacher.</li>
<li><strong>Petit changement, grande différence</strong> : changer une seule lettre, <code>h</code> en <code>H</code>, donne un hash qui semble sans aucun rapport. Trouver deux entrées qui ont le même hash (une collision) doit être impossible en pratique.</li>
</ol>
<p>Les hash sont donc parfaits pour vérifier des données sans les conserver ni leur faire confiance :</p>
<ul>
<li><strong>Téléchargements</strong> : un projet publie le SHA-256 d&#39;un fichier ; vous hachez ce que vous avez téléchargé et vous comparez. Un seul octet modifié donne un hash différent.</li>
<li><strong>Git</strong> : chaque commit, fichier et dossier est désigné par son hash, donc l&#39;historique ne peut pas être modifié en silence.</li>
<li><strong>Cache et déduplication</strong> : le même contenu donne le même hash, qui fait donc une bonne clé.</li>
</ul>
<p>MD5 et SHA-1 sont cassés : des chercheurs savent créer des collisions volontairement. Ne les utilisez pas pour la sécurité ; préférez SHA-256 ou plus récent. (Git utilise encore SHA-1 par défaut, avec une détection de collisions en plus, et passe peu à peu à SHA-256.)</p>
<h2 id="comment-stocker-les-mots-de-passe">Comment stocker les mots de passe</h2>
<p>C&#39;est avec les mots de passe que la différence compte le plus. Votre serveur doit vérifier un mot de passe à chaque connexion, mais il ne doit jamais pouvoir l&#39;afficher, même à un administrateur, même après une fuite de la base. C&#39;est exactement ce qu&#39;apporte un hash.</p>
<p>À l&#39;inscription, le serveur stocke un hash du mot de passe. À la connexion :</p>
<ol>
<li>L&#39;utilisateur envoie son adresse e-mail et son mot de passe par HTTPS.</li>
<li>Le serveur charge le hash enregistré pour cette adresse.</li>
<li>Il hache le mot de passe saisi, avec le même sel et les mêmes réglages, puis compare les deux hash.</li>
<li>S&#39;ils sont identiques, le mot de passe était le bon. Le vrai mot de passe n&#39;a jamais été stocké.</li>
</ol>
<p>Mais un simple SHA-256 du mot de passe <strong>ne suffit pas</strong>, pour deux raisons :</p>
<ul>
<li><strong>C&#39;est trop rapide.</strong> Un GPU moderne calcule des milliards de hash SHA-256 par seconde : un attaquant qui a votre base peut essayer tous les mots de passe courants en quelques minutes.</li>
<li><strong>Même mot de passe, même hash.</strong> Sans sel, tous ceux qui ont choisi <code>password123</code> ont le même hash. En casser un, c&#39;est les casser tous, et des tables de hash calculées d&#39;avance (« rainbow tables ») rendent l&#39;opération immédiate.</li>
</ul>
<p>Le hachage de mots de passe utilise donc des fonctions faites pour cela :</p>
<ul>
<li>Un <strong>sel</strong> : des octets aléatoires, différents pour chaque utilisateur, mélangés au hash et stockés à côté. Des mots de passe identiques donnent des hash différents, et les tables calculées d&#39;avance ne servent plus à rien.</li>
<li>Un <strong>coût élevé et réglable</strong> : <strong>bcrypt</strong>, <strong>scrypt</strong> et <strong>Argon2</strong> sont conçus pour prendre un temps sensible à chaque essai (souvent des dizaines de millisecondes) et, pour scrypt et Argon2, beaucoup de mémoire. Vous ne le remarquerez pas à la connexion, mais essayer des millions de mots de passe devient beaucoup plus cher.</li>
</ul>
<p>Un hash bcrypt garde tout ce qu&#39;il lui faut dans une seule chaîne : la version de l&#39;algorithme, le coût et le sel, puis le hash, comme <code>$2b$12$</code> suivi de 53 autres caractères. La plupart des frameworks s&#39;en chargent pour vous : <code>BCryptPasswordEncoder</code> de Spring Security, les password hashers de Django, les packages <code>bcrypt</code> et <code>argon2</code> pour Node.js et Python. L&#39;OWASP recommande Argon2id pour les nouveaux projets ; bcrypt et scrypt restent de bons choix.</p>
<p>Node.js intègre scrypt : vous pouvez donc l&#39;essayer sans rien installer :</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { randomBytes, scryptSync, timingSafeEqual } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "node:crypto"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> hashPassword</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">password</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> salt</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> randomBytes</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">16</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> hash</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> scryptSync</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(password, salt, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">64</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> \`\${</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">salt</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">toString</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hex"</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">)</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">}:\${</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">hash</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">toString</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hex"</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">)</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">}\`</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> checkPassword</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">password</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">stored</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#0550AE;--shiki-dark:#79C0FF">saltHex</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">hashHex</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> stored.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">split</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">":"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> hash</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> scryptSync</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(password, Buffer.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">from</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(saltHex, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hex"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">), </span><span style="color:#0550AE;--shiki-dark:#79C0FF">64</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> timingSafeEqual</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(hash, Buffer.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">from</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(hashHex, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hex"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> stored</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> hashPassword</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"correct horse battery staple"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">console.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">log</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">checkPassword</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"correct horse battery staple"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, stored)); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// true</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">console.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">log</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">checkPassword</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"password123"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, stored)); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// false</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Enregistrez ce code dans <code>passwords.mjs</code> et lancez <code>node passwords.mjs</code>. <code>timingSafeEqual</code> compare en temps constant : un attaquant ne peut donc pas deviner combien d&#39;octets correspondaient en mesurant le temps de réponse.</p>
<h2 id="lequel-choisir">Lequel choisir ?</h2>
<p>Posez-vous deux questions : <strong>aurez-vous besoin de retrouver les données</strong>, et <strong>qui doit pouvoir les lire ?</strong></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Vous voulez…</th>
<th>Utilisez</th>
</tr>
</thead>
<tbody><tr>
<td>Mettre des données binaires dans du JSON, une URL, un e-mail ou un en-tête</td>
<td>L&#39;encodage (Base64, encodage d&#39;URL)</td>
</tr>
<tr>
<td>Garder des données secrètes et les relire plus tard</td>
<td>Le chiffrement (AES, ou une librairie qui choisit pour vous)</td>
</tr>
<tr>
<td>Stocker les mots de passe des utilisateurs</td>
<td>Un hash lent et salé (Argon2id, bcrypt)</td>
</tr>
<tr>
<td>Vérifier qu&#39;un fichier n&#39;a pas été modifié</td>
<td>Un hash (SHA-256)</td>
</tr>
<tr>
<td>Envoyer des données sur le réseau en toute confidentialité</td>
<td>HTTPS (TLS), qui chiffre pour vous</td>
</tr>
</tbody></table>
</div>
<h2 id="erreurs-frequentes">Erreurs fréquentes</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Erreur</th>
<th>Ce qui se passe</th>
<th>À faire à la place</th>
</tr>
</thead>
<tbody><tr>
<td>« Protéger » des secrets avec Base64</td>
<td>Tous ceux qui voient la chaîne la décodent en une commande</td>
<td>Chiffrez-les, ou gardez-les dans un gestionnaire de secrets</td>
</tr>
<tr>
<td>Chiffrer les mots de passe</td>
<td>Celui qui vole la clé déchiffre tous les mots de passe d&#39;un coup</td>
<td>Hachez-les avec Argon2id ou bcrypt</td>
</tr>
<tr>
<td>Hacher les mots de passe avec un simple SHA-256 ou MD5</td>
<td>Des milliards d&#39;essais par seconde sur les hash volés, et un même hash pour des mots de passe identiques</td>
<td>Un hash de mot de passe lent et salé</td>
</tr>
<tr>
<td>Un seul sel pour tous les utilisateurs</td>
<td>Des mots de passe identiques gardent des hash identiques</td>
<td>Un nouveau sel aléatoire par mot de passe</td>
</tr>
<tr>
<td>Écrire son propre chiffrement</td>
<td>De petites erreurs le cassent sans que les tests le montrent</td>
<td>Une librairie connue et ses réglages par défaut</td>
</tr>
<tr>
<td>Mettre des secrets dans le payload d&#39;un JWT</td>
<td>Le payload est seulement encodé en Base64url : tout le monde peut le lire</td>
<td>Gardez les secrets sur le serveur</td>
</tr>
</tbody></table>
</div>
<h2 id="la-reponse-en-bref">La réponse en bref</h2>
<ol>
<li><strong>L&#39;encodage</strong> (Base64, encodage d&#39;URL) change le format pour que les données passent dans un système. Pas de clé ; tout le monde peut revenir en arrière.</li>
<li><strong>Le chiffrement</strong> (AES, RSA) cache les données avec une clé. Seul celui qui a la clé peut les retrouver. Utilisez-le pour les données dont vous aurez encore besoin.</li>
<li><strong>Le hachage</strong> (SHA-256) calcule une empreinte de taille fixe, à sens unique. La même entrée donne toujours le même hash.</li>
<li><strong>Stockez les mots de passe avec un hash lent et salé</strong> : Argon2id, bcrypt ou scrypt, jamais avec du chiffrement, jamais en Base64, jamais avec un simple SHA-256.</li>
<li>Base64 n&#39;est pas un chiffrement, et le chiffrement n&#39;est pas un hachage.</li>
</ol>
`,headings:[{id:`vue-d-ensemble`,text:`Vue d'ensemble`},{id:`l-encodage-changer-le-format-pas-la-confidentialite`,text:`L'encodage : changer le format, pas la confidentialité`},{id:`le-chiffrement-cacher-des-donnees-avec-une-cle`,text:`Le chiffrement : cacher des données avec une clé`},{id:`le-hachage-une-empreinte-a-sens-unique`,text:`Le hachage : une empreinte à sens unique`},{id:`comment-stocker-les-mots-de-passe`,text:`Comment stocker les mots de passe`},{id:`lequel-choisir`,text:`Lequel choisir ?`},{id:`erreurs-frequentes`,text:`Erreurs fréquentes`},{id:`la-reponse-en-bref`,text:`La réponse en bref`}],parents:[],related:[{title:`JWT expliqué, son fonctionnement et quand s'en passer`,description:`De quoi est fait un JWT, comment sa signature est vérifiée, quels claims valider, où stocker les jetons dans un navigateur, jetons d'accès et refresh tokens, JWT ou cookies de session, et les erreurs qui transforment les jetons en failles de sécurité.`,date:`2026-12-22`,urlPath:`/fr/blog/web/jwt-explained/`},{title:`Le cache HTTP expliqué avec Cache-Control et ETag`,description:`Comment les navigateurs et les CDN décident de réutiliser une réponse, avec Cache-Control, ETag, Last-Modified et 304 Not Modified. Et les réglages qui marchent pour le HTML, les assets versionnés, les API et les données privées.`,date:`2026-12-22`,urlPath:`/fr/blog/web/http-caching-explained/`},{title:`Les backlinks expliqués aux développeurs`,description:`Ce que sont les backlinks, pourquoi les moteurs de recherche s'y intéressent, ce que changent nofollow, sponsored et ugc, comment voir qui pointe vers votre site, et des moyens honnêtes d'obtenir des liens sans risquer de pénalité.`,date:`2026-12-22`,urlPath:`/fr/blog/web/backlinks-explained/`},{title:`Les codes de statut HTTP expliqués, de 200 à 504`,description:`Ce que signifient les codes de statut HTTP et quand utiliser chacun. Les cinq classes de 1xx à 5xx, les codes que vous croiserez tous les jours (200, 201, 204, 301, 302, 304, 400, 401, 403, 404, 429, 500, 502, 503, 504), comment les voir avec curl, et des conseils pour votre propre API.`,date:`2026-12-22`,urlPath:`/fr/blog/web/http-status-codes-explained/`}],relatedPages:[]},learningPaths:[{slug:`backend`,name:`le développement backend`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,stepNumber:28,stepCount:42,stageNumber:6,stageTitle:`Connexion et sécurité`,previous:{href:`/fr/learning-paths/backend/rest-api-quiz/`,title:`Quiz API REST`},next:{href:`/fr/learning-paths/backend/authentication-patterns/`,title:`7 méthodes d'authentification que tout développeur devrait connaître`}},{slug:`full-stack`,name:`le développement full stack`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,stepNumber:30,stepCount:45,stageNumber:6,stageTitle:`Connexion, sécurité et tests`,previous:{href:`/fr/learning-paths/full-stack/postgresql-quiz/`,title:`Quiz PostgreSQL`},next:{href:`/fr/learning-paths/full-stack/authentication-patterns/`,title:`7 méthodes d'authentification que tout développeur devrait connaître`}},{slug:`cyber-security`,name:`la cybersécurité`,href:`/blog/web/hashing-vs-encryption-vs-encoding/`,stepNumber:11,stepCount:32,stageNumber:3,stageTitle:`Garder les données secrètes`,previous:{href:`/fr/learning-paths/cyber-security/python-playground/`,title:`Bac à sable Python`},next:{href:`/fr/learning-paths/cyber-security/how-https-works/`,title:`Comment fonctionne HTTPS et son handshake TLS`}}]})})}));