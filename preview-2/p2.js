(function () {
  var root = document.documentElement;

  /* theme */
  var themeBtn = document.getElementById('themeBtn');
  function paintTheme() {
    var dark = root.dataset.theme === 'dark';
    if (themeBtn) {
      themeBtn.textContent = dark ? '☀️' : '🌙';
      themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      themeBtn.setAttribute('aria-label', dark ? 'लाइट मोड पर जाएँ' : 'डार्क मोड पर जाएँ');
    }
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('p2-theme', root.dataset.theme); } catch (e) {}
      paintTheme();
    });
  }
  paintTheme();

  /* font size */
  var sizes = [15, 16, 17, 18, 19, 20, 21];
  function applyFs(px) {
    px = Math.min(21, Math.max(15, px));
    root.style.setProperty('--base', px + 'px');
    try { localStorage.setItem('p2-fs', px); } catch (e) {}
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-fs]');
    if (!b) return;
    ev.preventDefault();
    var cur = parseInt(getComputedStyle(root).getPropertyValue('--base'), 10) || 17;
    var idx = sizes.indexOf(cur);
    if (idx < 0) idx = 2;
    idx += Number(b.getAttribute('data-fs'));
    idx = Math.min(sizes.length - 1, Math.max(0, idx));
    applyFs(sizes[idx]);
  });

  /* language */
  var NAV_EN = {
    'होम': 'Home', 'अध्ययन सामग्री': 'Study Materials', 'डिजिटल लाइब्रेरी': 'Digital Library',
    'सरकारी नौकरी': 'Government Jobs', 'परीक्षा': 'Exams', 'मॉक टेस्ट': 'Mock Tests',
    'स्कॉलरशिप': 'Scholarships', 'स्टूडेंट ज़ोन': 'Student Zone', 'हमारे बारे में': 'About', 'संपर्क': 'Contact'
  };
  var nodes = [];
  document.querySelectorAll('.i18n').forEach(function (el) {
    nodes.push({ el: el, hi: el.innerHTML, en: el.getAttribute('data-en') || el.innerHTML });
  });
  function applyLang(lang) {
    nodes.forEach(function (n) { n.el.innerHTML = lang === 'en' ? n.en : n.hi; });
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-lang') === lang);
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    document.querySelectorAll('.nav-list a, .nav-list .nav-soon').forEach(function (a) {
      var txt = a.childNodes[0];
      if (!txt || txt.nodeType !== 3) return;
      if (!a.dataset.hi) a.dataset.hi = txt.nodeValue;
      txt.nodeValue = lang === 'en' ? (NAV_EN[a.dataset.hi.trim()] || a.dataset.hi) : a.dataset.hi;
    });
    root.lang = lang;
    try { localStorage.setItem('p2-lang', lang); } catch (e) {}
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-lang]');
    if (!b) return;
    ev.preventDefault();
    applyLang(b.getAttribute('data-lang'));
  });
  applyLang(root.lang === 'en' ? 'en' : 'hi');

  /* mobile nav */
  var navBtn = document.getElementById('navBtn'), nav = document.getElementById('mainnav');
  if (navBtn && nav) {
    navBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* "coming soon" toast */
  var toast = document.getElementById('toast'), timer;
  var MSG = {
    login: 'लॉगिन और रजिस्टर अगले चरण में आएगा — अभी साइट बिना लॉगिन चलती है।',
    mock: 'मॉक टेस्ट अभी नहीं है — बन रहा है।',
    scholar: 'स्कॉलरशिप हिस्सा अभी नहीं है — बन रहा है।',
    zone: 'स्टूडेंट ज़ोन अभी नहीं है — बन रहा है।',
    about: 'हमारे बारे में पेज अभी नहीं है — बन रहा है।'
  };
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('show'); }, 4200);
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-soon]');
    if (!b) return;
    ev.preventDefault();
    showToast(MSG[b.getAttribute('data-soon')] || 'जल्द आ रहा है।');
  });

  /* page search */
  var index = [];
  document.querySelectorAll('main a[href]').forEach(function (a) {
    var card = a.closest('.card, li') || a;
    var title = (a.querySelector('h3') || card).textContent.replace(/\s+/g, ' ').trim();
    if (title) index.push({ title: title, href: a.getAttribute('href'), el: card });
  });
  var results = document.getElementById('results');
  function runSearch(q) {
    if (!results) return;
    q = (q || '').trim().toLowerCase();
    if (!q) { results.hidden = true; results.innerHTML = ''; return; }
    var hits = index.filter(function (r) { return r.title.toLowerCase().indexOf(q) > -1; }).slice(0, 6);
    results.innerHTML = '';
    if (!hits.length) {
      var li = document.createElement('li');
      li.textContent = 'इस पेज पर कुछ नहीं मिला। पूरी साइट की खोज अगले चरण में आएगी।';
      results.appendChild(li);
    } else {
      hits.forEach(function (h) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = h.href;
        a.textContent = h.title;
        li.appendChild(a);
        results.appendChild(li);
      });
    }
    results.hidden = false;
  }
  ['q', 'q2'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', function () { runSearch(el.value); });
  });
})();
