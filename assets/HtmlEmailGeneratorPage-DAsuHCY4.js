import{i as e}from"./LoaderHider-CAFZ8yDv.js";import{n as t,t as n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{n as i,t as a}from"./translate-Bijh8J8K.js";import{t as o}from"./CopyButton-BxSk3N8B.js";import{t as s}from"./SegmentedControl-r3oaxyoy.js";import{t as c}from"./ToolPageLayout-JGxyAZpH.js";import{t as l}from"./ColorInput-WlxEBEwe.js";import{t as u}from"./contrastRatio-BpoQX-_8.js";import{t as d}from"./escapeHtml-B5Fn7zsl.js";import{t as f}from"./isSafeUrl-D5KBTfTf.js";var p=t(),m=e=>({r:parseInt(e.slice(1,3),16),g:parseInt(e.slice(3,5),16),b:parseInt(e.slice(5,7),16),alpha:1});function h(e){let t=m(e);return u(t,m(`#ffffff`))>=u(t,m(`#111111`))?`#ffffff`:`#111111`}function g(e){return e.replaceAll(`\r
`,`
`).split(/\n\s*\n/).map(e=>e.trim()).filter(Boolean).map(e=>e.split(`
`).map(e=>d(e.trim())).join(`<br>`))}var _={sans:`Helvetica, Arial, sans-serif`,serif:`Georgia, 'Times New Roman', serif`};function v(e){let t=_[e.font],n=e.align,r=`font-family:${t};color:${e.textColor};text-align:${n};`,a=[];e.logoUrl&&f(e.logoUrl)&&a.push(`          <tr>
            <td align="${n}" style="padding:32px 32px 0;">
              <img src="${d(e.logoUrl.trim())}" alt="" width="120" style="display:block;border:0;height:auto;max-width:120px;">
            </td>
          </tr>`),e.heading.trim()&&a.push(`          <tr>
            <td style="padding:32px 32px 8px;${r}font-size:24px;line-height:32px;font-weight:bold;">${d(e.heading.trim())}</td>
          </tr>`);for(let t of g(e.body))a.push(`          <tr>
            <td style="padding:8px 32px;${r}font-size:16px;line-height:24px;">${t}</td>
          </tr>`);if(e.buttonLabel.trim()&&f(e.buttonUrl)){let r=d(e.buttonUrl.trim()),i=d(e.buttonLabel.trim()),o=h(e.brandColor);a.push(`          <tr>
            <td align="${n}" style="padding:24px 32px 8px;">
              <!--[if mso]>
              <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${r}" style="height:44px;v-text-anchor:middle;width:240px;" arcsize="14%" stroke="f" fillcolor="${e.brandColor}">
                <w:anchorlock/>
                <center style="color:${o};font-family:Arial,sans-serif;font-size:16px;font-weight:bold;">${i}</center>
              </v:roundrect>
              <![endif]-->
              <!--[if !mso]><!-->
              <a href="${r}" style="display:inline-block;background-color:${e.brandColor};color:${o};font-family:${t};font-size:16px;font-weight:bold;line-height:44px;text-decoration:none;padding:0 24px;border-radius:6px;">${i}</a>
              <!--<![endif]-->
            </td>
          </tr>`)}let o=g(e.footer).map(e=>`          <tr>
            <td style="padding:4px 32px;font-family:${t};font-size:12px;line-height:18px;color:#6b7280;text-align:center;">${e}</td>
          </tr>`).join(`
`);return`<!DOCTYPE html>
<html lang="${i()}" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="x-apple-disable-message-reformatting">
  <meta name="color-scheme" content="light">
  <meta name="supported-color-schemes" content="light">
  <title>${d(e.heading.trim())}</title>
  <!--[if mso]>
  <style>table, td, a { font-family: Arial, sans-serif !important; }</style>
  <![endif]-->
</head>
<body style="margin:0;padding:0;background-color:${e.backgroundColor};">
  <div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;">${d(e.preheader.trim())}${`&#8199;&#65279;&#847; `.repeat(e.preheader.trim()?30:0)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${e.backgroundColor};">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#ffffff;border-radius:8px;">
${a.join(`
`)}
          <tr>
            <td style="padding:0 0 24px;"></td>
          </tr>
        </table>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
          <tr>
            <td style="padding:12px 0 0;"></td>
          </tr>
${o}
        </table>
        <!--[if mso]></td></tr></table><![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
`}var y=[`preheader`,`logoUrl`,`heading`,`body`,`buttonLabel`,`buttonUrl`,`footer`],b=[`brandColor`,`backgroundColor`,`textColor`];function x(e){let t=e;return typeof t==`object`&&!!t&&y.every(e=>typeof t[e]==`string`)&&b.every(e=>typeof t[e]==`string`&&/^#[0-9a-f]{6}$/i.test(t[e]))&&(t.font===`sans`||t.font===`serif`)&&(t.align===`left`||t.align===`center`)}var S=r(),C=[{key:`preheader`,label:`Preview text`,hint:`Shown after the subject in the inbox, hidden in the email.`},{key:`logoUrl`,label:`Logo address (optional)`,url:!0},{key:`heading`,label:`Heading`},{key:`body`,label:`Text`,hint:`A blank line starts a new paragraph.`,rows:6},{key:`buttonLabel`,label:`Button text (empty for no button)`},{key:`buttonUrl`,label:`Button link`,url:!0},{key:`footer`,label:`Footer`,rows:3}],w=[{value:`sans`,label:`Sans-serif`},{value:`serif`,label:`Serif`}],T=[{value:`left`,label:`Left`},{value:`center`,label:`Center`}],E=[{value:`desktop`,label:`Desktop`},{value:`phone`,label:`Phone`}],D=e=>e.map(({value:e,label:t})=>({value:e,label:a(t)})),O=`block w-full rounded-2xl border bg-paper px-4 py-2.5 text-sm text-ink transition-colors outline-none focus:border-brand/40`;function k({buttonClassName:t,presets:r}){let c=(0,p.useId)(),[u,d]=e(`html-email-generator:email`,r[0].settings,x),[m,h]=e(`html-email-generator:preview`,`desktop`,e=>e===`desktop`||e===`phone`),g=v(u),_=new Blob([g]).size,y=e=>d(t=>({...t,...e})),b=e=>{let t=u[e.key].trim();return!e.url||t===``||f(t)?null:a(`Use a whole address starting with https://, like https://example.com/page.`)};return(0,S.jsxs)(`section`,{className:`rounded-3xl border border-border bg-surface p-6 shadow-2xl shadow-brand/10 max-sm:p-4`,"aria-labelledby":`${c}-title`,children:[(0,S.jsx)(`h2`,{id:`${c}-title`,className:`m-0 mb-4 text-lg font-bold tracking-tight`,children:a(`Write the email`)}),(0,S.jsxs)(`div`,{className:`grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] items-start gap-8 max-lg:grid-cols-1`,children:[(0,S.jsxs)(`div`,{className:`grid gap-4`,children:[(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`h3`,{className:`m-0 mb-2 text-sm font-semibold text-ink-soft`,children:a(`Start from`)}),(0,S.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[r.map(({label:e,settings:n})=>(0,S.jsx)(`button`,{type:`button`,className:t,onClick:()=>d(n),children:e},e)),(0,S.jsx)(`button`,{type:`button`,className:t,onClick:()=>y(Object.fromEntries(C.map(({key:e})=>[e,``]))),children:a(`Clear text`)})]})]}),C.map(e=>{let t=b(e),r=`${c}-${e.key}`,i=[e.hint&&`${r}-hint`,t&&`${r}-error`].filter(Boolean).join(` `)||void 0,o={id:r,className:n(O,t?`border-accent-coral/60`:`border-border`,e.url&&`font-mono`),value:u[e.key],spellCheck:!e.url,"aria-invalid":t?!0:void 0,"aria-describedby":i};return(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`label`,{htmlFor:r,className:`mb-1.5 block text-sm font-semibold text-ink-soft`,children:a(e.label)}),e.rows?(0,S.jsx)(`textarea`,{...o,rows:e.rows,onChange:t=>y({[e.key]:t.target.value})}):(0,S.jsx)(`input`,{...o,type:e.url?`url`:`text`,autoComplete:`off`,placeholder:e.url?`https://`:void 0,onChange:t=>y({[e.key]:t.target.value})}),e.hint&&(0,S.jsx)(`p`,{id:`${r}-hint`,className:`m-0 mt-1 text-xs text-text-muted`,children:a(e.hint)}),t&&(0,S.jsxs)(`p`,{id:`${r}-error`,className:`m-0 mt-1 text-xs font-semibold text-accent-coral`,children:[t,` `,a(`It is left out until then.`)]})]},e.key)}),(0,S.jsxs)(`div`,{className:`flex flex-wrap gap-x-6 gap-y-3`,children:[(0,S.jsx)(l,{label:a(`Button color`),value:u.brandColor,onChange:e=>y({brandColor:e})}),(0,S.jsx)(l,{label:a(`Background`),value:u.backgroundColor,onChange:e=>y({backgroundColor:e})}),(0,S.jsx)(l,{label:a(`Text color`),value:u.textColor,onChange:e=>y({textColor:e})})]}),(0,S.jsxs)(`div`,{className:`flex flex-wrap gap-4`,children:[(0,S.jsx)(s,{label:a(`Font`),options:D(w),value:u.font,onChange:e=>y({font:e})}),(0,S.jsx)(s,{label:a(`Alignment`),options:D(T),value:u.align,onChange:e=>y({align:e})})]})]}),(0,S.jsxs)(`div`,{className:`grid gap-4 max-lg:order-first lg:sticky lg:top-36`,children:[(0,S.jsx)(s,{label:a(`Preview`),options:D(E),value:m,onChange:h}),(0,S.jsx)(`div`,{className:`overflow-hidden rounded-2xl border border-border bg-paper`,children:(0,S.jsx)(`iframe`,{title:a(`Email preview`),srcDoc:g,sandbox:``,className:n(`mx-auto block h-[36rem] w-full border-0 bg-white max-sm:h-[28rem]`,m===`phone`&&`max-w-[375px] border-x border-border`)})}),(0,S.jsxs)(`div`,{children:[(0,S.jsxs)(`div`,{className:`mb-2 flex flex-wrap items-center justify-between gap-2`,children:[(0,S.jsx)(`label`,{htmlFor:`${c}-html`,className:`text-sm font-semibold text-ink-soft`,children:`HTML`}),(0,S.jsxs)(`span`,{className:`text-xs text-text-muted`,children:[(_/1024).toLocaleString(i(),{minimumFractionDigits:1,maximumFractionDigits:1}),` `,a(`KB`)]})]}),(0,S.jsx)(`textarea`,{id:`${c}-html`,readOnly:!0,value:g,rows:10,spellCheck:!1,className:`block w-full resize-y rounded-2xl border border-border bg-paper px-4 py-3 font-mono text-xs leading-relaxed text-ink outline-none focus:border-brand/40`}),(0,S.jsxs)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:[(0,S.jsx)(o,{variant:`primary`,value:g,label:a(`Copy the HTML`)}),(0,S.jsx)(`button`,{type:`button`,className:t,onClick:()=>{let e=URL.createObjectURL(new Blob([g],{type:`text/html`})),t=document.createElement(`a`);t.href=e,t.download=`email.html`,t.click(),URL.revokeObjectURL(e)},children:a(`Download email.html`)})]})]})]})]})]})}var A={logoUrl:``,brandColor:`#4f46e5`,backgroundColor:`#f3f4f6`,textColor:`#1f2937`,font:`sans`,align:`left`},j=[{label:`Welcome`,settings:{...A,preheader:`Your account is ready. Here is how to get started.`,heading:`Welcome aboard, Alex!`,body:`Thanks for signing up. Your account is ready, and your first project is waiting for you.

Start by creating a project and inviting your team. It takes about two minutes.`,buttonLabel:`Create my first project`,buttonUrl:`https://example.com/projects/new`,footer:`You received this email because you signed up at example.com.
Example Inc., 1 Main Street, Springfield`}},{label:`Password reset`,settings:{...A,brandColor:`#0f766e`,align:`center`,preheader:`Use this link within 30 minutes to choose a new password.`,heading:`Reset your password`,body:`We received a request to reset the password of your account.

The link below works for 30 minutes. If you didn't ask for it, ignore this email: your password stays the same.`,buttonLabel:`Choose a new password`,buttonUrl:`https://example.com/reset?token=abc123`,footer:`Example Inc., 1 Main Street, Springfield`}},{label:`Event invitation`,settings:{...A,brandColor:`#c2410c`,backgroundColor:`#fff7ed`,font:`serif`,align:`center`,preheader:`Thursday, June 12, 6 pm. Drinks and talks, on us.`,heading:`You're invited to our summer meetup`,body:`Join us on Thursday, June 12, from 6 pm, for three short talks and drinks on the rooftop.

Seats are limited, so save yours today.`,buttonLabel:`Save my seat`,buttonUrl:`https://example.com/meetup`,footer:`Example Inc., 1 Main Street, Springfield
Don't want these emails? Reply with "unsubscribe".`}}],M=`inline-flex min-h-10 cursor-pointer items-center rounded-full border border-border bg-surface px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand aria-pressed:border-brand/40 aria-pressed:bg-brand-soft aria-pressed:text-brand disabled:cursor-not-allowed disabled:opacity-50`,N=[{title:`Why tables and inline styles`,description:`Gmail removes most <style> rules, and Outlook draws email with Word, which ignores flexbox and grid. Tables with inline styles are the layout every client agrees on.`},{title:`A button Outlook draws`,description:`Outlook on Windows ignores padding and border-radius on links. The generated HTML adds a VML button inside an Outlook-only comment, so it shows up there too.`},{title:`Stay under 102 KB`,description:`Gmail cuts emails bigger than about 102 KB and hides the rest behind a link. Keep images on a server and link them, never paste them in as data.`}];function P({presets:e=j}){return(0,S.jsxs)(c,{tool:`html-email-generator`,name:`HTML email generator`,title:`HTML emails`,highlight:`that every inbox shows right.`,description:`Write a heading, text and a button, pick your colors, and get HTML that works in Gmail, Outlook and Apple Mail, with a live preview.`,children:[(0,S.jsx)(k,{presets:e,buttonClassName:M}),(0,S.jsxs)(`section`,{className:`mt-16`,"aria-labelledby":`email-tips-title`,children:[(0,S.jsx)(`h2`,{id:`email-tips-title`,className:`m-0 mb-6 text-2xl font-bold tracking-tight`,children:a(`Good to know`)}),(0,S.jsx)(`ul`,{className:`m-0 grid list-none grid-cols-3 gap-6 p-0 max-md:grid-cols-1 max-md:gap-4`,children:N.map(({title:e,description:t})=>(0,S.jsxs)(`li`,{children:[(0,S.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold tracking-tight text-ink-soft`,children:a(e)}),(0,S.jsx)(`p`,{className:`m-0 text-sm leading-relaxed text-text-muted`,children:a(t)})]},e))})]})]})}export{j as n,P as t};