/* बड़ा अक्षर (text size) — shared control for every page.
   Adds अ− / अ / अ+ to the site menu (or a small floating control on pages
   without a menu) and remembers the choice in localStorage. */
(function () {
  'use strict';

  var KEY = 'gs_textsize';
  var root = document.documentElement;

  function read() {
    try {
      var v = localStorage.getItem(KEY);
      return (v === '2' || v === '3') ? v : '1';
    } catch (e) { return '1'; }
  }

  function apply(v) {
    if (v === '1') root.removeAttribute('data-ts');
    else root.setAttribute('data-ts', v);
    var buttons = document.querySelectorAll('[data-gs-ts]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-gs-ts') === v));
    }
  }

  var current = read();
  apply(current);

  var STEPS = [
    ['1', 'अ−', 'छोटा अक्षर'],
    ['2', 'अ', 'सामान्य अक्षर'],
    ['3', 'अ+', 'बड़ा अक्षर']
  ];

  function build() {
    var box = document.createElement('span');
    box.className = 'gs-tsize';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'अक्षर का आकार');
    for (var i = 0; i < STEPS.length; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-gs-ts', STEPS[i][0]);
      b.setAttribute('aria-pressed', String(STEPS[i][0] === current));
      b.setAttribute('title', STEPS[i][2]);
      b.setAttribute('aria-label', STEPS[i][2]);
      b.textContent = STEPS[i][1];
      box.appendChild(b);
    }
    box.addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('button[data-gs-ts]') : null;
      if (!btn) return;
      current = btn.getAttribute('data-gs-ts');
      try { localStorage.setItem(KEY, current); } catch (e) {}
      apply(current);
    });
    return box;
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
        li.className = 'gs-tsize-item';
        li.appendChild(control);
        ul.insertBefore(li, ul.firstChild);
      } else {
        nav.insertBefore(control, nav.firstChild);
      }
    } else {
      control.className += ' gs-float';
      document.body.appendChild(control);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
