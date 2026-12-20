// Terminal replay player for recorded Claude Code runs.
// A clip page sets window.CLIP = { title, cwd, events: [...] } and loads this file.
// Event kinds:
//   {k:"prompt", text}            what the developer typed
//   {k:"say", text}               Claude's text
//   {k:"tool", name, arg}         a tool call, e.g. Read(src/rules.py)
//   {k:"out", text, tone}         tool result under the call; tone: "ok" | "err" | "dim" (default)
//   {k:"diff", lines:[...]}       lines starting with "+" / "-" / " "
//   {k:"pause", ms}
// Standalone pages autoplay; inside a deck iframe the deck posts "clip:play" / "clip:stop".
(function () {
  var clip = window.CLIP || { events: [] };
  var screen = document.querySelector('.term .screen');
  var titleEl = document.querySelector('.term .title');
  var replay = document.querySelector('.replay');
  titleEl.textContent = (clip.cwd ? clip.cwd + ' — ' : '') + 'claude';
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var params = new URLSearchParams(location.search);
  var speed = parseFloat(params.get('speed') || '1') || 1;
  var token = 0, playing = false;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function wait(ms, t) {
    return new Promise(function (res, rej) {
      setTimeout(function () { t === token ? res() : rej('stop'); }, reduced ? 0 : ms / speed);
    });
  }
  function scroll() { screen.scrollTop = screen.scrollHeight; }
  async function type(node, text, t, cps) {
    if (reduced) { node.textContent = text; return; }
    for (var i = 0; i < text.length; i++) {
      node.textContent += text[i];
      if (i % 3 === 0) scroll();
      await wait(1000 / cps, t);
    }
  }
  function line(cls, gutter, text) {
    var r = el('div', 'row ' + cls);
    r.appendChild(el('span', 'gutter', gutter));
    r.appendChild(el('span', 'txt', text));
    return r;
  }

  async function play() {
    var t = ++token; playing = true;
    screen.textContent = '';
    replay.hidden = true;
    try {
      for (var ev of clip.events) {
        if (ev.k === 'prompt') {
          var row = line('prompt', '> ', ''); screen.appendChild(row);
          await type(row.lastChild, ev.text, t, 40); await wait(600, t);
        } else if (ev.k === 'say') {
          var s = line('say', '● ', ''); screen.appendChild(s);
          await type(s.lastChild, ev.text, t, 160); await wait(400, t);
        } else if (ev.k === 'tool') {
          var r = line('tool', '● ', '');
          r.lastChild.appendChild(el('b', null, ev.name));
          r.lastChild.appendChild(el('span', 'arg', '(' + (ev.arg || '') + ')'));
          screen.appendChild(r); scroll(); await wait(700, t);
        } else if (ev.k === 'out') {
          var lines = String(ev.text).split('\n');
          for (var i = 0; i < lines.length; i++) {
            screen.appendChild(line('out ' + (ev.tone || 'dim'), i === 0 ? '  ⎿ ' : '    ', lines[i])); scroll();
            await wait(55, t);
          }
          await wait(450, t);
        } else if (ev.k === 'diff') {
          for (var d of ev.lines) {
            var c = d[0] === '+' ? 'add' : d[0] === '-' ? 'del' : 'ctx';
            screen.appendChild(line('diff ' + c, '    ', d)); scroll();
            await wait(90, t);
          }
          await wait(500, t);
        } else if (ev.k === 'pause') {
          await wait(ev.ms || 800, t);
        }
      }
      replay.hidden = false; playing = false;
      document.documentElement.setAttribute('data-clip-done', '1');
    } catch (e) { /* stopped by a newer play() or stop() */ }
  }
  function stop() { token++; playing = false; replay.hidden = false; }

  replay.addEventListener('click', play);
  window.addEventListener('message', function (e) {
    if (e.data === 'clip:play') play(); else if (e.data === 'clip:stop') stop();
  });
  var embedded = window.parent !== window && params.get('autoplay') !== '1';
  if (embedded) replay.hidden = false; else play();
  window.__clip = { play: play, stop: stop, isPlaying: function () { return playing; } };
})();
