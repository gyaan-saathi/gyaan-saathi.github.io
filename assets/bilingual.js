/* Bilingual guide toggle: English lines stay visible by default; the button
   hides or shows them and the choice is remembered on this device. */
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('gs_bi'); } catch (e) {}
  if (saved === 'off') root.setAttribute('data-bi', 'off');

  function label(btn, on) {
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.textContent = on ? 'English: on' : 'English: off';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.bi-toggle');
    if (!btn) return;
    var on = root.getAttribute('data-bi') !== 'off';
    label(btn, on);
    btn.addEventListener('click', function () {
      on = !on;
      if (on) { root.removeAttribute('data-bi'); } else { root.setAttribute('data-bi', 'off'); }
      try { localStorage.setItem('gs_bi', on ? 'on' : 'off'); } catch (e) {}
      label(btn, on);
    });
  });
})();
