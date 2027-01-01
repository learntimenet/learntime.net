import{j as e,t}from"./LoaderHider-DuYbBkNc.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-CesxvvkD.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Aide-mémoire Regex`,description:`Les expressions régulières sur une page : caractères, classes, quantificateurs, ancres, groupes, lookarounds et flags, avec des motifs prêts à l'emploi pour les e-mails, les dates, les nombres et plus, et leur usage en JavaScript et en Python.`,date:`2026-12-18`,urlPath:`/fr/blog/cheatsheet/regex/`,html:`<p>Une expression régulière (regex) est un motif qui correspond à du texte. La plupart des langages partagent la syntaxe ci-dessous ; les différences sont signalées. Essayez chaque motif dans le <a href="/fr/tools/regex-tester/">testeur de regex</a>, qui surligne chaque correspondance pendant que vous tapez.</p>
<h2 id="caracteres">Caractères</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Motif</th>
<th>Correspond à</th>
</tr>
</thead>
<tbody><tr>
<td><code>abc</code></td>
<td>Le texte « abc »</td>
</tr>
<tr>
<td><code>.</code></td>
<td>N&#39;importe quel caractère sauf un saut de ligne</td>
</tr>
<tr>
<td><code>\\.</code></td>
<td>Un vrai point (échappez les caractères spéciaux avec <code>\\</code>)</td>
</tr>
<tr>
<td><code>\\t</code> <code>\\n</code></td>
<td>Une tabulation, un saut de ligne</td>
</tr>
</tbody></table>
</div>
<p>Les caractères à échapper quand vous les voulez tels quels : <code>. * + ? ^ $ ( ) [ ] { } | \\ /</code>.</p>
<h2 id="classes-de-caracteres">Classes de caractères</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Motif</th>
<th>Correspond à</th>
</tr>
</thead>
<tbody><tr>
<td><code>[abc]</code></td>
<td>Un des caractères a, b ou c</td>
</tr>
<tr>
<td><code>[^abc]</code></td>
<td>N&#39;importe quel caractère sauf a, b ou c</td>
</tr>
<tr>
<td><code>[a-z]</code></td>
<td>Une lettre minuscule</td>
</tr>
<tr>
<td><code>[a-zA-Z0-9]</code></td>
<td>Une lettre ou un chiffre</td>
</tr>
<tr>
<td><code>\\d</code></td>
<td>Un chiffre, comme <code>[0-9]</code></td>
</tr>
<tr>
<td><code>\\w</code></td>
<td>Un caractère de mot : lettre, chiffre ou underscore</td>
</tr>
<tr>
<td><code>\\s</code></td>
<td>Un blanc : espace, tabulation, saut de ligne</td>
</tr>
<tr>
<td><code>\\D</code> <code>\\W</code> <code>\\S</code></td>
<td>L&#39;inverse de <code>\\d</code>, <code>\\w</code>, <code>\\s</code></td>
</tr>
</tbody></table>
</div>
<h2 id="quantificateurs">Quantificateurs</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Motif</th>
<th>Signifie</th>
</tr>
</thead>
<tbody><tr>
<td><code>a*</code></td>
<td>0 ou plus</td>
</tr>
<tr>
<td><code>a+</code></td>
<td>1 ou plus</td>
</tr>
<tr>
<td><code>a?</code></td>
<td>0 ou 1 (facultatif)</td>
</tr>
<tr>
<td><code>a{3}</code></td>
<td>Exactement 3</td>
</tr>
<tr>
<td><code>a{2,}</code></td>
<td>2 ou plus</td>
</tr>
<tr>
<td><code>a{2,5}</code></td>
<td>Entre 2 et 5</td>
</tr>
<tr>
<td><code>a+?</code></td>
<td>1 ou plus, le moins possible (paresseux, ou lazy)</td>
</tr>
</tbody></table>
</div>
<p>Les quantificateurs sont <strong>gourmands</strong> (greedy) par défaut : <code>&lt;.+&gt;</code> sur <code>&lt;b&gt;gras&lt;/b&gt;</code> correspond à toute la chaîne. La version paresseuse <code>&lt;.+?&gt;</code> correspond à <code>&lt;b&gt;</code>, puis à <code>&lt;/b&gt;</code>.</p>
<h2 id="ancres-et-limites">Ancres et limites</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Motif</th>
<th>Correspond à</th>
</tr>
</thead>
<tbody><tr>
<td><code>^</code></td>
<td>Le début du texte (ou de la ligne, avec le flag <code>m</code>)</td>
</tr>
<tr>
<td><code>$</code></td>
<td>La fin du texte (ou de la ligne, avec le flag <code>m</code>)</td>
</tr>
<tr>
<td><code>\\b</code></td>
<td>Une limite de mot</td>
</tr>
<tr>
<td><code>\\B</code></td>
<td>Pas une limite de mot</td>
</tr>
</tbody></table>
</div>
<p><code>\\bchat\\b</code> trouve « chat » mais pas « chaton ». <code>^\\d+$</code> correspond à un texte fait uniquement de chiffres.</p>
<h2 id="groupes-et-alternatives">Groupes et alternatives</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Motif</th>
<th>Signifie</th>
</tr>
</thead>
<tbody><tr>
<td><code>(abc)</code></td>
<td>Un groupe capturant</td>
</tr>
<tr>
<td><code>(?:abc)</code></td>
<td>Un groupe qui ne capture pas</td>
</tr>
<tr>
<td><code>(?&lt;year&gt;\\d{4})</code></td>
<td>Un groupe nommé</td>
</tr>
<tr>
<td><code>a|b</code></td>
<td>a ou b</td>
</tr>
<tr>
<td><code>\\1</code></td>
<td>Le texte capturé par le groupe 1, à nouveau</td>
</tr>
</tbody></table>
</div>
<p><code>(\\w+) \\1</code> trouve les mots répétés, comme « le le ».</p>
<h2 id="lookarounds">Lookarounds</h2>
<p>Ils vérifient ce qui vient avant ou après, sans l&#39;inclure dans la correspondance :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Motif</th>
<th>Signifie</th>
</tr>
</thead>
<tbody><tr>
<td><code>a(?=b)</code></td>
<td>a, suivi de b</td>
</tr>
<tr>
<td><code>a(?!b)</code></td>
<td>a, non suivi de b</td>
</tr>
<tr>
<td><code>(?&lt;=b)a</code></td>
<td>a, précédé de b</td>
</tr>
<tr>
<td><code>(?&lt;!b)a</code></td>
<td>a, non précédé de b</td>
</tr>
</tbody></table>
</div>
<p><code>\\d+(?=€)</code> trouve « 25 » dans « 25€ ». Règle de mot de passe « au moins un chiffre » : <code>^(?=.*\\d).{8,}$</code>.</p>
<h2 id="flags">Flags</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Flag</th>
<th>Effet</th>
</tr>
</thead>
<tbody><tr>
<td><code>g</code></td>
<td>Trouve toutes les correspondances, pas seulement la première (JavaScript)</td>
</tr>
<tr>
<td><code>i</code></td>
<td>Ignore la casse</td>
</tr>
<tr>
<td><code>m</code></td>
<td><code>^</code> et <code>$</code> correspondent à chaque ligne</td>
</tr>
<tr>
<td><code>s</code></td>
<td><code>.</code> correspond aussi aux sauts de ligne</td>
</tr>
<tr>
<td><code>u</code></td>
<td>Prise en charge complète d&#39;Unicode (JavaScript)</td>
</tr>
</tbody></table>
</div>
<h2 id="motifs-utiles">Motifs utiles</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Quoi</th>
<th>Motif</th>
</tr>
</thead>
<tbody><tr>
<td>Nombre entier</td>
<td><code>^-?\\d+$</code></td>
</tr>
<tr>
<td>Nombre décimal</td>
<td><code>^-?\\d+(\\.\\d+)?$</code></td>
</tr>
<tr>
<td>Date AAAA-MM-JJ (format seulement)</td>
<td><code>^\\d{4}-\\d{2}-\\d{2}$</code></td>
</tr>
<tr>
<td>Heure HH:MM, sur 24 heures</td>
<td><code>^([01]\\d|2[0-3]):[0-5]\\d$</code></td>
</tr>
<tr>
<td>Couleur hexadécimale</td>
<td><code>^#([0-9a-fA-F]{3}){1,2}$</code></td>
</tr>
<tr>
<td>Vérification simple d&#39;un e-mail</td>
<td><code>^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$</code></td>
</tr>
<tr>
<td>Slug</td>
<td><code>^[a-z0-9]+(-[a-z0-9]+)*$</code></td>
</tr>
<tr>
<td>Espaces en trop</td>
<td><code>\\s{2,}</code> (à remplacer par un espace)</td>
</tr>
<tr>
<td>Espaces au début et à la fin</td>
<td><code>^\\s+|\\s+$</code> (à remplacer par rien)</td>
</tr>
</tbody></table>
</div>
<p>Une regex peut vérifier qu&#39;un e-mail <em>semble</em> correct, pas qu&#39;il existe. Pour cela, envoyez un e-mail de confirmation. Et un motif de date comme celui ci-dessus accepte <code>2026-13-45</code> : validez les vraies dates avec une bibliothèque de dates.</p>
<h2 id="en-javascript">En JavaScript</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> text</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Commande 42 expédiée le 2026-11-21"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">test</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(text); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// true</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">text.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">match</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#CF222E;--shiki-dark:#FF7B72">g</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// ["42", "2026", "11", "21"]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">text.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">replace</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{4}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{2}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{2}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"aujourd'hui"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// "Commande 42 expédiée le aujourd'hui"</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { </span><span style="color:#0550AE;--shiki-dark:#79C0FF">groups</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> text.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">match</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/(?&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">year</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">></span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{4}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">)-(?&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">month</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">></span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{2}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">)/</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">groups.year; </span><span style="color:#6E7781;--shiki-dark:#8B949E">// "2026"</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> match</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> of</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> text.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">matchAll</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">/</span><span style="color:#CF222E;--shiki-dark:#FF7B72">g</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  console.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">log</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(match[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">], match.index);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="en-python">En Python</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> re</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">text </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Commande 42 expédiée le 2026-11-21"</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">re.search(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">r</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, text).group()           </span><span style="color:#6E7781;--shiki-dark:#8B949E"># "42"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">re.findall(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">r</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, text)                  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># ["42", "2026", "11", "21"]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">re.sub(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">r</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{4}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{2}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{2}</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"aujourd'hui"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, text)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">re.fullmatch(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">r</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"123"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">is</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> not</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> None</span><span style="color:#6E7781;--shiki-dark:#8B949E">   # True : toute la chaîne</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">m </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> re.search(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">r</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#0550AE;--shiki-dark:#79C0FF">(</span><span style="color:#116329;--shiki-dark:#7EE787">?P&#x3C;year></span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{4}</span><span style="color:#0550AE;--shiki-dark:#79C0FF">)</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF">(</span><span style="color:#116329;--shiki-dark:#7EE787">?P&#x3C;month></span><span style="color:#0550AE;--shiki-dark:#79C0FF">\\d</span><span style="color:#CF222E;--shiki-dark:#FF7B72">{2}</span><span style="color:#0550AE;--shiki-dark:#79C0FF">)</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, text)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">m.group(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"year"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)                           </span><span style="color:#6E7781;--shiki-dark:#8B949E"># "2026"</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Écrivez les motifs Python sous forme de chaînes brutes (raw strings), <code>r&quot;\\d+&quot;</code>, pour que les backslashs arrivent tels quels au moteur de regex. Python nomme les groupes avec <code>(?P&lt;name&gt;…)</code>.</p>
<h2 id="evitez-le-backtracking-catastrophique">Évitez le backtracking catastrophique</h2>
<p>Des quantificateurs imbriqués comme <code>(a+)+$</code> peuvent prendre un temps exponentiel sur un texte qui correspond presque, et bloquer une page ou un serveur. Gardez des motifs précis, évitez un quantificateur dans un autre sur les mêmes caractères, et limitez la longueur de l&#39;entrée pour les motifs appliqués à ce que tape l&#39;utilisateur.</p>
`,headings:[{id:`caracteres`,text:`Caractères`},{id:`classes-de-caracteres`,text:`Classes de caractères`},{id:`quantificateurs`,text:`Quantificateurs`},{id:`ancres-et-limites`,text:`Ancres et limites`},{id:`groupes-et-alternatives`,text:`Groupes et alternatives`},{id:`lookarounds`,text:`Lookarounds`},{id:`flags`,text:`Flags`},{id:`motifs-utiles`,text:`Motifs utiles`},{id:`en-javascript`,text:`En JavaScript`},{id:`en-python`,text:`En Python`},{id:`evitez-le-backtracking-catastrophique`,text:`Évitez le backtracking catastrophique`}],parents:[{title:`Aide-mémoire pour développeurs`,description:`Des aide-mémoire gratuits pour développeurs, une page chacun, pour Java, JavaScript, TypeScript, Python, Go, SQL, les hooks React, les regex et la ligne de commande Linux.`,date:`2026-12-17`,urlPath:`/fr/blog/cheatsheet/`}],related:[{title:`Aide-mémoire SQL`,description:`Le SQL de tous les jours sur une page : SELECT, filtres, tri, jointures, regroupements, sous-requêtes, CTE, fonctions de fenêtrage, insertions, mises à jour, suppressions, tables, index et transactions, avec de courts exemples.`,date:`2026-12-18`,urlPath:`/fr/blog/cheatsheet/sql/`},{title:`Aide-mémoire TypeScript`,description:`TypeScript sur une page : types de base, interfaces et alias de type, unions et narrowing, génériques, types utilitaires, types mappés et conditionnels, classes, alternatives aux enums et options de tsconfig, avec de courts exemples.`,date:`2026-12-18`,urlPath:`/fr/blog/cheatsheet/typescript/`},{title:`Aide-mémoire Angular`,description:`L'essentiel d'Angular sur une page : commandes de l'Angular CLI, syntaxe des composants, directives, requêtes HTTP, routing, formulaires et bonnes pratiques, avec de petits exemples, pour débutants comme pour développeurs confirmés.`,date:`2026-12-17`,urlPath:`/fr/blog/cheatsheet/angular/`},{title:`Aide-mémoire Docker`,description:`Les commandes Docker essentielles, des astuces et de bonnes pratiques sur une page, pour les développeurs et les profils DevOps qui veulent travailler avec des conteneurs sans perdre de temps.`,date:`2026-12-17`,urlPath:`/fr/blog/cheatsheet/docker/`}],relatedPages:[]}})})}));