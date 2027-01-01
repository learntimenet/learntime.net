import{j as e,t}from"./LoaderHider-BZd0pg-V.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./addPageText-CDWkmgze.js";import{t as a}from"./JiraMarkupEditorPage-HreyDOhf.js";import{t as o}from"./FrenchToolPage-Co0lSVJt.js";var s=n(),c=e(),l={"Jira markup editor":`Éditeur de balisage Jira`,"Write Jira tickets,":`Écrivez vos tickets Jira,`,"see them as Jira shows them.":`voyez-les comme dans Jira.`,"Click the description and edit it as formatted text, like in Jira. Start from a bug report or user story template, and copy it as Jira wiki markup or Markdown.":`Cliquez sur la description et modifiez-la en texte mis en forme, comme dans Jira. Partez d'un modèle de rapport de bug ou de user story, puis copiez-la en balisage wiki Jira ou en Markdown.`,Description:`Description`,Templates:`Modèles`,"Start from:":`Partir de\xA0:`,"Add a description…":`Ajoutez une description…`,Edit:`Modifier`,"Edit description":`Modifier la description`,"Click the description to edit it.":`Cliquez sur la description pour la modifier.`,"Copy as Markdown":`Copier en Markdown`,"Copy Jira markup":`Copier le balisage Jira`,"Markdown copied.":`Markdown copié.`,"Jira markup copied.":`Balisage Jira copié.`,"Copying was refused: select the text and copy it by hand.":`La copie a été refusée\xA0: sélectionnez le texte et copiez-le à la main.`,Editor:`Éditeur`,Visual:`Visuel`,Markup:`Balisage`,Formatting:`Mise en forme`,"Description editor":`Éditeur de la description`,"Jira markup":`Balisage Jira`,"Write Jira markup here, use the toolbar, or paste Markdown and convert it.":`Écrivez du balisage Jira ici, utilisez la barre d'outils, ou collez du Markdown et convertissez-le.`,Save:`Enregistrer`,Cancel:`Annuler`,"Ctrl+Enter to save, Esc to cancel":`Ctrl+Entrée pour enregistrer, Échap pour annuler`,"Convert Markdown to Jira":`Convertir le Markdown en Jira`,"Saved.":`Enregistré.`,"Changes discarded.":`Modifications abandonnées.`,"Converted from Markdown. Cancel to undo.":`Converti depuis Markdown. Annulez pour revenir en arrière.`,"Editing. Your draft is kept in this browser.":`Modification en cours. Votre brouillon est gardé dans ce navigateur.`,"Text style":`Style du texte`,"Normal text":`Texte normal`,"Heading 1":`Titre 1`,"Heading 2":`Titre 2`,"Heading 3":`Titre 3`,"Heading 4":`Titre 4`,Heading:`Titre`,Bold:`Gras`,Italic:`Italique`,Underline:`Souligné`,Strikethrough:`Barré`,"Red text":`Texte rouge`,Monospace:`Chasse fixe`,Link:`Lien`,Quote:`Citation`,"Bullet list":`Liste à puces`,"Numbered list":`Liste numérotée`,Table:`Tableau`,"Code block":`Bloc de code`,Code:`Code`,Panel:`Panneau`,"Link address":`Adresse du lien`,Cell:`Cellule`,Note:`Note`,Text:`Texte`,"bold text":`texte en gras`,"italic text":`texte en italique`,"underlined text":`texte souligné`,"struck text":`texte barré`,"red text":`texte rouge`,"link text":`texte du lien`,"Where this markup works":`Où ce balisage fonctionne`,"Jira Server and Data Center use wiki markup in descriptions and comments, and so do many Jira integrations and APIs. In Jira Cloud's editor, type the same shortcuts or paste into a markup field.":`Jira Server et Data Center utilisent le balisage wiki dans les descriptions et les commentaires, tout comme beaucoup d'intégrations et d'API de Jira. Dans l'éditeur de Jira Cloud, tapez les mêmes raccourcis ou collez le texte dans un champ qui accepte le balisage.`,"Edit like in Jira":`Modifiez comme dans Jira`,"Click the description and format it with the toolbar or Ctrl+B, Ctrl+I and Ctrl+U: no special characters to type. The Markup tab shows the wiki markup behind it.":`Cliquez sur la description et mettez-la en forme avec la barre d'outils ou Ctrl+B, Ctrl+I et Ctrl+U\xA0: aucun caractère spécial à taper. L'onglet Balisage montre le balisage wiki correspondant.`,"From and to Markdown":`Depuis et vers Markdown`,"Paste Markdown from GitHub or a chat assistant and click Convert to get Jira markup. Copy as Markdown does the opposite, for a README or a pull request.":`Collez dans l'onglet Balisage du Markdown venu de GitHub ou d'un assistant IA, puis cliquez sur «\xA0Convertir le Markdown en Jira\xA0». «\xA0Copier en Markdown\xA0» fait l'inverse, pour un README ou une pull request.`},u=[{id:`bug`,label:`Rapport de bug`,markup:`h2. Résumé
Le bouton de paiement ne fait rien sur Safari 18 quand le panier contient un code promo.

h3. Étapes pour reproduire
# Ajouter un produit au panier
# Appliquer le code {{WINTER10}}
# Cliquer sur *Payer*

h3. Résultat attendu
La page de paiement s'ouvre.

h3. Résultat obtenu
Rien ne se passe. La console affiche\xA0:
{code:javascript}
TypeError: Cannot read properties of undefined (reading 'total')
{code}

h3. Environnement
||Navigateur||Version||OS||
|Safari|18.1|macOS 15|
|Chrome|131|Windows 11 (fonctionne) (/)|

{panel:title=Impact}
Environ 8\xA0% des commandes utilisent un code promo. (!)
{panel}`},{id:`story`,label:`User story`,markup:`h2. User story
En tant que *client régulier*, je veux _recommander une ancienne commande en un clic_, afin de gagner du temps sur les achats que je fais tous les mois.

h3. Critères d'acceptation
* L'historique affiche un bouton *Recommander* sur chaque commande
* Recommander ajoute au panier tous les articles encore en stock
** Un message liste les articles en rupture de stock
* Le panier s'ouvre ensuite

h3. Notes
* Design\xA0: [maquette Figma|https://www.figma.com/]
* Hors périmètre\xA0: modifier les quantités avant de recommander

h3. Definition of done
# Les tests unitaires et end-to-end passent
# Relu par [~product.owner]
# Livré derrière le feature flag {{reorder}}`},{id:`release`,label:`Notes de version`,markup:`h2. Version 2.4.0

h3. Nouveautés
* Mode sombre dans les paramètres (/)
* Export des rapports en CSV

h3. Corrections
* La connexion n'échoue plus quand l'e-mail contient des majuscules
* -Recherche lente sur les gros projets- Corrigé en 2.3.2

h3. Notes de mise à jour
{quote}
L'endpoint {{/v1/reports}} est obsolète et sera supprimé en 3.0.
{quote}

----
Liste complète des changements\xA0: [GitHub|https://github.com/]`}],d=r();i(`fr`,l);function f(){return(0,d.jsx)(o,{children:(0,d.jsx)(a,{templates:u})})}(0,c.createRoot)(document.getElementById(`root`)).render((0,d.jsx)(s.StrictMode,{children:(0,d.jsx)(t,{children:(0,d.jsx)(f,{})})}));