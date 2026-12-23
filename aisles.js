'use strict';
(()=>{
 const labels={
 fa:['دسته‌های فروشگاه','مستقیم به دستهٔ دلخواه برو','شرایط تحویل گروهی را ببین','نورث ونکوور؛ محل و زمان دریافت هنوز اعلام نشده.','۱۶ قلم منتخب','۴۰ گزینه برای بازارسنجی','پیتا و نان ساندویچی','کولا و آب معدنی','نبات، کلوچه و لواشک','ادویه و سبزی خشک','الویه، بندری و فلافل؛ فقط درخواست','کتری، قوری و بررسی چای‌ساز'],
 en:['Shop by category','Go straight to the aisle you need','See group pickup options','North Vancouver; pickup locations and times are not announced yet.','16 selected pantry items','40 ideas to gauge demand','Pita and sandwich bread','Cola and mineral water','Rock candy, cookies and fruit leather','Spices and dried herbs','Olivier, Bandari and falafel; inquiry only','Kettles, teapots and tea-maker inquiries'],
 ar:['تسوّق حسب الفئة','انتقل مباشرة إلى الفئة التي تحتاجها','خيارات الاستلام الجماعي','شمال فانكوفر؛ لم تُعلن مواقع الاستلام أو مواعيده بعد.','١٦ صنفًا مختارًا','٤٠ خيارًا لاختبار الطلب','خبز بيتا وخبز السندويشات','كولا ومياه معدنية','سكر نبات وكعك ولفائف فواكه','توابل وأعشاب مجففة','أوليفييه وبندري وفلافل؛ للاستفسار فقط','غلايات وأباريق وأجهزة شاي للاستفسار']
 };
 const categories=[
 ['pantry','Pantry','M6 5h12m-11 0v3l-2 3v8h14v-8l-2-3V5M8 13h8m-8 3h8'],
 ['attari','Attari','M12 21V11m0 2C5 13 3 9 5 5c5 0 7 4 7 8Zm0 2c7 0 9-4 7-8-5 0-7 4-7 8Z'],
 ['pita','Pita','M3 15c0-5 3-9 9-9s9 4 9 9v3H3v-3Zm5-3 2-2m2 3 2-2m2 3 2-2'],
 ['drinks','Drinks','M9 4h6m-5 0v5l-3 3v8h10v-8l-3-3V4m-7 10h10'],
 ['sweets','Sweets','M8 8h8v8H8zM8 9 3 7v10l5-2m8-6 5-2v10l-5-2'],
 ['spices','Spices','M7 5h10m-8 0v3L7 11v8h10v-8l-2-3V5m-5 9h4m-4 2h4'],
 ['ready','Ready','M3 13h18m-16 0a7 7 0 0 1 14 0m-7-7V4M4 17h16'],
 ['household','Household','M6 9h12v6c0 3-2 4-5 4H9c-2 0-3-2-3-4V9Zm12 2h2a2 2 0 0 1 0 4h-2M4 10l2 3m2-6h8m-4 0V5']
 ];
 const make=(tag,txt='',c='')=>{const x=document.createElement(tag);x.textContent=txt;if(c)x.className=c;return x};
 const createIcon=d=>{
  const ns='http://www.w3.org/2000/svg', x=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
  x.setAttribute('viewBox','0 0 24 24');x.setAttribute('aria-hidden','true');p.setAttribute('d',d);x.append(p);return x;
 };
 function render(){
  const root=document.getElementById('store-aisles'),strip=document.getElementById('fulfilment-preview');if(!root||!strip)return;
  const lang=document.documentElement.lang||'fa', c=labels[lang]||labels.fa;
  const text=(k)=>PMshop.text(lang,k);const a=(url,txt,cls='')=>{const link=make('a',txt,cls);link.href=PMlanguage.link(url,lang);return link};
  const info=a('#delivery',c[2],'fulfilment-link');strip.replaceChildren(info,make('span',c[3]));
  const wrap=make('div','','section-heading');const head=make('div'),title=make('h2',c[0]);title.id='store-aisle-heading';head.append(make('p',c[1],'kicker'),title);wrap.append(head,a('catalog.html',text('all'),'text-link'));
  const grid=make('ul','','store-aisle-grid');
  categories.forEach(([key,filter,path],i)=>{const item=make('li'),tile=a('catalog.html?cat='+filter,'','store-aisle-card'),badge=make('span','','store-aisle-icon'),copy=make('span','','store-aisle-copy');badge.append(createIcon(path));copy.append(make('strong',text(key)),make('small',c[4+i]));tile.append(badge,copy);item.append(tile);grid.append(item)});
  root.setAttribute('aria-labelledby',title.id);root.replaceChildren(wrap,grid);
 }
 document.addEventListener('persimart-language',render);
})();

