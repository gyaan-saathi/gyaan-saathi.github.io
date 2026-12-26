/* Gyaan Saathi home page: search, filters and the in-page PDF reader.
   Catalogue text comes from gs-data.js, course and topic labels from gs-config.js,
   so this page and the older dashboard can never disagree about the material. */
(function () {
  function rootPath(p){ return /^(https?:)?\//.test(p) ? p : '/' + p; }
  'use strict';

  /* Chrome strings follow the page language; catalogue text stays as written. */
  var EN = /^en/i.test(document.documentElement.getAttribute('lang') || 'hi') ||
    (function () { try { return localStorage.getItem('gs_lang') === 'en'; } catch (e) { return false; } })();
  function T(hi, en) { return EN ? en : hi; }

  var ITEMS = window.GS_ITEMS || {};
  var COURSES = window.GS_COURSES || {};
  var RULES = window.GS_TOPIC_RULES || [];
  var PAGE = 12;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---- catalogue records: one entry per PDF, same labels as the old dashboard ---- */
  var records = [];
  Object.keys(ITEMS).forEach(function (group) {
    ITEMS[group].forEach(function (it) {
      var course = group === 'list-ma' ? 'ma1' : group === 'list-ba' ? 'ba1'
        : group === 'list-ebook' ? 'books' : group === 'list-jobs' ? 'jobs'
        : ((it.file.match(/^(ba[123]|ma[234]|maeng1|baeng1|baeng2|mahindi[12])-/) || [])[1] || 'maps');
      if (it.file.indexOf('ma3-ma4-') === 0) course = 'maps';
      if (group === 'list-guide-ma-sanskrit') course = 'ma' + it.sem;
      if (it.course) course = it.course;

      var paper = '';
      var p = it.file.match(/-paper(\d+)-/), dse = it.file.match(/-dse(\d)-/);
      if (p) paper = 'पेपर ' + p[1];
      else if (dse) paper = 'DSE ' + dse[1];
      else if (/group-a-(gitadarshana|isha|katha|gita)/.test(it.file)) paper = 'DSE 1';
      else if (/group-a-(kavya|kirata)/.test(it.file)) paper = 'DSE 2';
      else if (/group-b-sahityashastriya/.test(it.file)) paper = 'DSE 3';
      else if (/group-b-rupaka/.test(it.file)) paper = 'DSE 4';
      else if (group === 'list-ma' && it.n >= 2 && it.n <= 5) paper = 'पेपर ' + (it.n - 1);
      else if (group === 'list-ba' && it.n >= 8 && it.n <= 10) paper = 'पेपर ' + (it.n - 7);
      else if (group === 'list-ba' && it.n >= 12 && it.n <= 14) paper = 'पेपर ' + (it.n - 11);
      else if (course === 'ba2' && /raghuvamsa/.test(it.file)) paper = 'पेपर 2';
      else if (course === 'ba2') paper = 'पेपर 1';
      else if (course === 'ba3' && /uttararamac|chandas8|alankara9/.test(it.file)) paper = 'DSE 2';
      if (course === 'maeng1' && /-cc11-/.test(it.file)) paper = 'CC-11 Poetry';
      if (course === 'maeng1' && /-cc12-/.test(it.file)) paper = 'CC-12 Drama';
      if (course === 'baeng1') paper = 'Major I: Study of Drama';
      if (course === 'baeng2') paper = 'Major 2: Study of Poetry';
      if (course === 'mahindi2') paper = /-paper4-/.test(it.file) ? 'पेपर 4: प्रयोजनमूलक हिंदी' : /-paper3-/.test(it.file) ? 'पेपर 3: हिंदी कथेतर गद्य साहित्य' : /-paper2-/.test(it.file) ? 'पेपर 2: आधुनिक काव्य' : 'पेपर 1: भारतीय साहित्यशास्त्र';
      if (course === 'mahindi1') paper = /-paper4-/.test(it.file) ? 'पेपर 4: हिंदी भाषा एवं भाषा विज्ञान' : /-paper3-/.test(it.file) ? 'पेपर 3: कथा साहित्य' : /-paper2-/.test(it.file) ? 'पेपर 2: प्राचीन एवं मध्यकालीन काव्य' : 'पेपर 1: हिंदी साहित्य का इतिहास';
      if (!paper) paper = 'संयुक्त / सामान्य';

      if (it.paper) paper = it.paper;
      var rule = RULES.find(function (r) { return new RegExp(r[0]).test(it.file); });
      var topic = it.topic || (rule ? rule[1] : course === 'books' ? 'पुस्तक-सारांश' : course === 'jobs' ? 'भर्ती-संग्रह' : 'अन्य अध्ययन-पाठ');

      var sentence = (it.detail || '').split('।')[0].trim();
      var preview = sentence ? sentence + '।' : (it.detail || '');

      records.push({
        it: it,
        course: course,
        paper: paper,
        topic: topic,
        courseName: COURSES[course] || 'अन्य सामग्री',
        tags: (COURSES[course] || 'अन्य सामग्री') + ' · ' + paper + ' · ' + topic,
        preview: preview,
        search: (it.n + ' ' + it.title + ' ' + it.detail + ' ' + it.meta + ' ' + it.file + ' ' + (COURSES[course] || '') + ' ' + course + ' ' + paper + ' ' + topic).toLowerCase().normalize('NFKC')
      });
    });
  });

  var PROGS = window.GS_PROGRAMMES || [];
  var PROG_OF = {}, YEAR_OF = {};
  PROGS.forEach(function (p) {
    (p.courses || []).forEach(function (c) { PROG_OF[c] = p.key; });
    (p.years || []).forEach(function (y) {
      (y.courses || []).forEach(function (c) { YEAR_OF[c] = y.label; });
    });
  });
  records.forEach(function (r) { r.prog = PROG_OF[r.course] || ''; r.year = YEAR_OF[r.course] || ''; });

  /* A pending item (withheld, e.g. a unit whose syllabus document is missing) is shown
     first inside its own course, so a student sees the gap before the finished guides.
     Every other item keeps its existing order. */
  records.sort(function (a, b) {
    if (a.course !== b.course) { return 0; }
    return (b.it.withheld ? 1 : 0) - (a.it.withheld ? 1 : 0);
  });

  var total = records.length;
  var state = { q: '', course: '', paper: '', topic: '', format: '', shown: PAGE, prog: '', year: '' };

  var $ = function (id) { return document.getElementById(id); };
  var cards = $('cards'), statusEl = $('status'), emptyEl = $('empty'), moreBtn = $('more');
  var qEl = $('q'), courseEl = $('f-course'), paperEl = $('f-paper'), topicEl = $('f-topic'), formatEl = $('f-format');
  var countEl = $('lib-count');

  if (countEl) countEl.textContent = String(total);

  /* Nothing to list: no empty sections, one short line instead. */
  if (!total) {
    var note = document.querySelector('#library .section-note');
    if (note) note.textContent = T('लाइब्रेरी अभी खाली है। सामग्री जल्द जुड़ेगी — पेज रीफ़्रेश करके देखें।', 'The library is empty right now. Material is added soon — refresh the page to check.');
    ['search-form', 'tiles', 'filter-toggle', 'filters', 'more'].forEach(function (id) {
      var n = $(id);
      if (n) n.hidden = true;
    });
    cards.hidden = true;
    statusEl.textContent = '';
    return;
  }

  /* Three page shapes share this file: the home page (programme tiles only),
     a course page (year tiles + that programme's material) and the library
     page (the full searchable dashboard). */
  var libEl = $('library');
  var MODE = (libEl && libEl.dataset && libEl.dataset.mode) || 'library';
  var PROG_KEY = (libEl && libEl.dataset && libEl.dataset.prog) || '';

  if (MODE === 'home') {
    /* Old links (/?course=…, /?q=…, /#gs-resource-N) belong to the library page. */
    var legacyParams = new URLSearchParams(location.search);
    var legacyKeys = ['course', 'q', 'paper', 'topic', 'format'];
    var hasLegacy = legacyKeys.some(function (k) { return legacyParams.get(k); });
    if (hasLegacy) { location.replace('/library/' + location.search + (location.hash || '')); return; }
    if (/^#gs-resource-\d+$/.test(location.hash)) { location.replace('/library/' + location.hash); return; }
    renderHomeTiles();
    return;
  }

  function fill(select, values, first) {
    var keep = select.value;
    select.replaceChildren(el('option', null, first));
    select.options[0].value = '';
    values.forEach(function (v) {
      var o = el('option', null, v);
      o.value = v;
      select.appendChild(o);
    });
    if (values.indexOf(keep) >= 0) select.value = keep;
  }

  function refreshOptions() {
    var pool = records.filter(function (r) { return !state.course || r.course === state.course; });
    fill(paperEl, unique(pool.map(function (r) { return r.paper; })).sort(function (a, b) { return a.localeCompare(b, 'hi', { numeric: true }); }), T('सभी पेपर / समूह', 'All papers / groups'));
    pool = pool.filter(function (r) { return !state.paper || r.paper === state.paper; });
    fill(topicEl, unique(pool.map(function (r) { return r.topic; })).sort(function (a, b) { return a.localeCompare(b, 'hi'); }), T('सभी विषय / पाठ', 'All topics / lessons'));
  }

  function unique(list) {
    var out = [];
    list.forEach(function (v) { if (out.indexOf(v) < 0) out.push(v); });
    return out;
  }

  function matches() {
    var words = state.q.toLowerCase().normalize('NFKC').trim().split(/\s+/).filter(Boolean);
    return records.filter(function (r) {
      if (state.prog && r.prog !== state.prog) return false;
      if (state.year && r.year !== state.year) return false;
      if (state.course && r.course !== state.course) return false;
      if (state.paper && r.paper !== state.paper) return false;
      if (state.topic && r.topic !== state.topic) return false;
      if (state.format && !r.it.textFile) return false;
      return words.every(function (w) { return r.search.indexOf(w) >= 0; });
    });
  }

  function makeCard(r) {
    var li = el('li', 'card');
    li.id = 'gs-resource-' + r.it.n;
    li.appendChild(el('p', 'card-tags', r.tags));

    var h = el('h3', 'card-title');
    var num = el('span', 'card-num', String(r.it.n));
    num.setAttribute('aria-hidden', 'true');
    h.appendChild(num);
    h.appendChild(document.createTextNode(r.it.title));
    li.appendChild(h);

    li.appendChild(el('p', 'card-preview', r.preview));

    var det = el('details', 'card-scope');
    det.appendChild(el('summary', null, T('पूरा दायरा और स्रोत-सीमा', 'Full scope and source limits')));
    det.appendChild(el('p', null, r.it.detail));
    li.appendChild(det);

    li.appendChild(el('p', 'card-meta', r.it.meta));

    if (r.it.withheld) { return li; }

    var actions = el('div', 'card-actions');
    if (r.it.page) {
      var go = el('a', 'btn', T('गाइड खोलें', 'Open guide'));
      go.href = r.it.page;
      go.setAttribute('aria-label', T('गाइड खोलें: ', 'Open guide: ') + r.it.title);
      actions.appendChild(go);
    } else {
      var read = el('button', 'btn', T('पढ़ें', 'Read'));
      read.type = 'button';
      read.setAttribute('aria-label', T('पढ़ें: ', 'Read: ') + r.it.title);
      read.addEventListener('click', function () { openReader(r.it, read); });
      actions.appendChild(read);
    }

    var dl = el('a', 'btn btn-quiet', T('डाउनलोड', 'Download'));
    dl.href = rootPath(r.it.file);
    dl.setAttribute('download', r.it.file);
    actions.appendChild(dl);

    if (r.it.textFile) {
      var txt = el('a', 'btn btn-quiet', T('यूनिकोड पाठ', 'Unicode text'));
      txt.href = rootPath(r.it.textFile);
      actions.appendChild(txt);
    }
    li.appendChild(actions);
    return li;
  }

  function render() {
    /* the library page opens with the whole catalogue listed; a course page
       always has its programme, so both are 'active' from the first paint */
    var active = MODE === 'library' || state.q || state.course || state.paper || state.topic || state.format || state.prog || state.year;
    if (!active) {
      cards.replaceChildren();
      cards.hidden = true;
      emptyEl.hidden = true;
      moreBtn.hidden = true;
      statusEl.textContent = EN ? total + ' items in all · pick your course above, then its papers' : 'कुल ' + total + ' सामग्री · पहले ऊपर से अपना कोर्स चुनिए, फिर उसके पेपर दिखेंगे';
      document.querySelectorAll('.tile[data-course]').forEach(function (b) {
        b.setAttribute('aria-pressed', 'false');
      });
      syncUrl();
      return;
    }
    var found = matches();
    var shown = Math.min(state.shown, found.length);
    cards.replaceChildren();
    for (var i = 0; i < shown; i++) cards.appendChild(makeCard(found[i]));

    if (!found.length) {
      statusEl.textContent = T('कोई सामग्री नहीं मिली', 'No material found');
    } else if (found.length === total) {
      statusEl.textContent = EN ? total + ' items in all · showing ' + shown : 'कुल ' + total + ' सामग्री · ' + shown + ' दिखाई गईं';
    } else {
      statusEl.textContent = EN ? found.length + ' items found · showing ' + shown : found.length + ' सामग्री मिलीं · ' + shown + ' दिखाई गईं';
    }
    emptyEl.hidden = found.length > 0;
    cards.hidden = found.length === 0;
    moreBtn.hidden = found.length <= shown;
    if (!moreBtn.hidden) moreBtn.textContent = EN ? 'Show more material (' + (found.length - shown) + ' left)' : 'और सामग्री दिखाएँ (' + (found.length - shown) + ' बाकी)';

    document.querySelectorAll('.tile[data-course]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.course === state.course));
    });
    syncUrl();
  }

  function syncUrl() {
    if (MODE === 'course') return;
    var u = new URL(location.href);
    [['q', state.q], ['course', state.course], ['paper', state.paper], ['topic', state.topic], ['format', state.format]].forEach(function (pair) {
      if (pair[1]) u.searchParams.set(pair[0], pair[1]); else u.searchParams.delete(pair[0]);
    });
    history.replaceState(null, '', u.pathname + u.search + (location.hash || ''));
  }

  /* ---- controls ---- */
  $('search-form').addEventListener('submit', function (e) { e.preventDefault(); });
  qEl.addEventListener('input', function () { state.q = qEl.value; state.shown = PAGE; render(); });
  courseEl.addEventListener('change', function () { state.course = courseEl.value; state.paper = ''; state.topic = ''; state.shown = PAGE; refreshOptions(); render(); });
  paperEl.addEventListener('change', function () { state.paper = paperEl.value; state.topic = ''; state.shown = PAGE; refreshOptions(); render(); });
  [topicEl, formatEl].forEach(function (sel) {
    sel.addEventListener('change', function () {
      state.topic = topicEl.value; state.format = formatEl.value; state.shown = PAGE; render();
    });
  });
  moreBtn.addEventListener('click', function () { state.shown += PAGE; render(); });

  function resetAll() {
    state = { q: '', course: '', paper: '', topic: '', format: '', shown: PAGE };
    qEl.value = ''; courseEl.value = ''; paperEl.value = ''; topicEl.value = ''; formatEl.value = '';
    refreshOptions(); render(); qEl.focus();
  }
  $('reset').addEventListener('click', resetAll);
  $('empty-reset').addEventListener('click', resetAll);

  var filterToggle = $('filter-toggle'), filters = $('filters');
  filterToggle.addEventListener('click', function () {
    var open = filters.dataset.open === 'true';
    filters.dataset.open = open ? 'false' : 'true';
    filterToggle.setAttribute('aria-expanded', String(!open));
  });

  /* ---- tiles: programme tiles on the home page, year tiles on a course page ---- */
  function progCount(p) {
    return (p.courses || []).reduce(function (a, c) { return a + countOf(c); }, 0) + (p.count || 0);
  }

  function renderHomeTiles() {
    PROGS.forEach(function (p) {
      var grid = document.querySelector('.tile-grid[data-level="' + p.level + '"]');
      if (!grid) return;
      var a = el('a', 'tile');
      a.href = '/' + p.page;
      a.appendChild(document.createTextNode(p.label));
      a.appendChild(el('span', null, progCount(p) + T(' सामग्री', ' items')));
      grid.appendChild(a);
    });
  }

  var tileBox = $('tiles');
  var byLabel = function (a, b) { return String(COURSES[a] || a).localeCompare(String(COURSES[b] || b), 'hi'); };
  function countOf(c) { return records.filter(function (r) { return r.course === c; }).length; }
  var COURSE_KEYS = Object.keys(COURSES).filter(function (c) {
    return records.some(function (r) { return r.course === c; });
  }).sort(byLabel);
  COURSE_KEYS.forEach(function (c) {
    var o = el('option', null, COURSES[c] + ' (' + countOf(c) + ')');
    o.value = c;
    courseEl.appendChild(o);
  });

  function pickCourse(c) {
    state.course = state.course === c ? '' : c;
    state.paper = ''; state.topic = ''; state.shown = PAGE;
    courseEl.value = state.course;
    refreshOptions(); render();
  }

  function pickYear(label) {
    state.year = label;
    state.shown = PAGE;
    refreshOptions();
    render();
    document.querySelectorAll('.tile[data-year]').forEach(function (b) {
      b.setAttribute('aria-pressed', String((b.dataset.year || '') === state.year));
    });
  }

  if (MODE === 'course' && tileBox) {
    var prog = PROGS.filter(function (p) { return p.key === PROG_KEY; })[0];
    if (prog) {
      state.prog = prog.key;
      if (countEl) countEl.textContent = String(progCount(prog));
      var yearGrid = el('div', 'tile-grid');
      var allTile = el('button', 'tile');
      allTile.type = 'button';
      allTile.dataset.year = '';
      allTile.appendChild(document.createTextNode(T('सभी', 'All')));
      allTile.appendChild(el('span', null, progCount(prog) + ' सामग्री'));
      allTile.addEventListener('click', function () { pickYear(''); });
      yearGrid.appendChild(allTile);
      (prog.years || []).forEach(function (y) {
        var b = el('button', 'tile');
        b.type = 'button';
        b.dataset.year = y.label;
        b.appendChild(document.createTextNode(y.label));
        b.appendChild(el('span', null, (y.courses || []).reduce(function (a, c) { return a + countOf(c); }, 0) + T(' सामग्री', ' items')));
        b.addEventListener('click', function () { pickYear(y.label); });
        yearGrid.appendChild(b);
      });
      tileBox.appendChild(yearGrid);
      var courseRow = courseEl && courseEl.parentNode;
      if (courseRow && courseRow.tagName === 'LABEL') courseRow.hidden = true;
      pickYear('');
    }
  }

  /* ---- deep links: ?q=… and #gs-resource-<n> ---- */
  var params = new URLSearchParams(location.search);
  state.q = params.get('q') || '';
  state.course = params.get('course') || '';
  qEl.value = state.q; courseEl.value = state.course;
  refreshOptions();
  state.paper = params.get('paper') || '';
  refreshOptions();
  state.topic = params.get('topic') || '';
  state.format = params.get('format') || '';
  paperEl.value = state.paper; topicEl.value = state.topic; formatEl.value = state.format;

  function routeHash() {
    var id = location.hash.slice(1);
    var legacy = { 'g-ma': 'ma1', 'g-ba': 'ba1', 'g-ebook': 'books', 'g-jobs': 'jobs', 'g-selected': '' };
    if (legacy.hasOwnProperty(id)) {
      state.q = ''; qEl.value = '';
      state.course = legacy[id]; courseEl.value = state.course;
      state.paper = ''; state.topic = ''; state.format = ''; state.shown = PAGE;
      refreshOptions(); render();
      $('library').scrollIntoView({ block: 'start' });
      return;
    }
    var m = id.match(/^gs-resource-(\d+)$/);
    if (!m) return;
    var target = records.find(function (r) { return r.it.n === Number(m[1]); });
    if (!target) return;
    state.q = ''; qEl.value = '';
    state.course = target.course; courseEl.value = target.course;
    state.paper = ''; state.topic = ''; state.format = '';
    refreshOptions(); render();
    var found = matches();
    var idx = found.indexOf(target);
    if (idx >= 0) { state.shown = Math.max(state.shown, idx + 1); render(); }
    var card = document.getElementById(id);
    if (card) {
      var det = card.querySelector('details');
      if (det) det.open = true;
      requestAnimationFrame(function () { card.scrollIntoView({ block: 'start' }); });
    }
  }

  window.addEventListener('hashchange', routeHash);
  render();
  routeHash();

  /* ---- in-page PDF reader (pdf.js loaded on first use) ---- */
  var pdfjsLoading = null;
  function loadPdfJs() {
    if (!pdfjsLoading) {
      pdfjsLoading = new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = 'vendor-pdf.min.js';
        var timer = setTimeout(function () { s.onerror(); }, 20000);
        s.onload = function () {
          clearTimeout(timer);
          try {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor-pdf.worker.min.js';
            resolve();
          } catch (e) { reject(e); }
        };
        s.onerror = function () { clearTimeout(timer); s.remove(); reject(new Error('PDF reader script failed to load')); };
        document.head.appendChild(s);
      });
      pdfjsLoading = pdfjsLoading.catch(function (err) { pdfjsLoading = null; throw err; });
    }
    return pdfjsLoading;
  }

  var ZOOMS = [1, 1.5, 2, 3];
  var dlg = $('reader'), canvas = $('r-canvas'), scrollBox = $('r-scroll');
  var readerStatus = $('r-status'), pageEl = $('r-page'), warningEl = $('r-warning');
  var sliderWrap = $('r-slider-wrap'), slider = $('r-slider');
  var stateReader = null, renderSeq = 0, lastTrigger = null;

  function setStatus(kind, text) {
    if (!kind) {
      readerStatus.hidden = true; readerStatus.textContent = '';
      readerStatus.removeAttribute('data-state');
      readerStatus.setAttribute('aria-live', 'polite');
      return;
    }
    readerStatus.hidden = false;
    readerStatus.setAttribute('data-state', kind);
    readerStatus.setAttribute('aria-live', kind === 'error' ? 'assertive' : 'polite');
    readerStatus.textContent = text;
  }

  function buildActions(it) {
    var box = $('r-actions');
    box.replaceChildren();
    var dl = el('a', 'btn btn-quiet', T('यह PDF डाउनलोड करें', 'Download this PDF'));
    dl.href = rootPath(it.file);
    dl.setAttribute('download', it.file);
    box.appendChild(dl);
    if (it.textFile) {
      var txt = el('a', 'btn btn-quiet', T('यूनिकोड पाठ खोलें', 'Open Unicode text'));
      txt.href = rootPath(it.textFile);
      box.appendChild(txt);
    }
  }

  function openReader(it, trigger) {
    lastTrigger = trigger || null;
    if (trigger) trigger.textContent = T('खुल रही है…', 'Opening…');
    loadPdfJs().then(function () {
      return window.pdfjsLib.getDocument({ url: it.file }).promise;
    }).then(function (pdf) {
      if (trigger) trigger.textContent = 'पढ़ें';
      stateReader = { pdf: pdf, item: it, page: 1, zoomIdx: 0 };
      warningEl.textContent = it.warning || '';
      warningEl.hidden = !it.warning;
      $('reader-title').textContent = it.n + '. ' + it.title;
      buildActions(it);
      slider.max = pdf.numPages;
      sliderWrap.hidden = pdf.numPages <= 3;
      if (!dlg.open) { try { dlg.showModal(); } catch (_) { dlg.setAttribute('open', ''); } }
      renderPage();
    }).catch(function () {
      if (trigger) trigger.textContent = 'पढ़ें';
      var card = document.getElementById('gs-resource-' + it.n);
      var note = card && card.querySelector('.card-error');
      if (!note && card) {
        note = el('p', 'reader-status', 'PDF अभी नहीं खुल पाई। नीचे डाउनलोड करके देखें, या एक बार फिर टैप करें।');
        note.setAttribute('data-state', 'error');
        note.setAttribute('role', 'alert');
        card.appendChild(note);
      }
    });
  }

  function renderPage() {
    if (!stateReader) return;
    var seq = ++renderSeq;
    setStatus('loading', T('पेज बन रहा है…', 'Building the page…'));
    pageEl.textContent = T('पेज ', 'Page ') + stateReader.page + ' / ' + stateReader.pdf.numPages;
    slider.value = stateReader.page;
    $('r-prev').disabled = stateReader.page <= 1;
    $('r-next').disabled = stateReader.page >= stateReader.pdf.numPages;
    $('r-zoom-out').disabled = stateReader.zoomIdx === 0;
    $('r-zoom-in').disabled = stateReader.zoomIdx === ZOOMS.length - 1;
    stateReader.pdf.getPage(stateReader.page).then(function (page) {
      if (seq !== renderSeq) return;
      var base = page.getViewport({ scale: 1 });
      var avail = Math.max(280, scrollBox.clientWidth - 24);
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var scale = (avail / base.width) * ZOOMS[stateReader.zoomIdx] * dpr;
      var viewport = page.getViewport({ scale: scale });
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = Math.floor(viewport.width / dpr) + 'px';
      canvas.setAttribute('aria-label', T('पेज ', 'Page ') + stateReader.page);
      return page.render({ canvasContext: canvas.getContext('2d'), viewport: viewport }).promise.then(function () {
        if (seq !== renderSeq) return;
        setStatus(null);
        scrollBox.scrollTop = 0;
      });
    }).catch(function () {
      if (seq !== renderSeq) return;
      setStatus('error', T('यह पेज नहीं बन पाया। नीचे से PDF डाउनलोड करके देखें, या एक बार फिर टैप करें।', 'This page could not be drawn. Download the PDF below, or tap once more.'));
    });
  }

  function closeReader() {
    if (stateReader && stateReader.pdf) { try { stateReader.pdf.destroy(); } catch (_) {} }
    stateReader = null;
    warningEl.textContent = '';
    warningEl.hidden = true;
    setStatus(null);
    $('r-actions').replaceChildren();
    ++renderSeq;
    try { dlg.close(); } catch (_) { dlg.removeAttribute('open'); }
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
  }

  $('r-back').addEventListener('click', closeReader);
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeReader(); });
  $('r-prev').addEventListener('click', function () { if (stateReader && stateReader.page > 1) { stateReader.page--; renderPage(); } });
  $('r-next').addEventListener('click', function () { if (stateReader && stateReader.page < stateReader.pdf.numPages) { stateReader.page++; renderPage(); } });
  $('r-zoom-in').addEventListener('click', function () { if (stateReader && stateReader.zoomIdx < ZOOMS.length - 1) { stateReader.zoomIdx++; renderPage(); } });
  $('r-zoom-out').addEventListener('click', function () { if (stateReader && stateReader.zoomIdx > 0) { stateReader.zoomIdx--; renderPage(); } });
  slider.addEventListener('input', function () {
    if (!stateReader) return;
    stateReader.page = Math.min(stateReader.pdf.numPages, Math.max(1, +slider.value));
    renderPage();
  });
})();

/* Footer date: show the newest published edition's date, so the site never
   shows a stale "last updated" line. site-status.js is regenerated before
   every push (see stamp_site_status.py). */
(function () {
  var node = document.getElementById('last-update');
  var iso = window.GS_LAST_UPDATE;
  if (!node || !iso) return;
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return;
  var months = /^en/i.test(document.documentElement.getAttribute('lang') || 'hi') ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] : ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
  node.textContent = Number(m[3]) + ' ' + months[Number(m[2]) - 1] + ' ' + m[1];
})();
