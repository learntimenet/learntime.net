function e(e,t,n,r,i,a=`  `){let o=e.lastIndexOf(`
`,t-1)+1;if(r===`Enter`&&!i){let r=e.slice(o,t),i=`\n${/^[ \t]*/.exec(r)[0]}${/\{\s*$/.test(r)?a:``}`;return i===`
`?null:{from:t,to:n,insert:i}}if(r!==`Tab`)return null;if(!i&&!e.slice(t,n).includes(`
`))return{from:t,to:n,insert:a};let s=e.indexOf(`
`,n),c=s===-1?e.length:s,l=e.slice(o,c).split(`
`),u=RegExp(`^(\\t| {1,${a.length}})`),d=l.map(e=>i?e.replace(u,``):e&&a+e),f=d.join(`
`),p=Math.max(o,t+d[0].length-l[0].length),m=n+f.length-(c-o);return{from:o,to:c,insert:f,select:[p,Math.max(p,m)]}}export{e as t};