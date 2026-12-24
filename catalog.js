'use strict';
const by=id=>document.getElementById(id);
const L={ar:{findTitle:'اعثر على منتج',findNote:'اكتب اسم المنتج أو العلامة أو الباركود، أو اختر صورة للعبوة. يكفي أحدهما.',photoLabel:'صورة المنتج (اختيارية)',photoPrivacy:'صوّر المنتج أو ملصقه فقط، بحد أقصى ٨ ميغابايت. لا يرفع الموقع صورتك.',photoRemove:'إزالة الصورة',photoShare:'مشاركة الصورة والنص',photoManual:'عند فتح البريد، أرفق الصورة يدوياً. أرسل الاستفسار إلى help@persimart.ca لتلقّي ردنا.',photoInvalid:'اختر صورة JPG أو PNG أو WebP أو HEIC لا تتجاوز ٨ ميغابايت.',needOne:'اكتب اسم المنتج أو اختر صورة.',areaLabel:'الحي (اختياري، دون عنوان)',shareError:'لم يتمكن جهازك من مشاركة الصورة مع النص. افتح البريد وأرفق الصورة يدوياً.',photoBasket:'لا تحفظ سلّة الاستفسارات الصور. لإرسال الصورة اختر إعداد الاستفسار.',demo:'الاستفسار عن المنتجات متاح • لا بيع ولا دفع حالياً',home:'الرئيسية',title:'كل المنتجات',intro:'ابحث عن صدف والعلامات الأخرى. أخبرنا بالكمية والسعر المناسبين لك، حتى لو لم تجد المنتج في القائمة.',other:'أريد منتجاً آخر',search:'اسم المنتج أو العلامة أو الرمز',brand:'العلامة',cat:'الفئة',request:'طلب البحث عن منتج',note:'يُعدّ هذا النموذج رسالة استفسار. لا يسجّل طلب شراء ولا يستلم أي مبلغ.',name:'اسم المنتج أو العلامة أو حجم العبوة',qty:'عدد العبوات',price:'السعر المطلوب للعبوة بالدولار الكندي (اختياري)',prepare:'إعداد الاستفسار',ready:'الرسالة جاهزة. لم تُرسل بعد.',summary:'نص الاستفسار',copy:'نسخ النص',mail:'فتح تطبيق البريد',manage:'إدارة الكتالوج',edit:'ملف WooCommerce يتضمن مسودات مخفية فقط. بعد تشغيل المتجر، استخدم رمز الصنف نفسه للتحديث الجماعي. لم نؤكد الأسعار أو التوفر أو أذونات الصور.',csv:'تنزيل ملف مسودات WooCommerce',all:'الكل',unconfirmed:'السعر والتوفر غير مؤكدين',ask:'أطلب هذا المنتج',source:'مصدر المنتج',empty:'لا توجد نتائج. استخدم خيار «أريد منتجاً آخر».',items:' منتج',copied:'تم النسخ.',copyFail:'تم تحديد النص. انسخه يدوياً.',Household:'غلايات وأباريق',hhTitle:'مستلزمات الشاي فقط',hhNote:'غلايات وأباريق وأطقم. نجمع الاهتمام بالأجهزة الكهربائية دون بيعها حتى نتحقق من علامة الاعتماد المقبولة في بريتيش كولومبيا للطراز المحدد.',hhAsk:'أخبرنا بجهاز تحضير الشاي الكهربائي الذي تريده',Pita:'الخبز',Ready:'أطعمة جاهزة',research:'لقياس الطلب فقط',readyNote:'سلطة أوليفييه، وبندري، وفلافل معبّأة فقط. لا تتوفر للبيع أو الاستلام حالياً.',Pantry:'أساسيات المطبخ',Spices:'توابل وأعشاب مجففة',Sweets:'سكر نبات وحلويات',Tea:'شاي وأعشاب',Drinks:'المشروبات'}, 
fa:{findTitle:'کالایی را پیدا کن',findNote:'نام، برند یا بارکد را بنویس، یا عکس بسته را انتخاب کن. یکی کافی است.',photoLabel:'عکس کالا (اختیاری)',photoPrivacy:'فقط خود کالا یا برچسبش؛ حداکثر ۸ مگابایت. عکس تا وقتی خودت نفرستی روی سایت بارگذاری نمی‌شود.',photoRemove:'حذف عکس',photoShare:'اشتراک عکس و متن',photoManual:'اگر ایمیل را باز می‌کنی، عکس را دستی به آن پیوست کن. نشانی دریافت و پاسخ: help@persimart.ca',photoInvalid:'یک عکس JPG، PNG، WebP یا HEIC تا ۸ مگابایت انتخاب کن.',needOne:'نام کالا را بنویس یا یک عکس انتخاب کن.',areaLabel:'محله (اختیاری؛ بدون آدرس)',shareError:'این دستگاه عکس را همراه متن به اشتراک نگذاشت. ایمیل را باز و عکس را دستی پیوست کن.',photoBasket:'سبد درخواست عکس نگه نمی‌دارد. برای فرستادن عکس، «آماده کردن درخواست» را بزن.',demo:'درخواست کالا باز است • فروش و پرداخت هنوز فعال نیست',home:'صفحه اول',title:'همه کالاها',intro:'صدف و برندهای مرتبط را جست‌وجو کن. برای هر کالا بگو چه تعداد و چه قیمتی برایت مناسب است؛ لازم نیست منتظر موجود شدن کالا بمانی.',other:'کالای دیگری می‌خواهم',search:'نام، برند یا کد کالا',brand:'برند',cat:'دسته',request:'درخواست بررسی کالا',note:'این فرم پیام بازارسنجی آماده می‌کند. سفارشی ثبت یا پولی دریافت نمی‌شود.',name:'نام کالا، برند یا سایز',qty:'تعداد بسته',price:'قیمت مدنظر هر بسته به دلار کانادا (اختیاری)',prepare:'آماده کردن درخواست',ready:'پیام آماده شد؛ هنوز ارسال نشده است.',summary:'متن درخواست',copy:'کپی متن',mail:'باز کردن ایمیل',manage:'مدیریت کاتالوگ',edit:'فایل WooCommerce فقط پیش‌نویسِ مخفی است. بعد از راه‌اندازی فروشگاه، همین SKU ثابت مبنای ویرایش گروهی خواهد بود. قیمت، موجودی و عکس از کاتالوگ استعلام نشده‌اند.',csv:'دانلود CSV پیش‌نویس WooCommerce',all:'همه',unconfirmed:'قیمت و موجودی تأیید نشده',ask:'درخواست این کالا',source:'منبع کالا',empty:'نتیجه‌ای نیست. از «کالای دیگری می‌خواهم» استفاده کن.',items:' قلم',copied:'کپی شد.',copyFail:'متن انتخاب شد؛ خودت کپی کن.',Household:'کتری و قوری',hhTitle:'وسایل چای، نه لوازم خانهٔ عمومی',hhNote:'کتری، قوری و ست آن‌ها. برای مدل برقی فقط علاقه‌مندی می‌گیریم؛ مدل بدون نشان تأیید معتبر در بریتیش‌کلمبیا برای فروش اضافه نمی‌شود.',hhAsk:'بگو چه چای‌ساز برقی می‌خواهی',Pita:'نان',Ready:'غذای آماده',research:'فقط بازارسنجی',readyNote:'فقط الویه، بندری و فلافل بسته‌ای. هنوز برای فروش یا تحویل باز نیستند.',Pantry:'اقلام آشپزخانه',Spices:'ادویه و سبزی خشک',Sweets:'نبات و شیرینی',Tea:'چای و دمنوش',Drinks:'نوشیدنی'},
en:{findTitle:'Find a product',findNote:'Enter a name, brand or barcode, or choose a package photo. Either one is enough.',photoLabel:'Product photo (optional)',photoPrivacy:'Show only the product or label. Maximum 8 MB. This site does not upload your photo.',photoRemove:'Remove photo',photoShare:'Share photo and text',photoManual:'If you open an email, attach the photo manually. Send to and get replies from help@persimart.ca.',photoInvalid:'Choose one JPG, PNG, WebP or HEIC photo up to 8 MB.',needOne:'Enter a product name or choose a photo.',areaLabel:'Neighbourhood (optional; no address)',shareError:'Your device could not share the photo with the text. Open an email and attach the photo manually.',photoBasket:'The request basket does not store photos. To send the photo, choose Prepare request.',demo:'Product inquiries open • No sales or payments yet',home:'Home',title:'All Products',intro:'Search Sadaf and related brands. Tell us how much you’d buy and at what price, even if an item isn’t listed yet.',other:'Request a different product',search:'Name, brand or SKU',brand:'Brand',cat:'Category',request:'Request a product',note:'This form prepares a demand inquiry. No order or payment is taken.',name:'Product name, brand or size',qty:'Pack quantity',price:'Target price per pack in CAD (optional)',prepare:'Prepare request',ready:'Your message is ready. It has not been sent.',summary:'Request message',copy:'Copy message',mail:'Open email app',manage:'Manage catalog',edit:'The WooCommerce file contains hidden drafts only. Once the store is running, use the same SKU for bulk updates. Price, inventory and photo permissions have not been confirmed.',csv:'Download WooCommerce draft CSV',all:'All',unconfirmed:'Price and availability not confirmed',ask:'Request this product',source:'Product source',empty:'No matches. Use “Request a different product.”',items:' items',copied:'Copied.',copyFail:'Text selected. Copy it manually.',Household:'Kettles & teapots',hhTitle:'Tea essentials only',hhNote:'Kettles, teapots and sets. Electric models are for research only until the exact model’s accepted BC approval mark is verified.',hhAsk:'Tell us which electric tea maker you’d like',Pita:'Bread',Ready:'Ready foods',research:'Demand research only',readyNote:'Only Olivier salad, Bandari and packaged falafel. Not available to buy or pick up yet.',Pantry:'Pantry staples',Spices:'Spices and dried herbs',Sweets:'Rock candy and sweets',Tea:'Tea and herbal tea',Drinks:'Drinks'}};
for(const [key,strings] of Object.entries({"fa": {"Pantry": "پرشین پنتری", "Attari": "عطاری و ادویه", "pantryNote": "نبات، شیرینی و اقلام منتخب پنتری برای بازارسنجی. هنوز موجودی یا فروش فعال نیست.", "herbTitle": "عطاری و ادویه | فقط بازارسنجی", "herbNote": "این‌ها اقلام خوراکی پیشنهادی‌اند، نه پرفروشِ اثبات‌شده یا عرضهٔ قطعی.", "ravaNote": "محصولات دکتر روازاده: نام یا عکس بسته را بفرست. هیچ قلمی از این برند هنوز برای فروش تأیید نشده است.", "ravaAsk": "درخواست محصول روازاده", "arumAsk": "معرفی «آروم ادا» با نام یا عکس"}, "en": {"Pantry": "Persian Pantry", "Attari": "Herbs & spices", "pantryNote": "Rock candy, sweets and selected pantry staples. No stock or sales are confirmed.", "herbTitle": "Herbs & spices | inquiry only", "herbNote": "These are proposed food items, not verified bestsellers or available offers.", "ravaNote": "Dr. Ravazadeh products: send the name or a package photo. No item from this line is approved for sale in this preview.", "ravaAsk": "Request a Ravazadeh product", "arumAsk": "Identify “Aroom Ada” by name or photo"}, "ar": {"Pantry": "أساسيات المطبخ الفارسي", "Attari": "عطارة وتوابل", "pantryNote": "سكر نبات وحلويات ومؤن مختارة لاختبار الطلب. التوفر والبيع غير مؤكدين.", "herbTitle": "العطارة والتوابل | للاستفسار فقط", "herbNote": "أغذية مقترحة لاختبار الطلب، وليست عروضًا متاحة أو أصنافًا ثبت أنها الأكثر مبيعًا.", "ravaNote": "لمنتجات الدكتور روازاده، أرسل اسم المنتج أو صورة العبوة. لم يُعتمد أي صنف من هذه المجموعة للبيع في هذه المعاينة.", "ravaAsk": "استفسر عن منتج روازاده", "arumAsk": "عرّفنا بعلامة «آروم أدا» بالاسم أو الصورة"}}))Object.assign(L[key],strings);
const requestProducts=[
 ['Sweets','لواشک کره‌ای بسته کوچک | برند در دست بررسی','Korean-style fruit leather, mini packs | brand to identify','لفائف فاكهة على الطريقة الكورية بعبوات صغيرة | العلامة غير محددة'],
 ...PMselection.herbs.map(([fa,en,ar])=>['Attari',fa,en,ar]),
 ['Pita','نان ساندویچی','Sandwich bread','خبز السندويشات'],
 ['Drinks','کوکاکولا تکی','Coca-Cola single','كوكاكولا — عبوة واحدة'],
 ['Drinks','کوکاکولا بسته‌ای','Coca-Cola multipack','كوكاكولا — عبوة متعددة'],
 ['Drinks','کولا تکی، برند دیگر','Cola single (other brand)','كولا — عبوة واحدة (علامة أخرى)'],
 ['Drinks','کولا بسته‌ای، برند دیگر','Cola multipack (other brand)','كولا — عبوة متعددة (علامة أخرى)'],
 ['Drinks','آب معدنی','Mineral water','مياه معدنية'],
 ['Ready','الویه','Olivier salad','سلطة أوليفييه'],
 ['Ready','بندری','Bandari','بندري'],
 ['Ready','فلافل بسته‌ای','Packaged falafel','فلافل معبّأة']
].map(([Category,fa,en,ar])=>({SKU:'',Brand:'', 'Title FA':fa,'Title EN':en,'Title AR':ar,Size:'',Category,Source:'',research:true}));
const sourcePicks=[
 ['نمک دریا','Sea salt','ملح البحر',''],
 ['روغن ارده کنجد','Sesame oil','زيت السمسم','1 L'],
 ['گلاب','Rose water','ماء الورد','500 mL'],
 ['ارده کنجد','Sesame tahini','طحينة السمسم',''],
 ['کنجد عسلی','Honey sesame','سمسم بالعسل','']
].map(([fa,en,ar,Size])=>({SKU:'',Brand:'','Title FA':fa,'Title EN':en,'Title AR':ar,Size,Category:'Attari',Source:'https://attari-online.com/',research:true,sourcePick:true}));
const selectedPantry=new Set(PMselection.pantry);
const categoryFor=key=>({Sweets:'Pantry',Spices:'Attari'}[key]||key);
const viewProducts=[...sourcePicks,...catalogRows.filter(r=>r.Category!=='Pantry'||selectedPantry.has(r.SKU)),...requestProducts].map(r=>({...r,Category:categoryFor(r.Category)}));
const brandNames={'Sadaf':'صدف','Naderi':'نادری','Akhavan':'اخوان','Badr':'بدر','Tak Makaron':'تک ماکارون','Saharkhiz':'سحرخیز','1&1':'یک و یک'};
let lang=PMlanguage.current(), current=null;
const t=k=>L[lang][k];let productPhoto=null,thumbUrl='',errorKey='';
const fileLimit=8*1024*1024;
function showError(key=''){errorKey=key;const el=by('find-error');el.textContent=key?t(key):'';el.hidden=!key}
function updatePhoto(){by('photo-picked').hidden=!productPhoto;by('photo-name').textContent=productPhoto?.name||'';by('photo-thumb').hidden=!thumbUrl;if(thumbUrl)by('photo-thumb').src=thumbUrl;else by('photo-thumb').removeAttribute('src')}
function dropPhoto(){if(thumbUrl)URL.revokeObjectURL(thumbUrl);thumbUrl='';productPhoto=null;by('product-photo').value='';updatePhoto()}
function canSharePhoto(){try{return !!productPhoto&&typeof navigator.share==='function'&&typeof navigator.canShare==='function'&&navigator.canShare({files:[productPhoto]})}catch{return false}}
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\u200f\u200e]/g,' ').trim();
function append(parent,tag,content){const e=document.createElement(tag);e.textContent=content;parent.append(e);return e}
function clearDraft(){by('output').hidden=true;by('copy-result').textContent='';by('mail').removeAttribute('href');by('share-photo').hidden=true;by('photo-mail-note').hidden=true}
function updateBrandy(){PMBrandy.render(by('request-recommendation'),{sku:current?.SKU||'',name:by('product').value},lang)}
function productLine(r){return [r.Brand,r['Title '+lang.toUpperCase()],r.Size].filter(Boolean).join(' · ')}
function selectItem(r){current=r;showError();by('product').value=r?productLine(r):'';clearDraft();updateBrandy();by('request').scrollIntoView();by('product').focus({preventScroll:true})}
function filter(){
 const q=normalize(by('search').value);const category=by('cat').value;by('household-note').hidden=category!=='Household';by('ready-note').hidden=category!=='Ready';by('attari-note').hidden=category!=='Attari';by('pantry-note').hidden=category!=='Pantry';
 const rows=viewProducts.filter(r=>(!by('brand').value||r.Brand===by('brand').value)&&(!category?(q||r.Category!=='Attari'||!r.research):category==='Pantry'?(r.Category==='Pantry'||selectedPantry.has(r.SKU)):r.Category===category)&&q.split(/\s+/).every(token=>normalize([r.SKU,r.Brand,r['Title FA'],r['Title EN'],r['Title AR'],r.Size,brandNames[r.Brand]||''].join(' ')).includes(token)));
 by('results').replaceChildren();by('count').textContent=new Intl.NumberFormat(lang).format(rows.length)+t('items');
 if(!rows.length){append(by('results'),'p',t('empty'));return}
 rows.forEach(r=>{
  const card=append(by('results'),'article','');card.className='box product-card';card.dataset.kind=r.Category;card.dataset.sku=r.SKU;
  const art=append(card,'span','');art.className='brand-art';art.setAttribute('aria-hidden','true');append(art,'span',r.research?(r.Category==='Pita'?'⌑':'◇'):r.Brand.slice(0,1));
  append(card,'span',r.sourcePick?({fa:'پرفروش به گزارش عطاری آنلاین · فقط استعلام',en:'Source-listed bestseller · inquiry only',ar:'الأكثر مبيعًا بحسب المصدر · للاستفسار فقط'}[lang]):r.research?t('research'):r.Brand).className='tag';append(card,'h3',r['Title '+lang.toUpperCase()]);
  append(card,'p',[r.Size,t(r.Category)].filter(Boolean).join(' • ')).className='small';append(card,'p',t('unconfirmed')).className='sub';
  if(PMBrandy.match({sku:r.SKU,name:productLine(r)})){const x=append(card,'aside','');x.className='brandy-rec';PMBrandy.render(x,{sku:r.SKU,name:productLine(r)},lang,{compact:true})}
  if(r.Source){const a=append(card,'a',t('source'));a.href=r.Source;a.target='_blank';a.rel='noopener noreferrer';a.className='small';}
  const b=append(card,'button',t('ask'));b.type='button';b.onclick=()=>selectItem(r);
 });
}
function fillOptions(id,values,labels){const s=by(id),old=s.value;s.replaceChildren(new Option(t('all'),''),...values.map(x=>new Option(labels(x),x)));s.value=values.includes(old)?old:''}
function render(){
 PMlanguage.apply(lang);document.querySelectorAll('header a[href]').forEach(a=>a.href=PMlanguage.link(a.getAttribute('href'),lang));
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));by('lang').value=lang; by('save-request').textContent=PMshop.text(lang,'save');
 fillOptions('brand',[...new Set(viewProducts.map(x=>x.Brand).filter(Boolean))],x=>brandNames[x]&&lang!=='en'?brandNames[x]+' · '+x:x);
 fillOptions('cat',[...new Set(viewProducts.map(x=>x.Category))],t);
 if(current)by('product').value=productLine(current);
 filter();updatePhoto();showError(errorKey);updateBrandy();
}
by('search').oninput=filter;by('brand').onchange=filter;by('cat').onchange=filter;
by('lang').onchange=()=>{lang=by('lang').value;PMlanguage.save(lang);clearDraft();render()};
by('other').onclick=()=>selectItem(null);
const focusInquiry=value=>{selectItem(null);by('product').value=value;updateBrandy()};
by('ravazadeh-inquiry').onclick=()=>focusInquiry({fa:'محصول دکتر روازاده: ',en:'Dr. Ravazadeh product: ',ar:'منتج الدكتور روازاده: '}[lang]);
by('arum-inquiry').onclick=()=>focusInquiry({fa:'آروم ادا: ',en:'Aroom Ada: ',ar:'آروم أدا: '}[lang]);
by('electric-inquiry').onclick=()=>{selectItem(null);by('product').value={fa:'چای‌ساز برقی – مدل یا ظرفیت: ',en:'Electric tea maker – model or capacity: ',ar:'جهاز تحضير شاي كهربائي – الطراز أو السعة: '}[lang];};
by('product-photo').addEventListener('change',()=>{
 const f=by('product-photo').files?.[0];if(thumbUrl)URL.revokeObjectURL(thumbUrl);thumbUrl='';productPhoto=null;showError();clearDraft();
 if(!f){updatePhoto();return}
 const accepted=/^image\/(jpeg|png|webp|heic|heif)$/i.test(f.type)||(!f.type&&/\.(heic|heif)$/i.test(f.name));
 if(!accepted||f.size>fileLimit||f.size<=0){by('product-photo').value='';updatePhoto();showError('photoInvalid');return}
 productPhoto=f;if(/^image\/(jpeg|png|webp)$/i.test(f.type))thumbUrl=URL.createObjectURL(f);updatePhoto();
});
by('photo-thumb').onerror=()=>{by('photo-thumb').hidden=true};
by('photo-remove').onclick=()=>{dropPhoto();showError();clearDraft();by('product-photo').focus()};
by('form').oninput=e=>{if(e.target.id==='product'){current=null;updateBrandy()}if(e.target.id!=='product-photo')showError();clearDraft()};
const oneLine=x=>x.replace(/[\r\n]+/g,' ').trim();
by('form').onsubmit=e=>{
 e.preventDefault();const product=oneLine(by('product').value);if(!product&&!productPhoto){showError('needOne');by('product').focus();return}showError();
 const area=oneLine(by('demand-area').value);
 const body=['Hello PersiMart,','Please check this item and reply with availability or a comparable option. This is an inquiry, not an order.','Product: '+(product||'Please identify from the photo I am providing'),...(current?.SKU?['Catalog SKU: '+current.SKU]:[]),'Quantity: '+by('quantity').value+' pack(s)',...(by('price').value?['Target price: CAD '+Number(by('price').value).toFixed(2)+' per pack']:[]),...(area?['Neighbourhood: '+area]:[]),...(productPhoto?['Photo: I intend to attach a product photo; please let me know if it is missing.']:[])].join('\n');
 by('message').value=body;by('mail').href='mailto:help@persimart.ca?subject='+encodeURIComponent('PersiMart | Find a product | '+(current?.SKU||product.slice(0,70)||'Photo only'))+'&body='+encodeURIComponent(body);by('output').hidden=false;by('photo-mail-note').hidden=!productPhoto;by('share-photo').hidden=!canSharePhoto();
};
by('share-photo').onclick=async()=>{
 if(!canSharePhoto()){by('copy-result').textContent=t('shareError');return}
 try{await navigator.share({files:[productPhoto],title:'PersiMart | Find a product',text:'To: help@persimart.ca\n\n'+by('message').value})}catch(err){if(err?.name!=='AbortError')by('copy-result').textContent=t('shareError')}
};
by('copy').onclick=async()=>{try{await navigator.clipboard.writeText(by('message').value);by('copy-result').textContent=t('copied')}catch{by('message').focus();by('message').select();by('copy-result').textContent=t('copyFail')}};
render();
const initialCategory=categoryFor(new URLSearchParams(location.search).get('cat'));if(initialCategory&&Array.from(by('cat').options).some(o=>o.value===initialCategory)){by('cat').value=initialCategory;filter()}
const initialSearch=new URLSearchParams(location.search).get("q");if(initialSearch){by("search").value=initialSearch.slice(0,100);filter()}

const preferred=new URLSearchParams(location.search).get('request');
const namedRequests={group:({fa:'خرید گروهی، نام کالا: ',en:'Group buying, product: ',ar:'شراء جماعي، اسم المنتج: '})[lang],golestan:'Golestan · Saffron rock candy strings · 500 g',economy:'E-South Word · Plain rock sugar · 454 g'};
if(Object.prototype.hasOwnProperty.call(namedRequests,preferred)){by('product').value=namedRequests[preferred];updateBrandy()}

by('save-request').onclick=()=>{
 if(!by('form').reportValidity())return;
 const name=by('product').value.trim();if(productPhoto){showError('photoBasket');return}if(!name){showError('needOne');by('product').focus();return}
 PMshop.add({sku:current?.SKU||'',name,qty:Number(by('quantity').value),price:by('price').value?Number(by('price').value):null});PMshop.openCart();
};
