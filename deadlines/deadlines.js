/* समय-सीमा बोर्ड: "कितने दिन बाकी" badge, the soon marker, the open count and
   the closed rows at the bottom. The dates themselves are written in the page. */
(function () {
  'use strict';
  var rows = document.querySelectorAll('[data-lastdate]');
  if (!rows.length) return;

  var now = new Date();
  var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var closedRows = [];
  var openCount = 0;

  Array.prototype.forEach.call(rows, function (row) {
    var raw = row.getAttribute('data-lastdate');
    var parts = raw ? raw.split('-') : [];
    if (parts.length !== 3) { openCount++; return; }
    var target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    var diff = Math.round((target - today) / 86400000);
    /* a row can carry its own closing time: after that hour it is no longer open */
    var rawTime = row.getAttribute('data-lasttime');
    if (diff === 0 && rawTime) {
      var hm = rawTime.split(':');
      var closes = new Date(target.getTime());
      closes.setHours(Number(hm[0]), Number(hm[1]) || 0, 0, 0);
      if (now > closes) diff = -1;
    }
    var badge = row.querySelector('.dl-days');
    if (diff < 0) {
      if (badge) {
        badge.textContent = 'बंद हो चुका · Closed';
        badge.classList.add('closed');
        badge.hidden = false;
      }
      row.classList.remove('soon');
      closedRows.push(row);
      return;
    }
    openCount++;
    if (diff <= 2) row.classList.add('soon');
    if (!badge) return;
    if (diff === 0) badge.textContent = 'आज आखिरी दिन';
    else if (diff === 1) badge.textContent = 'कल आखिरी दिन';
    else badge.textContent = diff + ' दिन बाकी';
  });

  /* closed rows go to the end of their own list, open ones stay on top */
  closedRows.forEach(function (row) {
    if (row.parentNode) row.parentNode.appendChild(row);
  });

  /* the header count is computed, never typed by hand */
  var countEl = document.querySelector('.dl-count');
  if (countEl) countEl.textContent = openCount + ' खुले · ' + openCount + ' open';
  var heroEl = document.querySelector('.dl-open-hero');
  if (heroEl) heroEl.textContent = openCount + ' अभी खुले · ' + openCount + ' open now';
})();
