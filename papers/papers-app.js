(function(){
  var COURSE=localStorage.getItem('gs-pyq-course')||'BA';
  var SUB='all', UNIT='all', Q='';
  var $=function(id){return document.getElementById(id)};
  var UNITLABEL={BA:{'1':'1st वर्ष','2':'2nd वर्ष','3':'3rd वर्ष','4':'4th वर्ष','':'वर्ष स्पष्ट नहीं'},
                 MA:{'1':'सेमेस्टर 1','2':'सेमेस्टर 2','3':'सेमेस्टर 3','4':'सेमेस्टर 4','':'सेमेस्टर स्पष्ट नहीं'}};
  function entries(){return PAPERS.filter(function(e){return e.course===COURSE})}
  function subjList(){var s={};entries().forEach(function(e){s[e.subject]=1});return Object.keys(s).sort()}
  function unitList(){var s={};entries().forEach(function(e){s[e.unit]=1});return Object.keys(s).sort(function(a,b){return (a||'9')>(b||'9')?1:-1})}
  function buildSelects(){
    var ss=$('subject'); ss.innerHTML='<option value="all">सभी विषय</option>'+subjList().map(function(s){return '<option value="'+esc(s)+'">'+esc(s)+'</option>'}).join('');
    var us=$('unit'); us.innerHTML='<option value="all">सभी</option>'+unitList().map(function(u){return '<option value="'+u+'">'+esc(UNITLABEL[COURSE][u]||u)+'</option>'}).join('');
    ss.value=SUB; us.value=UNIT;
  }
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function label(e){
    var parts=[];
    if(e.unit) parts.push(UNITLABEL[e.course][e.unit]);
    if(e.session) parts.push(e.session);
    return parts.join(' · ');
  }
  function render(){
    var list=entries().filter(function(e){
      if(SUB!=='all'&&e.subject!==SUB) return false;
      if(UNIT!=='all'&&e.unit!==UNIT) return false;
      if(Q&&(e.paper+' '+e.subject).toLowerCase().indexOf(Q)<0) return false;
      return true;
    });
    $('count').textContent=list.length+' प्रश्नपत्र';
    if(!list.length){$('list').innerHTML='<p class="empty">इस चयन में कोई पत्र नहीं मिला। दूसरा विषय या वर्ष चुनिए।</p>';return}
    var bySub={};list.forEach(function(e){(bySub[e.subject]=bySub[e.subject]||[]).push(e)});
    var html='';
    Object.keys(bySub).sort().forEach(function(s){
      var items=bySub[s], byUnit={};
      items.forEach(function(e){(byUnit[e.unit]=byUnit[e.unit]||[]).push(e)});
      html+='<section class="subject-block"><div class="subject-head"><h3>'+esc(s)+'</h3><span>'+items.length+' पत्र</span></div>';
      Object.keys(byUnit).sort(function(a,b){return (a||'9')>(b||'9')?1:-1}).forEach(function(u){
        html+='<p class="group-title">'+esc(UNITLABEL[COURSE][u]||u)+'</p><div class="group">';
        byUnit[u].sort(function(a,b){return (b.session||'').localeCompare(a.session||'')||a.paper.localeCompare(b.paper)}).forEach(function(e){
          html+='<div class="row"><span class="name">'+esc(e.paper)+'</span>'+
            (e.session?'<span class="badge">'+esc(e.session)+'</span>':'<span class="badge warn">सत्र स्पष्ट नहीं</span>')+
            (e.supp?'<span class="badge supp">अनुपूरक</span>':'')+
            '<span class="acts"><a class="button" href="'+e.file+'" target="_blank" rel="noopener">PDF खोलें</a>'+
            '<a class="button secondary" href="'+e.file+'" download>डाउनलोड</a></span></div>';
        });
        html+='</div>';
      });
      html+='</section>';
    });
    $('list').innerHTML=html;
  }
  function coverage(){
    var es=entries(), subs=subjList(), units=unitList();
    var head='<thead><tr><th>विषय</th>'+units.map(function(u){return '<th>'+esc(UNITLABEL[COURSE][u]||u)+'</th>'}).join('')+'<th>कुल</th></tr></thead>';
    var body='', missing=[];
    subs.forEach(function(s){
      var row='<tr><td>'+esc(s)+'</td>',tot=0,zeros=[];
      units.forEach(function(u){
        var n=es.filter(function(e){return e.subject===s&&e.unit===u}).length;tot+=n;
        if(!n) zeros.push(u);
        row+='<td class="'+(n?'':'zero')+'">'+(n||'—')+'</td>';
      });
      row+='<td><strong>'+tot+'</strong></td></tr>';body+=row;
      if(zeros.length) missing.push(s+' — '+(zeros.map(function(u){return UNITLABEL[COURSE][u]||u}).join(', ')));
    });
    $('coverageTable').innerHTML='<table class="coverage">'+head+'<tbody>'+body+'</tbody></table>';
    $('missingLine').innerHTML=missing.length?('<strong>इनमें पत्र नहीं मिले:</strong> '+missing.map(esc).join(' · ')):'सभी सूचीबद्ध विषयों के पत्र उपलब्ध हैं।';
  }
  function meta(){
    var es=entries();
    $('meta-total').textContent=PAPERS.length+' पत्र';
    var parts=[];
    ['BA','MA'].forEach(function(c){var n=PAPERS.filter(function(e){return e.course===c}).length;if(n)parts.push(c+': '+n)});
    $('meta-subjects').textContent=parts.join(' · ')||'—';
  }
  function switchCourse(c){COURSE=c;SUB='all';UNIT='all';Q='';$('q').value='';
    document.querySelectorAll('.tab').forEach(function(b){var on=b.dataset.course===c;b.classList.toggle('active',on);b.setAttribute('aria-selected',on?'true':'false')});
    localStorage.setItem('gs-pyq-course',c);buildSelects();render();coverage()}
  document.querySelectorAll('.tab').forEach(function(b){b.addEventListener('click',function(){switchCourse(b.dataset.course)})});
  $('subject').addEventListener('change',function(e){SUB=e.target.value;render()});
  $('unit').addEventListener('change',function(e){UNIT=e.target.value;render()});
  $('q').addEventListener('input',function(e){Q=e.target.value.trim().toLowerCase();render()});
  switchCourse(COURSE);meta();
})();
