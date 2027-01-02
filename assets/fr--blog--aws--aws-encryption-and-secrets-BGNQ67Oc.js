import{j as e,t}from"./LoaderHider-BeSmDfr_.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-CV0oEm_w.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Chiffrement et secrets sur AWS\xA0: KMS, chiffrement d'enveloppe et Secrets Manager`,description:`Comment marchent KMS et le chiffrement d'enveloppe, les options de chiffrement de S3, les certificats avec ACM et AWS Private CA, Secrets Manager comparé à Parameter Store, et comment trouver et masquer les données personnelles.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-encryption-and-secrets/`,html:`<p>Un mot de passe de base de données dans un dépôt Git, un disque copié sans chiffrement, un log plein de numéros de carte\xA0: la plupart des fuites sont de simples erreurs. AWS a un outil pour chacune. Il faut savoir lequel, et comment KMS marche en dessous.</p>
<h2 id="kms-des-cles-que-vous-ne-voyez-jamais">KMS\xA0: des clés que vous ne voyez jamais</h2>
<p>AWS KMS garde vos clés dans du matériel spécialisé et ne les donne jamais. Vous envoyez des données, KMS répond avec le résultat.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Type de clé</th>
<th>Qui la contrôle</th>
<th>À savoir</th>
</tr>
</thead>
<tbody><tr>
<td>AWS owned key</td>
<td>AWS</td>
<td>Gratuite et invisible</td>
</tr>
<tr>
<td>AWS managed key</td>
<td>AWS</td>
<td>Nommée comme <code>aws/s3</code>\xA0; vous ne pouvez pas changer sa politique</td>
</tr>
<tr>
<td>Customer managed key</td>
<td>Vous</td>
<td>Votre politique, votre rotation, l&#39;accès entre comptes\xA0; un prix mensuel</td>
</tr>
</tbody></table>
</div>
<p>Une clé a une <strong>politique de clé</strong> (key policy), et c&#39;est elle qui fait autorité\xA0: sans elle, même la politique IAM d&#39;un administrateur ne donne aucun accès. Les <strong>grants</strong> donnent des permissions temporaires et étroites, surtout à des services AWS. La suppression d&#39;une clé passe par un délai d&#39;attente de 7 à 30 jours, car tout ce qu&#39;elle a chiffré est perdu.</p>
<h2 id="le-chiffrement-d-enveloppe">Le chiffrement d&#39;enveloppe</h2>
<p><code>Encrypt</code> accepte <strong>4 Ko</strong> au maximum. Au-delà, KMS crée une <strong>clé de données</strong> (data key), et vous chiffrez vous-même les données avec elle\xA0:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 460 293" width="460" style="min-width:331px" role="img" aria-label="Le chiffrement d'enveloppe\xA0: la clé de données protège les données, la clé KMS protège la clé de données. Votre app: oublie la clé en clair après usage. AWS KMS: rend la clé de données deux fois\xA0: en clair et chiffrée. Fichier: chiffré avec la clé de données. Stockés ensemble: fichier chiffré + clé de données chiffrée. Votre app → AWS KMS (Generate DataKey). AWS KMS → Votre app (clé de données). Votre app → Fichier (chiffre). Fichier → Stockés ensemble"><defs><marker id="arrow-le-chiffrement-d-enveloppe-la-cl-de-donn-es-prot-ge-les-donn-es-la-cl-kms-prot-ge-la-cl-de-donn-es" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 79.5H276" data-d="edge" marker-end="url(#arrow-le-chiffrement-d-enveloppe-la-cl-de-donn-es-prot-ge-les-donn-es-la-cl-kms-prot-ge-la-cl-de-donn-es)"/><path d="M276 95.5H184" data-d="edge" marker-end="url(#arrow-le-chiffrement-d-enveloppe-la-cl-de-donn-es-prot-ge-les-donn-es-la-cl-kms-prot-ge-la-cl-de-donn-es)"/><path d="M104 151V199" data-d="edge" marker-end="url(#arrow-le-chiffrement-d-enveloppe-la-cl-de-donn-es-prot-ge-les-donn-es-la-cl-kms-prot-ge-la-cl-de-donn-es)"/><path d="M184 234H276" data-d="edge" marker-end="url(#arrow-le-chiffrement-d-enveloppe-la-cl-de-donn-es-prot-ge-les-donn-es-la-cl-kms-prot-ge-la-cl-de-donn-es)"/><rect x="24" y="24" width="160" height="127" rx="12" data-d="box" data-tone="plain"/><text x="104" y="76.5" data-d="title">Votre app</text><text x="104" y="92.5" data-d="detail">oublie la clé en clair</text><text x="104" y="107.5" data-d="detail">après usage</text><rect x="276" y="24" width="160" height="127" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="339" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#dd344c" d="M0 0h64v64H0z"/><path fill="#fff" d="M42.84 41.997h6v-2h-6zm-8 0h6v-2h-6zm-8 0h6v-2h-6zm10-6.5a1.501 1.501 0 1 1 1.5 1.5c-.826 0-1.5-.673-1.5-1.5m5 0c0-1.93-1.57-3.5-3.5-3.5-1.928 0-3.5 1.57-3.5 3.5s1.572 3.5 3.5 3.5c1.93 0 3.5-1.57 3.5-3.5m-11.5 1.5c-.826 0-1.5-.673-1.5-1.5s.674-1.5 1.5-1.5a1.501 1.501 0 0 1 0 3m0-5c-1.928 0-3.5 1.57-3.5 3.5s1.572 3.5 3.5 3.5c1.93 0 3.5-1.57 3.5-3.5s-1.57-3.5-3.5-3.5m23.5-6v20a1 1 0 0 1-1 1h-26v-2h25v-18h-19v-2h20a1 1 0 0 1 1 1m-32.936-2.105a1.98 1.98 0 0 1-1.98-1.98c0-1.09.889-1.978 1.98-1.978a1.98 1.98 0 0 1 1.978 1.979 1.98 1.98 0 0 1-1.978 1.979m0-5.958a3.984 3.984 0 0 0-3.98 3.979 3.984 3.984 0 0 0 3.98 3.979 3.983 3.983 0 0 0 3.978-3.98 3.983 3.983 0 0 0-3.978-3.978m2.63 12.112a1 1 0 0 0-.693.95v18.58l-1.94 1.9-2.06-2.807v-2.63a1 1 0 0 0-.351-.761l-2.106-1.792 2.106-1.791c.223-.19.35-.47.35-.762V39.23c0-.293-.127-.572-.35-.762l-2.106-1.791 2.106-1.792c.223-.19.35-.47.35-.762v-3.127a1 1 0 0 0-.697-.953c-4.38-1.388-6.886-5.653-5.958-10.142.67-3.246 3.166-5.848 6.359-6.631 2.718-.668 5.509-.085 7.652 1.596a8.74 8.74 0 0 1 3.369 6.917 8.67 8.67 0 0 1-6.031 8.262m8.03-8.262a10.73 10.73 0 0 0-4.134-8.491c-2.628-2.062-6.04-2.78-9.363-1.964-3.937.965-7.015 4.17-7.841 8.168a10.75 10.75 0 0 0 6.615 12.206v1.96l-2.648 2.253a1.002 1.002 0 0 0 0 1.523l2.648 2.254v.778l-2.648 2.254a1 1 0 0 0 0 1.523L16.84 46.5v2.496c0 .213.069.42.195.592l2.936 4a1 1 0 0 0 .806.408 1 1 0 0 0 .699-.286l3.064-3a1 1 0 0 0 .3-.714v-18.3a10.66 10.66 0 0 0 6.724-9.913"/></g></svg><text x="356" y="90" data-d="title">AWS KMS</text><text x="356" y="106" data-d="detail">rend la clé de données</text><text x="356" y="121" data-d="detail">deux fois : en clair et</text><text x="356" y="136" data-d="detail">chiffrée</text><rect x="24" y="199" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="104" y="223" data-d="title">Fichier</text><text x="104" y="239" data-d="detail">chiffré avec la clé de</text><text x="104" y="254" data-d="detail">données</text><rect x="276" y="199" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="356" y="223" data-d="title">Stockés ensemble</text><text x="356" y="239" data-d="detail">fichier chiffré + clé</text><text x="356" y="254" data-d="detail">de données chiffrée</text><text x="230" y="59.5" data-d="label">Generate</text><text x="230" y="72.5" data-d="label">DataKey</text><text x="230" y="110.5" data-d="label">clé de données</text><text x="111" y="179" data-d="label-start">chiffre</text></svg></div><figcaption>Le chiffrement d'enveloppe\xA0: la clé de données protège les données, la clé KMS protège la clé de données</figcaption></figure>
<p>Pour lire le fichier\xA0: envoyez la <strong>clé de données chiffrée</strong> à <code>Decrypt</code>, recevez la clé en clair, déchiffrez le fichier, oubliez la clé. Il y a deux raisons de faire ainsi\xA0: le gros fichier ne voyage jamais jusqu&#39;à KMS, et il y a un seul appel à KMS au lieu de milliers.</p>
<p>L&#39;<strong>AWS Encryption SDK</strong> fait tout cela pour vous, et peut mettre les clés de données en cache. Si KMS vous renvoie une <code>ThrottlingException</code>, vous faites trop d&#39;appels\xA0: mettez les clés de données en cache, ou activez les S3 Bucket Keys.</p>
<p>Un <strong>contexte de chiffrement</strong> (encryption context) est un ensemble de noms et de valeurs, comme <code>{&quot;orderId&quot;: &quot;42&quot;}</code>, qui doit être le même pour déchiffrer. Il n&#39;est pas secret, et il apparaît dans CloudTrail.</p>
<h2 id="au-repos-les-choix-avec-s3">Au repos\xA0: les choix avec S3</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Option</th>
<th>Qui a la clé</th>
<th>À choisir quand</th>
</tr>
</thead>
<tbody><tr>
<td><strong>SSE-S3</strong></td>
<td>S3</td>
<td>Vous voulez juste du chiffrement (l&#39;option par défaut)</td>
</tr>
<tr>
<td><strong>SSE-KMS</strong></td>
<td>KMS</td>
<td>Vous devez contrôler la clé, et garder une trace de son utilisation</td>
</tr>
<tr>
<td><strong>DSSE-KMS</strong></td>
<td>KMS, deux couches</td>
<td>Une règle demande deux couches</td>
</tr>
<tr>
<td><strong>SSE-C</strong></td>
<td>Vous, envoyée à chaque requête</td>
<td>Vous devez garder les clés hors d&#39;AWS</td>
</tr>
<tr>
<td><strong>Côté client</strong></td>
<td>Vous</td>
<td>AWS ne doit jamais voir les données en clair</td>
</tr>
</tbody></table>
</div>
<p>Avec le chiffrement <strong>côté serveur</strong>, le service chiffre après avoir reçu les données. <strong>Côté client</strong>, c&#39;est votre code qui chiffre avant l&#39;envoi. Pour lire un objet en SSE-KMS, il faut <code>s3:GetObject</code> <strong>et</strong> <code>kms:Decrypt</code>\xA0: oublier le second est une cause fréquente d&#39;<code>AccessDenied</code>.</p>
<h2 id="en-transit-les-certificats">En transit\xA0: les certificats</h2>
<ul>
<li><strong>AWS Certificate Manager</strong> (ACM) donne des certificats TLS publics gratuits et les renouvelle. Ils marchent avec CloudFront, les load balancers et API Gateway. Avec la validation par DNS, le renouvellement ne vous demande rien.</li>
<li>Un certificat pour <strong>CloudFront</strong> doit être dans <strong><code>us-east-1</code></strong>. Pour un load balancer, il doit être dans la région du load balancer.</li>
<li><strong>AWS Private CA</strong> émet des certificats pour des noms internes à votre entreprise, par exemple pour des services qui se prouvent mutuellement leur identité (<strong>mutual TLS</strong>).</li>
</ul>
<p>Pour le développement, créez votre propre certificat et votre clé SSH\xA0:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> req</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -x509</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -newkey</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rsa:2048</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -nodes</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -days</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 30</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -keyout</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> dev.key</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -out</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> dev.crt</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -subj</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "/CN=localhost"</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">ssh-keygen</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -t</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> ed25519</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -f</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> ~/.ssh/dev_key</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -C</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "dev key"</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Un navigateur affiche un avertissement pour ce certificat, puisqu&#39;aucune autorité ne l&#39;a signé. C&#39;est acceptable sur <code>localhost</code>, jamais en production.</p>
<h2 id="secrets-manager-ou-parameter-store">Secrets Manager ou Parameter Store\xA0?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Secrets Manager</th>
<th>Parameter Store</th>
</tr>
</thead>
<tbody><tr>
<td>Fait pour</td>
<td>Les mots de passe, les clés d&#39;API</td>
<td>La configuration, et des secrets (<code>SecureString</code>)</td>
</tr>
<tr>
<td>Rotation automatique</td>
<td><strong>Oui</strong>, intégrée pour RDS et d&#39;autres</td>
<td>Non</td>
</tr>
<tr>
<td>Prix</td>
<td>Par secret et par appel</td>
<td>Gratuit pour les paramètres standard</td>
</tr>
<tr>
<td>Taille maximale</td>
<td>64 Ko</td>
<td>4 Ko, ou 8 Ko (avancé)</td>
</tr>
<tr>
<td>Copie dans d&#39;autres régions</td>
<td>Oui</td>
<td>Non</td>
</tr>
<tr>
<td>Hiérarchie</td>
<td>Des noms</td>
<td>Des chemins, comme <code>/shop/prod/db-url</code></td>
</tr>
</tbody></table>
</div>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 323" width="712" style="min-width:513px" role="img" aria-label="Lire un secret à l'exécution, pas depuis une variable d'environnement. Lambda: le garde en cache quelques minutes. Fonction de rotation: tous les 30 jours. Lambda → Secrets Manager (GetSecretValue). Secrets Manager → Lambda (mot de passe). Fonction de rotation → Secrets Manager (nouvelle valeur). Fonction de rotation → Base de données (le change là aussi)"><defs><marker id="arrow-lire-un-secret-l-ex-cution-pas-depuis-une-variable-d-environnement" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 72H276" data-d="edge" marker-end="url(#arrow-lire-un-secret-l-ex-cution-pas-depuis-une-variable-d-environnement)"/><path d="M276 88H184" data-d="edge" stroke-dasharray="5 5" marker-end="url(#arrow-lire-un-secret-l-ex-cution-pas-depuis-une-variable-d-environnement)"/><path d="M356 184V136" data-d="edge" marker-end="url(#arrow-lire-un-secret-l-ex-cution-pas-depuis-une-variable-d-environnement)"/><path d="M436 241.5H482V80H528" data-d="edge" marker-end="url(#arrow-lire-un-secret-l-ex-cution-pas-depuis-une-variable-d-environnement)"/><rect x="24" y="24" width="160" height="112" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="87" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="104" y="90" data-d="title">Lambda</text><text x="104" y="106" data-d="detail">le garde en cache</text><text x="104" y="121" data-d="detail">quelques minutes</text><rect x="276" y="24" width="160" height="112" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="339" y="50" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#dd344c" d="M0 0h64v64H0z"/><path fill="#fff" d="M31.24 34.64a.76.76 0 0 0 1.52 0 .76.76 0 0 0-1.52 0m-2 0A2.763 2.763 0 0 1 32 31.88a2.764 2.764 0 0 1 2.76 2.76A2.76 2.76 0 0 1 33 37.205V40h-2v-2.795a2.76 2.76 0 0 1-1.76-2.565M39 31H25v10h14v-2h-2v-2h2v-2h-2v-2h2zm-12-2h9.999L37 25c0-.865-.576-1.859-1.543-2.659-1.014-.84-2.305-1.341-3.454-1.341h-.002c-2.383 0-5 2.093-5.001 4zm12-4-.001 4H40a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H24a1 1 0 0 1-1-1V30a1 1 0 0 1 1-1h1v-4c.001-3.029 3.469-6 7.001-6h.002c1.625 0 3.348.657 4.729 1.801C38.174 21.994 39.001 23.525 39 25M15.489 43.95l1.621-1.173A18.2 18.2 0 0 1 13.676 33H16v-2h-2.322a18.2 18.2 0 0 1 3.432-9.719l-1.621-1.173A20.18 20.18 0 0 0 11.678 31H10v2h1.676c.185 3.962 1.484 7.731 3.813 10.95m27.258 2.968A18.2 18.2 0 0 1 33 50.35V48h-2v2.35a18.2 18.2 0 0 1-9.75-3.432l-1.172 1.62A20.17 20.17 0 0 0 31 52.35V54h2v-1.65c3.951-.19 7.709-1.488 10.919-3.812zM21.25 17.14A18.2 18.2 0 0 1 31 13.707V16h2v-2.293a18.2 18.2 0 0 1 9.747 3.433l1.172-1.62A20.16 20.16 0 0 0 33 11.707V10h-2v1.707a20.17 20.17 0 0 0-10.922 3.813zM52.319 31a20.17 20.17 0 0 0-3.81-10.892l-1.622 1.173A18.16 18.16 0 0 1 50.319 31H48v2h2.322a18.2 18.2 0 0 1-3.435 9.777l1.622 1.173c2.329-3.219 3.627-6.988 3.813-10.95H54v-2zm-7.293-10.584 6.159-6.16-1.414-1.414-6.159 6.16zM18.971 43.642l-6.16 6.16 1.414 1.414 6.161-6.16zm4.275-21.809-11.66-11.66-1.414 1.414 11.66 11.66zM43.303 41.89l10.523 10.523-1.414 1.414-10.524-10.523z"/></g></svg><text x="356" y="105" data-d="title">Secrets Manager</text><rect x="528" y="24" width="160" height="112" rx="12" data-d="box" data-tone="teal"/><text x="608" y="84" data-d="title">Base de données</text><rect x="276" y="184" width="160" height="115" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="339" y="195" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="356" y="250" data-d="title">Fonction de</text><text x="356" y="268" data-d="title">rotation</text><text x="356" y="284" data-d="detail">tous les 30 jours</text><text x="230" y="65" data-d="label">GetSecretValue</text><text x="230" y="103" data-d="label">mot de passe</text><text x="363" y="164" data-d="label-start">nouvelle valeur</text><text x="482" y="60" data-d="label">le change là</text><text x="482" y="73" data-d="label">aussi</text></svg></div><figcaption>Lire un secret à l'exécution, pas depuis une variable d'environnement</figcaption></figure>
<p>N&#39;appelez pas Secrets Manager à chaque requête\xA0: gardez la valeur en cache, avec la librairie de cache d&#39;AWS ou l&#39;extension Lambda. Ensuite, si la connexion échoue, relisez le secret, car il a peut-être changé.</p>
<h2 id="trouver-et-cacher-les-donnees-personnelles">Trouver et cacher les données personnelles</h2>
<ul>
<li><strong>Amazon Macie</strong> analyse les buckets S3 à la recherche de données personnelles (<strong>PII</strong>), comme des noms et des numéros de carte.</li>
<li><strong>Amazon Comprehend</strong> trouve les données personnelles dans un texte que vous lui envoyez.</li>
<li><strong>CloudWatch Logs data protection</strong> les masque dans les logs. Seules les personnes qui ont <code>logs:Unmask</code> voient les vraies valeurs.</li>
<li>Dans votre code, écrivez dans les logs un ID plutôt qu&#39;une adresse e-mail. Dans DynamoDB, chiffrez les attributs sensibles côté client, et limitez avec des conditions IAM qui lit quels attributs.</li>
</ul>
<h2 id="a-l-examen">À l&#39;examen</h2>
<ul>
<li>Chiffrer un fichier de 1 Go avec KMS → <code>GenerateDataKey</code>, pas <code>Encrypt</code>.</li>
<li>«\xA0Changer automatiquement les mots de passe de la base de données\xA0» → Secrets Manager.</li>
<li>«\xA0Le coût le plus bas, sans rotation\xA0» → un <code>SecureString</code> de Parameter Store.</li>
<li>«\xA0Savoir qui a utilisé la clé\xA0» → SSE-KMS avec une customer managed key, et CloudTrail.</li>
<li>«\xA0Les données doivent être chiffrées avant de quitter l&#39;app\xA0» → le chiffrement côté client.</li>
</ul>
`,headings:[{id:`kms-des-cles-que-vous-ne-voyez-jamais`,text:`KMS\xA0: des clés que vous ne voyez jamais`},{id:`le-chiffrement-d-enveloppe`,text:`Le chiffrement d'enveloppe`},{id:`au-repos-les-choix-avec-s3`,text:`Au repos\xA0: les choix avec S3`},{id:`en-transit-les-certificats`,text:`En transit\xA0: les certificats`},{id:`secrets-manager-ou-parameter-store`,text:`Secrets Manager ou Parameter Store\xA0?`},{id:`trouver-et-cacher-les-donnees-personnelles`,text:`Trouver et cacher les données personnelles`},{id:`a-l-examen`,text:`À l'examen`}],parents:[],related:[{title:`CI/CD sur AWS\xA0: CodePipeline, CodeBuild et CodeDeploy`,description:`Construire un pipeline sur AWS\xA0: les stages et les artefacts de CodePipeline, le buildspec.yml de CodeBuild, l'appspec.yml et les hooks de CodeDeploy, les approbations, les tests et les rollbacks, avec des schémas et des exemples.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-cicd-codepipeline-codebuild-codedeploy/`},{title:`Dépanner des applications AWS\xA0: codes d'erreur, déploiements ratés et health checks`,description:`Une méthode pour trouver la cause racine d'un problème sur AWS\xA0: lire les erreurs HTTP et SDK, distinguer un problème de permission d'un problème de réseau, déboguer les déploiements ratés et les flux d'événements, et concevoir des health checks utiles.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/troubleshooting-aws-applications/`},{title:`Le tracing avec AWS X-Ray\xA0: trouver l'appel lent`,description:`Suivre une requête à travers API Gateway, Lambda et DynamoDB avec AWS X-Ray\xA0: segments et sous-segments, annotations et métadonnées, échantillonnage, trace map, OpenTelemetry, et que faire quand des traces manquent.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/aws-x-ray-tracing/`},{title:`Les conteneurs sur AWS\xA0: ECR, ECS, Fargate et EKS pour les développeurs`,description:`Construire une image, la stocker dans Amazon ECR et l'exécuter sur ECS ou EKS\xA0: définitions de tâche, services, rôles de tâche, Fargate ou EC2, health checks, rolling updates et tags d'image, avec des schémas.`,date:`2026-12-29`,urlPath:`/fr/blog/aws/containers-on-aws/`}],relatedPages:[]},learningPaths:[{slug:`cyber-security`,name:`la cybersécurité`,href:`/blog/aws/aws-encryption-and-secrets/`,stepNumber:13,stepCount:32,stageNumber:3,stageTitle:`Garder les données secrètes`,previous:{href:`/fr/learning-paths/cyber-security/how-https-works/`,title:`Comment fonctionne HTTPS et son handshake TLS`},next:{href:`/fr/learning-paths/cyber-security/authentication-patterns/`,title:`7 méthodes d'authentification que tout développeur devrait connaître`}},{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-encryption-and-secrets/`,stepNumber:42,stepCount:69,stageNumber:7,stageTitle:`Sécurité`,previous:{href:`/fr/learning-paths/aws-developer-associate/amazon-cognito-explained/`,title:`Amazon Cognito expliqué\xA0: user pools et identity pools`},next:{href:`/fr/learning-paths/aws-developer-associate/aws-security-cheat-sheet/`,title:`Aide-mémoire Cognito, KMS et secrets (DVA-C03)`}}]})})}));