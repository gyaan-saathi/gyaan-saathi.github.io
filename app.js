/* Gyaan Saathi static library: in-page PDF reader (pdf.js vendored locally,
   loaded on first tap), no login, no build step. */
(function () {
  'use strict';

  var ITEMS = window.GS_ITEMS || {};;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // Render the catalog
  Object.keys(ITEMS).forEach(function (listId) {
    var list = document.getElementById(listId);
    ITEMS[listId].forEach(function (it) {
      var item = el('div', 'lib-item');
      item.id = 'gs-resource-' + it.n;
      var head = el('div', 'lib-item-head');
      head.appendChild(el('span', 'lib-num', String(it.n)));
      head.appendChild(el('span', 'lib-title', it.title));
      item.appendChild(head);
      if (it.warning) {
        var warning = el('p', 'lib-warning', it.warning);
        warning.setAttribute('role', 'note');
        item.appendChild(warning);
      }
      item.appendChild(el('p', 'lib-detail', it.detail));
      var foot = el('div', 'lib-foot');
      foot.appendChild(el('span', 'lib-meta', it.meta));
      var actions = el('span', 'lib-actions');
      if (it.withheld) {
        foot.appendChild(actions); item.appendChild(foot); list.appendChild(item); return;
      }
      var read = el('a', 'btn', 'पढ़ें');
      read.href = it.file;
      read.setAttribute('role', 'button');
      read.addEventListener('click', function (e) { e.preventDefault(); openReader(it, read); });
      var dl = el('a', 'btn btn-secondary', 'डाउनलोड');
      dl.href = it.file;
      dl.setAttribute('download', it.file);
      actions.appendChild(read);
      actions.appendChild(dl);
      if (it.textFile) {
        var textRead = el('a', 'btn btn-secondary', 'यूनिकोड पाठ');
        textRead.href = it.textFile;
        actions.appendChild(textRead);
      }
      foot.appendChild(actions);
      item.appendChild(foot);
      var err = el('p', 'lib-error', 'PDF अभी नहीं खुल पाई। एक बार फिर टैप करें, या डाउनलोड करके पढ़ें।');
      err.setAttribute('role', 'alert');
      err.hidden = true;
      item.appendChild(err);
      it._err = err;
      it._btn = read;
      list.appendChild(item);
    });
  });

  var libCount = document.querySelectorAll('.lib-item').length;
  var libCountEl = document.querySelector('.gs-library-count');
  if (libCountEl) libCountEl.textContent = libCount + ' PDFs';
  var libTotalEl = document.getElementById('lib-count-total');
  if (libTotalEl) libTotalEl.textContent = String(libCount);
  // A list with no items never leaves an empty heading behind.
  Object.keys(ITEMS).forEach(function (listId) {
    if (ITEMS[listId].length) return;
    var list = document.getElementById(listId);
    var section = list && list.closest('section');
    if (section) section.hidden = true;
  });

  // Searchable dashboard. The original catalogue and PDF reader remain the source of truth.
  var courses = {ba1:'बी.ए. प्रथम वर्ष',ba2:'बी.ए. द्वितीय वर्ष',ba3:'बी.ए. तृतीय वर्ष',ma1:'एम.ए. सेमेस्टर 1',ma2:'एम.ए. सेमेस्टर 2',ma3:'एम.ए. सेमेस्टर 3',ma4:'एम.ए. सेमेस्टर 4',maeng1:'एम.ए. अंग्रेज़ी साहित्य, सेमेस्टर 1',baeng1:'बी.ए. प्रथम वर्ष, अंग्रेज़ी साहित्य (Major I)',baeng2:'बी.ए. प्रथम वर्ष, अंग्रेज़ी साहित्य (Major 2)',mahindi1:'एम.ए. हिंदी, सेमेस्टर 1',mahindi2:'एम.ए. हिंदी, सेमेस्टर 2',maps:'संयुक्त / सामान्य अध्ययन',books:'पुस्तक-सारांश',jobs:'पुराना भर्ती-संग्रह'};
  var topicRules = [
    ['mahindi1-paper2-prachin','प्राचीन एवं मध्यकालीन काव्य'],['mahindi1-paper3-katha','कथा साहित्य'],['mahindi2-paper4-prayojan','प्रयोजनमूलक हिंदी'],['mahindi2-paper3-hindi-kathetar','हिंदी कथेतर गद्य साहित्य'],['mahindi2-paper2-adhunik','आधुनिक काव्य'],['mahindi2-paper1-bhartiya','भारतीय साहित्यशास्त्र'],['mahindi1-paper4-hindi-bhasha','हिंदी भाषा एवं भाषा विज्ञान'],['mahindi1-paper1-hindi-sahitya-ka-itihas','हिंदी साहित्य का इतिहास'],['maeng1-cc11-poetry|baeng2-major2-study-of-poetry','अंग्रेज़ी कविता'],['baeng1-major1-study-of-drama|maeng1-cc12-drama','अंग्रेज़ी नाटक'],['ba1-hindi-vyakaran','हिंदी व्याकरण'],['shukanasa|shukanasopadesha','शुकनासोपदेश'],['raghuvamsa','रघुवंश'],['shakuntala','अभिज्ञानशाकुन्तल'],['meghaduta','मेघदूत'],['nalacampu|campu','नलचम्पू'],['kavyaprakasha','काव्यप्रकाश'],['kavyamimamsa','काव्यमीमांसा'],['dhvanyaloka|dhvani','ध्वन्यालोक / ध्वनि'],['vakrokti','वक्रोक्तिजीवित'],['uttararamac','उत्तररामचरित'],['dasarupaka|rupaka|natya|abhinaya|patra|stage|rasayojana|sandhi5|nayika','नाट्यशास्त्र / रूपक'],['vedantasara','वेदान्तसार'],['manu[127]|manusm','मनुस्मृति'],['yajnavalkya','याज्ञवल्क्यस्मृति'],['arthasangraha','अर्थसंग्रह'],['arthasastra|arthashastra','अर्थशास्त्र'],['kiratarjuniya','किरातार्जुनीय'],['gita2|gitadarshana','गीता / गीतादर्शन'],['isha18|katha18','उपनिषद्'],['samasa|karaka|vyakaran|vachya|krt10|taddhita|tap1|dhak1|ngin1|sanskrit-lekhan','व्याकरण / संस्कृत-लेखन'],['bhasha|dialect|discourse','भाषाविज्ञान'],['chandas|chhanda|srag1','छन्द'],['alankara|bhamaha|sahityashastriya|shakti|lakshana|rasa4|guna5|kavyabheda|vidha4|giti1','काव्यशास्त्र / अलंकार'],['mudrarakshasa','मुद्राराक्षस'],['mrcchakatika','मृच्छकटिक'],['darshan|darshana|yoga|sankhya','दर्शन'],['curriculum|syllabus|study-index','पाठ्यक्रम / अध्ययन-पथ']
  ];
  var records=[];
  Object.keys(ITEMS).forEach(function(group){ITEMS[group].forEach(function(it){
    var course=group==='list-ma'?'ma1':group==='list-ba'?'ba1':group==='list-ebook'?'books':group==='list-jobs'?'jobs':((it.file.match(/^(ba[123]|ma[234]|maeng1|baeng1|baeng2|mahindi[12])-/)||[])[1]||'maps');
    if(it.file.indexOf('ma3-ma4-')===0)course='maps';
    var p=it.file.match(/-paper(\d+)-/),dse=it.file.match(/-dse(\d)-/),paper='';
    if(p)paper='पेपर '+p[1];
    else if(dse)paper='DSE '+dse[1];
    else if(/group-a-(gitadarshana|isha|katha|gita)/.test(it.file))paper='DSE 1';
    else if(/group-a-(kavya|kirata)/.test(it.file))paper='DSE 2';
    else if(/group-b-sahityashastriya/.test(it.file))paper='DSE 3';
    else if(/group-b-rupaka/.test(it.file))paper='DSE 4';
    else if(group==='list-ma'&&it.n>=2&&it.n<=5)paper='पेपर '+(it.n-1);
    else if(group==='list-ba'&&it.n>=8&&it.n<=10)paper='पेपर '+(it.n-7);
    else if(group==='list-ba'&&it.n>=12&&it.n<=14)paper='पेपर '+(it.n-11);
    else if(course==='ba2'&&/raghuvamsa/.test(it.file))paper='पेपर 2';
    else if(course==='ba2')paper='पेपर 1';
    else if(course==='ba3'&&/uttararamac|chandas8|alankara9/.test(it.file))paper='DSE 2';
    if(course==='maeng1'&&/-cc11-/.test(it.file))paper='CC-11 Poetry';
    if(course==='maeng1'&&/-cc12-/.test(it.file))paper='CC-12 Drama';
    if(course==='baeng1')paper='Major I: Study of Drama';
    if(course==='baeng2')paper='Major 2: Study of Poetry';
    if(course==='mahindi2')paper=/-paper4-/.test(it.file)?'पेपर 4: प्रयोजनमूलक हिंदी':/-paper3-/.test(it.file)?'पेपर 3: हिंदी कथेतर गद्य साहित्य':/-paper2-/.test(it.file)?'पेपर 2: आधुनिक काव्य':'पेपर 1: भारतीय साहित्यशास्त्र';
    if(course==='mahindi1')paper=/-paper4-/.test(it.file)?'पेपर 4: हिंदी भाषा एवं भाषा विज्ञान':paper=/-paper3-/.test(it.file)?'पेपर 3: कथा साहित्य':/-paper2-/.test(it.file)?'पेपर 2: प्राचीन एवं मध्यकालीन काव्य':'पेपर 1: हिंदी साहित्य का इतिहास';
    if(!paper)paper='संयुक्त / सामान्य';
    var topic=topicRules.find(function(r){return new RegExp(r[0]).test(it.file);});
    topic=topic?topic[1]:course==='books'?'पुस्तक-सारांश':course==='jobs'?'भर्ती-संग्रह':'अन्य अध्ययन-पाठ';
    var card=document.getElementById('gs-resource-'+it.n);
    var tags=el('p','dash-card-tags',courses[course]+' · '+paper+' · '+topic);card.insertBefore(tags,card.firstChild);
    var detail=card.querySelector('.lib-detail');var full=el('details','dash-card-scope');var summary=el('summary',null,'पूरा दायरा और स्रोत-सीमा पढ़ें');full.appendChild(summary);detail.parentNode.replaceChild(full,detail);full.appendChild(detail);
    var preview=el('p','dash-card-preview',it.detail.split('।')[0]+'।');card.insertBefore(preview,full);
    var record={it:it,course:course,paper:paper,topic:topic,card:card,search:(it.n+' '+it.title+' '+it.detail+' '+it.meta+' '+it.file+' '+courses[course]+' '+course+' '+paper+' '+topic).toLowerCase().normalize('NFKC')};records.push(record);
  });});
  var results=document.getElementById('dashboard-results');records.forEach(function(r){results.appendChild(r.card);});
  var liveCount=document.querySelector('.gs-library-count');if(liveCount)liveCount.textContent=records.length+' PDFs';
  var totalEl=document.getElementById('lib-count-total');if(totalEl)totalEl.textContent=String(records.length);
  var q=document.getElementById('study-search'),courseEl=document.getElementById('study-course'),paperEl=document.getElementById('study-paper'),topicEl=document.getElementById('study-topic'),formatEl=document.getElementById('study-format'),more=document.getElementById('study-more'),limit=12;
  Object.keys(courses).forEach(function(c){var total=records.filter(function(r){return r.course===c;}).length;if(!total)return;var o=el('option',null,courses[c]+' ('+total+')');o.value=c;courseEl.appendChild(o);if(/^ba|^ma[1-4]$|^maeng1$/.test(c)){var b=el('button','course-tile',courses[c]);b.type='button';b.dataset.course=c;b.appendChild(el('span',null,total+' सामग्री'));b.addEventListener('click',function(){courseEl.value=c;limit=12;updateOptions();update();});document.getElementById('course-tiles').appendChild(b);}});
  function fillOptions(control,values,first){var old=control.value;control.replaceChildren(el('option',null,first));control.options[0].value='';values.forEach(function(v){var o=el('option',null,v);o.value=v;control.appendChild(o);});if(values.indexOf(old)>=0)control.value=old;}
  function updateOptions(){var pool=records.filter(function(r){return !courseEl.value||r.course===courseEl.value;});fillOptions(paperEl,[...new Set(pool.map(function(r){return r.paper;}))].sort(function(a,b){return a.localeCompare(b,'hi',{numeric:true});}),'सभी पेपर / समूह');pool=pool.filter(function(r){return !paperEl.value||r.paper===paperEl.value;});fillOptions(topicEl,[...new Set(pool.map(function(r){return r.topic;}))].sort(),'सभी विषय / पाठ');}
  function update(skipUrl){var words=q.value.toLowerCase().normalize('NFKC').trim().split(/\s+/).filter(Boolean),matched=records.filter(function(r){return (!courseEl.value||r.course===courseEl.value)&&(!paperEl.value||r.paper===paperEl.value)&&(!topicEl.value||r.topic===topicEl.value)&&(!formatEl.value||r.it.textFile)&&words.every(function(w){return r.search.includes(w);});});records.forEach(function(r){r.card.hidden=true;});matched.slice(0,limit).forEach(function(r){r.card.hidden=false;});document.getElementById('study-status').textContent=matched.length+' / '+records.length+' सामग्री · '+Math.min(limit,matched.length)+' दिखाई गईं';document.getElementById('study-empty').hidden=!!matched.length;more.hidden=matched.length<=limit;more.textContent='और सामग्री दिखाएँ ('+(matched.length-limit)+' बाकी)';document.querySelectorAll('.course-tile').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.course===courseEl.value));});if(!skipUrl){var u=new URL(location.href);['q','course','paper','topic','format'].forEach(function(k,i){var v=[q.value,courseEl.value,paperEl.value,topicEl.value,formatEl.value][i];if(v)u.searchParams.set(k,v);else u.searchParams.delete(k);});history.replaceState(null,'',u.pathname+u.search);}}
  q.addEventListener('input',function(){limit=12;update();});courseEl.addEventListener('change',function(){limit=12;paperEl.value='';topicEl.value='';updateOptions();update();});paperEl.addEventListener('change',function(){limit=12;topicEl.value='';updateOptions();update();});[topicEl,formatEl].forEach(function(e){e.addEventListener('change',function(){limit=12;update();});});
  document.getElementById('study-reset').addEventListener('click',function(){q.value='';courseEl.value='';paperEl.value='';topicEl.value='';formatEl.value='';limit=12;updateOptions();update();q.focus();});more.addEventListener('click',function(){limit+=12;update();});
  var params=new URLSearchParams(location.search);q.value=params.get('q')||'';courseEl.value=params.get('course')||'';updateOptions();paperEl.value=params.get('paper')||'';updateOptions();topicEl.value=params.get('topic')||'';formatEl.value=params.get('format')||'';update(true);
  function routeAnchor(){var id=location.hash.slice(1);var r=records.find(function(x){return x.card.id===id;});if(r){q.value='';courseEl.value=r.course;paperEl.value='';topicEl.value='';formatEl.value='';limit=records.length;updateOptions();update(true);r.card.querySelector('details').open=true;requestAnimationFrame(function(){r.card.scrollIntoView({block:'start'});});}else if(['g-selected','g-ma','g-ba','g-ebook','g-jobs'].includes(id)){q.value='';courseEl.value=({'g-ma':'ma1','g-ba':'ba1','g-ebook':'books','g-jobs':'jobs'})[id]||'';paperEl.value='';topicEl.value='';formatEl.value='';limit=12;updateOptions();update(true);document.getElementById('study-dashboard').scrollIntoView();}}
  window.addEventListener('hashchange',routeAnchor);routeAnchor();

  // Lazy-load pdf.js on first tap
  var pdfjsLoading = null;
  function loadPdfJs() {
    if (!pdfjsLoading) {
      pdfjsLoading = new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = 'vendor-pdf.min.js';
        s.onload = function () {
          clearTimeout(timer);
          try {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor-pdf.worker.min.js';
            resolve();
          } catch (e) { reject(e); }
        };
        s.onerror = function () { clearTimeout(timer); s.remove(); reject(new Error('PDF reader script failed to load')); };
        var timer = setTimeout(function () { s.onerror(); }, 20000);
        document.head.appendChild(s);
      });
      pdfjsLoading = pdfjsLoading.catch(function (err) { pdfjsLoading = null; throw err; });
    }
    return pdfjsLoading;
  }

  // Reader
  var ZOOMS = [1, 1.5, 2, 3];
  var dlg = document.getElementById('reader-dlg');
  var canvas = document.getElementById('r-canvas');
  var scrollBox = document.getElementById('r-scroll');
  var statusEl = document.getElementById('r-status');
  var pageEl = document.getElementById('r-page');
  var warningEl = document.getElementById('r-warning');
  var sliderWrap = document.getElementById('r-slider-wrap');
  var slider = document.getElementById('r-slider');
  var state = null; // {pdf, item, page, zoomIdx}
  var renderSeq = 0;

  function setReaderStatus(state, text) {
    if (!statusEl) return;
    if (!state) { statusEl.hidden = true; statusEl.textContent = ''; statusEl.removeAttribute('data-state'); statusEl.setAttribute('aria-live', 'polite'); return; }
    statusEl.hidden = false;
    statusEl.setAttribute('data-state', state);
    statusEl.setAttribute('aria-live', state === 'error' ? 'assertive' : 'polite');
    statusEl.textContent = text;
  }

  function buildReaderActions(it) {
    var box = document.getElementById('r-actions');
    if (!box) return;
    box.replaceChildren();
    var dl = el('a', 'btn btn-secondary', 'यह PDF डाउनलोड करें');
    dl.href = it.file;
    dl.setAttribute('download', it.file);
    box.appendChild(dl);
    if (it.textFile) {
      var txt = el('a', 'btn btn-secondary', 'यूनिकोड पाठ खोलें');
      txt.href = it.textFile;
      box.appendChild(txt);
    }
  }

  function openReader(it, btn) {
    it._err.hidden = true;
    btn.textContent = 'खुल रही है…';
    loadPdfJs().then(function () {
      return window.pdfjsLib.getDocument({ url: it.file }).promise;
    }).then(function (pdf) {
      btn.textContent = 'पढ़ें';
      state = { pdf: pdf, item: it, page: 1, zoomIdx: 0 };
      warningEl.textContent = it.warning || '';
      warningEl.hidden = !it.warning;
      document.getElementById('r-title').textContent = it.n + '. ' + it.title;
      buildReaderActions(it);
      slider.max = pdf.numPages;
      sliderWrap.style.display = pdf.numPages > 3 ? '' : 'none';
      if (!dlg.open) { try { dlg.showModal(); } catch (_) { dlg.setAttribute('open', ''); } }
      renderPage();
    }).catch(function () {
      btn.textContent = 'पढ़ें';
      it._err.hidden = false;
    });
  }

  function renderPage() {
    if (!state) return;
    var seq = ++renderSeq;
    setReaderStatus('loading', 'पेज बन रहा है…');
    pageEl.textContent = 'पेज ' + state.page + ' / ' + state.pdf.numPages;
    slider.value = state.page;
    document.getElementById('r-prev').disabled = state.page <= 1;
    document.getElementById('r-next').disabled = state.page >= state.pdf.numPages;
    document.getElementById('r-zoom-out').disabled = state.zoomIdx === 0;
    document.getElementById('r-zoom-in').disabled = state.zoomIdx === ZOOMS.length - 1;
    state.pdf.getPage(state.page).then(function (page) {
      if (seq !== renderSeq) return;
      var base = page.getViewport({ scale: 1 });
      var avail = Math.max(280, scrollBox.clientWidth - 28);
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var scale = (avail / base.width) * ZOOMS[state.zoomIdx] * dpr;
      var viewport = page.getViewport({ scale: scale });
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = Math.floor(viewport.width / dpr) + 'px';
      canvas.setAttribute('aria-label', 'पेज ' + state.page);
      return page.render({ canvasContext: canvas.getContext('2d'), viewport: viewport }).promise.then(function () {
        if (seq !== renderSeq) return;
        setReaderStatus(null);
        scrollBox.scrollTop = 0;
      });
    }).catch(function () {
      if (seq !== renderSeq) return;
      setReaderStatus('error', 'यह पेज नहीं बन पाया। नीचे से PDF डाउनलोड करके देखें, या एक बार फिर टैप करें।');
    });
  }

  function closeReader() {
    if (state && state.pdf) { try { state.pdf.destroy(); } catch (_) {} }
    state = null;
    warningEl.textContent = '';
    warningEl.hidden = true;
    setReaderStatus(null);
    var acts = document.getElementById('r-actions');
    if (acts) acts.replaceChildren();
    ++renderSeq;
    try { dlg.close(); } catch (_) { dlg.removeAttribute('open'); }
  }

  document.getElementById('r-back').addEventListener('click', closeReader);
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeReader(); });
  document.getElementById('r-prev').addEventListener('click', function () { if (state && state.page > 1) { state.page--; renderPage(); } });
  document.getElementById('r-next').addEventListener('click', function () { if (state && state.page < state.pdf.numPages) { state.page++; renderPage(); } });
  document.getElementById('r-zoom-in').addEventListener('click', function () { if (state && state.zoomIdx < ZOOMS.length - 1) { state.zoomIdx++; renderPage(); } });
  document.getElementById('r-zoom-out').addEventListener('click', function () { if (state && state.zoomIdx > 0) { state.zoomIdx--; renderPage(); } });
  slider.addEventListener('input', function () { if (state) { state.page = Math.min(state.pdf.numPages, Math.max(1, +slider.value)); renderPage(); } });
})();
