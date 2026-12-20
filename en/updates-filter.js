(function(){'use strict';
var search=document.getElementById('search'),topic=document.getElementById('topic'),location=document.getElementById('location');
if(!search||!topic||!location)return;
var cards=Array.prototype.slice.call(document.querySelectorAll('.update-card'));
var countEl=document.getElementById('count'),emptyEl=document.getElementById('empty');
function filter(){var q=search.value.trim().toLocaleLowerCase(),count=0;
cards.forEach(function(c){var show=(!q||c.textContent.toLocaleLowerCase().indexOf(q)>-1)&&(!topic.value||c.dataset.topic===topic.value)&&(!location.value||c.dataset.location===location.value);c.hidden=!show;if(show)count++;});
countEl.textContent=count+(count===1?' update':' updates');
if(emptyEl)emptyEl.hidden=count!==0;}
search.addEventListener('input',filter);topic.addEventListener('change',filter);location.addEventListener('change',filter);
if(new URLSearchParams(window.location.search).get('topic')==='jobs')topic.value='Job';
filter();
var today=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});
cards.forEach(function(c){if(c.dataset.end&&today>c.dataset.end){var date=c.querySelector('.date-line');if(date){date.textContent+=' \u00b7 date has passed; check the official source for a newer notice';date.classList.add('expired');}}});
var edition=document.querySelector('meta[name="gs-edition"]');
var note=document.getElementById('freshness');
if(edition&&note&&today>edition.getAttribute('content')){note.classList.add('stale');
note.textContent='This is an older edition from '+edition.getAttribute('content')+'. Later information is not included. Check the original source again before applying or travelling.';}
})();
