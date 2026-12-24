'use strict';
const PMlanguage=Object.freeze({
 current(){
  const check=l=>['fa','en','ar'].includes(l);const q=new URLSearchParams(location.search).get('lang');if(check(q))return q;
  try{const old=localStorage.getItem('persimart-language');if(check(old))return old}catch{}return 'en';
 },
 save(lang){try{localStorage.setItem('persimart-language',lang)}catch{}},
 apply(lang){document.documentElement.lang=lang;document.documentElement.dir=lang==='en'?'ltr':'rtl';document.dispatchEvent(new Event('persimart-language'))},
 link(href,lang){const u=new URL(href,location.href);u.searchParams.set('lang',lang);return u.pathname+u.search+u.hash}
});
