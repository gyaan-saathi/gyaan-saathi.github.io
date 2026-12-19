/* PREVIEW ONLY - language toggle + large print for the Gyaan Saathi prototype.
   Not loaded by any live page. */
(function () {
  'use strict';

  var DICT = {
    'doc.title': { hi: 'Gyaan Saathi | प्रीव्यू', en: 'Gyaan Saathi | Preview' },
    'doc.titleDeadline': { hi: 'Gyaan Saathi | समय-सीमा बोर्ड (प्रीव्यू)', en: 'Gyaan Saathi | Deadline board (preview)' },
    'brand.tag': { hi: 'सीखें · समझें · आगे बढ़ें', en: 'Learn · understand · move ahead' },
    'nav.library': { hi: 'अध्ययन लाइब्रेरी', en: 'Study library' },
    'nav.study': { hi: 'अध्ययन सामग्री', en: 'Study material' },
    'nav.jobs': { hi: 'नौकरी', en: 'Jobs' },
    'nav.updates': { hi: 'छात्र अपडेट + audio', en: 'Student updates + audio' },
    'nav.news': { hi: 'दैनिक समाचार + audio', en: 'Daily news + audio' },
    'nav.ca': { hi: 'परीक्षा Current Affairs', en: 'Exam current affairs' },
    'nav.ebooks': { hi: 'मुफ़्त ई-बुक्स', en: 'Free e-books' },
    'nav.exams': { hi: 'परीक्षा केंद्र', en: 'Exam hub' },
    'nav.papers': { hi: 'पुराने प्रश्नपत्र', en: 'Past papers' },
    'nav.deadlines': { hi: 'समय-सीमा', en: 'Deadlines' },
    'tb.lang': { hi: 'भाषा', en: 'Language' },
    'tb.size': { hi: 'अक्षर', en: 'Text size' },
    'tb.smaller': { hi: 'छोटा अक्षर', en: 'Smaller text' },
    'tb.bigger': { hi: 'बड़ा अक्षर', en: 'Larger text' },
    'tb.reset': { hi: 'सामान्य अक्षर', en: 'Normal text' },
    'skip': { hi: 'सीधे मुख्य भाग पर जाएँ', en: 'Skip to main content' },

    'idx.edition': { hi: 'छात्र बुलेटिन', en: 'Student bulletin' },
    'idx.date': { hi: '19 दिसंबर 2026', en: '19 December 2026' },
    'idx.h1a': { hi: 'अवसर भी।', en: 'Opportunities too.' },
    'idx.h1b': { hi: 'दुनिया की समझ भी।', en: 'And a grasp of the world.' },
    'idx.lede': {
      hi: 'नौकरी, इंटर्नशिप, समाजसेवा और आसपास के आयोजन। साथ में भारत-दुनिया की चुनी हुई खबरें, आसान हिंदी में।',
      en: 'Jobs, internships, volunteering and events nearby. Plus selected India and world news, in easy Hindi.'
    },
    'idx.hero1': { hi: '6 चुने हुए अपडेट', en: '6 selected updates' },
    'idx.hero2': { hi: 'मूल स्रोत साथ में', en: 'Original sources linked' },
    'idx.hero3': { hi: 'पढ़ना मुफ़्त', en: 'Free to read' },

    'filters.title': { hi: 'क्या खोज रहे हैं?', en: 'What are you looking for?' },
    'filters.subject': { hi: 'विषय', en: 'Topic' },
    'filters.area': { hi: 'क्षेत्र', en: 'Area' },
    'opt.allSubject': { hi: 'सभी विषय', en: 'All topics' },
    'opt.allArea': { hi: 'सभी क्षेत्र', en: 'All areas' },
    'chip.jobs': { hi: 'नौकरी', en: 'Jobs' },
    'chip.intern': { hi: 'इंटर्नशिप', en: 'Internships' },
    'chip.vol': { hi: 'स्वयंसेवा', en: 'Volunteering' },
    'chip.local': { hi: 'स्थानीय आयोजन', en: 'Local events' },
    'chip.college': { hi: 'कॉलेज', en: 'College' },
    'chip.india': { hi: 'भारत', en: 'India' },
    'chip.world': { hi: 'दुनिया', en: 'World' },

    'sec.updates': { hi: 'आज के अपडेट', en: "Today's updates" },
    'sec.updatesSub': { hi: '19 दिसंबर 2026 · सुबह 09:15 IST की जाँच', en: '19 December 2026 · checked 09:15 IST' },
    'card.read': { hi: 'पढ़ें', en: 'Read' },
    'badge.hi': { hi: 'सिर्फ़ हिंदी', en: 'Hindi only' },
    'badge.en': { hi: 'सिर्फ़ अंग्रेज़ी', en: 'English only' },
    'badge.both': { hi: 'दोनों भाषाओं में', en: 'Both languages' },

    'note.partial': {
      hi: 'भाषा टॉगल सिर्फ़ मेन्यू, शीर्षक, सेक्शन के नाम, बटन और फ़िल्टर बदलता है। पूरा पेज अनुवादित नहीं है — जो सामग्री सिर्फ़ एक भाषा में है, उसके card पर साफ़ लिखा है।',
      en: 'The language switch changes the menu, headings, section names, buttons and filters. The whole page is not translated: every card says which language its content is in.'
    },
    'note.preview': {
      hi: 'यह एक प्रीव्यू है। लाइव साइट पर अभी ये तीनों चीज़ें नहीं हैं।',
      en: 'This is a preview. None of these three features is on the live site yet.'
    },

    'dl.h1': { hi: 'समय-सीमा बोर्ड', en: 'Deadline board' },
    'dl.lede': {
      hi: 'सिर्फ़ सरकारी फ़ॉर्म और परीक्षाओं की आखिरी तारीखें। सबसे पहले बंद होने वाला सबसे ऊपर।',
      en: 'Only government forms and exams, with their last dates. The one closing first is at the top.'
    },
    'dl.check': { hi: 'आखिरी जाँच: 19 दिसंबर 2026', en: 'Last checked: 19 December 2026' },
    'dl.verifiedNote': { hi: 'official notice से verify किया', en: 'verified against the official notice' },
    'dl.open': { hi: 'खुले', en: 'open' },
    'dl.closed': { hi: 'बंद हो चुके', en: 'Closed' },
    'dl.empty': { hi: 'अभी तक कोई विज्ञापन बंद नहीं हुआ। जो बंद होगा, वह यहाँ नीचे चला जाएगा।', en: 'No listing has closed yet. When one closes it moves down here.' },
    'dl.post': { hi: 'पद', en: 'Post' },
    'dl.posts': { hi: 'संख्या', en: 'Posts' },
    'dl.qual': { hi: 'योग्यता', en: 'Qualification' },
    'dl.fee': { hi: 'फ़ीस', en: 'Fee' },
    'dl.mode': { hi: 'आवेदन', en: 'How to apply' },
    'dl.official': { hi: 'official notice', en: 'official notice' },
    'dl.verified': { hi: 'verified: 19 Dec 2026', en: 'verified: 19 Dec 2026' },
    'dl.seeNotice': { hi: 'विज्ञापन में देखें', en: 'see the notice' },
    'dl.disclaimer': {
      hi: 'यह जानकारी official notice से ली गई है; आवेदन से पहले official link पर एक बार देख लें।',
      en: 'This information comes from the official notice. Check the official link once before you apply.'
    },
    'dl.noFee': { hi: 'कोई फ़ीस नहीं', en: 'No fee' },
    'dl.paper': { hi: 'कागज़ी फॉर्म, डाक से', en: 'Paper form, by post' },
    'dl.online': { hi: 'Online', en: 'Online' },
    'dl.today': { hi: 'आज आखिरी दिन', en: 'Last day today' },
    'dl.tomorrow': { hi: 'कल आखिरी दिन', en: 'Last day tomorrow' },
    'dl.daysLeft': { hi: '{n} दिन बाकी', en: '{n} days left' },
    'dl.home': { hi: 'Gyaan Saathi', en: 'Gyaan Saathi' }
  };

  var lang = 'hi';
  var ts = '1';

  try {
    var savedLang = localStorage.getItem('gs_preview_lang');
    if (savedLang === 'hi' || savedLang === 'en') lang = savedLang;
    var savedTs = localStorage.getItem('gs_preview_ts');
    if (savedTs === '1' || savedTs === '2' || savedTs === '3') ts = savedTs;
  } catch (e) {}

  var qs = new URLSearchParams(location.search);
  if (qs.get('lang') === 'en' || qs.get('lang') === 'hi') lang = qs.get('lang');
  if (['1', '2', '3'].indexOf(qs.get('ts')) !== -1) ts = qs.get('ts');

  function t(key) {
    var entry = DICT[key];
    if (!entry) return null;
    return entry[lang] || entry.hi;
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v !== null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-aria'));
      if (v !== null) el.setAttribute('aria-label', v);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-title'));
      if (v !== null) el.setAttribute('title', v);
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-btn') === lang));
    });

    var titleKey = document.body.getAttribute('data-title-key') || 'doc.title';
    var title = t(titleKey);
    if (title) document.title = title;
  }

  function applyTs() {
    document.documentElement.setAttribute('data-ts', ts);
    document.querySelectorAll('[data-ts-btn]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-ts-btn') === ts));
    });
  }

  function daysLeft() {
    document.querySelectorAll('[data-lastdate]').forEach(function (el) {
      var parts = el.getAttribute('data-lastdate').split('-'); // yyyy-mm-dd
      if (parts.length !== 3) return;
      var target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      var now = new Date();
      var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      var diff = Math.round((target - today) / 86400000);
      var badge = el.querySelector('.dl-days');
      if (!badge) return;
      if (diff < 0) { badge.hidden = true; return; }
      var text;
      if (diff === 0) text = t('dl.today');
      else if (diff === 1) text = t('dl.tomorrow');
      else text = t('dl.daysLeft').replace('{n}', diff);
      badge.textContent = text;
      if (diff <= 2) el.classList.add('soon');
    });
  }

  function setLang(next) {
    lang = next;
    try { localStorage.setItem('gs_preview_lang', lang); } catch (e) {}
    applyLang();
    daysLeft();
  }

  function setTs(next) {
    ts = next;
    try { localStorage.setItem('gs_preview_ts', ts); } catch (e) {}
    applyTs();
  }

  document.addEventListener('click', function (ev) {
    var langBtn = ev.target.closest('[data-lang-btn]');
    if (langBtn) { setLang(langBtn.getAttribute('data-lang-btn')); return; }
    var tsBtn = ev.target.closest('[data-ts-btn]');
    if (tsBtn) { setTs(tsBtn.getAttribute('data-ts-btn')); }
  });

  applyLang();
  applyTs();
  daysLeft();
})();
