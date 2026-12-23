'use strict';
let language=PMlanguage.current();
function renderStory(){
 PMlanguage.apply(language);
 const b=document.getElementById('lang');b.value=language;
 for(const key of ['fa','en','ar']) document.querySelectorAll('[data-story-'+key+']').forEach(x=>x.hidden=key!==language);
 document.querySelectorAll('[data-local],header .wordmark').forEach(a=>a.href=PMlanguage.link(a.dataset.local||a.getAttribute('href'),language));
}
document.getElementById('lang').onchange=()=>{language=document.getElementById('lang').value;PMlanguage.save(language);renderStory()};renderStory();
