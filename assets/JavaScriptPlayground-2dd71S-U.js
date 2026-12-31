import{n as e}from"./rolldown-runtime-QTnfLwEv.js";import{O as t,i as n}from"./LoaderHider-DJ_UegGN.js";import{n as r,t as i}from"./cn-d6NcfcpF.js";import{t as a}from"./jsx-runtime-By8HlURe.js";import{t as o}from"./translate-D0969je_.js";import{n as s,t as c}from"./ExercisePicker-BP9Ad865.js";import{t as l}from"./applyTextEdit-DoNZ6hj0.js";import{t as u}from"./getCodeKeyEdit-Bl6ugo9l.js";var d=r(),f=a();function p({value:e,maxLength:t,onChange:n,onRun:r}){let i=(0,d.useId)(),a=(0,d.useRef)(!1),s=e.split(`
`).length;return(0,f.jsxs)(`div`,{className:`grid grid-cols-1 gap-2`,children:[(0,f.jsxs)(`div`,{className:`flex items-baseline justify-between gap-2`,children:[(0,f.jsx)(`label`,{htmlFor:`${i}-code`,className:`text-sm font-bold text-ink`,children:o(`Your JavaScript code`)}),(0,f.jsx)(`span`,{className:`text-xs text-text-muted max-sm:hidden`,children:o(`Ctrl + Enter or ⌘ + Enter to run`)})]}),(0,f.jsx)(`div`,{className:`max-h-128 overflow-y-auto rounded-2xl border border-black/20 bg-[#16121f] font-mono text-[13px] leading-relaxed focus-within:ring-2 focus-within:ring-brand focus-within:ring-offset-2 focus-within:ring-offset-paper`,children:(0,f.jsxs)(`div`,{className:`grid min-h-64 grid-cols-[auto_minmax(0,1fr)]`,children:[(0,f.jsx)(`pre`,{"aria-hidden":`true`,className:`m-0 border-r border-white/10 px-3 py-4 text-right font-[inherit] text-[#8f88a3] select-none`,children:Array.from({length:s},(e,t)=>t+1).join(`
`)}),(0,f.jsx)(`textarea`,{id:`${i}-code`,"aria-describedby":`${i}-keys`,className:`block w-full resize-none overflow-x-auto overflow-y-hidden bg-transparent px-3 py-4 text-[#f4f1fa] caret-[#c4b5fd] outline-none max-sm:text-base max-sm:leading-[1.32rem]`,value:e,onChange:e=>n(e.target.value),onBlur:()=>{a.current=!1},onKeyDown:e=>{let{key:t,shiftKey:n,currentTarget:i}=e;if(e.nativeEvent.isComposing)return;if(e.ctrlKey||e.metaKey||e.altKey){t===`Enter`&&!e.altKey&&(e.preventDefault(),r());return}if(t===`Tab`&&a.current)return;t!==`Shift`&&(a.current=t===`Escape`);let o=u(i.value,i.selectionStart,i.selectionEnd,t,n);o&&(e.preventDefault(),l(i,o))},maxLength:t,wrap:`off`,spellCheck:!1,autoCapitalize:`off`,autoComplete:`off`,autoCorrect:`off`,rows:s+1})]})}),(0,f.jsx)(`p`,{id:`${i}-keys`,className:`m-0 text-xs text-text-muted`,children:o(`Tab indents the code. Press Esc, then Tab, to leave the editor.`)})]})}function m({status:e,output:t,result:n}){return(0,f.jsxs)(`section`,{"aria-labelledby":`javascript-output-title`,className:`min-w-0`,children:[(0,f.jsxs)(`div`,{className:`mb-2 flex flex-wrap items-baseline justify-between gap-2`,children:[(0,f.jsx)(`h2`,{id:`javascript-output-title`,className:`m-0 text-sm font-bold text-ink`,children:o(`Output`)}),(0,f.jsx)(`p`,{className:`m-0 text-xs font-semibold text-text-muted`,"aria-live":`polite`,children:e})]}),(0,f.jsx)(`pre`,{className:`m-0 max-h-96 min-h-24 overflow-auto rounded-2xl border border-black/20 bg-[#16121f] p-4 font-mono text-[13px] leading-relaxed text-[#f4f1fa] focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none`,tabIndex:0,role:`group`,"aria-label":o(`Program output`),children:t.length>0?t.map(({stream:e,text:t},n)=>(0,f.jsx)(`span`,{className:i(e===`stderr`&&`text-[#ff9b9b]`),children:t},n)):(0,f.jsx)(`span`,{className:`text-[#9a93ad]`,children:o(n?`The program ended without printing anything.`:`What your program prints shows here.`)})}),n&&n.checks.length>0&&(0,f.jsxs)(`div`,{className:`mt-5`,children:[(0,f.jsx)(`h3`,{className:`m-0 mb-2 text-sm font-bold text-ink`,children:o(`Checks`)}),(0,f.jsx)(`ul`,{className:`m-0 grid list-none gap-2 p-0`,children:n.checks.map(({call:e,expected:t,passed:n,got:r})=>(0,f.jsxs)(`li`,{className:i(`min-w-0 rounded-2xl border px-4 py-3 text-sm`,n?`border-accent-teal/40 bg-accent-mint`:`border-border bg-surface`),children:[(0,f.jsxs)(`p`,{className:`m-0 text-ink-soft`,children:[(0,f.jsx)(`strong`,{className:`text-ink`,children:o(n?`Passed`:`Not yet`)}),` `,(0,f.jsx)(`code`,{className:`font-mono text-[13px] wrap-anywhere`,children:e})]}),!n&&(0,f.jsxs)(`p`,{className:`m-0 mt-1 text-text-muted`,children:[o(`Expected`),` `,(0,f.jsx)(`code`,{className:`font-mono text-[13px] wrap-anywhere text-ink-soft`,children:t}),o(`, got`),` `,(0,f.jsx)(`code`,{className:`font-mono text-[13px] wrap-anywhere text-ink-soft`,children:r}),r===`undefined`&&o(`. Did you forget to return the value?`)]})]},e))})]})]})}var h=[{name:`Arrays and objects`,code:`const drinks = [
  { name: "Coffee", price: 3.5 },
  { name: "Tea", price: 2.8 },
  { name: "Juice", price: 4.2 },
];

const cheap = drinks.filter((drink) => drink.price < 4);
const total = drinks.reduce((sum, drink) => sum + drink.price, 0);

console.log("Under 4:", cheap);
console.log(\`Average: \${(total / drinks.length).toFixed(2)}\`);
console.table(drinks);
`},{name:`Read input`,code:`const name = prompt("What's your name?");
const age = Number(prompt("How old are you?"));

console.log(\`Hi \${name}, you'll be \${age + 1} on your next birthday.\`);
`,input:`Ada
36`},{name:`Class`,code:`class Account {
  #balance = 0;

  deposit(amount) {
    if (amount <= 0) throw new RangeError("Deposit more than 0");
    this.#balance += amount;
    return this;
  }

  get balance() {
    return this.#balance;
  }
}

const account = new Account();
account.deposit(50).deposit(25);
console.log(account.balance);

// A private field can't be changed from outside: this line would fail.
// account.#balance = 1000;
`},{name:`Async and await`,code:`const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function loadUser(id) {
  await wait(500);
  return { id, name: \`User \${id}\` };
}

console.time("Two users");
const users = await Promise.all([loadUser(1), loadUser(2)]);
console.log(users);

// Both waited at the same time: about 500 ms, not 1000.
console.timeEnd("Two users");
`},{name:`Event loop order`,code:`// Guess the order before you run it.
console.log("1. Start");

setTimeout(() => console.log("4. Timer"), 0);

Promise.resolve().then(() => console.log("3. Promise"));

console.log("2. End");
`},{name:`Handle an error`,code:`function readAge(json) {
  try {
    return JSON.parse(json).age;
  } catch (error) {
    console.error("Not valid JSON:", error.message);
    return null;
  }
}

console.log(readAge('{ "name": "Ada", "age": 36 }'));
console.log(readAge("{ age: 36 }"));
`}],g=[{id:`greet`,title:`Say hello`,level:`Beginner`,goal:`Write greet(name), which returns a greeting: greet("Ada") returns "Hello, Ada!".`,hint:"A template literal, between backticks, puts a value inside a text: `Hi ${name}`. Use return, not console.log: the function must give the text back.",starter:`function greet(name) {
  
}
`,checks:[{call:`greet("Ada")`,expected:`"Hello, Ada!"`},{call:`greet("Linus")`,expected:`"Hello, Linus!"`}]},{id:`title-case`,title:`Title case`,level:`Beginner`,goal:`Write titleCase(text), which returns the text with the first letter of each word in upper case and the others in lower case: titleCase("ada LOVELACE") returns "Ada Lovelace". Words are separated by one space.`,hint:`text.split(" ") gives the words, and join(" ") puts them back together. For one word, combine word.slice(0, 1).toUpperCase() and word.slice(1).toLowerCase().`,starter:`function titleCase(text) {
  
}
`,checks:[{call:`titleCase("ada LOVELACE")`,expected:`"Ada Lovelace"`},{call:`titleCase("learn by doing")`,expected:`"Learn By Doing"`},{call:`titleCase("")`,expected:`""`}]},{id:`fizzbuzz`,title:`FizzBuzz`,level:`Beginner`,goal:`Write fizzBuzz(n), which returns an array for the numbers 1 to n: "Fizz" for multiples of 3, "Buzz" for multiples of 5, "FizzBuzz" for multiples of both, and the number itself for the others.`,hint:`Loop with for (let i = 1; i <= n; i++), and push each result to an array. Test the multiples of 15 first: they're multiples of 3 too.`,starter:`function fizzBuzz(n) {
  
}
`,checks:[{call:`fizzBuzz(5)`,expected:`[1, 2, "Fizz", 4, "Buzz"]`},{call:`fizzBuzz(15).slice(9)`,expected:`["Buzz", 11, "Fizz", 13, 14, "FizzBuzz"]`},{call:`fizzBuzz(0)`,expected:`[]`}]},{id:`active-names`,title:`Filter and map`,level:`Beginner`,goal:`Write activeNames(users), which returns the names of the users whose active property is true, in the same order.`,hint:`users.filter(…) keeps some of the users, and map(…) turns each one into its name. You can write one after the other.`,starter:`function activeNames(users) {
  
}
`,checks:[{call:`activeNames([{ name: "Ada", active: true }, { name: "Linus", active: false }, { name: "Grace", active: true }])`,expected:`["Ada", "Grace"]`},{call:`activeNames([{ name: "Linus", active: false }])`,expected:`[]`},{call:`activeNames([])`,expected:`[]`}]},{id:`cart-total`,title:`Cart total`,level:`Intermediate`,goal:`Write cartTotal(items), which returns the total price of a cart. Each item has a price and a quantity, and an empty cart costs 0.`,hint:`items.reduce((total, item) => …, 0) goes through the items and carries the total along. The 0 at the end is where it starts: without it, an empty array throws an error.`,starter:`function cartTotal(items) {
  
}
`,checks:[{call:`cartTotal([{ price: 3, quantity: 2 }, { price: 10, quantity: 1 }])`,expected:`16`},{call:`cartTotal([{ price: 5, quantity: 0 }])`,expected:`0`},{call:`cartTotal([])`,expected:`0`}]},{id:`birthday`,title:`Copy, don't change`,level:`Intermediate`,goal:`Write birthday(user), which returns a copy of the user with an age one year higher. The object it receives must not change.`,hint:`The spread syntax copies the properties into a new object, and what comes after replaces them: { ...user, age: 1 }.`,starter:`function birthday(user) {
  
}
`,checks:[{call:`birthday({ name: "Ada", age: 36 })`,expected:`{ name: "Ada", age: 37 }`},{call:`((user) => [birthday(user), user])({ age: 20 })`,expected:`[{ age: 21 }, { age: 20 }]`}]},{id:`group-by`,title:`Group by`,level:`Intermediate`,goal:`Write groupBy(items, key), which returns an object with one array of items for each value of the property named key.`,hint:`item[key] reads the property whose name is in the variable key. Start from an empty object, and create the array the first time you see a value.`,starter:`function groupBy(items, key) {
  
}
`,checks:[{call:`groupBy([{ id: 1, type: "bug" }, { id: 2, type: "task" }, { id: 3, type: "bug" }], "type")`,expected:`{ bug: [{ id: 1, type: "bug" }, { id: 3, type: "bug" }], task: [{ id: 2, type: "task" }] }`},{call:`groupBy([{ size: "S" }, { size: "S" }], "size")`,expected:`{ S: [{ size: "S" }, { size: "S" }] }`},{call:`groupBy([], "type")`,expected:`{}`}]},{id:`counter`,title:`A counter with a closure`,level:`Intermediate`,goal:`Write createCounter(), which returns a function. That function returns 1 the first time it's called, then 2, then 3. Two counters count separately.`,hint:`Declare let count = 0 inside createCounter, and return a function that adds 1 to it. The returned function remembers its own count: that's a closure.`,starter:`function createCounter() {
  
}
`,checks:[{call:`((next) => [next(), next(), next()])(createCounter())`,expected:`[1, 2, 3]`},{call:`((a, b) => [a(), a(), b()])(createCounter(), createCounter())`,expected:`[1, 2, 1]`}]},{id:`load-all`,title:`Load in parallel`,level:`Advanced`,goal:`Write loadAll(ids, load). load(id) returns a promise. Start every load at once, and return a promise of the results, in the order of the ids.`,hint:`ids.map(…) can call load for each id, which gives an array of promises. Promise.all waits for all of them. An await inside a loop would load them one by one.`,starter:`async function loadAll(ids, load) {
  
}
`,checks:[{call:`loadAll([1, 2, 3], async (id) => id * 10)`,expected:`[10, 20, 30]`},{call:`loadAll([40, 10], (ms) => new Promise((resolve) => setTimeout(resolve, ms, ms)))`,expected:`[40, 10]`},{call:`(async (log) => { await loadAll(["A", "B"], async (id) => { log.push("start " + id); await null; log.push("end " + id); }); return log; })([])`,expected:`["start A", "start B", "end A", "end B"]`}]},{id:`memoize`,title:`Memoize`,level:`Advanced`,goal:`Write memoize(fn), which returns a function that gives the same results as fn, but calls it only once for each argument. fn takes one argument.`,hint:`Keep a Map inside memoize, from the argument to the result. Check with has, not with the value itself: a result can be 0 or undefined.`,starter:`function memoize(fn) {
  
}
`,checks:[{call:`((calls) => { const double = memoize((n) => { calls.push(n); return n * 2; }); return [double(2), double(2), double(5), calls]; })([])`,expected:`[4, 4, 10, [2, 5]]`},{call:`((calls) => { const zero = memoize((n) => { calls.push(n); return 0; }); return [zero(7), zero(7), calls]; })([])`,expected:`[0, 0, [7]]`}]},{id:`debounce`,title:`Debounce`,level:`Advanced`,goal:`Write debounce(fn, delay), which returns a function that waits: it calls fn with its last arguments, once delay milliseconds have passed without a new call. Search fields use it to wait until you stop typing.`,hint:`Keep the id that setTimeout returns. On each call, cancel the timer before with clearTimeout, then start a new one.`,starter:`function debounce(fn, delay) {
  
}
`,checks:[{call:`(async (saved) => { const save = debounce((text) => saved.push(text), 30); save("a"); save("ab"); save("abc"); await new Promise((resolve) => setTimeout(resolve, 120)); return saved; })([])`,expected:`["abc"]`},{call:`(async (saved) => { const save = debounce((text) => saved.push(text), 30); save("a"); const early = saved.length; await new Promise((resolve) => setTimeout(resolve, 120)); save("b"); await new Promise((resolve) => setTimeout(resolve, 120)); return [early, saved]; })([])`,expected:`[0, ["a", "b"]]`}]},{id:`retry`,title:`Retry`,level:`Advanced`,goal:`Write retry(task, times), where task is an async function that can fail. Call it until it works, times times at most, and return its result. When the last try fails too, throw its error.`,hint:`Put try and catch inside a loop. In the try, write return await task(): without await, the error isn't caught there. In the catch, throw the error only on the last try.`,starter:`async function retry(task, times) {
  
}
`,checks:[{call:`(async (tries) => [await retry(async () => { tries.push(1); if (tries.length < 3) throw new Error("offline"); return "ok"; }, 5), tries.length])([])`,expected:`["ok", 3]`},{call:`(async (tries) => { try { await retry(async () => { tries.push(1); throw new Error("offline"); }, 2); } catch (error) { return [error.message, tries.length]; } })([])`,expected:`["offline", 2]`}]}];function _(){let e=null,t=()=>{e?.terminate(),e=null};return{stop:t,run:(n,r)=>new Promise((i,a)=>{t(),e=new Worker(new URL(`/assets/javaScriptWorker-BchZrMJz.js`,``+import.meta.url),{type:`module`}),e.onerror=()=>{t(),a(Error(`The worker stopped working.`))},e.onmessage=({data:e})=>{e?.type===`output`?r(e.output):e?.type===`done`&&i(e.result)},e.postMessage({...n,cutNote:o(`The output is cut here: it's too long.`)})})}}var v=e({JavaScriptPlayground:()=>T}),y=`free`,b=1e4,x=2e3,S=e=>{let t=e;return typeof t==`object`&&!!t&&typeof t.exercise==`string`&&typeof t.input==`string`&&typeof t.codes==`object`&&t.codes!==null&&Object.values(t.codes).every(e=>typeof e==`string`)},C=e=>g.find(({id:t})=>t===e)?.starter??o(h[0].code),w=()=>{let e=new URLSearchParams(window.location.hash.slice(1)),t=e.get(`code`);if(t===null)return null;let n=e.get(`exercise`);return{exercise:g.some(({id:e})=>e===n)?n:y,code:t.slice(0,b),input:(e.get(`input`)??``).slice(0,x)}};function T({buttonClassName:e}){let[r,i]=n(`javascript-playground:session`,{exercise:y,codes:{},input:``},S),[a,l]=(0,d.useState)(`idle`),[u,v]=(0,d.useState)(``),[T,E]=(0,d.useState)([]),[D,O]=(0,d.useState)(null),[k,A]=(0,d.useState)(null),[j,M]=(0,d.useState)(``),N=(0,d.useRef)(null),P=(0,d.useId)();(0,d.useEffect)(()=>()=>{N.current?.stop(),N.current=null},[]),(0,d.useEffect)(()=>{let e=w();e&&(i(t=>({exercise:e.exercise,codes:{...t.codes,[e.exercise]:e.code},input:e.input})),window.history.replaceState(null,``,window.location.pathname))},[i]);let F=g.find(({id:e})=>e===r.exercise),I=F&&g[g.indexOf(F)+1],L=F?.id??y,R=r.codes[L]??C(L),z=a!==`idle`,B=()=>{N.current?.stop(),l(`idle`),v(``),E([]),O(null),A(null)},V=e=>{B(),i(t=>({...t,exercise:e}))},H=e=>i(t=>({...t,codes:{...t.codes,[L]:e.slice(0,b)}})),U=()=>{B(),H(C(L))},W=async()=>{if(!(z||!R.trim())){B(),l(`running`),v(o(`Running…`)),N.current??=_();try{let e=await N.current.run({code:R,input:r.input,checks:F?.checks??[]},e=>E(t=>[...t,e]));O(e),v(e.ok?t(`Finished in {time} ms`,{time:e.milliseconds}):o(`Ended with an error`)),F&&e.checks.length>0&&e.checks.every(({passed:e})=>e)&&A(F.id)}catch{v(o(`The program couldn't run, or it ran out of memory. Reload the page, then run again.`))}l(`idle`)}},G=()=>{N.current?.stop(),l(`idle`),v(o(`You stopped the program`))},K=async()=>{let e=new URLSearchParams({exercise:L,code:R});r.input&&e.set(`input`,r.input);let t=`${window.location.origin}${window.location.pathname}#${e}`;try{await navigator.clipboard.writeText(t),M(o(`Link copied!`))}catch{M(o(`Couldn't copy the link.`))}window.setTimeout(()=>M(``),2500)};return(0,f.jsxs)(`div`,{className:`grid grid-cols-1 gap-6`,children:[(0,f.jsx)(c,{exercises:g,value:L,freePlayId:y,onChange:V}),F&&(0,f.jsx)(s,{exercise:F,isDone:k===F.id,next:I,onNext:V,buttonClassName:e}),!F&&(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`p`,{className:`m-0 mb-2 text-xs font-semibold text-text-muted`,children:o(`Start from an example (it replaces the code in the editor)`)}),(0,f.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:h.map(e=>(0,f.jsx)(`button`,{type:`button`,className:`cursor-pointer rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink-soft transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand`,onClick:()=>{B(),H(o(e.code)),i(t=>({...t,input:o(e.input??``)}))},children:o(e.name)},e.name))})]}),(0,f.jsx)(p,{value:R,maxLength:b,onChange:H,onRun:()=>void W()},L),(0,f.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[z?(0,f.jsx)(`button`,{type:`button`,className:`inline-flex min-h-10 cursor-pointer items-center rounded-full bg-ink px-5 text-sm font-bold text-paper transition-opacity hover:opacity-90`,onClick:G,children:o(`Stop`)}):(0,f.jsx)(`button`,{type:`button`,className:`inline-flex min-h-10 cursor-pointer items-center rounded-full bg-brand px-5 text-sm font-bold text-on-brand transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50`,onClick:()=>void W(),disabled:!R.trim(),children:o(`Run`)}),(0,f.jsx)(`button`,{type:`button`,className:e,onClick:U,children:o(`Start over`)}),(0,f.jsx)(`button`,{type:`button`,className:e,onClick:()=>void K(),disabled:!R.trim(),children:o(`Copy link`)}),(0,f.jsx)(`span`,{className:`text-sm font-semibold text-accent-teal`,"aria-live":`polite`,children:j})]}),!F&&(0,f.jsxs)(`div`,{className:`grid grid-cols-1 gap-2`,children:[(0,f.jsx)(`label`,{htmlFor:`${P}-input`,className:`text-sm font-bold text-ink`,children:o(`Input`)}),(0,f.jsx)(`textarea`,{id:`${P}-input`,"aria-describedby":`${P}-input-help`,className:`min-h-16 w-full resize-y rounded-2xl border border-border bg-surface px-4 py-3 font-mono text-[13px] text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand max-sm:text-base`,value:r.input,onChange:e=>{let t=e.target.value;i(e=>({...e,input:t}))},maxLength:x,spellCheck:!1,autoCapitalize:`off`,autoComplete:`off`,rows:2}),(0,f.jsx)(`p`,{id:`${P}-input-help`,className:`m-0 text-xs text-text-muted`,children:o(`Type it before you run: each prompt() in your program reads the next line.`)})]}),(0,f.jsx)(m,{status:u,output:T,result:D})]})}export{v as n,T as t};