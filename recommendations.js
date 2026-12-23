'use strict';
const PMBrandy=(()=>{
 const comparisons=[
  {
   id:'brandy-rock-sugar',page:'brandy.html',
   catalogSkus:['PM-PI-001','PM-PI-002'],
   pattern:/(?:^|[^\p{L}])(?:نبات|nabat|rock\s+(?:sugar|candy))(?:$|[^\p{L}])/iu,
   plain:/(?:e[\s-]*south\s+word|plain|ساده|عادي|عادی)/iu,
   exclude:/(?:زردچوبه|چای\s+گلستان|candied\s+ginger)/iu,
   copy:{
    fa:{tag:'از برندی',title:'نبات ساده؛ گزینهٔ اقتصادی برای شیرین‌کردن',detail:'اگر فقط شیرینی می‌خواهی، نبات ساده را هم ببین. عطر زعفران ندارد؛ جایگزین هم‌ارز نبات زعفرانی نیست.',reverse:'نبات زعفرانی؛ وقتی عطر زعفران مهم است',reverseDetail:'برای طعم و عطر زعفران، گزینهٔ زعفرانی مقاله را مقایسه کن؛ انتخاب فعلی‌ات تغییر نمی‌کند.',link:'دیدن تفاوت و مقایسهٔ برندی'},
    en:{tag:'From Brandy',title:'Plain rock sugar: a lower-cost sweetener',detail:'If you only want sweetness, compare plain rock sugar. It does not have saffron flavour and is not a like-for-like substitute.',reverse:'Saffron rock candy, if saffron flavour matters',reverseDetail:'Compare the saffron option in the article. Your current selection stays unchanged.',link:'See the differences in Brandy'},
    ar:{tag:'من براندي',title:'سكر صخري عادي: خيار أوفر للتحلية',detail:'إذا كنت تريد التحلية فقط، فقارن مع السكر الصخري العادي. لا يحمل نكهة الزعفران، وليس بديلاً مطابقاً.',reverse:'سكر نبات بالزعفران لمن يفضّل نكهته',reverseDetail:'قارن خيار الزعفران الوارد في المقال. لن يتغير اختيارك الحالي.',link:'اطّلع على المقارنة في براندي'}
   }
  }
 ];
 function match({sku='',name=''}={}){
  const query=String(name).normalize('NFKC').toLowerCase().replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/\u200c/g,' ');
  const entry=comparisons.find(x=>x.catalogSkus.includes(sku)||(!x.exclude.test(query)&&x.pattern.test(query)));
  return entry?{entry,reverse:entry.plain.test(query)}:null;
 }
 function render(root,item,lang,{compact=false}={}){
  if(!root)return;
  root.replaceChildren();const result=match(item);root.hidden=!result;if(!result)return;
  const {entry,reverse}=result,copy=entry.copy[lang]||entry.copy.fa;
  const tag=document.createElement('span');tag.className='rec-label';tag.textContent=copy.tag;
  const title=document.createElement('strong');title.textContent=reverse?copy.reverse:copy.title;
  const a=document.createElement('a');a.textContent=copy.link;a.href=PMlanguage.link(entry.page,lang);
  root.append(tag,title);
  if(!compact){const p=document.createElement('p');p.textContent=reverse?copy.reverseDetail:copy.detail;root.append(p)}
  root.append(a);
 }
 return Object.freeze({match,render});
})();
