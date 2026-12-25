const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/sql-wasm-browser-pqZTX-AM.js","assets/rolldown-runtime-QTnfLwEv.js"])))=>i.map(i=>d[i]);
import{n as e,r as t}from"./rolldown-runtime-QTnfLwEv.js";import{i as n}from"./LoaderHider-DmUubmjU.js";import{n as r,r as i,t as a}from"./cn-D8DQR1tP.js";import{n as o,r as s,t as c}from"./translateTemplate-BT3oZvKl.js";import{n as l,t as u}from"./ExercisePicker-CzYPfyUg.js";import{t as d}from"./preload-helper-Czpn1I53.js";import{t as f}from"./formatSql-BgNwTkk0.js";var p=i();function m(e,[t,n]){return c(new Intl.PluralRules(s()).select(e)===`one`?t:n,{count:e})}function h(e){return e===null?`NULL`:e instanceof Uint8Array?c(`({count} bytes)`,{count:e.length}):String(typeof e==`number`&&!Number.isInteger(e)?Number(e.toFixed(10)):e)}var g=r(),_=200;function v({result:e}){return(0,g.jsxs)(`section`,{"aria-labelledby":`sql-results-title`,"aria-live":`polite`,children:[(0,g.jsx)(`h2`,{id:`sql-results-title`,className:`m-0 mb-2 text-sm font-bold text-ink`,children:o(`Results`)}),!e&&(0,g.jsx)(`p`,{className:`m-0 rounded-2xl border border-dashed border-border px-4 py-6 text-center text-sm text-text-muted`,children:o(`Run a query to see its rows here.`)}),e&&!e.ok&&(0,g.jsx)(`p`,{role:`alert`,className:`m-0 rounded-2xl border border-accent-coral/40 bg-accent-coral/10 px-4 py-3 font-mono text-sm text-ink`,children:c(`Error: {error}`,{error:e.error})}),e?.ok&&e.results.length===0&&(0,g.jsx)(`p`,{className:`m-0 rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-ink-soft`,children:m(e.changes,[`Done. {count} row changed.`,`Done. {count} rows changed.`])}),e?.ok&&(0,g.jsx)(`div`,{className:`grid gap-4`,children:e.results.map(({columns:t,values:n},r)=>(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`div`,{className:`max-h-[26rem] overflow-auto rounded-2xl border border-border bg-surface`,tabIndex:0,role:`region`,"aria-label":c(`Result {number}`,{number:r+1}),children:(0,g.jsxs)(`table`,{className:`m-0 w-full border-collapse font-mono text-xs`,children:[(0,g.jsx)(`thead`,{className:`sticky top-0 bg-surface-tint`,children:(0,g.jsx)(`tr`,{children:t.map((e,t)=>(0,g.jsx)(`th`,{scope:`col`,className:`border-b border-border px-3 py-2 text-left font-bold whitespace-nowrap text-ink`,children:e},t))})}),(0,g.jsx)(`tbody`,{children:n.slice(0,_).map((e,t)=>(0,g.jsx)(`tr`,{className:`border-b border-border last:border-0`,children:e.map((e,t)=>(0,g.jsx)(`td`,{className:a(`px-3 py-1.5 whitespace-nowrap`,e===null?`text-text-subtle italic`:typeof e==`number`?`text-right text-ink-soft`:`text-ink-soft`),children:h(e)},t))},t))})]})}),(0,g.jsxs)(`p`,{className:`m-0 mt-1 text-xs text-text-muted`,children:[m(n.length,[`{count} row`,`{count} rows`]),n.length>_&&c(`, showing the first {max}`,{max:_}),r===e.results.length-1&&c(` in {time} ms`,{time:Math.max(1,Math.round(e.milliseconds))})]})]},r))})]})}function y({tables:e,onQuery:t}){return(0,g.jsxs)(`section`,{className:`rounded-2xl border border-border bg-surface p-4`,"aria-labelledby":`sql-schema-title`,children:[(0,g.jsx)(`h2`,{id:`sql-schema-title`,className:`m-0 mb-3 text-sm font-bold text-ink`,children:o(`Tables`)}),e.length===0&&(0,g.jsx)(`p`,{className:`m-0 text-sm text-text-muted`,children:o(`No tables yet.`)}),(0,g.jsx)(`ul`,{className:`m-0 grid list-none gap-4 p-0 max-lg:grid-cols-2 max-sm:grid-cols-1`,children:e.map(({name:e,columns:n,rowCount:r})=>(0,g.jsxs)(`li`,{children:[(0,g.jsxs)(`div`,{className:`flex items-baseline justify-between gap-2`,children:[(0,g.jsx)(`button`,{type:`button`,className:`cursor-pointer rounded font-mono text-sm font-bold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand`,onClick:()=>t(`SELECT * FROM ${e};`),"aria-label":c(`Show the rows of {name}`,{name:e}),title:`SELECT * FROM ${e};`,children:e}),(0,g.jsx)(`span`,{className:`text-xs text-text-muted`,children:m(r,[`{count} row`,`{count} rows`])})]}),(0,g.jsx)(`ul`,{className:`m-0 mt-1 list-none p-0 font-mono text-xs leading-relaxed`,children:n.map(e=>(0,g.jsxs)(`li`,{className:`flex justify-between gap-2`,children:[(0,g.jsxs)(`span`,{className:`text-ink-soft`,children:[e.name,e.isKey&&(0,g.jsx)(`span`,{className:`ml-1 rounded bg-brand-soft px-1 text-[10px] font-bold text-brand`,title:o(`Primary key`),children:`PK`})]}),(0,g.jsx)(`span`,{className:`text-text-subtle`,children:e.type})]},e.name))})]},e))})]})}var b=[{id:`select-columns`,title:`Pick columns`,level:`Beginner`,goal:`Show the name and the price of every product.`,hint:`List the columns after SELECT, separated by commas: SELECT name, price FROM …`,solution:`SELECT name, price FROM products;`},{id:`filter`,title:`Filter rows`,level:`Beginner`,goal:`List the names of the customers who live in France.`,hint:`WHERE keeps the rows that match a condition. Text goes in single quotes: WHERE country = 'France'.`,solution:`SELECT name FROM customers WHERE country = 'France';`},{id:`sort-limit`,title:`Top 3`,level:`Beginner`,goal:`Find the 3 most expensive products, with their name and price, the most expensive first.`,hint:`ORDER BY price DESC sorts from the highest price, and LIMIT 3 keeps the first three rows.`,solution:`SELECT name, price FROM products ORDER BY price DESC LIMIT 3;`,ordered:!0},{id:`group-by`,title:`Count by group`,level:`Intermediate`,goal:`Count the orders in each status: show the status, and how many orders have it.`,hint:`GROUP BY status makes one row per status, and COUNT(*) counts the rows in each group.`,solution:`SELECT status, COUNT(*) FROM orders GROUP BY status;`},{id:`join`,title:`Join two tables`,level:`Intermediate`,goal:`List every order's id, with the name of the customer who placed it.`,hint:`orders.customer_id matches customers.id: FROM orders JOIN customers ON customers.id = orders.customer_id.`,solution:`SELECT orders.id, customers.name FROM orders JOIN customers ON customers.id = orders.customer_id;`},{id:`total-spent`,title:`Biggest spenders`,level:`Intermediate`,goal:`For each customer who ordered, show their name and how much they spent in total (quantity × price), the biggest spender first.`,hint:`Join customers, orders, order_items and products, then GROUP BY the customer and SUM(quantity * price). Sort by that sum, descending.`,solution:`SELECT customers.name, SUM(order_items.quantity * products.price) AS total
FROM customers
JOIN orders ON orders.customer_id = customers.id
JOIN order_items ON order_items.order_id = orders.id
JOIN products ON products.id = order_items.product_id
GROUP BY customers.id
ORDER BY total DESC;`,ordered:!0},{id:`never-ordered`,title:`Missing matches`,level:`Advanced`,goal:`Find the customers who never placed an order, and show their names.`,hint:`A LEFT JOIN keeps every customer, with NULL in the order columns when there's no match. Keep the rows WHERE orders.id IS NULL.`,solution:`SELECT customers.name FROM customers LEFT JOIN orders ON orders.customer_id = customers.id WHERE orders.id IS NULL;`},{id:`above-average`,title:`Above average`,level:`Advanced`,goal:`List the products that cost more than the average price of all products, with their name and price.`,hint:`A subquery gives the average: WHERE price > (SELECT AVG(price) FROM products).`,solution:`SELECT name, price FROM products WHERE price > (SELECT AVG(price) FROM products);`},{id:`update`,title:`Change data`,level:`Advanced`,goal:`Books are on sale: lower the price of every product in the Books category by 20%.`,hint:`UPDATE products SET price = … WHERE category = 'Books'. Paying 80% of the price is price * 0.8. Without WHERE, every product changes!`,solution:`UPDATE products SET price = price * 0.8 WHERE category = 'Books';`,verify:`SELECT id, price FROM products ORDER BY id;`}],x=`
CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT,
  country TEXT,
  joined_on TEXT
);
INSERT INTO customers (id, name, city, country, joined_on) VALUES
  (1, 'Alice Martin', 'Paris', 'France', '2024-01-15'),
  (2, 'Ben Carter', 'London', 'United Kingdom', '2024-02-03'),
  (3, 'Chloé Dubois', 'Lyon', 'France', '2024-03-22'),
  (4, 'Diego Ramos', 'Madrid', 'Spain', '2024-05-10'),
  (5, 'Emma Schmidt', 'Berlin', 'Germany', '2024-06-01'),
  (6, 'Farid Haddad', 'Paris', 'France', '2024-08-19'),
  (7, 'Grace Lee', 'Toronto', 'Canada', '2025-01-07'),
  (8, 'Hugo Rossi', 'Rome', 'Italy', '2025-02-14');

CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price REAL NOT NULL
);
INSERT INTO products (id, name, category, price) VALUES
  (1, 'Mechanical keyboard', 'Electronics', 89.90),
  (2, 'Wireless mouse', 'Electronics', 24.50),
  (3, '27-inch monitor', 'Electronics', 219.00),
  (4, 'Clean Code', 'Books', 35.00),
  (5, 'The Pragmatic Programmer', 'Books', 40.00),
  (6, 'SQL in 10 Minutes', 'Books', 20.00),
  (7, 'Desk lamp', 'Home office', 45.00),
  (8, 'Ergonomic chair', 'Home office', 249.00);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers (id),
  ordered_on TEXT NOT NULL,
  status TEXT NOT NULL
);
INSERT INTO orders (id, customer_id, ordered_on, status) VALUES
  (1, 1, '2025-03-01', 'delivered'),
  (2, 2, '2025-03-04', 'delivered'),
  (3, 1, '2025-03-15', 'delivered'),
  (4, 3, '2025-04-02', 'shipped'),
  (5, 4, '2025-04-10', 'delivered'),
  (6, 5, '2025-04-18', 'cancelled'),
  (7, 6, '2025-05-05', 'shipped'),
  (8, 2, '2025-05-20', 'pending'),
  (9, 3, '2025-06-01', 'pending'),
  (10, 1, '2025-06-12', 'shipped');

CREATE TABLE order_items (
  order_id INTEGER NOT NULL REFERENCES orders (id),
  product_id INTEGER NOT NULL REFERENCES products (id),
  quantity INTEGER NOT NULL,
  PRIMARY KEY (order_id, product_id)
);
INSERT INTO order_items (order_id, product_id, quantity) VALUES
  (1, 1, 1), (1, 2, 1),
  (2, 3, 1),
  (3, 4, 1), (3, 6, 2),
  (4, 8, 1),
  (5, 5, 1), (5, 7, 1),
  (6, 2, 2),
  (7, 1, 1), (7, 4, 1),
  (8, 7, 2),
  (9, 6, 1),
  (10, 3, 1);
`;function S(e){let t=new e.Database;return t.run(`PRAGMA foreign_keys = ON;`),t.run(x),t}function C(e,t){let n=performance.now();try{return{ok:!0,results:e.exec(t),changes:e.getRowsModified(),milliseconds:performance.now()-n}}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}var w=e=>typeof e==`number`?Number(e.toFixed(6)):e,T=e=>JSON.stringify(e.map(w));function E(e,t,n=!1){if(e.length!==t.length||e.some((e,n)=>e.length!==t[n]?.length))return!1;let r=e.map(T),i=t.map(T);return n||(r.sort(),i.sort()),r.every((e,t)=>e===i[t])}var D=e=>e.ok?e.results.at(-1)?.values??[]:null;function O(e,t,n,r){if(!r.ok)return!1;let i=S(e);try{let e=C(i,n.solution);if(n.verify){let e=D(C(i,n.verify)),r=D(C(t,n.verify));return!!e&&!!r&&E(r,e,!0)}let a=D(e),o=D(r);return!!a&&!!o&&r.results.length>0&&E(o,a,n.ordered)}finally{i.close()}}var k=null;function A(){return k??=Promise.all([d(()=>import(`./sql-wasm-browser-pqZTX-AM.js`).then(e=>t(e.default,1)),__vite__mapDeps([0,1])),d(()=>import(`./sql-wasm-browser-D9WdA_Xx.js`),[])]).then(([{default:e},{default:t}])=>e({locateFile:()=>t})).catch(e=>{throw k=null,e}),k}var j=e=>`"${e.replaceAll(`"`,`""`)}"`;function M(e){let[t]=e.exec(`SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY rowid`);return(t?.values??[]).map(([t])=>{let n=String(t),[r]=e.exec(`PRAGMA table_info(${j(n)})`),[i]=e.exec(`SELECT COUNT(*) FROM ${j(n)}`);return{name:n,columns:(r?.values??[]).map(e=>({name:String(e[1]),type:String(e[2]||`ANY`),isKey:Number(e[5])>0})),rowCount:Number(i?.values[0]?.[0]??0)}})}var N=e({SqlPlayground:()=>B}),P=`free`,F=5e3,I=`SELECT * FROM customers;`,L=[`SELECT * FROM products WHERE price < 50;`,`SELECT category, COUNT(*) AS products FROM products GROUP BY category;`,`SELECT customers.name, orders.ordered_on, orders.status
FROM orders
JOIN customers ON customers.id = orders.customer_id;`,`INSERT INTO customers (name, city, country)
VALUES ('Inès Costa', 'Lisbon', 'Portugal');`,`CREATE TABLE reviews (
  id INTEGER PRIMARY KEY,
  product_id INTEGER REFERENCES products (id),
  stars INTEGER
);`],R=e=>{let t=e;return typeof t==`object`&&!!t&&typeof t.exercise==`string`&&typeof t.query==`string`},z=()=>{let e=new URLSearchParams(window.location.hash.slice(1)),t=e.get(`query`);if(t===null)return null;let n=e.get(`exercise`)??P;return{exercise:b.some(({id:e})=>e===n)?n:P,query:t.slice(0,F)}};function B({buttonClassName:e}){let[t,r]=n(`sql-playground:session`,{exercise:P,query:I},R),[i,s]=(0,p.useState)(null),[c,d]=(0,p.useState)(!1),[m,h]=(0,p.useState)(null),[_,x]=(0,p.useState)([]),[w,T]=(0,p.useState)(null),[E,D]=(0,p.useState)(``),k=(0,p.useRef)(null),j=(0,p.useRef)(null),N=(0,p.useId)();(0,p.useEffect)(()=>{let e=!0;return A().then(t=>{e&&(k.current=S(t),x(M(k.current)),s(t))}).catch(()=>e&&d(!0)),()=>{e=!1,k.current?.close(),k.current=null}},[]),(0,p.useEffect)(()=>{let e=z();e&&(r(e),window.history.replaceState(null,``,window.location.pathname))},[r]);let B=b.find(({id:e})=>e===t.exercise),V=B&&b[b.indexOf(B)+1],H=()=>{i&&(k.current?.close(),k.current=S(i),x(M(k.current)),h(null))},U=e=>{r({exercise:e,query:e===P?I:``}),T(null),H()},W=e=>r(t=>({...t,query:e.slice(0,F)})),G=()=>{let e=k.current;if(!i||!e||!t.query.trim())return;let n=C(e,t.query);h(n),x(M(e)),B&&O(i,e,B,n)&&T(B.id)},K=()=>{let e=f(t.query,{dialect:`sqlite`,keywordCase:`upper`,indent:`2`,linesBetweenQueries:1});e.valid&&W(e.output)},q=async()=>{let e=new URLSearchParams({exercise:t.exercise,query:t.query}),n=`${window.location.origin}${window.location.pathname}#${e}`;try{await navigator.clipboard.writeText(n),D(o(`Link copied!`))}catch{D(o(`Couldn't copy the link.`))}window.setTimeout(()=>D(``),2500)},J=e=>{W(e),j.current?.focus()};return(0,g.jsxs)(`div`,{className:`grid gap-6`,children:[(0,g.jsx)(u,{exercises:b,value:t.exercise,freePlayId:P,onChange:U}),B&&(0,g.jsx)(l,{exercise:B,isDone:w===B.id,next:V,onNext:U,buttonClassName:e}),(0,g.jsxs)(`div`,{className:`grid grid-cols-[15rem_minmax(0,1fr)] items-start gap-4 max-lg:grid-cols-1`,children:[(0,g.jsx)(`div`,{className:`lg:sticky lg:top-36`,children:i?(0,g.jsx)(y,{tables:_,onQuery:J}):(0,g.jsx)(`p`,{className:`m-0 rounded-2xl border border-border bg-surface p-4 text-sm text-text-muted`,children:o(c?`SQLite couldn't be loaded. Check your connection, then reload the page.`:`Loading SQLite…`)})}),(0,g.jsxs)(`div`,{className:`grid min-w-0 grid-cols-1 gap-5`,children:[(0,g.jsxs)(`div`,{className:`grid grid-cols-1 gap-2`,children:[(0,g.jsxs)(`div`,{className:`flex items-baseline justify-between gap-2`,children:[(0,g.jsx)(`label`,{htmlFor:`${N}-query`,className:`text-sm font-bold text-ink`,children:o(`Your SQL`)}),(0,g.jsx)(`span`,{className:`text-xs text-text-muted max-sm:hidden`,children:o(`Ctrl + Enter or ⌘ + Enter to run`)})]}),(0,g.jsx)(`textarea`,{ref:j,id:`${N}-query`,className:a(`min-h-44 w-full resize-y rounded-2xl border border-black/20 bg-[#16121f] p-4 font-mono text-[13px] leading-relaxed text-[#f4f1fa] caret-[#c4b5fd] outline-none placeholder:text-[#7d7690]`,`focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-paper`),value:t.query,onChange:e=>W(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&(e.preventDefault(),G())},placeholder:B?o(`Write your answer, then press Run.`):`SELECT * FROM customers;`,maxLength:F,spellCheck:!1,autoCapitalize:`off`,autoComplete:`off`,autoCorrect:`off`,rows:7}),(0,g.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,g.jsx)(`button`,{type:`button`,className:`inline-flex min-h-10 cursor-pointer items-center rounded-full bg-brand px-5 text-sm font-bold text-on-brand transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50`,onClick:G,disabled:!i||!t.query.trim(),children:o(`Run`)}),(0,g.jsx)(`button`,{type:`button`,className:e,onClick:K,disabled:!t.query.trim(),children:o(`Format`)}),(0,g.jsx)(`button`,{type:`button`,className:e,onClick:H,disabled:!i,children:o(`Reset database`)}),(0,g.jsx)(`button`,{type:`button`,className:e,onClick:()=>void q(),disabled:!t.query.trim(),children:o(`Copy link`)}),(0,g.jsx)(`span`,{className:`text-sm font-semibold text-accent-teal`,"aria-live":`polite`,children:E})]})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`p`,{className:`m-0 mb-2 text-xs font-semibold text-text-muted`,children:o(`Try a query (it goes in the editor, ready to run)`)}),(0,g.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:L.map(e=>(0,g.jsx)(`button`,{type:`button`,className:`max-w-full cursor-pointer truncate rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-ink-soft transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand`,onClick:()=>J(e),children:e.split(`
`)[0].replace(/[(,]$/,``)},e))})]}),(0,g.jsx)(v,{result:m})]})]})]})}export{N as n,B as t};