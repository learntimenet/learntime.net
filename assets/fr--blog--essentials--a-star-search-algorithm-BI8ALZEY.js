import{j as e,t}from"./LoaderHider-PPFAj34h.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BtvtG2Xr.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`L'algorithme de recherche A*, expliqué pas à pas`,description:`Comment A* trouve le plus court chemin sur une grille ou une carte. Le score f = g + h, les listes ouverte et fermée, un exemple complet autour d'un mur, pourquoi l'heuristique ne doit jamais surestimer, et une implémentation Python testée.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/a-star-search-algorithm/`,html:`<p>Un personnage de jeu doit contourner un mur pour atteindre une porte. Une appli de cartes doit trouver l&#39;itinéraire le plus rapide à travers une ville. C&#39;est le même problème : trouver le plus court chemin dans un graphe. L&#39;algorithme de Dijkstra le résout en cherchant dans toutes les directions. <strong>A*</strong> (prononcé «\xA0A étoile\xA0», ou «\xA0A star\xA0») le résout aussi, mais il vise l&#39;arrivée, donc il regarde beaucoup moins d&#39;endroits.</p>
<h2 id="le-probleme">Le problème</h2>
<p>Prenons une petite grille. Vous partez de <code>S</code> et voulez atteindre <code>G</code>. Vous pouvez aller en haut, en bas, à gauche ou à droite, chaque pas coûte 1, et les cases <code>#</code> sont des murs.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>. . . # . . . .</span></span>
<span class="line"><span>. . . # . . . .</span></span>
<span class="line"><span>S . . # . . G .</span></span>
<span class="line"><span>. . . # . . . .</span></span>
<span class="line"><span>. . . . . . . .</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Le plus court chemin descend, passe sous le mur, puis remonte : 10 pas.</p>
<p><strong>L&#39;algorithme de Dijkstra</strong> (ou le parcours en largeur, quand chaque pas coûte pareil) le trouve en s&#39;étendant depuis <code>S</code> comme une onde : d&#39;abord toutes les cases à 1 pas, puis toutes celles à 2 pas, et ainsi de suite. C&#39;est correct, mais il perd du temps sur des cases dans la mauvaise direction, comme le coin en haut à gauche. Sur une carte de millions de cases, ce gaspillage représente l&#39;essentiel du travail.</p>
<h2 id="l-idee-f-g-h">L&#39;idée : f = g + h</h2>
<p>A* donne à chaque case qu&#39;il atteint un score fait de deux nombres :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Partie</th>
<th>Signification</th>
<th>Sur notre grille</th>
</tr>
</thead>
<tbody><tr>
<td><code>g</code></td>
<td>Le coût réel depuis le départ jusqu&#39;à cette case, pour l&#39;instant</td>
<td>Pas déjà faits</td>
</tr>
<tr>
<td><code>h</code></td>
<td>Une <strong>heuristique</strong> : une estimation du coût restant jusqu&#39;au but</td>
<td>Écart en lignes + écart en colonnes</td>
</tr>
<tr>
<td><code>f</code></td>
<td><code>g + h</code> : une estimation du chemin complet passant par la case</td>
<td>Le nombre qu&#39;A* utilise pour choisir</td>
</tr>
</tbody></table>
</div>
<p>Sur une grille, l&#39;estimation est la <strong>distance de Manhattan</strong> : <code>|row - goalRow| + |col - goalCol|</code>. Elle ignore les murs, donc elle est souvent trop petite, mais jamais trop grande. C&#39;est important, vous allez voir pourquoi.</p>
<p>Dijkstra n&#39;utilise que <code>g</code> : «\xA0quelle distance ai-je parcourue ?\xA0» A* ajoute <code>h</code> : «\xA0et combien me reste-t-il sans doute à faire ?\xA0» Une case proche du départ mais loin de l&#39;arrivée a un <code>f</code> élevé, donc A* la garde pour plus tard.</p>
<h2 id="comment-fonctionne-a">Comment fonctionne A*</h2>
<p>A* garde deux collections :</p>
<ul>
<li>La <strong>liste ouverte</strong> : les cases atteintes mais pas encore explorées, chacune avec son <code>f</code>. C&#39;est une file de priorité, donc prendre le plus petit <code>f</code> est rapide.</li>
<li>La <strong>liste fermée</strong> : les cases déjà traitées.</li>
</ul>
<p>Puis il répète une seule boucle :</p>
<ol>
<li>Mettez le départ dans la liste ouverte, avec <code>g = 0</code>.</li>
<li>Prenez la case ouverte avec le <strong>plus petit <code>f</code></strong>. Si c&#39;est l&#39;arrivée, c&#39;est fini.</li>
<li>Déplacez-la dans la liste fermée.</li>
<li>Pour chaque voisin qui n&#39;est pas un mur : son nouveau <code>g</code> est le <code>g</code> de la case actuelle plus le coût du pas. S&#39;il est meilleur que tout <code>g</code> que le voisin avait avant, enregistrez ce nouveau <code>g</code>, notez la case actuelle comme son <strong>parent</strong>, et mettez-le dans la liste ouverte avec <code>f = g + h</code>.</li>
<li>Revenez à l&#39;étape 2. Si la liste ouverte est vide, il n&#39;y a pas de chemin.</li>
</ol>
<p>Quand l&#39;arrivée sort de la liste ouverte, remontez les liens de parent depuis l&#39;arrivée jusqu&#39;au départ, puis inversez-les : voilà le chemin.</p>
<h2 id="un-exemple-complet">Un exemple complet</h2>
<p>Sur la grille ci-dessus, <code>S</code> est à la ligne 2, colonne 0, et <code>G</code> à la ligne 2, colonne 6. Voici ce que fait A* :</p>
<ol>
<li><strong>Départ.</strong> <code>S</code> a <code>g = 0</code> et <code>h = 6</code>. Ses trois voisins reçoivent <code>g = 1</code>. Celui de droite a <code>h = 5</code>, donc <code>f = 6</code>. Ceux du dessus et du dessous ont <code>h = 7</code>, donc <code>f = 8</code>.</li>
<li><strong>Cap sur l&#39;arrivée.</strong> Le voisin de droite a le plus petit <code>f</code>, donc A* le prend, puis la case suivante à droite. Chaque pas vers l&#39;arrivée garde <code>f</code> à 6, car <code>g</code> augmente de un et <code>h</code> baisse de un.</li>
<li><strong>Le mur.</strong> À côté du mur, on ne peut continuer que vers le haut ou le bas. Un pas vers le haut ou le bas augmente <code>g</code> sans baisser <code>h</code>, donc ces cases ont un score de 8. L&#39;estimation disait 6, mais le mur rallonge le trajet.</li>
<li><strong>Regarder autour.</strong> Maintenant, le plus petit <code>f</code> de la liste ouverte est 8, et plusieurs cases le partagent, dont certaines à gauche. A* les examine, dans l&#39;ordre de <code>f</code>. Il ne ferme jamais une case avec <code>f = 10</code> tant qu&#39;une case avec <code>f = 8</code> est encore ouverte.</li>
<li><strong>Contourner.</strong> Le chemin sous le mur coûte 10 au total. Une fois qu&#39;A* est dessus, chaque pas garde <code>f</code> à 10 : <code>h</code> est maintenant exact, donc A* va tout droit jusqu&#39;à <code>G</code>.</li>
<li><strong>Terminé.</strong> <code>G</code> sort de la liste ouverte avec <code>g = 10</code>. En suivant les parents, on obtient le chemin de 10 pas.</li>
</ol>
<p>Le <a href="/fr/visualizers/a-star/">visualiseur A*</a> déroule cet exemple pas à pas, et le <a href="/fr/visualizers/dijkstra/">visualiseur Dijkstra</a> montre l&#39;onde pour comparer.</p>
<h2 id="pourquoi-l-heuristique-compte">Pourquoi l&#39;heuristique compte</h2>
<p>Toute l&#39;astuce est dans <code>h</code>. Trois cas :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Heuristique</th>
<th>Résultat</th>
</tr>
</thead>
<tbody><tr>
<td><code>h = 0</code> pour chaque case</td>
<td>A* devient Dijkstra : correct, mais cherche dans toutes les directions</td>
</tr>
<tr>
<td>Jamais plus que le coût réel (<strong>admissible</strong>)</td>
<td>Toujours le plus court chemin, et en général bien moins de cases que Dijkstra</td>
</tr>
<tr>
<td>Parfois plus que le coût réel</td>
<td>Souvent plus rapide, mais peut renvoyer un chemin qui n&#39;est pas le plus court</td>
</tr>
</tbody></table>
</div>
<p>Une heuristique <strong>admissible</strong> ne surestime jamais. A* ne peut alors pas rater le meilleur chemin : tant qu&#39;il est ouvert, ses cases ont un <code>f</code> qui ne dépasse pas le vrai meilleur coût, donc elles sortent de la file avant que l&#39;arrivée puisse sortir par un chemin moins bon.</p>
<p>Plus <code>h</code> est proche du coût réel sans le dépasser, moins A* explore de cases. Les choix courants :</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Déplacements autorisés</th>
<th>Heuristique</th>
</tr>
</thead>
<tbody><tr>
<td>4 directions sur une grille</td>
<td>Manhattan : <code>dx + dy</code></td>
</tr>
<tr>
<td>8 directions, la diagonale coûte 1</td>
<td>Chebyshev : <code>max(dx, dy)</code></td>
</tr>
<tr>
<td>8 directions, la diagonale coûte √2</td>
<td>Octile : <code>max(dx, dy) + (√2 - 1) * min(dx, dy)</code></td>
</tr>
<tr>
<td>N&#39;importe quelle direction, comme des routes</td>
<td>Distance à vol d&#39;oiseau (euclidienne)</td>
</tr>
</tbody></table>
</div>
<p>Utiliser la distance de Manhattan quand les diagonales sont autorisées est un bug classique : elle surestime (un pas en diagonale coûte 1, mais Manhattan dit 2), donc A* peut rater le plus court chemin.</p>
<p>Beaucoup d&#39;heuristiques, dont Manhattan sur une grille à 4 directions, sont aussi <strong>cohérentes</strong> : <code>h</code> ne baisse jamais de plus que le coût d&#39;un pas. Avec une heuristique cohérente, une case est définitive dès sa première fermeture. C&#39;est pour ça que le code ci-dessous peut ignorer les cases fermées pour de bon.</p>
<h2 id="a-en-python">A* en Python</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> heapq</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> a_star</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(grid, start, goal):</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    """Plus court chemin sur une grille de chaînes, où '#' est un mur.</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    Renvoie la liste des cases du départ à l'arrivée, ou None."""</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    rows, cols </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(grid), </span><span style="color:#0550AE;--shiki-dark:#79C0FF">len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(grid[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">])</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    def</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> h</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(cell):  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># distance de Manhattan : jamais plus que la vraie distance</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> abs</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(cell[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> goal[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> abs</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(cell[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> goal[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">])</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    g </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {start: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">}  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># meilleur nombre de pas connu depuis le départ</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    came_from </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {}  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># case -> la case d'avant sur le meilleur chemin</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    open_heap </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [(h(start), </span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, start)]  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># (f, g, case)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    closed </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    while</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> open_heap:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        f, steps, cell </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> heapq.heappop(open_heap)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cell </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> closed:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            continue</span><span style="color:#6E7781;--shiki-dark:#8B949E">  # une ancienne entrée, moins bonne, pour une case déjà fermée</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cell </span><span style="color:#CF222E;--shiki-dark:#FF7B72">==</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> goal:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            path </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [cell]</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            while</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cell </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> came_from:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                cell </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> came_from[cell]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                path.append(cell)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> path[::</span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        closed.add(cell)</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        r, c </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cell</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> nr, nc </span><span style="color:#CF222E;--shiki-dark:#FF7B72">in</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ((r </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, c), (r </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, c), (r, c </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">), (r, c </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)):</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            if</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> not</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> &#x3C;=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> nr </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rows </span><span style="color:#CF222E;--shiki-dark:#FF7B72">and</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 0</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> &#x3C;=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> nc </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cols) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">or</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> grid[nr][nc] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">==</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "#"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">                continue</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            new_g </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> steps </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> new_g </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> g.get((nr, nc), </span><span style="color:#0550AE;--shiki-dark:#79C0FF">float</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"inf"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)):</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                g[(nr, nc)] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> new_g</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                came_from[(nr, nc)] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cell</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                heapq.heappush(open_heap, (new_g </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> h((nr, nc)), new_g, (nr, nc)))</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> None</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">grid </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    "...#...."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    "...#...."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    "...#...."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    "...#...."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">    "........"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">path </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> a_star(grid, (</span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">0</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">), (</span><span style="color:#0550AE;--shiki-dark:#79C0FF">2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">6</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">))</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">print</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">len</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(path) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">-</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)  </span><span style="color:#6E7781;--shiki-dark:#8B949E"># 10</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Quelques détails de ce code :</p>
<ul>
<li>Le module <code>heapq</code> de Python n&#39;a pas d&#39;opération «\xA0diminuer la priorité\xA0». Au lieu de mettre à jour une case dans le tas, le code la rajoute avec le meilleur score et ignore l&#39;ancienne entrée quand elle sort (<code>if cell in closed</code>). C&#39;est la façon habituelle de faire.</li>
<li>Le tuple est <code>(f, g, cell)</code>, donc les égalités sur <code>f</code> sont départagées par le plus petit <code>g</code> d&#39;abord. N&#39;importe quel départage donne un plus court chemin. Départager vers le <code>g</code> le <strong>plus grand</strong> (les cases plus proches de l&#39;arrivée) explore souvent moins de cases.</li>
<li>Pour un graphe pondéré, remplacez <code>steps + 1</code> par <code>steps + cost(cell, neighbor)</code>. Rien d&#39;autre ne change.</li>
</ul>
<h2 id="complexite">Complexité</h2>
<p>Avec un tas binaire, A* tourne en <code>O(E log V)</code> dans le pire cas, comme Dijkstra, où <code>V</code> est le nombre de cases (les nœuds) et <code>E</code> le nombre de déplacements (les arêtes). Avec <code>h = 0</code>, c&#39;<strong>est</strong> Dijkstra. Le gain se voit en pratique : avec une bonne heuristique, A* ne ferme qu&#39;une petite partie du graphe. Sur la grille d&#39;exemple, A* ferme 21 cases là où Dijkstra en ferme 48.</p>
<p>Le point faible, c&#39;est la mémoire : A* garde toutes les cases ouvertes et fermées. Pour les très grandes cartes, les jeux et les moteurs d&#39;itinéraires utilisent des variantes comme IDA*, le jump point search sur les grilles, ou des raccourcis précalculés sur les réseaux routiers.</p>
<h2 id="a-vs-dijkstra-vs-greedy-best-first">A* vs Dijkstra vs greedy best-first</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Algorithme</th>
<th>Choisit la case avec le plus petit</th>
<th>Plus court chemin ?</th>
<th>Explore</th>
</tr>
</thead>
<tbody><tr>
<td>Dijkstra</td>
<td><code>g</code></td>
<td>Oui</td>
<td>Dans toutes les directions</td>
</tr>
<tr>
<td>Greedy best-first</td>
<td><code>h</code></td>
<td>Non, il peut faire un long détour</td>
<td>Droit vers l&#39;arrivée, se bloque derrière les murs</td>
</tr>
<tr>
<td>A*</td>
<td><code>g + h</code></td>
<td>Oui, si <code>h</code> ne surestime jamais</td>
<td>Vers l&#39;arrivée, en contournant les obstacles</td>
</tr>
</tbody></table>
</div>
<p>Utilisez Dijkstra quand il n&#39;y a pas d&#39;arrivée précise (vous voulez les distances vers tous les nœuds) ou pas de bonne heuristique. Utilisez A* quand il y a une seule arrivée et que vous pouvez estimer la distance jusqu&#39;à elle, comme sur les grilles et les cartes.</p>
<h2 id="en-bref">En bref</h2>
<ol>
<li>A* donne à chaque case le score <code>f = g + h</code> : le coût réel jusqu&#39;ici plus une estimation du coût restant.</li>
<li>Il explore toujours la case ouverte avec le plus petit <code>f</code>, puis remonte les liens de parent une fois l&#39;arrivée atteinte.</li>
<li>Si <code>h</code> ne surestime jamais, le chemin est le plus court. La distance de Manhattan convient aux grilles à 4 directions, la distance à vol d&#39;oiseau aux cartes.</li>
<li>Avec <code>h = 0</code>, A* devient Dijkstra. Un <code>h</code> qui estime trop haut le rend rapide mais faux.</li>
<li>Utilisez une file de priorité pour la liste ouverte, et ignorez les entrées périmées au lieu de les mettre à jour.</li>
</ol>
`,headings:[{id:`le-probleme`,text:`Le problème`},{id:`l-idee-f-g-h`,text:`L'idée : f = g + h`},{id:`comment-fonctionne-a`,text:`Comment fonctionne A*`},{id:`un-exemple-complet`,text:`Un exemple complet`},{id:`pourquoi-l-heuristique-compte`,text:`Pourquoi l'heuristique compte`},{id:`a-en-python`,text:`A* en Python`},{id:`complexite`,text:`Complexité`},{id:`a-vs-dijkstra-vs-greedy-best-first`,text:`A* vs Dijkstra vs greedy best-first`},{id:`en-bref`,text:`En bref`}],parents:[],related:[{title:`Les processus d'équipe à définir quand on est tech lead d'une équipe agile`,description:`Les processus courants qu'un tech lead ou un team lead devrait définir avec une équipe agile, de la Definition of Done et la revue de code aux mises en production, aux incidents et à la dette technique, avec des modèles à copier.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/team-processes-to-agree-on-as-a-tech-lead/`},{title:`nginx2root\xA0: ce que les nouvelles failles de nginx apprennent sur la protection de votre origine`,description:`En novembre 2026, dix vulnérabilités de nginx ont été révélées, dont cinq bugs de corruption mémoire baptisés nginx2root. Pourquoi un proxy placé devant nginx protège de certaines et pas des autres, ce que veut dire «\xA0protéger l'origine\xA0», et la checklist pour sécuriser vos propres serveurs.`,date:`2026-12-18`,urlPath:`/fr/blog/essentials/cloudflare-nginx2root/`},{title:`Git merge ou rebase, expliqué`,description:`Merge et rebase apportent tous les deux les changements d'une branche dans une autre, mais ils laissent un historique différent. Voyez ce que chacun fait à vos commits, quand utiliser l'un ou l'autre, et la règle qui rend le rebase sûr.`,date:`2026-12-17`,urlPath:`/fr/blog/essentials/git-merge-vs-rebase/`},{title:`La notation Big O expliquée, avec des exemples`,description:`Comprenez la notation Big O simplement. Voyez O(1), O(log n), O(n), O(n log n), O(n²) et O(2ⁿ) avec des exemples en JavaScript, un tableau récapitulatif et des visualiseurs à regarder.`,date:`2026-12-17`,urlPath:`/fr/blog/essentials/big-o-notation-explained/`}],relatedPages:[]}})})}));