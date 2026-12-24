'use strict';
(() => {
  const copy = {
    fa: {title:'سه خانه، یک سبد',description:'هر خانه به اندازهٔ نیازش درخواست می‌دهد. ما درخواست‌ها را برای قیمت گروهی جمع می‌کنیم.',cta:'درخواست خرید گروهی',replay:'پخش دوباره'},
    en: {title:'Three homes, one basket',description:'Each household asks for what it needs. We combine requests to negotiate a group price.',cta:'Request a group buy',replay:'Replay'},
    ar: {title:'ثلاثة منازل، سلة واحدة',description:'تطلب كل أسرة ما تحتاج إليه، ونجمع الطلبات للتفاوض على سعر جماعي.',cta:'اطلب الشراء الجماعي',replay:'إعادة العرض'}
  };
  const sync = () => {
    const words = copy[document.documentElement.lang] || copy.fa;
    document.querySelectorAll('[data-film]').forEach(el => { el.textContent = words[el.dataset.film]; });
  };
  document.addEventListener('persimart-language', sync);
  sync();
  const stage = document.getElementById('pm-stage');
  const replay = document.getElementById('pm-replay');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const preference = () => { replay.hidden = reduce.matches; };
  preference();
  reduce.addEventListener?.('change', preference);
  replay.addEventListener('click', () => {
    if (reduce.matches) return;
    stage.classList.remove('playing');
    void stage.offsetWidth;
    stage.classList.add('playing');
  });
})();
