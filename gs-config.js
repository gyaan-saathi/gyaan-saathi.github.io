/* Gyaan Saathi catalogue labels: course names and topic rules used by the
   home page search and by the preview of the new home page. */
window.GS_COURSES = {ba1:'बी.ए. प्रथम वर्ष',ba2:'बी.ए. द्वितीय वर्ष',ba3:'बी.ए. तृतीय वर्ष',ma1:'एम.ए. सेमेस्टर 1',ma2:'एम.ए. सेमेस्टर 2',ma3:'एम.ए. सेमेस्टर 3',ma4:'एम.ए. सेमेस्टर 4',maeng1:'एम.ए. अंग्रेज़ी साहित्य, सेमेस्टर 1',baeng1:'बी.ए. प्रथम वर्ष, अंग्रेज़ी साहित्य (Major I)',baeng2:'बी.ए. प्रथम वर्ष, अंग्रेज़ी साहित्य (Major 2)',mahindi1:'एम.ए. हिंदी, सेमेस्टर 1',mahindi2:'एम.ए. हिंदी, सेमेस्टर 2',mahindi3:'एम.ए. हिंदी, सेमेस्टर 3',maps:'संयुक्त / सामान्य अध्ययन',books:'पुस्तक-सारांश',jobs:'पुराना भर्ती-संग्रह'};;

/* Course keys for the guides that live on their own hand-built course pages
   (B.Com, M.Com, M.A. History, B.Sc., M.Sc.). The keys carry the year,
   semester or subject so the library can filter them like any other course. */
Object.assign(window.GS_COURSES, {
  'bcom-y1':'बी.कॉम. प्रथम वर्ष', 'bcom-s1':'बी.कॉम. सेमेस्टर 1', 'bcom-s2':'बी.कॉम. सेमेस्टर 2', 'bcom-y3':'बी.कॉम. तृतीय वर्ष',
  'mcom-s1':'एम.कॉम. सेमेस्टर 1', 'mcom-s2':'एम.कॉम. सेमेस्टर 2', 'mcom-s3':'एम.कॉम. सेमेस्टर 3', 'mcom-s4':'एम.कॉम. सेमेस्टर 4',
  'mahis-s1':'एम.ए. इतिहास सेमेस्टर 1', 'mahis-s2':'एम.ए. इतिहास सेमेस्टर 2',
  'bsc-biochem':'बी.एस-सी. Biochemistry', 'bsc-physics':'बी.एस-सी. Physics (Honours)',
  'msc-biochem':'एम.एस-सी. Biochemistry', 'msc-biochem1y':'एम.एस-सी. Biochemistry (1-वर्षीय)',
  'msc-textile1y':'एम.एस-सी. Textile & Clothing (1-वर्षीय)', 'msc-textile2y':'एम.एस-सी. Textile & Clothing (2-वर्षीय)',
  'msc-pharmchem':'एम.एस-सी. Pharmaceutical Chemistry', 'msc-pharmchem2y':'एम.एस-सी. Pharmaceutical Chemistry (2-वर्षीय)',
  'msc-physics':'एम.एस-सी. Physics',
  'mscphy2y-s3':'एम.एस-सी. भौतिकी (दो वर्षीय), सेमेस्टर 3',
  'bscbio-s1':'बी.एस-सी. जैव-रसायन, सेमेस्टर 1', 'bscbio-s2':'बी.एस-सी. जैव-रसायन, सेमेस्टर 2', 'bscbio-s3':'बी.एस-सी. जैव-रसायन, सेमेस्टर 3', 'bscbio-s4':'बी.एस-सी. जैव-रसायन, सेमेस्टर 4', 'bscbio-s5':'बी.एस-सी. जैव-रसायन, सेमेस्टर 5', 'bscbio-s6':'बी.एस-सी. जैव-रसायन, सेमेस्टर 6'
});

window.GS_TOPIC_RULES = [
    ['mahindi1-paper2-prachin','प्राचीन एवं मध्यकालीन काव्य'],['mahindi1-paper3-katha','कथा साहित्य'],['mahindi2-paper4-prayojan','प्रयोजनमूलक हिंदी'],['mahindi2-paper3-hindi-kathetar','हिंदी कथेतर गद्य साहित्य'],['mahindi2-paper2-adhunik','आधुनिक काव्य'],['mahindi2-paper1-bhartiya','भारतीय साहित्यशास्त्र'],['mahindi1-paper4-hindi-bhasha','हिंदी भाषा एवं भाषा विज्ञान'],['mahindi1-paper1-hindi-sahitya-ka-itihas','हिंदी साहित्य का इतिहास'],['maeng1-cc11-poetry|baeng2-major2-study-of-poetry','अंग्रेज़ी कविता'],['baeng1-major1-study-of-drama|maeng1-cc12-drama','अंग्रेज़ी नाटक'],['ba1-hindi-vyakaran','हिंदी व्याकरण'],['shukanasa|shukanasopadesha','शुकनासोपदेश'],['raghuvamsa','रघुवंश'],['shakuntala','अभिज्ञानशाकुन्तल'],['meghaduta','मेघदूत'],['nalacampu|campu','नलचम्पू'],['kavyaprakasha','काव्यप्रकाश'],['kavyamimamsa','काव्यमीमांसा'],['dhvanyaloka|dhvani','ध्वन्यालोक / ध्वनि'],['vakrokti','वक्रोक्तिजीवित'],['uttararamac','उत्तररामचरित'],['dasarupaka|rupaka|natya|abhinaya|patra|stage|rasayojana|sandhi5|nayika','नाट्यशास्त्र / रूपक'],['vedantasara','वेदान्तसार'],['manu[127]|manusm','मनुस्मृति'],['yajnavalkya','याज्ञवल्क्यस्मृति'],['arthasangraha','अर्थसंग्रह'],['arthasastra|arthashastra','अर्थशास्त्र'],['kiratarjuniya','किरातार्जुनीय'],['gita2|gitadarshana','गीता / गीतादर्शन'],['isha18|katha18','उपनिषद्'],['samasa|karaka|vyakaran|vachya|krt10|taddhita|tap1|dhak1|ngin1|sanskrit-lekhan','व्याकरण / संस्कृत-लेखन'],['bhasha|dialect|discourse','भाषाविज्ञान'],['chandas|chhanda|srag1','छन्द'],['alankara|bhamaha|sahityashastriya|shakti|lakshana|rasa4|guna5|kavyabheda|vidha4|giti1','काव्यशास्त्र / अलंकार'],['mudrarakshasa','मुद्राराक्षस'],['mrcchakatika','मृच्छकटिक'],['darshan|darshana|yoga|sankhya','दर्शन'],['curriculum|syllabus|study-index','पाठ्यक्रम / अध्ययन-पथ']
  ];;

/* Home page and course pages: one entry per programme actually on the site.
   level: ug / pg. type 'library' = its page is driven by gs-data.js (counts come
   from the records, never typed by hand). type 'page' = its page is a hand-built
   guide list, so its count lives here and must be updated when that page changes.
   years: the year/semester tiles shown at the top of that programme's page. */
window.GS_PROGRAMMES = [
  {key:'ba', label:'बी.ए.', level:'ug', type:'library', page:'study/ba/',
   courses:['ba1','ba2','ba3','baeng1','baeng2'],
   years:[{label:'वर्ष 1', courses:['ba1','baeng1','baeng2']},
          {label:'वर्ष 2', courses:['ba2']},
          {label:'वर्ष 3', courses:['ba3']}]},
  {key:'bsc', label:'बी.एस-सी.', level:'ug', type:'page', page:'study/bsc/',
   courses:['bsc-biochem','bsc-physics']},
  {key:'bsc-biochemistry', label:'बी.एस-सी. बायोकेमिस्ट्री', level:'ug', type:'page', page:'study/bsc-biochemistry/',
   courses:['bscbio-s1','bscbio-s2','bscbio-s3','bscbio-s4','bscbio-s5','bscbio-s6']},
  {key:'bcom', label:'बी.कॉम.', level:'ug', type:'page', page:'study/bcom/',
   courses:['bcom-y1','bcom-s1','bcom-s2','bcom-y3']},

  {key:'ma-sanskrit', label:'एम.ए. संस्कृत', level:'pg', type:'library', page:'study/ma-sanskrit/',
   courses:['ma1','ma2','ma3','ma4'],
   years:[{label:'सेमेस्टर 1', courses:['ma1']},
          {label:'सेमेस्टर 2', courses:['ma2']},
          {label:'सेमेस्टर 3', courses:['ma3']},
          {label:'सेमेस्टर 4', courses:['ma4']}]},
  {key:'ma-history', label:'एम.ए. इतिहास', level:'pg', type:'page', page:'study/ma-history/',
   courses:['mahis-s1','mahis-s2']},
  {key:'ma-hindi', label:'एम.ए. हिंदी', level:'pg', type:'library', page:'study/ma-hindi/',
   courses:['mahindi1','mahindi2','mahindi3'],
   years:[{label:'सेमेस्टर 1', courses:['mahindi1']},
          {label:'सेमेस्टर 2', courses:['mahindi2']}]},
  {key:'ma-english', label:'एम.ए. अंग्रेज़ी', level:'pg', type:'library', page:'study/ma-english/',
   courses:['maeng1'],
   years:[{label:'सेमेस्टर 1', courses:['maeng1']}]},
  {key:'msc', label:'एम.एस-सी.', level:'pg', type:'page', page:'study/msc/',
   courses:['msc-biochem','msc-biochem1y','msc-textile1y','msc-textile2y','msc-pharmchem','msc-pharmchem2y','msc-physics']},
  {key:'msc-physics-2y', label:'एम.एस-सी. भौतिकी (दो वर्षीय)', level:'pg', type:'page', page:'study/msc-physics/',
   courses:['mscphy2y-s3']},
  {key:'mcom', label:'एम.कॉम.', level:'pg', type:'page', page:'study/mcom/',
   courses:['mcom-s1','mcom-s2','mcom-s3','mcom-s4']},
  {key:'general', label:'संयुक्त / सामान्य अध्ययन', level:'pg', type:'library', page:'study/general/',
   courses:['maps'], years:[]},

  /* Two small legacy lists that are not a course but are part of the library;
     they get their own tiles so the home tiles and the library count agree. */
  {key:'books', label:'पुस्तक-सारांश', level:'other', type:'library', page:'library/?course=books',
   courses:['books'], years:[]},
  {key:'jobs', label:'पुराना भर्ती-संग्रह', level:'other', type:'library', page:'library/?course=jobs',
   courses:['jobs'], years:[]}
];
