/* elevat.ing entry gate ("Insert your key"), v2, 2026-12-07.
   Flow: a six-part lock (or a typed key) -> short tutorial ->
   free-account choice -> "here is the page you entered from" -> the full site.
   The key is not in this file: only its salted SHA-256 is. Honest limits: a
   six-digit key can be brute-forced by anyone who copies the hash; no account
   is created yet (accounts need a backend).
   Test again: add ?key=reset to the address. */
(function () {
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
  var HASH = 'cf2b3a15cd1a3c95d4523550a40e5569898c938e87b5c02cf5dd79103f269764';
  function sha(t) {
    if (!(window.crypto && crypto.subtle)) return Promise.resolve('');
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode('elv8-gate-v2:' + t)).then(function (b) {
      return [].map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    });
  }
  var opening = false;
  function tryKey(v, quiet) {
    if (opening) return;
    var m = g.querySelector('#g-msg');
    sha(v).then(function (h) {
      if (h === HASH) { opening = true; m.className = 'g-msg ok'; m.textContent = 'The key fits.'; g.querySelectorAll('.g-box').forEach(function (x) { x.classList.add('done'); }); setTimeout(function () { tutorial(0); }, 900); }
      else if (!quiet) { m.className = 'g-msg'; m.textContent = 'That key does not fit.'; }
    });
  }
  function screenKey() {
    g.innerHTML =
      '<div class="g-wrap">' +
      '<div class="g-hero" aria-hidden="true"><div class="g-sphere"></div><div class="g-spine">' + '<i></i>'.repeat(9) + '</div><div class="g-shadow"></div></div>' +
      '<h1 id="g-title">Insert your key</h1>' +
      '<p class="g-sub">&nbsp;</p>' +
      '<div class="g-grid" id="g-grid" role="group" aria-label="Six-part lock"></div>' +
      '<form class="g-key" id="g-form" autocomplete="off"><label for="g-in" class="g-small" style="flex-basis:100%">Or type your key</label>' +
      '<input id="g-in" maxlength="12" inputmode="numeric" spellcheck="false" aria-describedby="g-msg">' +
      '<button class="g-btn" type="submit">Enter</button></form>' +
      '<div class="g-msg" id="g-msg" aria-live="polite"></div>' +
      '</div>';
    var grid = g.querySelector('#g-grid'), vals = [0, 0, 0, 0, 0, 0];
    vals.forEach(function (_, i) {
      var b = el('<div class="g-box"><button class="g-dig" aria-label="Part ' + (i + 1) + ', 0. Tap or press up to change.">0</button></div>');
      var d = b.querySelector('button');
      function set(n) { vals[i] = (n + 10) % 10; d.textContent = vals[i]; d.setAttribute('aria-label', 'Part ' + (i + 1) + ', ' + vals[i] + '. Tap or press up to change.'); tryKey(vals.join(''), true); }
      d.addEventListener('click', function () { set(vals[i] + 1); });
      d.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowUp') { e.preventDefault(); set(vals[i] + 1); }
        if (e.key === 'ArrowDown') { e.preventDefault(); set(vals[i] - 1); }
        if (/^[0-9]$/.test(e.key)) { e.preventDefault(); set(+e.key); var nx = grid.querySelectorAll('.g-dig')[i + 1]; if (nx) nx.focus(); }
      });
      grid.appendChild(b);
    });
    g.querySelector('#g-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = g.querySelector('#g-in').value.replace(/\s+/g, '');
      if (!v) { var m = g.querySelector('#g-msg'); m.className = 'g-msg'; m.textContent = 'Type your key first.'; return; }
      tryKey(v, false);
    });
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
