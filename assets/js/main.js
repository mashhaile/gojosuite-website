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

  // Sign in: the header button opens a small window with two choices:
  // clients sign in; new visitors book a demo by WhatsApp or email.
  // Browsers without <dialog> simply follow the link to the app.
  // data-signin="" or "ngo": GojoSuite NGO; "school": GojoSuite School;
  // "all" (home page): a sign-in button for each app.
  var APPS = {
    ngo: { name: 'GojoSuite NGO', url: 'https://ngo.gojosuite.com', pitch: 'with your own programs in mind' },
    school: { name: 'GojoSuite School', url: 'https://school.gojosuite.com', pitch: 'with your own classes and fees in mind' }
  };
  var dialogs = {};
  var dialog = null;

  function buildDialog(which) {
    var app = APPS[which] || APPS.ngo;
    var all = which === 'all';
    var title = all ? 'GojoSuite' : app.name;
    var WHATSAPP = 'https://wa.me/251913306128?text=' + encodeURIComponent("Hello Gojo Technology, I'd like a demo of " + title + '.');
    var EMAIL = 'mailto:info@gojotechnology.com?subject=' + encodeURIComponent(title + ' demo');
    var signIn = all
      ? '<div class="btn-row"><a class="btn btn-dark" href="' + APPS.ngo.url + '">GojoSuite NGO →</a><a class="btn btn-dark" href="' + APPS.school.url + '">GojoSuite School →</a></div>'
      : '<a class="btn btn-dark" href="' + app.url + '">Sign in →</a>';
    dialog = document.createElement('dialog');
    dialog.className = 'signin-dialog';
    dialog.setAttribute('aria-labelledby', 'signin-title');
    dialog.innerHTML =
      '<button type="button" class="dialog-close" aria-label="Close">×</button>' +
      '<h3 id="signin-title">' + title + '</h3>' +
      '<div class="dialog-option">' +
        '<h4>Already a client?</h4>' +
        '<p>Sign in with the account your organization gave you.</p>' +
        signIn +
      '</div>' +
      '<div class="dialog-option">' +
        '<h4>New to GojoSuite?</h4>' +
        '<p>Book a demo. We\'ll show you ' + (all ? 'GojoSuite' : app.name + ' ' + app.pitch) + '.</p>' +
        '<div class="btn-row">' +
          '<a class="btn btn-whatsapp" href="' + WHATSAPP + '" target="_blank" rel="noopener">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>' +
            'WhatsApp</a>' +
          '<a class="btn btn-gold" href="' + EMAIL + '">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>' +
            'Email us</a>' +
        '</div>' +
      '</div>';
    document.body.appendChild(dialog);
    var box = dialog;
    box.querySelector('.dialog-close').addEventListener('click', function () { box.close(); });
    // A click on the dark backdrop (outside the box) closes it.
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
    return box;
  }

  if (window.HTMLDialogElement) {
    document.querySelectorAll('[data-signin]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var which = a.dataset.signin || 'ngo';
        if (!dialogs[which]) dialogs[which] = buildDialog(which);
        dialogs[which].showModal();
      });
    });
  }

  // Role videos (NGO page): a tab per role switches the one player.
  var roleVideo = document.getElementById('role-video');
  var roleDesc = document.getElementById('role-desc');
  if (roleVideo) {
    var tabs = document.querySelectorAll('.role-tabs [data-role]');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
        var role = tab.dataset.role;
        roleVideo.pause();
        roleVideo.poster = '../assets/img/role-' + role + '.jpg';
        roleVideo.src = '../assets/video/role-' + role + '.mp4';
        roleVideo.setAttribute('aria-label', 'GojoSuite NGO for ' + tab.textContent.toLowerCase());
        if (roleDesc) roleDesc.textContent = tab.dataset.desc;
        roleVideo.play().catch(function () {});
      });
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
