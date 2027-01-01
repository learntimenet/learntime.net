import{j as e,t}from"./LoaderHider-BZd0pg-V.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./addPageText-CDWkmgze.js";import{t as a}from"./PhpPlaygroundPage-DSHVn7qn.js";import{t as o}from"./FrenchPlaygroundPage-B6AuNzlO.js";import{t as s}from"./frenchJavaScriptPlaygroundText-WNf8S6v1.js";var c=n(),l=e(),u=[{href:`/fr/quiz/php/`,label:`Quiz PHP`},{href:`/fr/playgrounds/sql/`,label:`Bac à sable SQL`},{href:`/fr/learning-paths/backend/`,label:`Parcours backend`},{href:`/fr/tools/html-viewer/`,label:`Éditeur HTML`},{href:`/fr/quiz/rest-api/`,label:`Quiz API REST`}],d={"PHP playground":`Bac à sable PHP`,"Run PHP,":`Exécutez du PHP,`,"Write PHP and run it, with nothing to install and no account. Try your own code, or solve exercises that check your answer.":`Écrivez du PHP et exécutez-le, sans rien installer et sans compte. Essayez votre propre code, ou résolvez des exercices qui vérifient votre réponse.`,"The real PHP, on your device":`Le vrai PHP, sur votre appareil`,"This is PHP 8.5, compiled to WebAssembly by the php-wasm project. Your code isn't sent to a server. The first run downloads about 5 megabytes, then your browser keeps them.":`C'est PHP 8.5, compilé en WebAssembly par le projet php-wasm. Votre code n'est pas envoyé à un serveur. La première exécution télécharge environ 5 mégaoctets, que votre navigateur garde ensuite.`,"Code goes after <?php":`Le code vient après <?php`,"PHP prints everything outside its tags as it is, which is how it fills HTML pages. So if your code shows up in the output, the <?php at the start is missing. HTML shows as text here.":`PHP affiche tel quel tout ce qui est en dehors de ses balises\xA0: c'est ainsi qu'il remplit des pages HTML. Si votre code apparaît dans la sortie, c'est donc qu'il manque le <?php du début. Ici, le HTML s'affiche comme du texte.`,"There's no web server, so $_GET and $_POST are empty, and there's no database. Composer packages and the mbstring and curl extensions aren't included either.":`Il n'y a pas de serveur web, donc $_GET et $_POST sont vides, et il n'y a pas de base de données. Les paquets Composer et les extensions mbstring et curl ne sont pas inclus non plus.`,"Learn more about PHP":`En savoir plus sur PHP`,"Your PHP code":`Votre code PHP`,"Loading PHP… The first time takes a few seconds.":`Chargement de PHP… La première fois prend quelques secondes.`,"PHP couldn't be loaded, or it ran out of memory. Check your connection, then run again.":`Impossible de charger PHP, ou il n'a plus assez de mémoire. Vérifiez votre connexion, puis exécutez à nouveau.`,"Arrays and loops":`Tableaux et boucles`,'<?php\n\n$prices = ["coffee" => 3.5, "tea" => 2.8, "juice" => 4.2];\n\nforeach ($prices as $name => $price) {\n    echo "$name: $price\\n";\n}\n\n$cheap = array_filter($prices, fn ($price) => $price < 4);\necho "Under 4: ", implode(", ", array_keys($cheap)), "\\n";\n\n$average = array_sum($prices) / count($prices);\necho "Average: ", number_format($average, 2), "\\n";\n':`<?php

$prices = ["café" => 3.5, "thé" => 2.8, "jus" => 4.2];

foreach ($prices as $name => $price) {
    echo "{$name}\xA0: $price\\n";
}

$cheap = array_filter($prices, fn ($price) => $price < 4);
echo "Moins de 4\xA0: ", implode(", ", array_keys($cheap)), "\\n";

$average = array_sum($prices) / count($prices);
echo "Moyenne\xA0: ", number_format($average, 2), "\\n";
`,"PHP in HTML":`Du PHP dans du HTML`,'<?php\n$title = "My list";\n$tasks = ["Write tests", "Fix the <form> bug"];\n?>\n<h1><?= htmlspecialchars($title) ?></h1>\n<ul>\n<?php foreach ($tasks as $task): ?>\n  <li><?= htmlspecialchars($task) ?></li>\n<?php endforeach; ?>\n</ul>\n':`<?php
$title = "Ma liste";
$tasks = ["Écrire les tests", "Corriger le bug du <form>"];
?>
<h1><?= htmlspecialchars($title) ?></h1>
<ul>
<?php foreach ($tasks as $task): ?>
  <li><?= htmlspecialchars($task) ?></li>
<?php endforeach; ?>
</ul>
`,Classes:`Classes`,'<?php\n\nclass Product\n{\n    // The constructor declares the properties and fills them.\n    public function __construct(\n        public readonly string $name,\n        private float $price,\n    ) {\n    }\n\n    public function withDiscount(int $percent): Product\n    {\n        return new Product($this->name, $this->price * (1 - $percent / 100));\n    }\n\n    public function label(): string\n    {\n        return $this->name . ": " . number_format($this->price, 2);\n    }\n}\n\n$book = new Product("PHP book", 30);\necho $book->label(), "\\n";\necho $book->withDiscount(20)->label(), "\\n";\n':`<?php

class Product
{
    // Le constructeur déclare les propriétés et les remplit.
    public function __construct(
        public readonly string $name,
        private float $price,
    ) {
    }

    public function withDiscount(int $percent): Product
    {
        return new Product($this->name, $this->price * (1 - $percent / 100));
    }

    public function label(): string
    {
        return $this->name . "\xA0: " . number_format($this->price, 2);
    }
}

$book = new Product("Livre PHP", 30);
echo $book->label(), "\\n";
echo $book->withDiscount(20)->label(), "\\n";
`,"Enum and match":`Enum et match`,'<?php\n\nenum Status: string\n{\n    case Paid = "paid";\n    case Sent = "sent";\n    case Cancelled = "cancelled";\n\n    public function message(): string\n    {\n        return match ($this) {\n            Status::Paid => "We\'re packing your order.",\n            Status::Sent => "Your order is on its way.",\n            Status::Cancelled => "Your order was cancelled.",\n        };\n    }\n}\n\n// from() turns a text, like a value from a database, into a case.\necho Status::from("sent")->message(), "\\n";\n\n// tryFrom() gives null when no case has this value.\nvar_dump(Status::tryFrom("lost"));\n':`<?php

enum Status: string
{
    case Paid = "paid";
    case Sent = "sent";
    case Cancelled = "cancelled";

    public function message(): string
    {
        return match ($this) {
            Status::Paid => "Nous préparons votre commande.",
            Status::Sent => "Votre commande est en route.",
            Status::Cancelled => "Votre commande a été annulée.",
        };
    }
}

// from() transforme un texte, comme une valeur d'une base de données, en case.
echo Status::from("sent")->message(), "\\n";

// tryFrom() donne null quand aucun case n'a cette valeur.
var_dump(Status::tryFrom("lost"));
`,"Handle an error":`Gérer une erreur`,'<?php\n\nfunction readAge(string $text): int\n{\n    if (!ctype_digit($text)) {\n        throw new InvalidArgumentException("\\"$text\\" is not an age.");\n    }\n    return (int) $text;\n}\n\nforeach (["36", "abc"] as $text) {\n    try {\n        echo "Age: ", readAge($text), "\\n";\n    } catch (InvalidArgumentException $error) {\n        echo "Skipped: ", $error->getMessage(), "\\n";\n    }\n}\n':`<?php

function readAge(string $text): int
{
    if (!ctype_digit($text)) {
        throw new InvalidArgumentException("\\"$text\\" n'est pas un âge.");
    }
    return (int) $text;
}

foreach (["36", "abc"] as $text) {
    try {
        echo "Âge\xA0: ", readAge($text), "\\n";
    } catch (InvalidArgumentException $error) {
        echo "Ignoré\xA0: ", $error->getMessage(), "\\n";
    }
}
`,"JSON and dates":`JSON et dates`,'<?php\n\n$json = \'{"name": "Ada", "joined": "2026-03-15"}\';\n\n// true gives an array instead of an object.\n$user = json_decode($json, true);\n\n$joined = new DateTimeImmutable($user["joined"]);\n$user["trialEnds"] = $joined->modify("+30 days")->format("Y-m-d");\n\necho json_encode($user, JSON_PRETTY_PRINT), "\\n";\n':`<?php

$json = '{"name": "Ada", "joined": "2026-03-15"}';

// true donne un tableau au lieu d'un objet.
$user = json_decode($json, true);

$joined = new DateTimeImmutable($user["joined"]);
$user["trialEnds"] = $joined->modify("+30 days")->format("Y-m-d");

echo json_encode($user, JSON_PRETTY_PRINT), "\\n";
`,"Pipe operator":`L'opérateur pipe`,'<?php\n\n// New in PHP 8.5: |> gives the value on its left to the function on its right.\n$slug = "  Hello PHP World "\n    |> trim(...)\n    |> strtolower(...)\n    |> (fn ($text) => str_replace(" ", "-", $text));\n\necho $slug, "\\n";\necho "PHP ", PHP_VERSION, "\\n";\n':`<?php

// Nouveau dans PHP 8.5\xA0: |> donne la valeur de gauche à la fonction de droite.
$slug = "  Bonjour PHP "
    |> trim(...)
    |> strtolower(...)
    |> (fn ($text) => str_replace(" ", "-", $text));

echo $slug, "\\n";
echo "PHP ", PHP_VERSION, "\\n";
`,"Say hello":`Dire bonjour`,'Write greet($name), which returns a greeting: greet("Ada") returns "Hello, Ada!".':`Écrivez greet($name), qui renvoie une salutation en anglais\xA0: greet("Ada") renvoie "Hello, Ada!".`,'Variables are replaced inside double quotes, not inside single ones: "Hello, $name!". Use return, not echo: echo prints the text, but the function gives nothing back.':`Les variables sont remplacées entre guillemets doubles, pas entre guillemets simples\xA0: "Hello, $name!". Utilisez return, pas echo\xA0: echo affiche le texte, mais la fonction ne renvoie rien.`,"Price with tax":`Prix avec taxe`,"Write priceWithTax($price, $rate), which adds a tax given in percent, and rounds to 2 decimals: with a price of 10 and a rate of 20, the result is 12.":`Écrivez priceWithTax($price, $rate), qui ajoute une taxe donnée en pourcentage et arrondit à 2 décimales\xA0: avec un prix de 10 et un taux de 20, le résultat est 12.`,"The tax is $price * $rate / 100. Add it to the price, then give the result to round(), with 2 as its second argument.":`La taxe vaut $price * $rate / 100. Ajoutez-la au prix, puis donnez le résultat à round(), avec 2 en deuxième argument.`,FizzBuzz:`FizzBuzz`,'Write fizzBuzz($n), which returns "Fizz" when $n can be divided by 3, "Buzz" when it can be divided by 5, "FizzBuzz" when it can be divided by both, and the number as a string otherwise.':`Écrivez fizzBuzz($n), qui renvoie "Fizz" quand $n est divisible par 3, "Buzz" quand il est divisible par 5, "FizzBuzz" quand il est divisible par les deux, et le nombre sous forme de chaîne sinon.`,"$n % 3 gives what is left after dividing by 3, so it's 0 when $n can be divided by 3. Test the case of both first. (string) $n turns a number into a string.":`Le modulo, $n%3, donne le reste de la division par 3\xA0: il vaut donc 0 quand $n est divisible par 3. Testez d'abord le cas des deux. (string) $n transforme un nombre en chaîne.`,"Filter a list":`Filtrer une liste`,'Write adultNames($people), which returns the names of the people who are 18 or older, in the same order. Each person is an array with the keys "name" and "age". The result is a list: its keys are 0, 1, 2…':`Écrivez adultNames($people), qui renvoie les noms des personnes de 18 ans ou plus, dans le même ordre. Chaque personne est un tableau avec les clés "name" et "age". Le résultat est une liste\xA0: ses clés sont 0, 1, 2…`,'array_filter keeps some of the people, but it also keeps their old keys. array_column($kept, "name") takes the names and numbers them again from 0. A foreach that fills an empty array works too.':`array_filter garde une partie des personnes, mais aussi leurs anciennes clés. array_column($kept, "name") prend les noms et les renumérote à partir de 0. Un foreach qui remplit un tableau vide marche aussi.`,"Total of a cart":`Total d'un panier`,'Write cartTotal($items), which returns the total price of a cart. Each item has a "price" and sometimes a "quantity": without one, count 1.':`Écrivez cartTotal($items), qui renvoie le prix total d'un panier. Chaque article a un prix ("price") et parfois une quantité ("quantity")\xA0: sans quantité, comptez 1.`,'Add up in a foreach, starting from 0. $item["quantity"] ?? 1 gives the quantity, or 1 when the key doesn\'t exist, without a warning.':`Additionnez dans un foreach, en partant de 0. $item["quantity"] ?? 1 donne la quantité, ou 1 quand la clé n'existe pas, sans avertissement.`,"A safe HTML list":`Une liste HTML sûre`,"Write htmlList($items), which returns an HTML list on one line: <ul><li>Tea</li><li>Milk</li></ul>. Escape each item, so a visitor who types HTML can't add tags to your page.":`Écrivez htmlList($items), qui renvoie une liste HTML sur une seule ligne\xA0: <ul><li>Tea</li><li>Milk</li></ul>. Échappez chaque élément, pour qu'un visiteur qui saisit du HTML ne puisse pas ajouter de balises à votre page.`,"htmlspecialchars($item) turns < into &lt; and & into &amp;. Use array_map to put each escaped item between <li> and </li>, then implode to join them.":`htmlspecialchars($item) transforme < en &lt; et & en &amp;. Utilisez array_map pour mettre chaque élément échappé entre <li> et </li>, puis implode pour les assembler.`,"Count the words":`Compter les mots`,'Write countWords($text), which returns how many times each word appears, in lowercase: for "Tea or tea", it returns ["tea" => 2, "or" => 1]. Words are separated by spaces, sometimes several.':`Écrivez countWords($text), qui renvoie le nombre d'apparitions de chaque mot, en minuscules\xA0: pour "Tea or tea", elle renvoie ["tea" => 2, "or" => 1]. Les mots sont séparés par des espaces, parfois plusieurs.`,'preg_split("/\\s+/", $text, -1, PREG_SPLIT_NO_EMPTY) cuts the text at the spaces and skips empty pieces. array_count_values counts each value of an array.':`preg_split("/\\s+/", $text, -1, PREG_SPLIT_NO_EMPTY) coupe le texte aux espaces et ignore les morceaux vides. array_count_values compte chaque valeur d'un tableau.`,"Text for a URL":`Un texte pour une URL`,'Write slugify($title), which turns a title into text for a URL: lowercase letters and digits, with one hyphen in place of anything else, and none at the start or the end. "Hello, World!" gives "hello-world".':`Écrivez slugify($title), qui transforme un titre en texte pour une URL\xA0: des lettres minuscules et des chiffres, avec un seul tiret à la place de tout le reste, et aucun au début ni à la fin. "Hello, World!" donne "hello-world".`,'After strtolower, preg_replace("/[^a-z0-9]+/", "-", $text) replaces each group of other characters with one hyphen. trim($text, "-") removes the hyphens at both ends.':`Après strtolower, preg_replace("/[^a-z0-9]+/", "-", $text) remplace chaque groupe d'autres caractères par un seul tiret. trim($text, "-") enlève les tirets aux deux bouts.`,"Sort by price, then by name":`Trier par prix, puis par nom`,'Write sortedNames($products), which returns the names of the products, the cheapest first. Products with the same price are in alphabetical order. Each product has a "name" and a "price".':`Écrivez sortedNames($products), qui renvoie les noms des produits, le moins cher en premier. Les produits au même prix sont dans l'ordre alphabétique. Chaque produit a un nom ("name") et un prix ("price").`,'usort sorts an array with a function that compares two items. <=> also compares two arrays, value by value: [$a["price"], $a["name"]] <=> [$b["price"], $b["name"]].':`usort trie un tableau avec une fonction qui compare deux éléments. <=> compare aussi deux tableaux, valeur par valeur\xA0: [$a["price"], $a["name"]] <=> [$b["price"], $b["name"]].`,"Group rows":`Regrouper des lignes`,'Write groupBy($rows, $key), which groups rows by the value they have for a key: groupBy($rows, "city") returns an array with each city as a key, and the list of its rows as the value.':`Écrivez groupBy($rows, $key), qui regroupe des lignes selon leur valeur pour une clé\xA0: groupBy($rows, "city") renvoie un tableau avec chaque ville comme clé, et la liste de ses lignes comme valeur.`,"Go through the rows with foreach. $groups[$row[$key]][] = $row adds the row to its group, and PHP creates the group the first time.":`Parcourez les lignes avec foreach. $groups[$row[$key]][] = $row ajoute la ligne à son groupe, et PHP crée le groupe la première fois.`,"A bank account":`Un compte bancaire`,"Write the class Account. new Account(50) opens an account with 50. deposit($amount) and withdraw($amount) change the balance and return the account, so calls can follow each other. balance() returns the balance. withdraw throws an InvalidArgumentException when the amount is more than the balance.":`Écrivez la classe Account. new Account(50) ouvre un compte avec 50. deposit($amount) et withdraw($amount) changent le solde et renvoient le compte, pour enchaîner les appels. balance() renvoie le solde. withdraw lève une InvalidArgumentException quand le montant dépasse le solde.`,'Write private int $balance in the parentheses of __construct to create the property. End deposit and withdraw with return $this. To refuse: throw new InvalidArgumentException("Not enough money").':`Écrivez private int $balance entre les parenthèses de __construct pour créer la propriété. Terminez deposit et withdraw par return $this. Pour refuser\xA0: throw new InvalidArgumentException("Not enough money").`,"Take from a generator":`Prendre les valeurs d'un générateur`,"Write firstValues($values, $count), which returns a list of the first $count values. $values can be an array, or a generator that never ends: don't ask it for more values than you need.":`Écrivez firstValues($values, $count), qui renvoie une liste des $count premières valeurs. $values peut être un tableau, ou un générateur qui ne finit jamais\xA0: ne lui demandez pas plus de valeurs que nécessaire.`,"iterator_to_array would wait for the end of the generator. Use foreach, put each value in an array, and return as soon as the array has $count values. What if $count is 0?":`iterator_to_array attendrait la fin du générateur. Utilisez foreach, mettez chaque valeur dans un tableau, et terminez avec return dès que le tableau a $count valeurs. Et si $count vaut 0\xA0?`},f=r();i(`fr`,{...s,...d});function p(){return(0,f.jsx)(o,{children:(0,f.jsx)(a,{links:u})})}(0,l.createRoot)(document.getElementById(`root`)).render((0,f.jsx)(c.StrictMode,{children:(0,f.jsx)(t,{children:(0,f.jsx)(p,{})})}));