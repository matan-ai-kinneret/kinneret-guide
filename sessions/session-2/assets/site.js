// Shared behaviour for every guide page: copy buttons, active nav, run-sheet clocks, budget bar.
(function () {
  // Copy buttons on .code blocks
  document.querySelectorAll('.code').forEach(function (box) {
    var pre = box.querySelector('pre');
    var btn = box.querySelector('.copy');
    if (!pre || !btn) return;
    btn.addEventListener('click', function () {
      var text = pre.innerText;
      var done = function () { btn.textContent = 'הועתק'; btn.classList.add('done'); setTimeout(function () { btn.textContent = 'העתקה'; btn.classList.remove('done'); }, 1600); };
      try {
        navigator.clipboard.writeText(text).then(done, function () { select(pre); });
      } catch (e) { select(pre); }
    });
  });
  function select(el) {
    var r = document.createRange(); r.selectNodeContents(el);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }

  // Mark current page in nav
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(function (a) {
    var target = (a.getAttribute('href') || '').split('/').pop();
    if (target === here || (here === '' && target === 'index.html')) a.setAttribute('aria-current', 'page');
  });

  // Run-sheet: fill clock + duration from data-min, and build the budget bar
  document.querySelectorAll('.runsheet').forEach(function (sheet) {
    var t = 0, parts = [];
    sheet.querySelectorAll('.block').forEach(function (b) {
      var m = parseInt(b.getAttribute('data-min'), 10) || 0;
      var kind = b.getAttribute('data-kind') || 'explain';
      var clock = b.querySelector('.clock'), dur = b.querySelector('.dur');
      var hh = Math.floor(t / 60), mm = t % 60;
      if (clock) clock.textContent = hh + ':' + (mm < 10 ? '0' : '') + mm;
      if (dur) dur.textContent = m + ' דק׳';
      parts.push({ kind: kind, m: m });
      t += m;
    });
    var total = document.querySelector('[data-total-for="' + sheet.id + '"]');
    if (total) total.textContent = t;
    var bar = document.querySelector('[data-budget-for="' + sheet.id + '"]');
    if (bar && t) {
      parts.forEach(function (p) {
        var s = document.createElement('span'); s.className = p.kind; s.style.width = (p.m / t * 100) + '%';
        s.title = p.m + ' דק׳'; bar.appendChild(s);
      });
    }
  });

  // Presenter view: the deck's presenter window (slides.js, key P) shows this guide in a frame (?embed) and asks
  // it to follow the slides. The guide matches each slide to a run-sheet block by its words, its task minutes and
  // the break, always moving forward, and highlights the block.
  if (/[?&]embed\b/.test(location.search)) {
    document.documentElement.classList.add('embedded');
    var st = document.createElement('style');
    st.textContent = '.embedded .topbar, .embedded .toc, .embedded .pager { display: none !important; }' +
      '.embedded .layout { display: block !important; } .embedded .wrap { padding-inline: 18px !important; }' +
      '.runsheet .block.now { outline: 3px solid #2FE0FF; outline-offset: 6px; border-radius: 12px; }';
    document.head.appendChild(st);
  }
  var blocks = Array.prototype.slice.call(document.querySelectorAll('.runsheet .block'));
  var starts = [], acc = 0;
  blocks.forEach(function (b) { starts.push(acc); acc += parseInt(b.getAttribute('data-min'), 10) || 0; });
  var STOP = { 'של': 1, 'עם': 1, 'את': 1, 'על': 1, 'זה': 1, 'לא': 1, 'מה': 1, 'איך': 1, 'כל': 1, 'גם': 1, 'דק׳': 1, 'דקות': 1, 'the': 1, 'and': 1 };
  function words(s) {
    var out = {};
    (s || '').toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, ' ').split(/\s+/).forEach(function (w) {
      if (w.length < 3 || STOP[w]) return;
      out[w] = 1;
      if (/^[הובלמשכ]/.test(w) && w.length > 4) out[w.slice(1)] = 1; // Hebrew prefix letters
    });
    return out;
  }
  var blockInfo = blocks.map(function (b) {
    var h = b.querySelector('h3'), k = b.querySelector('.kind');
    return { w: words((h ? h.textContent : '') + ' ' + (k ? k.textContent : '')), kind: b.getAttribute('data-kind'),
             min: parseInt(b.getAttribute('data-min'), 10) || 0, title: h ? h.textContent : '' };
  });
  function mapSlides(list) {
    var cur = 0;
    return list.map(function (s) {
      if (s.cover) return (cur = 0);
      if (s.pin) return (cur = Math.min(s.pin, blocks.length) - 1); // data-block on the slide: no guessing
      var w = words(s.t), best = -1, bestScore = 0;
      for (var b = cur; b < Math.min(blocks.length, cur + 4); b++) {
        var info = blockInfo[b], score = 0;
        for (var k in w) if (info.w[k]) score++;
        if (s.task && info.kind === 'task' && info.min === s.task) score += 2;
        if (s.brk && info.kind === 'break') score += 5;
        if (score > bestScore) { bestScore = score; best = b; }
      }
      if (best >= 0 && (bestScore >= 2 || (bestScore >= 1 && best === cur + 1))) cur = best;
      else if (blockInfo[cur].kind === 'break' && !s.brk && cur + 1 < blocks.length) cur++; // a break is one slide
      return cur;
    });
  }
  var mapping = null, presenter = null;
  function mark(j, scroll) {
    var b = blocks[j];
    blocks.forEach(function (x) { x.classList.toggle('now', x === b); });
    if (scroll) b.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (presenter) {
      try { presenter.postMessage({ tag: 'matan-ai-guide', block: { title: (j + 1) + '. ' + blockInfo[j].title, start: starts[j], min: blockInfo[j].min } }, '*'); } catch (err) {}
    }
  }
  window.addEventListener('message', function (e) {
    var d = e.data; if (!d || d.tag !== 'matan-ai-guide' || !blocks.length) return;
    presenter = e.source;
    if (d.map) mapping = mapSlides(d.map);
    if (typeof d.slide === 'number' && mapping) mark(mapping[Math.min(d.slide, mapping.length - 1)], true);
  });
  // in the presenter frame, a click on a block's header makes it the current block (until the next slide)
  if (/[?&]embed\b/.test(location.search)) {
    blocks.forEach(function (b, j) {
      var h = b.querySelector('header'); if (!h) return;
      h.style.cursor = 'pointer'; h.title = 'לחיצה: זה הבלוק הנוכחי';
      h.addEventListener('click', function () { mark(j, false); });
    });
  }
})();
