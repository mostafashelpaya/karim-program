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

/* the notice strip's real height, so the fixed app shell starts below it */
(function(){
  function measure(){
    var n=document.querySelector('.ms-personal');
    var h=n?Math.ceil(n.getBoundingClientRect().height):0;
    if(h) document.documentElement.style.setProperty('--ms-nh', h+'px');
  }
  measure();
  addEventListener('resize',measure);
  addEventListener('load',measure);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(measure);
  setTimeout(measure,300); setTimeout(measure,1200);
})();
/* inner pages keep the program header, and the week rail comes along */
(function () {
  'use strict';
  var PROG = null, RAIL = null;
  function q(s, r) { return (r || document).querySelector(s); }
  function inner() { return /^#\/(move|day)/.test(location.hash || ''); }
  function run() {
    var t = q('#root .file-title');
    if (!t) return;
    var f = q('#root .file-fact');
    if (!inner()) {
      var txt = (t.textContent || '').trim();
      if (txt) PROG = { t: txt, f: f ? (f.textContent || '').trim() : '' };
      var w = q('#root .karim-weeks');
      if (w) RAIL = w.cloneNode(true);
      return;
    }
    if (!PROG || !PROG.t) PROG = { t: 'Karim \u00b7 \u0643\u0631\u064a\u0645', f: '4 days \u00b7 8 weeks | \u0664 \u0623\u064a\u0627\u0645 \u00b7 \u0668 \u0623\u0633\u0627\u0628\u064a\u0639' };
    var ex = (t.textContent || '').trim();
    if (t.textContent !== PROG.t) t.textContent = PROG.t;
    if (f && PROG.f && (f.textContent || '').trim() !== PROG.f) { f.textContent = PROG.f; f.dataset.split = '0'; }
    var flow = q('#root .karim-flow');
    if (!flow) return;
    var ph = q(':scope > .pagehead', flow);
    if (!ph && ex && ex !== PROG.t) {
      ph = document.createElement('div'); ph.className = 'pagehead';
      var h = document.createElement('p'); h.className = 'kh1'; h.textContent = ex;
      ph.appendChild(h);
      flow.insertBefore(ph, flow.firstChild);
    }
    if (ph) {
      var back = null;
      [].forEach.call(flow.querySelectorAll('a'), function (a) {
        if (!back && /session|\u0627\u0644\u062c\u0644\u0633\u0629/i.test(a.textContent || '')) back = a;
      });
      if (back && back.parentElement !== ph) { back.className = 'kback'; ph.insertBefore(back, ph.firstChild); }
    }
    var main = q('#root main.file-card');
    if (main && RAIL && window.innerWidth >= 1100) {
      main.classList.add('withrail');
      if (!q('#root .krail')) {
        var rail = RAIL.cloneNode(true);
        rail.className = RAIL.className + ' krail';
        main.appendChild(rail);
      }
    }
  }
  function start() {
    run();
    var r = document.getElementById('root');
    if (r) new MutationObserver(run).observe(r, { childList: true, subtree: true });
    addEventListener('hashchange', function () { setTimeout(run, 80); });
    addEventListener('resize', run);
    setTimeout(run, 500); setTimeout(run, 1500);
  }
  if (document.readyState !== 'loading') start(); else document.addEventListener('DOMContentLoaded', start);
})();
