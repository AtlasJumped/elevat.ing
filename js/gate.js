/* elevat.ing entry gate ("Insert your key"), v4, 2026-12-07.
   Three glass spheres, each holding a tensegrity, linked so that what you do to
   one moves the others. The key is a sequence of swipes; the page holds only a
   salted SHA-256 of it, and gives no hints. Everything else is play. After the key: a short
   tutorial, the free-login choice, then the page you came from.
   Honest limit: a short sequence can be guessed or brute-forced by someone who reads this file.
   Start over: add ?key=reset to the address. */
(function () {
  var STORE = 'elv8.gate.v1';
  var ME = document.currentScript, ROWS = (ME && ME.getAttribute('data-layout') === 'rows') || /[?&]rows\b/.test(location.search);
  var HASH = '906a3b732a4380f6793e208b659a73f5d79e024ce8f39d8e3139b47c3dd56010';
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
    cv = R.domElement; cv.className = 'g-cv'; cv.tabIndex = 0; cv.setAttribute('aria-label', 'Three glass spheres, each holding a tensegrity');
    var SITES = ['ilovedogs.dog', 'humanity.careers', 'aiformyparents.com', 'theneverendingstory.world', 'universemodel.ai', 'funsies.fun', 'fennsma.sh', 'honeybadger.monster', 'underthebed.monster', 'bedtime.monster', '3dprinting.monster', 'dadjoke.pro', 'chee.to', 'dragonrid.ing', 'dreamweav.ing', 'discombobulat.ing', 'mindru.sh', 'maincharacter.quest', 'sidecharacter.pro', 'existential.help', 'grubbing.money', 'cheapdate.live', 'couchhuddle.com', 'couchadvice.pro', 'timehacker.pro', 'digitalartist.pro', 'dogtrainer.pro', 'mobilitycoach.pro', 'posturecoach.pro', 'eli5.fitness', 'promptdesigner.pro', 'sitebuild.ing', 'aihir.ing', 'claudebomb.com', 'endgame.life', 'freeforever.pro', 'humanity.beauty', 'humanity.feedback', 'humanity.support', 'grandkids.life', '65plus.help', 'finalwishes.help', 'createjoy.art', 'corrupt.charity', 'honorable.charity', 'virtuous.charity', 'notascam.charity', 'totallylegit.charity', 'wonderful.charity', 'toddler.hair', 'backseatdriver.pro', 'cuddle.monster', 'goodestboy.dog', 'cheaperthan.coffee', 'excusegenerator.pro', 'excusemaker.pro', 'eli5.wtf', 'eli5.science', 'eli5.dating', 'notdoingit.today', 'delulu.monster', 'vibecheck.monster', 'compensation.monster', 'unpaidintern.club', 'couchpotato.pro', 'couchadvice.com', 'ragequitter.pro', 'vibecode.gripe', 'vibecode.kids', 'vibecode.nexus', 'mindbend.ing', 'mindboggl.ing', 'overreact.ing', 'pontificat.ing', 'rulebreak.ing', 'showstopp.ing', 'whine.pro', 'worrier.pro', 'overthinker.pro', 'procrastinate.pro', 'silvertongue.pro', 'bugslayer.pro', 'dadlife.pro', 'momlife.pro', 'reactionapp.life', 'personaldash.life', 'workdash.life', 'humanity.gifts', 'humanity.rest', 'acureforboredom.com', 'acureforpsychosis.com', 'elevat.ing'];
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

    var sc = document.createElement('canvas'); sc.width = sc.height = 128;
    var sx = sc.getContext('2d'), gr = sx.createRadialGradient(64, 64, 2, 64, 64, 64);
    gr.addColorStop(0, 'rgba(15,23,42,.28)'); gr.addColorStop(1, 'rgba(15,23,42,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
    var shadowTex = new T.CanvasTexture(sc);

    // one tensegrity layout, shared: expanded octahedron (6 struts, 12 nodes, 24 cables)
    var Lh = 1.12, sh = 0.56, P0 = [];
    for (var a = -1; a <= 1; a += 2) for (var b = -1; b <= 1; b += 2) {
      P0.push(new T.Vector3(a * Lh, 0, b * sh)); P0.push(new T.Vector3(b * sh, a * Lh, 0)); P0.push(new T.Vector3(0, b * sh, a * Lh));
    }
    var N = P0.length, SP = [], CP = [], i, j, k;
    for (i = 0; i < N; i++) for (j = i + 1; j < N; j++) if (Math.abs(P0[i].distanceTo(P0[j]) - 2 * Lh) < 1e-6) SP.push([i, j]);
    function partner(i) { for (var k = 0; k < SP.length; k++) { if (SP[k][0] === i) return SP[k][1]; if (SP[k][1] === i) return SP[k][0]; } }
    var seen = {};
    for (i = 0; i < N; i++) {
      var o = []; for (j = 0; j < N; j++) if (j !== i && j !== partner(i)) o.push([P0[i].distanceTo(P0[j]), j]);
      o.sort(function (x, y) { return x[0] - y[0]; });
      for (k = 0; k < 4; k++) { var a2 = Math.min(i, o[k][1]), b2 = Math.max(i, o[k][1]); if (!seen[a2 + '-' + b2]) { seen[a2 + '-' + b2] = 1; CP.push([a2, b2]); } }
    }
    var up = new T.Vector3(0, 1, 0), tmp = new T.Vector3(), tmp2 = new T.Vector3();
    var strutMat = new T.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.35, roughness: 0.22 });
    var cableMat = new T.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.1, roughness: 0.4, emissive: 0x1d4ed8, emissiveIntensity: 0 });
    var hitMat = new T.MeshBasicMaterial({ visible: false });
    var cylG = new T.CylinderGeometry(1, 1, 1, 12, 1), nodeG = new T.SphereGeometry(0.06, 16, 12), hitG = new T.SphereGeometry(0.18, 8, 6);
    function rod(rad, mat) { var m = new T.Mesh(cylG, mat); m.userData.rad = rad; return m; }

    var units = [];
    function makeUnit(u) {
      var U = { i: u, home: new T.Vector3(), rig: new T.Group(), spinV: 0, spinX: 0, pulse: 0, shiver: 0 };
      S.add(U.rig);
      U.glassMat = new T.MeshPhysicalMaterial({ color: 0xe8f0fc, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.2, depthWrite: false, emissive: 0x1d4ed8, emissiveIntensity: 0 });
      U.glass = new T.Mesh(new T.SphereGeometry(2, 64, 48), U.glassMat);
      U.inner = new T.Mesh(new T.SphereGeometry(1.98, 48, 32), new T.MeshBasicMaterial({ color: 0x9db4e0, transparent: true, opacity: 0.07, side: T.BackSide, depthWrite: false }));
      U.rig.add(U.inner); U.rig.add(U.glass);
      U.shadow = new T.Mesh(new T.PlaneGeometry(4.2, 1.1), new T.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
      U.shadow.rotation.x = -Math.PI / 2 + 0.25; S.add(U.shadow);
      U.cmat = cableMat.clone();
      U.P = P0.map(function (v) { return v.clone(); }); U.V = P0.map(function () { return new T.Vector3(); });
      U.struts = SP.map(function (p) { var e = { a: p[0], b: p[1], r: P0[p[0]].distanceTo(P0[p[1]]), m: rod(0.035, strutMat) }; U.rig.add(e.m); return e; });
      U.cables = CP.map(function (p, n) {
        var e = { a: p[0], b: p[1], r: P0[p[0]].distanceTo(P0[p[1]]) * 0.97, broken: 0, m: rod(0.011, U.cmat), h: rod(0.07, hitMat) };
        e.h.userData = { unit: u, cable: n }; U.rig.add(e.m); U.rig.add(e.h); return e;
      });
      U.nodes = U.P.map(function (p, n) {
        var m = new T.Mesh(nodeG, new T.MeshStandardMaterial({ color: 0xffffff, metalness: 0.2, roughness: 0.15, emissive: 0x1d4ed8, emissiveIntensity: 0.12 }));
        var h = new T.Mesh(hitG, hitMat); h.userData = { unit: u, node: n }; U.rig.add(m); U.rig.add(h); return { m: m, h: h };
      });
      U.glass.userData = { unit: u };
      units.push(U); return U;
    }
    for (i = 0; i < 3; i++) makeUnit(i);
    function place(e) {
      var A = this.P[e.a], B = this.P[e.b], d = tmp.subVectors(B, A), len = d.length(), r;
      [e.m, e.h].forEach(function (m) { if (!m) return; r = m.userData.rad || 0.07; m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(up, tmp2.copy(d).normalize()); m.scale.set(r, len, r); });
    }

    // embers (world space)
    var EM = 900, epos = new Float32Array(EM * 3), ecol = new Float32Array(EM * 3), evel = [], elife = new Float32Array(EM), eNext = 0;
    for (i = 0; i < EM; i++) { evel.push(new T.Vector3()); epos[i * 3 + 1] = -99; ecol[i * 3] = ecol[i * 3 + 1] = ecol[i * 3 + 2] = 1; }
    var eg = new T.BufferGeometry(); eg.setAttribute('position', new T.BufferAttribute(epos, 3)); eg.setAttribute('color', new T.BufferAttribute(ecol, 3));
    S.add(new T.Points(eg, new T.PointsMaterial({ size: 0.12, vertexColors: true, transparent: true, depthWrite: false })));
    function burst(at, n, sp) {
      for (var c = 0; c < n; c++) {
        var q = eNext++ % EM; epos[q * 3] = at.x; epos[q * 3 + 1] = at.y; epos[q * 3 + 2] = at.z;
        evel[q].set(Math.random() - 0.5, Math.random() - 0.25, Math.random() - 0.5).normalize().multiplyScalar((sp || 2.4) * (0.4 + Math.random())); elife[q] = 0.8 + Math.random() * 0.9;
      }
    }
    function worldMid(U, c) { return U.rig.localToWorld(new T.Vector3().addVectors(U.P[c.a], U.P[c.b]).multiplyScalar(0.5)); }

    // the key: swipes anywhere. Everything else is play.
    var buf = [], done = false, unlockT = 0;
    function token(t) {
      if (done) return;
      buf.push(t); if (buf.length > 8) buf.shift();
      sha(buf.join(',')).then(function (h) { if (h === HASH && !done) unlock(); });
    }
    function others(u) { return units.filter(function (x) { return x.i !== u; }); }
    function snap(U, n, echo) {
      var c = U.cables[n]; if (c.broken || done) return;
      c.broken = performance.now(); c.m.visible = false; c.h.visible = false; burst(worldMid(U, c), 40); U.pulse = 1;
      if (echo) others(U.i).forEach(function (O, z) {
        O.shiver = 1;
        if (Math.abs(O.i - U.i) === 1 && Math.random() < 0.6) setTimeout(function () { snap(O, n, false); }, 260 + z * 180);
      });
    }

    var ray = new T.Raycaster(), mp = new T.Vector2(), drag = null;
    function setMp(e) { var r = cv.getBoundingClientRect(); mp.x = ((e.clientX - r.left) / r.width) * 2 - 1; mp.y = -((e.clientY - r.top) / r.height) * 2 + 1; }
    function hit(list) { ray.setFromCamera(mp, C); var h = ray.intersectObjects(list, false); return h[0]; }
    function allNodes() { var l = []; units.forEach(function (U) { U.nodes.forEach(function (n) { l.push(n.h); }); }); return l; }
    function allCables() { var l = []; units.forEach(function (U) { U.cables.forEach(function (c) { if (!c.broken) l.push(c.h); }); }); return l; }
    function nearest(e) {
      var hg = hit(units.map(function (U) { return U.glass; })); if (hg) return units[hg.object.userData.unit];
      var best = units[1], bd = 1e9;
      units.forEach(function (U) { var w = U.rig.position.clone().project(C), d = Math.pow(w.x - mp.x, 2) + Math.pow(w.y - mp.y, 2); if (d < bd) { bd = d; best = U; } });
      return best;
    }
    cv.addEventListener('pointerdown', function (e) {
      if (done) return; try { cv.setPointerCapture(e.pointerId); } catch (x) {} setMp(e);
      var hn = hit(allNodes());
      if (hn) {
        var U = units[hn.object.userData.unit], n = hn.object.userData.node, wp = new T.Vector3(); U.nodes[n].m.getWorldPosition(wp);
        drag = { kind: 'node', U: U, n: n, plane: new T.Plane().setFromNormalAndCoplanarPoint(C.getWorldDirection(new T.Vector3()).negate(), wp) };
        cv.style.cursor = 'grabbing'; return;
      }
      var hc = hit(allCables()), U2 = nearest(e);
      drag = { kind: 'spin', U: U2, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: performance.now(), hist: [[performance.now(), 0, 0]], ax: 0, ay: 0, cable: hc ? hc.object.userData : null, moved: 0 };
      U2.spinV = 0; U2.spinX = 0;
    });
    cv.addEventListener('pointermove', function (e) {
      setMp(e);
      if (!drag) { cv.style.cursor = hit(allNodes()) ? 'grab' : 'default'; return; }
      if (drag.kind === 'node') {
        ray.setFromCamera(mp, C); var w = new T.Vector3();
        if (ray.ray.intersectPlane(drag.plane, w)) { drag.U.rig.worldToLocal(w); drag.U.P[drag.n].copy(w); drag.U.V[drag.n].set(0, 0, 0); }
        return;
      }
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
      drag.U.rig.rotation.y += dx * 0.011; drag.U.rig.rotation.x += dy * 0.011; drag.ax += dx * 0.011; drag.ay += dy * 0.011;
      others(drag.U.i).forEach(function (O) { O.rig.rotation.y -= dx * 0.004; O.rig.rotation.x -= dy * 0.004; });
      var now = performance.now(); drag.hist.push([now, drag.ax, drag.ay]); while (drag.hist.length > 2 && now - drag.hist[0][0] > 300) drag.hist.shift();
    });
    function up_(e) {
      if (!drag) return;
      var d = drag; drag = null;
      if (d.kind === 'node') { cv.style.cursor = 'grab'; if (d.U.P[d.n].distanceTo(P0[d.n]) > 0.6) d.U.pulse = 1; return; }
      if (d.moved < 6 && d.cable && performance.now() - d.t < 400) { snap(units[d.cable.unit], d.cable.cable, true); return; }
      var h = d.hist, tn = performance.now(), j0 = 0; while (j0 < h.length - 1 && tn - h[j0][0] > 120) j0++;
      var dts = Math.max(0.03, (tn - h[j0][0]) / 1000), wy = (h[h.length - 1][1] - h[j0][1]) / dts, wx = (h[h.length - 1][2] - h[j0][2]) / dts;
      d.U.spinV = wy; d.U.spinX = wx;
      others(d.U.i).forEach(function (O) { O.spinV -= wy * 0.45; O.spinX -= wx * 0.45; O.shiver = Math.min(1, (Math.abs(wy) + Math.abs(wx)) / 20); });
      var tx = e.clientX - d.x0, ty = e.clientY - d.y0;
      if (Math.max(Math.abs(tx), Math.abs(ty)) > 40) token(Math.abs(tx) > Math.abs(ty) ? (tx < 0 ? 'L' : 'R') : (ty < 0 ? 'U' : 'D'));
    }
    cv.addEventListener('pointerup', up_); cv.addEventListener('pointercancel', up_);
    cv.addEventListener('keydown', function (e) {
      if (done) return;
      var m = { ArrowUp: ['U', 0, -1], ArrowDown: ['D', 0, 1], ArrowLeft: ['L', -1, 0], ArrowRight: ['R', 1, 0] }[e.key];
      if (m) { e.preventDefault(); units[1].spinV += m[1] * 8; units[1].spinX += m[2] * 8; token(m[0]); }
      else if (e.key === 'Enter') { e.preventDefault(); var U = units[(Math.random() * 3) | 0], live = U.cables.map(function (c, n) { return c.broken ? -1 : n; }).filter(function (n) { return n >= 0; }); if (live.length) snap(U, live[(Math.random() * live.length) | 0], true); }
    });

    var portrait = false;
    function resize() {
      var w = innerWidth, h = innerHeight; R.setSize(w, h); C.aspect = w / h; portrait = w < h * 0.9;
      if (ROWS) {
        var tnr = Math.tan(T.MathUtils.degToRad(C.fov / 2)), zr = 16, Hr = 2 * zr * tnr, slots = g.querySelectorAll('.g-slot');
        units.forEach(function (U, n) {
          var r = slots[n].getBoundingClientRect(), py = r.top + r.height / 2, px = r.left + r.width / 2;
          var rad = Math.min(r.height * 0.47, r.width * 0.42) / h * Hr, k = rad / 2.05;
          U.k = k; U.rig.scale.setScalar(k); U.shadow.visible = false;
          U.home.set((px / w - 0.5) * Hr * C.aspect, (0.5 - py / h) * Hr, 0); if (!done) U.rig.position.copy(U.home);
        });
        C.position.set(0, 0, zr); C.lookAt(0, 0, 0); C.updateProjectionMatrix();
        return;
      }
      var gap = 4.7;
      units.forEach(function (U, n) { U.home.set(portrait ? 0 : (n - 1) * gap, portrait ? (1 - n) * gap : 0, 0); if (!done) U.rig.position.copy(U.home); });
      // fit the three spheres into the band between the title and the doorway links
      var mk = g.querySelector('.g-mark'), nv = g.querySelector('.g-sites');
      var top = mk ? mk.getBoundingClientRect().bottom + 14 : h * 0.12, bot = nv ? nv.getBoundingClientRect().top - 10 : h * 0.88;
      if (bot - top < h * 0.3) { top = h * 0.12; bot = h * 0.85; }
      var band = bot - top, tn = Math.tan(T.MathUtils.degToRad(C.fov / 2));
      var spanY = portrait ? 2 * gap + 4.9 : 4.9, spanX = portrait ? 4.4 : 2 * gap + 4.4;
      var z = Math.max(spanY * h / (band * 2 * tn), spanX / (2 * tn * C.aspect) * 1.06, 8);
      var Hw = 2 * z * tn, cy = ((top + bot) / 2 - h / 2) / h * Hw - (portrait ? 0 : 0) + 0.25;
      C.position.set(0, cy, z); C.lookAt(0, cy, 0); C.updateProjectionMatrix();
    }
    addEventListener('resize', resize); resize();

    // finale pieces
    var ring2 = new T.Mesh(new T.RingGeometry(0.8, 1, 96), new T.MeshBasicMaterial({ color: 0xffb35c, transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }));
    var ring = new T.Mesh(new T.RingGeometry(0.9, 1, 96), new T.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }));
    var flash = new T.Mesh(new T.SphereGeometry(1, 32, 24), new T.MeshBasicMaterial({ color: 0x7fb2ff, transparent: true, opacity: 0, depthWrite: false }));
    S.add(ring); S.add(ring2); S.add(flash); ring.visible = ring2.visible = flash.visible = false;
    var white = new T.Color(0xffffff), night = new T.Color(0x070d1f), bg = new T.Color(), mark = g.querySelector('.g-mark'), nav = g.querySelector('.g-sites') || g.querySelector('.g-stack');
    var boomed = false;
    function unlock() {
      done = true; unlockT = performance.now(); drag = null;
      units.forEach(function (U) { U.cables.forEach(function (c, n) { c.at = 0.55 + Math.random() * 0.9; }); });
    }
    function ease(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

    function step(U, dt, free) {
      var F = U.P.map(function () { return new T.Vector3(); }), P = U.P, V = U.V;
      function spring(e, k, tensionOnly) {
        tmp.subVectors(P[e.b], P[e.a]); var len = tmp.length(), x = len - e.r;
        if (tensionOnly && x < 0) return; tmp.multiplyScalar(k * x / (len || 1)); F[e.a].add(tmp); F[e.b].sub(tmp);
      }
      U.struts.forEach(function (e) { spring(e, 900, false); });
      if (!free) U.cables.forEach(function (e) { if (!e.broken) spring(e, 90, true); });
      for (var i = 0; i < N; i++) {
        if (drag && drag.kind === 'node' && drag.U === U && drag.n === i) continue;
        if (!free) F[i].addScaledVector(tmp.subVectors(P0[i], P[i]), 3);
        V[i].addScaledVector(F[i], dt).multiplyScalar(free ? 0.995 : 0.985); P[i].addScaledVector(V[i], dt);
      }
    }
    var last = performance.now(), t0 = last, alive = true;
    function frame(now) {
      if (!alive) return;
      var dt = Math.max(0, Math.min(0.033, (now - last) / 1000)); last = now;
      var e = done ? (now - unlockT) / 1000 : 0;
      // echo a dragged node into the other two
      if (drag && drag.kind === 'node') {
        var off = tmp2.subVectors(drag.U.P[drag.n], P0[drag.n]).clone();
        others(drag.U.i).forEach(function (O) { var tgt = P0[drag.n].clone().addScaledVector(off, -0.45); O.P[drag.n].lerp(tgt, 0.08); });
      }
      units.forEach(function (U, n) {
        var free = boomed;
        for (var s = 0; s < 3; s++) step(U, dt / 3, free);
        U.cables.forEach(function (c) {
          if (!done && c.broken && now - c.broken > 6000) { c.broken = 0; c.m.visible = true; c.h.visible = true; }
          if (done && !c.broken && e > c.at) { c.broken = now; c.m.visible = false; burst(worldMid(U, c), 10, 3); }
        });
        if (!(drag && drag.kind === 'spin' && drag.U === U)) {
          U.rig.rotation.y += U.spinV * dt; U.rig.rotation.x += U.spinX * dt;
          U.spinV *= Math.pow(done ? 1 : 0.35, dt); U.spinX *= Math.pow(done ? 1 : 0.35, dt);
          if (!reduce && !done && Math.abs(U.spinV) < 0.05) U.rig.rotation.y += (n === 1 ? 0.06 : -0.04) * dt;
          if (!done && Math.abs(U.spinX) < 0.05) U.rig.rotation.x *= Math.pow(0.4, dt);
        }
        var bob = reduce ? 0 : Math.sin((now - t0) / 1600 + n * 2.1) * 0.06;
        U.shiver *= Math.pow(0.05, dt); U.pulse *= Math.pow(0.02, dt);
        var jit = U.shiver * 0.06;
        if (done) {
          U.spinV += (18 * (n === 1 ? 1 : -1) - U.spinV) * Math.min(1, dt * 2); U.spinX += (5 - U.spinX) * Math.min(1, dt * 1.5);
          U.glassMat.emissiveIntensity = Math.min(0.7, e * 0.8); U.cmat.emissiveIntensity = Math.min(1, e);
          U.rig.position.copy(U.home).multiplyScalar(1 - ease((e - 0.5) / 1.0));
        } else {
          U.rig.position.set(U.home.x + (Math.random() - 0.5) * jit, U.home.y + bob + (Math.random() - 0.5) * jit, (Math.random() - 0.5) * jit);
        }
        U.shadow.position.set(U.rig.position.x, U.rig.position.y - 2.6 + (done ? 0 : -bob), 0);
        U.shadow.material.opacity = done ? Math.max(0, 1 - e) : 1;
        var gs = 1 + U.pulse * 0.025 + (boomed ? (e - 1.55) * 1.6 : 0);
        U.glass.scale.setScalar(gs); U.inner.scale.setScalar(gs);
        if (boomed) { U.glassMat.opacity = Math.max(0, 0.2 * (1 - (e - 1.55) / 0.9)); U.inner.material.opacity = Math.max(0, 0.07 * (1 - (e - 1.55) / 0.9)); }
        U.struts.forEach(place, U); U.cables.forEach(function (c) { if (!c.broken) place.call(U, c); });
        U.nodes.forEach(function (nd, i) { nd.m.position.copy(U.P[i]); nd.h.position.copy(U.P[i]); });
      });
      if (done && !boomed && e > 1.55) {
        boomed = true; ring.visible = ring2.visible = flash.visible = true;
        burst(new T.Vector3(0, 0, 0), 420, 7);
        units.forEach(function (U) { U.P.forEach(function (p, i) { U.V[i].copy(p).normalize().multiplyScalar(6 + Math.random() * 6).add(new T.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(4)); }); });
      }
      if (boomed) {
        var f = (e - 1.55);
        ring.lookAt(C.position); ring.scale.setScalar(0.5 + f * 16); ring.material.opacity = Math.max(0, 0.85 * (1 - f / 1.1));
        flash.scale.setScalar(0.5 + f * 9); flash.material.opacity = Math.max(0, 0.9 * (1 - f / 0.8));
        ring2.lookAt(C.position); ring2.scale.setScalar(0.3 + Math.max(0, f - 0.12) * 11); ring2.material.opacity = Math.max(0, 0.9 * (1 - f / 1.3));
      }
      for (var q = 0; q < EM; q++) {
        if (elife[q] > 0) {
          elife[q] -= dt; evel[q].y -= 1.4 * dt; evel[q].multiplyScalar(0.985);
          epos[q * 3] += evel[q].x * dt; epos[q * 3 + 1] += evel[q].y * dt; epos[q * 3 + 2] += evel[q].z * dt;
          var l = Math.max(0, Math.min(1, elife[q])); ecol[q * 3] = 1; ecol[q * 3 + 1] = 1 - 0.62 * l; ecol[q * 3 + 2] = 1 - 0.92 * l;
        } else if (epos[q * 3 + 1] > -90) { epos[q * 3 + 1] = -99; }
      }
      eg.attributes.position.needsUpdate = true; eg.attributes.color.needsUpdate = true;
      if (done) {
        var dk = e < 1.55 ? ease((e - 1.0) / 0.55) : 1 - ease((e - 2.4) / 0.8);
        R.setClearColor(bg.copy(white).lerp(night, dk), 1); if (mark) mark.style.opacity = Math.max(0, 1 - e * 2); if (nav) { nav.querySelectorAll('.g-row,.g-sites').forEach(function (x) { x.style.opacity = Math.max(0, 1 - e * 2); }); nav.style.pointerEvents = 'none'; if (nav.classList.contains('g-sites')) nav.style.opacity = Math.max(0, 1 - e * 2); }
        units.forEach(function (U) { U.cmat.emissive.setHex(0x38bdf8); });
      }
      if (done && e > 3.0) cv.style.opacity = Math.max(0, 1 - (e - 3.0) / 0.5);
      if (done && e > 3.55) { alive = false; R.dispose(); removeEventListener('resize', resize); tutorial(0); return; }
      R.render(S, C); requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    if (/[?&]gatetest\b/.test(q)) window.__elv8gate = { token: token, buf: function () { return buf.slice(); }, unit: function (n) { var w = units[n].rig.position.clone().project(C), r = cv.getBoundingClientRect(); return [r.left + (w.x + 1) / 2 * r.width, r.top + (1 - w.y) / 2 * r.height]; } };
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
