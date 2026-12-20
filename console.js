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
  function splitBtns() {
    var btns = document.querySelectorAll('#root button');
    for (var k = 0; k < btns.length; k++) {
      var b = btns[k];
      if (b.children.length) continue;
      var t = (b.textContent || '').trim();
      if (!t || t.indexOf('\u00b7') < 0) continue;
      var i = t.search(/[\u0600-\u06FF]/);
      if (i < 0) continue;
      var en = t.slice(0, i).replace(/[\u00b7\s]+$/, '').trim();
      var ar = t.slice(i).replace(/^[\u00b7\s]+/, '').trim();
      if (!en || !ar) continue;
      b.textContent = '';
      var s1 = document.createElement('span'); s1.className = 'btn-en'; s1.textContent = en;
      var s2 = document.createElement('span'); s2.className = 'btn-ar'; s2.lang = 'ar'; s2.dir = 'rtl'; s2.textContent = ar;
      b.appendChild(s1); b.appendChild(s2); b.classList.add('split-bi');
    }
  }
  var root = document.getElementById('root');
  if (root) new MutationObserver(function(){split();fixName();splitBtns();}).observe(root, { childList: true, subtree: true, characterData: true });
  split();
  fixName();
  splitBtns();
})();

/* The share notice sits in <body> under the fixed app. Report its real height so
   the app can start below it. Presentation only: no storage, no keys, no sending. */
(function () {
  'use strict';
  function measure() {
    var n = document.querySelector('.ms-personal');
    var h = n ? Math.ceil(n.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--ms-nh', h + 'px');
  }
  measure();
  addEventListener('resize', measure);
  addEventListener('load', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  setTimeout(measure, 300);
  setTimeout(measure, 1200);
})();
