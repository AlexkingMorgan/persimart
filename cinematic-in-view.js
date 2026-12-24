'use strict';
(() => {
  const copy = {
    fa: {title:'سه خانه، یک سبد',description:'هر خانه به اندازهٔ نیازش درخواست می‌دهد. ما درخواست‌ها را برای قیمت گروهی جمع می‌کنیم.',cta:'درخواست خرید گروهی',play:'پخش موشن',replay:'پخش دوباره'},
    en: {title:'Three homes, one basket',description:'Each household asks for what it needs. We combine requests to negotiate a group price.',cta:'Request a group buy',play:'Play animation',replay:'Replay animation'},
    ar: {title:'ثلاثة منازل، سلة واحدة',description:'تطلب كل أسرة ما تحتاج إليه، ونجمع الطلبات للتفاوض على سعر جماعي.',cta:'اطلب الشراء الجماعي',play:'تشغيل العرض',replay:'إعادة العرض'}
  };
  const stage = document.getElementById('pm-stage');
  const replay = document.getElementById('pm-replay');
  if (!stage || !replay) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let played = false, observer;
  const sync = () => {
    const words = copy[document.documentElement.lang] || copy.en;
    document.querySelectorAll('[data-film]').forEach(el => { el.textContent = words[el.dataset.film]; });
    replay.textContent = words[played ? 'replay' : 'play'];
  };
  const play = () => {
    if (reduce.matches) return;
    observer?.disconnect();
    stage.classList.remove('playing');
    void stage.offsetWidth;
    stage.classList.add('playing');
    played = true;
    sync();
  };
  const preference = () => {
    replay.hidden = reduce.matches;
    observer?.disconnect();
    if (reduce.matches) { stage.classList.remove('playing'); played = false; sync(); return; }
    if (played) return;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        if (entries.some(e => e.isIntersecting && e.intersectionRatio >= .35)) play();
      },{threshold:.35});
      observer.observe(stage);
    }
  };
  document.addEventListener('persimart-language', sync);
  replay.addEventListener('click', play);
  reduce.addEventListener?.('change', preference);
  sync();
  preference();
})();
