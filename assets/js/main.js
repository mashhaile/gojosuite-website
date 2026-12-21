/* GojoSuite site: language switch (English / Amharic) and mobile menu.
   Every translatable element carries its Amharic text in data-am. */
(function () {
  var KEY = 'gojosuite-lang';

  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function load() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-am]').forEach(function (el) {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === 'am' ? el.dataset.am : el.dataset.en;
    });
    document.querySelectorAll('[data-am-title]').forEach(function (el) {
      if (el.dataset.enTitle === undefined) el.dataset.enTitle = el.getAttribute('title') || '';
      el.setAttribute('title', lang === 'am' ? el.dataset.amTitle : el.dataset.enTitle);
    });
    var t = document.querySelector('meta[name="title-am"]');
    if (t) {
      if (!document.body.dataset.enDocTitle) document.body.dataset.enDocTitle = document.title;
      document.title = lang === 'am' ? t.content : document.body.dataset.enDocTitle;
    }
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });
  }

  document.querySelectorAll('.lang-switch button').forEach(function (b) {
    b.addEventListener('click', function () { apply(b.dataset.lang); store(b.dataset.lang); });
  });

  // Amharic is switched off for now: the switch is hidden and every visit shows English.
  // To turn it back on, restore the .lang-switch block in each page and the lines below.
  // var params = new URLSearchParams(location.search);
  // var start = params.get('lang') || load() || 'en';
  // if (start === 'am') apply('am');

  var btn = document.querySelector('.menu-btn');
  var links = document.querySelector('.nav-links');
  if (btn && links) {
    btn.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
