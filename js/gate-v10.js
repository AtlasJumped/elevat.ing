/* elevat.ing entry gate ("Insert your key"), v10, 2026-12-07 (nine linked spheres, fire, collapse). Baseline kept as js/gate-v9.js and git tag gate-baseline-v9.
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
    try { R = new T.WebGLRenderer({ antialias: true }); } catch (e) { return fallback(); }
    R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    R.setClearColor(0xffffff, 1);
    cv = R.domElement; cv.className = 'g-cv'; cv.tabIndex = 0; cv.setAttribute('aria-label', 'Nine glass spheres, each holding a tensegrity, tied together in a lattice');
    var SITES = ['ilovedogs.dog', 'humanity.careers', 'aiformyparents.com', 'theneverendingstory.world', 'universemodel.ai', 'funsies.fun', 'fennsma.sh', 'honeybadger.monster', 'underthebed.monster', 'bedtime.monster', '3dprinting.monster', 'dadjoke.pro', 'chee.to', 'dragonrid.ing', 'dreamweav.ing', 'discombobulat.ing', 'mindru.sh', 'maincharacter.quest', 'sidecharacter.pro', 'existential.help', 'grubbing.money', 'cheapdate.live', 'couchhuddle.com', 'couchadvice.pro', 'timehacker.pro', 'digitalartist.pro', 'dogtrainer.pro', 'mobilitycoach.pro', 'posturecoach.pro', 'eli5.fitness', 'promptdesigner.pro', 'sitebuild.ing', 'aihir.ing', 'claudebomb.com', 'endgame.life', 'freeforever.pro', 'humanity.beauty', 'humanity.feedback', 'humanity.support', 'grandkids.life', '65plus.help', 'finalwishes.help', 'elevat.ing'];
    var here = location.hostname.replace(/^www\./, '');
    function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function links(list, hide) { return list.map(function (h) { return '<a href="https://' + h + '/"' + (h === here ? ' aria-current="page"' : '') + (hide ? ' tabindex="-1" aria-hidden="true"' : '') + '>' + h + '</a>'; }).join(''); }
    var TITLE = '<h1 class="g-mark" aria-label="Insert your key"><span class="g-txt" aria-hidden="true"></span><i class="g-line"></i></h1>';
    if (ROWS) {
      var rowHtml = function (i) { var l = shuffle(SITES); return '<nav class="g-row' + (i % 2 ? ' rev' : '') + '" aria-label="Doorways ' + (i + 1) + '"><div class="g-track" style="animation-duration:' + (150 + i * 17) + 's">' + links(l) + links(l, true) + '</div></nav>'; };
      g.innerHTML = '<div class="g-stack">' + TITLE + rowHtml(0) + '<div class="g-slot"></div>' + rowHtml(1) + '<div class="g-slot"></div>' + rowHtml(2) + '<div class="g-slot"></div>' + rowHtml(3) + '</div>';
    } else {
      g.innerHTML = TITLE + '<nav class="g-sites" aria-label="Doorways">' + links(shuffle(SITES)) + '</nav>';
    }
    g.appendChild(cv);
    (function drift() {
      var nv = g.querySelector('.g-sites'); if (!nv) return;
      var cur = nv.querySelector('[aria-current]'), dir = 1, hold = false, last = 0;
      if (cur) nv.scrollLeft = cur.offsetLeft - nv.clientWidth / 2 + cur.offsetWidth / 2;
      ['pointerenter', 'pointerdown', 'focusin', 'touchstart'].forEach(function (ev) { nv.addEventListener(ev, function () { hold = true; }, { passive: true }); });
      nv.addEventListener('pointerleave', function () { hold = false; });
      if (reduce) return;
      var pos = nv.scrollLeft;
      (function tick(t) {
        if (!nv.isConnected) return;
        var dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t;
        var max = nv.scrollWidth - nv.clientWidth;
        if (!hold && max > 0) { pos += dir * 28 * dt; if (pos >= max) { pos = max; dir = -1; } if (pos <= 0) { pos = 0; dir = 1; } nv.scrollLeft = pos; } else pos = nv.scrollLeft;
        requestAnimationFrame(tick);
      })(0);
    })();
    (function title() {
      var el = g.querySelector('.g-txt'), EN = 'INSERT YOUR KEY';
      var LANG = ['INSERTA TU LLAVE', 'INSÉREZ VOTRE CLÉ', 'SCHLÜSSEL EINSTECKEN', 'INSERISCI LA CHIAVE', 'INSIRA SUA CHAVE', 'STEEK JE SLEUTEL IN',
        'WŁÓŻ SWÓJ KLUCZ', 'ANAHTARINI TAK', 'INGIZA UFUNGUO WAKO', 'INSERE CLAVEM TUAM', 'ВСТАВЬТЕ КЛЮЧ', 'ΒΑΛΤΕ ΤΟ ΚΛΕΙΔΙ',
        '鍵を差し込んで', '插入你的钥匙', '열쇠를 넣으세요', 'ใส่กุญแจของคุณ', 'अपनी चाबी डालें', 'أدخل مفتاحك', 'הכנס את המפתח', 'CẮM CHÌA KHÓA VÀO'];
      var GL = Array.from('ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#*+=<>/ДЖЛФЯΣΩΛΞあカキス鍵門ㄱㅂ가나ก'), RTL = /[֐-ࣿ]/;
      if (reduce) { el.textContent = EN; return; }
      function fit() { el.style.transform = ''; var mw = Math.min(innerWidth - 24, 1100), sw = el.scrollWidth; if (sw > mw) el.style.transform = 'scale(' + (mw / sw).toFixed(3) + ')'; }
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
      function next() { k++; if (k % 4 === 0) return EN; if (!bag.length) bag = LANG.slice().sort(function () { return Math.random() - 0.5; }); var x = bag.pop(); return x === cur ? next() : x; }
      decode(EN, '');
      setInterval(function () { if (!el.isConnected) return; var nx = next(); decode(nx, cur); cur = nx; }, 4500);
      addEventListener('resize', fit);
    })();
    var S = new T.Scene(), C = new T.PerspectiveCamera(36, 1, 0.1, 200);
    S.add(new T.HemisphereLight(0xffffff, 0xdbe4f3, 0.9));
    var dl = new T.DirectionalLight(0xffffff, 0.9); dl.position.set(3, 5, 4); S.add(dl);
    var dl2 = new T.DirectionalLight(0xbfd3ff, 0.45); dl2.position.set(-4, -1, 2); S.add(dl2);

    // soft round sprite for embers, fire and smoke
    var sc = document.createElement('canvas'); sc.width = sc.height = 64;
    var sx = sc.getContext('2d'), gr = sx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    sx.fillStyle = gr; sx.fillRect(0, 0, 64, 64);
    var dot = new T.CanvasTexture(sc);

    // one tensegrity layout: expanded octahedron (6 struts, 12 nodes, 24 cables)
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
    var cylG = new T.CylinderGeometry(1, 1, 1, 10, 1), nodeG = new T.SphereGeometry(0.06, 14, 10), hitG = new T.SphereGeometry(0.26, 8, 6);
    var hitMat = new T.MeshBasicMaterial({ visible: false });
    var BLUE = new T.Color(0x1d4ed8), FIRE = new T.Color(0xff6a00), GLASS = new T.Color(0xe8f0fc), EMBERGLASS = new T.Color(0xffd2a8);
    function rod(rad, mat) { var m = new T.Mesh(cylG, mat); m.userData.rad = rad; return m; }

    // nine units on a 3 x 3 lattice
    var units = [], COLS = 3, ROWSN = 3;
    function makeUnit(u) {
      var U = { i: u, r: (u / COLS) | 0, c: u % COLS, home: new T.Vector3(), vel: new T.Vector3(), rig: new T.Group(), k: 0.3, spinV: 0, spinX: 0,
        pulse: 0, shiver: 0, heat: 0, burn: 0, immune: 0, dead: 0, links: [] };
      S.add(U.rig);
      U.glassMat = new T.MeshPhysicalMaterial({ color: 0xe8f0fc, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.2, depthWrite: false, emissive: 0x1d4ed8, emissiveIntensity: 0 });
      U.glass = new T.Mesh(new T.SphereGeometry(2, 48, 32), U.glassMat);
      U.inner = new T.Mesh(new T.SphereGeometry(1.98, 32, 24), new T.MeshBasicMaterial({ color: 0x9db4e0, transparent: true, opacity: 0.07, side: T.BackSide, depthWrite: false }));
      U.rig.add(U.inner); U.rig.add(U.glass); U.glass.userData = { unit: u };
      U.cmat = new T.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.1, roughness: 0.4, emissive: 0x1d4ed8, emissiveIntensity: 0 });
      U.smat = new T.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.35, roughness: 0.22, emissive: 0xff6a00, emissiveIntensity: 0 });
      U.P = P0.map(function (v) { return v.clone(); }); U.V = P0.map(function () { return new T.Vector3(); });
      U.struts = SP.map(function (p) { var e = { a: p[0], b: p[1], r: P0[p[0]].distanceTo(P0[p[1]]), m: rod(0.035, U.smat) }; U.rig.add(e.m); return e; });
      U.cables = CP.map(function (p, n) {
        var e = { a: p[0], b: p[1], r: P0[p[0]].distanceTo(P0[p[1]]) * 0.97, broken: 0, m: rod(0.011, U.cmat), h: rod(0.12, hitMat) };
        e.h.userData = { unit: u, cable: n }; U.rig.add(e.m); U.rig.add(e.h); return e;
      });
      U.nodes = U.P.map(function (p, n) {
        var m = new T.Mesh(nodeG, new T.MeshStandardMaterial({ color: 0xffffff, metalness: 0.2, roughness: 0.15, emissive: 0x1d4ed8, emissiveIntensity: 0.12 }));
        var h = new T.Mesh(hitG, hitMat); h.userData = { unit: u, node: n }; U.rig.add(m); U.rig.add(h); return { m: m, h: h };
      });
      units.push(U); return U;
    }
    for (i = 0; i < COLS * ROWSN; i++) makeUnit(i);

    // the lattice: every sphere is tied to its neighbours (sides and diagonals); you can see the ties stretch and glow
    var LINKS = [];
    units.forEach(function (A) { units.forEach(function (B) {
      if (B.i <= A.i) return; var dr = Math.abs(A.r - B.r), dc = Math.abs(A.c - B.c);
      if (dr <= 1 && dc <= 1) { var L = { a: A, b: B, rest: 1, diag: dr && dc }; LINKS.push(L); A.links.push(L); B.links.push(L); }
    }); });
    var lpos = new Float32Array(LINKS.length * 6), lcol = new Float32Array(LINKS.length * 6), lg = new T.BufferGeometry();
    lg.setAttribute('position', new T.BufferAttribute(lpos, 3)); lg.setAttribute('color', new T.BufferAttribute(lcol, 3));
    var lattice = new T.LineSegments(lg, new T.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9 }));
    lattice.frustumCulled = false; S.add(lattice);
    function other(L, U) { return L.a === U ? L.b : L.a; }
    function hops(A, B) { return Math.max(Math.abs(A.r - B.r), Math.abs(A.c - B.c)); }

    function place(e) {
      var A = this.P[e.a], B = this.P[e.b], d = tmp.subVectors(B, A), len = d.length(), r;
      [e.m, e.h].forEach(function (m) { if (!m) return; r = m.userData.rad || 0.07; m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(up, tmp2.copy(d).normalize()); m.scale.set(r, len, r); });
    }

    // particles: embers, fire, smoke (world space)
    var PM = 2400, ppos = new Float32Array(PM * 3), pcol = new Float32Array(PM * 3), pvel = [], plife = new Float32Array(PM), pmax = new Float32Array(PM), pkind = new Uint8Array(PM), pNext = 0;
    for (i = 0; i < PM; i++) { pvel.push(new T.Vector3()); ppos[i * 3 + 1] = -999; }
    var pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(ppos, 3)); pg.setAttribute('color', new T.BufferAttribute(pcol, 3));
    var pmat = new T.PointsMaterial({ size: 0.24, map: dot, vertexColors: true, transparent: true, depthWrite: false, opacity: 0.95 });
    var pts = new T.Points(pg, pmat); pts.frustumCulled = false; S.add(pts);
    function emit(at, vel, life, kind) {
      var q = pNext++ % PM; ppos[q * 3] = at.x; ppos[q * 3 + 1] = at.y; ppos[q * 3 + 2] = at.z;
      pvel[q].copy(vel); plife[q] = pmax[q] = life; pkind[q] = kind;
    }
    function burst(at, n, sp) {
      for (var c = 0; c < n; c++) emit(at, new T.Vector3(Math.random() - 0.5, Math.random() - 0.25, Math.random() - 0.5).normalize().multiplyScalar((sp || 2.4) * (0.4 + Math.random())), 0.7 + Math.random() * 0.8, 0);
    }
    function worldMid(U, c) { return U.rig.localToWorld(new T.Vector3().addVectors(U.P[c.a], U.P[c.b]).multiplyScalar(0.5)); }
    function rad(U) { return 2 * U.k; }

    // the key: swipes anywhere. Everything else is play.
    var buf = [], done = false, unlockT = 0;
    function token(t) {
      if (done) return;
      buf.push(t); if (buf.length > 6) buf.shift();
      sha(buf.join(',')).then(function (h) { if (h === HASH && !done) unlock(); });
    }
    function liveCables(U) { return U.cables.filter(function (c) { return !c.broken; }); }
    function snap(U, n, echo) {
      var c = U.cables[n]; if (!c || c.broken || done) return;
      c.broken = performance.now(); c.m.visible = false; c.h.visible = false; burst(worldMid(U, c), 26, 2.4 * U.k * 3); U.pulse = 1;
      if (liveCables(U).length <= 12 && !U.dead && performance.now() > U.immune) collapse(U);
      if (echo) U.links.forEach(function (L) {
        var O = other(L, U); O.shiver = 1;
        if (Math.random() < 0.45) setTimeout(function () { snap(O, n, false); }, 220 + Math.random() * 260);
      });
    }
    function collapse(U) {
      U.dead = performance.now(); U.pulse = 1;
      U.cables.forEach(function (c) { if (!c.broken) { c.broken = U.dead; c.m.visible = false; c.h.visible = false; } });
      U.P.forEach(function (p, i) { U.V[i].copy(p).normalize().multiplyScalar(3 + Math.random() * 3).add(new T.Vector3(Math.random() - 0.5, Math.random(), Math.random() - 0.5).multiplyScalar(2)); });
      burst(U.rig.position.clone(), 70, 6 * U.k * 3);
      U.links.forEach(function (L) { var O = other(L, U); O.vel.addScaledVector(tmp.subVectors(O.rig.position, U.rig.position).normalize(), 3 * U.k * 3); O.shiver = 1; });
    }
    function ignite(U) {
      if (U.burn || U.dead || done || performance.now() < U.immune) return;
      U.burn = performance.now(); U.pulse = 1;
    }
    function rebuild(U) {
      U.dead = 0; U.burn = 0; U.heat = 0; U.immune = performance.now() + 3500;
      U.P.forEach(function (p, i) { p.copy(P0[i]).multiplyScalar(0.9); U.V[i].set(0, 0, 0); });
      U.cables.forEach(function (c) { c.broken = 0; c.m.visible = true; c.h.visible = true; });
      U.glassMat.opacity = 0.2; U.inner.material.opacity = 0.07; U.glass.scale.setScalar(1); U.inner.scale.setScalar(1);
    }

    var ray = new T.Raycaster(), mp = new T.Vector2(), drag = null;
    function setMp(e) { var r = cv.getBoundingClientRect(); mp.x = ((e.clientX - r.left) / r.width) * 2 - 1; mp.y = -((e.clientY - r.top) / r.height) * 2 + 1; }
    function hit(list) { ray.setFromCamera(mp, C); var h = ray.intersectObjects(list, false); return h[0]; }
    function allNodes() { var l = []; units.forEach(function (U) { if (!U.dead) U.nodes.forEach(function (n) { l.push(n.h); }); }); return l; }
    function allCables() { var l = []; units.forEach(function (U) { U.cables.forEach(function (c) { if (!c.broken) l.push(c.h); }); }); return l; }
    var plane0 = new T.Plane(new T.Vector3(0, 0, 1), 0);
    function worldAt(e) { setMp(e); ray.setFromCamera(mp, C); var w = new T.Vector3(); return ray.ray.intersectPlane(plane0, w) ? w : null; }
    function nearest() {
      var best = units[4], bd = 1e9;
      units.forEach(function (U) { var w = U.rig.position.clone().project(C), d = Math.pow(w.x - mp.x, 2) + Math.pow((w.y - mp.y) / C.aspect, 2); if (d < bd) { bd = d; best = U; } });
      return best;
    }
    cv.addEventListener('pointerdown', function (e) {
      if (done) return; try { cv.setPointerCapture(e.pointerId); } catch (x) {} setMp(e);
      var now = performance.now(), hn = hit(allNodes());
      if (hn) {
        var U = units[hn.object.userData.unit], n = hn.object.userData.node, wp = new T.Vector3(); U.nodes[n].m.getWorldPosition(wp);
        drag = { kind: 'node', U: U, n: n, plane: new T.Plane().setFromNormalAndCoplanarPoint(C.getWorldDirection(new T.Vector3()).negate(), wp) };
        cv.style.cursor = 'grabbing'; return;
      }
      var hc = hit(allCables()), hg = hit(units.map(function (U) { return U.glass; })), w0 = worldAt(e);
      if (hg && w0) {
        var U2 = units[hg.object.userData.unit];
        drag = { kind: 'move', U: U2, off: tmp2.copy(U2.rig.position).sub(w0).clone(), x0: e.clientX, y0: e.clientY, t: now, moved: 0, cable: hc ? hc.object.userData : null, hist: [[now, U2.rig.position.clone()]] };
        U2.vel.set(0, 0, 0); cv.style.cursor = 'grabbing'; return;
      }
      var U3 = nearest();
      drag = { kind: 'spin', U: U3, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: now, hist: [[now, 0, 0]], ax: 0, ay: 0, cable: hc ? hc.object.userData : null, moved: 0 };
      U3.spinV = 0; U3.spinX = 0;
    });
    cv.addEventListener('pointermove', function (e) {
      setMp(e);
      if (!drag) { cv.style.cursor = hit(allNodes()) ? 'grab' : (hit(units.map(function (U) { return U.glass; })) ? 'grab' : 'default'); return; }
      var now = performance.now();
      if (drag.kind === 'node') {
        ray.setFromCamera(mp, C); var w = new T.Vector3();
        if (ray.ray.intersectPlane(drag.plane, w)) { drag.U.rig.worldToLocal(w); drag.U.P[drag.n].copy(w); drag.U.V[drag.n].set(0, 0, 0); }
        return;
      }
      if (drag.kind === 'move') {
        var w2 = worldAt(e); if (!w2) return;
        var prev = drag.U.rig.position.clone(), nx = w2.add(drag.off);
        drag.U.rig.position.copy(nx); drag.moved = Math.abs(e.clientX - drag.x0) + Math.abs(e.clientY - drag.y0);
        var d = nx.clone().sub(prev), R0 = rad(drag.U);
        drag.U.rig.rotation.y += d.x / R0; drag.U.rig.rotation.x -= d.y / R0;
        var dtm2 = Math.max(0.008, (now - (drag.lt || drag.t)) / 1000); drag.lt = now; drag.U.dragW = Math.max(drag.U.dragW || 0, d.length() / R0 / dtm2);
        drag.hist.push([now, nx.clone()]); while (drag.hist.length > 2 && now - drag.hist[0][0] > 140) drag.hist.shift();
        return;
      }
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
      drag.U.rig.rotation.y += dx * 0.011; drag.U.rig.rotation.x += dy * 0.011; drag.ax += dx * 0.011; drag.ay += dy * 0.011;
      var dtm = Math.max(0.008, (now - (drag.lt || drag.t)) / 1000); drag.lt = now; drag.U.dragW = Math.max(drag.U.dragW || 0, (Math.abs(dx) + Math.abs(dy)) * 0.011 / dtm);
      drag.hist.push([now, drag.ax, drag.ay]); while (drag.hist.length > 2 && now - drag.hist[0][0] > 300) drag.hist.shift();
    });
    function up_(e) {
      if (!drag) return;
      var d = drag, now = performance.now(); drag = null; cv.style.cursor = 'default';
      if (d.kind === 'node') { if (d.U.P[d.n].distanceTo(P0[d.n]) > 0.6) d.U.pulse = 1; return; }
      var tx = e.clientX - d.x0, ty = e.clientY - d.y0;
      if (Math.abs(tx) + Math.abs(ty) < 7 && now - d.t < 400) {
        if (d.cable) snap(units[d.cable.unit], d.cable.cable, true);
        else if (d.kind === 'move') { d.U.pulse = 1; d.U.vel.add(new T.Vector3(Math.random() - 0.5, Math.random() - 0.5, 0).multiplyScalar(6 * d.U.k)); }
        return;
      }
      if (d.kind === 'move') {
        var h = d.hist, j0 = 0; while (j0 < h.length - 2 && now - h[j0][0] > 120) j0++;
        var dts = Math.max(0.03, (now - h[j0][0]) / 1000), v = h[h.length - 1][1].clone().sub(h[j0][1]).divideScalar(dts), R0 = rad(d.U);
        d.U.vel.copy(v); d.U.spinV = v.x / R0; d.U.spinX = -v.y / R0;
      } else {
        var hh = d.hist, k0 = 0; while (k0 < hh.length - 2 && now - hh[k0][0] > 120) k0++;
        var dt2 = Math.max(0.03, (now - hh[k0][0]) / 1000);
        d.U.spinV = (hh[hh.length - 1][1] - hh[k0][1]) / dt2; d.U.spinX = (hh[hh.length - 1][2] - hh[k0][2]) / dt2;
      }
      if (Math.max(Math.abs(tx), Math.abs(ty)) > 40) token(Math.abs(tx) > Math.abs(ty) ? (tx < 0 ? 'L' : 'R') : (ty < 0 ? 'U' : 'D'));
    }
    cv.addEventListener('pointerup', up_); cv.addEventListener('pointercancel', up_);
    cv.addEventListener('keydown', function (e) {
      if (done) return;
      var m = { ArrowUp: ['U', 0, -1], ArrowDown: ['D', 0, 1], ArrowLeft: ['L', -1, 0], ArrowRight: ['R', 1, 0] }[e.key];
      if (m) { e.preventDefault(); units[4].spinV += m[1] * 8; units[4].spinX += m[2] * 8; token(m[0]); }
      else if (e.key === 'Enter') { e.preventDefault(); var U = units[(Math.random() * units.length) | 0], live = U.cables.map(function (c, n) { return c.broken ? -1 : n; }).filter(function (n) { return n >= 0; }); if (live.length) snap(U, live[(Math.random() * live.length) | 0], true); }
      else if (e.key === 'f' || e.key === 'F') { ignite(units[4]); }
    });

    function resize() {
      var w = innerWidth, h = innerHeight; R.setSize(w, h); C.aspect = w / h;
      var tn = Math.tan(T.MathUtils.degToRad(C.fov / 2)), z = 16, Hw = 2 * z * tn, slots = g.querySelectorAll('.g-slot');
      for (var r = 0; r < ROWSN; r++) {
        var s = slots[r].getBoundingClientRect(), py = s.top + s.height / 2, cx = s.left + s.width / 2;
        var cell = Math.min(s.width / COLS, s.height * 1.25), radPx = Math.min(s.height * 0.46, cell * 0.42);
        for (var c = 0; c < COLS; c++) {
          var U = units[r * COLS + c], px = cx + (c - 1) * cell;
          U.k = (radPx / h * Hw) / 2.05; U.rig.scale.setScalar(U.k);
          U.home.set((px / w - 0.5) * Hw * C.aspect, (0.5 - py / h) * Hw, 0);
          if (!done && !U._placed) { U.rig.position.copy(U.home); U._placed = true; }
        }
      }
      LINKS.forEach(function (L) { L.rest = L.a.home.distanceTo(L.b.home); });
      C.position.set(0, 0, z); C.lookAt(0, 0, 0); C.updateProjectionMatrix();
    }
    addEventListener('resize', resize); resize();

    // finale pieces
    var ring2 = new T.Mesh(new T.RingGeometry(0.8, 1, 96), new T.MeshBasicMaterial({ color: 0xffb35c, transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }));
    var ring = new T.Mesh(new T.RingGeometry(0.9, 1, 96), new T.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }));
    var flash = new T.Mesh(new T.SphereGeometry(1, 32, 24), new T.MeshBasicMaterial({ color: 0x7fb2ff, transparent: true, opacity: 0, depthWrite: false }));
    S.add(ring); S.add(ring2); S.add(flash); ring.visible = ring2.visible = flash.visible = false;
    var white = new T.Color(0xffffff), night = new T.Color(0x070d1f), bg = new T.Color(), mark = g.querySelector('.g-mark'), stack = g.querySelector('.g-stack');
    var boomed = false;
    function unlock() {
      done = true; unlockT = performance.now(); drag = null;
      units.forEach(function (U) { U.burn = 0; U.cables.forEach(function (c) { c.at = 0.55 + Math.random() * 0.9; }); });
    }
    function ease(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

    function step(U, dt, free) {
      var F = U.P.map(function () { return new T.Vector3(); }), P = U.P, V = U.V, now = performance.now();
      function spring(e, k, tensionOnly) {
        tmp.subVectors(P[e.b], P[e.a]); var len = tmp.length(), x = len - e.r;
        if (tensionOnly && x < 0) return len; tmp.multiplyScalar(k * x / (len || 1)); F[e.a].add(tmp); F[e.b].sub(tmp); return len;
      }
      U.struts.forEach(function (e) { spring(e, 900, false); });
      if (!free) U.cables.forEach(function (e, n) {
        if (e.broken) return;
        var len = spring(e, 90, true);
        if (len > e.r * 1.85 && !done && now > U.immune) snap(U, n, false); // over-stretched cables snap
      });
      var g0 = U.dead ? -2.2 : 0;
      for (var i = 0; i < N; i++) {
        if (drag && drag.kind === 'node' && drag.U === U && drag.n === i) continue;
        if (!free && !U.dead) F[i].addScaledVector(tmp.subVectors(P0[i], P[i]), U.P[i].lengthSq() < 0.1 ? 12 : 3);
        else if (U.dead) { F[i].y += g0; if (P[i].length() > 1.9) { var nrm = P[i].clone().normalize(); P[i].copy(nrm.clone().multiplyScalar(1.9)); var vn = V[i].dot(nrm); if (vn > 0) V[i].addScaledVector(nrm, -1.6 * vn); } }
        V[i].addScaledVector(F[i], dt).multiplyScalar(free || U.dead ? 0.996 : 0.985); P[i].addScaledVector(V[i], dt);
      }
    }
    var last = performance.now(), t0 = last, alive = true, fireAcc = 0;
    function frame(now) {
      if (!alive) return;
      var dt = Math.max(0, Math.min(0.033, (now - last) / 1000)); last = now;
      var e = done ? (now - unlockT) / 1000 : 0;
      // a dragged node echoes into the others, weaker with distance on the lattice, mirrored for close neighbours
      if (drag && drag.kind === 'node') {
        var off = tmp2.subVectors(drag.U.P[drag.n], P0[drag.n]).clone();
        units.forEach(function (O) { if (O === drag.U || O.dead) return; var hp = hops(O, drag.U), f = (hp === 1 ? -0.45 : 0.2); O.P[drag.n].lerp(P0[drag.n].clone().addScaledVector(off, f), 0.08); });
      }
      // lattice forces between spheres (only while the room is calm)
      if (!done) {
        units.forEach(function (U) {
          if (drag && drag.kind === 'move' && drag.U === U) return;
          var F = tmp.subVectors(U.home, U.rig.position).multiplyScalar(7);
          U.links.forEach(function (L) {
            var O = other(L, U), d = tmp2.subVectors(O.rig.position, U.rig.position), len = d.length() || 1e-6;
            F.addScaledVector(d, (len - L.rest) / len * 9);
          });
          U.vel.addScaledVector(F, dt).multiplyScalar(Math.pow(0.12, dt));
        });
        units.forEach(function (U) { if (!(drag && drag.kind === 'move' && drag.U === U)) U.rig.position.addScaledVector(U.vel, dt); });
        // collisions
        for (var a = 0; a < units.length; a++) for (var b = a + 1; b < units.length; b++) {
          var A = units[a], B = units[b], d2 = tmp.subVectors(B.rig.position, A.rig.position), dist = d2.length(), minD = (rad(A) + rad(B)) * 0.98;
          if (dist < minD && dist > 1e-6) {
            var nrm = d2.divideScalar(dist), push = (minD - dist) / 2;
            A.rig.position.addScaledVector(nrm, -push); B.rig.position.addScaledVector(nrm, push);
            var rv = tmp2.subVectors(B.vel, A.vel).dot(nrm);
            if (rv < 0) {
              A.vel.addScaledVector(nrm, rv * 0.9); B.vel.addScaledVector(nrm, -rv * 0.9);
              var hitSpeed = -rv / (rad(A) || 1);
              if (hitSpeed > 3) { A.shiver = B.shiver = 1; var mid = A.rig.position.clone().lerp(B.rig.position, 0.5); burst(mid, 10, 3 * A.k * 3);
                [A, B].forEach(function (X) { var lv = liveCables(X); if (lv.length && Math.random() < 0.7) snap(X, X.cables.indexOf(lv[(Math.random() * lv.length) | 0]), false); });
                A.spinV += (Math.random() - 0.5) * hitSpeed; B.spinV += (Math.random() - 0.5) * hitSpeed;
                if (A.burn && !B.burn) ignite(B); if (B.burn && !A.burn) ignite(A); }
            }
          }
        }
        // gears: tied neighbours pull each other's spin toward the opposite direction
        LINKS.forEach(function (L) {
          var g1 = L.diag ? 0.08 : 0.22, ry = (L.a.spinV + L.b.spinV) * g1 * dt, rx = (L.a.spinX + L.b.spinX) * g1 * dt;
          if (!(drag && drag.U === L.a && drag.kind === 'spin')) { L.a.spinV -= ry; L.a.spinX -= rx; }
          if (!(drag && drag.U === L.b && drag.kind === 'spin')) { L.b.spinV -= ry; L.b.spinX -= rx; }
        });
      }
      fireAcc += dt;
      units.forEach(function (U, n) {
        var free = boomed;
        for (var s = 0; s < 3; s++) step(U, dt / 3, free);
        // heat from spinning; fire
        U.dragW = (U.dragW || 0) * Math.pow(0.2, dt); var w = Math.max(Math.abs(U.spinV) + Math.abs(U.spinX), U.dragW);
        if (!done && !U.dead) { U.heat = Math.max(0, Math.min(1.2, U.heat + (w > 6 ? dt * 1.3 : -dt * 0.35))); if (U.heat >= 1) ignite(U); }
        var bt = U.burn ? (now - U.burn) / 1000 : 0;
        if (U.burn && !done) {
          var R0 = rad(U), rate = 120 * Math.min(1, bt * 2) * (bt > 5.2 ? Math.max(0, (6.2 - bt)) : 1);
          for (var f = 0; f < rate * dt; f++) {
            var dir = new T.Vector3(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).normalize();
            emit(U.rig.position.clone().addScaledVector(dir, R0 * (0.5 + Math.random() * 0.45)), new T.Vector3((Math.random() - 0.5) * 0.6, 1.6 + Math.random() * 1.6, 0).multiplyScalar(R0 * 0.55), 0.6 + Math.random() * 0.6, 1);
          }
          if (Math.random() < dt * 2.6) { var lv = liveCables(U); if (lv.length) snap(U, U.cables.indexOf(lv[(Math.random() * lv.length) | 0]), false); }
          if (bt > 1.2) U.links.forEach(function (L) { var O = other(L, U); if (!O.burn && Math.random() < dt * (L.diag ? 0.2 : 0.5)) ignite(O); });
          if (bt > 6.2) { for (var sm = 0; sm < 30; sm++) emit(U.rig.position.clone().add(new T.Vector3((Math.random() - 0.5) * R0, (Math.random() - 0.2) * R0, 0)), new T.Vector3((Math.random() - 0.5) * 0.4, 1 + Math.random(), 0).multiplyScalar(R0 * 0.4), 1.4 + Math.random(), 2); rebuild(U); }
        }
        if (U.dead && !done && now - U.dead > 5200) rebuild(U);
        U.cables.forEach(function (c) {
          if (!done && !U.burn && !U.dead && c.broken && now - c.broken > 6000) { c.broken = 0; c.m.visible = true; c.h.visible = true; }
          if (done && !c.broken && e > c.at) { c.broken = now; c.m.visible = false; burst(worldMid(U, c), 4, 3 * U.k * 3); }
        });
        if (!(drag && drag.kind !== 'node' && drag.U === U)) {
          U.rig.rotation.y += U.spinV * dt; U.rig.rotation.x += U.spinX * dt;
          U.spinV *= Math.pow(done ? 1 : 0.45, dt); U.spinX *= Math.pow(done ? 1 : 0.45, dt);
          if (!reduce && !done && Math.abs(U.spinV) < 0.05) U.rig.rotation.y += ((U.r + U.c) % 2 ? -0.05 : 0.06) * dt;
          if (!done && Math.abs(U.spinX) < 0.05) U.rig.rotation.x *= Math.pow(0.5, dt);
        }
        U.shiver *= Math.pow(0.05, dt); U.pulse *= Math.pow(0.02, dt);
        if (done) {
          U.spinV += (18 * (n % 2 ? 1 : -1) - U.spinV) * Math.min(1, dt * 2); U.spinX += (5 - U.spinX) * Math.min(1, dt * 1.5);
          U.glassMat.emissive.copy(BLUE); U.glassMat.emissiveIntensity = Math.min(0.7, e * 0.8); U.cmat.emissive.setHex(0x38bdf8); U.cmat.emissiveIntensity = Math.min(1, e);
          if (!U._from) U._from = U.rig.position.clone();
          U.rig.position.copy(U._from).multiplyScalar(1 - ease((e - 0.5) / 1.0));
        } else {
          var jit = U.shiver * 0.08 * U.k * 3;
          if (jit) U.rig.position.add(new T.Vector3((Math.random() - 0.5) * jit, (Math.random() - 0.5) * jit, 0));
          var heatGlow = Math.max(U.heat * 0.6, U.burn ? Math.min(1, bt * 1.5) : 0);
          U.cmat.color.copy(BLUE).lerp(FIRE, heatGlow); U.cmat.emissive.copy(FIRE); U.cmat.emissiveIntensity = heatGlow * 0.9;
          U.smat.emissiveIntensity = U.burn ? 0.45 + Math.sin(now / 70 + n) * 0.15 : U.heat * 0.2;
          U.glassMat.color.copy(GLASS).lerp(EMBERGLASS, heatGlow); U.glassMat.emissive.copy(FIRE); U.glassMat.emissiveIntensity = U.burn ? 0.25 + Math.sin(now / 90 + n * 1.7) * 0.08 : 0;
          if (U.dead) { var dt3 = (now - U.dead) / 1000; U.glassMat.opacity = Math.max(0.04, 0.2 - dt3 * 0.3); U.inner.material.opacity = Math.max(0.02, 0.07 - dt3 * 0.1); }
        }
        var gs = 1 + U.pulse * 0.03 + (boomed ? (e - 1.55) * 1.6 : 0);
        U.glass.scale.setScalar(gs); U.inner.scale.setScalar(gs);
        if (boomed) { U.glassMat.opacity = Math.max(0, 0.2 * (1 - (e - 1.55) / 0.9)); U.inner.material.opacity = Math.max(0, 0.07 * (1 - (e - 1.55) / 0.9)); }
        U.struts.forEach(place, U); U.cables.forEach(function (c) { if (!c.broken) place.call(U, c); });
        U.nodes.forEach(function (nd, i) { nd.m.position.copy(U.P[i]); nd.h.position.copy(U.P[i]); });
      });
      // draw the lattice ties: grey at rest, blue when stretched, orange when a burning sphere is on either end
      LINKS.forEach(function (L, q) {
        var A = L.a.rig.position, B = L.b.rig.position, strain = Math.min(1, Math.abs(A.distanceTo(B) - L.rest) / (L.rest * 0.25 || 1));
        lpos.set([A.x, A.y, -0.2, B.x, B.y, -0.2], q * 6);
        var cc = new T.Color(0xcbd5e1).lerp(BLUE, strain); if (L.a.burn || L.b.burn) cc.lerp(FIRE, 0.85);
        lcol.set([cc.r, cc.g, cc.b, cc.r, cc.g, cc.b], q * 6);
      });
      lg.attributes.position.needsUpdate = true; lg.attributes.color.needsUpdate = true;
      lattice.material.opacity = done ? Math.max(0, 0.9 - e * 1.5) : 0.9;
      if (done && !boomed && e > 1.55) {
        boomed = true; ring.visible = ring2.visible = flash.visible = true;
        burst(new T.Vector3(0, 0, 0), 500, 7);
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
          plife[p] -= dt; var l = Math.max(0, plife[p] / pmax[p]), kd = pkind[p];
          if (kd === 0) { pvel[p].y -= 1.4 * dt; pvel[p].multiplyScalar(0.985); pcol[p * 3] = 1; pcol[p * 3 + 1] = 1 - 0.62 * l; pcol[p * 3 + 2] = 1 - 0.92 * l; }
          else if (kd === 1) { pvel[p].x += (Math.random() - 0.5) * dt * 3; pvel[p].multiplyScalar(0.99); var y = 1 - l; pcol[p * 3] = 1; pcol[p * 3 + 1] = Math.max(0.25, 0.85 - y * 0.75); pcol[p * 3 + 2] = Math.max(0.05, 0.3 - y * 0.6); if (l < 0.25) { var gx = 0.55 + (0.25 - l) * 1.6; pcol[p * 3] = pcol[p * 3 + 1] = pcol[p * 3 + 2] = gx; } }
          else { pvel[p].multiplyScalar(0.98); var gs2 = 0.62 + (1 - l) * 0.33; pcol[p * 3] = pcol[p * 3 + 1] = pcol[p * 3 + 2] = gs2; }
          ppos[p * 3] += pvel[p].x * dt; ppos[p * 3 + 1] += pvel[p].y * dt; ppos[p * 3 + 2] += pvel[p].z * dt;
        } else if (ppos[p * 3 + 1] > -900) { ppos[p * 3 + 1] = -999; }
      }
      pg.attributes.position.needsUpdate = true; pg.attributes.color.needsUpdate = true;
      pmat.size = 0.24 * (units[0].k / 0.3);
      if (done) {
        var dk = e < 1.55 ? ease((e - 1.0) / 0.55) : 1 - ease((e - 2.4) / 0.8);
        R.setClearColor(bg.copy(white).lerp(night, dk), 1); if (mark) mark.style.opacity = Math.max(0, 1 - e * 2);
        if (stack) { stack.querySelectorAll('.g-row').forEach(function (x) { x.style.opacity = Math.max(0, 1 - e * 2); }); stack.style.pointerEvents = 'none'; }
      }
      if (done && e > 3.0) cv.style.opacity = Math.max(0, 1 - (e - 3.0) / 0.5);
      if (done && e > 3.55) { alive = false; R.dispose(); removeEventListener('resize', resize); tutorial(0); return; }
      R.render(S, C); requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    if (/[?&]gatetest\b/.test(q)) window.__elv8gate = { token: token, buf: function () { return buf.slice(); }, units: units, ignite: function (n) { ignite(units[n]); }, scr: function (v) { var w = v.clone().project(C), r = cv.getBoundingClientRect(); return [r.left + (w.x + 1) / 2 * r.width, r.top + (1 - w.y) / 2 * r.height]; } };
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
