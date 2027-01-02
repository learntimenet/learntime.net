import{n as e}from"./rolldown-runtime-QTnfLwEv.js";import{O as t,i as n}from"./LoaderHider-CjjCCztx.js";import{n as r,t as i}from"./cn-d6NcfcpF.js";import{t as a}from"./jsx-runtime-By8HlURe.js";import{t as o}from"./translate-DezkC1Bh.js";import{n as s,t as c}from"./ExercisePicker-E7cWoEm6.js";import{n as ee,t as l}from"./JavaScriptResults-o9aEqvZX.js";import{t as u}from"./createJavaScriptRunner-DZyKkDMU.js";var d=r(),f=[{name:`Types and interfaces`,code:`interface Drink {
  name: string;
  price: number;
  size?: "small" | "large";
}

const drinks: Drink[] = [
  { name: "Coffee", price: 3.5, size: "small" },
  { name: "Tea", price: 2.8 },
];

function total(items: Drink[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}

console.log("Total:", total(drinks));

// Write "3.5" instead of 3.5 above: TypeScript finds the mistake.
`},{name:`Unions and narrowing`,code:`type Payment =
  | { method: "card"; lastDigits: string }
  | { method: "cash" };

function describe(payment: Payment): string {
  if (payment.method === "card") {
    // Here, TypeScript knows that lastDigits exists.
    return \`Card ending in \${payment.lastDigits}\`;
  }
  return "Paid in cash";
}

console.log(describe({ method: "card", lastDigits: "4242" }));
console.log(describe({ method: "cash" }));
`},{name:`Generics`,code:`// T is the type of the items, whatever it is.
function last<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}

const lastNumber = last([1, 2, 3]); // number | undefined
const lastWord = last(["a", "b"]); // string | undefined

console.log(lastNumber?.toFixed(1), lastWord?.toUpperCase());
`},{name:`Utility types`,code:`interface User {
  id: number;
  name: string;
  email: string;
}

type NewUser = Omit<User, "id">;
type UserChanges = Partial<NewUser>;

function createUser(user: NewUser): User {
  return { id: 1, ...user };
}

function updateUser(user: User, changes: UserChanges): User {
  return { ...user, ...changes };
}

const ada = createUser({ name: "Ada", email: "ada@example.com" });
console.log(updateUser(ada, { name: "Ada Lovelace" }));
`},{name:`Class`,code:`class Account {
  // "private" and "readonly" in the constructor create the fields.
  constructor(
    readonly owner: string,
    private balance = 0,
  ) {}

  deposit(amount: number): this {
    this.balance += amount;
    return this;
  }

  describe(): string {
    return \`\${this.owner} has \${this.balance}\`;
  }
}

const account = new Account("Ada");
console.log(account.deposit(50).deposit(25).describe());

// TypeScript refuses this line, since balance is private:
// account.balance = 1000;
`},{name:`Find the type errors`,code:`// This program has three type errors. Run it: it still works, since
// types are removed before the code runs. Then fix the errors.
const price: number = "12";

function double(value: number) {
  return value * 2;
}

console.log(double(price));
console.log(double("5"));

const user = { name: "Ada", age: 36 };
console.log(user.agee);
`}],p=[{id:`annotate`,title:`Type a parameter`,level:`Beginner`,goal:`greet works, but TypeScript doesn't know what name is. Give name a type, so that greet only accepts a text.`,hint:`The type comes after the name of the parameter and a colon, like (age: number). The type of a text is string, in lower case.`,starter:`function greet(name) {
  return \`Hello, \${name}!\`;
}
`,checks:[{kind:`value`,code:`greet("Ada")`,expected:`"Hello, Ada!"`},{kind:`type`,code:`greet("Ada")`,expected:`string`},{kind:`refused`,code:`greet(42)`}]},{id:`interface`,title:`Describe an object`,level:`Beginner`,goal:`Complete the User interface: a user has a name (a text), an age (a number) and, but not always, an email (a text).`,hint:`Write one property per line, like city: string;. A question mark after the property's name makes it optional.`,starter:`interface User {
  
}

function getContact(user: User): string {
  return user.email ?? user.name;
}
`,checks:[{kind:`value`,code:`getContact({ name: "Ada", age: 36, email: "ada@example.com" })`,expected:`"ada@example.com"`},{kind:`value`,code:`getContact({ name: "Ada", age: 36 })`,expected:`"Ada"`},{kind:`refused`,code:`getContact({ name: "Ada" })`},{kind:`refused`,code:`getContact({ name: "Ada", age: "36" })`}]},{id:`union`,title:`Only these values`,level:`Beginner`,goal:`The status of an article can be any text for now, even a typo. Change Status so that it only accepts "draft", "review" and "published".`,hint:`A text between quotes is also a type, with one value. Join several with a vertical bar: "on" | "off".`,starter:`type Status = string;

function canEdit(status: Status): boolean {
  return status !== "published";
}
`,checks:[{kind:`value`,code:`canEdit("draft")`,expected:`true`},{kind:`value`,code:`canEdit("published")`,expected:`false`},{kind:`allowed`,code:`canEdit("review")`},{kind:`refused`,code:`canEdit("publishd")`}]},{id:`average`,title:`An array, or null`,level:`Beginner`,goal:`Write average(numbers), which takes an array of numbers and returns their average, or null when the array is empty.`,hint:`The type of an array of texts is string[]: do the same with numbers. The function returns number | null, which TypeScript finds by itself from your return lines.`,starter:`function average(numbers) {
  
}
`,checks:[{kind:`value`,code:`average([2, 4, 9])`,expected:`5`},{kind:`value`,code:`average([])`,expected:`null`},{kind:`type`,code:`average([1])`,expected:`number | null`},{kind:`refused`,code:`average(["1", "2"])`}]},{id:`narrowing`,title:`Text or number`,level:`Intermediate`,goal:`Write format(value), which takes a text or a number. It returns a text in upper case, and a number with two decimals: format("ok") returns "OK", and format(3) returns "3.00".`,hint:`Test typeof value === "string" in an if. Inside it, TypeScript knows that value is a text, and after it, that it's a number. toFixed(2) writes a number with two decimals.`,starter:`function format(value: string | number): string {
  
}
`,checks:[{kind:`value`,code:`format("ok")`,expected:`"OK"`},{kind:`value`,code:`format(3)`,expected:`"3.00"`},{kind:`type`,code:`format(3)`,expected:`string`},{kind:`refused`,code:`format(true)`}]},{id:`discriminated-union`,title:`Two kinds of shapes`,level:`Intermediate`,goal:`A Shape is a square, { kind: "square", side }, or a rectangle, { kind: "rectangle", width, height }. Write the Shape type, then area(shape), which returns the area.`,hint:`Join two object types with a vertical bar. Give each one its own kind: kind: "square" in the first. Then test shape.kind: TypeScript knows which properties the shape has.`,starter:`type Shape = unknown;

function area(shape: Shape): number {
  
}
`,checks:[{kind:`value`,code:`area({ kind: "square", side: 4 })`,expected:`16`},{kind:`value`,code:`area({ kind: "rectangle", width: 2, height: 5 })`,expected:`10`},{kind:`refused`,code:`area({ kind: "square", width: 4 })`},{kind:`refused`,code:`area({ kind: "circle", side: 4 })`}]},{id:`record`,title:`Count the words`,level:`Intermediate`,goal:`Write countWords(words), which returns an object with the number of times each word is in the array: countWords(["a", "b", "a"]) returns { a: 2, b: 1 }. Its type says that every key is a text and every value a number.`,hint:`Record<string, boolean> is an object with texts as keys and booleans as values. Give a type like it to the object you start from, since {} alone doesn't accept new keys.`,starter:`function countWords(words: string[]) {
  
}
`,checks:[{kind:`value`,code:`countWords(["a", "b", "a"])`,expected:`{ a: 2, b: 1 }`},{kind:`value`,code:`countWords([])`,expected:`{}`},{kind:`type`,code:`countWords(["a"])`,expected:`Record<string, number>`}]},{id:`generic`,title:`A first generic`,level:`Intermediate`,goal:`first returns the first item of an array, but its result has the type any, which turns the checks off. Make it generic: with an array of numbers, it gives a number or undefined.`,hint:`Name the type of the items between angle brackets, after the function's name: function first<T>(…). Then use T in the types of the parameter and of the result.`,starter:`function first(items: any[]): any {
  return items[0];
}

const price = first([12, 8]);
console.log(price);
`,checks:[{kind:`value`,code:`first(["a", "b"])`,expected:`"a"`},{kind:`type`,code:`first([1, 2])`,expected:`number | undefined`},{kind:`type`,code:`first(["a", "b"])`,expected:`string | undefined`}]},{id:`keyof`,title:`Read a property safely`,level:`Advanced`,goal:`Write getProperty(object, key), which returns the property of the object with that name. TypeScript refuses a key the object doesn't have, and knows the type of each property.`,hint:`Use two generic types: T for the object, and K extends keyof T for the key. The type of the result is T[K].`,starter:`function getProperty(object, key) {
  return object[key];
}
`,checks:[{kind:`value`,code:`getProperty({ name: "Ada", age: 36 }, "age")`,expected:`36`},{kind:`type`,code:`getProperty({ name: "Ada", age: 36 }, "age")`,expected:`number`},{kind:`type`,code:`getProperty({ name: "Ada", age: 36 }, "name")`,expected:`string`},{kind:`refused`,code:`getProperty({ name: "Ada" }, "email")`}]},{id:`utility-types`,title:`Change some properties`,level:`Advanced`,goal:`updateUser returns a copy of a user with some changes. Give changes a type made from User: every property is optional, and id can't be changed.`,hint:`Omit<User, …> takes a property out of a type, and Partial<…> makes every property optional. Put one inside the other.`,starter:`interface User {
  id: number;
  name: string;
  age: number;
}

function updateUser(user: User, changes: User): User {
  return { ...user, ...changes };
}
`,checks:[{kind:`value`,code:`updateUser({ id: 1, name: "Ada", age: 36 }, { age: 37 })`,expected:`{ id: 1, name: "Ada", age: 37 }`},{kind:`allowed`,code:`updateUser({ id: 1, name: "Ada", age: 36 }, {})`},{kind:`refused`,code:`updateUser({ id: 1, name: "Ada", age: 36 }, { id: 2 })`},{kind:`refused`,code:`updateUser({ id: 1, name: "Ada", age: 36 }, { age: "37" })`}]},{id:`type-guard`,title:`Write a type guard`,level:`Advanced`,goal:`Write isUser(value), which takes a value of any kind, like the answer of an API. It returns true when the value is an object whose name is a text, and then TypeScript treats it as a User.`,hint:`The result has the type value is User. Check typeof value === "object" and value !== null first, then "name" in value, then the type of value.name.`,starter:`interface User {
  name: string;
}

function isUser(value: unknown): boolean {
  return false;
}
`,checks:[{kind:`value`,code:`isUser({ name: "Ada" })`,expected:`true`},{kind:`value`,code:`isUser({ name: 42 })`,expected:`false`},{kind:`value`,code:`isUser(null)`,expected:`false`},{kind:`value`,code:`isUser("Ada")`,expected:`false`},{kind:`allowed`,code:`const data: unknown = JSON.parse("{}"); if (isUser(data)) data.name.toUpperCase()`}]},{id:`conditional-type`,title:`Unwrap a promise`,level:`Advanced`,goal:`Write the type Unwrap<T>: for a promise, it's the type of the value inside, and for any other type, it's that type. Unwrap<Promise<string>> is string, and Unwrap<number> is number.`,hint:`A conditional type chooses between two types, like a ternary: T extends string ? A : B. Write infer U inside Promise<…> to give a name to the type it holds.`,starter:`type Unwrap<T> = T;
`,checks:[{kind:`allowed`,code:`const text: Unwrap<Promise<string>> = "hi"`},{kind:`refused`,code:`const text: Unwrap<Promise<string>> = 42`},{kind:`allowed`,code:`const count: Unwrap<number> = 42`},{kind:`refused`,code:`const count: Unwrap<number> = "hi"`}]}],m=a(),h=`font-mono text-[13px] wrap-anywhere whitespace-pre-wrap text-ink-soft`,g={value:`This line gives the right value:`,type:`This line has the right type:`,allowed:`TypeScript accepts this line:`,refused:`TypeScript refuses this line:`};function te({results:e}){return(0,m.jsxs)(`section`,{"aria-labelledby":`typescript-checks-title`,className:`min-w-0`,children:[(0,m.jsx)(`h2`,{id:`typescript-checks-title`,className:`m-0 mb-2 text-sm font-bold text-ink`,children:o(`Checks`)}),(0,m.jsx)(`ul`,{className:`m-0 grid list-none gap-2 p-0`,children:e.map(({check:e,passed:t,got:n,message:r},a)=>(0,m.jsxs)(`li`,{className:i(`min-w-0 rounded-2xl border px-4 py-3 text-sm`,t?`border-accent-teal/40 bg-accent-mint`:`border-border bg-surface`),children:[(0,m.jsxs)(`p`,{className:`m-0 text-ink-soft`,children:[(0,m.jsx)(`strong`,{className:`text-ink`,children:o(t?`Passed`:`Not yet`)}),` `,o(g[e.kind]),` `,(0,m.jsx)(`code`,{className:h,children:e.code})]}),!t&&r&&(0,m.jsxs)(`p`,{className:`m-0 mt-1 text-text-muted`,children:[o(`TypeScript says:`),` `,(0,m.jsx)(`span`,{lang:`en`,className:`wrap-anywhere whitespace-pre-wrap`,children:r})]}),!t&&n!==void 0&&`expected`in e&&(0,m.jsxs)(`p`,{className:`m-0 mt-1 text-text-muted`,children:[o(`Expected`),` `,(0,m.jsx)(`code`,{className:h,children:e.expected}),o(`, got`),` `,(0,m.jsx)(`code`,{className:h,children:n})]}),!t&&e.kind===`refused`&&(0,m.jsx)(`p`,{className:`m-0 mt-1 text-text-muted`,children:o(`It should find an error here, but it finds none.`)})]},a))})]})}function _({problems:e}){return(0,m.jsxs)(`section`,{"aria-labelledby":`typescript-problems-title`,className:`min-w-0`,children:[(0,m.jsx)(`h2`,{id:`typescript-problems-title`,className:`m-0 mb-2 text-sm font-bold text-ink`,children:o(`Type check`)}),(0,m.jsx)(`div`,{"aria-live":`polite`,children:!e||e.length===0?(0,m.jsx)(`p`,{className:`m-0 text-sm text-text-muted`,children:o(e?`No errors found.`:`Errors show here when you edit or run the code.`)}):(0,m.jsx)(`ul`,{className:`m-0 grid list-none gap-2 p-0`,children:e.map(({line:e,column:n,code:r,message:i},a)=>(0,m.jsxs)(`li`,{className:`min-w-0 rounded-2xl border border-accent-coral/40 bg-surface px-4 py-3 text-sm`,children:[(0,m.jsx)(`strong`,{className:`text-ink`,children:t(`Line {line}, column {column}`,{line:e,column:n})}),` `,(0,m.jsxs)(`span`,{className:`text-text-muted`,children:[`TS`,r]}),(0,m.jsx)(`p`,{lang:`en`,className:`m-0 mt-1 wrap-anywhere whitespace-pre-wrap text-ink-soft`,children:i})]},a))})})]})}function v(e,t,n){let r=[...n];return e.map((e,n)=>{let i=e.kind===`value`?r.shift():void 0,a=t[n]??{passed:!1};return!i||!a.passed?{check:e,...a}:{check:e,passed:i.passed,got:i.got}})}function y(){let e=null,t=0,n=new Map,r=()=>{e?.terminate(),e=null,n.clear()},i=()=>{let e=new Worker(new URL(`/assets/typeScriptWorker-CptoW31V.js`,``+import.meta.url),{type:`module`});return e.onerror=()=>{let e=[...n.values()];r();for(let{reject:t}of e)t(Error(`The compiler stopped working.`))},e.onmessage=({data:{id:e,result:t}})=>{let r=n.get(e);n.delete(e),t?r?.resolve(t):r?.reject(Error(`The compiler couldn't read the code.`))},e};return{stop:r,compile:r=>new Promise((a,o)=>{e??=i(),t+=1,n.set(t,{resolve:a,reject:o});let s={id:t,request:r};e.postMessage(s)})}}var b=e({TypeScriptPlayground:()=>D}),x=`free`,S=1e4,C=2e3,w=500,T=e=>{let t=e;return typeof t==`object`&&!!t&&typeof t.exercise==`string`&&typeof t.input==`string`&&typeof t.codes==`object`&&t.codes!==null&&Object.values(t.codes).every(e=>typeof e==`string`)},E=e=>p.find(({id:t})=>t===e)?.starter??o(f[0].code),ne=()=>{let e=new URLSearchParams(window.location.hash.slice(1)),t=e.get(`code`);if(t===null)return null;let n=e.get(`exercise`);return{exercise:p.some(({id:e})=>e===n)?n:x,code:t.slice(0,S),input:(e.get(`input`)??``).slice(0,C)}};function D({buttonClassName:e}){let[r,i]=n(`typescript-playground:session`,{exercise:x,codes:{},input:``},T),[a,h]=(0,d.useState)(`idle`),[g,b]=(0,d.useState)(``),[D,O]=(0,d.useState)([]),[re,k]=(0,d.useState)(null),[A,j]=(0,d.useState)(null),[M,N]=(0,d.useState)(null),[P,F]=(0,d.useState)([]),[I,L]=(0,d.useState)(null),[R,z]=(0,d.useState)(``),B=(0,d.useRef)(null),V=(0,d.useRef)(null),H=(0,d.useRef)(void 0),U=(0,d.useRef)(0),W=(0,d.useId)();(0,d.useEffect)(()=>()=>{B.current?.stop(),B.current=null,V.current?.stop(),V.current=null,window.clearTimeout(H.current),U.current+=1},[]),(0,d.useEffect)(()=>{let e=ne();e&&(i(t=>({exercise:e.exercise,codes:{...t.codes,[e.exercise]:e.code},input:e.input})),window.history.replaceState(null,``,window.location.pathname))},[i]);let G=p.find(({id:e})=>e===r.exercise),ie=G&&p[p.indexOf(G)+1],K=G?.id??x,q=r.codes[K]??E(K),J=a!==`idle`,Y=()=>{U.current+=1,window.clearTimeout(H.current),B.current?.stop(),h(`idle`),b(``),O([]),k(null),j(null),N(null),F([]),L(null)},X=e=>(V.current??=y(),V.current.compile({code:e,checks:G?.checks??[]})),ae=e=>{if(window.clearTimeout(H.current),J)return;U.current+=1;let t=U.current;H.current=window.setTimeout(()=>{X(e).then(e=>{U.current===t&&(j(e.problems),N(e.javaScript))},()=>{})},w)},Z=e=>{Y(),i(t=>({...t,exercise:e}))},Q=e=>i(t=>({...t,codes:{...t.codes,[K]:e.slice(0,S)}})),oe=()=>{Y(),Q(E(K))},$=async()=>{if(J||!q.trim())return;let e=V.current===null;Y();let n=U.current,i=()=>U.current!==n,a=G?.checks??[];h(`running`),b(o(e?`Loading the TypeScript compiler…`:`Checking the types…`));let s;try{s=await X(q)}catch{if(i())return;b(o(`The TypeScript compiler couldn't load, or couldn't read this code. Check your connection, then run again.`)),h(`idle`);return}if(!i()){if(j(s.problems),N(s.javaScript),s.javaScript===null){b(o(`Not run: fix the syntax errors first`)),h(`idle`);return}b(o(`Running…`)),B.current??=u();try{let e=await B.current.run({code:s.javaScript,input:G?``:r.input,sourceLines:s.sourceLines,checks:a.flatMap(e=>e.kind===`value`?[{call:e.code,expected:e.expected}]:[])},e=>{i()||O(t=>[...t,e])});if(i())return;k({...e,checks:[]}),b(e.ok?t(`Finished in {time} ms`,{time:e.milliseconds}):o(`Ended with an error`));let n=v(a,s.typeResults,e.checks);F(n),G&&e.ok&&s.problems.length===0&&n.every(({passed:e})=>e)&&L(G.id)}catch{if(i())return;b(o(`The program couldn't run, or it ran out of memory. Reload the page, then run again.`))}h(`idle`)}},se=()=>{U.current+=1,B.current?.stop(),h(`idle`),b(o(`You stopped the program`))},ce=async()=>{let e=new URLSearchParams({exercise:K,code:q});r.input&&e.set(`input`,r.input);let t=`${window.location.origin}${window.location.pathname}#${e}`;try{await navigator.clipboard.writeText(t),z(o(`Link copied!`))}catch{z(o(`Couldn't copy the link.`))}window.setTimeout(()=>z(``),2500)};return(0,m.jsxs)(`div`,{className:`grid grid-cols-1 gap-6`,children:[(0,m.jsx)(c,{exercises:p,value:K,freePlayId:x,onChange:Z}),G&&(0,m.jsx)(s,{exercise:G,isDone:I===G.id,next:ie,onNext:Z,buttonClassName:e}),!G&&(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{className:`m-0 mb-2 text-xs font-semibold text-text-muted`,children:o(`Start from an example (it replaces the code in the editor)`)}),(0,m.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:f.map(e=>(0,m.jsx)(`button`,{type:`button`,className:`cursor-pointer rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink-soft transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand`,onClick:()=>{Y(),Q(o(e.code)),i(t=>({...t,input:o(e.input??``)}))},children:o(e.name)},e.name))})]}),(0,m.jsx)(ee,{label:o(`Your TypeScript code`),value:q,maxLength:S,onChange:e=>{Q(e),ae(e)},onRun:()=>void $()},K),(0,m.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[J?(0,m.jsx)(`button`,{type:`button`,className:`inline-flex min-h-10 cursor-pointer items-center rounded-full bg-ink px-5 text-sm font-bold text-paper transition-opacity hover:opacity-90`,onClick:se,children:o(`Stop`)}):(0,m.jsx)(`button`,{type:`button`,className:`inline-flex min-h-10 cursor-pointer items-center rounded-full bg-brand px-5 text-sm font-bold text-on-brand transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50`,onClick:()=>void $(),disabled:!q.trim(),children:o(`Run`)}),(0,m.jsx)(`button`,{type:`button`,className:e,onClick:oe,children:o(`Start over`)}),(0,m.jsx)(`button`,{type:`button`,className:e,onClick:()=>void ce(),disabled:!q.trim(),children:o(`Copy link`)}),(0,m.jsx)(`span`,{className:`text-sm font-semibold text-accent-teal`,"aria-live":`polite`,children:R})]}),!G&&(0,m.jsxs)(`div`,{className:`grid grid-cols-1 gap-2`,children:[(0,m.jsx)(`label`,{htmlFor:`${W}-input`,className:`text-sm font-bold text-ink`,children:o(`Input`)}),(0,m.jsx)(`textarea`,{id:`${W}-input`,"aria-describedby":`${W}-input-help`,className:`min-h-16 w-full resize-y rounded-2xl border border-border bg-surface px-4 py-3 font-mono text-[13px] text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand max-sm:text-base`,value:r.input,onChange:e=>{let t=e.target.value;i(e=>({...e,input:t}))},maxLength:C,spellCheck:!1,autoCapitalize:`off`,autoComplete:`off`,rows:2}),(0,m.jsx)(`p`,{id:`${W}-input-help`,className:`m-0 text-xs text-text-muted`,children:o(`Type it before you run: each prompt() in your program reads the next line.`)})]}),(0,m.jsx)(_,{problems:A}),(0,m.jsx)(l,{status:g,output:D,result:re}),P.length>0&&(0,m.jsx)(te,{results:P}),P.length>0&&A!==null&&A.length>0&&P.every(({passed:e})=>e)&&(0,m.jsx)(`p`,{className:`m-0 text-sm font-semibold text-ink-soft`,children:o(`Every check passed. Fix the errors of the type check to finish.`)}),M?.trim()&&(0,m.jsxs)(`details`,{className:`min-w-0`,children:[(0,m.jsx)(`summary`,{className:`cursor-pointer text-sm font-bold text-ink`,children:o(`See the JavaScript it becomes`)}),(0,m.jsx)(`pre`,{className:`m-0 mt-2 max-h-96 overflow-auto rounded-2xl border border-black/20 bg-[#16121f] p-4 font-mono text-[13px] leading-relaxed text-[#f4f1fa] focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none`,tabIndex:0,role:`group`,"aria-label":o(`The JavaScript code`),children:M})]})]})}export{b as n,D as t};