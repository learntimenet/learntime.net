import{O as e,i as t,k as n,n as r}from"./LoaderHider-CjjCCztx.js";import{n as i}from"./cn-d6NcfcpF.js";import{t as a}from"./jsx-runtime-By8HlURe.js";import{t as o}from"./translate-DezkC1Bh.js";import{t as s}from"./PageHero-BsBqHOON.js";import{t as c}from"./AsideLayout-Bc3nl5fW.js";import{t as l}from"./DisqusComments-W1ynQ_7j.js";import{t as u}from"./siteUrl-CImVMCWN.js";import{t as d}from"./PlaygroundPagesContext-DLgV10iw.js";import{n as f,t as p}from"./ExercisePicker-E7cWoEm6.js";import{n as m,t as h}from"./JavaScriptResults-o9aEqvZX.js";var g=i(),_=[{name:`Arrays and loops`,code:`<?php

$prices = ["coffee" => 3.5, "tea" => 2.8, "juice" => 4.2];

foreach ($prices as $name => $price) {
    echo "$name: $price\\n";
}

$cheap = array_filter($prices, fn ($price) => $price < 4);
echo "Under 4: ", implode(", ", array_keys($cheap)), "\\n";

$average = array_sum($prices) / count($prices);
echo "Average: ", number_format($average, 2), "\\n";
`},{name:`PHP in HTML`,code:`<?php
$title = "My list";
$tasks = ["Write tests", "Fix the <form> bug"];
?>
<h1><?= htmlspecialchars($title) ?></h1>
<ul>
<?php foreach ($tasks as $task): ?>
  <li><?= htmlspecialchars($task) ?></li>
<?php endforeach; ?>
</ul>
`},{name:`Classes`,code:`<?php

class Product
{
    // The constructor declares the properties and fills them.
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
        return $this->name . ": " . number_format($this->price, 2);
    }
}

$book = new Product("PHP book", 30);
echo $book->label(), "\\n";
echo $book->withDiscount(20)->label(), "\\n";
`},{name:`Enum and match`,code:`<?php

enum Status: string
{
    case Paid = "paid";
    case Sent = "sent";
    case Cancelled = "cancelled";

    public function message(): string
    {
        return match ($this) {
            Status::Paid => "We're packing your order.",
            Status::Sent => "Your order is on its way.",
            Status::Cancelled => "Your order was cancelled.",
        };
    }
}

// from() turns a text, like a value from a database, into a case.
echo Status::from("sent")->message(), "\\n";

// tryFrom() gives null when no case has this value.
var_dump(Status::tryFrom("lost"));
`},{name:`Handle an error`,code:`<?php

function readAge(string $text): int
{
    if (!ctype_digit($text)) {
        throw new InvalidArgumentException("\\"$text\\" is not an age.");
    }
    return (int) $text;
}

foreach (["36", "abc"] as $text) {
    try {
        echo "Age: ", readAge($text), "\\n";
    } catch (InvalidArgumentException $error) {
        echo "Skipped: ", $error->getMessage(), "\\n";
    }
}
`},{name:`JSON and dates`,code:`<?php

$json = '{"name": "Ada", "joined": "2026-03-15"}';

// true gives an array instead of an object.
$user = json_decode($json, true);

$joined = new DateTimeImmutable($user["joined"]);
$user["trialEnds"] = $joined->modify("+30 days")->format("Y-m-d");

echo json_encode($user, JSON_PRETTY_PRINT), "\\n";
`},{name:`Pipe operator`,code:`<?php

// New in PHP 8.5: |> gives the value on its left to the function on its right.
$slug = "  Hello PHP World "
    |> trim(...)
    |> strtolower(...)
    |> (fn ($text) => str_replace(" ", "-", $text));

echo $slug, "\\n";
echo "PHP ", PHP_VERSION, "\\n";
`}],v=[{id:`greet`,title:`Say hello`,level:`Beginner`,goal:`Write greet($name), which returns a greeting: greet("Ada") returns "Hello, Ada!".`,hint:`Variables are replaced inside double quotes, not inside single ones: "Hello, $name!". Use return, not echo: echo prints the text, but the function gives nothing back.`,starter:`<?php

function greet(string $name): string
{
    
}
`,checks:[{call:`greet("Ada")`,expected:`'Hello, Ada!'`},{call:`greet("Linus")`,expected:`'Hello, Linus!'`}]},{id:`price-with-tax`,title:`Price with tax`,level:`Beginner`,goal:`Write priceWithTax($price, $rate), which adds a tax given in percent, and rounds to 2 decimals: with a price of 10 and a rate of 20, the result is 12.`,hint:`The tax is $price * $rate / 100. Add it to the price, then give the result to round(), with 2 as its second argument.`,starter:`<?php

function priceWithTax(float $price, float $rate): float
{
    
}
`,checks:[{call:`priceWithTax(10, 20)`,expected:`12.0`},{call:`priceWithTax(19.99, 5.5)`,expected:`21.09`},{call:`priceWithTax(8, 0)`,expected:`8.0`}]},{id:`fizzbuzz`,title:`FizzBuzz`,level:`Beginner`,goal:`Write fizzBuzz($n), which returns "Fizz" when $n can be divided by 3, "Buzz" when it can be divided by 5, "FizzBuzz" when it can be divided by both, and the number as a string otherwise.`,hint:`$n % 3 gives what is left after dividing by 3, so it's 0 when $n can be divided by 3. Test the case of both first. (string) $n turns a number into a string.`,starter:`<?php

function fizzBuzz(int $n): string
{
    
}
`,checks:[{call:`fizzBuzz(9)`,expected:`'Fizz'`},{call:`fizzBuzz(10)`,expected:`'Buzz'`},{call:`fizzBuzz(30)`,expected:`'FizzBuzz'`},{call:`fizzBuzz(7)`,expected:`'7'`}]},{id:`adult-names`,title:`Filter a list`,level:`Beginner`,goal:`Write adultNames($people), which returns the names of the people who are 18 or older, in the same order. Each person is an array with the keys "name" and "age". The result is a list: its keys are 0, 1, 2…`,hint:`array_filter keeps some of the people, but it also keeps their old keys. array_column($kept, "name") takes the names and numbers them again from 0. A foreach that fills an empty array works too.`,starter:`<?php

function adultNames(array $people): array
{
    
}
`,checks:[{call:`adultNames([["name" => "Tom", "age" => 12], ["name" => "Ada", "age" => 36], ["name" => "Lea", "age" => 18]])`,expected:`['Ada', 'Lea']`},{call:`adultNames([["name" => "Tom", "age" => 12]])`,expected:`[]`}]},{id:`cart-total`,title:`Total of a cart`,level:`Beginner`,goal:`Write cartTotal($items), which returns the total price of a cart. Each item has a "price" and sometimes a "quantity": without one, count 1.`,hint:`Add up in a foreach, starting from 0. $item["quantity"] ?? 1 gives the quantity, or 1 when the key doesn't exist, without a warning.`,starter:`<?php

function cartTotal(array $items): float
{
    
}
`,checks:[{call:`cartTotal([["price" => 3.5, "quantity" => 2], ["price" => 10]])`,expected:`17.0`},{call:`cartTotal([["price" => 5, "quantity" => 0], ["price" => 0.5]])`,expected:`0.5`},{call:`cartTotal([])`,expected:`0.0`}]},{id:`html-list`,title:`A safe HTML list`,level:`Intermediate`,goal:`Write htmlList($items), which returns an HTML list on one line: <ul><li>Tea</li><li>Milk</li></ul>. Escape each item, so a visitor who types HTML can't add tags to your page.`,hint:`htmlspecialchars($item) turns < into &lt; and & into &amp;. Use array_map to put each escaped item between <li> and </li>, then implode to join them.`,starter:`<?php

function htmlList(array $items): string
{
    
}
`,checks:[{call:`htmlList(["Tea", "Milk"])`,expected:`'<ul><li>Tea</li><li>Milk</li></ul>'`},{call:`htmlList(["<b>Salt</b> & pepper"])`,expected:`'<ul><li>&lt;b&gt;Salt&lt;/b&gt; &amp; pepper</li></ul>'`},{call:`htmlList([])`,expected:`'<ul></ul>'`}]},{id:`count-words`,title:`Count the words`,level:`Intermediate`,goal:`Write countWords($text), which returns how many times each word appears, in lowercase: for "Tea or tea", it returns ["tea" => 2, "or" => 1]. Words are separated by spaces, sometimes several.`,hint:`preg_split("/\\s+/", $text, -1, PREG_SPLIT_NO_EMPTY) cuts the text at the spaces and skips empty pieces. array_count_values counts each value of an array.`,starter:`<?php

function countWords(string $text): array
{
    
}
`,checks:[{call:`countWords("Tea or tea")`,expected:`['tea' => 2, 'or' => 1]`},{call:`countWords("  one  two one ")`,expected:`['one' => 2, 'two' => 1]`},{call:`countWords("")`,expected:`[]`}]},{id:`slugify`,title:`Text for a URL`,level:`Intermediate`,goal:`Write slugify($title), which turns a title into text for a URL: lowercase letters and digits, with one hyphen in place of anything else, and none at the start or the end. "Hello, World!" gives "hello-world".`,hint:`After strtolower, preg_replace("/[^a-z0-9]+/", "-", $text) replaces each group of other characters with one hyphen. trim($text, "-") removes the hyphens at both ends.`,starter:`<?php

function slugify(string $title): string
{
    
}
`,checks:[{call:`slugify("Hello, World!")`,expected:`'hello-world'`},{call:`slugify("  PHP 8.5 -- what's new? ")`,expected:`'php-8-5-what-s-new'`},{call:`slugify("API")`,expected:`'api'`}]},{id:`sort-products`,title:`Sort by price, then by name`,level:`Intermediate`,goal:`Write sortedNames($products), which returns the names of the products, the cheapest first. Products with the same price are in alphabetical order. Each product has a "name" and a "price".`,hint:`usort sorts an array with a function that compares two items. <=> also compares two arrays, value by value: [$a["price"], $a["name"]] <=> [$b["price"], $b["name"]].`,starter:`<?php

function sortedNames(array $products): array
{
    
}
`,checks:[{call:`sortedNames([["name" => "Tea", "price" => 3], ["name" => "Juice", "price" => 4], ["name" => "Coffee", "price" => 3]])`,expected:`['Coffee', 'Tea', 'Juice']`},{call:`sortedNames([["name" => "Cake", "price" => 2.9], ["name" => "Water", "price" => 2.1]])`,expected:`['Water', 'Cake']`}]},{id:`group-by`,title:`Group rows`,level:`Advanced`,goal:`Write groupBy($rows, $key), which groups rows by the value they have for a key: groupBy($rows, "city") returns an array with each city as a key, and the list of its rows as the value.`,hint:`Go through the rows with foreach. $groups[$row[$key]][] = $row adds the row to its group, and PHP creates the group the first time.`,starter:`<?php

function groupBy(array $rows, string $key): array
{
    
}
`,checks:[{call:`groupBy([["id" => 1, "city" => "Rome"], ["id" => 2, "city" => "Oslo"], ["id" => 3, "city" => "Rome"]], "city")`,expected:`['Rome' => [['id' => 1, 'city' => 'Rome'], ['id' => 3, 'city' => 'Rome']], 'Oslo' => [['id' => 2, 'city' => 'Oslo']]]`},{call:`groupBy([], "city")`,expected:`[]`}]},{id:`account`,title:`A bank account`,level:`Advanced`,goal:`Write the class Account. new Account(50) opens an account with 50. deposit($amount) and withdraw($amount) change the balance and return the account, so calls can follow each other. balance() returns the balance. withdraw throws an InvalidArgumentException when the amount is more than the balance.`,hint:`Write private int $balance in the parentheses of __construct to create the property. End deposit and withdraw with return $this. To refuse: throw new InvalidArgumentException("Not enough money").`,starter:`<?php

class Account
{
    
}
`,checks:[{call:`new Account(50)->balance()`,expected:`50`},{call:`new Account(50)->deposit(30)->withdraw(20)->balance()`,expected:`60`},{call:`new Account(10)->withdraw(10)->balance()`,expected:`0`},{call:`(function () { try { new Account(10)->withdraw(11); } catch (InvalidArgumentException) { return "refused"; } })()`,expected:`'refused'`}]},{id:`first-values`,title:`Take from a generator`,level:`Advanced`,goal:`Write firstValues($values, $count), which returns a list of the first $count values. $values can be an array, or a generator that never ends: don't ask it for more values than you need.`,hint:`iterator_to_array would wait for the end of the generator. Use foreach, put each value in an array, and return as soon as the array has $count values. What if $count is 0?`,starter:`<?php

function firstValues(iterable $values, int $count): array
{
    
}
`,checks:[{call:`firstValues((function () { $n = 1; while (true) yield $n++; })(), 3)`,expected:`[1, 2, 3]`},{call:`firstValues(["a", "b", "c"], 2)`,expected:`['a', 'b']`},{call:`firstValues(["a"], 5)`,expected:`['a']`},{call:`firstValues((function () { while (true) yield 1; })(), 0)`,expected:`[]`}]}];function y(){let e=null,t=()=>{e?.terminate(),e=null};return{stop:t,run:(n,{onReady:r,onOutput:i})=>new Promise((a,s)=>{e??=new Worker(new URL(`/assets/phpWorker-BrugSnkI.js`,``+import.meta.url),{type:`module`});let c=()=>{t(),s(Error(`PHP stopped working.`))};e.onerror=c,e.onmessage=({data:e})=>{e.type===`ready`?r():e.type===`output`?i(e.output):e.type===`done`?a(e.result):c()},e.postMessage({...n,cutNote:o(`The output is cut here: it's too long.`)})})}}var b=a(),x=`free`,S=1e4,C=e=>{let t=e;return typeof t==`object`&&!!t&&typeof t.exercise==`string`&&typeof t.codes==`object`&&t.codes!==null&&Object.values(t.codes).every(e=>typeof e==`string`)},w=e=>v.find(({id:t})=>t===e)?.starter??o(_[0].code),T=()=>{let e=new URLSearchParams(window.location.hash.slice(1)),t=e.get(`code`);if(t===null)return null;let n=e.get(`exercise`);return{exercise:v.some(({id:e})=>e===n)?n:x,code:t.slice(0,S)}};function E({buttonClassName:n}){let[r,i]=t(`php-playground:session`,{exercise:x,codes:{}},C),[a,s]=(0,g.useState)(`idle`),[c,l]=(0,g.useState)(``),[u,d]=(0,g.useState)([]),[E,D]=(0,g.useState)(null),[O,k]=(0,g.useState)(null),[A,j]=(0,g.useState)(``),M=(0,g.useRef)(null);(0,g.useEffect)(()=>()=>{M.current?.stop(),M.current=null},[]),(0,g.useEffect)(()=>{let e=T();e&&(i(t=>({exercise:e.exercise,codes:{...t.codes,[e.exercise]:e.code}})),window.history.replaceState(null,``,window.location.pathname))},[i]);let N=v.find(({id:e})=>e===r.exercise),P=N&&v[v.indexOf(N)+1],F=N?.id??x,I=r.codes[F]??w(F),L=a!==`idle`,R=()=>{L&&M.current?.stop(),s(`idle`),l(``),d([]),D(null),k(null)},z=e=>{R(),i(t=>({...t,exercise:e}))},B=e=>i(t=>({...t,codes:{...t.codes,[F]:e.slice(0,S)}})),V=()=>{R(),B(w(F))},H=async()=>{if(!(L||!I.trim())){R(),s(`loading`),l(o(`Loading PHP… The first time takes a few seconds.`)),M.current??=y();try{let t=await M.current.run({code:I,checks:N?.checks??[]},{onReady:()=>{s(`running`),l(o(`Running…`))},onOutput:e=>d(t=>[...t,e])});D(t),l(t.ok?e(`Finished in {time} ms`,{time:t.milliseconds}):o(`Ended with an error`)),N&&t.checks.length>0&&t.checks.every(({passed:e})=>e)&&k(N.id)}catch{l(o(`PHP couldn't be loaded, or it ran out of memory. Check your connection, then run again.`))}s(`idle`)}},U=()=>{M.current?.stop(),s(`idle`),l(o(`You stopped the program`))},W=async()=>{let e=new URLSearchParams({exercise:F,code:I}),t=`${window.location.origin}${window.location.pathname}#${e}`;try{await navigator.clipboard.writeText(t),j(o(`Link copied!`))}catch{j(o(`Couldn't copy the link.`))}window.setTimeout(()=>j(``),2500)};return(0,b.jsxs)(`div`,{className:`grid grid-cols-1 gap-6`,children:[(0,b.jsx)(p,{exercises:v,value:F,freePlayId:x,onChange:z}),N&&(0,b.jsx)(f,{exercise:N,isDone:O===N.id,next:P,onNext:z,buttonClassName:n}),!N&&(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`p`,{className:`m-0 mb-2 text-xs font-semibold text-text-muted`,children:o(`Start from an example (it replaces the code in the editor)`)}),(0,b.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:_.map(e=>(0,b.jsx)(`button`,{type:`button`,className:`cursor-pointer rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink-soft transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand`,onClick:()=>{R(),B(o(e.code))},children:o(e.name)},e.name))})]}),(0,b.jsx)(m,{label:o(`Your PHP code`),indent:`    `,value:I,maxLength:S,onChange:B,onRun:()=>void H()},F),(0,b.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[L?(0,b.jsx)(`button`,{type:`button`,className:`inline-flex min-h-10 cursor-pointer items-center rounded-full bg-ink px-5 text-sm font-bold text-paper transition-opacity hover:opacity-90`,onClick:U,children:o(`Stop`)}):(0,b.jsx)(`button`,{type:`button`,className:`inline-flex min-h-10 cursor-pointer items-center rounded-full bg-brand px-5 text-sm font-bold text-on-brand transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50`,onClick:()=>void H(),disabled:!I.trim(),children:o(`Run`)}),(0,b.jsx)(`button`,{type:`button`,className:n,onClick:V,children:o(`Start over`)}),(0,b.jsx)(`button`,{type:`button`,className:n,onClick:()=>void W(),disabled:!I.trim(),children:o(`Copy link`)}),(0,b.jsx)(`span`,{className:`text-sm font-semibold text-accent-teal`,"aria-live":`polite`,children:A})]}),(0,b.jsx)(h,{status:c,output:u,result:E})]})}var D=`inline-flex min-h-10 cursor-pointer items-center rounded-full border border-border bg-surface px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:bg-surface disabled:hover:text-ink-soft`,O=[{title:`The real PHP, on your device`,description:`This is PHP 8.5, compiled to WebAssembly by the php-wasm project. Your code isn't sent to a server. The first run downloads about 5 megabytes, then your browser keeps them.`},{title:`Code goes after <?php`,description:`PHP prints everything outside its tags as it is, which is how it fills HTML pages. So if your code shows up in the output, the <?php at the start is missing. HTML shows as text here.`},{title:`What doesn't work here`,description:`There's no web server, so $_GET and $_POST are empty, and there's no database. Composer packages and the mbstring and curl extensions aren't included either.`}],k=[{href:`/quiz/php/`,label:`PHP quiz`},{href:`/playgrounds/sql/`,label:`SQL playground`},{href:`/learning-paths/backend/`,label:`Learn backend path`},{href:`/tools/html-viewer/`,label:`HTML viewer`},{href:`/quiz/rest-api/`,label:`REST API quiz`}];function A({links:t=k}){let i=(0,g.use)(d),a=n(`/playgrounds/`),f=`${a}php/`;return(0,b.jsxs)(r,{children:[(0,b.jsx)(s,{id:`php-playground-title`,breadcrumbs:[{label:o(`Home`),href:n(`/`)},{label:o(`Playgrounds`),href:a},{label:o(`PHP playground`)}],title:(0,b.jsxs)(b.Fragment,{children:[o(`Run PHP,`),` `,(0,b.jsx)(`span`,{className:`bg-linear-to-r from-brand to-accent-coral bg-clip-text text-transparent`,children:o(`right in your browser.`)})]}),description:o(`Write PHP and run it, with nothing to install and no account. Try your own code, or solve exercises that check your answer.`)}),(0,b.jsx)(`div`,{className:`bg-paper pt-10 pb-24 max-md:pt-6 max-md:pb-16`,children:(0,b.jsxs)(c,{linksTitle:o(`More playgrounds`),listing:{title:o(`Playgrounds`),url:a,items:i,current:f,total:e(`{count} playgrounds`,{count:i.length})},links:i.filter(e=>e.url!==f),allLink:{label:o(`All playgrounds`),url:a},comments:(0,b.jsx)(l,{identifier:f,url:`${u}${f}`,title:o(`PHP playground`)}),children:[(0,b.jsx)(E,{buttonClassName:D}),(0,b.jsxs)(`section`,{className:`mt-16`,"aria-labelledby":`php-tips-title`,children:[(0,b.jsx)(`h2`,{id:`php-tips-title`,className:`m-0 mb-6 text-2xl font-bold tracking-tight`,children:o(`Good to know`)}),(0,b.jsx)(`ul`,{className:`m-0 grid list-none grid-cols-3 gap-6 p-0 max-md:grid-cols-1 max-md:gap-4`,children:O.map(({title:e,description:t})=>(0,b.jsxs)(`li`,{children:[(0,b.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold tracking-tight text-ink-soft`,children:o(e)}),(0,b.jsx)(`p`,{className:`m-0 text-sm leading-relaxed text-text-muted`,children:o(t)})]},e))})]}),(0,b.jsxs)(`section`,{className:`mt-12`,"aria-labelledby":`php-more-title`,children:[(0,b.jsx)(`h2`,{id:`php-more-title`,className:`m-0 mb-4 text-lg font-bold tracking-tight`,children:o(`Learn more about PHP`)}),(0,b.jsx)(`ul`,{className:`m-0 flex list-none flex-wrap gap-2 p-0`,children:t.map(({href:e,label:t})=>(0,b.jsx)(`li`,{children:(0,b.jsx)(`a`,{href:e,className:`inline-flex min-h-9 items-center rounded-full border border-border bg-surface px-4 text-sm font-semibold text-ink-soft no-underline transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand`,children:t})},e))})]})]})})]})}export{A as t};