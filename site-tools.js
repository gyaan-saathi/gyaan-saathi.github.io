/* Gyaan Saathi shared page tools: बड़ा अक्षर (text size) + हिंदी/English.
   Both choices are remembered in localStorage and applied on every page.

   The language switch is deliberately partial and says so: it changes the
   menu, headings, section names, buttons and filter labels that we have a
   translation for. Everything else stays in Hindi and keeps lang="hi". */
(function () {
  'use strict';

  var TS_KEY = 'gs_textsize';
  var LANG_KEY = 'gs_lang';
  var root = document.documentElement;

  /* Pages that exist in both languages. The switch goes to the other
     language's page when one exists; otherwise it only translates the
     words we have a translation for. */
  var EN_OF = {
    '/': '/en/',
    '/index.html': '/en/index.html',
    '/updates.html': '/en/updates.html',
    '/updates-2026-12-19.html': '/en/updates-2026-12-19.html',
    '/updates-2026-12-18.html': '/en/updates-2026-12-18.html',
    '/news.html': '/en/news.html',
    '/library/': '/en/library/',
    '/library/index.html': '/en/library/',
    '/study/': '/en/study/',
    '/study/ba/': '/en/study/ba/',
    '/study/bcom/': '/en/study/bcom/',
    '/study/bsc/': '/en/study/bsc/',
    '/study/bsc-biochemistry/': '/en/study/bsc-biochemistry/',
    '/study/general/': '/en/study/general/',
    '/study/ma/': '/en/study/ma/',
    '/study/ma-english/': '/en/study/ma-english/',
    '/study/ma-hindi/': '/en/study/ma-hindi/',
    '/study/ma-history/': '/en/study/ma-history/',
    '/study/ma-sanskrit/': '/en/study/ma-sanskrit/',
    '/study/mcom/': '/en/study/mcom/',
    '/study/msc/': '/en/study/msc/',
    '/study/msc-physics/': '/en/study/msc-physics/',
    '/ebooks.html': '/en/ebooks.html',
    '/papers/': '/en/papers/',
    '/papers/ba': '/en/papers/ba',
    '/papers/ba/': '/en/papers/ba/',
    '/papers/ma': '/en/papers/ma',
    '/papers/ma/': '/en/papers/ma/',
    '/papers/bcom': '/en/papers/bcom',
    '/papers/bcom/': '/en/papers/bcom/',
    '/papers/bsc': '/en/papers/bsc',
    '/papers/bsc/': '/en/papers/bsc/',
    '/papers/mcom': '/en/papers/mcom',
    '/papers/mcom/': '/en/papers/mcom/',
    '/papers/msc': '/en/papers/msc',
    '/papers/msc/': '/en/papers/msc/',
    '/news-2026-12-19.html': '/en/news-2026-12-19.html',
    '/news-2026-12-18.html': '/en/news-2026-12-18.html'
  };
  var HI_OF = {
    '/en/library/': '/library/',
    '/en/library/index.html': '/library/',
    '/en': '/',
    '/en/index.html': '/index.html',
    '/en/updates.html': '/updates.html',
    '/en/updates-2026-12-19.html': '/updates-2026-12-19.html',
    '/en/updates-2026-12-18.html': '/updates-2026-12-18.html',
    '/en/news.html': '/news.html',
    '/en/study/': '/study/',
    '/en/study/ba/': '/study/ba/',
    '/en/study/bcom/': '/study/bcom/',
    '/en/study/bsc/': '/study/bsc/',
    '/en/study/bsc-biochemistry/': '/study/bsc-biochemistry/',
    '/en/study/general/': '/study/general/',
    '/en/study/ma/': '/study/ma/',
    '/en/study/ma-english/': '/study/ma-english/',
    '/en/study/ma-hindi/': '/study/ma-hindi/',
    '/en/study/ma-history/': '/study/ma-history/',
    '/en/study/ma-sanskrit/': '/study/ma-sanskrit/',
    '/en/study/mcom/': '/study/mcom/',
    '/en/study/msc/': '/study/msc/',
    '/en/study/msc-physics/': '/study/msc-physics/',
    '/en/ebooks.html': '/ebooks.html',
    '/en/papers/': '/papers/',
    '/en/papers/ba': '/papers/ba',
    '/en/papers/ba/': '/papers/ba/',
    '/en/papers/ma': '/papers/ma',
    '/en/papers/ma/': '/papers/ma/',
    '/en/papers/bcom': '/papers/bcom',
    '/en/papers/bcom/': '/papers/bcom/',
    '/en/papers/bsc': '/papers/bsc',
    '/en/papers/bsc/': '/papers/bsc/',
    '/en/papers/mcom': '/papers/mcom',
    '/en/papers/mcom/': '/papers/mcom/',
    '/en/papers/msc': '/papers/msc',
    '/en/papers/msc/': '/papers/msc/',
    '/en/news-2026-12-19.html': '/news-2026-12-19.html',
    '/en/news-2026-12-18.html': '/news-2026-12-18.html'
  };
  /* look a path up with and without its trailing slash */
  function pick(map, path) {
    if (map[path]) return map[path];
    var alt = path.charAt(path.length - 1) === '/' ? path.slice(0, -1) : path + '/';
    return map[alt] || '';
  }
  function here() {
    var p = location.pathname || '/';
    if (p.length > 1 && p.charAt(p.length - 1) === '/') p = p.slice(0, -1);
    return p || '/';
  }

  /* ---------- remembered choices ---------- */
  function readTs() {
    try { var v = localStorage.getItem(TS_KEY); return (v === '2' || v === '3') ? v : '1'; }
    catch (e) { return '1'; }
  }
  function readLang() {
    try { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'hi'; }
    catch (e) { return 'hi'; }
  }

  var currentTs = readTs();
  var currentLang = readLang();

  function applyTs() {
    if (currentTs === '1') root.removeAttribute('data-ts');
    else root.setAttribute('data-ts', currentTs);
    var b = document.querySelectorAll('[data-gs-ts]');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', String(b[i].getAttribute('data-gs-ts') === currentTs));
  }

  /* ---------- language ---------- */
  var WORDS = {
    'अध्ययन लाइब्रेरी': 'Study library',
    'अध्ययन सामग्री': 'Study material',
    'नौकरी': 'Jobs',
    'छात्र अपडेट + audio': 'Student updates + audio',
    'छात्र अपडेट': 'Student updates',
    'दैनिक समाचार + audio': 'Daily news + audio',
    'दैनिक समाचार': 'Daily news',
    'परीक्षा Current Affairs': 'Exam current affairs',
    'मुफ़्त ई-बुक्स': 'Free e-books',
    'परीक्षा केंद्र': 'Exam hub',
    'पुराने प्रश्नपत्र': 'Past papers',
    'समय-सीमा': 'Deadlines',
    'समय-सीमा बोर्ड': 'Deadline board',
    'आज खुली आखिरी तारीखें': 'Open deadlines',
    'बंद हो चुके': 'Closed',
    'आखिरी तारीखें': 'Last dates',
    'सीखें · समझें · आगे बढ़ें': 'Learn · understand · move ahead',
    'क्या खोज रहे हैं?': 'What are you looking for?',
    'विषय': 'Topic',
    'क्षेत्र': 'Area',
    'सभी विषय': 'All topics',
    'सभी क्षेत्र': 'All areas',
    'पढ़ें': 'Read',
    'खोलें': 'Open',
    'खोजें': 'Search',
    'डाउनलोड करें': 'Download',
    'Audio डाउनलोड करें': 'Download audio',
    'और देखें': 'See more',
    'पद': 'Post',
    'संख्या': 'Posts',
    'योग्यता': 'Qualification',
    'फ़ीस': 'Fee',
    'आवेदन': 'How to apply',
    'official notice': 'official notice',
    'official notice से verify किया': 'verified against the official notice',
    'आखिरी जाँच: 19 दिसंबर 2026': 'Last checked: 19 December 2026',
    'Created by Meera': 'Created by Meera',
    'संपर्क': 'Contact',
    'गोपनीयता और उपयोग': 'Privacy and use',
    'मुफ़्त · बिना LOGIN': 'Free · no login'
  };

  var SEL = 'nav.topnav a, nav[aria-label] a, h1, h2, h3, .eyebrow, .btn, button, label, option, dt, th, .gs-word';

  function setEnglish() {
    var els = document.querySelectorAll(SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.hasAttribute('data-gs-ts')) continue;          /* size buttons keep their own labels */
      var key = (el.textContent || '').trim();
      if (!key) continue;
      if (!el.hasAttribute('data-gs-orig')) el.setAttribute('data-gs-orig', key);
      var orig = el.getAttribute('data-gs-orig');
      var en = WORDS[orig];
      if (en) {
        el.textContent = en;
        el.setAttribute('lang', 'en');
      } else {
        el.setAttribute('lang', 'hi');
      }
    }
    document.querySelectorAll('nav.topnav').forEach(function (nav) {
      if (nav.getAttribute('aria-label')) nav.setAttribute('data-gs-aria', nav.getAttribute('aria-label'));
      nav.setAttribute('aria-label', 'Main navigation');
    });
    showNotice(true);
  }

  function setHindi() {
    var els = document.querySelectorAll('[data-gs-orig]');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = els[i].getAttribute('data-gs-orig');
      els[i].removeAttribute('lang');
    }
    document.querySelectorAll('nav.topnav').forEach(function (nav) {
      if (nav.getAttribute('data-gs-aria')) nav.setAttribute('aria-label', nav.getAttribute('data-gs-aria'));
    });
    showNotice(false);
  }

  /* honest line shown while English is on: one slim row, dismissible, once */
  function showNotice(on) {
    var id = 'gs-lang-note';
    var el = document.getElementById(id);
    if (!on) { if (el) el.remove(); return; }
    if (el || !document.body) return;
    var off = false;
    try { off = localStorage.getItem('gs_note_off') === '1'; } catch (e) {}
    if (off) return;
    el = document.createElement('div');
    el.id = id;
    el.setAttribute('lang', 'en');
    el.setAttribute('style', 'display:flex;align-items:center;gap:.5rem;margin:0;' +
      'padding:.3rem .5rem .3rem .75rem;background:#eef1fb;color:#1f2f6e;' +
      'font-size:.75rem;line-height:1.25;font-weight:600;border-bottom:1px solid #d9dbe3');
    var txt = document.createElement('span');
    txt.setAttribute('style', 'flex:1 1 auto;min-width:0;display:-webkit-box;' +
      '-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden');
    txt.textContent = 'English mode: menu and buttons only. Study material stays Hindi.';
    var x = document.createElement('button');
    x.type = 'button';
    x.textContent = '\u2715';
    x.title = 'English mode ki yeh suchna band karein';
    x.setAttribute('aria-label', 'English mode ki yeh suchna band karein');
    x.setAttribute('style', 'flex:0 0 auto;border:0;background:transparent;color:#1f2f6e;' +
      'font:inherit;font-size:.875rem;line-height:1;padding:.25rem .4rem;cursor:pointer;border-radius:.375rem');
    x.addEventListener('click', function () {
      try { localStorage.setItem('gs_note_off', '1'); } catch (e) {}
      el.remove();
    });
    el.appendChild(txt);
    el.appendChild(x);
    document.body.insertBefore(el, document.body.firstChild);
  }

  function applyLang() {
    /* the page stays a Hindi page; translated pieces carry lang="en" */
    root.lang = 'hi';
    root.setAttribute('data-lang', currentLang);
    if (currentLang === 'en') setEnglish();
    else setHindi();
    var b = document.querySelectorAll('[data-gs-lang]');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', String(b[i].getAttribute('data-gs-lang') === currentLang));
  }

  /* ---------- controls ---------- */
  function btn(attrs, text, title) {
    var b = document.createElement('button');
    b.type = 'button';
    for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) b.setAttribute(k, attrs[k]);
    b.textContent = text;
    b.title = title;
    b.setAttribute('aria-label', title);
    return b;
  }

  function build() {
    var wrap = document.createElement('span');
    wrap.className = 'gs-tools';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'भाषा और अक्षर का आकार');

    var noLang = document.body && document.body.hasAttribute('data-nolang');
    var lang = document.createElement('span');
    lang.className = 'gs-seg gs-lang';
    lang.setAttribute('role', 'group');
    lang.setAttribute('aria-label', 'भाषा');
    if (noLang) {
      /* English page: one button that opens the Hindi page */
      lang.appendChild(btn({ 'data-gs-lang': 'hi', 'data-gs-go': 'hi', 'aria-pressed': 'false' }, 'हिंदी', 'हिंदी में देखें'));
    } else {
      lang.appendChild(btn({ 'data-gs-lang': 'hi', 'aria-pressed': 'true' }, 'हिंदी', 'हिंदी में देखें'));
      lang.appendChild(btn({ 'data-gs-lang': 'en', 'aria-pressed': 'false' }, 'English', 'Show in English'));
    }
    wrap.appendChild(lang);

    var size = document.createElement('span');
    size.className = 'gs-seg gs-tsize';
    size.setAttribute('role', 'group');
    size.setAttribute('aria-label', 'अक्षर का आकार');
    size.appendChild(btn({ 'data-gs-ts': '1', 'aria-pressed': 'true' }, 'अ−', 'छोटा अक्षर'));
    size.appendChild(btn({ 'data-gs-ts': '2', 'aria-pressed': 'false' }, 'अ', 'सामान्य अक्षर'));
    size.appendChild(btn({ 'data-gs-ts': '3', 'aria-pressed': 'false' }, 'अ+', 'बड़ा अक्षर'));
    wrap.appendChild(size);

    wrap.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var l = t.closest('button[data-gs-lang]');
      if (l) {
        var want = l.getAttribute('data-gs-lang');
        var path = here();
        var en = pick(EN_OF, path), hi = pick(HI_OF, path);
        if (want === 'en' && en) {
          try { localStorage.setItem(LANG_KEY, 'en'); } catch (e) {}
          location.href = en;
          return;
        }
        if (want === 'hi' && hi) {
          try { localStorage.setItem(LANG_KEY, 'hi'); } catch (e) {}
          location.href = hi;
          return;
        }
        currentLang = want;
        try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) {}
        applyLang();
        return;
      }
      var s = t.closest('button[data-gs-ts]');
      if (s) {
        currentTs = s.getAttribute('data-gs-ts');
        try { localStorage.setItem(TS_KEY, currentTs); } catch (e) {}
        applyTs();
      }
    });
    return wrap;
  }

  function mount() {
    var navs = document.querySelectorAll('nav.topnav');
    var nav = null;
    for (var i = 0; i < navs.length; i++) {
      if (navs[i].className.indexOf('module-nav') === -1) { nav = navs[i]; break; }
    }
    var control = build();
    if (nav) {
      var ul = nav.querySelector('ul');
      if (ul) {
        var li = document.createElement('li');
        li.className = 'gs-tools-item';
        li.appendChild(control);
        ul.insertBefore(li, ul.firstChild);
      } else {
        nav.insertBefore(control, nav.firstChild);
      }
    } else {
      control.className += ' gs-float';
      document.body.appendChild(control);
    }
    applyTs();
    var isEnPage = !!(document.body && document.body.hasAttribute('data-nolang'));
    if (!isEnPage && currentLang === 'en') {
      var twin = pick(EN_OF, here());
      if (twin) { location.replace(twin + location.search + location.hash); return; }
    }
    if (!isEnPage) applyLang();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
