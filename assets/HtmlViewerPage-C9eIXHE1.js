import{i as e}from"./LoaderHider-1-y7zJUH.js";import{n as t,r as n,t as r}from"./cn-D8DQR1tP.js";import{n as i,t as a}from"./translateTemplate-BT3oZvKl.js";import{t as o}from"./storageKey-CmnYg42S.js";import{t as s}from"./CopyButton-WQ0KDC31.js";import{t as c}from"./SegmentedControl-CTIUEfvH.js";import{t as l}from"./applyTextEdit-DoNZ6hj0.js";import{t as u}from"./ToolPageLayout-Cy52kP45.js";import{t as d}from"./downloadBlob-t3CWLtKv.js";var f=n(),p=`  `;function m(e,t,n,r,i){let a=e.lastIndexOf(`
`,t-1)+1;if(r===`Enter`&&!i){let r=e.slice(a,t),i=`\n${/^[ \t]*/.exec(r)[0]}${/\{\s*$/.test(r)?p:``}`;return i===`
`?null:{from:t,to:n,insert:i}}if(r!==`Tab`)return null;if(!i&&!e.slice(t,n).includes(`
`))return{from:t,to:n,insert:p};let o=e.indexOf(`
`,n),s=o===-1?e.length:o,c=e.slice(a,s).split(`
`),l=c.map(e=>i?e.replace(/^(\t| {1,2})/,``):e&&p+e),u=l.join(`
`),d=Math.max(a,t+l[0].length-c[0].length),f=n+u.length-(s-a);return{from:a,to:s,insert:u,select:[d,Math.max(d,f)]}}var h=t();function g({label:e,placeholder:t,value:n,onChange:r,onRun:a}){let o=(0,f.useId)(),s=(0,f.useRef)(!1),c=n.split(`
`).length;return(0,h.jsxs)(`div`,{className:`grid grid-cols-1 gap-2`,children:[(0,h.jsx)(`div`,{className:`h-[32rem] overflow-y-auto rounded-2xl border border-black/20 bg-[#16121f] font-mono text-[13px] leading-relaxed focus-within:ring-2 focus-within:ring-brand focus-within:ring-offset-2 focus-within:ring-offset-surface max-lg:h-80`,children:(0,h.jsxs)(`div`,{className:`grid min-h-full grid-cols-[auto_minmax(0,1fr)]`,children:[(0,h.jsx)(`pre`,{"aria-hidden":`true`,className:`m-0 border-r border-white/10 px-3 py-4 text-right font-[inherit] text-[#8f88a3] select-none max-sm:text-base max-sm:leading-[1.32rem]`,children:Array.from({length:c},(e,t)=>t+1).join(`
`)}),(0,h.jsx)(`textarea`,{"aria-label":e,"aria-describedby":o,className:`block w-full resize-none overflow-x-auto overflow-y-hidden bg-transparent px-3 py-4 text-[#f4f1fa] caret-[#c4b5fd] outline-none placeholder:text-[#8f88a3] max-sm:text-base max-sm:leading-[1.32rem]`,value:n,placeholder:t,onChange:e=>r(e.target.value),onBlur:()=>{s.current=!1},onKeyDown:e=>{let{key:t,shiftKey:n,currentTarget:r}=e;if(e.nativeEvent.isComposing)return;if(e.ctrlKey||e.metaKey||e.altKey){t===`Enter`&&!e.altKey&&(e.preventDefault(),a());return}if(t===`Tab`&&s.current)return;t===`Escape`&&!s.current&&e.preventDefault(),t!==`Shift`&&(s.current=t===`Escape`);let i=m(r.value,r.selectionStart,r.selectionEnd,t,n);i&&(e.preventDefault(),l(r,i))},wrap:`off`,spellCheck:!1,autoCapitalize:`off`,autoComplete:`off`,autoCorrect:`off`,rows:c+1})]})}),(0,h.jsx)(`p`,{id:o,className:`m-0 text-xs text-text-muted`,children:i(`Tab indents the code. Press Esc, then Tab, to leave the editor.`)})]})}function _({entries:e,page:t}){let n=e=>{if(e===void 0||!t)return null;let n=e-t.jsFirstLine+1;return n>=1&&n<=t.jsLineCount?n:null};return(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`h3`,{className:`m-0 mb-2 text-sm font-semibold text-ink-soft`,children:i(`Console`)}),(0,h.jsx)(`div`,{role:`log`,"aria-label":i(`Console`),tabIndex:0,className:`h-36 overflow-auto rounded-2xl border border-border bg-paper px-4 py-3 font-mono text-xs leading-relaxed outline-none focus-visible:border-brand`,children:e.length===0?(0,h.jsx)(`p`,{className:`m-0 font-sans text-text-muted`,children:i(`What console.log() shows, and errors, appear here.`)}):e.map(({id:e,level:t,text:o,line:s})=>{let c=n(s);return(0,h.jsxs)(`p`,{className:r(`m-0 border-b border-border-subtle py-1 break-words whitespace-pre-wrap text-ink last:border-0`,t===`error`&&`text-accent-coral`),children:[t===`warn`&&`${i(`Warning`)} · `,o,c!==null&&` · ${a(`JavaScript, line {line}`,{line:c})}`]},e)})})]})}var v=`
(function () {
  var sent = 0;
  setInterval(function () { sent = 0; }, 1000);
  function show(value) {
    if (typeof value === "string") return value;
    if (value instanceof Error) return String(value);
    if (value instanceof Element) return value.outerHTML;
    if (value instanceof Map || value instanceof Set) {
      return value.constructor.name + " " + show(Array.from(value));
    }
    if (typeof value === "object" && value !== null) {
      try { return JSON.stringify(value); } catch (error) { return String(value); }
    }
    return typeof value === "bigint" ? value + "n" : String(value);
  }
  function send(level, text, line) {
    if (sent++ >= 200) return;
    parent.postMessage({ source: "learntime-html-viewer", level: level, text: text.slice(0, 5000), line: line }, "*");
  }
  [["log", "log"], ["info", "log"], ["debug", "log"], ["table", "log"], ["warn", "warn"], ["error", "error"]].forEach(function (pair) {
    var original = console[pair[0]];
    console[pair[0]] = function () {
      send(pair[1], Array.from(arguments, show).join(" "));
      original.apply(console, arguments);
    };
  });
  addEventListener("error", function (event) {
    send("error", event.message, event.filename === location.href ? event.lineno : undefined);
  });
  addEventListener("unhandledrejection", function (event) {
    send("error", "Uncaught (in promise) " + show(event.reason));
  });
})();`.replace(/\s*\n\s*/g,` `),y=[{name:`Counter`,code:{html:`<main>
  <h1>Hello, HTML</h1>
  <p>Change this text and watch the preview.</p>
  <button id="add" type="button">Clicks: 0</button>
</main>`,css:`body {
  margin: 0;
  font-family: system-ui, sans-serif;
  color: #1f1633;
}

main {
  padding: 2rem;
  text-align: center;
}

button {
  padding: 0.75rem 1.5rem;
  border: 0;
  border-radius: 999px;
  background: #6d28d9;
  color: white;
  font-size: 1rem;
  cursor: pointer;
}`,js:`const button = document.querySelector("#add");
let count = 0;

button.addEventListener("click", () => {
  count += 1;
  button.textContent = "Clicks: " + count;
  console.log("count is", count);
});`}},{name:`Whole page`,code:{html:`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>My first page</title>
  </head>
  <body>
    <header>
      <h1>My first page</h1>
      <nav>
        <a href="#about">About</a>
        <a href="#list">My list</a>
      </nav>
    </header>
    <main>
      <h2 id="about">About</h2>
      <p>This is a <strong>complete</strong> HTML page.</p>
      <h2 id="list">My list</h2>
      <ul>
        <li>HTML gives the content</li>
        <li>CSS gives the look</li>
        <li>JavaScript gives the behavior</li>
      </ul>
    </main>
  </body>
</html>`,css:`body {
  max-width: 40rem;
  margin: 0 auto;
  padding: 1.5rem;
  font-family: Georgia, serif;
  line-height: 1.6;
}

nav a {
  margin-right: 1rem;
}`,js:``}},{name:`Card grid`,code:{html:`<ul class="cards">
  <li><h2>Fast</h2><p>Nothing to install.</p></li>
  <li><h2>Private</h2><p>Your code stays with you.</p></li>
  <li><h2>Simple</h2><p>Type, and see the result.</p></li>
</ul>`,css:`/* As many columns as fit, at least 180px wide each */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: system-ui, sans-serif;
}

.cards li {
  padding: 1rem 1.25rem;
  border-radius: 1rem;
  background: #ede9fe;
  color: #2e1065;
}

.cards h2 {
  margin: 0;
}`,js:``}},{name:`Form`,code:{html:`<form>
  <label for="email">Your email</label>
  <input id="email" name="email" type="email" required />
  <button type="submit">Sign up</button>
  <p role="status"></p>
</form>`,css:`form {
  display: grid;
  gap: 0.75rem;
  max-width: 20rem;
  font-family: system-ui, sans-serif;
}

input,
button {
  padding: 0.6rem;
  font: inherit;
}

/* Red border only once the visitor has typed something wrong */
input:user-invalid {
  border: 2px solid #dc2626;
}`,js:`const form = document.querySelector("form");

form.addEventListener("submit", (event) => {
  // Stay on the page instead of sending the form
  event.preventDefault();
  const data = new FormData(form);
  form.querySelector("[role=status]").textContent =
    "Thanks, " + data.get("email");
  console.log(Object.fromEntries(data));
});`}}],b=e=>e.split(`
`).length,x=(e,t,n)=>e.slice(0,t)+n+e.slice(t);function S(e,t){for(let n of t){let t=n.exec(e);if(t)return t.index+t[0].length}return 0}function C(e,t){let n=e.toLowerCase();for(let e of t){let t=n.lastIndexOf(e);if(t!==-1)return t}return null}function w({html:e,css:t,js:n},r=``){let i=/<(!doctype|html|head|body)\b/i.test(e)?e:`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
${e}
</body>
</html>`,a=null;if(n.trim()){let e=`<script>\n${n.replace(/<\/(?=script)/gi,`<\\/`)}\n<\/script>\n`;a=C(i,[`</body>`,`</html>`])??i.length,i=x(i,a,e)}let o=S(i,[/<head\b[^>]*>/i,/<html\b[^>]*>/i,/<!doctype\b[^>]*>/i]),s=[];if(t.trim()){let e=`\n<style>\n${t.replace(/<\/(?=style)/gi,`<\\/`)}\n</style>\n`,n=i.toLowerCase().indexOf(`</head>`,o);s.push({index:n===-1?o:n,text:e})}r&&s.push({index:o,text:`<script>${r}<\/script>`});for(let{index:e,text:t}of s)i=x(i,e,t),a!==null&&(a+=t.length);return{html:i,jsFirstLine:a===null?0:b(i.slice(0,a))+1,jsLineCount:a===null?0:b(n)}}function T(e){if(!e||typeof e!=`object`)return!1;let{html:t,css:n,js:r}=e;return[t,n,r].every(e=>typeof e==`string`)}function E(e){if(!e||typeof e!=`object`)return null;let{source:t,level:n,text:r,line:i}=e;return t!==`learntime-html-viewer`||typeof r!=`string`||n!==`log`&&n!==`warn`&&n!==`error`?null:{level:n,text:r,line:typeof i==`number`?i:void 0}}function D({html:e,css:t,js:n}){return{html:i(e),css:i(t),js:n&&i(n)}}var O=`inline-flex min-h-10 cursor-pointer items-center rounded-full border border-border bg-surface px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:bg-surface disabled:hover:text-ink-soft`,k=1024*1024,A=500,j={html:``,css:``,js:``},M=[{value:`html`,label:`HTML`,placeholder:`Write or paste HTML here`},{value:`css`,label:`CSS`,placeholder:`Write or paste CSS here`},{value:`js`,label:`JavaScript`,placeholder:`Write or paste JavaScript here`}],N=[{value:`full`,label:`Full`},{value:`tablet`,label:`Tablet`},{value:`phone`,label:`Phone`}],P=o(`html-viewer:loading`);function F(e){try{e?localStorage.setItem(P,`1`):localStorage.removeItem(P)}catch{}}function I(){try{return localStorage.getItem(P)!==null}catch{return!1}}function L(){let[t,n]=e(`html-viewer:code`,()=>D(y[0].code),T),[a,o]=e(`html-viewer:auto-run`,!0),[l,u]=e(`html-viewer:width`,`full`,e=>N.some(t=>t.value===e)),[p,m]=(0,f.useState)(`html`),[b,x]=(0,f.useState)(I),[S,C]=(0,f.useState)(null),[P,L]=(0,f.useState)([]),[R,z]=(0,f.useState)(``),B=(0,f.useRef)(null),V=(0,f.useRef)(0),H=(0,f.useRef)(!1),U=(0,f.useCallback)(e=>{H.current=!0,F(!0),L([]),C(t=>({id:(t?.id??0)+1,page:w(e,v)}))},[]),W=()=>{x(!1),U(t)};(0,f.useEffect)(()=>{if(!a||b)return;let e=setTimeout(()=>U(t),H.current?A:0);return()=>clearTimeout(e)},[t,a,b,U]),(0,f.useEffect)(()=>{if(b)return;let e=()=>F(!1);return window.addEventListener(`pagehide`,e),()=>window.removeEventListener(`pagehide`,e)},[b]),(0,f.useEffect)(()=>{let e=e=>{if(e.source!==B.current?.contentWindow)return;let t=E(e.data);if(!t)return;V.current+=1;let n={...t,id:V.current};L(e=>[...e,n].slice(-200))};return window.addEventListener(`message`,e),()=>window.removeEventListener(`message`,e)},[]);let G=async e=>{if(!e)return;if(e.size>k){z(i(`This file is larger than 1 MB.`));return}z(``);let t=(await e.text()).replace(/\r\n?/g,`
`),r=/\.css$/i.test(e.name)?`css`:/\.m?js$/i.test(e.name)?`js`:`html`;m(r),n(e=>({...r===`html`?j:e,[r]:t}))},K=!t.html&&!t.css&&!t.js,q=w(t).html,J=M.find(({value:e})=>e===p);return(0,h.jsxs)(`div`,{className:`rounded-3xl border border-border bg-surface p-6 shadow-2xl shadow-brand/10 max-sm:p-4`,children:[(0,h.jsx)(`h2`,{className:`sr-only`,children:i(`HTML editor and preview`)}),(0,h.jsxs)(`div`,{className:`mb-5`,children:[(0,h.jsx)(`p`,{className:`m-0 mb-1.5 text-xs font-semibold text-text-muted`,children:i(`Start from an example`)}),(0,h.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:y.map(e=>(0,h.jsx)(`button`,{type:`button`,className:O,onClick:()=>n(D(e.code)),children:i(e.name)},e.name))})]}),(0,h.jsxs)(`div`,{className:`grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6 max-lg:grid-cols-[minmax(0,1fr)]`,children:[(0,h.jsxs)(`div`,{className:`grid content-start gap-4`,children:[(0,h.jsx)(c,{label:i(`Your code`),options:M.map(({value:e,label:t})=>({value:e,label:t})),value:p,onChange:m}),(0,h.jsx)(g,{label:J.label,placeholder:i(J.placeholder),value:t[p],onChange:e=>n(t=>({...t,[p]:e})),onRun:W},p),(0,h.jsxs)(`div`,{className:`flex flex-wrap items-center gap-x-4 gap-y-2`,children:[(0,h.jsx)(`button`,{type:`button`,className:O,onClick:W,children:i(`Run`)}),(0,h.jsxs)(`label`,{className:`inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm text-text-muted`,children:[(0,h.jsx)(`input`,{type:`checkbox`,className:`size-4 cursor-pointer accent-brand`,checked:a,onChange:e=>o(e.target.checked)}),i(`Run as I type`)]})]})]}),(0,h.jsxs)(`div`,{className:`grid content-start gap-4`,children:[(0,h.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-3`,children:[(0,h.jsx)(c,{label:i(`Preview`),options:N.map(({value:e,label:t})=>({value:e,label:i(t)})),value:l,onChange:u}),document.fullscreenEnabled&&(0,h.jsx)(`button`,{type:`button`,className:O,onClick:()=>void B.current?.requestFullscreen(),disabled:!S,children:i(`Full screen`)})]}),b&&(0,h.jsx)(`p`,{role:`status`,className:`m-0 rounded-2xl bg-brand-soft px-4 py-3 text-sm text-ink-soft`,children:i(`Last time, this page never finished loading. It may have an endless loop: check the JavaScript, then press Run.`)}),(0,h.jsx)(`div`,{className:`overflow-x-auto rounded-2xl border border-border bg-paper`,children:(0,h.jsx)(`iframe`,{ref:B,"aria-label":i(`Page preview`),srcDoc:S?.page.html??``,sandbox:`allow-scripts allow-forms allow-modals allow-popups`,onLoad:()=>S&&F(!1),className:r(`mx-auto block h-[26rem] border-0 bg-white max-lg:h-80`,l===`full`&&`w-full`,l===`tablet`&&`w-[768px]`,l===`phone`&&`w-full max-w-[375px]`)},S?.id??0)}),(0,h.jsx)(_,{entries:P,page:S?.page??null})]})]}),(0,h.jsxs)(`div`,{className:`mt-6 flex flex-wrap items-center justify-between gap-4`,children:[(0,h.jsx)(`p`,{className:`m-0 min-h-6 text-sm font-semibold text-accent-coral`,"aria-live":`polite`,children:R}),(0,h.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,h.jsxs)(`label`,{className:r(O,`focus-within:ring-2 focus-within:ring-brand`),children:[i(`Open a file`),(0,h.jsx)(`input`,{type:`file`,accept:`.html,.htm,.css,.js,.mjs,.txt,text/html,text/css,text/javascript`,className:`sr-only`,onChange:e=>{G(e.target.files?.[0]),e.target.value=``}})]}),(0,h.jsx)(`button`,{type:`button`,className:O,onClick:()=>n(j),disabled:K,children:i(`Clear`)}),(0,h.jsx)(`button`,{type:`button`,className:O,onClick:()=>d(new Blob([q],{type:`text/html;charset=utf-8`}),`index.html`),disabled:K,children:i(`Download the page`)}),!K&&(0,h.jsx)(s,{variant:`attached`,value:q,label:i(`Copy the page`)})]})]})]})}var R=[{title:`Your code stays with you`,description:`The page runs on your device, and your code is saved in this browser only. Images, fonts and scripts that your page links to are still loaded from their own sites.`},{title:`The preview is isolated`,description:`It can't see this site or its data, so localStorage and cookies give an error inside it. Download the page and serve it from your own site to use them.`},{title:`A piece of HTML is enough`,description:`Without <html> and <body>, the tool adds them for you. The CSS goes in the head and the JavaScript at the end of the body, in the preview and in the file you download.`}];function z(){return(0,h.jsxs)(u,{tool:`html-viewer`,name:`HTML viewer`,title:`Write HTML and`,highlight:`see it live.`,description:`Paste or write HTML, CSS and JavaScript: the page updates as you type. Then download it as one file.`,children:[(0,h.jsx)(L,{}),(0,h.jsxs)(`section`,{className:`mt-16`,"aria-labelledby":`html-viewer-tips-title`,children:[(0,h.jsx)(`h2`,{id:`html-viewer-tips-title`,className:`m-0 mb-6 text-2xl font-bold tracking-tight`,children:i(`Good to know`)}),(0,h.jsx)(`ul`,{className:`m-0 grid list-none grid-cols-3 gap-6 p-0 max-md:grid-cols-1 max-md:gap-4`,children:R.map(({title:e,description:t})=>(0,h.jsxs)(`li`,{children:[(0,h.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold tracking-tight text-ink-soft`,children:i(e)}),(0,h.jsx)(`p`,{className:`m-0 text-sm leading-relaxed text-text-muted`,children:i(t)})]},e))})]})]})}export{y as n,z as t};