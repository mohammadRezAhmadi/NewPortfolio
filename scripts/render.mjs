import {mkdir, writeFile} from 'node:fs/promises';
import {renderSite} from '../src/sections/render.js';
import {copy} from '../src/data/content.js';
for(const lang of ['fa','en']){
 const t=copy[lang], dir=lang==='fa'?'rtl':'ltr';
 const configuredUrl=process.env.SITE_URL;
 const siteUrl=configuredUrl?new URL(configuredUrl.endsWith('/')?configuredUrl:configuredUrl+'/'):null;
 if(siteUrl && !['https:','http:'].includes(siteUrl.protocol))throw new Error('SITE_URL must be an HTTP(S) URL');
 const canonical=siteUrl?new URL(lang==='en'?'en/':'./',siteUrl).href:'';
 const meta=siteUrl?'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="fa" href="'+siteUrl.href+'"><link rel="alternate" hreflang="en" href="'+new URL('en/',siteUrl).href+'"><link rel="alternate" hreflang="x-default" href="'+siteUrl.href+'">':'';
 const html=`<!doctype html>
<html lang="${lang}" dir="${dir}" data-theme="dark">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title><meta name="description" content="${t.description}"><meta name="theme-color" content="#10131c">
<meta property="og:type" content="website"><meta property="og:title" content="${t.title}"><meta property="og:description" content="${t.description}">
${meta}
<link rel="icon" type="image/svg+xml" href="${lang==='fa'?'./':'../'}favicon.svg">
<script>try{const t=localStorage.getItem('resume-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}</script>
</head><body>
${renderSite(lang)}
<script type="module" src="/src/main.js"></script>
</body></html>`;
 await mkdir(lang==='en'?'en':'.',{recursive:true});await writeFile(lang==='en'?'en/index.html':'index.html',html);
}
