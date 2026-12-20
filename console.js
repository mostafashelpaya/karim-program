/* Console decoration for Karim: split the mixed meta line so each run reads in its own direction. Presentation only. */
(function () {
  'use strict';
  function split() {
    var p = document.querySelector('#root .file-fact');
    if (!p || p.dataset.split === '1') return;
    var raw = (p.textContent || '').trim();
    if (!raw) return;
    var i = raw.search(/[\u0600-\u06FF]/);
    if (i < 0) { p.dataset.split = '1'; return; }
    var en = raw.slice(0, i).replace(/[|·\s]+$/, '').trim();
    var arText = raw.slice(i).replace(/^[|·\s]+/, '').trim();
    p.dataset.split = '1';
    p.textContent = '';
    var a = document.createElement('span'); a.className = 'meta-en'; a.textContent = en; p.appendChild(a);
    var sep = document.createElement('span'); sep.className = 'meta-sep'; sep.textContent = ' · '; p.appendChild(sep);
    var b = document.createElement('span'); b.className = 'meta-ar'; b.lang = 'ar'; b.dir = 'rtl'; b.textContent = arText; p.appendChild(b);
  }
  function fixName() {
    var p = document.querySelector('#root .karim-name');
    if (!p || p.dataset.fixed === '1') return;
    var t = (p.textContent || '');
    var i = t.indexOf(' · ');
    if (i > 0) { p.textContent = t.slice(0, i).trim(); }
    p.dataset.fixed = '1';
  }
  var root = document.getElementById('root');
  if (root) new MutationObserver(function(){split();fixName();}).observe(root, { childList: true, subtree: true });
  split();
  fixName();
})();
