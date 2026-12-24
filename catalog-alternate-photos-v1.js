'use strict';
const by=id=>document.getElementById(id);
const L={ar:{findTitle:'اعثر على منتج',findNote:'اكتب اسم المنتج أو العلامة أو الباركود، أو اختر صورة للعبوة. يكفي أحدهما.',photoLabel:'صورة المنتج (اختيارية)',photoPrivacy:'صوّر المنتج أو ملصقه فقط، بحد أقصى ٨ ميغابايت. لا يرفع الموقع صورتك.',photoRemove:'إزالة الصورة',photoShare:'مشاركة الصورة والنص',photoManual:'عند فتح البريد، أرفق الصورة يدوياً. أرسل الاستفسار إلى help@persimart.ca لتلقّي ردنا.',photoInvalid:'اختر صورة JPG أو PNG أو WebP أو HEIC لا تتجاوز ٨ ميغابايت.',needOne:'اكتب اسم المنتج أو اختر صورة.',areaLabel:'الحي (اختياري، دون عنوان)',shareError:'لم يتمكن جهازك من مشاركة الصورة مع النص. افتح البريد وأرفق الصورة يدوياً.',photoBasket:'لا تحفظ سلّة الاستفسارات الصور. لإرسال الصورة اختر إعداد الاستفسار.',demo:'الاستفسار عن المنتجات متاح • لا بيع ولا دفع حالياً',home:'الرئيسية',title:'كل المنتجات',intro:'ابحث عن صدف والعلامات الأخرى. أخبرنا بالكمية والسعر المناسبين لك، حتى لو لم تجد المنتج في القائمة.',other:'أريد منتجاً آخر',search:'اسم المنتج أو العلامة أو الرمز',brand:'العلامة',cat:'الفئة',request:'طلب البحث عن منتج',note:'يُعدّ هذا النموذج رسالة استفسار. لا يسجّل طلب شراء ولا يستلم أي مبلغ.',name:'اسم المنتج أو العلامة أو حجم العبوة',qty:'عدد العبوات',price:'السعر المطلوب للعبوة بالدولار الكندي (اختياري)',prepare:'إعداد الاستفسار',ready:'الرسالة جاهزة. لم تُرسل بعد.',summary:'نص الاستفسار',copy:'نسخ النص',mail:'فتح تطبيق البريد',manage:'إدارة الكتالوج',edit:'ملف WooCommerce يتضمن مسودات مخفية فقط. بعد تشغيل المتجر، استخدم رمز الصنف نفسه للتحديث الجماعي. لم نؤكد الأسعار أو التوفر أو أذونات الصور.',csv:'تنزيل ملف مسودات WooCommerce',all:'الكل',unconfirmed:'السعر والتوفر غير مؤكدين',ask:'أطلب هذا المنتج',source:'مصدر المنتج',empty:'لا توجد نتائج. استخدم خيار «أريد منتجاً آخر».',items:' منتج',copied:'تم النسخ.',copyFail:'تم تحديد النص. انسخه يدوياً.',Household:'غلايات وأباريق',hhTitle:'مستلزمات الشاي فقط',hhNote:'غلايات وأباريق وأطقم. نجمع الاهتمام بالأجهزة الكهربائية دون بيعها حتى نتحقق من علامة الاعتماد المقبولة في بريتيش كولومبيا للطراز المحدد.',hhAsk:'أخبرنا بجهاز تحضير الشاي الكهربائي الذي تريده',Pita:'الخبز',Ready:'أطعمة جاهزة',research:'لقياس الطلب فقط',readyNote:'سلطة أوليفييه، وبندري، وفلافل معبّأة فقط. لا تتوفر للبيع أو الاستلام حالياً.',Pantry:'أساسيات المطبخ',Spices:'توابل وأعشاب مجففة',Sweets:'سكر نبات وحلويات',Tea:'شاي وأعشاب',Drinks:'المشروبات'}, 
fa:{findTitle:'کالایی را پیدا کن',findNote:'نام، برند یا بارکد را بنویس، یا عکس بسته را انتخاب کن. یکی کافی است.',photoLabel:'عکس کالا (اختیاری)',photoPrivacy:'فقط خود کالا یا برچسبش؛ حداکثر ۸ مگابایت. عکس تا وقتی خودت نفرستی روی سایت بارگذاری نمی‌شود.',photoRemove:'حذف عکس',photoShare:'اشتراک عکس و متن',photoManual:'اگر ایمیل را باز می‌کنی، عکس را دستی به آن پیوست کن. نشانی دریافت و پاسخ: help@persimart.ca',photoInvalid:'یک عکس JPG، PNG، WebP یا HEIC تا ۸ مگابایت انتخاب کن.',needOne:'نام کالا را بنویس یا یک عکس انتخاب کن.',areaLabel:'محله (اختیاری؛ بدون آدرس)',shareError:'این دستگاه عکس را همراه متن به اشتراک نگذاشت. ایمیل را باز و عکس را دستی پیوست کن.',photoBasket:'سبد درخواست عکس نگه نمی‌دارد. برای فرستادن عکس، «آماده کردن درخواست» را بزن.',demo:'درخواست کالا باز است • فروش و پرداخت هنوز فعال نیست',home:'صفحه اول',title:'همه کالاها',intro:'صدف و برندهای مرتبط را جست‌وجو کن. برای هر کالا بگو چه تعداد و چه قیمتی برایت مناسب است؛ لازم نیست منتظر موجود شدن کالا بمانی.',other:'کالای دیگری می‌خواهم',search:'نام، برند یا کد کالا',brand:'برند',cat:'دسته',request:'درخواست بررسی کالا',note:'این فرم پیام بازارسنجی آماده می‌کند. سفارشی ثبت یا پولی دریافت نمی‌شود.',name:'نام کالا، برند یا سایز',qty:'تعداد بسته',price:'قیمت مدنظر هر بسته به دلار کانادا (اختیاری)',prepare:'آماده کردن درخواست',ready:'پیام آماده شد؛ هنوز ارسال نشده است.',summary:'متن درخواست',copy:'کپی متن',mail:'باز کردن ایمیل',manage:'مدیریت کاتالوگ',edit:'فایل WooCommerce فقط پیش‌نویسِ مخفی است. بعد از راه‌اندازی فروشگاه، همین SKU ثابت مبنای ویرایش گروهی خواهد بود. قیمت، موجودی و عکس از کاتالوگ استعلام نشده‌اند.',csv:'دانلود CSV پیش‌نویس WooCommerce',all:'همه',unconfirmed:'قیمت و موجودی تأیید نشده',ask:'درخواست این کالا',source:'منبع کالا',empty:'نتیجه‌ای نیست. از «کالای دیگری می‌خواهم» استفاده کن.',items:' قلم',copied:'کپی شد.',copyFail:'متن انتخاب شد؛ خودت کپی کن.',Household:'کتری و قوری',hhTitle:'وسایل چای، نه لوازم خانهٔ عمومی',hhNote:'کتری، قوری و ست آن‌ها. برای مدل برقی فقط علاقه‌مندی می‌گیریم؛ مدل بدون نشان تأیید معتبر در بریتیش‌کلمبیا برای فروش اضافه نمی‌شود.',hhAsk:'بگو چه چای‌ساز برقی می‌خواهی',Pita:'نان',Ready:'غذای آماده',research:'فقط بازارسنجی',readyNote:'فقط الویه، بندری و فلافل بسته‌ای. هنوز برای فروش یا تحویل باز نیستند.',Pantry:'اقلام آشپزخانه',Spices:'ادویه و سبزی خشک',Sweets:'نبات و شیرینی',Tea:'چای و دمنوش',Drinks:'نوشیدنی'},
en:{findTitle:'Find a product',findNote:'Enter a name, brand or barcode, or choose a package photo. Either one is enough.',photoLabel:'Product photo (optional)',photoPrivacy:'Show only the product or label. Maximum 8 MB. This site does not upload your photo.',photoRemove:'Remove photo',photoShare:'Share photo and text',photoManual:'If you open an email, attach the photo manually. Send to and get replies from help@persimart.ca.',photoInvalid:'Choose one JPG, PNG, WebP or HEIC photo up to 8 MB.',needOne:'Enter a product name or choose a photo.',areaLabel:'Neighbourhood (optional; no address)',shareError:'Your device could not share the photo with the text. Open an email and attach the photo manually.',photoBasket:'The request basket does not store photos. To send the photo, choose Prepare request.',demo:'Product inquiries open • No sales or payments yet',home:'Home',title:'All Products',intro:'Search Sadaf and related brands. Tell us how much you’d buy and at what price, even if an item isn’t listed yet.',other:'Request a different product',search:'Name, brand or SKU',brand:'Brand',cat:'Category',request:'Request a product',note:'This form prepares a demand inquiry. No order or payment is taken.',name:'Product name, brand or size',qty:'Pack quantity',price:'Target price per pack in CAD (optional)',prepare:'Prepare request',ready:'Your message is ready. It has not been sent.',summary:'Request message',copy:'Copy message',mail:'Open email app',manage:'Manage catalog',edit:'The WooCommerce file contains hidden drafts only. Once the store is running, use the same SKU for bulk updates. Price, inventory and photo permissions have not been confirmed.',csv:'Download WooCommerce draft CSV',all:'All',unconfirmed:'Price and availability not confirmed',ask:'Request this product',source:'Product source',empty:'No matches. Use “Request a different product.”',items:' items',copied:'Copied.',copyFail:'Text selected. Copy it manually.',Household:'Kettles & teapots',hhTitle:'Tea essentials only',hhNote:'Kettles, teapots and sets. Electric models are for research only until the exact model’s accepted BC approval mark is verified.',hhAsk:'Tell us which electric tea maker you’d like',Pita:'Bread',Ready:'Ready foods',research:'Demand research only',readyNote:'Only Olivier salad, Bandari and packaged falafel. Not available to buy or pick up yet.',Pantry:'Pantry staples',Spices:'Spices and dried herbs',Sweets:'Rock candy and sweets',Tea:'Tea and herbal tea',Drinks:'Drinks'}};
for(const [key,strings] of Object.entries({"fa": {"Pantry": "پرشین پنتری", "Attari": "عطاری و ادویه", "pantryNote": "نبات، شیرینی و اقلام منتخب پنتری برای بازارسنجی. هنوز موجودی یا فروش فعال نیست.", "herbTitle": "عطاری و ادویه | فقط بازارسنجی", "herbNote": "این‌ها اقلام خوراکی پیشنهادی‌اند، نه پرفروشِ اثبات‌شده یا عرضهٔ قطعی.", "ravaNote": "محصولات دکتر روازاده: نام یا عکس بسته را بفرست. هیچ قلمی از این برند هنوز برای فروش تأیید نشده است.", "ravaAsk": "درخواست محصول روازاده", "arumAsk": "معرفی «آروم ادا» با نام یا عکس"}, "en": {"Pantry": "Persian Pantry", "Attari": "Herbs & spices", "pantryNote": "Rock candy, sweets and selected pantry staples. No stock or sales are confirmed.", "herbTitle": "Herbs & spices | inquiry only", "herbNote": "These are proposed food items, not verified bestsellers or available offers.", "ravaNote": "Dr. Ravazadeh products: send the name or a package photo. No item from this line is approved for sale in this preview.", "ravaAsk": "Request a Ravazadeh product", "arumAsk": "Identify “Aroom Ada” by name or photo"}, "ar": {"Pantry": "أساسيات المطبخ الفارسي", "Attari": "عطارة وتوابل", "pantryNote": "سكر نبات وحلويات ومؤن مختارة لاختبار الطلب. التوفر والبيع غير مؤكدين.", "herbTitle": "العطارة والتوابل | للاستفسار فقط", "herbNote": "أغذية مقترحة لاختبار الطلب، وليست عروضًا متاحة أو أصنافًا ثبت أنها الأكثر مبيعًا.", "ravaNote": "لمنتجات الدكتور روازاده، أرسل اسم المنتج أو صورة العبوة. لم يُعتمد أي صنف من هذه المجموعة للبيع في هذه المعاينة.", "ravaAsk": "استفسر عن منتج روازاده", "arumAsk": "عرّفنا بعلامة «آروم أدا» بالاسم أو الصورة"}}))Object.assign(L[key],strings);
L.fa.herbTitle='عطاری و ادویه | ۴۰ انتخاب از عطاری آنلاین';
L.en.herbTitle='Herbs & spices | 40 picks from Attari Online';
L.ar.herbTitle='العطارة والتوابل | ٤٠ صنفًا مختارًا من عطاري أونلاين';
L.fa.herbNote='برگزیده از فهرست مرتب‌شده بر اساس محبوبیت منبع، نه آمار فروش کانادا. قیمت، موجودی و عرضهٔ محلی تأیید نشده‌اند.';
L.en.herbNote='Picked from the source’s popularity-sorted listings, not Canadian sales data. Local availability and price are unconfirmed.';
L.ar.herbNote='خيارات من قوائم المصدر المرتبة حسب الشعبية، وليست بيانات مبيعات كندية. التوفر المحلي والسعر غير مؤكدين.';
Object.assign(L.fa,{sortLabel:'مرتب‌سازی',featured:'ترتیب پیش‌فرض',best:'پرفروش‌ترین',popular:'محبوب‌ترین',newest:'جدیدترین',stockOnly:'فقط کالاهای موجود',noBest:'هنوز دادهٔ فروش ثبت نشده؛ فهرست به ترتیب پیش‌فرض است.',noPopular:'هنوز دادهٔ کافی از درخواست مشتریان نداریم؛ فهرست به ترتیب پیش‌فرض است.',noNewest:'تاریخ اضافه‌شدن کالاهای این فهرست هنوز ثبت نشده است.',noStock:'در این فهرست هیچ کالای با موجودی تأییدشده پیدا نشد.',inStock:'موجود'});
Object.assign(L.en,{sortLabel:'Sort by',featured:'Default order',best:'Best sellers',popular:'Most popular',newest:'Newest',stockOnly:'In-stock items only',noBest:'No recorded sales yet. Showing the default order.',noPopular:'No recorded customer demand data yet. Showing the default order.',noNewest:'Listing dates are not recorded for these items yet.',noStock:'No items with confirmed stock match your filters.',inStock:'In stock'});
Object.assign(L.ar,{sortLabel:'الترتيب حسب',featured:'الترتيب الافتراضي',best:'الأكثر مبيعًا',popular:'الأكثر طلبًا',newest:'الأحدث',stockOnly:'المتوفر فقط',noBest:'لا توجد مبيعات مسجلة بعد. نعرض الترتيب الافتراضي.',noPopular:'لا توجد طلبات عملاء مسجلة بعد. نعرض الترتيب الافتراضي.',noNewest:'تواريخ إضافة هذه الأصناف غير مسجلة بعد.',noStock:'لا توجد أصناف بمخزون مؤكد تطابق التصفية.',inStock:'متوفر'});
const requestProducts=[
 ['Sweets','لواشک کره‌ای بسته کوچک | برند در دست بررسی','Korean-style fruit leather, mini packs | brand to identify','لفائف فاكهة على الطريقة الكورية بعبوات صغيرة | العلامة غير محددة'],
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
const attariSources={"f1": "https://attari-online.com/product-category/foods/?orderby=popularity", "f2": "https://attari-online.com/product-category/foods/page/2/?orderby=popularity", "f3": "https://attari-online.com/product-category/foods/page/3/?orderby=popularity", "f4": "https://attari-online.com/product-category/foods/page/4/?orderby=popularity", "d1": "https://attari-online.com/product-category/distillates/?orderby=popularity"};
const sourcePicks=[
 ["f1", "نمک دریا", "Sea salt", "ملح البحر", "", 343],
 ["f1", "روغن ارده کنجد", "Sesame oil", "زيت السمسم", "1 L", 4649],
 ["f1", "ارده کنجد", "Sesame tahini", "طحينة السمسم", "", 1249],
 ["f1", "کنجد عسلی", "Honey sesame", "سمسم بالعسل", "", 332],
 ["f1", "روغن زیتون", "Olive oil", "زيت الزيتون", "", 2840],
 ["f1", "عسل سه‌ستاره دانش", "Danesh three-star honey", "عسل دانش ثلاث نجوم", "", 3020],
 ["f1", "شیره انگور", "Grape molasses", "دبس العنب", "", 932],
 ["f1", "ادویه اجدادی", "Traditional spice blend", "خلطة توابل تقليدية", "", 805],
 ["f2", "سرکه سیب", "Apple cider vinegar", "خل التفاح", "", 829],
 ["f2", "روغن حیوانی (روغن زرد)", "Ghee", "سمن حيواني", "", 1005],
 ["f2", "سرکه انگور", "Grape vinegar", "خل العنب", "", 829],
 ["f2", "رب انار", "Pomegranate paste", "دبس الرمان", "", 741],
 ["f2", "سه‌شیره", "Three-syrup blend", "خليط ثلاثة أنواع من الدبس", "", 1644],
 ["f2", "اسپاگتی", "Spaghetti", "سباغيتي", "", 941],
 ["f2", "شکر سرخ", "Traditional red sugar", "سكر أحمر تقليدي", "", 302],
 ["f2", "حلوا ارده عسلی", "Honey tahini halva", "حلاوة طحينية بالعسل", "", 1438],
 ["f2", "زردچوبه", "Turmeric", "كركم", "", 717],
 ["f2", "چوب دارچین", "Cinnamon sticks", "عيدان القرفة", "", 517],
 ["f2", "قهوه نایاب", "Nayab coffee", "قهوة ناياب", "", 308],
 ["f3", "زیتون شور", "Brined olives", "زيتون مملح", "", 1543],
 ["f3", "فلفل سیاه آسیاب‌شده", "Ground black pepper", "فلفل أسود مطحون", "", 872],
 ["f3", "عسل هفت‌ستاره دانش", "Danesh seven-star honey", "عسل دانش سبع نجوم", "", 4291],
 ["f3", "آبغوره", "Verjuice", "عصير العنب الحامض", "", 952],
 ["f3", "دارچین آسیاب‌شده", "Ground cinnamon", "قرفة مطحونة", "", 517],
 ["f3", "پاستا پیچی", "Spiral pasta", "معكرونة حلزونية", "500 g", 902],
 ["f3", "پاستا صدفی", "Shell pasta", "معكرونة أصداف", "500 g", 902],
 ["f3", "عسل پنج‌ستاره دانش", "Danesh five-star honey", "عسل دانش خمس نجوم", "", 3724],
 ["f3", "زعفران دخترپیچ لعیا", "Laya bundled saffron", "زعفران لايا في حزمة", "", 4229],
 ["f3", "رب میوه نسترن", "Rosehip paste", "معجون ثمار الورد البري", "", 1370],
 ["f3", "برنجک", "Puffed rice", "أرز منفوش", "", 348],
 ["f4", "پودر هفت جوانه", "Seven-sprout powder", "مسحوق سبعة أنواع من البراعم", "", 983],
 ["f4", "سماق", "Sumac", "سماق", "100 g", 936],
 ["f4", "سویق کامل صبحانه", "Breakfast savigh grain blend", "خليط حبوب سَويق للفطور", "", 61],
 ["f4", "گندمک", "Puffed wheat", "قمح منفوش", "", 348],
 ["f4", "پاستا لوله‌ای", "Tube pasta", "معكرونة أنبوبية", "500 g", 902],
 ["f4", "زیره سیاه", "Black cumin (zireh siah)", "كمون أسود", "", 629],
 ["f4", "آبلیمو", "Lemon juice", "عصير الليمون", "", 73],
 ["f4", "شیره خرما", "Date syrup", "دبس التمر", "", 915],
 ["d1", "گلاب", "Rose water", "ماء الورد", "500 mL", 598],
 ["d1", "عرق بهارنارنج", "Orange blossom distillate", "ماء زهر البرتقال", "", 475]
].map(([page,fa,en,ar,Size,indicativeCents],sourceOrdinal)=>({SKU:"",Brand:"","Title FA":fa,"Title EN":en,"Title AR":ar,Size,Category:"Attari",Source:attariSources[page],sourceOrdinal,listedAt:"2026-12-24",research:true,sourcePick:true,indicativeCents}));
const priceLabels={
 fa:['قیمت فرضی: ','قیمت درج‌شده در منبع','تومان','فقط برآورد؛ نه قیمت فروش. بدون حمل، مالیات و کارمزد.'],
 en:['Indicative price: ','Source listing','toman','Estimate only, not a selling price. Excludes shipping, taxes and fees.'],
 ar:['سعر تقديري: ','السعر المدرج لدى المصدر','تومان','للتقدير فقط، وليس سعر بيع. لا يشمل الشحن أو الضرائب أو الرسوم.']
};
L.fa.herbNote+=' قیمت‌های فرضی برای بازارسنجی‌اند، نه قیمت فروش یا پیشنهاد قطعی. اندازه یا مدل می‌تواند قیمت منبع را تغییر دهد.';
L.en.herbNote+=' Indicative prices are for demand research, not a selling price or offer. Source prices can vary by pack or variant.';
L.ar.herbNote+=' الأسعار التقديرية لقياس الطلب فقط، وليست أسعار بيع أو عروضًا ملزمة. قد يختلف السعر حسب العبوة أو الصنف.';
function appendAttariReference(card,row){
 if(!Number.isSafeInteger(row.indicativeCents)||row.indicativeCents<=0)return;
 const [lead,sourceLabel,,foot]=priceLabels[lang];
 const box=append(card,'div','');box.className='attari-reference-price';
 const title=append(box,'p',lead);
 const amount=append(title,'bdi',new Intl.NumberFormat('en-CA',{style:'currency',currency:'CAD',currencyDisplay:'code'}).format(row.indicativeCents/100));
 amount.dir='ltr';amount.className='attari-cad';
 const line=append(box,'p','');
 const link=append(line,'a',sourceLabel);link.href=row.Source;link.target='_blank';link.rel='noopener noreferrer';
 append(box,'p',foot).className='small';
}
const selectedPantry=new Set(PMselection.pantry);
const categoryFor=key=>({Sweets:'Pantry',Spices:'Attari'}[key]||key);
const supplierPhotos={"PM-SD-001":["https://cdn.shopify.com/s/files/1/0583/8946/3118/files/sadaf-roasted-noodles-reshteh-8-ozsadaf17-2965-945826-558963.jpg?v=1742859135&width=480","https://www.sadaf.com/products/sadaf-roasted-noodles-17-2965","Sadaf"],"PM-SD-002":["https://cdn.shopify.com/s/files/1/0583/8946/3118/files/21-4045.jpg?v=1791989406&width=480","https://www.sadaf.com/products/sadaf-red-lentils-21-4045","Sadaf"],"PM-SD-003":["https://cdn.shopify.com/s/files/1/0583/8946/3118/files/sadaf-brown-lentils-mini-24-ozsadaf21-4033-497031_efc8470f-4ea6-4967-8280-ab29b4b986b7-575262.jpg?v=1742859573&width=480","https://www.sadaf.com/products/sadaf-brown-mini-lentils-24-oz","Sadaf"],"PM-SD-004":["https://cdn.shopify.com/s/files/1/0583/8946/3118/files/sadaf-green-cardamom-whole-075-ozsadaf11-1030-704647.jpg?v=1742859562&width=480","https://www.sadaf.com/products/sadaf-cardamom-green?variant=42342715981902","Sadaf"],"PM-SD-005":["https://cdn.shopify.com/s/files/1/0583/8946/3118/files/sadaf-mediterranean-seasoning-5-ozsadaf08-1645-293291-392217.jpg?v=1742859290&width=480","https://www.sadaf.com/products/sadaf-mediterranean-seasoning?variant=41744614293582","Sadaf"],"PM-SD-006":["https://cdn.shopify.com/s/files/1/0583/8946/3118/files/11-1670.jpg?v=1743578168&width=480","https://www.sadaf.com/products/sadaf-italian-seasoning?variant=42342712541262","Sadaf"],"PM-SD-007":["https://cdn.shopify.com/s/files/1/0583/8946/3118/files/sadaf-noghl-sugar-coated-almonds-slivers-10-ozsadaf27-4785-418213-953872.jpg?v=1742859713&width=480","https://www.sadaf.com/products/noghl-sugar-coated-almonds-10-oz","Sadaf"],"PM-SD-009":["https://cdn.shopify.com/s/files/1/0583/8946/3118/files/40-6025-1.jpg?v=1758863253&width=480","https://www.sadaf.com/products/sadaf-extra-virgin-olive-oil?variant=42342709985358","Sadaf"],"PM-SD-011":["https://cdn.shopify.com/s/files/1/0583/8946/3118/files/sadaf-ajvar-mild-red-pepper-spread-19-ozsadaf30-5352-493960-311740.jpg?v=1742859636&width=480","https://www.sadaf.com/products/sadaf-ajvar-mild-30-5352","Sadaf"],"PM-AK-001":["https://akhavanfood.com/wp-content/uploads/2020/07/807785329025-e1676650317962-300x300.jpg","https://akhavanfood.com/product/persil-seche-akhavan-100-gr/","Akhavan"],"PM-SA-001":["https://betashop.ca/wp-content/uploads/2026/11/6260468001085c.jpg","https://betashop.ca/shop/all-red-saffron-box-saharkhiz-2-g/","Beta Shop"],"PM-SA-002":["https://betashop.ca/wp-content/uploads/2026/11/6260468050137p.jpg","https://betashop.ca/shop/saffron-black-tea-saharkhiz-case-of-20-1-5-g/","Beta Shop"]};
const attariProductPages={"0":"https://attari-online.com/product/%d9%86%d9%85%da%a9-%d8%af%d8%b1%db%8c%d8%a7-%d9%86%d9%85%da%a9-%da%a9%d8%a7%d9%85%d9%84/","1":"https://attari-online.com/product/%d8%b1%d9%88%d8%ba%d9%86-%d8%a7%d8%b1%d8%af%d9%87-%d9%83%d9%86%d8%ac%d8%af/","2":"https://attari-online.com/product/%d8%a7%d8%b1%d8%af%d9%87/","3":"https://attari-online.com/product/%da%a9%d9%86%d8%ac%d8%af-%d8%b9%d8%b3%d9%84%db%8c/","4":"https://attari-online.com/product/%d8%b1%d9%88%d8%ba%d9%86-%d8%b2%db%8c%d8%aa%d9%88%d9%86/","5":"https://attari-online.com/product/%d8%b9%d8%b3%d9%84-%d8%b3%d9%87-%d8%b3%d8%aa%d8%a7%d8%b1%d9%87-%d8%af%d8%a7%d9%86%d8%b4/","6":"https://attari-online.com/product/%d8%b4%db%8c%d8%b1%d9%87-%d8%a7%d9%86%da%af%d9%88%d8%b1/","7":"https://attari-online.com/product/%d8%a7%d8%af%d9%88%db%8c%d9%87-%d8%a7%d8%ac%d8%af%d8%a7%d8%af%db%8c-%d8%a7%d8%af%d9%88%db%8c%d9%87-%d8%b2%db%8c%d8%b1-%d8%ae%d8%a7%da%a9%db%8c/","8":"https://attari-online.com/product/%d8%b3%d8%b1%da%a9%d9%87-%d8%b3%db%8c%d8%a8/","9":"https://attari-online.com/product/%d8%b1%d9%88%d8%ba%d9%86-%d8%ad%db%8c%d9%88%d8%a7%d9%86%db%8c-%d8%b1%d9%88%d8%ba%d9%86-%d8%b2%d8%b1%d8%af/","10":"https://attari-online.com/product/%d8%b3%d8%b1%da%a9%d9%87-%d8%a7%d9%86%da%af%d9%88%d8%b1/","11":"https://attari-online.com/product/%d8%b1%d8%a8-%d8%a7%d9%86%d8%a7%d8%b1/","12":"https://attari-online.com/product/%d8%b3%d9%87-%d8%b4%db%8c%d8%b1%d9%87/","13":"https://attari-online.com/product/%d8%a7%d8%b3%d9%be%d8%a7%da%af%d8%aa%db%8c-%d8%b3%d8%a8%d9%88%d8%b3-%d8%af%d8%a7%d8%b1/","14":"https://attari-online.com/product/%d8%b4%da%a9%d8%b1-%d8%b3%d8%b1%d8%ae/","15":"https://attari-online.com/product/%d8%ad%d9%84%d9%88%d8%a7-%d8%a7%d8%b1%d8%af%d9%87-%d8%b9%d8%b3%d9%84%db%8c/","16":"https://attari-online.com/product/%d8%b2%d8%b1%d8%af%da%86%d9%88%d8%a8%d9%87/","17":"https://attari-online.com/product/%d8%af%d8%a7%d8%b1%da%86%db%8c%d9%86-%d9%82%d9%84%d9%85/","18":"https://attari-online.com/product/%d9%82%d9%87%d9%88%d9%87-%d9%86%d8%a7%db%8c%d8%a7%d8%a8/","19":"https://attari-online.com/product/%d9%85%db%8c%d9%88%d9%87-%d8%b4%d9%88%d8%b1-%d8%b2%db%8c%d8%aa%d9%88%d9%86/","20":"https://attari-online.com/product/%d9%81%d9%84%d9%81%d9%84-%d8%b3%db%8c%d8%a7%d9%87/","21":"https://attari-online.com/product/%d8%b9%d8%b3%d9%84-%d9%87%d9%81%d8%aa-%d8%b3%d8%aa%d8%a7%d8%b1%d9%87-%d8%af%d8%a7%d9%86%d8%b4/","22":"https://attari-online.com/product/%d8%a2%d8%a8%d8%ba%d9%88%d8%b1%d9%87/","23":"https://attari-online.com/product/%d8%af%d8%a7%d8%b1%da%86%db%8c%d9%86-%d9%86%d8%b1%d9%85/","24":"https://attari-online.com/product/%d9%be%d8%a7%d8%b3%d8%aa%d8%a7-%d9%be%db%8c%da%86%db%8c/","25":"https://attari-online.com/product/%d9%be%d8%a7%d8%b3%d8%aa%d8%a7-%d8%b5%d8%af%d9%81%db%8c/","26":"https://attari-online.com/product/%d8%b9%d8%b3%d9%84-%d9%be%d9%86%d8%ac-%d8%b3%d8%aa%d8%a7%d8%b1%d9%87-%d8%af%d8%a7%d9%86%d8%b4/","27":"https://attari-online.com/product/%d8%b2%d8%b9%d9%81%d8%b1%d8%a7%d9%86-%d8%af%d8%ae%d8%aa%d8%b1-%d9%be%db%8c%da%86-%d9%84%d8%b9%db%8c%d8%a7%da%a9%d9%85%d9%86%d8%af%db%8c/","28":"https://attari-online.com/product/17772/","29":"https://attari-online.com/product/%d8%a8%d8%b1%d9%86%d8%ac%da%a9/","30":"https://attari-online.com/product/%d9%be%d9%88%d8%af%d8%b1-%d9%87%d9%81%d8%aa-%d8%ac%d9%88%d8%a7%d9%86%d9%87/","31":"https://attari-online.com/product/%d8%b3%d9%85%d8%a7%d9%82/","32":"https://attari-online.com/product/%d8%b3%d9%88%db%8c%d9%82-%da%a9%d8%a7%d9%85%d9%84-%d8%b5%d8%a8%d8%ad%d8%a7%d9%86%d9%87/","33":"https://attari-online.com/product/%da%af%d9%86%d8%af%d9%85%da%a9/","34":"https://attari-online.com/product/%d9%be%d8%a7%d8%b3%d8%aa%d8%a7-%d9%84%d9%88%d9%84%d9%87-%d8%a7%db%8c/","35":"https://attari-online.com/product/%d8%b2%db%8c%d8%b1%d9%87-%d8%b3%db%8c%d8%a7%d9%87/","36":"https://attari-online.com/product/%d8%a2%d8%a8%d9%84%db%8c%d9%85%d9%88/","37":"https://attari-online.com/product/%d8%b4%db%8c%d8%b1%d9%87-%d8%ae%d8%b1%d9%85%d8%a7/","38":"https://attari-online.com/product/%da%af%d9%84%d8%a7%d8%a8/","39":"https://attari-online.com/product/%d8%b9%d8%b1%d9%82-%d8%a8%d9%87%d8%a7%d8%b1%d9%86%d8%a7%d8%b1%d9%86%d8%ac-%d8%b3%d9%86%da%af%db%8c%d9%86/"};
const supplierPhotoPages={"PM-BD-001":"https://mhfooddistribution.com/product/cucumber-pickle-super-vijeh-630g/","PM-BD-002":"https://mhfooddistribution.com/product/mixed-vegetables-pickled-630g/","PM-TI-001":"https://limoomarket.ca/en/product/tiar-dried-vegi-dill-shevid-100g/","PM-TI-002":"https://limoomarket.ca/en/product/tiar-dried-mix-rice-polo-100g/","PM-NA-001":"https://www.dizin.ca/cookies/coconut-cookie-4-pcs-naderi/","PM-NA-002":"https://www.dizin.ca/food-items/snacks-nuts/cookies/special-traditional-cookies-4-pcs-naderi/"};
const photographedProducts=[
 {SKU:'PM-SA-003',Brand:'Saharkhiz','Title FA':'نبات چوبی زعفرانی','Title EN':'Saffron rock candy sticks','Title AR':'أعواد سكر نبات بالزعفران',Size:'20 sticks',Category:'Pantry',photo:'pm-saharkhiz-nabat-20.webp',photoWidth:840,photoHeight:630,credit:'Teardrops777',creditSource:'https://commons.wikimedia.org/wiki/File:Iranian_nabat.jpg',license:'https://creativecommons.org/licenses/by/4.0/',licenseLabel:'CC BY 4.0'},
 {SKU:'PM-AK-003',Brand:'Akhavan','Title FA':'سبزی خشک قورمه','Title EN':'Dried ghormeh sabzi herb mix','Title AR':'خلطة أعشاب قورمه سبزي مجففة',Size:'100 g',Category:'Pantry',photo:'pm-akhavan-ghormeh-100g.webp',photoWidth:760,photoHeight:760}
];
const photoUI={
 en:{only:'With package photo',missing:'Package photo pending',caption:'Actual package photo',viewSource:'View photo on source site',resized:'Resized',none:'No package photos yet for these filters.'},
 fa:{only:'دارای عکس بسته‌بندی',missing:'عکس بسته‌بندی هنوز آماده نیست',caption:'عکس واقعی بسته‌بندی',viewSource:'دیدن عکس در سایت منبع',resized:'با اندازهٔ کوچک‌شده',none:'با این فیلترها هنوز عکسی از بسته‌بندی نداریم.'},
 ar:{only:'مع صورة العبوة',missing:'صورة العبوة غير متوفرة بعد',caption:'صورة العبوة الفعلية',viewSource:'عرض الصورة على الموقع المصدر',resized:'تم تغيير الحجم',none:'لا توجد صور عبوات مطابقة لهذه الفلاتر بعد.'}
};
const viewProducts=[...photographedProducts,...sourcePicks,...catalogRows.filter(r=>r.Category!=='Pantry'||selectedPantry.has(r.SKU)),...requestProducts].map(r=>{
 const upstream=supplierPhotos[r.SKU]; const attariPage=r.sourcePick?attariProductPages[r.sourceOrdinal]:supplierPhotoPages[r.SKU];
 return {...r,Category:categoryFor(r.Category),...(upstream?{photo:upstream[0],photoSource:upstream[1],sourceOwner:upstream[2]}:{}),...(attariPage?{photoPage:attariPage}:{})};
});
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
 const matchingRows=viewProducts.filter(r=>(!by('catalog-photo-filter').checked||!!r.photo)&&(!by('brand').value||r.Brand===by('brand').value)&&(!category?(q||r.Category!=='Attari'||!r.research):category==='Pantry'?(r.Category==='Pantry'||selectedPantry.has(r.SKU)):r.Category===category)&&q.split(/\s+/).every(token=>normalize([r.SKU,r.Brand,r['Title FA'],r['Title EN'],r['Title AR'],r.Size,brandNames[r.Brand]||''].join(' ')).includes(token)));
 const mode=by('catalog-sort').value, stockOnly=by('catalog-stock').checked;
 const {rows,missing}=PMCatalogOrder.order(matchingRows,mode,stockOnly);
 const noteKey=stockOnly&&!rows.length?'noStock':missing?({best:'noBest',popular:'noPopular',newest:'noNewest'}[mode]):'';
 const note=by('catalog-order-note');note.textContent=noteKey?t(noteKey):'';note.hidden=!noteKey;
 by('results').replaceChildren();by('count').textContent=new Intl.NumberFormat(lang).format(rows.length)+t('items');
 if(!rows.length){if(!noteKey)append(by('results'),'p',by('catalog-photo-filter').checked?photoUI[lang].none:t('empty'));return}
 rows.forEach(r=>{
  const card=append(by('results'),'article','');card.className='box product-card';card.dataset.kind=r.Category;card.dataset.sku=r.SKU;
  if(r.photo){
   const fig=append(card,'figure','');fig.className='product-packshot';
   const img=append(fig,'img','');img.src=r.photo;img.alt=productLine(r);img.width=r.photoWidth||300;img.height=r.photoHeight||300;img.loading='lazy';img.decoding='async';if(r.photoSource)img.referrerPolicy='no-referrer';
   const caption=append(fig,'figcaption',photoUI[lang].caption);
   if(r.credit){caption.append(' · ');const src=append(caption,'a',r.credit);src.href=r.creditSource;caption.append(' · ');const licence=append(caption,'a',r.licenseLabel);licence.href=r.license;caption.append(' · '+photoUI[lang].resized);}
   if(r.photoSource){caption.append(' · ');const origin=append(caption,'a',r.sourceOwner);origin.href=r.photoSource;origin.target='_blank';origin.rel='noopener noreferrer';}
   img.addEventListener('error',()=>{img.remove();if(!r.photoSource)caption.textContent=photoUI[lang].missing;else if(caption.firstChild)caption.firstChild.textContent=photoUI[lang].viewSource;},{once:true});
  }else if(r.photoPage){const link=append(card,'a',photoUI[lang].viewSource);link.className='package-missing';link.href=r.photoPage;link.target='_blank';link.rel='noopener noreferrer';}
  else append(card,'p',photoUI[lang].missing).className='package-missing';

  append(card,'span',r.sourcePick?({fa:'منتخب از فهرست محبوبیت عطاری آنلاین · فقط استعلام',en:'Selected from source popularity list · inquiry only',ar:'مختار من قائمة الشعبية لدى المصدر · للاستفسار فقط'}[lang]):r.research?t('research'):r.Brand).className='tag';append(card,'h3',r['Title '+lang.toUpperCase()]);
  append(card,'p',[r.Size,t(r.Category)].filter(Boolean).join(' • ')).className='small';append(card,'p',t(PMCatalogOrder.available(r)?'inStock':'unconfirmed')).className='sub';
  if(PMBrandy.match({sku:r.SKU,name:productLine(r)})){const x=append(card,'aside','');x.className='brandy-rec';PMBrandy.render(x,{sku:r.SKU,name:productLine(r)},lang,{compact:true})}
  if(r.sourcePick)appendAttariReference(card,r);
  if(r.Source&&!r.indicativeCents){const a=append(card,'a',t('source'));a.href=r.Source;a.target='_blank';a.rel='noopener noreferrer';a.className='small';}
  const b=append(card,'button',t('ask'));b.type='button';b.onclick=()=>selectItem(r);
 });
}
function fillOptions(id,values,labels){const s=by(id),old=s.value;s.replaceChildren(new Option(t('all'),''),...values.map(x=>new Option(labels(x),x)));s.value=values.includes(old)?old:''}
function render(){
 PMlanguage.apply(lang);document.querySelectorAll('header a[href]').forEach(a=>a.href=PMlanguage.link(a.getAttribute('href'),lang));
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));by('lang').value=lang; by('save-request').textContent=PMshop.text(lang,'save');
 fillOptions('brand',[...new Set(viewProducts.map(x=>x.Brand).filter(Boolean))],x=>brandNames[x]&&lang!=='en'?brandNames[x]+' · '+x:x);
 fillOptions('cat',[...new Set(viewProducts.map(x=>x.Category))],t);
 const sort=by('catalog-sort'), currentSort=sort.value;sort.replaceChildren(...['featured','best','popular','newest'].map(key=>new Option(t(key),key)));sort.value=currentSort||'featured';
 if(current)by('product').value=productLine(current);
 by('catalog-photo-filter-label').textContent=photoUI[lang].only;filter();updatePhoto();showError(errorKey);updateBrandy();
}
by('catalog-photo-filter').onchange=filter;by('catalog-sort').onchange=filter;by('catalog-stock').onchange=filter;by('search').oninput=filter;by('brand').onchange=filter;by('cat').onchange=filter;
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

if(new URLSearchParams(location.search).get('photos')==='1'){by('catalog-photo-filter').checked=true;filter()}
