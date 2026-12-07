/* elevat.ing entry gate ("Insert your key"), v1, 2026-12-07.
   Flow: six puzzle boxes give six letters -> type the key -> short tutorial ->
   free-account choice -> "here is the page you entered from" -> the full site.
   Honest limits: this runs in the browser, so the key is not a secret to anyone
   who reads the source, and no account is created (a static site has no server).
   Test again: add ?key=reset to the address. */
(function () {
  var KEY = 'ASCEND';               // the six letters, in box order
  var STORE = 'elv8.gate.v1';
  var q = location.search;
  function get() { try { return JSON.parse(localStorage.getItem(STORE) || '{}'); } catch (e) { return {}; } }
  function put(o) { try { localStorage.setItem(STORE, JSON.stringify(o)); } catch (e) {} }
  if (/[?&]key=reset/.test(q)) { try { localStorage.removeItem(STORE); } catch (e) {} }
  else if (get().unlocked) return;

  var entry = location.hostname + location.pathname;
  var doc = document.documentElement;
  doc.classList.add('gate-on');
  var g = document.createElement('div');
  g.id = 'gate'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true'); g.setAttribute('aria-labelledby', 'g-title');
  document.body.appendChild(g);
  var main = document.getElementById('main'); if (main) main.setAttribute('aria-hidden', 'true');

  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  var found = ['', '', '', '', '', ''];

  function screenKey() {
    g.innerHTML =
      '<div class="g-wrap">' +
      '<div class="g-hero" aria-hidden="true"><div class="g-sphere"></div><div class="g-spine">' + '<i></i>'.repeat(9) + '</div><div class="g-shadow"></div></div>' +
      '<h1 id="g-title">Insert your key</h1>' +
      '<p class="g-sub">Six locks. Each one gives up a letter.</p>' +
      '<div class="g-grid" id="g-grid"></div>' +
      '<form class="g-key" id="g-form" autocomplete="off"><label for="g-in" class="g-small" style="flex-basis:100%">Your key</label>' +
      '<input id="g-in" maxlength="12" spellcheck="false" autocapitalize="characters" aria-describedby="g-msg">' +
      '<button class="g-btn" type="submit">Enter</button></form>' +
      '<div class="g-msg" id="g-msg" aria-live="polite"></div>' +
      '</div>';
    var grid = g.querySelector('#g-grid');
    var boxes = [orb, spine, well, dial, tiles, hold];
    boxes.forEach(function (make, i) {
      var b = el('<div class="g-box" data-i="' + i + '"><span class="g-n">' + (i + 1) + '</span><span class="g-glyph" aria-live="polite"></span></div>');
      grid.appendChild(b);
      make(b, function () { solve(b, i); });
    });
    g.querySelector('#g-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = g.querySelector('#g-in').value.replace(/\s+/g, '').toUpperCase();
      var m = g.querySelector('#g-msg');
      if (v === KEY) { m.className = 'g-msg ok'; m.textContent = 'The key fits.'; setTimeout(function () { tutorial(0); }, 500); }
      else { m.className = 'g-msg'; m.textContent = v ? 'That key does not fit. The six boxes hold the letters.' : 'Type your key first.'; }
    });
  }
  function solve(b, i) {
    if (b.classList.contains('done')) return;
    b.classList.add('done'); found[i] = KEY[i];
    b.querySelector('.g-glyph').textContent = KEY[i];
    var m = g.querySelector('#g-msg'); m.className = 'g-msg ok';
    var n = found.filter(Boolean).length;
    m.textContent = n === 6 ? 'All six letters are yours. Read them in order.' : n + ' of 6 letters found.';
  }

  /* 1: tap the glass three times */
  function orb(b, ok) {
    var o = el('<button class="g-orb" aria-label="Glass sphere"></button>'), c = 0; b.appendChild(o);
    o.addEventListener('click', function () { c++; o.dataset.c = c; if (c >= 3) ok(); });
  }
  /* 2: light the spine from the bottom up */
  function spine(b, ok) {
    var v = el('<div class="g-vert"></div>'), next = 0;
    for (var k = 0; k < 5; k++) (function (k) {
      var d = el('<button aria-label="Vertebra ' + (k + 1) + ' from the bottom"></button>');
      d.addEventListener('click', function () {
        if (k === next) { d.classList.add('lit'); next++; if (next === 5) ok(); }
        else { next = 0; v.querySelectorAll('button').forEach(function (x) { x.classList.remove('lit'); }); }
      });
      v.appendChild(d);
    })(k);
    b.appendChild(v);
  }
  /* 3: scroll all the way down, then all the way back up */
  function well(b, ok) {
    var w = el('<div class="g-well" tabindex="0" aria-label="Scrolling well"><div>the bottom</div></div>'), down = false; b.appendChild(w);
    w.addEventListener('scroll', function () {
      if (w.scrollTop + w.clientHeight >= w.scrollHeight - 4) down = true;
      if (down && w.scrollTop <= 2) ok();
    });
  }
  /* 4: turn the dial one full turn */
  function dial(b, ok) {
    var d = el('<button class="g-dial" aria-label="Dial" style="transform:rotate(180deg)"></button>'), a = 180;
    b.appendChild(el('<span class="g-star" aria-hidden="true">✦</span>')); b.appendChild(d);
    d.addEventListener('click', function () { a += 45; d.style.transform = 'rotate(' + a + 'deg)'; if (a % 360 === 0) ok(); });
  }
  /* 5: light a cross */
  function tiles(b, ok) {
    var t = el('<div class="g-tiles"></div>'), want = [0, 1, 0, 1, 1, 1, 0, 1, 0];
    for (var k = 0; k < 9; k++) (function (k) {
      var s = el('<button aria-pressed="false" aria-label="Tile ' + (k + 1) + '"></button>');
      s.addEventListener('click', function () {
        s.classList.toggle('on'); s.setAttribute('aria-pressed', s.classList.contains('on'));
        var cur = [].map.call(t.children, function (x) { return x.classList.contains('on') ? 1 : 0; });
        if (cur.join() === want.join()) ok();
      });
      t.appendChild(s);
    })(k);
    b.appendChild(t); b.appendChild(el('<span class="g-hint">a cross</span>'));
  }
  /* 6: press and hold for two seconds */
  function hold(b, ok) {
    var h = el('<button class="g-hold" aria-label="Press and hold"><svg viewBox="0 0 78 78" aria-hidden="true"><circle cx="39" cy="39" r="36"/></svg></button>');
    var c = h.querySelector('circle'), t0 = 0, raf = 0; b.appendChild(h);
    function tick() { var p = Math.min(1, (Date.now() - t0) / 2000); c.style.strokeDashoffset = 226 * (1 - p); if (p >= 1) { ok(); return; } raf = requestAnimationFrame(tick); }
    function start(e) { e.preventDefault(); t0 = Date.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
    function stop() { cancelAnimationFrame(raf); if (!b.classList.contains('done')) c.style.strokeDashoffset = 226; }
    h.addEventListener('pointerdown', start); h.addEventListener('pointerup', stop); h.addEventListener('pointerleave', stop);
    h.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !t0) start(e); });
    h.addEventListener('keyup', function () { t0 = 0; stop(); });
  }

  var STEPS = [
    ['What this is', '<p><b>elevat.ing</b> is an ecosystem of free websites. Every domain we own is a doorway into it, and you just came through one.</p>'],
    ['Our mission', '<p>Free websites that elevate everybody in them, all together, for free. Free means free: no prices, no ads, no in-app purchases.</p><p>On any page you can press the microphone and talk. We hear you, and your voice shapes what we build next.</p>'],
    ['Our flagship products', '<ul><li><b>claudebomb.com</b>: the free prompt bank for every AI model.</li><li><b>personaldash.life</b>: a free personal dashboard. Press the mic, ask for a change, watch it happen.</li><li><b>workdash.life</b>: the work version of the dashboard.</li><li><b>endgame.life</b>: a picture of life around 2036.</li></ul><p class="g-small">Several of these arrive in early 2027.</p>']
  ];
  function tutorial(i) {
    var s = STEPS[i];
    g.innerHTML = '<div class="g-wrap"><div class="g-step"><div class="g-dots" aria-hidden="true">' +
      STEPS.map(function (_, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '<i></i></div>' +
      '<h2 id="g-title" tabindex="-1">' + s[0] + '</h2>' + s[1] +
      '<div class="g-nav">' + (i ? '<button class="g-btn ghost" data-go="' + (i - 1) + '">Back</button>' : '<span></span>') +
      '<button class="g-btn" data-go="' + (i + 1) + '">Next</button></div></div></div>';
    g.querySelector('h2').focus();
    g.querySelectorAll('[data-go]').forEach(function (x) { x.addEventListener('click', function () { var n = +x.dataset.go; n < STEPS.length ? tutorial(n) : choice(); }); });
  }
  function choice() {
    g.innerHTML = '<div class="g-wrap"><div class="g-step"><div class="g-dots" aria-hidden="true"><i></i><i></i><i></i><i class="on"></i></div>' +
      '<h2 id="g-title" tabindex="-1">Do you want a free login?</h2>' +
      '<p style="text-align:center">Free and ad free, forever. One login for every site, following our mission of elevating humanity.</p>' +
      '<div class="g-capsules"><button class="g-cap yes" data-c="yes">Yes, elevate me</button><button class="g-cap no" data-c="no">Not now</button></div>' +
      '<p class="g-small" style="text-align:center">Logins open soon. Saying yes saves your choice on this device only; we collect nothing yet.</p></div></div>';
    g.querySelector('h2').focus();
    g.querySelectorAll('[data-c]').forEach(function (x) { x.addEventListener('click', function () { done(x.dataset.c); }); });
  }
  function done(c) {
    put({ unlocked: true, entry: entry, choice: c, at: new Date().toISOString() });
    g.innerHTML = '<div class="g-wrap"><div class="g-step" style="text-align:center">' +
      '<h2 id="g-title" tabindex="-1">You are in</h2>' +
      '<p>Here is the page you entered from: <b>' + entry.replace(/</g, '') + '</b></p>' +
      '<p>You may now go back and view the full site.</p>' +
      '<p style="margin-top:22px"><button class="g-btn" id="g-close">View the full site</button></p></div></div>';
    g.querySelector('h2').focus();
    g.querySelector('#g-close').addEventListener('click', function () {
      g.remove(); doc.classList.remove('gate-on'); if (main) main.removeAttribute('aria-hidden');
      window.dispatchEvent(new Event('elv8:gate-done'));
      if (/[?&]key=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
    });
  }
  screenKey();
})();
