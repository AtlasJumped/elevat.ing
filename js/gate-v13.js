/* elevat.ing entry gate ("Insert your key"), v13, 2026-12-07: sprinklers, a water wave when you draw a circle, a black hole, a little friend who rides a dragon, a "find another way" dashboard. v12 kept as js/gate-v12.js. Baselines: /gate-baseline/ (v9) and /gate-baseline-v10/.
   Three glass spheres, each holding a tensegrity, linked so that what you do to
   one moves the others. The key is a sequence of swipes; the page holds only a
   salted SHA-256 of it, and gives no hints. Everything else is play. After the key: a short
   tutorial, the free-login choice, then the page you came from.
   Honest limit: a short sequence can be guessed or brute-forced by someone who reads this file.
   Start over: add ?key=reset to the address. */
(function () {
  var STORE = 'elv8.gate.v1';
  var ROWS = true; // v10 is the rows layout only
  var HASH = '729e1f269f9300775419fa304be1f440ce83bec42a1d42547beb57db47581760';
  var THREE_URL = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  var q = location.search;
  function get() { try { return JSON.parse(localStorage.getItem(STORE) || '{}'); } catch (e) { return {}; } }
  function put(o) { try { localStorage.setItem(STORE, JSON.stringify(o)); } catch (e) {} }
  if (/[?&]key=reset/.test(q)) { try { localStorage.removeItem(STORE); } catch (e) {} }
  else if (get().unlocked) return;

  var entry = location.hostname + location.pathname;
  var doc = document.documentElement;
  doc.classList.add('gate-on');
  var g = document.createElement('div');
  g.id = 'gate'; g.className = 'g-full'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true'); g.setAttribute('aria-label', 'Insert your key');
  document.body.appendChild(g);
  var main = document.getElementById('main'); if (main) main.setAttribute('aria-hidden', 'true');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function sha(t) {
    if (!(window.crypto && crypto.subtle)) return Promise.resolve('');
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode('elv8-gate-v4:' + t)).then(function (b) {
      return [].map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    });
  }

  function fallback() {
    g.className = '';
    g.innerHTML = '<div class="g-wrap"><h1 id="g-title">Insert your key</h1><p class="g-sub">This doorway needs a browser with 3D graphics turned on.</p>' +
      '<p><button class="g-btn ghost" id="g-skip">View the site</button></p></div>';
    g.querySelector('#g-skip').addEventListener('click', function () { close(); });
  }

  function load(cb) {
    if (window.THREE) return cb();
    var s = document.createElement('script'); s.src = THREE_URL; s.onload = cb; s.onerror = fallback; document.head.appendChild(s);
  }

  function scene() {
    var T = window.THREE, cv, R;
    try { R = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return fallback(); }
    R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    R.setClearColor(0xffffff, 0);
    cv = R.domElement; cv.className = 'g-cv'; cv.tabIndex = 0; cv.setAttribute('aria-label', 'Glass spheres, each holding a tensegrity, tied together in a lattice');
    var SITES = ['ilovedogs.dog', 'humanity.careers', 'aiformyparents.com', 'theneverendingstory.world', 'universemodel.ai', 'funsies.fun', 'fennsma.sh', 'honeybadger.monster', 'underthebed.monster', 'bedtime.monster', '3dprinting.monster', 'dadjoke.pro', 'chee.to', 'dragonrid.ing', 'dreamweav.ing', 'discombobulat.ing', 'mindru.sh', 'maincharacter.quest', 'sidecharacter.pro', 'existential.help', 'grubbing.money', 'cheapdate.live', 'couchhuddle.com', 'couchadvice.pro', 'timehacker.pro', 'digitalartist.pro', 'dogtrainer.pro', 'mobilitycoach.pro', 'posturecoach.pro', 'eli5.fitness', 'promptdesigner.pro', 'sitebuild.ing', 'aihir.ing', 'claudebomb.com', 'endgame.life', 'freeforever.pro', 'humanity.beauty', 'humanity.feedback', 'humanity.support', 'grandkids.life', '65plus.help', 'finalwishes.help', 'elevat.ing'];
    var here = location.hostname.replace(/^www\./, '');
    var FEAT = ['ilovedogs.dog', 'humanity.careers', 'aiformyparents.com', 'theneverendingstory.world', 'elevat.ing'];
    var THEMES = { 'ilovedogs.dog': 'dogs', 'humanity.careers': 'careers', 'aiformyparents.com': 'parents', 'theneverendingstory.world': 'story' };
    var tm = (q.match(/[?&]theme=(dogs|careers|parents|story)/) || [])[1] || THEMES[here];
    if (tm) g.classList.add('t-' + tm);
    function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function links(list, hide) { return list.map(function (h) { return '<a href="https://' + h + '/"' + (FEAT.indexOf(h) >= 0 ? ' class="gold v13"' : '') + (h === here ? ' aria-current="page"' : '') + (hide ? ' tabindex="-1" aria-hidden="true"' : '') + '>' + h + '</a>'; }).join(''); }
    function arrange(all) { // gold doorways never sit next to each other
      var gold = shuffle(all.filter(function (h) { return FEAT.indexOf(h) >= 0; })), rest = shuffle(all.filter(function (h) { return FEAT.indexOf(h) < 0; })), out = [], step = Math.floor(rest.length / gold.length);
      rest.forEach(function (h, i) { out.push(h); if (i % step === Math.floor(step / 2) && gold.length && out.length > 1) out.push(gold.pop()); });
      while (gold.length) out.splice(1 + ((Math.random() * (out.length - 2)) | 0), 0, gold.pop());
      return out;
    }
    function rowHtml(i) { var l = arrange(SITES); return '<nav class="g-row' + (i % 2 ? ' rev' : '') + '" aria-label="Doorways ' + (i + 1) + '"><div class="g-track" style="animation-duration:' + (150 + i * 17) + 's">' + links(l) + links(l, true) + '</div></nav>'; }
    var ICON = {
      sword: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 3.5 20.5 3.5 20.5 9.5 9 21 3 21 3 15Z"/><path d="M6 13l5 5"/></svg>',
      blast: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/></svg>',
      torch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c3 4 6 6.5 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 .5 2 1.5 3 3 3-1-3 0-5 0-7Z"/></svg>',
      water: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3.5 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.5-6.5 6-11Z"/><path d="M9 15a3 3 0 0 0 3 3"/></svg>',
      gravity: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v14M6 11l6 6 6-6M4 21h16"/></svg>'
    };
    function tool(id, label, pos) { return '<button type="button" class="g-tool ' + pos + '" data-tool="' + id + '" aria-pressed="false">' + ICON[id] + '<span>' + label + '</span></button>'; }
    g.innerHTML = '<div class="g-stack">' +
      '<h1 class="g-mark" aria-label="Insert your key"><span class="g-txt" aria-hidden="true"></span><i class="g-line"></i></h1>' +
      rowHtml(0) + '<div class="g-slot"></div>' + rowHtml(1) + '<div class="g-slot"></div>' + rowHtml(2) + '<div class="g-slot"></div>' + rowHtml(3) +
      '<div class="g-mark g-mark2"><button type="button" class="g-get"><i class="g-line"></i><span class="g-txt g-txt2"><b>FIND&nbsp;ANOTHER&nbsp;WAY</b></span></button></div>' +
      '</div>' + tool('sword', 'Sword', 'tl') + tool('torch', 'Torch', 'tr') + tool('water', 'Water', 'bl') + tool('gravity', 'Gravity', 'br') +
      '<canvas class="g-fx" aria-hidden="true"></canvas>' +
      '<div class="g-modal v13" hidden><div class="g-card g-dash" role="dialog" aria-modal="true" aria-labelledby="g-gk">' +
      '<p class="g-kicker">Find another way</p><h2 id="g-gk">Every site here is under construction</h2>' +
      '<div class="g-mission"><b>Our mission</b><p>Free websites that elevate everybody in them, all together, for free. No prices, no ads, no in-app purchases.</p></div>' +
      '<form class="g-notify" novalidate><label for="g-email">Get an email when the sites go live</label><div class="g-nrow"><input id="g-email" type="email" autocomplete="email" placeholder="you@example.com" required><button class="g-btn" type="submit">Notify me</button></div><p class="g-nmsg" aria-live="polite"></p></form>' +
      '<p><button type="button" class="g-btn ghost g-close">Close</button></p></div></div>';
    g.appendChild(cv);
    var fx = g.querySelector('.g-fx'), fxc = fx.getContext('2d');

    // rotating titles: English every fourth, other languages in between
    function cycler(el, EN, LANG, offset) {
      var GL = Array.from('ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#*+=<>/ДЖЛФЯΣΩΛΞあカキス鍵門ㄱㅂ가나ก'), RTL = /[֐-ࣿ]/;
      if (reduce) { el.textContent = EN; return; }
      function fit() { el.style.transform = ''; var mw = Math.min(innerWidth - (innerWidth < 700 ? 130 : 330), 1000), sw = el.scrollWidth; if (sw > mw) el.style.transform = 'scale(' + (mw / sw).toFixed(3) + ')'; }
      function decode(toS, fromS) {
        var to = Array.from(toS), from = Array.from(fromS), n = Math.max(to.length, from.length), t0 = performance.now(), dur = 900 + n * 45;
        el.dir = RTL.test(toS) ? 'rtl' : 'ltr';
        (function tick(now) {
          if (!el.isConnected) return;
          var p = (now - t0) / dur, out = '';
          for (var i = 0; i < n; i++) {
            var lock = (i / n) * 0.75 + 0.2, c = to[i] || '';
            if (p >= lock) out += '<b>' + (c === ' ' ? '&nbsp;' : c) + '</b>';
            else if (p >= lock - 0.35 && c !== ' ' && c) out += '<em>' + GL[(Math.random() * GL.length) | 0] + '</em>';
            else out += '<em class="o">' + ((from[i] && from[i] !== ' ') ? from[i] : '&nbsp;') + '</em>';
          }
          if (p < 1) { el.innerHTML = out; fit(); requestAnimationFrame(tick); }
          else { el.innerHTML = '<b>' + toS.replace(/ /g, '&nbsp;') + '</b>'; fit(); }
        })(t0);
      }
      var cur = EN, k = 0, bag = [];
      function next() { k++; if (k % 4 === 0) return EN; if (!bag.length) bag = shuffle(LANG); var x = bag.pop(); return x === cur ? next() : x; }
      decode(EN, '');
      setTimeout(function () { setInterval(function () { if (!el.isConnected) return; var nx = next(); decode(nx, cur); cur = nx; }, 4500); }, offset || 0);
      addEventListener('resize', fit);
    }
    cycler(g.querySelector('.g-mark .g-txt'), 'INSERT YOUR KEY', ['INSERTA TU LLAVE', 'INSÉREZ VOTRE CLÉ', 'SCHLÜSSEL EINSTECKEN', 'INSERISCI LA CHIAVE', 'INSIRA SUA CHAVE', 'STEEK JE SLEUTEL IN',
      'WŁÓŻ SWÓJ KLUCZ', 'ANAHTARINI TAK', 'INGIZA UFUNGUO WAKO', 'INSERE CLAVEM TUAM', 'ВСТАВЬТЕ КЛЮЧ', 'ΒΑΛΤΕ ΤΟ ΚΛΕΙΔΙ',
      '鍵を差し込んで', '插入你的钥匙', '열쇠를 넣으세요', 'ใส่กุญแจของคุณ', 'अपनी चाबी डालें', 'أدخل مفتاحك', 'הכנס את המפתח', 'CẮM CHÌA KHÓA VÀO'], 0);
    // the bottom line stays still: FIND ANOTHER WAY
    var modal = g.querySelector('.g-modal');
    g.querySelector('.g-get').addEventListener('click', function () { modal.hidden = false; modal.querySelector('.g-close').focus(); });
    modal.querySelector('.g-close').addEventListener('click', function () { modal.hidden = true; });
    modal.addEventListener('click', function (e) { if (e.target === modal) modal.hidden = true; });
    modal.querySelector('.g-notify').addEventListener('submit', function (e) {
      e.preventDefault(); var inp = modal.querySelector('#g-email'), msg = modal.querySelector('.g-nmsg'), v = inp.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { msg.textContent = 'That email does not look right yet.'; msg.className = 'g-nmsg bad'; inp.focus(); return; }
      try { localStorage.setItem('elv8.notify', v); } catch (x) {}
      msg.className = 'g-nmsg ok'; msg.textContent = 'Thank you. Sign-ups are not connected yet, so this device keeps your email until they are.';
    });

    // tools
    var TOOL = null, GRAV = false;
    g.querySelectorAll('.g-tool').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-tool');
        if (id === 'gravity' || id === 'water') { b.setAttribute('aria-pressed', 'true'); setTimeout(function () { b.setAttribute('aria-pressed', 'false'); }, 900); if (id === 'water') sprinkle(); else blackhole(); return; }
        TOOL = TOOL === id ? null : id;
        g.querySelectorAll('.g-tool').forEach(function (x) { if (x.getAttribute('data-tool') !== 'gravity') x.setAttribute('aria-pressed', x.getAttribute('data-tool') === TOOL); });
        cv.style.cursor = TOOL ? 'crosshair' : 'default';
      });
    });

    var S = new T.Scene(), C = new T.PerspectiveCamera(36, 1, 0.1, 200);
    S.add(new T.HemisphereLight(0xffffff, 0xdbe4f3, 0.9));
    var dl = new T.DirectionalLight(0xffffff, 0.9); dl.position.set(3, 5, 4); S.add(dl);
    var dl2 = new T.DirectionalLight(0xbfd3ff, 0.45); dl2.position.set(-4, -1, 2); S.add(dl2);

    // textures: a soft dot (sparks), a flame tongue, smoke, a glow
    function tex(w, h, draw) { var c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); var t = new T.CanvasTexture(c); return t; }
    var DOT = tex(32, 32, function (x) { var g2 = x.createRadialGradient(16, 16, 0, 16, 16, 16); g2.addColorStop(0, 'rgba(255,255,255,1)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g2; x.fillRect(0, 0, 32, 32); });
    var FLAME = tex(64, 128, function (x) {
      x.filter = 'blur(5px)';
      var g2 = x.createRadialGradient(32, 98, 2, 32, 86, 66);
      g2.addColorStop(0, 'rgba(255,252,230,.95)'); g2.addColorStop(0.25, 'rgba(255,214,110,.8)'); g2.addColorStop(0.55, 'rgba(255,130,30,.5)'); g2.addColorStop(0.85, 'rgba(220,50,10,.12)'); g2.addColorStop(1, 'rgba(200,30,0,0)');
      x.fillStyle = g2; x.beginPath(); x.moveTo(32, 8); x.bezierCurveTo(46, 44, 56, 76, 52, 100); x.bezierCurveTo(48, 120, 16, 120, 12, 100); x.bezierCurveTo(8, 76, 18, 44, 32, 8); x.fill();
    });
    var SMOKE = tex(64, 64, function (x) { var g2 = x.createRadialGradient(32, 32, 0, 32, 32, 32); g2.addColorStop(0, 'rgba(110,110,118,.55)'); g2.addColorStop(0.6, 'rgba(140,140,150,.25)'); g2.addColorStop(1, 'rgba(160,160,170,0)'); x.fillStyle = g2; x.fillRect(0, 0, 64, 64); });
    var GLOW = tex(64, 64, function (x) { var g2 = x.createRadialGradient(32, 32, 0, 32, 32, 32); g2.addColorStop(0, 'rgba(255,170,60,.9)'); g2.addColorStop(0.5, 'rgba(255,120,30,.35)'); g2.addColorStop(1, 'rgba(255,100,20,0)'); x.fillStyle = g2; x.fillRect(0, 0, 64, 64); });

    // one tensegrity layout: expanded octahedron
    var Lh = 1.12, sh = 0.56, P0 = [], i, j, k;
    for (var a = -1; a <= 1; a += 2) for (var b = -1; b <= 1; b += 2) {
      P0.push(new T.Vector3(a * Lh, 0, b * sh)); P0.push(new T.Vector3(b * sh, a * Lh, 0)); P0.push(new T.Vector3(0, b * sh, a * Lh));
    }
    var N = P0.length, SP = [], CP = [];
    for (i = 0; i < N; i++) for (j = i + 1; j < N; j++) if (Math.abs(P0[i].distanceTo(P0[j]) - 2 * Lh) < 1e-6) SP.push([i, j]);
    function partner(i) { for (var k = 0; k < SP.length; k++) { if (SP[k][0] === i) return SP[k][1]; if (SP[k][1] === i) return SP[k][0]; } }
    var seen = {};
    for (i = 0; i < N; i++) {
      var o = []; for (j = 0; j < N; j++) if (j !== i && j !== partner(i)) o.push([P0[i].distanceTo(P0[j]), j]);
      o.sort(function (x, y) { return x[0] - y[0]; });
      for (k = 0; k < 4; k++) { var a2 = Math.min(i, o[k][1]), b2 = Math.max(i, o[k][1]); if (!seen[a2 + '-' + b2]) { seen[a2 + '-' + b2] = 1; CP.push([a2, b2]); } }
    }
    var up = new T.Vector3(0, 1, 0), tmp = new T.Vector3(), tmp2 = new T.Vector3();
    var cylG = new T.CylinderGeometry(1, 1, 1, 8, 1), nodeG = new T.SphereGeometry(0.06, 12, 8), hitG = new T.SphereGeometry(0.26, 8, 6), glassG = new T.SphereGeometry(2, 40, 28), innerG = new T.SphereGeometry(1.98, 28, 20);
    var hitMat = new T.MeshBasicMaterial({ visible: false }), nodeMat = new T.MeshStandardMaterial({ color: 0xffffff, metalness: 0.2, roughness: 0.15, emissive: 0x1d4ed8, emissiveIntensity: 0.12 });
    var BLUE = new T.Color(0x1d4ed8), FIRE = new T.Color(0xff7a1a), CHAR = new T.Color(0x3a2a22), GLASS = new T.Color(0xe8f0fc), WARM = new T.Color(0xffe0c0);
    function rod(rad, mat) { var m = new T.Mesh(cylG, mat); m.userData.rad = rad; return m; }

    // how many spheres fit left to right
    var slotsEl = g.querySelectorAll('.g-slot'), ROWSN = 3;
    function colsFor() { var s = slotsEl[0].getBoundingClientRect(); return Math.max(innerWidth >= 300 ? 2 : 1, Math.min(9, Math.round(s.width / Math.max(60, s.height * 1.05)))); }
    var COLS = colsFor();
    var units = [];
    function makeUnit(u) {
      var U = { i: u, r: (u / COLS) | 0, c: u % COLS, home: new T.Vector3(), vel: new T.Vector3(), rig: new T.Group(), k: 0.3, spinV: 0, spinX: 0,
        pulse: 0, shiver: 0, heat: 0, burn: 0, immune: 0, dead: 0, links: [], dragW: 0 };
      S.add(U.rig);
      U.glassMat = new T.MeshPhysicalMaterial({ color: 0xe8f0fc, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.11, depthWrite: false, emissive: 0x1d4ed8, emissiveIntensity: 0 });
      U.glass = new T.Mesh(glassG, U.glassMat);
      U.inner = new T.Mesh(innerG, new T.MeshBasicMaterial({ color: 0xc3d3ee, transparent: true, opacity: 0.03, side: T.BackSide, depthWrite: false }));
      U.rig.add(U.inner); U.rig.add(U.glass); U.glass.userData = { unit: u };
      U.cmat = new T.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.1, roughness: 0.4, emissive: 0xff7a1a, emissiveIntensity: 0 });
      U.smat = new T.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.35, roughness: 0.22, emissive: 0xff7a1a, emissiveIntensity: 0 });
      U.P = P0.map(function (v) { return v.clone(); }); U.V = P0.map(function () { return new T.Vector3(); });
      U.struts = SP.map(function (p) { var e = { a: p[0], b: p[1], r: P0[p[0]].distanceTo(P0[p[1]]), m: rod(0.035, U.smat) }; U.rig.add(e.m); return e; });
      U.cables = CP.map(function (p, n) {
        var e = { a: p[0], b: p[1], r: P0[p[0]].distanceTo(P0[p[1]]) * 0.97, broken: 0, m: rod(0.011, U.cmat), h: rod(0.12, hitMat) };
        e.h.userData = { unit: u, cable: n }; U.rig.add(e.m); U.rig.add(e.h); return e;
      });
      U.nodes = U.P.map(function (p, n) { var m = new T.Mesh(nodeG, nodeMat), h = new T.Mesh(hitG, hitMat); h.userData = { unit: u, node: n }; U.rig.add(m); U.rig.add(h); return { m: m, h: h }; });
      U.glow = new T.Sprite(new T.SpriteMaterial({ map: GLOW, transparent: true, depthWrite: false, opacity: 0 })); S.add(U.glow);
      units.push(U); return U;
    }
    for (i = 0; i < COLS * ROWSN; i++) makeUnit(i);

    // lattice ties between neighbours (sides and diagonals)
    var LINKS = [];
    units.forEach(function (A) { units.forEach(function (B) {
      if (B.i <= A.i) return; var dr = Math.abs(A.r - B.r), dc = Math.abs(A.c - B.c);
      if (dr <= 1 && dc <= 1) { var L = { a: A, b: B, rest: 1, diag: !!(dr && dc) }; LINKS.push(L); A.links.push(L); B.links.push(L); }
    }); });
    var lpos = new Float32Array(LINKS.length * 6), lcol = new Float32Array(LINKS.length * 6), lg = new T.BufferGeometry();
    lg.setAttribute('position', new T.BufferAttribute(lpos, 3)); lg.setAttribute('color', new T.BufferAttribute(lcol, 3));
    var lattice = new T.LineSegments(lg, new T.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.8 }));
    lattice.frustumCulled = false; S.add(lattice);
    function other(L, U) { return L.a === U ? L.b : L.a; }
    function hops(A, B) { return Math.max(Math.abs(A.r - B.r), Math.abs(A.c - B.c)); }
    function place(e) {
      var A = this.P[e.a], B = this.P[e.b], d = tmp.subVectors(B, A), len = d.length(), r;
      [e.m, e.h].forEach(function (m) { if (!m) return; r = m.userData.rad || 0.07; m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(up, tmp2.copy(d).normalize()); m.scale.set(r, len, r); });
    }
    function rad(U) { return 2 * U.k; }

    // sparks (points), flames and smoke (sprites)
    var PM = 900, ppos = new Float32Array(PM * 3), pcol = new Float32Array(PM * 3), pvel = [], plife = new Float32Array(PM), pmax = new Float32Array(PM), pNext = 0;
    for (i = 0; i < PM; i++) { pvel.push(new T.Vector3()); ppos[i * 3 + 1] = -999; }
    var pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(ppos, 3)); pg.setAttribute('color', new T.BufferAttribute(pcol, 3));
    var pmat = new T.PointsMaterial({ size: 0.06, map: DOT, vertexColors: true, transparent: true, depthWrite: false });
    var pts = new T.Points(pg, pmat); pts.frustumCulled = false; S.add(pts);
    function spark(at, n, sp) {
      for (var c = 0; c < n; c++) { var q = pNext++ % PM; ppos[q * 3] = at.x; ppos[q * 3 + 1] = at.y; ppos[q * 3 + 2] = at.z + 0.3;
        pvel[q].set(Math.random() - 0.5, Math.random() - 0.1, Math.random() - 0.5).normalize().multiplyScalar(sp * (0.5 + Math.random())); plife[q] = pmax[q] = 0.35 + Math.random() * 0.4; }
    }
    var SPR = [], sprNext = 0;
    for (i = 0; i < 360; i++) { var sp0 = new T.Sprite(new T.SpriteMaterial({ map: FLAME, transparent: true, depthWrite: false, opacity: 0 })); sp0.visible = false; S.add(sp0); SPR.push({ s: sp0, life: 0, max: 1, v: new T.Vector3(), w: 1, h: 1, kind: 0 }); }
    function puff(kind, at, v, life, w, h, steam) {
      var P = SPR[sprNext++ % SPR.length]; P.kind = kind; P.s.material.map = kind === 1 ? SMOKE : kind === 2 ? GLOW : kind === 3 ? DOT : FLAME; P.steam = !!steam; P.s.material.needsUpdate = true;
      P.s.position.copy(at); P.s.position.z += kind ? 0.2 : 0.5; P.v.copy(v); P.life = P.max = life; P.w = w; P.h = h; P.s.visible = true; P.s.material.rotation = kind === 0 ? Math.atan2(-v.x, Math.max(0.01, v.y)) : Math.random() * 6.28;
    }
    function worldMid(U, c) { return U.rig.localToWorld(new T.Vector3().addVectors(U.P[c.a], U.P[c.b]).multiplyScalar(0.5)); }

    // the key: swipes anywhere (any tool). Everything else is play.
    var buf = [], done = false, unlockT = 0;
    function token(t) { if (done) return; buf.push(t); if (buf.length > 6) buf.shift(); sha(buf.join(',')).then(function (h) { if (h === HASH && !done) unlock(); }); }
    function liveCables(U) { return U.cables.filter(function (c) { return !c.broken; }); }
    function snap(U, n, echo) {
      var c = U.cables[n]; if (!c || c.broken || done) return;
      c.broken = performance.now(); c.m.visible = false; c.h.visible = false; spark(worldMid(U, c), 7, 2.2 * U.k * 3); U.pulse = 1;
      if (liveCables(U).length <= 12 && !U.dead && performance.now() > U.immune) collapse(U);
      if (echo) U.links.forEach(function (L) { if (L.diag) return; var O = other(L, U); O.shiver = 0.6; if (Math.random() < 0.3) setTimeout(function () { snap(O, n, false); }, 220 + Math.random() * 260); });
    }
    function snapNear(U, w, count) {
      var list = U.cables.map(function (c, n) { return [c.broken ? 1e9 : worldMid(U, c).distanceTo(w), n]; }).sort(function (x, y) { return x[0] - y[0]; });
      for (var m = 0; m < count && m < list.length; m++) if (list[m][0] < 1e8) snap(U, list[m][1], m === 0);
    }
    function collapse(U, kick) {
      if (U.dead) return;
      U.dead = performance.now(); U.pulse = 1;
      U.cables.forEach(function (c) { if (!c.broken) { c.broken = U.dead; c.m.visible = false; c.h.visible = false; } });
      U.P.forEach(function (p, i) { U.V[i].copy(p).normalize().multiplyScalar((kick || 3) + Math.random() * 3).add(new T.Vector3(Math.random() - 0.5, Math.random(), Math.random() - 0.5).multiplyScalar(2)); });
      spark(U.rig.position.clone(), 24, 4 * U.k * 3);
      U.links.forEach(function (L) { var O = other(L, U); O.vel.addScaledVector(tmp.subVectors(O.rig.position, U.rig.position).normalize(), 1.2 * U.k * 3); O.shiver = 0.7; });
    }
    function ignite(U) { if (U.burn || U.dead || done || performance.now() < U.immune) return; U.burn = performance.now(); U.pulse = 1; }
    function rebuild(U) {
      U.dead = 0; U.burn = 0; U.heat = 0; U.immune = performance.now() + 3500;
      U.P.forEach(function (p, i) { p.copy(P0[i]).multiplyScalar(0.9); U.V[i].set(0, 0, 0); });
      U.cables.forEach(function (c) { c.broken = 0; c.m.visible = true; c.h.visible = true; });
      U.glassMat.opacity = 0.11; U.inner.material.opacity = 0.03;
    }

    var ray = new T.Raycaster(), mp = new T.Vector2(), drag = null;
    function setMp(e) { var r = cv.getBoundingClientRect(); mp.x = ((e.clientX - r.left) / r.width) * 2 - 1; mp.y = -((e.clientY - r.top) / r.height) * 2 + 1; }
    function hit(list) { ray.setFromCamera(mp, C); var h = ray.intersectObjects(list, false); return h[0]; }
    function allNodes() { var l = []; units.forEach(function (U) { if (!U.dead) U.nodes.forEach(function (n) { l.push(n.h); }); }); return l; }
    function allCables() { var l = []; units.forEach(function (U) { U.cables.forEach(function (c) { if (!c.broken) l.push(c.h); }); }); return l; }
    function glasses() { return units.map(function (U) { return U.glass; }); }
    var plane0 = new T.Plane(new T.Vector3(0, 0, 1), 0);
    function worldAt(e) { setMp(e); ray.setFromCamera(mp, C); var w = new T.Vector3(); return ray.ray.intersectPlane(plane0, w) ? w : null; }
    function scr(v) { var w = v.clone().project(C), r = cv.getBoundingClientRect(); return [r.left + (w.x + 1) / 2 * r.width, r.top + (1 - w.y) / 2 * r.height]; }
    function pxPerWorld() { return innerHeight / (2 * C.position.z * Math.tan(T.MathUtils.degToRad(C.fov / 2))); }
    function nearest() {
      var best = units[0], bd = 1e9;
      units.forEach(function (U) { var w = U.rig.position.clone().project(C), d = Math.pow(w.x - mp.x, 2) + Math.pow((w.y - mp.y) / C.aspect, 2); if (d < bd) { bd = d; best = U; } });
      return best;
    }

    // sword trail and blasts are drawn on a 2D layer above the spheres
    var trail = [], waves = [];
    function slice(x0, y0, x1, y1, speed) {
      var ppw = pxPerWorld();
      units.forEach(function (U) {
        if (U.dead || U.cutT && performance.now() - U.cutT < 250) return;
        var c = scr(U.rig.position), rp = rad(U) * ppw, dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((c[0] - x0) * dx + (c[1] - y0) * dy) / L2));
        var px = x0 + t * dx - c[0], py = y0 + t * dy - c[1], d = Math.sqrt(px * px + py * py);
        if (d < rp * 0.95) {
          U.cutT = performance.now();
          var nx = -dy / Math.sqrt(L2), ny = dx / Math.sqrt(L2), cut = 0;
          U.cables.forEach(function (cb, n) { if (cb.broken) return; var m = scr(worldMid(U, cb)); var dd = Math.abs((m[0] - x0) * nx + (m[1] - y0) * ny); if (dd < rp * 0.22) { snap(U, n, false); cut++; } });
          if (!cut) snapNear(U, U.rig.position, 3);
          var push = new T.Vector3(dx, -dy, 0).normalize().multiplyScalar(Math.min(6, speed / ppw * 0.25));
          U.vel.add(push); U.spinV += (dx > 0 ? 1 : -1) * Math.min(20, speed / 120); U.shiver = 1; U.cool = performance.now() + 2500;
          if (d < rp * 0.45 && speed > 900) collapse(U, 5);
        }
      });
    }
    function blast(e) {
      var w = worldAt(e); if (!w) return;
      var ppw = pxPerWorld(), Rb = units[0] ? rad(units[0]) * 3.2 : 3, x = e.clientX, y = e.clientY;
      waves.push({ x: x, y: y, t: performance.now(), r: Rb * ppw * 1.4 });
      for (var f = 0; f < 9; f++) { var dir = new T.Vector3(Math.random() - 0.5, Math.random() - 0.5, 0).normalize(); puff(2, w.clone(), dir.multiplyScalar(Rb * (0.6 + Math.random() * 0.9)), 0.45 + Math.random() * 0.3, Rb * 0.5, Rb * 0.5); }
      for (var s2 = 0; s2 < 10; s2++) puff(1, w.clone().add(new T.Vector3((Math.random() - 0.5) * Rb * 0.6, (Math.random() - 0.5) * Rb * 0.6, 0)), new T.Vector3((Math.random() - 0.5) * Rb * 0.4, Rb * 0.25, 0), 1.6 + Math.random(), Rb * 0.7, Rb * 0.7);
      spark(w, 40, Rb * 3);
      units.forEach(function (U) {
        var d = U.rig.position.distanceTo(w); if (d > Rb) return;
        var f2 = 1 - d / Rb, dir2 = tmp.subVectors(U.rig.position, w); if (dir2.lengthSq() < 1e-6) dir2.set(0, 1, 0); dir2.normalize();
        U.vel.addScaledVector(dir2, f2 * Rb * 4); U.spinV += (Math.random() - 0.5) * 30 * f2; U.spinX += (Math.random() - 0.5) * 30 * f2; U.shiver = 1;
        if (f2 > 0.55) collapse(U, 6); else { var lv = liveCables(U); for (var m = 0; m < Math.round(f2 * 14); m++) if (lv[m]) snap(U, U.cables.indexOf(lv[m]), false); }
        if (Math.random() < f2) ignite(U);
      });
      // the words feel it too
      var Rp = Rb * ppw * 1.25;
      g.querySelectorAll('.g-row a, .g-mark, .g-tool').forEach(function (el) {
        var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = cx - x, dy = cy - y, d = Math.sqrt(dx * dx + dy * dy);
        if (d > Rp || r.width === 0) return;
        var f3 = 1 - d / Rp, ang = (Math.random() - 0.5) * 120 * f3;
        el.style.transition = 'transform .7s cubic-bezier(.15,.8,.25,1), opacity .7s';
        el.style.transform = 'translate(' + (dx / (d || 1) * 260 * f3).toFixed(0) + 'px,' + (dy / (d || 1) * 260 * f3 - 80 * f3).toFixed(0) + 'px) rotate(' + ang.toFixed(0) + 'deg)';
        el.style.opacity = (1 - f3 * 0.9).toFixed(2);
        clearTimeout(el._back); el._back = setTimeout(function () { el.style.transition = 'transform 1.2s cubic-bezier(.2,.9,.3,1), opacity 1.2s'; el.style.transform = ''; el.style.opacity = ''; }, 3200 + Math.random() * 900);
      });
    }

    function douse(U) {
      var was = U.burn || U.heat > 0.3; U.burn = 0; U.heat = 0; U.immune = performance.now() + 4000; U.wet = performance.now();
      if (was) for (var s3 = 0; s3 < 7; s3++) puff(1, U.rig.position.clone().add(new T.Vector3((Math.random() - 0.5) * rad(U), rad(U) * (0.2 + Math.random() * 0.5), 0)), new T.Vector3((Math.random() - 0.5) * rad(U) * 0.3, rad(U) * 0.9, 0), 1.1 + Math.random() * 0.6, rad(U) * 0.7, rad(U) * 0.7, true);
    }
    function spray(e) {
      var w = worldAt(e); if (!w) return; var R1 = units[0] ? rad(units[0]) : 1;
      for (var d4 = 0; d4 < 7; d4++) puff(3, w.clone().add(new T.Vector3((Math.random() - 0.5) * R1 * 0.3, (Math.random() - 0.5) * R1 * 0.3, 0)), new T.Vector3((Math.random() - 0.5) * R1 * 1.6, (Math.random() * 0.8 - 0.2) * R1 * 2, 0), 0.5 + Math.random() * 0.4, R1 * 0.12, R1 * 0.12);
      units.forEach(function (U) { if (U.rig.position.distanceTo(w) < rad(U) * 1.35) douse(U); });
    }
    cv.addEventListener('pointerdown', function (e) {
      if (done) return; try { cv.setPointerCapture(e.pointerId); } catch (x) {} setMp(e);
      var now = performance.now();
      if (figHit(e.clientX, e.clientY)) { fig.state = 'grab'; drag = { kind: 'fig', hist: [[now, e.clientX, e.clientY]] }; cv.style.cursor = 'grabbing'; return; }
      if (TOOL === 'water') { spray(e); drag = { kind: 'water', x0: e.clientX, y0: e.clientY, t: now }; return; }
      if (TOOL === 'sword') { trail = [[e.clientX, e.clientY, now]]; drag = { kind: 'sword', x0: e.clientX, y0: e.clientY, lx: e.clientX, ly: e.clientY, lt: now, t: now }; return; }
      if (TOOL === 'torch') { var ht = hit(glasses()); if (ht) ignite(units[ht.object.userData.unit]); drag = { kind: 'torch', x0: e.clientX, y0: e.clientY, t: now }; return; }
      var hn = hit(allNodes());
      if (hn) {
        var U = units[hn.object.userData.unit], n = hn.object.userData.node, wp = new T.Vector3(); U.nodes[n].m.getWorldPosition(wp);
        drag = { kind: 'node', U: U, n: n, plane: new T.Plane().setFromNormalAndCoplanarPoint(C.getWorldDirection(new T.Vector3()).negate(), wp) };
        cv.style.cursor = 'grabbing'; return;
      }
      var hc = hit(allCables()), hg = hit(glasses()), w0 = worldAt(e), U2 = hg ? units[hg.object.userData.unit] : nearest();
      drag = { kind: 'spin', U: U2, onGlass: !!hg, w0: w0, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: now, hist: [[now, 0, 0]], ax: 0, ay: 0, cable: hc ? hc.object.userData : null, moved: 0 };
      U2.spinV = 0; U2.spinX = 0;
      // press and hold on a sphere to pick it up and throw it
      if (hg) drag.hold = setTimeout(function () { if (drag && drag.kind === 'spin' && drag.moved < 8) { drag.kind = 'move'; drag.off = U2.rig.position.clone().sub(w0); drag.mh = [[performance.now(), U2.rig.position.clone()]]; U2.pulse = 1; U2.vel.set(0, 0, 0); cv.style.cursor = 'grabbing'; } }, 380);
    });
    cv.addEventListener('pointermove', function (e) {
      setMp(e);
      var now = performance.now();
      if (!drag) { if (!TOOL) cv.style.cursor = figHit(e.clientX, e.clientY) || hit(allNodes()) || hit(glasses()) ? 'grab' : 'default'; return; }
      if (drag.kind === 'fig') { fig.x = e.clientX; fig.y = e.clientY + 15; drag.hist.push([now, e.clientX, e.clientY]); while (drag.hist.length > 2 && now - drag.hist[0][0] > 100) drag.hist.shift(); return; }
      if (drag.kind !== 'node' && drag.kind !== 'move') circleTrack(drag, e.clientX, e.clientY);
      if (drag.kind === 'sword') {
        trail.push([e.clientX, e.clientY, now]);
        var dtm = Math.max(0.008, (now - drag.lt) / 1000), sp = Math.hypot(e.clientX - drag.lx, e.clientY - drag.ly) / dtm;
        slice(drag.lx, drag.ly, e.clientX, e.clientY, sp); drag.lx = e.clientX; drag.ly = e.clientY; drag.lt = now; return;
      }
      if (drag.kind === 'torch') { var ht = hit(glasses()); if (ht) ignite(units[ht.object.userData.unit]); return; }
      if (drag.kind === 'water') { spray(e); return; }
      if (drag.kind === 'tool') return;
      if (drag.kind === 'node') {
        ray.setFromCamera(mp, C); var w = new T.Vector3();
        if (ray.ray.intersectPlane(drag.plane, w)) { drag.U.rig.worldToLocal(w); drag.U.P[drag.n].copy(w); drag.U.V[drag.n].set(0, 0, 0); }
        return;
      }
      if (drag.kind === 'move') {
        var w2 = worldAt(e); if (!w2) return;
        var prev = drag.U.rig.position.clone(), nx = w2.add(drag.off); drag.U.rig.position.copy(nx);
        var d = nx.clone().sub(prev), R0 = rad(drag.U); drag.U.rig.rotation.y += d.x / R0; drag.U.rig.rotation.x -= d.y / R0;
        drag.mh.push([now, nx.clone()]); while (drag.mh.length > 2 && now - drag.mh[0][0] > 140) drag.mh.shift();
        return;
      }
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
      drag.U.rig.rotation.y += dx * 0.012; drag.U.rig.rotation.x += dy * 0.012; drag.ax += dx * 0.012; drag.ay += dy * 0.012;
      var dtm2 = Math.max(0.008, (now - (drag.lt || drag.t)) / 1000); drag.lt = now;
      var inst = (dx * 0.012) / dtm2; drag.U.dragW = Math.max(drag.U.dragW, Math.abs(inst)); drag.U.liveSpin = inst;
      drag.hist.push([now, drag.ax, drag.ay]); while (drag.hist.length > 2 && now - drag.hist[0][0] > 300) drag.hist.shift();
    });
    function up_(e) {
      if (!drag) return;
      var d = drag, now = performance.now(); drag = null; clearTimeout(d.hold); cv.style.cursor = TOOL ? 'crosshair' : 'default';
      if (d.kind === 'fig') { var hf = d.hist, a0 = hf[0], a1 = hf[hf.length - 1], dtf = Math.max(0.03, (a1[0] - a0[0]) / 1000); fig.vx = Math.max(-2500, Math.min(2500, (a1[1] - a0[1]) / dtf)); fig.vy = Math.max(-2500, Math.min(2500, (a1[2] - a0[2]) / dtf)); fig.state = 'fly'; fig.py = fig.y; return; }
      var tx = e.clientX - d.x0, ty = e.clientY - d.y0, swipe = Math.max(Math.abs(tx), Math.abs(ty)) > 40;
      if (d.kind === 'node') { if (d.U.P[d.n].distanceTo(P0[d.n]) > 0.6) d.U.pulse = 1; return; }
      if (swipe) token(Math.abs(tx) > Math.abs(ty) ? (tx < 0 ? 'L' : 'R') : (ty < 0 ? 'U' : 'D'));
      if (d.kind === 'sword' || d.kind === 'tool' || d.kind === 'torch' || d.kind === 'water') return;
      if (d.kind === 'spin' && Math.abs(tx) + Math.abs(ty) < 7 && now - d.t < 400) {
        if (d.cable) snap(units[d.cable.unit], d.cable.cable, true);
        else if (d.onGlass && d.w0) snapNear(d.U, d.w0, 1);
        return;
      }
      if (d.kind === 'move') {
        var h = d.mh, j0 = 0; while (j0 < h.length - 2 && now - h[j0][0] > 120) j0++;
        var dts = Math.max(0.03, (now - h[j0][0]) / 1000), v = h[h.length - 1][1].clone().sub(h[j0][1]).divideScalar(dts), R0 = rad(d.U);
        d.U.vel.copy(v); d.U.spinV = v.x / R0; d.U.spinX = -v.y / R0; return;
      }
      var hh = d.hist, k0 = 0; while (k0 < hh.length - 2 && now - hh[k0][0] > 120) k0++;
      var dt2 = Math.max(0.03, (now - hh[k0][0]) / 1000);
      d.U.spinV = (hh[hh.length - 1][1] - hh[k0][1]) / dt2; d.U.spinX = (hh[hh.length - 1][2] - hh[k0][2]) / dt2; d.U.liveSpin = 0;
    }
    cv.addEventListener('pointerup', up_); cv.addEventListener('pointercancel', up_);
    cv.addEventListener('keydown', function (e) {
      if (done) return;
      var m = { ArrowUp: ['U', 0, -1], ArrowDown: ['D', 0, 1], ArrowLeft: ['L', -1, 0], ArrowRight: ['R', 1, 0] }[e.key];
      var mid = units[Math.floor(units.length / 2)];
      if (m) { e.preventDefault(); mid.spinV += m[1] * 8; mid.spinX += m[2] * 8; token(m[0]); }
      else if (e.key === 'Enter') { e.preventDefault(); snapNear(mid, mid.rig.position, 1); }
    });

    var floorY = -5, wallX = 8;
    function resize() {
      var w = innerWidth, h = innerHeight; R.setSize(w, h); C.aspect = w / h;
      fx.width = w * Math.min(2, devicePixelRatio || 1); fx.height = h * Math.min(2, devicePixelRatio || 1); fx.style.width = w + 'px'; fx.style.height = h + 'px';
      var tn = Math.tan(T.MathUtils.degToRad(C.fov / 2)), z = 16, Hw = 2 * z * tn;
      for (var r = 0; r < ROWSN; r++) {
        var s = slotsEl[r].getBoundingClientRect(), py = s.top + s.height / 2, cell = s.width / COLS, radPx = Math.min(s.height * 0.46, cell * 0.44);
        for (var c = 0; c < COLS; c++) {
          var U = units[r * COLS + c], px = s.left + cell * (c + 0.5);
          U.k = (radPx / h * Hw) / 2.05; U.rig.scale.setScalar(U.k);
          U.home.set((px / w - 0.5) * Hw * C.aspect, (0.5 - py / h) * Hw, 0);
          if (!done && !U._placed) { U.rig.position.copy(U.home); U._placed = true; }
        }
      }
      floorY = -Hw / 2; wallX = Hw * C.aspect / 2;
      LINKS.forEach(function (L) { L.rest = L.a.home.distanceTo(L.b.home); });
      C.position.set(0, 0, z); C.lookAt(0, 0, 0); C.updateProjectionMatrix();
    }
    addEventListener('resize', resize); resize(); setTimeout(resize, 300); if (document.fonts && document.fonts.ready) document.fonts.ready.then(resize);

    // finale pieces
    var ring2 = new T.Mesh(new T.RingGeometry(0.8, 1, 96), new T.MeshBasicMaterial({ color: 0xffb35c, transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }));
    var ring = new T.Mesh(new T.RingGeometry(0.9, 1, 96), new T.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }));
    var flash = new T.Mesh(new T.SphereGeometry(1, 32, 24), new T.MeshBasicMaterial({ color: 0x7fb2ff, transparent: true, opacity: 0, depthWrite: false }));
    S.add(ring); S.add(ring2); S.add(flash); ring.visible = ring2.visible = flash.visible = false;
    var white = new T.Color(0xffffff), night = new T.Color(0x070d1f), bg = new T.Color(), stack = g.querySelector('.g-stack');
    var boomed = false;
    function unlock() { done = true; unlockT = performance.now(); drag = null; units.forEach(function (U) { U.burn = 0; U.cables.forEach(function (c) { c.at = 0.55 + Math.random() * 0.9; }); }); }
    function ease(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

    function step(U, dt, free) {
      var F = U.P.map(function () { return new T.Vector3(); }), P = U.P, V = U.V, now = performance.now();
      function spring(e, k, tensionOnly) { tmp.subVectors(P[e.b], P[e.a]); var len = tmp.length(), x = len - e.r; if (tensionOnly && x < 0) return len; tmp.multiplyScalar(k * x / (len || 1)); F[e.a].add(tmp); F[e.b].sub(tmp); return len; }
      U.struts.forEach(function (e) { spring(e, 900, false); });
      if (!free) U.cables.forEach(function (e, n) { if (e.broken) return; var len = spring(e, 90, true); if (len > e.r * 1.85 && !done && now > U.immune) snap(U, n, false); });
      for (var i = 0; i < N; i++) {
        if (drag && drag.kind === 'node' && drag.U === U && drag.n === i) continue;
        if (!free && !U.dead) F[i].addScaledVector(tmp.subVectors(P0[i], P[i]), 3);
        else if (U.dead) { F[i].y -= 2.2; if (P[i].length() > 1.9) { var nrm = P[i].clone().normalize(); P[i].copy(nrm.clone().multiplyScalar(1.9)); var vn = V[i].dot(nrm); if (vn > 0) V[i].addScaledVector(nrm, -1.6 * vn); } }
        V[i].addScaledVector(F[i], dt).multiplyScalar(free || U.dead ? 0.996 : 0.985); P[i].addScaledVector(V[i], dt);
      }
    }
    // ---------- v13: water sprinklers, the water wave, the black hole, and a little friend ----------
    var sprinkleT = 0, waveT = 0, bh = null;
    function drench() { units.forEach(function (U) { douse(U); U.wet = performance.now(); }); }
    function sprinkle() { sprinkleT = performance.now(); setTimeout(drench, 500); }
    function waterWave(dir) { waveT = performance.now(); waveDir = dir || 1; setTimeout(drench, 350); }
    var waveDir = 1;
    function blackhole() { if (bh || done) return; bh = { t: performance.now(), reset: false }; units.forEach(function (U) { U.bhFrom = U.rig.position.clone(); U.burn = 0; }); }
    // circle gesture: one full turn around the middle of the stroke
    function circleTrack(d, x, y) {
      d.pts = d.pts || []; d.pts.push([x, y]); if (d.pts.length < 8) return;
      var cx = 0, cy = 0; d.pts.forEach(function (p) { cx += p[0]; cy += p[1]; }); cx /= d.pts.length; cy /= d.pts.length;
      var acc = 0, span = 0;
      for (var i = 1; i < d.pts.length; i++) {
        var a1 = Math.atan2(d.pts[i - 1][1] - cy, d.pts[i - 1][0] - cx), a2 = Math.atan2(d.pts[i][1] - cy, d.pts[i][0] - cx), da = a2 - a1;
        if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; acc += da;
        span = Math.max(span, Math.hypot(d.pts[i][0] - cx, d.pts[i][1] - cy));
      }
      if (Math.abs(acc) > Math.PI * 1.85 && span > 30 && !d.circled) { d.circled = true; waterWave(acc > 0 ? 1 : -1); }
    }

    // the little friend: walks on the moving rows, plays with the spheres, rides a dragon
    var rowsEl = g.querySelectorAll('.g-row');
    function rowInfo() {
      return [].map.call(rowsEl, function (r, i) {
        var rc = r.getBoundingClientRect(), tr = r.firstElementChild, wdt = tr ? tr.scrollWidth / 2 : 1000, dur = tr ? parseFloat(tr.style.animationDuration) || 160 : 160;
        return { top: rc.top + 9, speed: (r.classList.contains('rev') ? -1 : 1) * wdt / dur };
      });
    }
    var fig = { x: innerWidth * 0.32, y: 0, vx: 0, vy: 0, state: 'walk', row: 1, dir: 1, ph: 0, next: performance.now() + 2500, lookX: innerWidth / 2, lookY: innerHeight / 2, alpha: 1 };
    var dragon = { on: false, x: -200, y: 200, t: 0, next: performance.now() + 22000, dir: 1, ridden: false, leave: false };
    g.addEventListener('pointermove', function (e) { fig.lookX = e.clientX; fig.lookY = e.clientY; });
    function sphereScr(U) { var c = scr(U.rig.position); return { x: c[0], y: c[1], r: rad(U) * pxPerWorld() }; }
    function jumpTo(x, y, kind, extra, dur) { fig.state = 'jump'; fig.j = { x0: fig.x, y0: fig.y, x1: x, y1: y, t0: performance.now(), dur: dur || 650, kind: kind, extra: extra }; fig.dir = x >= fig.x ? 1 : -1; }
    function figHit(x, y) { return Math.hypot(x - fig.x, y - (fig.y - 20)) < 32; }
    function chooseAction(now, ri) {
      var R = rowInfo(), r = Math.random();
      if (r < 0.45) { // visit a sphere next to this row
        var slots = []; if (ri > 0) slots.push(ri - 1); if (ri < ROWSN) slots.push(ri); var sl = slots[(Math.random() * slots.length) | 0];
        var cand = units.filter(function (U) { return U.r === sl && !U.dead; }).map(function (U) { var s = sphereScr(U); return { U: U, s: s, d: Math.abs(s.x - fig.x) }; }).sort(function (a, b) { return a.d - b.d; });
        if (cand.length) { var c = cand[Math.min(cand.length - 1, (Math.random() * 2) | 0)]; fig.target = c.U; jumpTo(c.s.x, c.s.y - c.s.r + 3, 'sphere', c.U, 700); return; }
      }
      if (r < 0.75) { var nr = Math.max(0, Math.min(R.length - 1, ri + (Math.random() < 0.5 ? -1 : 1))); if (nr === ri) nr = ri ? ri - 1 : 1; jumpTo(fig.x + (Math.random() - 0.5) * 160, R[nr].top, 'row', nr, 650); return; }
      fig.state = 'look'; fig.until = now + 1600 + Math.random() * 1200;
    }
    function updateFig(now, dt) {
      if (done) { fig.alpha = Math.max(0, fig.alpha - dt * 2); return; }
      var W = innerWidth, H = innerHeight, R = rowInfo();
      fig.ph += dt * 9;
      if (fig.state === 'grab') return;
      if (fig.state === 'walk' || fig.state === 'look') {
        var row = R[fig.row]; fig.y = row.top; fig.x += row.speed * dt + (fig.state === 'walk' ? fig.dir * 34 * dt : 0);
        if (fig.x < 24 || fig.x > W - 24) { fig.x = Math.max(24, Math.min(W - 24, fig.x)); fig.dir = fig.x < W / 2 ? 1 : -1; if (Math.random() < 0.5) chooseAction(now, fig.row); }
        if (fig.state === 'look' && now > fig.until) fig.state = 'walk';
        if (fig.state === 'walk' && now > fig.next) { fig.next = now + 2200 + Math.random() * 3200; chooseAction(now, fig.row); }
        if (dragon.on && !dragon.ridden && !dragon.leave && Math.abs(dragon.x - fig.x) < 220 && Math.abs(dragon.y - fig.y) < 260 && fig.state === 'walk') jumpTo(dragon.x, dragon.y - 14, 'dragon', null, 520);
      } else if (fig.state === 'jump') {
        var j = fig.j, t = Math.min(1, (now - j.t0) / j.dur);
        if (j.kind === 'sphere' && j.extra) { var s = sphereScr(j.extra); j.x1 = s.x; j.y1 = s.y - s.r + 3; }
        if (j.kind === 'dragon') { j.x1 = dragon.x; j.y1 = dragon.y - 14; }
        fig.x = j.x0 + (j.x1 - j.x0) * t; fig.y = j.y0 + (j.y1 - j.y0) * t - Math.sin(t * Math.PI) * 70;
        if (t >= 1) {
          if (j.kind === 'row') { fig.state = 'walk'; fig.row = j.extra; fig.next = now + 1500 + Math.random() * 2500; }
          else if (j.kind === 'sphere') { fig.state = 'onSphere'; fig.U = j.extra; fig.until = now + 2200 + Math.random() * 1800; fig.tug = now; fig.prank = Math.random() < 0.18; }
          else if (j.kind === 'dragon') { if (dragon.on && !dragon.leave) { fig.state = 'ride'; dragon.ridden = true; dragon.t = 0; } else fig.state = 'fly'; }
        }
      } else if (fig.state === 'onSphere') {
        var U = fig.U, s2 = sphereScr(U); fig.x = s2.x + Math.sin(now / 300) * s2.r * 0.2; fig.y = s2.y - s2.r + 3;
        if (now - fig.tug > 500) { fig.tug = now; U.vel.add(new T.Vector3((Math.random() - 0.5) * 2, (Math.random() - 0.3) * 1.5, 0).multiplyScalar(U.k * 3)); U.spinV += (Math.random() - 0.5) * 6; U.shiver = 0.5; if (Math.random() < 0.2) { var lv = liveCables(U); if (lv.length) snap(U, U.cables.indexOf(lv[0]), false); } }
        if (fig.prank && now > fig.until - 900 && !U.burn) { ignite(U); fig.prank = false; fig.match = now; }
        if (U.dead || now > fig.until) { var below = Math.min(R.length - 1, U.r + 1), above = U.r, nr2 = Math.random() < 0.5 ? above : below; jumpTo(fig.x + (Math.random() - 0.5) * 120, R[nr2].top, 'row', nr2, 600); }
      } else if (fig.state === 'ride') {
        fig.x = dragon.x - dragon.dir * 4; fig.y = dragon.y - 12;
        if (dragon.t > 7) { var nr3 = R.reduce(function (best, rr, i2) { return Math.abs(rr.top - fig.y) < Math.abs(R[best].top - fig.y) ? i2 : best; }, 0); dragon.ridden = false; dragon.leave = true; jumpTo(Math.max(30, Math.min(W - 30, fig.x)), R[nr3].top, 'row', nr3, 650); }
      } else if (fig.state === 'fly') {
        fig.vy += 1400 * dt; fig.x += fig.vx * dt; fig.y += fig.vy * dt; fig.vx *= Math.pow(0.7, dt);
        if (fig.x < 12) { fig.x = 12; fig.vx = Math.abs(fig.vx) * 0.6; } if (fig.x > W - 12) { fig.x = W - 12; fig.vx = -Math.abs(fig.vx) * 0.6; }
        if (fig.y < 30) { fig.y = 30; fig.vy = Math.abs(fig.vy) * 0.4; }
        units.forEach(function (U) { var s3 = sphereScr(U), dd = Math.hypot(s3.x - fig.x, s3.y - (fig.y - 12)); if (dd < s3.r) { var ppw = pxPerWorld(); U.vel.add(new T.Vector3(fig.vx / ppw * 0.5, -fig.vy / ppw * 0.5, 0)); U.spinV += fig.vx / 120; U.shiver = 1; fig.vx *= -0.5; fig.vy *= -0.4; } });
        if (fig.vy > 0) R.forEach(function (rr, i3) { if (fig.py !== undefined && fig.py <= rr.top && fig.y >= rr.top && fig.state === 'fly') { fig.state = 'walk'; fig.row = i3; fig.y = rr.top; fig.next = now + 1200; } });
        if (fig.y > H - 6) { fig.y = H - 6; fig.vy = -Math.abs(fig.vy) * 0.5; if (Math.abs(fig.vy) < 200) jumpTo(fig.x, R[R.length - 1].top, 'row', R.length - 1, 600); }
      }
      fig.py = fig.y;
    }
    function updateDragon(now, dt) {
      var W = innerWidth, H = innerHeight;
      if (!dragon.on) { if (now > dragon.next && !done) { dragon.on = true; dragon.dir = Math.random() < 0.5 ? 1 : -1; dragon.x = dragon.dir > 0 ? -90 : W + 90; dragon.y = H * (0.25 + Math.random() * 0.4); dragon.t = 0; dragon.leave = false; dragon.ridden = false; dragon.by = dragon.y; } return; }
      dragon.t += dt;
      if (dragon.ridden) { var cx = W / 2, cy = H / 2, ax = W * 0.36, ay = H * 0.28, px = dragon.x; dragon.x = cx + ax * Math.sin(dragon.t * 0.9 - 1.2); dragon.y = cy + ay * Math.sin(dragon.t * 1.8); dragon.dir = dragon.x >= px ? 1 : -1; }
      else { dragon.x += dragon.dir * (dragon.leave ? 260 : 150) * dt; dragon.y = dragon.by + Math.sin(dragon.t * 2) * 40 - (dragon.leave ? dragon.t * 20 : 0); }
      if ((dragon.x < -140 || dragon.x > W + 140) && dragon.t > 1.5 && !dragon.ridden) { dragon.on = false; dragon.next = now + 45000 + Math.random() * 35000; }
    }
    function drawDragon(c, now) {
      if (!dragon.on) return;
      var x = dragon.x, y = dragon.y, d = dragon.dir, fl = Math.sin(now / 110);
      c.save(); c.translate(x, y); c.scale(d, 1);
      c.fillStyle = '#0f766e'; c.strokeStyle = '#0f766e'; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-26, 2); c.quadraticCurveTo(-46, 8 + fl * 4, -58, -2); c.stroke(); // tail
      c.beginPath(); c.moveTo(-58, -2); c.lineTo(-66, -7); c.lineTo(-63, 2); c.closePath(); c.fill();
      var gr3 = c.createLinearGradient(0, -10, 0, 12); gr3.addColorStop(0, '#14b8a6'); gr3.addColorStop(1, '#0f766e'); c.fillStyle = gr3;
      c.beginPath(); c.ellipse(-6, 2, 24, 9, -0.08, 0, 6.283); c.fill(); // body
      c.beginPath(); c.moveTo(12, -2); c.quadraticCurveTo(22, -10, 26, -16); c.lineWidth = 6; c.strokeStyle = '#14b8a6'; c.stroke(); // neck
      c.beginPath(); c.ellipse(30, -18, 8, 5.5, 0.2, 0, 6.283); c.fill(); // head
      c.fillStyle = '#0f766e'; c.beginPath(); c.moveTo(26, -22); c.lineTo(22, -30); c.lineTo(29, -23); c.fill(); // horn
      c.fillStyle = '#fff'; c.beginPath(); c.arc(32, -20, 1.8, 0, 6.283); c.fill(); c.fillStyle = '#0f172a'; c.beginPath(); c.arc(32.6, -20, 0.9, 0, 6.283); c.fill();
      c.fillStyle = 'rgba(45,212,191,.75)'; c.beginPath(); c.moveTo(-10, -4); c.lineTo(-24, -26 - fl * 14); c.lineTo(4, -6); c.closePath(); c.fill(); // wing
      c.fillStyle = 'rgba(20,184,166,.55)'; c.beginPath(); c.moveTo(-4, -3); c.lineTo(-12, -22 + fl * 10); c.lineTo(8, -5); c.closePath(); c.fill();
      c.restore();
    }
    function drawFig(c, now) {
      if (fig.alpha <= 0) return;
      var x = fig.x, y = fig.y, s = fig.state, walking = s === 'walk', air = s === 'fly' || s === 'grab' || s === 'jump', sit = s === 'ride';
      c.save(); c.translate(x, y); c.scale(1.4, 1.4); c.translate(-x, -y); c.globalAlpha = fig.alpha; c.strokeStyle = '#0f172a'; c.lineWidth = 2.2; c.lineCap = 'round'; c.lineJoin = 'round';
      var sw = walking ? Math.sin(fig.ph) * 0.6 : air ? Math.sin(fig.ph * 2) * 0.9 : 0, hip = [x, y - 10], sh = [x, y - 18];
      c.beginPath(); // legs
      if (sit) { c.moveTo(hip[0], hip[1]); c.lineTo(x - 5, y - 4); c.moveTo(hip[0], hip[1]); c.lineTo(x + 6, y - 3); }
      else { c.moveTo(hip[0], hip[1]); c.lineTo(x + Math.sin(sw) * 8, y); c.moveTo(hip[0], hip[1]); c.lineTo(x - Math.sin(sw) * 8, y); }
      c.moveTo(hip[0], hip[1]); c.lineTo(sh[0], sh[1] - 1); // body
      var armUp = air || s === 'look';
      if (s === 'onSphere') { c.moveTo(sh[0], sh[1]); c.lineTo(x - 8, y - 6 + Math.sin(now / 120) * 3); c.moveTo(sh[0], sh[1]); c.lineTo(x + 8, y - 6 - Math.sin(now / 120) * 3); }
      else if (armUp) { c.moveTo(sh[0], sh[1]); c.lineTo(x - 9, y - 27 + Math.sin(now / 90) * 2); c.moveTo(sh[0], sh[1]); c.lineTo(x + 9, y - (s === 'look' ? 22 + Math.sin(now / 100) * 5 : 27)); }
      else { c.moveTo(sh[0], sh[1]); c.lineTo(x - Math.sin(sw) * 7, y - 9); c.moveTo(sh[0], sh[1]); c.lineTo(x + Math.sin(sw) * 7, y - 9); }
      c.stroke();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y - 25, 5.5, 0, 6.283); c.fill(); c.stroke(); // head
      var la = Math.atan2(fig.lookY - (y - 25), fig.lookX - x), ex = Math.cos(la) * 1.8, ey = Math.sin(la) * 1.5;
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(x - 1.8 + ex, y - 25.5 + ey, 0.95, 0, 6.283); c.arc(x + 1.8 + ex, y - 25.5 + ey, 0.95, 0, 6.283); c.fill();
      c.strokeStyle = '#1d4ed8'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x - 4, y - 19.5); c.lineTo(x + 4, y - 19.5); c.lineTo(x + 4 - fig.dir * 9, y - 17 + Math.sin(now / 140) * 2); c.stroke(); // scarf
      if (fig.match && now - fig.match < 700) { c.fillStyle = 'rgba(255,140,30,.9)'; c.beginPath(); c.ellipse(x + 10, y - 13, 2.5, 4, 0, 0, 6.283); c.fill(); }
      c.restore();
    }
    function drawWater(c, now, W, H) {
      if (sprinkleT && now - sprinkleT < 2800) { // sprinkler heads along the top
        var n = Math.max(4, Math.round(W / 220)), tS = (now - sprinkleT) / 2800;
        for (var i = 0; i < n; i++) { var hx = (i + 0.5) * W / n; c.fillStyle = 'rgba(100,116,139,.9)'; c.fillRect(hx - 7, 0, 14, 8); c.beginPath(); c.arc(hx, 10, 5, 0, 6.283); c.fill();
          c.strokeStyle = 'rgba(96,165,250,' + (0.35 * (1 - tS)).toFixed(3) + ')'; c.lineWidth = 2;
          for (var k2 = -2; k2 <= 2; k2++) { c.beginPath(); c.moveTo(hx, 12); c.quadraticCurveTo(hx + k2 * 30, 60, hx + k2 * 55, 140 + Math.sin(now / 80 + k2) * 6); c.stroke(); } }
      }
      if (waveT && now - waveT < 1300) { // a sheet of water sweeps across
        var tw = (now - waveT) / 1300, front = (waveDir > 0 ? -0.2 + tw * 1.4 : 1.2 - tw * 1.4) * W, wd = W * 0.35;
        var g4 = c.createLinearGradient(front - wd, 0, front + wd, 0);
        g4.addColorStop(0, 'rgba(147,197,253,0)'); g4.addColorStop(0.5, 'rgba(96,165,250,.32)'); g4.addColorStop(0.62, 'rgba(219,234,254,.55)'); g4.addColorStop(1, 'rgba(147,197,253,0)');
        c.fillStyle = g4; c.beginPath(); c.moveTo(front - wd, H);
        for (var yy = H; yy >= 0; yy -= 20) c.lineTo(front + Math.sin(yy / 40 + now / 120) * 18 * waveDir, yy);
        c.lineTo(front - wd * waveDir, 0); c.closePath(); c.fill();
      }
    }
    function drawHole(c, now) {
      if (!bh) return;
      var e2 = (now - bh.t) / 1000, ctr = scr(new T.Vector3(0, 0, 0)), r;
      if (e2 < 1.4) r = 6 + 30 * ease(e2 / 1.4); else if (e2 < 2.5) r = 36 + Math.sin(now / 90) * 2; else r = 36 * (1 - ease((e2 - 2.5) / 0.35));
      if (r <= 0.5) return;
      var halo = c.createRadialGradient(ctr[0], ctr[1], r * 0.8, ctr[0], ctr[1], r * 3.2);
      halo.addColorStop(0, 'rgba(15,23,42,.35)'); halo.addColorStop(0.4, 'rgba(30,58,138,.12)'); halo.addColorStop(1, 'rgba(30,58,138,0)');
      c.fillStyle = halo; c.beginPath(); c.arc(ctr[0], ctr[1], r * 3.2, 0, 6.283); c.fill();
      c.save(); c.translate(ctr[0], ctr[1]); c.rotate(now / 260);
      c.strokeStyle = 'rgba(251,146,60,.85)'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, r * 1.9, r * 0.55, 0, 0, 6.283); c.stroke();
      c.strokeStyle = 'rgba(96,165,250,.6)'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(0, 0, r * 2.4, r * 0.75, 0.3, 0, 6.283); c.stroke();
      c.restore();
      c.fillStyle = '#020617'; c.beginPath(); c.arc(ctr[0], ctr[1], r, 0, 6.283); c.fill();
      c.strokeStyle = 'rgba(255,237,213,.9)'; c.lineWidth = 1.2; c.beginPath(); c.arc(ctr[0], ctr[1], r + 1.5, 0, 6.283); c.stroke();
    }
    function updateHole(now) {
      if (!bh) return false;
      var e2 = (now - bh.t) / 1000;
      units.forEach(function (U, n) {
        if (e2 < 1.4) { var t = ease(e2 / 1.4), ang = t * t * 5 + n * 0.1; var p0 = U.bhFrom; U.rig.position.set((p0.x * Math.cos(ang) - p0.y * Math.sin(ang)) * (1 - t), (p0.x * Math.sin(ang) + p0.y * Math.cos(ang)) * (1 - t), 0); U.rig.scale.setScalar(U.k * Math.max(0.02, 1 - t)); U.spinV = 20; }
        else if (e2 < 2.5) { U.rig.visible = false; if (!bh.reset) { rebuild(U); } }
        else { U.rig.visible = true; var t2 = ease((e2 - 2.5) / 0.9); U.rig.position.copy(U.home).multiplyScalar(t2); U.rig.scale.setScalar(U.k * Math.max(0.02, t2)); U.vel.set(0, 0, 0); }
      });
      if (e2 >= 1.4 && !bh.reset) { bh.reset = true; spark(new T.Vector3(0, 0, 0), 30, 2); }
      if (e2 > 3.4) { units.forEach(function (U) { U.rig.visible = true; U.rig.scale.setScalar(U.k); U.rig.position.copy(U.home); U.spinV = 0; }); bh = null; return false; }
      return true;
    }

    var last = performance.now(), alive = true;
    function frame(now) {
      if (!alive) return;
      var dt = Math.max(0, Math.min(0.033, (now - last) / 1000)); last = now;
      var e = done ? (now - unlockT) / 1000 : 0;
      var holeOn = updateHole(now); updateFig(now, dt); updateDragon(now, dt);
      if (sprinkleT && now - sprinkleT < 2600 && units[0]) { var R1 = rad(units[0]); for (var sk = 0; sk < 5; sk++) puff(3, new T.Vector3((Math.random() * 2 - 1) * wallX, -floorY + 0.2, 0.5), new T.Vector3((Math.random() - 0.5) * R1 * 0.6, -R1 * (5 + Math.random() * 3), 0), 1.4, R1 * 0.09, R1 * 0.13); }
      if (drag && drag.kind === 'node') {
        var off = tmp2.subVectors(drag.U.P[drag.n], P0[drag.n]).clone();
        units.forEach(function (O) { if (O === drag.U || O.dead) return; var hp = hops(O, drag.U); if (hp > 1) return; O.P[drag.n].lerp(P0[drag.n].clone().addScaledVector(off, -0.25), 0.06); });
      }
      if (!done && !holeOn) {
        units.forEach(function (U) {
          if (drag && drag.kind === 'move' && drag.U === U) return;
          var F = GRAV ? new T.Vector3(0, -9 * U.k * 3, 0) : tmp.subVectors(U.home, U.rig.position).multiplyScalar(10).clone();
          if (!GRAV) U.links.forEach(function (L) { var O = other(L, U), d = tmp2.subVectors(O.rig.position, U.rig.position), len = d.length() || 1e-6; F.addScaledVector(d, (len - L.rest) / len * 3.5); });
          U.vel.addScaledVector(F, dt).multiplyScalar(Math.pow(GRAV ? 0.6 : 0.12, dt));
        });
        units.forEach(function (U) {
          if (drag && drag.kind === 'move' && drag.U === U) return;
          U.rig.position.addScaledVector(U.vel, dt);
          if (GRAV) { var R0 = rad(U);
            if (U.rig.position.y < floorY + R0) { U.rig.position.y = floorY + R0; if (U.vel.y < 0) { if (U.vel.y < -4 * U.k * 3) { U.shiver = 1; var lv = liveCables(U); if (lv.length) snap(U, U.cables.indexOf(lv[0]), false); } U.vel.y *= -0.45; U.vel.x *= 0.9; U.spinV += U.vel.x / R0 * 0.3; } }
            if (U.rig.position.x < -wallX + R0) { U.rig.position.x = -wallX + R0; U.vel.x = Math.abs(U.vel.x) * 0.5; }
            if (U.rig.position.x > wallX - R0) { U.rig.position.x = wallX - R0; U.vel.x = -Math.abs(U.vel.x) * 0.5; } }
        });
        for (var a = 0; a < units.length; a++) for (var b = a + 1; b < units.length; b++) {
          var A = units[a], B = units[b], d2 = tmp.subVectors(B.rig.position, A.rig.position), dist = d2.length(), minD = (rad(A) + rad(B)) * 0.98;
          if (dist < minD && dist > 1e-6) {
            var nrm = d2.divideScalar(dist), push = (minD - dist) / 2;
            A.rig.position.addScaledVector(nrm, -push); B.rig.position.addScaledVector(nrm, push);
            var rv = tmp2.subVectors(B.vel, A.vel).dot(nrm);
            if (rv < 0) {
              A.vel.addScaledVector(nrm, rv * 0.9); B.vel.addScaledVector(nrm, -rv * 0.9);
              var hs = -rv / (rad(A) || 1);
              if (hs > 3) { A.shiver = B.shiver = 1; spark(A.rig.position.clone().lerp(B.rig.position, 0.5), 6, 2 * A.k * 3);
                [A, B].forEach(function (X) { var lv = liveCables(X); if (lv.length && Math.random() < 0.6) snap(X, X.cables.indexOf(lv[(Math.random() * lv.length) | 0]), false); });
                A.spinV += (Math.random() - 0.5) * hs; B.spinV += (Math.random() - 0.5) * hs;
              }
            }
          }
        }
        // gears: a spinning sphere turns its tied neighbours the other way, a little less each step out
        var spinOf = function (U) { return (drag && drag.kind === 'spin' && drag.U === U) ? (U.liveSpin || 0) : U.spinV; };
        LINKS.forEach(function (L) {
          var sa = spinOf(L.a), sb = spinOf(L.b), rate = (L.diag ? 1.2 : 3) * dt, drv, fol;
          if (Math.abs(sa) >= Math.abs(sb)) { drv = L.a; fol = L.b; } else { drv = L.b; fol = L.a; }
          if (drag && drag.kind === 'spin' && drag.U === fol) return;
          var tgt = -0.8 * spinOf(drv); fol.spinV += (tgt - fol.spinV) * Math.min(1, rate);
          fol.spinX += (-0.8 * drv.spinX - fol.spinX) * Math.min(1, rate * 0.6);
        });
      }
      units.forEach(function (U, n) {
        for (var s = 0; s < 3; s++) step(U, dt / 3, boomed);
        U.dragW *= Math.pow(0.15, dt);
        var w = Math.max(Math.abs(U.spinV) + Math.abs(U.spinX), U.dragW);
        U.heat = 0; // fire only from the Torch (or the little friend's mischief)
        if (U.wet && now - U.wet < 2600 && Math.random() < dt * 12) puff(3, U.rig.position.clone().add(new T.Vector3((Math.random() - 0.5) * rad(U) * 1.2, -rad(U) * 0.85, 0.4)), new T.Vector3(0, -rad(U) * 0.6, 0), 0.8, rad(U) * 0.08, rad(U) * 0.12);
        var bt = U.burn ? (now - U.burn) / 1000 : 0, R0 = rad(U), inten = U.burn ? Math.min(1, bt * 1.4) * (bt > 5.4 ? Math.max(0, 6.4 - bt) : 1) : 0;
        if (U.burn && !done) {
          var rate = 40 * inten;
          for (var f = 0; f < rate * dt * 3 || (Math.random() < rate * dt * 3 - f); f++) {
            var ang = Math.random() * 6.283, rr = R0 * (0.15 + Math.random() * 0.55);
            puff(0, U.rig.position.clone().add(new T.Vector3(Math.cos(ang) * rr, -R0 * 0.35 + Math.random() * R0 * 0.5, Math.sin(ang) * rr * 0.3)),
              new T.Vector3((Math.random() - 0.5) * R0 * 0.2, R0 * (1 + Math.random() * 0.9), 0), 0.4 + Math.random() * 0.4, R0 * (0.2 + Math.random() * 0.16), R0 * (0.55 + Math.random() * 0.45));
            if (Math.random() < 0.18) puff(1, U.rig.position.clone().add(new T.Vector3((Math.random() - 0.5) * R0 * 0.6, R0 * 0.5, 0)), new T.Vector3((Math.random() - 0.5) * R0 * 0.2, R0 * 0.7, 0), 1.6 + Math.random() * 1.2, R0 * 0.8, R0 * 0.8);
          }
          if (Math.random() < dt * 2.6) { var lv = liveCables(U); if (lv.length) snap(U, U.cables.indexOf(lv[(Math.random() * lv.length) | 0]), false); }
          if (bt > 1.2) U.links.forEach(function (L) { var O = other(L, U); if (!O.burn && Math.random() < dt * (L.diag ? 0.18 : 0.45)) ignite(O); });
          if (bt > 6.4) rebuild(U);
        }
        U.glow.position.copy(U.rig.position); U.glow.position.z -= 0.6; U.glow.scale.setScalar(R0 * 3.4 * (1 + 0.06 * Math.sin(now / 80 + n)));
        U.glow.material.opacity = done ? 0 : Math.max(inten * (0.55 + 0.15 * Math.sin(now / 60 + n * 2)), U.heat * 0.25);
        if (U.dead && !done && now - U.dead > 5200) rebuild(U);
        U.cables.forEach(function (c) {
          if (!done && !U.burn && !U.dead && c.broken && now - c.broken > 6000) { c.broken = 0; c.m.visible = true; c.h.visible = true; }
          if (done && !c.broken && e > c.at) { c.broken = now; c.m.visible = false; spark(worldMid(U, c), 3, 3 * U.k * 3); }
        });
        if (!(drag && (drag.kind === 'spin' || drag.kind === 'move') && drag.U === U)) {
          U.rig.rotation.y += U.spinV * dt; U.rig.rotation.x += U.spinX * dt;
          U.spinV *= Math.pow(done ? 1 : 0.55, dt); U.spinX *= Math.pow(done ? 1 : 0.55, dt);
          if (!reduce && !done && Math.abs(U.spinV) < 0.05) U.rig.rotation.y += ((U.r + U.c) % 2 ? -0.05 : 0.06) * dt;
          if (!done && Math.abs(U.spinX) < 0.05) U.rig.rotation.x *= Math.pow(0.5, dt);
        }
        U.shiver *= Math.pow(0.05, dt); U.pulse *= Math.pow(0.02, dt);
        if (done) {
          U.spinV += (18 * (n % 2 ? 1 : -1) - U.spinV) * Math.min(1, dt * 2); U.spinX += (5 - U.spinX) * Math.min(1, dt * 1.5);
          U.glassMat.color.copy(GLASS); U.glassMat.emissive.copy(BLUE); U.glassMat.emissiveIntensity = Math.min(0.7, e * 0.8);
          U.cmat.color.copy(BLUE); U.cmat.emissive.setHex(0x38bdf8); U.cmat.emissiveIntensity = Math.min(1, e);
          if (!U._from) U._from = U.rig.position.clone();
          U.rig.position.copy(U._from).multiplyScalar(1 - ease((e - 0.5) / 1.0));
        } else {
          var jit = U.shiver * 0.06 * U.k * 3; if (jit) U.rig.position.add(new T.Vector3((Math.random() - 0.5) * jit, (Math.random() - 0.5) * jit, 0));
          var hot = Math.max(U.heat * 0.5, inten);
          U.cmat.color.copy(BLUE).lerp(FIRE, hot); if (U.burn) U.cmat.color.lerp(CHAR, Math.min(0.85, bt / 6));
          U.cmat.emissiveIntensity = hot * 0.7 * (U.burn ? 0.8 + 0.2 * Math.sin(now / 50 + n) : 1);
          U.smat.emissiveIntensity = inten * (0.4 + 0.15 * Math.sin(now / 70 + n));
          U.glassMat.color.copy(GLASS).lerp(WARM, hot * 0.8); if (U.wet && now - U.wet < 2500) U.glassMat.color.lerp(new T.Color(0x9cc8ff), 0.6 * (1 - (now - U.wet) / 2500)); U.glassMat.emissive.setHex(0xff7a1a); U.glassMat.emissiveIntensity = inten * 0.18;
          if (U.dead) { var d3 = (now - U.dead) / 1000; U.glassMat.opacity = Math.max(0.04, 0.11 - d3 * 0.2); U.inner.material.opacity = Math.max(0.01, 0.03 - d3 * 0.05); }
        }
        var gs = 1 + U.pulse * 0.03 + (boomed ? (e - 1.55) * 1.6 : 0);
        U.glass.scale.setScalar(gs); U.inner.scale.setScalar(gs);
        if (boomed) { U.glassMat.opacity = Math.max(0, 0.11 * (1 - (e - 1.55) / 0.9)); U.inner.material.opacity = Math.max(0, 0.03 * (1 - (e - 1.55) / 0.9)); }
        U.struts.forEach(place, U); U.cables.forEach(function (c) { if (!c.broken) place.call(U, c); });
        U.nodes.forEach(function (nd, i) { nd.m.position.copy(U.P[i]); nd.h.position.copy(U.P[i]); });
      });
      LINKS.forEach(function (L, q) {
        var A = L.a.rig.position, B = L.b.rig.position, strain = Math.min(1, Math.abs(A.distanceTo(B) - L.rest) / (L.rest * 0.25 || 1));
        lpos.set([A.x, A.y, -0.3, B.x, B.y, -0.3], q * 6);
        var cc = new T.Color(0xdbe3ee).lerp(BLUE, strain * 0.8); if (L.a.burn || L.b.burn) cc.lerp(FIRE, 0.7);
        lcol.set([cc.r, cc.g, cc.b, cc.r, cc.g, cc.b], q * 6);
      });
      lg.attributes.position.needsUpdate = true; lg.attributes.color.needsUpdate = true;
      lattice.material.opacity = done ? Math.max(0, 0.8 - e * 1.5) : (GRAV ? 0.25 : 0.8);
      if (done && !boomed && e > 1.55) {
        boomed = true; ring.visible = ring2.visible = flash.visible = true; spark(new T.Vector3(0, 0, 0), 300, 7);
        units.forEach(function (U) { U.P.forEach(function (p, i) { U.V[i].copy(p).normalize().multiplyScalar(6 + Math.random() * 6).add(new T.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(4)); }); });
      }
      if (boomed) {
        var fb = (e - 1.55);
        ring.lookAt(C.position); ring.scale.setScalar(0.5 + fb * 16); ring.material.opacity = Math.max(0, 0.85 * (1 - fb / 1.1));
        flash.scale.setScalar(0.5 + fb * 9); flash.material.opacity = Math.max(0, 0.9 * (1 - fb / 0.8));
        ring2.lookAt(C.position); ring2.scale.setScalar(0.3 + Math.max(0, fb - 0.12) * 11); ring2.material.opacity = Math.max(0, 0.9 * (1 - fb / 1.3));
      }
      for (var p = 0; p < PM; p++) {
        if (plife[p] > 0) {
          plife[p] -= dt; var l = Math.max(0, plife[p] / pmax[p]);
          pvel[p].y -= 2 * dt; pvel[p].multiplyScalar(0.98); pcol[p * 3] = 1; pcol[p * 3 + 1] = 0.75 + 0.25 * l; pcol[p * 3 + 2] = 0.35 + 0.6 * l * l;
          ppos[p * 3] += pvel[p].x * dt; ppos[p * 3 + 1] += pvel[p].y * dt; ppos[p * 3 + 2] += pvel[p].z * dt;
          if (plife[p] <= 0) ppos[p * 3 + 1] = -999;
        }
      }
      pg.attributes.position.needsUpdate = true; pg.attributes.color.needsUpdate = true;
      pmat.size = 0.06 * (units[0].k / 0.3) + 0.02;
      SPR.forEach(function (P) {
        if (P.life <= 0) { if (P.s.visible) P.s.visible = false; return; }
        P.life -= dt; var t = 1 - Math.max(0, P.life) / P.max;
        P.s.position.addScaledVector(P.v, dt);
        if (P.kind === 0) {
          P.v.x += (Math.random() - 0.5) * dt * P.w * 6; P.s.scale.set(P.w * (1 - t * 0.6), P.h * (1 - t * 0.3) * (0.9 + 0.2 * Math.random()), 1);
          P.s.material.opacity = Math.min(1, t * 7) * Math.pow(1 - t, 1.3) * 0.75; P.s.material.rotation = Math.atan2(-P.v.x, Math.max(0.01, P.v.y));
          P.s.material.color.setRGB(1, 1 - t * 0.35, 1 - t * 0.75);
        } else if (P.kind === 3) {
          P.v.y -= P.w * 40 * dt; P.s.scale.setScalar(P.w * (1 - t * 0.3)); P.s.material.opacity = (1 - t) * 0.85; P.s.material.color.setRGB(0.45, 0.68, 1);
          units.forEach(function (U) { if (U.burn && U.rig.position.distanceTo(P.s.position) < rad(U) * 1.1) douse(U); });
        } else if (P.kind === 2) {
          P.v.multiplyScalar(Math.pow(0.05, dt)); P.s.scale.setScalar(P.w * (0.5 + t * 1.6)); P.s.material.opacity = (1 - t) * 0.85; P.s.material.color.setRGB(1, 1 - t * 0.3, 1 - t * 0.6);
        } else {
          P.s.scale.setScalar(P.w * (0.6 + t * 1.4)); P.s.material.opacity = Math.min(1, t * 4) * (1 - t) * (P.steam ? 0.35 : 0.5); if (P.steam) P.s.material.color.setRGB(2.2, 2.2, 2.3); else P.s.material.color.setRGB(1, 1, 1);
        }
        if (P.life <= 0) P.s.visible = false;
      });
      // 2D layer: sword trail and blast waves
      var dpr = fx.width / innerWidth; fxc.setTransform(dpr, 0, 0, dpr, 0, 0); fxc.clearRect(0, 0, innerWidth, innerHeight);
      trail = trail.filter(function (pt) { return now - pt[2] < 220; });
      if (trail.length > 1) {
        fxc.lineCap = 'round'; fxc.lineJoin = 'round';
        for (var tI = 1; tI < trail.length; tI++) {
          var age = (now - trail[tI][2]) / 220, wdt = (1 - age) * 9;
          fxc.strokeStyle = 'rgba(29,78,216,' + (0.35 * (1 - age)).toFixed(3) + ')'; fxc.lineWidth = wdt + 6;
          fxc.beginPath(); fxc.moveTo(trail[tI - 1][0], trail[tI - 1][1]); fxc.lineTo(trail[tI][0], trail[tI][1]); fxc.stroke();
          fxc.strokeStyle = 'rgba(255,255,255,' + (0.95 * (1 - age)).toFixed(3) + ')'; fxc.lineWidth = Math.max(1, wdt * 0.5);
          fxc.beginPath(); fxc.moveTo(trail[tI - 1][0], trail[tI - 1][1]); fxc.lineTo(trail[tI][0], trail[tI][1]); fxc.stroke();
        }
      }
      waves = waves.filter(function (wv) { return now - wv.t < 700; });
      waves.forEach(function (wv) {
        var t = (now - wv.t) / 700, rr = wv.r * (0.15 + 0.85 * (1 - Math.pow(1 - t, 3)));
        fxc.strokeStyle = 'rgba(29,78,216,' + (0.5 * (1 - t)).toFixed(3) + ')'; fxc.lineWidth = 2 + 10 * (1 - t);
        fxc.beginPath(); fxc.arc(wv.x, wv.y, rr, 0, 6.283); fxc.stroke();
        if (t < 0.25) { var gr2 = fxc.createRadialGradient(wv.x, wv.y, 0, wv.x, wv.y, wv.r * 0.5); gr2.addColorStop(0, 'rgba(255,250,235,' + (0.9 * (1 - t * 4)).toFixed(3) + ')'); gr2.addColorStop(1, 'rgba(255,200,120,0)'); fxc.fillStyle = gr2; fxc.beginPath(); fxc.arc(wv.x, wv.y, wv.r * 0.5, 0, 6.283); fxc.fill(); }
      });
      drawWater(fxc, now, innerWidth, innerHeight); drawHole(fxc, now); drawDragon(fxc, now); drawFig(fxc, now);
      if (done) {
        var dk = e < 1.55 ? ease((e - 1.0) / 0.55) : 1 - ease((e - 2.4) / 0.8);
        R.setClearColor(bg.copy(white).lerp(night, dk), Math.max(0, Math.min(1, dk * 1.5)));
        if (stack) { stack.style.opacity = Math.max(0, 1 - e * 2); stack.style.pointerEvents = 'none'; }
        g.querySelectorAll('.g-tool').forEach(function (b2) { b2.style.opacity = Math.max(0, 1 - e * 2); b2.style.pointerEvents = 'none'; });
      }
      if (done && e > 3.0) cv.style.opacity = Math.max(0, 1 - (e - 3.0) / 0.5);
      if (done && e > 3.55) { alive = false; R.dispose(); removeEventListener('resize', resize); tutorial(0); return; }
      R.render(S, C); requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    if (/[?&]gatetest\b/.test(q)) window.__elv8gate = { token: token, buf: function () { return buf.slice(); }, units: units, ignite: function (n) { ignite(units[n]); }, scr: scr, tool: function (t) { TOOL = t; }, sprinkle: function () { sprinkle(); }, hole: function () { blackhole(); }, wave: function () { waterWave(1); }, fig: fig, dragon: dragon, douse: function (n) { douse(units[n]); }, grav: function (v) { GRAV = v; } };
  }

  function close() {
    g.remove(); doc.classList.remove('gate-on'); if (main) main.removeAttribute('aria-hidden');
    window.dispatchEvent(new Event('elv8:gate-done'));
  }

  var STEPS = [
    ['What this is', '<p><b>elevat.ing</b> is an ecosystem of free websites. Every domain we own is a doorway into it, and you just came through one.</p>'],
    ['Our mission', '<p>Free websites that elevate everybody in them, all together, for free. Free means free: no prices, no ads, no in-app purchases.</p><p>On any page you can press the microphone and talk. We hear you, and your voice shapes what we build next.</p>'],
    ['Our flagship products', '<ul><li><b>claudebomb.com</b>: the free prompt bank for every AI model.</li><li><b>personaldash.life</b>: a free personal dashboard. Press the mic, ask for a change, watch it happen.</li><li><b>workdash.life</b>: the work version of the dashboard.</li><li><b>endgame.life</b>: a picture of life around 2036.</li></ul><p class="g-small">Several of these arrive in early 2027.</p>']
  ];
  function tutorial(i) {
    var s = STEPS[i]; g.className = '';
    g.innerHTML = '<div class="g-wrap"><div class="g-step"><div class="g-dots" aria-hidden="true">' +
      STEPS.map(function (_, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '<i></i></div>' +
      '<h2 id="g-title" tabindex="-1">' + s[0] + '</h2>' + s[1] +
      '<div class="g-nav">' + (i ? '<button class="g-btn ghost" data-go="' + (i - 1) + '">Back</button>' : '<span></span>') +
      '<button class="g-btn" data-go="' + (i + 1) + '">Next</button></div></div></div>';
    g.querySelector('h2').focus();
    g.querySelectorAll('[data-go]').forEach(function (x) { x.addEventListener('click', function () { var n = +x.dataset.go; n < STEPS.length ? tutorial(n) : choice(); }); });
  }
  function choice() {
    g.className = '';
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
      close();
      if (/[?&]key=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
    });
  }
  load(scene);
})();
