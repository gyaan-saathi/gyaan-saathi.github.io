/* Gyaan Saathi catalogue labels: course names and topic rules used by the
   home page search and by the preview of the new home page. */
window.GS_COURSES = {ba1:'बी.ए. प्रथम वर्ष',ba2:'बी.ए. द्वितीय वर्ष',ba3:'बी.ए. तृतीय वर्ष',ma1:'एम.ए. सेमेस्टर 1',ma2:'एम.ए. सेमेस्टर 2',ma3:'एम.ए. सेमेस्टर 3',ma4:'एम.ए. सेमेस्टर 4',maeng1:'एम.ए. अंग्रेज़ी साहित्य, सेमेस्टर 1',baeng1:'बी.ए. प्रथम वर्ष, अंग्रेज़ी साहित्य (Major I)',baeng2:'बी.ए. प्रथम वर्ष, अंग्रेज़ी साहित्य (Major 2)',mahindi1:'एम.ए. हिंदी, सेमेस्टर 1',mahindi2:'एम.ए. हिंदी, सेमेस्टर 2',maps:'संयुक्त / सामान्य अध्ययन',books:'पुस्तक-सारांश',jobs:'पुराना भर्ती-संग्रह'};;

window.GS_TOPIC_RULES = [
    ['mahindi1-paper2-prachin','प्राचीन एवं मध्यकालीन काव्य'],['mahindi1-paper3-katha','कथा साहित्य'],['mahindi2-paper4-prayojan','प्रयोजनमूलक हिंदी'],['mahindi2-paper3-hindi-kathetar','हिंदी कथेतर गद्य साहित्य'],['mahindi2-paper2-adhunik','आधुनिक काव्य'],['mahindi2-paper1-bhartiya','भारतीय साहित्यशास्त्र'],['mahindi1-paper4-hindi-bhasha','हिंदी भाषा एवं भाषा विज्ञान'],['mahindi1-paper1-hindi-sahitya-ka-itihas','हिंदी साहित्य का इतिहास'],['maeng1-cc11-poetry|baeng2-major2-study-of-poetry','अंग्रेज़ी कविता'],['baeng1-major1-study-of-drama|maeng1-cc12-drama','अंग्रेज़ी नाटक'],['ba1-hindi-vyakaran','हिंदी व्याकरण'],['shukanasa|shukanasopadesha','शुकनासोपदेश'],['raghuvamsa','रघुवंश'],['shakuntala','अभिज्ञानशाकुन्तल'],['meghaduta','मेघदूत'],['nalacampu|campu','नलचम्पू'],['kavyaprakasha','काव्यप्रकाश'],['kavyamimamsa','काव्यमीमांसा'],['dhvanyaloka|dhvani','ध्वन्यालोक / ध्वनि'],['vakrokti','वक्रोक्तिजीवित'],['uttararamac','उत्तररामचरित'],['dasarupaka|rupaka|natya|abhinaya|patra|stage|rasayojana|sandhi5|nayika','नाट्यशास्त्र / रूपक'],['vedantasara','वेदान्तसार'],['manu[127]|manusm','मनुस्मृति'],['yajnavalkya','याज्ञवल्क्यस्मृति'],['arthasangraha','अर्थसंग्रह'],['arthasastra|arthashastra','अर्थशास्त्र'],['kiratarjuniya','किरातार्जुनीय'],['gita2|gitadarshana','गीता / गीतादर्शन'],['isha18|katha18','उपनिषद्'],['samasa|karaka|vyakaran|vachya|krt10|taddhita|tap1|dhak1|ngin1|sanskrit-lekhan','व्याकरण / संस्कृत-लेखन'],['bhasha|dialect|discourse','भाषाविज्ञान'],['chandas|chhanda|srag1','छन्द'],['alankara|bhamaha|sahityashastriya|shakti|lakshana|rasa4|guna5|kavyabheda|vidha4|giti1','काव्यशास्त्र / अलंकार'],['mudrarakshasa','मुद्राराक्षस'],['mrcchakatika','मृच्छकटिक'],['darshan|darshana|yoga|sankhya','दर्शन'],['curriculum|syllabus|study-index','पाठ्यक्रम / अध्ययन-पथ']
  ];;

/* Home page course tiles: two levels, one neutral order inside each, every tile
   the same weight. Short labels are only for the tiles; the filter dropdown keeps
   the full GS_COURSES names. A course with its own study page links there and its
   count comes from GS_COURSE_PAGES below (update it when that page's count changes);
   the B.A./M.A. courses filter the library on this page and their count is read
   from gs-data.js. */
window.GS_TILE_LABELS = {
  ba1:'बी.ए. प्रथम वर्ष', ba2:'बी.ए. द्वितीय वर्ष', ba3:'बी.ए. तृतीय वर्ष',
  baeng1:'बी.ए. अंग्रेज़ी (Major I)', baeng2:'बी.ए. अंग्रेज़ी (Major 2)',
  ma1:'एम.ए. सेमेस्टर 1', ma2:'एम.ए. सेमेस्टर 2', ma3:'एम.ए. सेमेस्टर 3', ma4:'एम.ए. सेमेस्टर 4',
  mahindi1:'एम.ए. हिंदी, सेमेस्टर 1', mahindi2:'एम.ए. हिंदी, सेमेस्टर 2',
  maeng1:'एम.ए. अंग्रेज़ी, सेमेस्टर 1', maps:'संयुक्त / सामान्य अध्ययन'
};

window.GS_COURSE_PAGES = {
  bsc:{label:'बी.एस-सी.', path:'study/bsc/', count:9},
  bcom:{label:'बी.कॉम.', path:'study/bcom/', count:17},
  msc:{label:'एम.एस-सी.', path:'study/msc/', count:82},
  mcom:{label:'एम.कॉम.', path:'study/mcom/', count:16},
  'ma-sanskrit':{label:'एम.ए. संस्कृत', path:'study/ma-sanskrit/', count:12}
};

window.GS_TILE_SECTIONS = [
  {title:'स्नातक', note:'B.A. (वार्षिक), B.Sc. और B.Com — स्नातक स्तर की सामग्री, सेमेस्टर और वर्ष के हिसाब से।',
   keys:['ba1','ba2','ba3','baeng1','baeng2','bsc','bcom']},
  {title:'स्नातकोत्तर', note:'M.A. (सेमेस्टर 1-4), M.A. हिंदी, M.A. अंग्रेज़ी, M.Sc. और M.Com — परास्नातक स्तर की सामग्री।',
   keys:['ma1','ma2','ma3','ma4','mahindi1','mahindi2','maeng1','msc','mcom','ma-sanskrit','maps']}
];
