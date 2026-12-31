function e(e,t,n,r,i){let a=e.lastIndexOf(`
`,t-1)+1;if(r===`Enter`&&!i){let r=e.slice(a,t),i=`\n${/^[ \t]*/.exec(r)[0]}${/\{\s*$/.test(r)?`  `:``}`;return i===`
`?null:{from:t,to:n,insert:i}}if(r!==`Tab`)return null;if(!i&&!e.slice(t,n).includes(`
`))return{from:t,to:n,insert:`  `};let o=e.indexOf(`
`,n),s=o===-1?e.length:o,c=e.slice(a,s).split(`
`),l=c.map(e=>i?e.replace(/^(\t| {1,2})/,``):e&&`  `+e),u=l.join(`
`),d=Math.max(a,t+l[0].length-c[0].length),f=n+u.length-(s-a);return{from:a,to:s,insert:u,select:[d,Math.max(d,f)]}}export{e as t};