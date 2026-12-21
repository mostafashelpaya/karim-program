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
  var ST = document.createElement('style');
  ST.textContent = 'html.k-inner #root .file-title{font-size:0!important}'
    + 'html.k-inner #root .file-title::after{content:"Karim \u00b7 \u0643\u0631\u064a\u0645";font-size:15px;font-weight:800;letter-spacing:-.01em;line-height:1.2;color:inherit}'
    + 'html.k-inner #root .file-fact{display:none!important}'
    + 'html.k-inner #root .karim-name{display:none!important}'
    + 'html.k-inner #root .pagehead{max-width:1180px!important;margin:0 auto!important;padding:8px 14px 10px!important;width:100%!important;box-sizing:border-box!important}'
    + '@media (min-width:1000px){html.k-inner #root .karim-flow{grid-template-rows:auto auto auto 1fr!important}'
    + 'html.k-inner #root .karim-flow > .pagehead{grid-column:1/-1!important;grid-row:2!important;max-width:none!important;padding:0 0 10px!important}'
    + 'html.k-inner #root .karim-weeks{grid-row:3/span 8!important}'
    + 'html.k-inner #root .karim-flow > .karim-block{grid-row:3!important}'
    + 'html.k-inner #root .karim-flow > .karim-status{grid-row:4!important}'
    + 'html.k-inner #root .karim-flow > .karim-list{grid-row:5!important}'
    + 'html.k-inner #root .karim-flow > .karim-small{grid-row:6!important}'
    + 'html.k-inner #root .karim-flow > .karim-note{grid-row:7!important}'
    + 'html.k-inner #root .karim-flow > .karim-footer{grid-row:8!important}}';
  document.head.appendChild(ST);
  function q(s, r) { return (r || document).querySelector(s); }
  function inner() { return /^#\/(move|day)/.test(location.hash || ''); }
  function run() {
    var t = q('#root .file-title');
    if (!t) return;
    var f = q('#root .file-fact');
    if (!inner()) {
      var txt = (t.textContent || '').trim();
      if (txt) PROG = { t: txt, f: f ? (f.textContent || '').trim() : '' };
      document.documentElement.classList.remove('k-inner');
      var w = q('#root .karim-weeks');
      if (w) RAIL = w.cloneNode(true);
      return;
    }
    if (!PROG || !PROG.t) PROG = { t: 'Karim \u00b7 \u0643\u0631\u064a\u0645', f: '4 days \u00b7 8 weeks' };
    document.documentElement.classList.add('k-inner');
    var ex = (t.textContent || '').trim();
    var flow = q('#root .karim-flow');
    if (!flow) return;
    var hdr = q(':scope > .file-header', flow);
    var ph = q(':scope > .pagehead', flow);
    if (!ph) { ph = document.createElement('div'); ph.className = 'pagehead'; }
    if (hdr ? ph.previousElementSibling !== hdr : flow.firstElementChild !== ph) {
      flow.insertBefore(ph, hdr ? hdr.nextSibling : flow.firstChild);
    }
    var back = null;
    [].forEach.call(document.querySelectorAll('#root a'), function (a) {
      if (!back && /session|\u0627\u0644\u062c\u0644\u0633\u0629/i.test(a.textContent || '')) back = a;
    });
    if (back && back.parentElement !== ph) { back.className = 'kback'; ph.insertBefore(back, ph.firstChild); }
    var h = q('.kh1', ph);
    if (!h) { h = document.createElement('p'); h.className = 'kh1'; ph.appendChild(h); }
    if (ex && h.textContent !== ex) h.textContent = ex;
    var ar = q('#root .karim-name');
    var arT = ar ? (ar.textContent || '').trim() : '';
    if (arT) {
      var ha = q('.kh1-ar', ph);
      if (!ha) { ha = document.createElement('p'); ha.className = 'kh1-ar'; ha.setAttribute('lang', 'ar'); ph.appendChild(ha); }
      if (ha.textContent !== arT) ha.textContent = arT;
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
    addEventListener('hashchange', function () { setTimeout(run, 80); setTimeout(run, 600); });
    addEventListener('resize', run);
    [120, 400, 900, 1800, 3000].forEach(function (d) { setTimeout(run, d); });
  }
  if (document.readyState !== 'loading') start(); else document.addEventListener('DOMContentLoaded', start);
})();
