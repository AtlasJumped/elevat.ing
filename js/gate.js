/* elevat.ing entry gate ("Insert your key"), v3, 2026-12-07.
   A full-screen glass sphere holding a tensegrity. Twist it, spin it, pull its
   nodes, break its cables. The key is a sequence of those acts; the page holds
   only a salted SHA-256 of it, and gives no hints. After the key: a short
   tutorial, the free-login choice, then the page you came from.
   Honest limit: a short sequence can be brute-forced by someone who reads this file.
   Start over: add ?key=reset to the address. */
(function () {
  var STORE = 'elv8.gate.v1';
  var HASH = '03862df6b99c0e75c313c3d7fbe8ab6efabef8ee8d4b255b76ff7ce1f87d1d88';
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
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode('elv8-gate-v3:' + t)).then(function (b) {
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
    var T = window.THREE, cv;
    try {
      var R = new T.WebGLRenderer({ antialias: true });
    } catch (e) { return fallback(); }
    R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    R.setClearColor(0xffffff, 1);
    cv = R.domElement; cv.className = 'g-cv'; cv.tabIndex = 0; cv.setAttribute('aria-label', 'A glass sphere holding a tensegrity');
    g.innerHTML = '<div class="g-mark" aria-hidden="true">insert your key</div>';
    g.appendChild(cv);
    var S = new T.Scene(), C = new T.PerspectiveCamera(38, 1, 0.1, 100);
    C.position.set(0, 0.25, 7.8); C.lookAt(0, 0, 0);
    S.add(new T.HemisphereLight(0xffffff, 0xdbe4f3, 0.9));
    var dl = new T.DirectionalLight(0xffffff, 0.9); dl.position.set(3, 5, 4); S.add(dl);
    var dl2 = new T.DirectionalLight(0xbfd3ff, 0.45); dl2.position.set(-4, -1, 2); S.add(dl2);

    // soft shadow under the sphere
    var sc = document.createElement('canvas'); sc.width = sc.height = 128;
    var sx = sc.getContext('2d'), gr = sx.createRadialGradient(64, 64, 2, 64, 64, 64);
    gr.addColorStop(0, 'rgba(15,23,42,.30)'); gr.addColorStop(1, 'rgba(15,23,42,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
    var shadow = new T.Mesh(new T.PlaneGeometry(4.2, 1.1), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc), transparent: true, depthWrite: false }));
    shadow.position.set(0, -2.55, 0); shadow.rotation.x = -Math.PI / 2 + 0.25; S.add(shadow);

    var rig = new T.Group(); S.add(rig);
    var glass = new T.Mesh(new T.SphereGeometry(2, 64, 48), new T.MeshPhysicalMaterial({ color: 0xe8f0fc, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.2, depthWrite: false }));
    var inner = new T.Mesh(new T.SphereGeometry(1.98, 48, 32), new T.MeshBasicMaterial({ color: 0x9db4e0, transparent: true, opacity: 0.07, side: T.BackSide, depthWrite: false }));
    rig.add(inner); rig.add(glass);

    // tensegrity: expanded octahedron (6 struts, 12 nodes, 24 cables)
    var L = 1.12, s = 0.56, P0 = [];
    for (var a = -1; a <= 1; a += 2) for (var b = -1; b <= 1; b += 2) {
      P0.push(new T.Vector3(a * L, 0, b * s)); P0.push(new T.Vector3(b * s, a * L, 0)); P0.push(new T.Vector3(0, b * s, a * L));
    }
    var N = P0.length, P = P0.map(function (v) { return v.clone(); }), V = P0.map(function () { return new T.Vector3(); });
    var struts = [], cables = [];
    for (var i = 0; i < N; i++) for (var j = i + 1; j < N; j++) {
      var d = P0[i].distanceTo(P0[j]);
      if (Math.abs(d - 2 * L) < 1e-6) struts.push({ a: i, b: j, r: d });
    }
    function partner(i) { for (var k = 0; k < struts.length; k++) { if (struts[k].a === i) return struts[k].b; if (struts[k].b === i) return struts[k].a; } }
    var seen = {};
    for (i = 0; i < N; i++) {
      var o = []; for (j = 0; j < N; j++) if (j !== i && j !== partner(i)) o.push([P0[i].distanceTo(P0[j]), j]);
      o.sort(function (x, y) { return x[0] - y[0]; });
      for (var k = 0; k < 4; k++) { var a2 = Math.min(i, o[k][1]), b2 = Math.max(i, o[k][1]); if (!seen[a2 + '-' + b2]) { seen[a2 + '-' + b2] = 1; cables.push({ a: a2, b: b2, r: o[k][0] * 0.97, broken: 0 }); } }
    }
    var up = new T.Vector3(0, 1, 0);
    var strutMat = new T.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.35, roughness: 0.22 });
    var cableMat = new T.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.1, roughness: 0.4 });
    var hitMat = new T.MeshBasicMaterial({ visible: false });
    function rod(rad, mat) { return new T.Mesh(new T.CylinderGeometry(rad, rad, 1, 12, 1), mat); }
    struts.forEach(function (e) { e.m = rod(0.035, strutMat); rig.add(e.m); });
    cables.forEach(function (e, n) { e.m = rod(0.011, cableMat); e.h = rod(0.07, hitMat); e.h.userData.cable = n; rig.add(e.m); rig.add(e.h); });
    var nodeMat = new T.MeshStandardMaterial({ color: 0xffffff, metalness: 0.2, roughness: 0.15, emissive: 0x1d4ed8, emissiveIntensity: 0.12 });
    var nodes = P.map(function (p, n) {
      var m = new T.Mesh(new T.SphereGeometry(0.06, 16, 12), nodeMat); var h = new T.Mesh(new T.SphereGeometry(0.18, 8, 6), hitMat);
      h.userData.node = n; rig.add(m); rig.add(h); return { m: m, h: h };
    });
    function place(e) {
      var A = P[e.a], B = P[e.b], d = new T.Vector3().subVectors(B, A), len = d.length();
      [e.m, e.h].forEach(function (m) { if (!m) return; m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(up, d.normalize()); m.scale.set(1, len, 1); });
    }

    // embers
    var EM = 240, epos = new Float32Array(EM * 3), ecol = new Float32Array(EM * 3), evel = [], elife = new Float32Array(EM);
    for (i = 0; i < EM; i++) evel.push(new T.Vector3());
    var eg = new T.BufferGeometry(); eg.setAttribute('position', new T.BufferAttribute(epos, 3)); eg.setAttribute('color', new T.BufferAttribute(ecol, 3));
    var embers = new T.Points(eg, new T.PointsMaterial({ size: 0.1, vertexColors: true, transparent: true, depthWrite: false, blending: T.NormalBlending }));
    rig.add(embers); var eNext = 0;
    function burst(at, n) {
      for (var c = 0; c < n; c++) {
        var k = eNext++ % EM; epos[k * 3] = at.x; epos[k * 3 + 1] = at.y; epos[k * 3 + 2] = at.z;
        evel[k].set(Math.random() - 0.5, Math.random() - 0.2, Math.random() - 0.5).multiplyScalar(2.2); elife[k] = 0.8 + Math.random() * 0.8;
      }
    }

    // input -> tokens
    var buf = [], done = false, pulse = 0;
    function token(t) {
      if (done) return;
      buf.push(t); if (buf.length > 7) buf.shift(); pulse = 1;
      var seq = buf.join(',');
      sha(seq).then(function (h) { if (h === HASH && !done) unlock(); });
    }
    var ray = new T.Raycaster(), mp = new T.Vector2(), drag = null, spinV = 0, rotX = 0;
    function setMp(e) { var r = cv.getBoundingClientRect(); mp.x = ((e.clientX - r.left) / r.width) * 2 - 1; mp.y = -((e.clientY - r.top) / r.height) * 2 + 1; }
    function hit(list) { ray.setFromCamera(mp, C); var h = ray.intersectObjects(list, false); return h[0]; }
    cv.addEventListener('pointerdown', function (e) {
      if (done) return; cv.setPointerCapture(e.pointerId); setMp(e);
      var hn = hit(nodes.map(function (n) { return n.h; }));
      if (hn) {
        var n = hn.object.userData.node, wp = new T.Vector3(); nodes[n].m.getWorldPosition(wp);
        drag = { kind: 'node', n: n, plane: new T.Plane().setFromNormalAndCoplanarPoint(C.getWorldDirection(new T.Vector3()).negate(), wp) };
        cv.style.cursor = 'grabbing'; return;
      }
      var hc = hit(cables.filter(function (c) { return !c.broken; }).map(function (c) { return c.h; }));
      drag = { kind: 'spin', x: e.clientX, y: e.clientY, t: performance.now(), acc: 0, hist: [[performance.now(), 0]], cable: hc ? hc.object.userData.cable : -1, moved: 0 };
      spinV = 0;
    });
    cv.addEventListener('pointermove', function (e) {
      setMp(e);
      if (!drag) { var h = hit(nodes.map(function (n) { return n.h; })); cv.style.cursor = h ? 'grab' : 'default'; return; }
      if (drag.kind === 'node') {
        ray.setFromCamera(mp, C); var w = new T.Vector3();
        if (ray.ray.intersectPlane(drag.plane, w)) { rig.worldToLocal(w); P[drag.n].copy(w); V[drag.n].set(0, 0, 0); }
        return;
      }
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      var da = dx * 0.011; rig.rotation.y += da; drag.acc += da; rotX = Math.max(-0.6, Math.min(0.6, rotX + dy * 0.004));
      var now = performance.now(); drag.hist.push([now, drag.acc]); while (drag.hist.length > 2 && now - drag.hist[0][0] > 300) drag.hist.shift();
    });
    function up_(e) {
      if (!drag) return;
      if (drag.kind === 'node') {
        if (P[drag.n].distanceTo(P0[drag.n]) > 0.6) token('P');
        cv.style.cursor = 'grab';
      } else {
        var h = drag.hist, tn = performance.now(), j0 = 0; while (j0 < h.length - 1 && tn - h[j0][0] > 120) j0++; var w = (h[h.length - 1][1] - h[j0][1]) / Math.max(0.03, (tn - h[j0][0]) / 1000);
        if (drag.moved < 6 && drag.cable >= 0 && performance.now() - drag.t < 400) snap(drag.cable);
        else if (Math.abs(w) > 6) { spinV = w; token('S'); }
        else if (drag.acc > 2.6) token('R');
        else if (drag.acc < -2.6) token('L');
      }
      drag = null;
    }
    cv.addEventListener('pointerup', up_); cv.addEventListener('pointercancel', up_);
    function snap(n) {
      var c = cables[n]; if (c.broken) return;
      c.broken = performance.now(); c.m.visible = false; c.h.visible = false;
      burst(new T.Vector3().addVectors(P[c.a], P[c.b]).multiplyScalar(0.5), 36); token('B');
    }
    cv.addEventListener('keydown', function (e) {
      if (done) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); rig.rotation.y -= Math.PI; token('L'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); rig.rotation.y += Math.PI; token('R'); }
      else if (e.key === ' ') { e.preventDefault(); spinV = 12; token('S'); }
      else if (e.key === 'Enter') { e.preventDefault(); var live = cables.map(function (c, n) { return c.broken ? -1 : n; }).filter(function (n) { return n >= 0; }); if (live.length) snap(live[(Math.random() * live.length) | 0]); }
      else if (e.key === 'p' || e.key === 'P') { var n = (Math.random() * N) | 0; P[n].multiplyScalar(1.7); token('P'); }
    });

    function resize() { var w = innerWidth, h = innerHeight; R.setSize(w, h); C.aspect = w / h; C.position.z = w < h ? 7.8 * Math.min(1.7, h / w * 0.85) : 7.8; C.updateProjectionMatrix(); }
    addEventListener('resize', resize); resize();

    var tmp = new T.Vector3(), last = performance.now(), t0 = last, alive = true, fadeOut = 0;
    function step(dt) {
      var F = P.map(function () { return new T.Vector3(); });
      function spring(e, k, tensionOnly) {
        tmp.subVectors(P[e.b], P[e.a]); var len = tmp.length(), x = len - e.r;
        if (tensionOnly && x < 0) return; tmp.multiplyScalar(k * x / (len || 1)); F[e.a].add(tmp); F[e.b].sub(tmp);
      }
      struts.forEach(function (e) { spring(e, 900, false); });
      cables.forEach(function (e) { if (!e.broken) spring(e, 90, true); });
      for (var i = 0; i < N; i++) {
        if (drag && drag.kind === 'node' && drag.n === i) continue;
        F[i].addScaledVector(tmp.subVectors(P0[i], P[i]), 3);
        V[i].addScaledVector(F[i], dt).multiplyScalar(0.985); P[i].addScaledVector(V[i], dt);
      }
    }
    function unlock() {
      done = true; cables.forEach(function (c, n) { setTimeout(function () { if (!c.broken) { c.broken = performance.now() + 1e9; c.m.visible = false; burst(new T.Vector3().addVectors(P[c.a], P[c.b]).multiplyScalar(0.5), 8); } }, n * 35); });
      spinV = 14; setTimeout(function () { fadeOut = performance.now(); }, 1100);
      setTimeout(function () { alive = false; R.dispose(); removeEventListener('resize', resize); tutorial(0); }, 2300);
    }
    function frame(now) {
      if (!alive) return;
      var dt = Math.min(0.033, (now - last) / 1000); last = now;
      for (var sub = 0; sub < 3; sub++) step(dt / 3);
      cables.forEach(function (c) { if (c.broken && now - c.broken > 6000) { c.broken = 0; c.m.visible = true; c.h.visible = true; } });
      if (!drag) { rig.rotation.y += spinV * dt; spinV *= Math.pow(0.35, dt); if (!reduce && Math.abs(spinV) < 0.05) rig.rotation.y += 0.06 * dt; }
      rig.rotation.x += (rotX - rig.rotation.x) * 0.1;
      var bob = reduce ? 0 : Math.sin((now - t0) / 1600) * 0.06; rig.position.y = bob; shadow.scale.setScalar(1 - bob * 0.8);
      pulse *= Math.pow(0.02, dt); var sc2 = 1 + pulse * 0.025; glass.scale.setScalar(sc2); inner.scale.setScalar(sc2);
      struts.forEach(place); cables.forEach(function (c) { if (!c.broken) place(c); });
      nodes.forEach(function (n, i) { n.m.position.copy(P[i]); n.h.position.copy(P[i]); });
      for (var k = 0; k < EM; k++) {
        if (elife[k] > 0) {
          elife[k] -= dt; evel[k].y -= 1.4 * dt; evel[k].multiplyScalar(0.985);
          epos[k * 3] += evel[k].x * dt; epos[k * 3 + 1] += evel[k].y * dt; epos[k * 3 + 2] += evel[k].z * dt;
          var l = Math.max(0, Math.min(1, elife[k])); ecol[k * 3] = 1; ecol[k * 3 + 1] = 1 - 0.62 * l; ecol[k * 3 + 2] = 1 - 0.92 * l;
        } else { ecol[k * 3] = ecol[k * 3 + 1] = ecol[k * 3 + 2] = 1; epos[k * 3 + 1] = -99; }
      }
      eg.attributes.position.needsUpdate = true; eg.attributes.color.needsUpdate = true;
      if (fadeOut) { var f = Math.min(1, (now - fadeOut) / 1000); cv.style.opacity = 1 - f; rig.scale.setScalar(1 + f * 0.6); }
      R.render(S, C); requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    if (/[?&]gatetest\b/.test(q)) window.__elv8gate = { token: token, buf: function () { return buf.slice(); }, scr: function (v) { var w = v.clone(); rig.localToWorld(w); w.project(C); var r = cv.getBoundingClientRect(); return [r.left + (w.x + 1) / 2 * r.width, r.top + (1 - w.y) / 2 * r.height]; }, node: function (n) { return this.scr(P[n]); }, cab: function (n) { return this.scr(new T.Vector3().addVectors(P[cables[n].a], P[cables[n].b]).multiplyScalar(0.5)); } };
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
