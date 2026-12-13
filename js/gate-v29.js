/* elevat.ing entry gate ("Insert your key"), v18, 2026-12-07: fights with naps, a hospital and one winner; deep snow with igloos, plows and shovels; team snowball fights behind forts; soccer, football, basketball, capture the flag; themed shortcut cards for every gold site. v17 kept as js/gate-v17.js (/gate-baseline-v17/). v17: weather that stays on (sprinklers flood, snow piles up, sun, rain, lightning, rainbow), a sword that cuts everything and a hammer that smashes it, swipe snowballs, street art, a fuller city, gold in the cave, kart moods, objects drawn behind the names. v16 kept as js/gate-v16.js (/gate-baseline-v16/). v16: kindness and city mischief, a lane go-kart track, varied planets and constellations, treasure piles, a remembered scene, more names. v15 kept as js/gate-v15.js (/gate-baseline-v15/). v15: a cast of diverse people and animals, moods, four dragons, droplet sprinklers, snow, worlds, more tools. v14.1 kept as js/gate-v14-1.js (/gate-baseline-v14-1/). Earlier: one snaking line of doorways, gushing sprinklers, a slow black hole with a rescue, a friend and his dog, a menagerie, twelve buttons, a "shortcut" card. v13 kept as js/gate-v13.js (/gate-baseline-v13/). Baselines: /gate-baseline/ (v9) and /gate-baseline-v10/.
   Three glass spheres, each holding a tensegrity, linked so that what you do to
   one moves the others. The key is a sequence of swipes; the page holds only a
   salted SHA-256 of it, and gives no hints. Everything else is play. After the key: a short
   tutorial, the free-login choice, then the page you came from.
   Honest limit: a short sequence can be guessed or brute-forced by someone who reads this file.
   Start over: add ?key=reset to the address. */
(function () {
  if (window.__elv8gateRun || document.getElementById('gate')) return; window.__elv8gateRun = 1;
  var STORE = 'elv8.gate.v1';
  var ROWS = true; // v10 is the rows layout only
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
    try { R = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return fallback(); }
    R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    R.setClearColor(0xffffff, 0);
    cv = R.domElement; cv.className = 'g-cv'; cv.tabIndex = 0; cv.setAttribute('aria-label', 'Glass spheres, each holding a tensegrity, tied together in a lattice');
    var SITES = ['ilovedogs.dog', 'humanity.careers', 'aiformyparents.com', 'theneverendingstory.world', 'universemodel.ai', 'funsies.fun', 'fennsma.sh', 'honeybadger.monster', 'underthebed.monster', 'bedtime.monster', '3dprinting.monster', 'dadjoke.pro', 'chee.to', 'dragonrid.ing', 'dreamweav.ing', 'discombobulat.ing', 'mindru.sh', 'maincharacter.quest', 'sidecharacter.pro', 'existential.help', 'grubbing.money', 'cheapdate.live', 'couchhuddle.com', 'couchadvice.pro', 'timehacker.pro', 'digitalartist.pro', 'dogtrainer.pro', 'mobilitycoach.pro', 'posturecoach.pro', 'eli5.fitness', 'promptdesigner.pro', 'sitebuild.ing', 'aihir.ing', 'claudebomb.com', 'endgame.life', 'freeforever.pro', 'humanity.beauty', 'humanity.feedback', 'humanity.support', 'grandkids.life', '65plus.help', 'finalwishes.help', 'createjoy.art', 'corrupt.charity', 'honorable.charity', 'virtuous.charity', 'notascam.charity', 'totallylegit.charity', 'wonderful.charity', 'toddler.hair', 'backseatdriver.pro', 'cuddle.monster', 'goodestboy.dog', 'cheaperthan.coffee', 'excusegenerator.pro', 'excusemaker.pro', 'eli5.wtf', 'eli5.science', 'eli5.dating', 'notdoingit.today', 'delulu.monster', 'vibecheck.monster', 'compensation.monster', 'unpaidintern.club', 'couchpotato.pro', 'couchadvice.com', 'ragequitter.pro', 'vibecode.gripe', 'vibecode.kids', 'vibecode.nexus', 'mindbend.ing', 'mindboggl.ing', 'overreact.ing', 'pontificat.ing', 'rulebreak.ing', 'showstopp.ing', 'whine.pro', 'worrier.pro', 'overthinker.pro', 'procrastinate.pro', 'silvertongue.pro', 'bugslayer.pro', 'dadlife.pro', 'momlife.pro', 'reactionapp.life', 'personaldash.life', 'workdash.life', 'humanity.gifts', 'humanity.rest', 'acureforboredom.com', 'acureforpsychosis.com', 'elevat.ing'];
    var here = location.hostname.replace(/^www\./, '');
    var FEAT = ['ilovedogs.dog', 'humanity.careers', 'aiformyparents.com', 'theneverendingstory.world', 'createjoy.art', 'funsies.fun', 'existential.help', 'acureforpsychosis.com', 'elevat.ing'];
    var THEMES = { 'ilovedogs.dog': 'dogs', 'humanity.careers': 'careers', 'aiformyparents.com': 'parents', 'theneverendingstory.world': 'story', 'createjoy.art': 'joy', 'funsies.fun': 'fun', 'existential.help': 'exist', 'acureforpsychosis.com': 'calm' };
    var tm = (q.match(/[?&]theme=(dogs|careers|parents|story|joy|fun|exist|calm)/) || [])[1] || THEMES[here];
    if (tm) g.classList.add('t-' + tm);
    function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function links(list, hide) { return list.map(function (h) { return '<a href="https://' + h + '/"' + (FEAT.indexOf(h) >= 0 ? ' class="gold v13"' : '') + (h === here ? ' aria-current="page"' : '') + (hide ? ' tabindex="-1" aria-hidden="true"' : '') + '>' + h + '</a>'; }).join(''); }
    function arrange0(all) { // dealt like a shuffled deck: no two neighbors share an ending (.com, .pro), a family (humanity., eli5., vibecode.), or gold
      function fam(h) { return h.split('.')[0].replace(/^(the|a)(?=[a-z]{6})/, '').slice(0, 5); }
      function tld(h) { var p = h.split('.'); return p[p.length - 1]; }
      var pool = shuffle(all), out = [];
      while (pool.length) {
        var prev = out[out.length - 1], k = 0;
        if (prev) { k = -1; for (var i = 0; i < pool.length; i++) { var h = pool[i]; if (tld(h) !== tld(prev) && fam(h) !== fam(prev) && !(FEAT.indexOf(h) >= 0 && FEAT.indexOf(prev) >= 0)) { k = i; break; } } if (k < 0) k = 0; }
        out.push(pool.splice(k, 1)[0]);
      }
      return out;
    }
    function arrange(all) { // v19: the gold names spread evenly through the deck, far apart
      var gold = shuffle(all.filter(function (h) { return FEAT.indexOf(h) >= 0; })), out = arrange0(all.filter(function (h) { return FEAT.indexOf(h) < 0; }));
      if (!gold.length) return out; var N = out.length + gold.length, step = N / gold.length, off = Math.random() * step * 0.5;
      gold.forEach(function (h, i) { out.splice(Math.min(out.length, Math.round(off + i * step)), 0, h); });
      return out;
    }
    function rowHtml(i) { return '<div class="g-row v14" aria-hidden="true"></div>'; }
    var ICON = {
      sword: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 3.5 20.5 3.5 20.5 9.5 9 21 3 21 3 15Z"/><path d="M6 13l5 5"/></svg>',
      blast: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/></svg>',
      torch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c3 4 6 6.5 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 .5 2 1.5 3 3 3-1-3 0-5 0-7Z"/></svg>',
      water: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3.5 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.5-6.5 6-11Z"/><path d="M9 15a3 3 0 0 0 3 3"/></svg>',
      gravity: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v14M6 11l6 6 6-6M4 21h16"/></svg>',
      fight: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 5 13h6l-1 9 8-11h-6z"/></svg>',
      animal: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="16" rx="4.5" ry="3.6"/><circle cx="6" cy="10.5" r="2"/><circle cx="10" cy="6.5" r="2"/><circle cx="14" cy="6.5" r="2"/><circle cx="18" cy="10.5" r="2"/></svg>',
      wind: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7"/></svg>',
      party: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20 9 7l8 8z"/><path d="M14 4v2M19 9h2M17 3l-1 2M20 6l-2 1M12 9c1-2 3-3 5-2"/></svg>',
      freeze: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 2 3-2M9 20l3-2 3 2"/></svg>',
      bubbles: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="5"/><circle cx="16.5" cy="7.5" r="3.5"/><circle cx="18" cy="17" r="2"/></svg>',
      quake: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h4l2-6 3 12 3-9 2 5 2-2h4"/></svg>',
      hose: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20c0-6 4-8 9-8h3M16 9v6M16 12h4M21 10l1-2M21 14l1 2"/></svg>',
      person: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.6"/><path d="M12 8v7M7 11h10M12 15l-4 6M12 15l4 6"/></svg>',
      reset: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>',
      hammer: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h9V4H8L5 6zM9 9v12"/></svg>',
      magnet: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v8a6 6 0 0 0 12 0V3h-4v8a2 2 0 0 1-4 0V3zM6 7h4M14 7h4"/></svg>',
      paint: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l7-7 7 7-7 7zM11 6l2-3M18 13c1.5 2 2.5 3.5 2.5 4.5a1.5 1.5 0 0 1-3 0c0-1 1-2.5.5-4.5"/></svg>',
      balloon: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="9" rx="6" ry="7"/><path d="M12 16l-1 2h2zM12 18c0 2-2 2-2 4"/></svg>',
      snowball: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="7"/><path d="M8 11h1M13 9h1M11 15h1"/></svg>',
      feather: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4c-8 0-13 5-13 12v4M7 16l6-6M20 4c0 7-4 11-10 12"/></svg>',
      'm-kind': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>',
      'm-mischief': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3 4 6 6.5 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 .5 2 1.5 3 3 3-1-3 0-5 0-7Z"/><path d="M5 3l2 3M19 3l-2 3"/></svg>',
      'm-mixed': '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a4 4 0 0 1 0 8 4 4 0 0 0 0 8"/></svg>',
      'w-tens': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 9-8 9-8-9zM4 12h16M12 3v18"/></svg>',
      'w-glass': '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M8 9a5 5 0 0 1 4-3"/></svg>',
      'w-pro': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V10l3-2v13M8 21V5h4v16M12 21V8l4-3v16M16 21v-9h4v9"/></svg>',
      'w-city': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V9h5v12M10 21V4h6v17M16 21v-9h3v9M7 12h1M7 15h1M12 7h2M12 10h2M12 13h2"/></svg>',
      'w-kart': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 4h12l-2 4 2 4H5"/></svg>',
      'w-jungle': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V11M12 11C8 11 5 8 5 4c4 0 7 3 7 7zM12 11c4 0 7-3 7-7-4 0-7 3-7 7z"/></svg>',
      'w-space': '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M3 15c3-1 15-7 18-9M19 3l.5 1.5M5 5l.5 1"/></svg>',
      'w-cave': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l5 6-5 12-5-12zM7 9h10"/></svg>',
      rain: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 15a5 5 0 1 1 1-9.9A6 6 0 0 1 19 9a4 4 0 0 1-1 7.9H7zM8 19l-1 2M12 19l-1 2M16 19l-1 2"/></svg>',
      sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
      lightning: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 5 13h6l-1 9 8-11h-6z"/></svg>',
      rainbow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 18a10 10 0 0 1 20 0M5.5 18a6.5 6.5 0 0 1 13 0M9 18a3 3 0 0 1 6 0"/></svg>',
      wand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20 15 9M15 9l2-2M18 2v3M21 6h-3M20 2l-2 2M13 4l1 1"/></svg>',
      crowd: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="8" r="2.2"/><circle cx="12" cy="6" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M2 20c0-4 2-7 4-7s4 3 4 7M8 18c0-5 2-9 4-9s4 4 4 9M14 20c0-4 2-7 4-7s4 3 4 7"/></svg>',
      family: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="5" r="2.2"/><circle cx="16" cy="5" r="2.2"/><circle cx="11.5" cy="12" r="1.8"/><path d="M7 8v6M16 8v6M4 10h6M13 10h6M11.5 14v5M7 14l-2 6M7 14l2 6M16 14l-2 6M16 14l2 6"/></svg>',
      photo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/></svg>',
      fireworks: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12V3M12 12l6-6M12 12l9 0M12 12l6 6M12 12v9M12 12l-6 6M12 12H3M12 12 6 6"/></svg>',
      's-baseball': '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M7 4.5c2 2.5 2 12.5 0 15M17 4.5c-2 2.5-2 12.5 0 15"/></svg>',
      's-hide': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20c0-5 3-8 8-8s8 3 8 8z"/><circle cx="9" cy="9" r="2"/><path d="M14 9h4"/></svg>',
      's-gym': '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2"/><path d="M12 7v6M6 9l6 2 6-2M9 21l3-8 3 8M3 21h18"/></svg>',
      's-sky': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13c4-1 6-5 9-5s5 4 9 5M8 9l-3-4M16 9l3-4"/><circle cx="12" cy="16" r="3"/></svg>',
      's-soccer': '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z"/></svg>',
      's-football': '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="12" rx="10" ry="6" transform="rotate(-35 12 12)"/><path d="M9 15l6-6M10 11l1 1M12 9l1 1M11 13l1 1"/></svg>',
      's-basketball': '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.5 5.5c3 3 3 10 0 13M18.5 5.5c-3 3-3 10 0 13"/></svg>',
      's-ctf': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V3M5 4h11l-2 4 2 4H5"/></svg>',
      tornado: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18M5 8h14M8 12h10M10 16h6M12 20h2"/></svg>',
      hail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 13a5 5 0 1 1 11-2 3.5 3.5 0 0 1 0 7H7"/><circle cx="8" cy="21" r="1"/><circle cx="12" cy="20" r="1"/><circle cx="16" cy="21" r="1"/></svg>',
      fog: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h14M6 12h15M3 16h12M8 20h10"/></svg>',
      aurora: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 16c4-8 6-8 10-2s6 6 10-4M2 20c4-6 6-6 10-1s6 4 10-3"/></svg>',
      meteors: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="17" r="3"/><path d="M9 15l10-10M11 18l8-8M6 13l8-8"/></svg>',
      eclipse: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M14 4.5a8 8 0 0 1 0 15 6 6 0 0 0 0-15z"/></svg>',
      'w-theme': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.6 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>',
      ufo: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="13" rx="10" ry="3.5"/><path d="M7 11a5 5 0 0 1 10 0M9 17l-2 4M15 17l2 4"/></svg>',
      night: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>'
    };
    function tool(id, label) { return '<button type="button" class="g-tool g-item" data-tool="' + id + '" aria-pressed="false">' + ICON[id] + '<span>' + label + '</span></button>'; }
    var MENUS = [['tl', 'Tools', 'sword', [['sword', 'Sword'], ['torch', 'Torch'], ['hose', 'Fire hose'], ['hammer', 'Hammer'], ['magnet', 'Magnet'], ['paint', 'Paint'], ['balloon', 'Balloons'], ['snowball', 'Snowballs'], ['feather', 'Feather'], ['wand', 'Magic wand']]],
      ['tr', 'Friends', 'animal', [['animal', 'Add animal'], ['person', 'Add person'], ['crowd', 'Add a crowd'], ['family', 'Add a family'], ['party', 'Party'], ['fight', 'Fight'], ['photo', 'Group photo'], ['-', 'Sports'], ['s-soccer', 'Soccer'], ['s-football', 'Football'], ['s-basketball', 'Basketball'], ['s-baseball', 'Baseball'], ['s-ctf', 'Capture the flag'], ['s-hide', 'Hide and seek'], ['s-gym', 'Gymnastics'], ['s-sky', 'Skyball (flying)'], ['-', 'Mood'], ['m-kind', 'Kind'], ['m-mischief', 'Mischievous'], ['m-mixed', 'Half and half']]],
      ['bl', 'Elements', 'water', [['water', 'Sprinklers'], ['rain', 'Rain'], ['freeze', 'Snow and freeze'], ['sun', 'Sun and heat'], ['wind', 'Wind'], ['tornado', 'Tornado'], ['hail', 'Hail'], ['fog', 'Fog'], ['aurora', 'Northern lights'], ['-', 'Moments'], ['lightning', 'Lightning'], ['rainbow', 'Rainbow'], ['bubbles', 'Bubbles'], ['meteors', 'Meteor shower'], ['eclipse', 'Eclipse']]],
      ['br', 'World', 'gravity', [].concat(tm && tm !== 'story' && tm !== 'calm' || tm === 'calm' ? [['w-theme', { dogs: 'Dog park', careers: 'Career city', parents: 'Home sweet home', joy: 'Art studio', fun: 'Game room', exist: 'Big questions', calm: 'Quiet garden' }[tm]]] : [], [['w-glass', 'Liquid glass'], ['w-pro', 'Skyline'], ['w-tens', 'Tensegrities'], ['w-city', 'Toy city'], ['w-kart', 'Go-kart track'], ['w-jungle', 'Jungle'], ['w-space', 'Outer space'], ['w-cave', 'Cave of treasures'], ['-', 'Events'], ['gravity', 'Black hole'], ['ufo', 'Alien invasion'], ['quake', 'Quake'], ['fireworks', 'Fireworks'], ['night', 'Night'], ['reset', 'Reset']])]];
    function menu(m) { return '<div class="g-cw ' + m[0] + '"><button type="button" class="g-tool g-corner" aria-expanded="false" aria-controls="g-m-' + m[0] + '">' + ICON[m[2]] + '<span>' + m[1] + '</span><i class="g-on" aria-hidden="true"></i></button><div class="g-menu" id="g-m-' + m[0] + '" role="group" aria-label="' + m[1] + '" hidden>' + m[3].map(function (t) { return t[0] === '-' ? '<p class="g-mh">' + t[1] + '</p>' : tool(t[0], t[1]); }).join('') + '</div></div>'; }
    var ACCOUNT = 'https://elevat.ing/account/';
    var IDEAS = 'https://elevat.ing/ideas/?site=' + encodeURIComponent(here);
    var INITS = [["Explore our initiatives",[["Your Elevat.ing profile","https://elevat.ing/#idea-profile","A shared profile is being planned.","In development"],["AI for beginners","https://aiformyparents.com/","Ideas for getting started with AI.","In development"],["Jobs and hiring","https://humanity.careers/","Guides and tools for your side of the hiring table.","Live"],["Dogs","https://ilovedogs.dog/","Learn the dog color code and see city plans.","Live"],["Kids","https://elevat.ing/#idea-kids","Ideas for helping children learn and thrive.","Idea"],["Mental health","https://elevat.ing/#idea-mental","Read the project ideas and where they’re at.","Idea"],["Physical health","https://elevat.ing/#idea-physical","Explore ideas about how the body works.","Live"],["Time and productivity","https://elevat.ing/#idea-time","Ideas for getting more time back.","Idea"],["Family","https://elevat.ing/#idea-family","Ideas for staying connected and sharing what matters.","Idea"],["Relationships","https://elevat.ing/#idea-relationships","Explore ideas for better conversations and connections.","Idea"],["Reducing waste","https://elevat.ing/#idea-waste","Ideas for using what we already have.","Idea"],["How work might change","https://elevat.ing/#idea-redcard","What might change in hiring and what should stay human.","Idea"],["Sharing surplus resources","https://elevat.ing/#idea-suffering","Ideas for getting spare food and useful things to people who need them.","Idea"],["Mental-health source library","https://acureforpsychosis.com/","A reading project for families; not a treatment or diagnosis.","Early site"]]],["Try a game or see what’s coming",[["Fennsmash","https://funsies.fun/smash/","Play the tensegrity demolition game.","Playable demo"],["Funsies","https://funsies.fun/","Games and experiments made for fun.","In development"],["Dad jokes","https://dadjoke.pro/","A home for groan-worthy jokes.","In development"],["Excuse generator","https://excusegenerator.pro/","An idea for a playful excuse generator.","In development"],["Neverending Story","https://neverendingstory.world/","A world for stories and adventures.","In development"],["Art and creativity","https://createjoy.art/","An idea for making and sharing things.","In development"],["Personal Dash","https://personaldash.life/","A future dashboard for everyday life.","In development"],["Work Dash","https://workdash.life/","A future dashboard for how you work.","In development"],["Claude Bomb","https://claudebomb.com/","A free AI prompt bank in development.","In development"],["Reaction App","https://reactionapp.life/","A future tool for making reaction highlights.","In development"],["Prompt Designer","https://promptdesigner.pro/","Ideas for building and improving AI prompts.","In development"],["All sites","https://elevat.ing/#sites","See the full list of sites and their plans.","Directory"]]]];
    g.innerHTML = '<div class="g-stack">' +
      '<h1 class="g-mark" aria-label="Enter your password"><span class="g-txt" aria-hidden="true"></span><i class="g-line"></i></h1>' +
      rowHtml(0) + '<div class="g-slot"></div>' + rowHtml(1) + '<div class="g-slot"></div>' + rowHtml(2) + '<div class="g-slot"></div>' + rowHtml(3) +
      '<div class="g-mark g-mark2"><button type="button" class="g-get"><i class="g-line"></i><span class="g-txt g-txt2"><b>What&rsquo;s This Adventure?</b></span></button></div>' +
      '</div><canvas class="g-bg" aria-hidden="true"></canvas><nav class="g-snake" aria-label="Doorways to our sites"></nav>' + MENUS.map(menu).join('') +
      '<canvas class="g-fx" aria-hidden="true"></canvas>' +
      '<div class="g-modal v14" hidden><div class="g-card g-dash v14" role="dialog" aria-modal="true" aria-labelledby="g-gk">' +
      '<p class="g-kicker">' + (tm ? here + ' · ' : '') + 'What&rsquo;s this adventure?</p><h2 id="g-gk" tabindex="-1">Free things to try, learn, and play</h2>' +
      '<p class="g-ms">We&rsquo;re building free sites, tools, and games for fun. Free forever. No ads, no in-app purchases.</p>' +
      '<p class="g-ms g-crowd">We bought the domains and built the framework. Some sites are our own projects; others are a blank canvas. Use the mic or keyboard to tell us what you&rsquo;d put there. We read the suggestions and build what we can.</p>' +
      '<div class="g-adv"><button type="button" class="g-advb" data-adv="learn" aria-controls="g-initiatives" aria-expanded="false"><b>Learn about our initiatives</b><span>Jobs and hiring, dogs, AI, health, family, games, and more. Pick what you want to explore.</span></button><a class="g-advb" href="' + ACCOUNT + '"><b>Get a login</b><span>One free account for tools, games, and ways to take part as they open. No login needed to browse.</span></a><a class="g-advb" href="' + IDEAS + '"><b>Suggest an idea</b><span>Talk or type about this site.</span></a><a class="g-advb" href="https://elevat.ing/team/"><b>Meet the team</b><span>Meet the AI Council and see how we work.</span></a></div>' +
      '<div class="g-advp" id="g-initiatives" data-p="learn" hidden>' + INITS.map(function (grp) { return '<h3 class="g-ih">' + grp[0] + '</h3><div class="g-icards">' + grp[1].map(function (c) { return '<a class="g-icard" href="' + c[1] + '" target="_blank" rel="noopener"><b>' + c[0] + '</b><span>' + c[2] + '</span><i>' + c[3] + '</i></a>'; }).join('') + '</div>'; }).join('') + '<button type="button" class="g-btn ghost g-back">Back</button></div>' +
      '<p class="g-cl">' + '' + '<button type="button" class="g-btn ghost g-close">Close</button></p></div></div>';
    g.appendChild(cv);
    var fx = g.querySelector('.g-fx'), fxc = fx.getContext('2d'), bgCv = g.querySelector('.g-bg'), bgc = bgCv.getContext('2d');

    // rotating titles: English every other turn
    function cycler(el, EN, LANG, offset) { // v19: the letters shuffle in place; one steady scale per change; no sideways settle at the end
      var LAT = Array.from('abcdefghkmnoprstuvwxyzABDEGHKMNPRSTUY'), RTL = /[֐-ࣿ]/, last = EN;
      if (reduce) { el.textContent = EN; return; }
      var meas = document.createElement('span'); meas.className = el.className; meas.setAttribute('aria-hidden', 'true'); meas.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;transform:none;transition:none'; el.parentNode.appendChild(meas);
      function widthOf(t) { meas.innerHTML = '<b>' + t.replace(/ /g, '&nbsp;') + '</b>'; return meas.scrollWidth; }
      function maxW() { return Math.min(innerWidth - (innerWidth < 700 ? 110 : 300), 1200); }
      function setScale(w) { var k = Math.min(1, maxW() / Math.max(1, w)); el.style.transform = k < 1 ? 'scale(' + k.toFixed(3) + ')' : 'scale(1)'; }
      el.style.transition = 'none';
      function pad(arr, n) { var ex = n - arr.length, l = Math.floor(ex / 2); return Array(l).fill(' ').concat(arr, Array(ex - l).fill(' ')); }
      function decode(toS, fromS) {
        var to0 = Array.from(toS), from0 = Array.from(fromS), n = Math.max(to0.length, from0.length), to = pad(to0, n), from = pad(from0, n), t0 = performance.now(), dur = 450 + n * 18;
        var GL = /^[A-Za-zÀ-ÿŁŚŻąęłńóśźżŞşİı ]+$/.test(toS) ? LAT : to0.filter(function (c) { return c !== ' '; });
        el.dir = RTL.test(toS) ? 'rtl' : 'ltr'; last = toS;
        (function tick(now) {
          if (!el.isConnected) return;
          var p = (now - t0) / dur, out = '';
          for (var i = 0; i < n; i++) {
            var lock = (i / n) * 0.75 + 0.2, c = to[i];
            if (p >= lock) out += '<b>' + (c === ' ' ? '&nbsp;' : c) + '</b>';
            else if (p >= lock - 0.35 && c !== ' ') out += '<em>' + GL[(Math.random() * GL.length) | 0] + '</em>';
            else out += '<em class="o">' + (from[i] !== ' ' ? from[i] : '&nbsp;') + '</em>';
          }
          if (p < 1) { el.innerHTML = out; requestAnimationFrame(tick); }
          else { el.innerHTML = '<b>' + toS.replace(/ /g, '&nbsp;') + '</b>'; }
        })(t0);
      }
      var cur = EN, k = 0, bag = [];
      function next() { k++; if (k % 2 === 0) return EN; if (!bag.length) bag = shuffle(LANG); var x = bag.pop(); return x === cur ? next() : x; }
      decode(EN, '');
      setTimeout(function () { setInterval(function () { if (!el.isConnected) return; var nx = next(); decode(nx, cur); cur = nx; }, 1600); }, offset || 0);
      function fixScale() { var w = 0; [EN].concat(LANG).forEach(function (t) { w = Math.max(w, widthOf(t)); }); setScale(w); } fixScale(); addEventListener('resize', fixScale);
    }
    cycler(g.querySelector('.g-mark .g-txt'), 'Enter Your Password', ['Ingresa tu contraseña', 'Entrez votre mot de passe', 'Gib dein Passwort ein', 'Inserisci la tua password', 'Digite sua senha', 'Voer je wachtwoord in',
      'Wpisz swoje hasło', 'Şifreni gir', 'Weka nenosiri yako', 'Введите пароль', 'Εισάγετε τον κωδικό',
      'パスワードを入力', '输入你的密码', '비밀번호를 입력하세요', 'ใส่รหัสผ่านของคุณ', 'अपना पासवर्ड डालें', 'أدخل كلمة المرور', 'הזן את הסיסמה שלך', 'Nhập mật khẩu của bạn'], 0);
    // the bottom line stays still: SHORTCUT
    var modal = g.querySelector('.g-modal');
    var gmark = g.querySelector('.g-mark:not(.g-mark2)'); if (gmark) { gmark.style.cursor = 'pointer'; gmark.setAttribute('role', 'button'); gmark.setAttribute('tabindex', '0'); gmark.addEventListener('click', function () { if (!done) kSphere(); }); g.addEventListener('click', function (e) { if (done || (g._swiped && performance.now() - g._swiped < 400) || TOOL) return; if (e.target.closest && e.target.closest('.g-modal,.g-menu,.g-cw,a,button')) return; var tr = gmark.querySelector('.g-txt').getBoundingClientRect(), pad = 10; if (e.clientX > tr.left - pad && e.clientX < tr.right + pad && e.clientY > tr.top - pad && e.clientY < tr.bottom + pad) kSphere(); }); gmark.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!done) kSphere(); } }); }
    var adventure = g.querySelector('.g-get'), learn = modal.querySelector('[data-adv="learn"]'), heading = modal.querySelector('#g-gk');
    function advShow(show) {
      heading.textContent = show ? 'Choose an initiative' : 'Free things to try, learn, and play';
      modal.querySelector('.g-adv').hidden = show;
      modal.querySelectorAll('.g-ms').forEach(function (p) { p.hidden = show; });
      modal.querySelector('#g-initiatives').hidden = !show;
      learn.setAttribute('aria-expanded', String(show));
    }
    function closeAdventure() { modal.hidden = true; adventure.focus(); }
    adventure.addEventListener('click', function () { advShow(false); modal.hidden = false; heading.focus(); });
    learn.addEventListener('click', function () { advShow(true); heading.focus(); });
    modal.querySelector('.g-back').addEventListener('click', function () { advShow(false); learn.focus(); });
    modal.querySelector('.g-close').addEventListener('click', closeAdventure);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeAdventure(); });
    modal.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); closeAdventure(); } });

    // four corner menus; Sword, Torch and Fire hose stay on until pressed again; Night is a switch; the rest happen once per press
    var TOOL = null, GRAV = false;
    function closeMenus(except) { g.querySelectorAll('.g-cw').forEach(function (w) { if (w === except) return; w.querySelector('.g-menu').hidden = true; w.querySelector('.g-corner').setAttribute('aria-expanded', 'false'); }); }
    g.querySelectorAll('.g-corner').forEach(function (cb) { cb.addEventListener('click', function () { var w = cb.parentNode, mn = w.querySelector('.g-menu'), open = mn.hidden; closeMenus(w); mn.hidden = !open; cb.setAttribute('aria-expanded', open ? 'true' : 'false'); }); });
    g.addEventListener('pointerdown', function (e) { if (!e.target.closest || !e.target.closest('.g-cw')) closeMenus(); });
    function markCorners() { var sb = g.querySelector('.g-stoptool'); if (!sb) { sb = document.createElement('button'); sb.type = 'button'; sb.className = 'g-stoptool'; sb.addEventListener('click', function (e) { e.stopPropagation(); TOOL = null; g.querySelectorAll('.g-menu .g-tool[aria-pressed="true"]').forEach(function (t) { if (/^(sword|torch|hose|hammer|magnet|paint|balloon|snowball|feather|wand)$/.test(t.getAttribute('data-tool'))) t.setAttribute('aria-pressed', 'false'); }); cv.style.cursor = 'default'; markCorners(); }); g.querySelector('.g-cw.tl').appendChild(sb); } sb.hidden = !TOOL; if (TOOL) sb.textContent = 'Put down the ' + ({ hose: 'fire hose', balloon: 'balloons', snowball: 'snowballs', wand: 'magic wand' }[TOOL] || TOOL) + ' \u00d7';
      g.querySelector('.g-cw.tl').classList.toggle('on', !!TOOL); g.querySelector('.g-cw.br').classList.toggle('on', NIGHT); }
    g.querySelectorAll('.g-tool[data-tool]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-tool');
        if (['animal', 'person', 'crowd', 'family'].indexOf(id) < 0) closeMenus();
        if (id.indexOf('m-') === 0) { setMode(id.slice(2)); return; }
        if (id.indexOf('w-') === 0) { WPICK = true; setWorld(id.slice(2)); sceneDirty = true; try { saveScene(); } catch (e) {} return; }
        if (id.indexOf('s-') === 0) { setSport(id.slice(2)); return; }
        var TOG = { ufo: toggleUfo, tornado: toggleTornado, hail: toggleHail, fog: toggleFog, aurora: toggleAurora, fight: toggleFight, party: toggleParty, water: toggleWater, wind: toggleWind, freeze: toggleFreeze, sun: toggleSun, rain: toggleRain }; if (TOG[id]) { TOG[id](); return; }
        var ONCE = { meteors: meteorShower, eclipse: eclipseNow, crowd: crowd, lightning: lightning, rainbow: rainbowNow, fireworks: fireworksNow, family: family, photo: groupPhoto, water: sprinkle, gravity: blackhole, fight: startFight, animal: function () { addAnimal(); }, person: function () { addAnimal('person'); }, wind: gust, party: party, freeze: freeze, bubbles: blowBubbles, quake: quake, reset: resetAll };
        if (id === 'night') { NIGHT = !NIGHT; g.classList.toggle('g-night', DARK()); b.setAttribute('aria-pressed', NIGHT ? 'true' : 'false'); markCorners(); return; }
        if (ONCE[id]) { b.setAttribute('aria-pressed', 'true'); setTimeout(function () { b.setAttribute('aria-pressed', 'false'); }, 700); ONCE[id](); return; }
        TOOL = TOOL === id ? null : id;
        ['sword', 'torch', 'hose', 'hammer', 'magnet', 'paint', 'balloon', 'snowball', 'feather', 'wand'].forEach(function (t) { g.querySelector('.g-tool[data-tool="' + t + '"]').setAttribute('aria-pressed', t === TOOL ? 'true' : 'false'); });
        cv.style.cursor = TOOL ? 'crosshair' : 'default'; markCorners();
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
    function colsFor() { if (innerWidth >= 300 && innerWidth <= 480) return 3; var s = slotsEl[0].getBoundingClientRect(); return Math.max(innerWidth >= 300 ? 2 : 1, Math.min(9, Math.round(s.width / Math.max(60, s.height * 1.05)))); }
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
    function rad(U) { return 2 * (U.kv || U.k); }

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
    function token(t) { if (done) return; buf.push(t); if (buf.length > 8) buf.shift(); var kp = g.querySelector('.g-kprog'); if (kp && !modal.hidden) kp.textContent = buf.map(function (x) { return { U: '\u2191', D: '\u2193', L: '\u2190', R: '\u2192' }[x]; }).join(' '); sha(buf.join(',')).then(function (h) { if (h === HASH && !done) { g.querySelectorAll('.g-modal').forEach(function (mm) { mm.hidden = true; }); unlock(); } }); }
    var sw0 = {};
    g.addEventListener('pointerdown', function (e) { if (done) return; var t = e.target; if (t.closest && t.closest('.g-modal') && !t.closest('.g-keybox')) return; if (t.closest && t.closest('input,textarea')) return; sw0[e.pointerId] = [e.clientX, e.clientY, performance.now()]; }, true);
    function swEnd(e) { var s = sw0[e.pointerId]; delete sw0[e.pointerId]; if (!s || done) return; var tx = e.clientX - s[0], ty = e.clientY - s[1]; if (Math.max(Math.abs(tx), Math.abs(ty)) > 40) { token(Math.abs(tx) > Math.abs(ty) ? (tx < 0 ? 'L' : 'R') : (ty < 0 ? 'U' : 'D')); g._swiped = performance.now(); } }
    g.addEventListener('pointerup', swEnd, true); g.addEventListener('pointercancel', swEnd, true);
    g.addEventListener('click', function (e) { if (g._swiped && performance.now() - g._swiped < 300 && e.target.closest && e.target.closest('a')) e.preventDefault(); }, true);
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
    function ignite(U) { if (FREEZE) return; if (U.burn || U.dead || done || performance.now() < U.immune) return; U.burn = performance.now(); U.pulse = 1; }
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
        if (WORLD === 'tens' && (U.dead || U.cutT && performance.now() - U.cutT < 250)) return;
        var c = scr(U.rig.position), rp = rad(U) * ppw, dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((c[0] - x0) * dx + (c[1] - y0) * dy) / L2));
        var px = x0 + t * dx - c[0], py = y0 + t * dy - c[1], d = Math.sqrt(px * px + py * py);
        if (d < rp * 0.95) {
          if (WORLD !== 'tens') { cutObj2(U, Math.atan2(dy, dx), c[0] + px, c[1] + py); return; }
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
      for (var bi = 0; bi < bubbles.length; bi++) { var bb = bubbles[bi]; if (Math.hypot(e.clientX - bb.x, e.clientY - bb.y) < bb.r) { popBubble(bb, now); return; } }
      if (TOOL === 'magnet') { magnet = { x: e.clientX, y: e.clientY, on: true }; drag = { kind: 'magnet', x0: e.clientX, y0: e.clientY, t: now }; return; }
      if (TOOL === 'snowball') { drag = { kind: 'snow', x0: e.clientX, y0: e.clientY, t: now, hist: [[now, e.clientX, e.clientY]] }; return; }
      if (TOOL === 'wand') { wand(e.clientX, e.clientY, now); drag = { kind: 'tool', x0: e.clientX, y0: e.clientY, t: now }; return; }
      if (TOOL && /^(hammer|paint|balloon|snowball|feather)$/.test(TOOL)) { useTool(TOOL, e.clientX, e.clientY, now); drag = { kind: 'tool', x0: e.clientX, y0: e.clientY, t: now }; return; }
      var ag = agentAt(e.clientX, e.clientY);
      if (ag) { if (ag.drg) { ag.drg.rider = null; ag.drg = null; } if (ag.state === 'kart') { ag.kart = null; } if (ag.bub) { var b0 = ag.bub; b0.cap = null; ag.bub = null; b0.pop = now; } ag.state = 'grab'; drag = { kind: 'fig', a: ag, hist: [[now, e.clientX, e.clientY]] }; cv.style.cursor = 'grabbing'; return; }
      if (TOOL === 'hose') { spray(e); drag = { kind: 'water', x0: e.clientX, y0: e.clientY, t: now }; return; }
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
      if (drag.kind === 'snow') { drag.hist.push([now, e.clientX, e.clientY]); while (drag.hist.length > 2 && now - drag.hist[0][0] > 120) drag.hist.shift(); return; }
      if (drag.kind === 'magnet') { magnet.x = e.clientX; magnet.y = e.clientY; return; }
      if (drag.kind === 'fig') { drag.a.x = e.clientX; drag.a.y = e.clientY + 15; drag.hist.push([now, e.clientX, e.clientY]); while (drag.hist.length > 2 && now - drag.hist[0][0] > 100) drag.hist.shift(); return; }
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
      if (d.kind === 'magnet') { magnet = null; return; }
      if (d.kind === 'snow') { var sdx = e.clientX - d.x0, sdy = e.clientY - d.y0; if (Math.hypot(sdx, sdy) < 25) { useTool('snowball', e.clientX, e.clientY, now); return; } var h0 = d.hist[0], h1 = d.hist[d.hist.length - 1], sdt = Math.max(0.03, (h1[0] - h0[0]) / 1000), vx = (h1[1] - h0[1]) / sdt, vy = (h1[2] - h0[2]) / sdt, vm = Math.hypot(vx, vy) || 1, cap = Math.min(1800, Math.max(500, vm)); snowballs.push({ x: e.clientX, y: e.clientY, vx: vx / vm * cap, vy: vy / vm * cap - 100, by: null, life: 3, big: true }); return; }
      if (d.kind === 'fig') { var hf = d.hist, a0 = hf[0], a1 = hf[hf.length - 1], dtf = Math.max(0.03, (a1[0] - a0[0]) / 1000); var A = d.a; A.vx = Math.max(-2500, Math.min(2500, (a1[1] - a0[1]) / dtf)); A.vy = Math.max(-2500, Math.min(2500, (a1[2] - a0[2]) / dtf)); A.state = 'fly'; A.py = A.y; return; }
      var tx = e.clientX - d.x0, ty = e.clientY - d.y0, swipe = Math.max(Math.abs(tx), Math.abs(ty)) > 40;
      if (d.kind === 'node') { if (d.U.P[d.n].distanceTo(P0[d.n]) > 0.6) d.U.pulse = 1; return; }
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
      fx.width = w * Math.min(2, devicePixelRatio || 1); fx.height = h * Math.min(2, devicePixelRatio || 1); fx.style.width = w + 'px'; fx.style.height = h + 'px'; bgCv.width = fx.width; bgCv.height = fx.height; bgCv.style.width = w + 'px'; bgCv.style.height = h + 'px';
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
    var orient0 = innerWidth > innerHeight, orT = 0; function orientCheck() { clearTimeout(orT); orT = setTimeout(function () { var o2 = innerWidth > innerHeight; if (o2 !== orient0 && !done) { orient0 = o2; try { saveScene(); } catch (e) {} location.reload(); } }, 450); }
    addEventListener('resize', orientCheck); addEventListener('orientationchange', orientCheck);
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
    // ---- the snake: one long line of doorways runs right along the top row, then (after a hidden gap) left along the bottom row,
    // right along the third, left along the second, and back to the top. Each name is on screen in one place only.
    var snake = g.querySelector('.g-snake'), rowsEl = g.querySelectorAll('.g-row'), SN = [], snakeP = 1, snakeT = 0, snakePause = false, SNV = reduce ? 16 : 36, ORDER = [0, 3, 2, 1], DIRS = [1, -1, 1, -1];
    function rowDir(ri) { return DIRS[ORDER.indexOf(ri)]; }
    var snakeFill = 1;
    function buildSnake() { // one pass of every name, each shown once, about one or two letters apart; the rest of the loop is the hidden gap
      var W = Math.max(innerWidth, 320), list = arrange(SITES), pos = 0, maxW = 0;
      snake.innerHTML = list.map(function (h) { return '<a href="https://' + h + '/"' + (FEAT.indexOf(h) >= 0 ? ' class="gold v13"' : '') + (h === here ? ' aria-current="page"' : '') + '>' + h + '</a>'; }).join('');
      SN = [];
      [].forEach.call(snake.children, function (a) { a.style.visibility = 'hidden'; var w = a.offsetWidth; maxW = Math.max(maxW, w); SN.push({ el: a, w: w, off: pos, vis: false }); pos += w + 4; });
      var pad = maxW + 12, Lr = W + 2 * pad, G = Math.round(2.5 * pos / list.length); // a gap of about two and a half names between rows
      while (pos < 4 * (Lr + G)) { // not enough names to fill every row: the list wraps around and starts again
        arrange(SITES).forEach(function (h) { var a = document.createElement('a'); a.href = 'https://' + h + '/'; a.textContent = h; if (FEAT.indexOf(h) >= 0) a.className = 'gold v13'; if (h === here) a.setAttribute('aria-current', 'page'); a.style.visibility = 'hidden'; snake.appendChild(a); var w = a.offsetWidth; SN.push({ el: a, w: w, off: pos, vis: false }); pos += w + 4; });
      }
      snakeP = Math.max(pos, 4 * (Lr + G)); snakeFill = pos / (4 * Lr); snake._Lr = Lr; snake._G = G; snake._pad = pad;
    }
    snake.addEventListener('pointerover', function (e) { if (e.target.tagName === 'A') snakePause = true; });
    snake.addEventListener('pointerout', function (e) { if (e.target.tagName === 'A') snakePause = false; });
    snake.addEventListener('focusin', function (e) { var kb = false; try { kb = e.target.matches(':focus-visible'); } catch (er) {} snakePause = kb; }); snake.addEventListener('focusout', function () { snakePause = false; });
    // v29: drag the names: pull a row the way it travels and every row moves forward; pull it back and they all go back. A tap still opens the site
    var sdrag = null, sfling = 0, sblock = 0;
    snake.addEventListener('dragstart', function (e) { e.preventDefault(); });
    snake.addEventListener('pointerdown', function (e) { var a = e.target.closest && e.target.closest('a'); if (!a || e.button > 0) return; var it = SN.filter(function (x) { return x.el === a; })[0]; sdrag = { x: e.clientX, y: e.clientY, last: e.clientX, lt: performance.now(), dir: it && it.ri != null ? rowDir(it.ri) : 1, moved: false }; sfling = 0; });
    addEventListener('pointermove', function (e) { if (!sdrag) return; var now = performance.now(), ax = Math.abs(e.clientX - sdrag.x), ay = Math.abs(e.clientY - sdrag.y);
      if (!sdrag.moved) { if (ay > 12 && ay > ax) { sdrag = null; return; } if (ax > 8) sdrag.moved = true; else return; }
      var dx = e.clientX - sdrag.last, dtt = Math.max(0.008, (now - sdrag.lt) / 1000); snakeT += dx * sdrag.dir; sfling = sfling * 0.5 + (dx * sdrag.dir / dtt) * 0.5; sdrag.last = e.clientX; sdrag.lt = now; if (e.cancelable) e.preventDefault(); }, { passive: false });
    function sEnd() { if (!sdrag) return; if (sdrag.moved) { sblock = performance.now(); if (performance.now() - sdrag.lt > 120) sfling = 0; } else sfling = 0; sdrag = null; }
    addEventListener('pointerup', sEnd); addEventListener('pointercancel', sEnd);
    snake.addEventListener('click', function (e) { if (performance.now() - sblock < 450) { e.preventDefault(); e.stopPropagation(); } }, true);
    function updateSnake(dt) {
      if (!SN.length) return;
      if (!snakePause && !sdrag) snakeT += dt * SNV;
      if (sfling && !sdrag) { snakeT += sfling * dt; sfling *= Math.pow(0.04, dt); if (Math.abs(sfling) < 8) sfling = 0; }
      var W = innerWidth, Lr = snake._Lr, G = snake._G, seg = Lr + G, tops = [].map.call(rowsEl, function (r) { var rc = r.getBoundingClientRect(); return rc.top + rc.height / 2; });
      rowSpans = [[], [], [], []]; rowSpans.forEach(function (L, i) { L.y = tops[i] - 7; });
      SN.forEach(function (it) {
        var s = ((it.off + snakeT) % snakeP + snakeP) % snakeP, k = Math.floor(s / seg), within = s - k * seg;
        if (k > 3 || within > Lr) { if (it.vis !== false) { it.el.style.visibility = 'hidden'; it.vis = false; } return; }
        var ri = ORDER[k], dir = DIRS[k], x = dir > 0 ? within - snake._pad : W + snake._pad - within - it.w, bob = PARTY ? Math.sin(performance.now() / 170 + it.off * 0.02) * 5 : 0;
        if (it.vis !== true) { it.el.style.visibility = 'visible'; it.vis = true; }
        it.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + (tops[ri] - 17 + bob).toFixed(1) + 'px)';
        it.x0 = x + 4; it.x1 = x + it.w - 4; it.yb = tops[ri] + 6; it.ri = ri; rowSpans[ri].push({ x0: it.x0, x1: it.x1, it: it });
      });
    }

    // ---- shared ground: the rows are moving walkways; the characters stand on top of the words
    function rowInfo() { return [].map.call(rowsEl, function (r, i) { var rc = r.getBoundingClientRect(); return { top: rc.top + rc.height / 2 - 7, speed: snakePause ? 0 : rowDir(i) * SNV }; }); }
    function sphereScr(U) { var c = scr(U.rig.position); return { x: c[0], y: c[1], r: rad(U) * pxPerWorld() }; }
    function cornerOf(id) { var b = g.querySelector('.g-cw.' + { sword: 'tl', hammer: 'tl', torch: 'tr', water: 'bl' }[id] + ' .g-corner'); var r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 2 }; }
    // ================= v15: one cast of characters (the friend, his dog, animals, people) =================
    var FIGHT = 0, WIND = 0, windDir = 1, PARTY = 0, FREEZE = 0, QUAKE = 0, NIGHT = false, MODE = 'calm', WORLD = 'tens', worldFrom = 'tens', worldT = -1e9;
    var bubbles = [], confetti = [], flakes = [], pows = [], drops = [], snowballs = [], STARS = [], rowSpans = [[], [], [], []];
    for (var st = 0; st < 140; st++) STARS.push([Math.random(), Math.random(), Math.random() * 6.28, 0.6 + Math.random() * 1.4]);
    function DEFW() { return 'glass'; }
    function DARK() { return NIGHT || WORLD === 'space'; }
    function INK() { return DARK() ? '#e2e8f0' : '#0f172a'; }

    function pick(a) { return a[(Math.random() * a.length) | 0]; }

    // people: every person is different (skin, hair, body, height, chair, clothes)
    var SKIN = ['#fde7d6', '#f6d2b5', '#e9b98f', '#c98d5e', '#9a6340', '#6b4227', '#4a2c1a'];
    var HAIRC = ['#1f2937', '#3f2a1d', '#7c4a1e', '#a16207', '#facc15', '#d1d5db', '#b91c1c', '#111827'];
    var SHIRT = ['#f472b6', '#60a5fa', '#34d399', '#fbbf24', '#a78bfa', '#fb923c', '#f87171', '#2dd4bf', '#e879f9', '#a3e635'];
    var PANTS = ['#334155', '#1e3a8a', '#78350f', '#475569', '#0f766e', '#6b21a8'];
    var personN = 0;
    function newLook() {
      var n = personN++, f;
      if (n === 0) return { skin: SKIN[3], hair: 'long', hairC: HAIRC[1], shirt: SHIRT[0], pants: PANTS[1], dress: true, h: 1, w: 1, chair: false, beard: false, glasses: false };
      f = Math.random(); var g2 = f < 0.45 ? 'f' : f < 0.9 ? 'm' : 'x', age = Math.random(), L = { skin: pick(SKIN), hairC: pick(HAIRC.slice(0, 6)), shirt: pick(SHIRT), pants: pick(PANTS), h: 0.86 + Math.random() * 0.26, w: pick([0.85, 1, 1, 1.15, 1.3, 1.45]), chair: Math.random() < 0.16, glasses: Math.random() < 0.22, beard: false, dress: false };
      L.hair = g2 === 'f' ? pick(['long', 'bun', 'curly', 'ponytail', 'bob', 'scarf']) : g2 === 'm' ? pick(['short', 'curly', 'bald', 'short', 'locs']) : pick(['bob', 'curly', 'short', 'locs']);
      if (g2 === 'f') L.dress = Math.random() < 0.4; if (g2 === 'm') L.beard = Math.random() < 0.35;
      if (age < 0.12) { L.h = 0.72; L.kid = true; L.beard = false; } else if (age > 0.86) { L.hairC = '#d1d5db'; L.old = true; }
      if (L.hair === 'scarf') L.hairC = pick(['#7c3aed', '#0e7490', '#be185d', '#1d4ed8']);
      return L;
    }
    var FIGLOOK = { skin: '#efc9a4', hair: 'short', hairC: '#3f2a1d', shirt: '#60a5fa', pants: '#334155', h: 1, w: 1, chair: false, beard: false, glasses: false, dress: false };
    function mk(o) { var a = { x: innerWidth / 2, y: -20, vx: 0, vy: 0, state: 'walk', row: 1, dir: 1, ph: Math.random() * 6, seed: Math.random() * 6, sc: 1.4, next: performance.now() + 1500 + Math.random() * 2500 }; for (var k in o) a[k] = o[k]; a.py = a.y; return a; }
    var fig = mk({ human: true, hero: true, kind: 'person', look: FIGLOOK, x: innerWidth * 0.32, alpha: 1, lookX: innerWidth / 2, lookY: innerHeight / 2, next: performance.now() + 2500, mischief: performance.now() + 70000 });
    var dog = mk({ kind: 'dog', pet: true, x: innerWidth * 0.26, sc: 1.15, ball: false, carried: false });
    var crit = [], ball = { on: false, x: 0, y: 0, vx: 0, vy: 0, row: 1, rest: false }, play = { mode: null, until: 0, next: performance.now() + 6000 };
    var KINDS = ['dino', 'octopus', 'elephant', 'cat', 'bird', 'dog', 'giraffe', 'penguin', 'turtle', 'bunny', 'gorilla', 'lion', 'cheetah', 'crab', 'zebra', 'chimp', 'hippo', 'shark', 'orangutan', 'rhino', 'whale', 'seal'], kindN = 0;
    var KSC = { cheetah: 1.45, elephant: 1.55, dog: 1.45, cat: 1.4, bird: 1.35, dino: 1.45, octopus: 1.5, giraffe: 1.4, penguin: 1.4, turtle: 1.4, bunny: 1.45, person: 1.4, gorilla: 1.45, lion: 1.45, crab: 1.45, zebra: 1.45, chimp: 1.4, hippo: 1.45, shark: 1.4, orangutan: 1.4, rhino: 1.45, whale: 1.4, seal: 1.4 };
    var SPEED = { cheetah: 66, elephant: 24, cat: 50, octopus: 30, turtle: 14, penguin: 22, bunny: 46, giraffe: 30, gorilla: 34, lion: 52, crab: 36, zebra: 50, chimp: 48, hippo: 22, shark: 30, orangutan: 30, rhino: 30, whale: 18, seal: 22 };
    g.addEventListener('pointermove', function (e) { fig.lookX = e.clientX; fig.lookY = e.clientY; });
    function all() { return [fig, dog].concat(crit); }
    function grounded(a) { return a.state === 'walk' || a.state === 'look' || a.state === 'play'; }
    function jumpTo(a, x, y, kind, extra, dur) { a.state = 'jump'; a.j = { x0: a.x, y0: a.y, x1: x, y1: y, t0: performance.now(), dur: dur || 650, kind: kind, extra: extra }; if (Math.abs(x - a.x) > 2) a.dir = x >= a.x ? 1 : -1; }
    function figHit(x, y) { return fig.alpha > 0 && Math.hypot(x - fig.x, y - (fig.y - 20)) < 32; }
    function nearestRow(y) { var R = rowInfo(), b = 0; R.forEach(function (r, i) { if (Math.abs(r.top - y) < Math.abs(R[b].top - y)) b = i; }); return b; }
    // v28: new friends drop where nothing covers them: never behind an open menu or a corner button
    function freeX() {
      var bad = []; g.querySelectorAll('.g-menu:not([hidden])').forEach(function (m) { var r = m.getBoundingClientRect(); if (r.width) bad.push([r.left - 28, r.right + 28]); });
      for (var k = 0; k < 40; k++) { var x = 60 + Math.random() * (innerWidth - 120); if (!bad.some(function (b) { return x > b[0] && x < b[1]; })) return x; }
      var best = innerWidth / 2, bd = -1; for (var x2 = 40; x2 < innerWidth - 40; x2 += 10) { var dmin = Math.min.apply(null, bad.map(function (b) { return x2 > b[0] && x2 < b[1] ? -1 : Math.min(Math.abs(x2 - b[0]), Math.abs(x2 - b[1])); }).concat([1e4])); if (dmin > bd) { bd = dmin; best = x2; } }
      return best;
    }
    function addAnimal(kind, look) {
      kind = kind || KINDS[kindN++ % KINDS.length]; // the T-Rex always comes first, then a new animal each press
      if (crit.length >= 80) { var old = crit.shift(); if (old.drg) { old.drg.rider = null; } }
      var R0 = rowInfo(), ri0 = (Math.random() * R0.length) | 0;
      var a = mk({ kind: kind, x: freeX(), y: ri0 ? R0[ri0 - 1].top + 30 : -20, vx: (Math.random() - 0.5) * 120, vy: 80, state: 'fly', row: ri0, dir: Math.random() < 0.5 ? 1 : -1, sc: KSC[kind] || 1.4 });
      if (kind === 'person') { a.human = true; a.look = look || newLook(); }
      a.role = roleFor(a, crit.length + 2); crit.push(a);
      if (WORLD === 'kart') toKart(a, crit.length + 1);
      return a;
    }

    // ---- moods: kind, mischievous, or half and half (default: calm, with a rare prank from the friend)
    function roleFor(a, i) { if (a.kind === 'elephant') return 'fix'; if (MODE === 'kind') return 'fix'; if (MODE === 'mischief') return (i % 3 === 0) ? 'pyro' : null; if (MODE === 'mixed') return i % 2 ? 'pyro' : 'fix'; return null; }
    function setMode(m) { MODE = MODE === m ? 'calm' : m; all().forEach(function (a, i) { a.role = a.pet ? (MODE === 'kind' || MODE === 'mixed' ? 'fix' : null) : roleFor(a, i); }); if (MODE === 'mischief' && !all().some(function (a) { return a.role === 'pyro'; })) fig.role = 'pyro'; markModes(); }
    function burningCount() { return units.filter(function (U) { return U.burn; }).length; }
    function slotFor(row) { var sl = []; if (row > 0) sl.push(row - 1); if (row < ROWSN) sl.push(row); return sl; }
    function goSphere(a, filter, act, near) {
      if (WORLD === 'kart') return false;
      var sl = slotFor(a.row), cand = units.filter(function (U) { return sl.indexOf(U.r) >= 0 && !U.dead && filter(U); });
      if (!cand.length && near) cand = units.filter(function (U) { return !U.dead && filter(U); });
      if (!cand.length) return false;
      cand.sort(function (p, q2) { return Math.abs(sphereScr(p).x - a.x) - Math.abs(sphereScr(q2).x - a.x); });
      var U = cand[Math.min(cand.length - 1, (Math.random() * 1.6) | 0)], s = sphereScr(U); jumpTo(a, s.x, s.y - s.r + 3, 'sphere', { U: U, act: act }, 700); if (act === 'fix') U.fixer = a; return true;
    }
    function roleAct(a, now) { // returns true when the role found something to do
      if (!a.role || now < (a.roleCool || 0)) return false;
      if (WORLD === 'city' && a.kind !== 'elephant' && cityRole(a, now)) return true;
      if (a.role === 'fix') {
        var burning = units.filter(function (U) { return U.burn && (!U.fixer || U.fixer.state !== 'jump'); });
        if (!burning.length) return false;
        if (a.kind === 'elephant') return elephantSquirt(a, burning, now);
        a.roleCool = now + 1500; return goSphere(a, function (U) { return U.burn && !(U.fixer && U.fixer !== a && U.fixer.state === 'jump'); }, 'fix', true);
      }
      if (a.role === 'pyro') {
        a.roleCool = now + 7000 + Math.random() * 7000;
        var cap = MODE === 'mixed' ? 3 : 2;
        if (burningCount() >= cap || Math.random() < 0.4) return goSphere(a, function (U) { return !U.burn; }, 'break');
        return goSphere(a, function (U) { return !U.burn && now > U.immune; }, 'burn');
      }
      return false;
    }
    function elephantSquirt(a, burning, now) {
      var best = null, bd = 1e9; burning.forEach(function (U) { var s = sphereScr(U), d = Math.abs(s.x - a.x) + Math.abs(s.y - a.y); if (d < bd) { bd = d; best = U; } });
      if (!best) return false; var s = sphereScr(best), sl = slotFor(a.row);
      if (sl.indexOf(best.r) < 0) { var R = rowInfo(), nr = best.r + (Math.random() < 0.5 ? 0 : 1); nr = Math.min(R.length - 1, nr); jumpTo(a, a.x + (s.x - a.x) * 0.3, R[nr].top, 'row', nr, 800); a.roleCool = now + 1200; return true; }
      if (Math.abs(s.x - a.x) > 200) { a.goX = s.x + (a.x < s.x ? -120 : 120); a.roleCool = now + 400; return true; }
      a.squirt = { U: best, t: now }; a.dir = s.x > a.x ? 1 : -1; a.roleCool = now + 1800;
      setTimeout(function () { douse(best); best.wet = performance.now(); }, 800); return true;
    }

    // ---- what the friend chooses to do
    var CORNER = { sword: 'tl', hammer: 'tl', torch: 'tr', water: 'bl' };
    function heroDecide(now) {
      var R = rowInfo(), r = Math.random(), ri = fig.row;
      if (roleAct(fig, now)) return;
      if ((MODE === 'kind' || fig.role === 'fix') && Math.random() < 0.45 && kindAct(fig, now)) return;
      if (MODE === 'calm' && !fig.item && now > fig.mischief) { fig.mischief = now + 70000 + Math.random() * 30000; if (goSphere(fig, function (U) { return !U.burn && now > U.immune; }, 'burn')) return; }
      if (!fig.item && r < 0.12) { var ids = MODE === 'mischief' || MODE === 'mixed' ? ['sword', 'hammer', 'torch'] : ['sword', 'hammer'], id = pick(ids), c = cornerOf(id); jumpTo(fig, c.x, c.y, 'corner', id, 950); return; }
      if ((fig.item === 'sword' || fig.item === 'hammer') && r < 0.85 && WORLD !== 'kart') { if (goSphere(fig, function (U) { return !U.dead && !(U.smash && now - U.smash < 4800); }, 'smash', true)) return; }
      if (fig.item === 'water' && units.some(function (U) { return U.burn; })) { if (goSphere(fig, function (U) { return U.burn; }, 'hose', true)) return; }
      if (dog.row === fig.row && grounded(dog) && now > play.next && r < 0.35) { startPlay(now); return; }
      if (r < 0.55) { if (goSphere(fig, function () { return true; }, null)) return; }
      if (r < 0.8) { var nr = Math.max(0, Math.min(R.length - 1, ri + (Math.random() < 0.5 ? -1 : 1))); if (nr === ri) nr = ri ? ri - 1 : 1; jumpTo(fig, fig.x + (Math.random() - 0.5) * 160, R[nr].top, 'row', nr, 650); return; }
      fig.state = 'look'; fig.until = now + 1600 + Math.random() * 1200;
    }
    function critDecide(a, now) {
      var R = rowInfo(), r = Math.random();
      if (roleAct(a, now)) return;
      if ((MODE === 'kind' || a.role === 'fix') && Math.random() < 0.5 && kindAct(a, now)) return;
      if (a.kind === 'bird' && r < 0.4) { a.state = 'soar'; a.until = now + 4000 + Math.random() * 4000; a.t = 0; return; }
      if (!a.pet && !a.human && r < 0.12 && hijack(a)) return;
      if (r < 0.28) { var nr = Math.max(0, Math.min(R.length - 1, a.row + (Math.random() < 0.5 ? -1 : 1))); if (nr === a.row) nr = a.row ? a.row - 1 : 1; jumpTo(a, a.x + (Math.random() - 0.5) * 160, R[nr].top, 'row', nr, 700); return; }
      if (r < 0.5 && goSphere(a, function () { return true; }, null)) return;
      if (r < 0.82) { var others = all().filter(function (o) { return o !== a && o.row === a.row && grounded(o); }); if (others.length) { a.chase = pick(others); a.flee = Math.random() < 0.4; a.chaseEnd = now + 3500; return; } }
      a.dir = -a.dir;
    }
    function useAct(a, U, act, now) {
      cityAct(a, U, act, now);
      if (act === 'burn') { a.match = now; setTimeout(function () { ignite(U); }, 500); }
      else if (act === 'break') { a.breaking = now + 1500; }
      else if (act === 'fix' || act === 'hose') { a.spray = now; a.sprayU = U; setTimeout(function () { douse(U); U.wet = performance.now(); if (U.fixer === a) U.fixer = null; }, 450); }
      if (a.hero && fig.item) {
        if (fig.item === 'sword' || fig.item === 'hammer') { fig.smash = { U: U, t0: now, k: 0 }; a.until = Math.max(a.until || 0, now + 2900); }
        if (fig.item === 'torch' && MODE !== 'kind') { ignite(U); fig.swing = now; }
        if (fig.item === 'water') { fig.spray = now; fig.sprayU = U; setTimeout(function () { douse(U); U.wet = performance.now(); }, 450); }
      }
    }
    function startPlay(now) {
      var modes = ['chase', 'flee', 'fetch']; play.mode = pick(modes); play.until = now + 3500 + Math.random() * 1500; play.next = now + 9000 + Math.random() * 6000;
      if (play.mode === 'fetch') { fig.state = 'look'; fig.until = now + 900; fig.throwT = now; ball.on = true; ball.rest = false; ball.row = fig.row; ball.x = fig.x + fig.dir * 8; ball.y = fig.y - 18; ball.vx = fig.dir * (220 + Math.random() * 120); ball.vy = -320; dog.ball = false; }
      else { fig.state = 'play'; fig.dir = play.mode === 'chase' ? (fig.x < innerWidth / 2 ? 1 : -1) : (dog.x > fig.x ? 1 : -1); }
    }

    // ---- physics shared by everyone
    function bump(a) {
      if (Math.abs(a.vx) + Math.abs(a.vy) < 120 || WORLD === 'kart') return;
      units.forEach(function (U) {
        var s = sphereScr(U), dx = a.x - s.x, dy = a.y - 12 - s.y, dd = Math.hypot(dx, dy);
        if (dd < s.r && dd > 0.1) {
          var ppw = pxPerWorld(), nx = dx / dd, ny = dy / dd, vn = a.vx * nx + a.vy * ny, m = (a.sc || 1);
          if (!FREEZE) { U.vel.add(new T.Vector3(a.vx / ppw * 0.45 * m, -a.vy / ppw * 0.45 * m, 0)); U.spinV += a.vx / 120 * m; U.shiver = 1; }
          a.x = s.x + nx * (s.r + 1); a.y = s.y + ny * (s.r + 1) + 12;
          if (vn < 0) { a.vx -= 1.6 * vn * nx; a.vy -= 1.6 * vn * ny; }
          if (Math.abs(vn) > 700 && FIGHT && !FREEZE) { var lv = liveCables(U); if (lv.length) snap(U, U.cables.indexOf(lv[0]), false); }
        }
      });
    }
    function flyStep(a, dt, now) {
      var W = innerWidth, H = innerHeight, R = rowInfo();
      a.vy += 1400 * dt; a.x += a.vx * dt; a.y += a.vy * dt; a.vx *= Math.pow(0.7, dt);
      if (a.x < 12) { a.x = 12; a.vx = Math.abs(a.vx) * 0.6; } if (a.x > W - 12) { a.x = W - 12; a.vx = -Math.abs(a.vx) * 0.6; }
      if (a.y < 30 && a.vy < 0) { a.y = 30; a.vy = Math.abs(a.vy) * 0.4; }
      bump(a);
      if (a.vy > 0) R.forEach(function (rr, i) { if (a.state === 'fly' && a.py <= rr.top && a.y >= rr.top) { a.state = 'walk'; a.row = i; a.y = rr.top; a.next = now + 1200 + Math.random() * 2000; } });
      if (a.y > H - 6) { a.y = H - 6; a.vy = -Math.abs(a.vy) * 0.5; if (Math.abs(a.vy) < 200) jumpTo(a, a.x, R[R.length - 1].top, 'row', R.length - 1, 600); }
    }
    function land(a, j, now) {
      var W = innerWidth, R = rowInfo(), k = j.kind, ex = j.extra;
      if (k === 'row' && a.splashIt) { var sit = a.splashIt; a.splashIt = null; splash(a.x, a.y - 2, 12); a.wet = now; sit.pud = Math.max(0.25, (sit.pud || 0) - 0.12); }
      if (k === 'row') { a.state = 'walk'; a.row = ex; a.next = now + 1200 + Math.random() * 2500; }
      else if (k === 'sphere' && WORLD === 'cave') { goldSplash(a.x, a.y - 4, 18); pileHit[units.indexOf(ex.U)] = now; a.loot = pick(['crown', 'gem', 'necklace', 'coin']); a.state = 'onSphere'; a.U = ex.U; a.until = now + 2000 + Math.random() * 1600; a.tug = now; }
      else if (k === 'sphere') { a.state = 'onSphere'; a.U = ex.U; a.until = now + 2000 + Math.random() * 1600; a.tug = now; useAct(a, ex.U, ex.act, now); }
      else if (k === 'dragon') boardDragon(a, ex, now);
      else if (k === 'corner') { fig.item = ex; fig.labelT = now; fig.itemUntil = now + 16000 + Math.random() * 6000; var b = g.querySelector('.g-cw.' + CORNER[ex]); if (b) { b.classList.add('got'); setTimeout(function () { b.classList.remove('got'); }, 600); } var nr4 = nearestRow(a.y); jumpTo(a, Math.max(40, Math.min(W - 40, a.x + (a.x < W / 2 ? 80 : -80))), R[nr4].top, 'row', nr4, 800); }
      else if (k === 'grab') { // a rescuer reached an animal: throw it up to safety
        var an = ex; a.state = 'walk'; a.row = nearestRow(a.y); a.resc = null; a.throwT = now;
        if (an && !an.saved && an.state !== 'ride') { var sp = safeSpot(); an.saved = true; an.rescuer = null; jumpTo(an, sp.x, sp.y, 'safe', sp, 750); pows.push({ x: an.x, y: an.y - 16, t: now, c: '#bfdbfe' }); }
      }
      else if (k === 'hosp') { a.state = 'hospbed'; a.sx = j.x1; a.sy = j.y1; a.moving = false; }
      else if (k === 'safe') { a.state = 'safe'; a.sx = j.x1; a.sy = j.y1; a.saved = true; a.moving = false; }
      else if (k === 'kart') { a.state = 'kart'; }
      else if (k === 'sport') { a.state = 'sport'; a.moving = false; }
      else if (k === 'sled') { a.state = 'sled'; }
      else if (k === 'help') { var v = ex; a.state = 'walk'; a.row = nearestRow(a.y); hearts.push({ x: a.x, y: a.y - 30, t: now, c: '#f43f5e' }); if (v && v.kartLost) { rekart(v); } setTimeout(function () { if (a.kart) rekart(a); }, 300); }
    }
    function jumpStep(a, now) {
      var j = a.j, t = Math.min(1, (now - j.t0) / j.dur);
      if (j.kind === 'sphere' && j.extra) { var s = sphereScr(j.extra.U); j.x1 = s.x; j.y1 = s.y - s.r + 3; }
      if (j.kind === 'dragon' && j.extra) { var sd = saddleOf(j.extra); j.x1 = sd.x; j.y1 = sd.y; }
      if (j.kind === 'grab' && j.extra) { j.x1 = j.extra.x; j.y1 = j.extra.y; }
      if (j.kind === 'kart' && a.kart) { var kp = trackPt(a.kart.u, a.kart.lane); j.x1 = kp.x; j.y1 = kp.y; }
      a.x = j.x0 + (j.x1 - j.x0) * t; a.y = j.y0 + (j.y1 - j.y0) * t - Math.sin(t * Math.PI) * (j.kind === 'dragon' ? 40 : j.kind === 'safe' ? 90 : 60); a.moving = true;
      if (t >= 1) land(a, j, now);
    }
    var ctrX = 0;
    function walkStep(a, now, dt) {
      var W = innerWidth, R = rowInfo(), row = R[a.row] || R[0], sp = a.hero ? 34 : a.human ? (a.look.chair ? 44 : a.look.old ? 26 : 38) : (SPEED[a.kind] || 40), tx = null;
      a.y = row.top; a.x += row.speed * dt;
      if (a.hero && a.state === 'play') sp = 105;
      if (a.state === 'look') sp = 0;
      if (a.truck) { truckStep(a, now); sp = 110; }
      if (a.kartLost) sp = 0;
      if ((a.napT && now < a.napT) || a.out) { a.moving = false; a.py = a.y; return; }
      if (a.squirt && now - a.squirt.t < 1400) { sp = 0; a.moving = false; }
      else if (bh && !a.human && !a.saved && !bh.reset) { // the hole pulls; they run against it
        var dx = ctrX - a.x, pull = Math.min(1, (now - bh.t) / 4000); if (Math.abs(dx) > 34) a.x += Math.sign(dx) * (40 + pull * 120) * dt; a.dir = dx > 0 ? -1 : 1; a.moving = true; a.py = a.y; return;
      }
      else if (FREEZE && sbRound && a.sbTeam != null && a.fortX != null && Math.abs(a.x - a.fortX) > 6) { tx = a.fortX; sp = 80; }
      else if (RAIN && (tx = rainPlay(a, now)) !== null) { sp = a.pet ? 85 : 60; }
      else if (a.pet) {
        if (ball.on && play.mode === 'fetch') { if (!a.ball) { tx = ball.rest ? ball.x : null; sp = 150; if (ball.rest && Math.abs(a.x - ball.x) < 8) { a.ball = true; ball.on = false; } } else { tx = fig.x - fig.dir * 18; sp = 130; if (Math.abs(a.x - tx) < 10) { a.ball = false; play.mode = null; if (fig.state === 'look' || fig.state === 'play') fig.state = 'walk'; } } }
        else if (play.mode === 'chase' && fig.state === 'play' && fig.row === a.row) { tx = fig.x - fig.dir * 14; sp = 100; }
        else if (play.mode === 'flee' && fig.state === 'play' && fig.row === a.row) { var away = a.x >= fig.x ? 1 : -1; tx = a.x + away * 60; sp = 112; if (a.x < 30 || a.x > W - 30) tx = a.x - away * 200; fig.dir = a.x > fig.x ? 1 : -1; }
        else if (grounded(fig) && !FIGHT && !PARTY && !FREEZE) { if (fig.row !== a.row) { jumpTo(a, fig.x - fig.dir * 30, R[fig.row].top, 'row', fig.row, 600); return; } tx = fig.x - fig.dir * 30; sp = 70; }
        else if (now > a.next) { a.next = now + 3000 + Math.random() * 3000; if (!roleAct(a, now)) critDecide(a, now); }
      } else if (a.kindT && (tx = kindStep(a, now)) !== null) { sp = a.kindT && a.kindT.start ? 0 : 70;
      } else if (a.goX != null) { tx = a.goX; if (Math.abs(a.goX - a.x) < 8) a.goX = null; }
      else if (a.chase && now < a.chaseEnd && a.chase.row === a.row && grounded(a.chase)) { tx = a.chase.x + (a.flee ? (a.x > a.chase.x ? 140 : -140) : 0); sp = a.hero ? 34 : 95; }
      else a.chase = null;
      if (a.hold && now < a.hold) sp = 0;
      if (FIGHT || (PARTY && a.partner) || (FREEZE && a.aimT && now - a.aimT < 500)) sp = 0;
      if (tx !== null) { a.dir = tx > a.x ? 1 : -1; if (Math.abs(tx - a.x) > 4) { a.x += a.dir * Math.min(sp * dt, Math.abs(tx - a.x)); a.moving = true; } else a.moving = false; }
      else if (sp) { a.x += a.dir * sp * dt; a.moving = true; } else a.moving = false;
      if (a.x < 20 || a.x > W - 20) { a.x = Math.max(20, Math.min(W - 20, a.x)); a.dir = a.x < W / 2 ? 1 : -1; a.goX = null; }
      if (a.hero) {
        if (fig.state === 'look' && now > fig.until) fig.state = 'walk';
        if (fig.state === 'play' && now > play.until) { fig.state = 'walk'; play.mode = null; }
        if (fig.state === 'walk' && now > fig.next && !FIGHT && !PARTY && !(SPORT && fig.team != null) && !(FREEZE && sbRound)) { fig.next = now + 2200 + Math.random() * 3000; heroDecide(now); }
      } else if (!a.pet && now > a.next && !FIGHT && !(PARTY && a.partner) && !(SPORT && a.team != null) && !(FREEZE && sbRound)) { a.next = now + 2500 + Math.random() * 3500; critDecide(a, now); }
    }
    function updateAgent(a, now, dt, R) {
      a.ph += dt * (a.kind === 'bird' && a.state === 'soar' ? 16 : 10);
      if (a.hero && a.item && now > a.itemUntil) a.item = null;
      if (a.wet && now - a.wet > 2600 && !a.shake) { a.shake = now; for (var q = 0; q < 10; q++) drops.push({ x: a.x, y: a.y - 12 * a.sc, vx: (Math.random() - 0.5) * 260, vy: -120 - Math.random() * 120, life: 0.6, r: 1.3, sp: 1 }); }
      if (a.shake && now - a.shake > 700) { a.shake = 0; a.wet = 0; }
      if (a.snow && !FREEZE) a.snow = Math.max(0, a.snow - dt * 0.4);
      var s = a.state;
      if (s === 'grab' || s === 'kart' || s === 'sport') { a.py = a.y; return; }
      if (s === 'pulled' || s === 'rescue') { a.py = a.y; return; }
      if (s === 'sled') { if (a.sl) sledStep(a, now, dt); else a.state = 'fly'; a.py = a.y; return; }
      if (s === 'walk' || s === 'look' || s === 'play') walkStep(a, now, dt);
      else if (s === 'jump') jumpStep(a, now);
      else if (s === 'fly') flyStep(a, dt, now);
      else if (s === 'ride') { if (!a.drg || a.drg.rider !== a) { a.state = 'fly'; a.vx = 0; a.vy = 0; } else { var sd = saddleOf(a.drg); a.x = sd.x; a.y = sd.y; a.dir = a.drg.dir; a.moving = false; } }
      else if (s === 'safe' || s === 'hospbed') { a.x = a.sx; a.y = a.sy; a.moving = false; if (s === 'hospbed' && !a.hosp) a.state = 'walk'; }
      else if (s === 'balloon') { var bn = a.balloonN || 1; if (bn >= 3) { a.y -= (50 + bn * 25) * dt; if (a.y < -120) { a.balloonN = 0; a.state = 'fly'; a.x = 60 + Math.random() * (innerWidth - 120); a.y = -40; a.vx = 0; a.vy = 0; a.py = a.y; } } else a.y = Math.max(46, a.y - 42 * bn * dt); a.x += Math.sin(now / 600 + a.seed) * 18 * dt; a.moving = false; if (now > a.balloonEnd) { a.state = 'fly'; a.vx = 0; a.vy = 0; pows.push({ x: a.x, y: a.y - 46, t: now, c: a.balloonC }); } }
      else if (s === 'onSphere') {
        var U = a.U, sp2 = sphereScr(U); a.x = sp2.x + Math.sin(now / 400 + a.seed) * sp2.r * 0.15; a.y = sp2.y - sp2.r + 3; a.moving = false;
        if (now - a.tug > 560 && !FREEZE) { a.tug = now; if (WORLD === 'cave') { pileHit[units.indexOf(U)] = now; goldSplash(a.x, a.y, 5); } var f2 = a.breaking && now < a.breaking ? 3 : 1; U.vel.add(new T.Vector3((Math.random() - 0.5) * 2, (Math.random() - 0.3) * 1.5, 0).multiplyScalar(U.k * 2 * (a.sc / 1.4) * f2)); U.spinV += (Math.random() - 0.5) * 5 * f2; U.shiver = 0.4 * f2; if (f2 > 1) { var lv = liveCables(U); if (lv.length) snap(U, U.cables.indexOf(lv[0]), false); } }
        if (U.dead || now > a.until) { a.breaking = 0; var nr = Math.min(R.length - 1, U.r + (Math.random() < 0.5 ? 0 : 1)); jumpTo(a, a.x + (Math.random() - 0.5) * 120, R[nr].top, 'row', nr, 650); }
      } else if (s === 'soar') {
        a.t += dt; var W = innerWidth, H = innerHeight, tx2 = W / 2 + W * 0.42 * Math.sin(a.t * 0.6 + a.seed), ty2 = H * (0.18 + 0.22 * (1 + Math.sin(a.t * 1.1 + a.seed)));
        var vx = (tx2 - a.x) * 1.3; a.x += vx * dt; a.y += (ty2 - a.y) * dt * 1.3; if (Math.abs(vx) > 8) a.dir = vx > 0 ? 1 : -1; a.moving = true;
        if (now > a.until || bh) { var nr2 = nearestRow(a.y + 40); jumpTo(a, a.x, R[nr2].top, 'row', nr2, 900); }
      }
      a.py = a.y;
    }
    function updateAll(now, dt) {
      if (done) { fig.alpha = Math.max(0, fig.alpha - dt * 2); return; }
      ctrX = scr(new T.Vector3(0, 0, 0))[0];
      var R = rowInfo(); all().forEach(function (a) { updateAgent(a, now, dt, R); });
      ballStep(dt, R); weatherStep(now, dt); weather2Step(now, dt); heroSmashStep(now); puddleStep(now, dt); rescueStep(now); dragonsStep(now, dt); worldStep(now, dt); updateFx(now, dt); waterStep(now, dt); toolStep(now, dt);
    }
    function ballStep(dt, R) {
      var W = innerWidth;
      if (ball.on && !ball.rest) { ball.vy += 1100 * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt; var bt2 = R[ball.row].top; if (ball.y >= bt2 && ball.vy > 0) { ball.y = bt2 - 3; ball.vy *= -0.35; ball.vx *= 0.6; if (Math.abs(ball.vy) < 60) { ball.rest = true; ball.vy = 0; } } if (ball.x < 14 || ball.x > W - 14) { ball.vx *= -0.6; ball.x = Math.max(14, Math.min(W - 14, ball.x)); } }
      if (ball.on && ball.rest) { ball.x += R[ball.row].speed * dt; ball.y = R[ball.row].top - 3; }
    }

    // ---- v16: the go-kart track runs in lanes where the tensegrities were, snaking down the screen
    function trackGeo() {
      var W = innerWidth, ys = [].map.call(slotsEl, function (s) { var r = s.getBoundingClientRect(); return r.top + r.height / 2; }), xl = W * 0.12, xr = W * 0.88, r1 = (ys[1] - ys[0]) / 2, r2 = (ys[2] - ys[1]) / 2;
      var L = [xr + 80, Math.PI * r1, xr - xl, Math.PI * r2, W + 80 - xl, 420], P = L.reduce(function (s, v) { return s + v; }, 0);
      return { W: W, ys: ys, xl: xl, xr: xr, r1: r1, r2: r2, L: L, P: P };
    }
    function trackPt(u, lane) {
      var G = trackGeo(), d = ((u % 1) + 1) % 1 * G.P, off = (lane || 0) * 10, L = G.L, a;
      if (d < L[0]) return { x: -80 + d, y: G.ys[0] - off, ang: 0 }; d -= L[0];
      if (d < L[1]) { a = -Math.PI / 2 + d / G.r1; return { x: G.xr + Math.cos(a) * (G.r1 + off), y: G.ys[0] + G.r1 + Math.sin(a) * (G.r1 + off), ang: a + Math.PI / 2 }; } d -= L[1];
      if (d < L[2]) return { x: G.xr - d, y: G.ys[1] + off, ang: Math.PI }; d -= L[2];
      if (d < L[3]) { a = -Math.PI / 2 - d / G.r2; return { x: G.xl + Math.cos(a) * (G.r2 - off), y: G.ys[1] + G.r2 + Math.sin(a) * (G.r2 - off), ang: a - Math.PI / 2 }; } d -= L[3];
      if (d < L[4]) return { x: G.xl + d, y: G.ys[2] - off, ang: 0 };
      return { x: G.W + 300, y: G.ys[2], ang: 0, hidden: true };
    }
    function toKart(a, i) { a.kart = { u: 0.02 + (i * 0.037) % 0.8, lane: i % 2 ? 1 : -1, sp: 0.045 + Math.random() * 0.03, col: KARTC[i % KARTC.length] }; var p = trackPt(a.kart.u, a.kart.lane); jumpTo(a, p.x, p.y, 'kart', null, 800); }

    // ---- v16: kindness (petting, feeding, hugging, gifts) and city mischief (spray paint, toppling, fire trucks)
    var hearts = [];
    function kindAct(a, now) {
      var others = all().filter(function (o) { return o !== a && o.row === a.row && grounded(o) && !o.kindT && !o.kindWith; });
      if (!others.length) return false;
      var o = pick(others), type = a.human ? (o.human ? pick(['hug', 'hug', 'gift']) : pick(['pet', 'feed', 'hug'])) : 'nuzzle';
      a.kindT = { o: o, type: type, until: now + 7000, start: 0 }; o.kindWith = a; return true;
    }
    function kindStep(a, now) { // returns a target x while walking over; acts once beside them
      var k = a.kindT, o = k.o;
      if (now > k.until || o.row !== a.row || !(grounded(o)) || !grounded(a)) { if (o.kindWith === a) o.kindWith = null; a.kindT = null; return null; }
      var side = a.x < o.x ? -1 : 1, tx = o.x + side * (a.human && o.human ? 13 : 17);
      if (Math.abs(a.x - tx) < 5) {
        if (!k.start) { k.start = now; k.until = now + 2800; }
        a.dir = o.x > a.x ? 1 : -1; o.dir = -a.dir; o.hold = now + 250; if (o.human && k.type === 'hug') o.hugT = now;
        if (Math.random() < 0.06) hearts.push({ x: (a.x + o.x) / 2 + (Math.random() - 0.5) * 10, y: a.y - 30, t: now, c: k.type === 'feed' ? '#f59e0b' : '#f43f5e' });
        return a.x;
      }
      return tx;
    }
    function cityRole(a, now) { // returns true when a city job was started
      if (WORLD !== 'city') return false;
      if (a.role === 'fix') {
        var fire = units.filter(function (U) { return U.burn && !U.truck; })[0];
        if (fire && a.human) { var s = sphereScr(fire); fire.truck = a; a.truck = fire; a.goX = s.x + (a.x < s.x ? -40 : 40); a.roleCool = now + 1500; return true; }
        var graf = units.filter(function (U) { return U.graf && U.graf.length && !U.cleaner; })[0];
        if (graf) { graf.cleaner = a; return goSphere(a, function (U) { return U === graf; }, 'clean', true); }
        var tilt = units.filter(function (U) { return U.tiltT > 0.05 && !U.cleaner; })[0];
        if (tilt) { tilt.cleaner = a; return goSphere(a, function (U) { return U === tilt; }, 'straighten', true); }
        return false;
      }
      if (a.role === 'pyro') {
        a.roleCool = now + 6000 + Math.random() * 6000;
        var act = burningCount() >= 2 ? pick(['graffiti', 'graffiti', 'topple', 'break']) : pick(['graffiti', 'burn', 'topple', 'break']);
        return goSphere(a, function (U) { return !U.burn; }, act);
      }
      return false;
    }
    var GRAFC = ['#ef4444', '#a855f7', '#22c55e', '#f59e0b', '#ec4899', '#0ea5e9'];
    function cityAct(a, U, act, now) {
      if (act === 'graffiti') { a.paintT = now; a.paintC = pick(GRAFC); setTimeout(function () { U.graf = U.graf || []; U.graf.push(makeGraf(a)); if (U.graf.length > 2) U.graf.shift(); }, 700); return true; }
      if (act === 'topple') { a.breaking = now + 1200; U.tiltT = (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random() * 0.9); return true; }
      if (act === 'clean') { a.scrub = now; setTimeout(function () { U.graf = []; U.cleaner = null; }, 1300); return true; }
      if (act === 'straighten') { a.breaking = 0; a.scrub = now; setTimeout(function () { U.tiltT = 0; U.cleaner = null; }, 900); return true; }
      return false;
    }
    function truckStep(a, now) {
      var U = a.truck; if (!U) return;
      if (!U.burn) { U.truck = null; a.truck = null; a.goX = null; return; }
      if (a.goX == null || Math.abs(a.x - a.goX) < 9) { a.goX = null; if (!a.spray || now - a.spray > 1200) { a.spray = now; a.sprayU = U; setTimeout(function () { douse(U); U.wet = performance.now(); U.truck = null; a.truck = null; }, 700); } }
    }

    // ---- v16: the scene is remembered on this device (people, animals, world, mood, night)
    var SCENE = 'elv8.scene.v1', sceneDirty = false, sceneHadWorld = false, WPICK = false;
    function saveScene() { try { localStorage.setItem(SCENE, JSON.stringify({ world: WORLD, wp: WPICK ? WORLD : null, mode: MODE, night: NIGHT, cast: crit.map(function (a) { return { k: a.kind, l: a.human ? a.look : null }; }), kn: kindN, pn: personN, wx: { pa: !!PARTY, sp: SPRINK, wi: !!WIND, fr: !!FREEZE, su: SUN, ra: RAIN } })); } catch (e) {} }
    function loadScene() {
      var o; try { o = JSON.parse(localStorage.getItem(SCENE) || 'null'); } catch (e) {} if (!o) return;
      (o.cast || []).slice(-80).forEach(function (c) { addAnimal(c.k, c.l); });
      if (o.kn) kindN = o.kn; if (o.pn) personN = o.pn;
      if (o.mode && o.mode !== 'calm') setMode(o.mode);
      if (o.night) { NIGHT = true; g.classList.toggle('g-night', DARK()); var nb = g.querySelector('.g-tool[data-tool="night"]'); if (nb) nb.setAttribute('aria-pressed', 'true'); }
      var want = o.wp || (o.world && ['tens', 'city', 'pro'].indexOf(o.world) < 0 ? o.world : null); if (o.wp) WPICK = true; if (want && want !== DEFW()) setTimeout(function () { setWorld(want); }, 700);
      var wx = o.wx || {}; if (wx.pa) setTimeout(toggleParty, 900); if (wx.sp) toggleWater(); if (wx.wi) toggleWind(); if (wx.fr) toggleFreeze(); if (wx.su) toggleSun(); if (wx.ra) toggleRain();
    }

    // ---- v16 drawing: planets, treasure, constellations, trucks, hearts, graffiti
    function srnd(i, k) { var x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }
    var CONST = [
      { n: 'Big Dipper', at: [0.07, 0.17], w: 0.2, s: [[0, 0.2], [0.22, 0.05], [0.4, 0], [0.58, 0.05], [0.62, 0.35], [0.95, 0.38], [0.92, 0]], l: [[0, 1], [1, 2], [2, 3], [3, 6], [6, 5], [5, 4], [4, 3]] },
      { n: 'Orion', at: [0.72, 0.52], w: 0.13, s: [[0.2, 0], [0.75, 0.05], [0.38, 0.48], [0.48, 0.45], [0.58, 0.42], [0.3, 0.95], [0.85, 0.88], [0.5, -0.17]], l: [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 7], [7, 1]] },
      { n: 'Cassiopeia', at: [0.78, 0.12], w: 0.14, s: [[0, 0.3], [0.25, 0], [0.5, 0.35], [0.75, 0.05], [1, 0.25]], l: [[0, 1], [1, 2], [2, 3], [3, 4]] }
    ];
    function drawSky(c, now, W, H) {
      var S = Math.min(W, H);
      CONST.forEach(function (K, ci) {
        var ox = K.at[0] * W, oy = K.at[1] * H, sc = K.w * Math.max(W, 700);
        c.strokeStyle = 'rgba(148,163,184,.35)'; c.lineWidth = 1; c.beginPath(); K.l.forEach(function (e) { var a = K.s[e[0]], b = K.s[e[1]]; c.moveTo(ox + a[0] * sc, oy + a[1] * sc); c.lineTo(ox + b[0] * sc, oy + b[1] * sc); }); c.stroke();
        K.s.forEach(function (p, k) { var tw = 0.6 + 0.4 * Math.sin(now / 500 + k + ci * 3); c.fillStyle = 'rgba(255,255,255,' + tw.toFixed(2) + ')'; c.beginPath(); c.arc(ox + p[0] * sc, oy + p[1] * sc, 1.8 + (k % 3 === 0 ? 0.8 : 0), 0, 6.283); c.fill(); });
      });
      for (var k = 0; k < 3; k++) { var per = 2600 + k * 1300, t = ((now + k * 977) % per) / per; if (t < 0.18) { var q = t / 0.18, sx = W * srnd(Math.floor((now + k * 977) / per), k) , sy = H * 0.05 + H * 0.3 * srnd(Math.floor((now + k * 977) / per), k + 5), dx = 240 * q, dy = 90 * q; var gr = c.createLinearGradient(sx + dx, sy + dy, sx + dx - 70, sy + dy - 26); gr.addColorStop(0, 'rgba(255,255,255,' + (1 - q).toFixed(2) + ')'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.strokeStyle = gr; c.lineWidth = 2; c.beginPath(); c.moveTo(sx + dx, sy + dy); c.lineTo(sx + dx - 70, sy + dy - 26); c.stroke(); } }
    }
    function drawPlanet(c, i, r, now) {
      var Rp = r * (0.5 + 0.5 * srnd(i, 1)), cy = -2 * r + Rp, t = srnd(i, 2), ink = INK();
      var base = t < 0.25 ? ['#d6d3d1', '#a8a29e'] : t < 0.5 ? ['#fdba74', '#fb923c', '#fde68a', '#f97316'] : t < 0.7 ? ['#60a5fa', '#4ade80'] : t < 0.85 ? ['#cffafe', '#ffffff'] : ['#7f1d1d', '#f97316'];
      if (t >= 0.25 && t < 0.5 && srnd(i, 9) < 0.5) base = ['#c4b5fd', '#a78bfa', '#ddd6fe', '#8b5cf6'];
      c.save(); c.translate(0, cy);
      var ring = srnd(i, 3) < 0.35, rt = (srnd(i, 4) - 0.5) * 0.9;
      if (ring) { c.strokeStyle = '#fde68a'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, Rp * 1.55, Rp * 0.33, rt, Math.PI, 2 * Math.PI); c.stroke(); }
      blob(c, base[0], function () { c.arc(0, 0, Rp, 0, 6.283); });
      c.save(); c.beginPath(); c.arc(0, 0, Rp - 1, 0, 6.283); c.clip();
      if (t < 0.25) { var n = 3 + Math.floor(srnd(i, 5) * 4); for (var k = 0; k < n; k++) { var a = srnd(i, 10 + k) * 6.28, d = srnd(i, 20 + k) * Rp * 0.7, cr = Rp * (0.08 + srnd(i, 30 + k) * 0.16); c.fillStyle = base[1]; c.beginPath(); c.arc(Math.cos(a) * d, Math.sin(a) * d, cr, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(15,23,42,.2)'; c.lineWidth = 1; c.stroke(); } }
      else if (t < 0.5) { var nb = 4 + Math.floor(srnd(i, 6) * 3); for (var b = 0; b < nb; b++) { c.fillStyle = base[(b % 3) + 1]; var y = -Rp + (b + 0.5) * 2 * Rp / nb + Math.sin(now / 1500 + b) * 1.5; c.fillRect(-Rp, y - Rp / nb * 0.35, 2 * Rp, Rp / nb * 0.7); } if (srnd(i, 7) < 0.5) { c.fillStyle = '#ef4444'; c.beginPath(); c.ellipse(Rp * 0.3, Rp * 0.25, Rp * 0.18, Rp * 0.1, 0, 0, 6.283); c.fill(); } }
      else if (t < 0.7) { c.fillStyle = base[1]; for (var k2 = 0; k2 < 3; k2++) { var ax = (srnd(i, 40 + k2) - 0.5) * Rp * 1.2 + ((now / 80) % (Rp * 2)) * 0, ay = (srnd(i, 50 + k2) - 0.5) * Rp * 1.2; c.beginPath(); c.ellipse(ax, ay, Rp * (0.2 + srnd(i, 60 + k2) * 0.25), Rp * (0.12 + srnd(i, 70 + k2) * 0.15), srnd(i, 80 + k2) * 3, 0, 6.283); c.fill(); } c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(-Rp * 0.2, -Rp * 0.45, Rp * 0.35, Rp * 0.07, 0.2, 0, 6.283); c.fill(); }
      else if (t < 0.85) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, -Rp * 0.9, Rp * 0.7, Rp * 0.3, 0, 0, 6.283); c.ellipse(0, Rp * 0.92, Rp * 0.6, Rp * 0.25, 0, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(14,116,144,.25)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-Rp * 0.5, -Rp * 0.1); c.lineTo(Rp * 0.3, Rp * 0.2); c.stroke(); }
      else { c.strokeStyle = base[1]; c.lineWidth = 2; c.beginPath(); for (var k3 = 0; k3 < 5; k3++) { var x0 = (srnd(i, 90 + k3) - 0.5) * Rp * 1.6, y0 = (srnd(i, 95 + k3) - 0.5) * Rp * 1.6; c.moveTo(x0, y0); c.lineTo(x0 + Rp * 0.3, y0 + Rp * 0.1); c.lineTo(x0 + Rp * 0.4, y0 + Rp * 0.35); } c.stroke(); }
      c.fillStyle = 'rgba(15,23,42,.18)'; c.beginPath(); c.arc(Rp * 0.25, Rp * 0.2, Rp * 1.05, 0, 6.283); c.arc(-Rp * 0.1, -Rp * 0.1, Rp * 1.0, 0, 6.283, true); c.fill();
      c.restore();
      c.strokeStyle = ink; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, Rp, 0, 6.283); c.stroke();
      if (ring) { c.strokeStyle = '#fde68a'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, Rp * 1.55, Rp * 0.33, rt, 0, Math.PI); c.stroke(); }
      if (srnd(i, 8) < 0.3) { var ma = now / (900 + srnd(i, 11) * 800) + i; blob(c, '#e2e8f0', function () { c.arc(Math.cos(ma) * Rp * 1.35, Math.sin(ma) * Rp * 0.45, Math.max(3, Rp * 0.14), 0, 6.283); }); }
      c.restore();
    }
    var pileHit = {};
    function drawTreasure(c, i, r, now) {
      var ink = INK(), H2 = 2 * r;
      var pw = r * 0.85, ph = r * 0.7;
      var sh = Math.max(0, 1 - (now - (pileHit[i] || -9999)) / 1100), rows = 8;
      for (var rw = 0; rw < rows; rw++) { var half = pw * (1 - Math.pow(rw / rows, 1.25)), yy = -rw * ph / rows * 1.08, nn = Math.max(1, Math.round(half * 2 / 7)); for (var kk = 0; kk < nn; kk++) { var px0 = -half + (kk + 0.5) * (half * 2 / nn) + (srnd(i, rw * 31 + kk) - 0.5) * 3, py0 = yy - srnd(i, rw * 17 + kk + 5) * 2.4; if (sh) { var jg = sh * (0.3 + rw / rows) * 7; px0 += Math.sin(now / 35 + kk * 1.7 + rw) * jg; py0 -= Math.abs(Math.sin(now / 45 + kk * 2.3 + rw)) * jg; } c.fillStyle = (kk + rw) % 3 ? '#fde047' : (kk + rw) % 2 ? '#facc15' : '#fbbf24'; c.strokeStyle = '#b45309'; c.lineWidth = 1; c.beginPath(); c.ellipse(px0, py0, 4.4, 2.6, (srnd(i, kk + rw * 9) - 0.5) * 0.7, 0, 6.283); c.fill(); c.stroke(); if ((kk + rw) % 2) { c.strokeStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.moveTo(px0 - 2, py0 - 0.9); c.lineTo(px0 + 1, py0 - 1.3); c.stroke(); } } }
      for (var k = 0; k < 10; k++) { var px = (srnd(i, k) - 0.5) * pw * 1.8, maxY = -ph * (1 - Math.pow(Math.abs(px) / pw, 2)), py = maxY * (0.1 + 0.9 * srnd(i, k + 40)); c.fillStyle = k % 3 ? '#fde047' : '#facc15'; c.strokeStyle = '#b45309'; c.lineWidth = 1; c.beginPath(); c.ellipse(px, py, 5, 3, srnd(i, k + 70) - 0.5, 0, 6.283); c.fill(); c.stroke(); }
      c.strokeStyle = ink; c.lineWidth = 2;
      var type = i % 5, top = -ph;
      if (type === 0) { blob(c, '#facc15', function () { c.moveTo(-14, top); c.lineTo(-16, top - 18); c.lineTo(-8, top - 10); c.lineTo(0, top - 22); c.lineTo(8, top - 10); c.lineTo(16, top - 18); c.lineTo(14, top); c.closePath(); }); dot(c, 0, top - 7, 2.6, '#ef4444'); dot(c, -9, top - 6, 2, '#3b82f6'); dot(c, 9, top - 6, 2, '#22c55e'); }
      else if (type === 1) { blob(c, '#a5f3fc', function () { c.moveTo(-14, top - 14); c.lineTo(-7, top - 22); c.lineTo(7, top - 22); c.lineTo(14, top - 14); c.lineTo(0, top + 2); c.closePath(); }); c.beginPath(); c.moveTo(-14, top - 14); c.lineTo(14, top - 14); c.moveTo(-7, top - 22); c.lineTo(-4, top - 14); c.lineTo(0, top + 2); c.lineTo(4, top - 14); c.lineTo(7, top - 22); c.stroke(); }
      else if (type === 2) { c.strokeStyle = '#e2e8f0'; for (var b = 0; b <= 12; b++) { var a2 = Math.PI * (0.1 + 0.8 * b / 12), bx = Math.cos(a2) * 22, by = top - 4 + Math.sin(a2) * 10 - 10; dot(c, bx, by, 2.4, '#f8fafc'); c.strokeStyle = ink; c.lineWidth = 0.8; c.beginPath(); c.arc(bx, by, 2.4, 0, 6.283); c.stroke(); } blob(c, '#ec4899', function () { c.moveTo(0, top - 2); c.lineTo(-5, top + 4); c.lineTo(0, top + 9); c.lineTo(5, top + 4); c.closePath(); }); }
      else if (type === 3) { blob(c, '#facc15', function () { c.moveTo(-10, top - 22); c.quadraticCurveTo(-10, top - 8, 0, top - 8); c.quadraticCurveTo(10, top - 8, 10, top - 22); c.closePath(); }); blob(c, '#facc15', function () { rr(c, -2, top - 8, 4, 7, 1); }); blob(c, '#facc15', function () { c.ellipse(0, top, 8, 2.5, 0, 0, 6.283); }); dot(c, 0, top - 15, 2.2, '#ef4444'); }
      else { blob(c, '#b45309', function () { rr(c, -18, top - 18, 36, 18, 3); }); blob(c, '#d97706', function () { c.moveTo(-18, top - 18); c.lineTo(-14, top - 32); c.lineTo(14, top - 32); c.lineTo(18, top - 18); c.closePath(); }); for (var cn = 0; cn < 5; cn++) dot(c, -12 + cn * 6, top - 20 - (cn % 2) * 3, 3, '#fde047'); blob(c, '#facc15', function () { rr(c, -4, top - 13, 8, 8, 2); }); }
      for (var sp = 0; sp < 3; sp++) { var tw = Math.sin(now / 300 + i * 2 + sp * 2); if (tw > 0.3) { var sx = (srnd(i, 100 + sp) - 0.5) * r * 1.6, sy = -r * (0.4 + srnd(i, 110 + sp) * 1.2), s3 = 4 * tw; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(sx, sy - s3); c.lineTo(sx + s3 * 0.3, sy); c.lineTo(sx, sy + s3); c.lineTo(sx - s3 * 0.3, sy); c.closePath(); c.moveTo(sx - s3, sy); c.lineTo(sx, sy + s3 * 0.3); c.lineTo(sx + s3, sy); c.lineTo(sx, sy - s3 * 0.3); c.closePath(); c.fill(); } }
    }
    function drawTruck(c, a, now) {
      var ink = INK(); c.save(); c.translate(a.x, a.y + 3); c.scale(a.dir, 1); c.strokeStyle = ink; c.lineWidth = 2; c.lineJoin = 'round';
      blob(c, '#ef4444', function () { rr(c, -24, -14, 34, 16, 3); }); blob(c, '#ef4444', function () { c.moveTo(10, -14); c.lineTo(20, -14); c.lineTo(26, -6); c.lineTo(26, 2); c.lineTo(10, 2); c.closePath(); });
      blob(c, '#bfdbfe', function () { c.moveTo(13, -12); c.lineTo(19, -12); c.lineTo(23, -6); c.lineTo(13, -6); c.closePath(); });
      c.strokeStyle = '#e2e8f0'; c.lineWidth = 2; c.beginPath(); c.moveTo(-22, -17); c.lineTo(6, -21); c.moveTo(-20, -16); c.lineTo(-20, -19.5); c.moveTo(-12, -17.5); c.lineTo(-12, -20.5); c.moveTo(-4, -18.6); c.lineTo(-4, -21.5); c.stroke(); c.strokeStyle = ink;
      dot(c, 23, -15, 2.4, Math.floor(now / 200) % 2 ? '#3b82f6' : '#ef4444');
      blob(c, '#334155', function () { c.arc(-15, 4, 4.2, 0, 6.283); }); blob(c, '#334155', function () { c.arc(16, 4, 4.2, 0, 6.283); });
      c.restore();
    }
    function drawHearts(c, now) {
      hearts = hearts.filter(function (h) { return now - h.t < 1500; });
      hearts.forEach(function (h) { var t = (now - h.t) / 1500, x = h.x + Math.sin(now / 200 + h.t) * 4, y = h.y - t * 34; c.save(); c.translate(x, y); c.scale(0.9, 0.9); c.globalAlpha = 1 - t; c.fillStyle = h.c; c.strokeStyle = INK(); c.lineWidth = 1; c.beginPath(); c.moveTo(0, 4); c.bezierCurveTo(-7, -1, -5, -7, 0, -3.5); c.bezierCurveTo(5, -7, 7, -1, 0, 4); c.fill(); c.stroke(); c.restore(); });
    }
    // ================= v17: weather that stays on, objects you can cut and smash, street art, a fuller city, gold everywhere =================
    var SPRINK = false, SUN = false, RAIN = false, WLV = 0, SNOWG = 0, rain = [], chunks = [], RAINBOW = 0, FLASH = 0, bolt = null, fireworks = [];
    var NAMES = ['Maya', 'Sam', 'Ana', 'Kofi', 'Mei', 'Ravi', 'Lena', 'Omar', 'Zoe', 'Diego', 'Aiko', 'Noah', 'Ines', 'Tariq', 'Ruth', 'Jun', 'Ada', 'Ezra', 'Nia', 'Luis'];
    var KNAME = { dino: 'T-REX' };
    function nameOf(a) { if (a.human) { if (!a.name) a.name = a.hero ? 'FRIEND' : pick(NAMES).toUpperCase(); return a.name; } return KNAME[a.kind] || a.kind.toUpperCase(); }
    function markEl() { ['water', 'wind', 'freeze', 'sun', 'rain'].forEach(function (id) { var b = g.querySelector('.g-tool[data-tool="' + id + '"]'); if (!b) return; var on = id === 'water' ? SPRINK : id === 'wind' ? !!WIND : id === 'freeze' ? !!FREEZE : id === 'sun' ? SUN : RAIN; b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); var w = g.querySelector('.g-cw.bl'); if (w) w.classList.toggle('on', SPRINK || !!WIND || !!FREEZE || SUN || RAIN); }
    function toggleWater() { SPRINK = !SPRINK; if (SPRINK) sprinkleT = performance.now(); markEl(); }
    function toggleWind() { if (WIND) WIND = 0; else { WIND = 1e15; windDir = Math.random() < 0.5 ? 1 : -1; } markEl(); }
    function toggleFreeze() { if (FREEZE) { FREEZE = 0; } else { SUN = false; freeze(); FREEZE = 1e15; } markEl(); }
    function toggleSun() { SUN = !SUN; if (SUN && FREEZE) FREEZE = 0; markEl(); }
    function toggleRain() { RAIN = !RAIN; markEl(); }
    function lightning() {
      var now = performance.now(), U = pick(units.filter(function (u) { return !u.dead; })); if (!U) return; var s = sphereScr(U);
      FLASH = now; bolt = { x: s.x, y: s.y - s.r, t: now, pts: [] }; var x = s.x + (Math.random() - 0.5) * 200, y = 0; while (y < s.y - s.r) { bolt.pts.push([x, y]); y += 20 + Math.random() * 30; x += (s.x - x) * 0.25 + (Math.random() - 0.5) * 40; } bolt.pts.push([s.x, s.y - s.r]);
      if (MODE !== 'kind') setTimeout(function () { ignite(U); }, 120); U.shiver = 1;
      all().forEach(function (a) { if (Math.abs(a.x - s.x) < 120 && grounded(a)) { a.state = 'fly'; a.vx = (a.x - s.x) * 3; a.vy = -380; a.py = a.y; } });
    }
    function rainbowNow() { RAINBOW = performance.now() + 9000; }
    function fireworksNow() { var now = performance.now(), C = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#facc15']; for (var k = 0; k < 9; k++) fireworks.push({ x: innerWidth * (0.1 + Math.random() * 0.8), y: innerHeight * (0.12 + Math.random() * 0.3), t: now + k * 450, c: pick(C) }); }
    function family() { var p1 = addAnimal('person'), p2 = addAnimal('person'), kid = addAnimal('person'); kid.look.h = 0.72; kid.look.kid = true; kid.look.beard = false; var pet = addAnimal(pick(['dog', 'cat', 'bunny'])); [p1, p2, kid, pet].forEach(function (a) { a.x = p1.x + (Math.random() - 0.5) * 60; }); }
    function groupPhoto() { var now = performance.now(), R = rowInfo(), A = all().filter(function (a) { return a.state !== 'ride' && a.state !== 'kart'; }), W = innerWidth; A.forEach(function (a, i) { var x = W * 0.1 + (W * 0.8) * (i + 0.5) / A.length; a.photo = now + 4000; jumpTo(a, x, R[R.length - 1].top, 'row', R.length - 1, 900 + Math.random() * 400); }); setTimeout(function () { FLASH = performance.now(); }, 2300); }
    function wand(x, y, now) {
      var ag = agentAt(x, y), U = sphereAt(x, y); toolFx.push({ k: 'wand', x: x, y: y, t: now });
      for (var q = 0; q < 14; q++) chunks.push({ x: x, y: y, vx: (Math.random() - 0.5) * 300, vy: -100 - Math.random() * 250, r: 2.5, c: pick(['#facc15', '#f472b6', '#a78bfa', '#22d3ee']), life: 1, star: true });
      if (ag && !ag.pet && !ag.hero) { if (ag.human) { ag.human = false; ag.kind = pick(KINDS); ag.sc = KSC[ag.kind] || 1.4; } else { var i = KINDS.indexOf(ag.kind); ag.kind = KINDS[(i + 1 + Math.floor(Math.random() * 5)) % KINDS.length]; ag.sc = KSC[ag.kind] || 1.4; } }
      else if (U) { var s = sphereScr(U), a = addAnimal(); a.x = s.x; a.y = s.y - s.r; a.vy = -500; a.vx = (Math.random() - 0.5) * 300; }
    }
    // a hit on an object: the sword cuts it in half, the hammer smashes it (it grows back)
    function cutObj(U, ang) { var now = performance.now(); if (U.cut && now - U.cut.t < 5200) return; U.cut = { t: now, a: ang }; }
    function smashObj(U) {
      var now = performance.now(); if (U.smash && now - U.smash < 4800) return; U.smash = now; U.cut = null; var s = sphereScr(U), col = WORLD === 'space' ? ['#d6d3d1', '#93c5fd', '#fdba74', '#a8a29e'] : WORLD === 'cave' ? ['#facc15', '#fde047', '#f59e0b', '#a5f3fc'] : WORLD === 'jungle' ? ['#22c55e', '#4ade80', '#a16207'] : ['#94a3b8', '#fca5a5', '#93c5fd', '#fde68a'];
      for (var q = 0; q < 26; q++) { var an = Math.random() * 6.28, sp = 200 + Math.random() * 420; chunks.push({ x: s.x + Math.cos(an) * s.r * 0.4, y: s.y + Math.sin(an) * s.r * 0.4, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - 200, r: 3 + Math.random() * 6, c: pick(col), life: 2.2, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 12, poly: true }); }
      all().forEach(function (a) { if (a.state === 'onSphere' && a.U === U) { a.state = 'fly'; a.vx = (Math.random() - 0.5) * 500; a.vy = -500; } });
    }
    function chunkStep(dt) { var H = innerHeight; chunks.forEach(function (p) { p.vy += (p.star ? 300 : 900) * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; if (p.rot != null) p.rot += p.vr * dt; if (p.gold && p.y > p.floor) { p.y = p.floor; p.vy *= -0.35; p.vx *= 0.6; } }); chunks = chunks.filter(function (p) { return p.life > 0 && p.y < H + 20; }); }
    function goldSplash(x, y, n) { for (var q = 0; q < n; q++) chunks.push({ x: x, y: y, vx: (Math.random() - 0.5) * 320, vy: -200 - Math.random() * 300, r: 3 + Math.random() * 1.5, c: Math.random() < 0.8 ? '#facc15' : pick(['#a5f3fc', '#f472b6', '#86efac']), life: 1.8, gold: true, floor: y + 4 + Math.random() * 6 }); }
    // weather each frame
    function weatherStep(now, dt) {
      var W = innerWidth, H = innerHeight;
      if (SPRINK) { WLV = Math.min(H * 0.72, WLV + dt * 5); if (!sprinkleT || now - sprinkleT > 3000) sprinkleT = now - 100; } else WLV = Math.max(0, WLV - dt * (SUN ? 60 : 22));
      if (FREEZE) SNOWG = Math.min(H * 0.42, SNOWG + dt * 3.2); else SNOWG = Math.max(0, SNOWG - dt * (SUN ? 14 : 4));
      if (RAIN) { for (var k = 0; k < 6; k++) if (rain.length < 500) rain.push({ x: Math.random() * (W + 200) - 100, y: -10, vy: 700 + Math.random() * 300 }); if (Math.random() < dt * 0.6) units.forEach(function (U) { if (U.burn && Math.random() < 0.3) douse(U); }); all().forEach(function (a) { if (Math.random() < dt * 0.4) a.wet = now; }); }
      rain.forEach(function (d) { d.y += d.vy * dt; d.x += (WIND ? windDir * 160 : 40) * dt; if (d.y > H - Math.max(WLV, SNOWG)) { d.dead = true; if (Math.random() < 0.2) splash(d.x, d.y, 1); } });
      rain = rain.filter(function (d) { return !d.dead; });
      if (SUN && RAIN && !RAINBOW) RAINBOW = now + 1e9; if (!(SUN && RAIN) && RAINBOW > now + 1e8) RAINBOW = 0;
      if (SUN) all().forEach(function (a) { if (a.wet && Math.random() < dt) a.wet = 0; });
      // the water rises: those below the surface float up and paddle
      if (WLV > 4) { var surf = H - WLV; all().forEach(function (a) { if (a.y > surf + 6 && (grounded(a) || a.state === 'fly')) { if (Math.random() < dt * 0.8) drops.push({ x: a.x, y: a.y - 20, vx: 0, vy: -40, life: 0.8, r: 1.6, sp: 1, bub: true }); } }); }
      fireworks = fireworks.filter(function (f) { return now - f.t < 1800; });
      if (RAINBOW && now > RAINBOW) RAINBOW = 0;
      chunkStep(dt);
    }
    function drawWeatherBack(c, now, W, H) { // drawn behind the words: sun, rainbow, fireworks
      if (SUN) { var sx = W - 110, sy = 95; c.save(); c.translate(sx, sy); c.rotate(now / 4000); c.strokeStyle = '#f59e0b'; c.lineWidth = 3; for (var k = 0; k < 12; k++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(0, 38); c.lineTo(0, 52 + Math.sin(now / 300 + k) * 5); c.stroke(); } c.restore(); var gs = c.createRadialGradient(sx, sy, 0, sx, sy, 120); gs.addColorStop(0, 'rgba(253,224,71,.45)'); gs.addColorStop(1, 'rgba(253,224,71,0)'); c.fillStyle = gs; c.beginPath(); c.arc(sx, sy, 120, 0, 6.283); c.fill(); c.fillStyle = '#fde047'; c.strokeStyle = '#f59e0b'; c.lineWidth = 3; c.beginPath(); c.arc(sx, sy, 30, 0, 6.283); c.fill(); c.stroke(); }
      if (RAINBOW) { var RC = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#6366f1', '#a855f7']; c.save(); c.globalAlpha = 0.45; c.lineWidth = 9; RC.forEach(function (col, k) { c.strokeStyle = col; c.beginPath(); c.arc(W / 2, H * 0.95, W * 0.48 - k * 9, Math.PI, 2 * Math.PI); c.stroke(); }); c.restore(); }
      fireworks.forEach(function (f) { var t = (now - f.t) / 1800; if (t < 0) return; if (t < 0.25) { c.fillStyle = f.c; c.beginPath(); c.arc(f.x, f.y + (1 - t / 0.25) * 200, 2.5, 0, 6.283); c.fill(); return; } var u = (t - 0.25) / 0.75; c.fillStyle = f.c; c.globalAlpha = 1 - u; for (var k = 0; k < 18; k++) { var an = k / 18 * 6.283, r = u * 80; c.beginPath(); c.arc(f.x + Math.cos(an) * r, f.y + Math.sin(an) * r + u * u * 30, 2.2, 0, 6.283); c.fill(); } c.globalAlpha = 1; });
    }
    function drawWeatherFront(c, now, W, H) { // drawn above everyone: rain, rising water, snowdrifts, lightning, flashes, chunks
      if (rain.length) { c.strokeStyle = 'rgba(37,99,235,.55)'; c.lineWidth = 1.4; c.beginPath(); rain.forEach(function (d) { c.moveTo(d.x, d.y); c.lineTo(d.x - (WIND ? windDir * 4 : 1.5), d.y - 14); }); c.stroke(); }
      if (SNOWG > 1) { c.fillStyle = '#fff'; c.strokeStyle = 'rgba(148,163,184,.8)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, H); for (var x = 0; x <= W; x += 12) c.lineTo(x, H - snowH(x) - Math.sin(x * 0.07) * 3); c.lineTo(W, H); c.closePath(); c.fill(); c.stroke(); }
      if (WLV > 1) { var sy = H - WLV, gw = c.createLinearGradient(0, sy, 0, H); gw.addColorStop(0, 'rgba(96,165,250,.32)'); gw.addColorStop(1, 'rgba(30,64,175,.42)'); c.fillStyle = gw; c.beginPath(); c.moveTo(0, H); for (var x2 = 0; x2 <= W + 20; x2 += 20) c.lineTo(x2, sy + Math.sin(x2 / 45 + now / 400) * 4 + Math.sin(x2 / 17 - now / 260) * 1.5); c.lineTo(W, H); c.closePath(); c.fill(); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.beginPath(); for (var x3 = 0; x3 <= W + 20; x3 += 20) { var yy = sy + Math.sin(x3 / 45 + now / 400) * 4 + Math.sin(x3 / 17 - now / 260) * 1.5; if (x3) c.lineTo(x3, yy); else c.moveTo(x3, yy); } c.stroke();
        for (var f = 0; f < 4; f++) { var fx2 = ((now / (40 + f * 9)) + f * 300) % (W + 80) - 40, fy = H - WLV * (0.3 + f * 0.15); if (fy > sy + 15) { c.save(); c.translate(fx2, fy); c.fillStyle = ['#fb923c', '#facc15', '#f472b6', '#22d3ee'][f]; c.strokeStyle = INK(); c.lineWidth = 1.2; c.beginPath(); c.ellipse(0, 0, 8, 4.5, 0, 0, 6.283); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-7, 0); c.lineTo(-13, -4); c.lineTo(-13, 4); c.closePath(); c.fill(); c.stroke(); dot(c, 4, -1, 0.8, '#0f172a'); c.restore(); } } }
      chunks.forEach(function (p) { c.save(); c.translate(p.x, p.y); c.globalAlpha = Math.min(1, p.life * 2); c.fillStyle = p.c; c.strokeStyle = INK(); c.lineWidth = 1; if (p.poly) { c.rotate(p.rot); c.beginPath(); c.moveTo(-p.r, -p.r * 0.6); c.lineTo(p.r * 0.8, -p.r); c.lineTo(p.r, p.r * 0.7); c.lineTo(-p.r * 0.5, p.r); c.closePath(); c.fill(); c.stroke(); } else if (p.star) { c.beginPath(); for (var q = 0; q < 10; q++) { var rr2 = q % 2 ? p.r * 0.45 : p.r * 1.4, an = q / 10 * 6.283; c.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } c.closePath(); c.fill(); } else { c.beginPath(); c.ellipse(0, 0, p.r, p.r * 0.7, 0, 0, 6.283); c.fill(); c.stroke(); } c.restore(); });
      if (bolt && now - bolt.t < 350) { c.strokeStyle = '#fef9c3'; c.lineWidth = 5; c.shadowColor = '#fde047'; c.shadowBlur = 16; c.beginPath(); bolt.pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.shadowBlur = 0; c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke(); }
      if (FLASH && now - FLASH < 220) { c.fillStyle = 'rgba(255,255,255,' + (0.7 * (1 - (now - FLASH) / 220)).toFixed(2) + ')'; c.fillRect(0, 0, W, H); }
    }
    // graffiti: real street art (a name in bubble letters, a self-portrait, or someone else's face with their name, to frame them)
    function makeGraf(a) {
      var t = pick(['tag', 'tag', 'self', 'frame']), others = all().filter(function (o) { return o !== a; }), o = pick(others) || a;
      var C = [['#ec4899', '#facc15'], ['#22c55e', '#0ea5e9'], ['#a855f7', '#f97316'], ['#ef4444', '#fde047'], ['#0ea5e9', '#f472b6']], cc = pick(C);
      if (t === 'tag') return { t: 'tag', text: nameOf(a), c: cc, rot: (Math.random() - 0.5) * 0.3 };
      var who = t === 'self' ? a : o;
      return { t: t, text: t === 'frame' ? nameOf(o) + ' WUZ HERE' : nameOf(a), c: cc, rot: (Math.random() - 0.5) * 0.2, who: { kind: who.kind, human: who.human, look: who.look ? JSON.parse(JSON.stringify(who.look)) : null } };
    }
    function drawGraf(c, U, k) {
      if (!U.graf || !U.graf.length || k < 0.5) return; var s = sphereScr(U), now = performance.now();
      U.graf.forEach(function (gf, n) {
        if (!gf.t) return; var cx = s.x, cy = s.y - s.r * 0.15 + (n % 2) * s.r * 0.55 - s.r * 0.1;
        c.save(); c.translate(cx, cy); c.rotate(gf.rot || 0);
        if (gf.who) { var halo = c.createRadialGradient(0, -8, 2, 0, -8, 26); halo.addColorStop(0, gf.c[1]); halo.addColorStop(1, 'rgba(255,255,255,0)'); c.globalAlpha = 0.6; c.fillStyle = halo; c.beginPath(); c.arc(0, -8, 26, 0, 6.283); c.fill(); c.globalAlpha = 1;
          var fake = { kind: gf.who.kind, human: gf.who.human, look: gf.who.look, x: 0, y: 6, dir: 1, ph: 0, sc: 0.8, state: 'walk', moving: false, seed: 1 }; c.save(); c.scale(0.9, 0.9); if (fake.human) drawPerson(c, fake, now); else drawCrit(c, fake, now); c.restore(); }
        var fs = Math.max(10, Math.min(18, s.r * 0.32)), ty = gf.who ? 20 : 0; c.font = '900 ' + fs + 'px "Arial Black",Impact,system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
        var txt = gf.text.length > 14 ? gf.text.slice(0, 14) : gf.text, tw = c.measureText(txt).width; if (tw > s.r * 1.9) { c.scale(s.r * 1.9 / tw, s.r * 1.9 / tw); }
        c.lineWidth = 6; c.strokeStyle = '#0f172a'; c.strokeText(txt, 2, ty + 2); c.strokeText(txt, 0, ty);
        var gg = c.createLinearGradient(0, ty - fs / 2, 0, ty + fs / 2); gg.addColorStop(0, gf.c[0]); gg.addColorStop(1, gf.c[1]); c.fillStyle = gg; c.fillText(txt, 0, ty);
        c.lineWidth = 1.2; c.strokeStyle = '#fff'; c.strokeText(txt, -0.6, ty - 0.6);
        c.restore();
      });
    }
    // city: towers, apartments, houses, a playground, shops
    function drawCityObj(c, U, i, r, now) {
      var ink = INK(), lit = DARK(), H2 = 2 * r, type = i % 6, col = OBJC[(i * 3) % OBJC.length];
      function windows(x0, x1, y0, y1, gx, gy, ww, wh) { for (var yy = y0; yy < y1; yy += gy) for (var xx = x0; xx < x1; xx += gx) { c.fillStyle = lit ? ((xx * 7 + yy * 3 + i) % 5 > 1 ? '#fde68a' : '#475569') : '#f8fafc'; c.fillRect(xx, yy, ww, wh); c.strokeRect(xx, yy, ww, wh); } }
      if (type === 0 || type === 5) { var bw = r * 1.05; blob(c, col, function () { rr(c, -bw / 2, -H2, bw, H2, 3); }); windows(-bw / 2 + 7, bw / 2 - 6, -H2 + 8, -14, 11, 12, 6, 7); blob(c, '#94a3b8', function () { rr(c, -5, -12, 10, 12, 1.5); }); c.beginPath(); c.moveTo(0, -H2); c.lineTo(0, -H2 - 12); c.stroke(); dot(c, 0, -H2 - 13, 2, '#ef4444'); }
      else if (type === 1) { var aw = r * 1.3; blob(c, col, function () { rr(c, -aw / 2, -H2, aw, H2, 2); }); for (var fl = 0; fl < 4; fl++) { var y = -H2 + 8 + fl * (H2 - 20) / 4; c.fillStyle = lit ? '#fde68a' : '#f8fafc'; c.fillRect(-aw / 2 + 6, y, 9, 9); c.strokeRect(-aw / 2 + 6, y, 9, 9); c.fillRect(aw / 2 - 15, y, 9, 9); c.strokeRect(aw / 2 - 15, y, 9, 9); c.beginPath(); c.moveTo(-aw / 2 + 4, y + 12); c.lineTo(-aw / 2 + 17, y + 12); c.moveTo(aw / 2 - 17, y + 12); c.lineTo(aw / 2 - 4, y + 12); c.stroke(); dot(c, -aw / 2 + 10, y + 10, 2, '#4ade80'); } blob(c, '#a16207', function () { rr(c, -6, -13, 12, 13, 2); }); }
      else if (type === 2) { var hw = r * 1.25; blob(c, col, function () { rr(c, -hw / 2, -H2 * 0.58, hw, H2 * 0.58, 2); }); blob(c, '#b91c1c', function () { c.moveTo(-hw / 2 - 6, -H2 * 0.58); c.lineTo(0, -H2); c.lineTo(hw / 2 + 6, -H2 * 0.58); c.closePath(); }); blob(c, '#78350f', function () { rr(c, hw * 0.18, -H2 * 0.92, 7, 14, 1); }); blob(c, '#a16207', function () { rr(c, -5, -15, 10, 15, 2); }); dot(c, 3, -7, 1, '#facc15'); [-1, 1].forEach(function (sd) { c.fillStyle = lit ? '#fde68a' : '#e0f2fe'; c.fillRect(sd * hw * 0.27 - 6, -H2 * 0.45, 12, 11); c.strokeRect(sd * hw * 0.27 - 6, -H2 * 0.45, 12, 11); c.fillStyle = '#f472b6'; c.fillRect(sd * hw * 0.27 - 6, -H2 * 0.45, 3, 11); }); blob(c, '#22c55e', function () { c.ellipse(-hw / 2 - 4, -5, 8, 6, 0, 0, 6.283); }); }
      else if (type === 3) { var tw2 = r * 0.5; c.strokeStyle = ink; c.lineWidth = 3; c.beginPath(); c.moveTo(-tw2, 0); c.lineTo(-tw2, -H2 * 0.78); c.moveTo(tw2 * 0.2, 0); c.lineTo(tw2 * 0.2, -H2 * 0.78); c.stroke(); blob(c, '#60a5fa', function () { rr(c, -tw2 - 4, -H2 * 0.8, tw2 * 1.2 + 8, 6, 2); }); blob(c, '#ef4444', function () { c.moveTo(-tw2 - 6, -H2 * 0.8); c.lineTo(-tw2 * 0.4, -H2); c.lineTo(tw2 * 0.2 + 6, -H2 * 0.8); c.closePath(); }); tube(c, 1, 6, '#facc15', function () { c.moveTo(tw2 * 0.2, -H2 * 0.78); c.quadraticCurveTo(r * 0.8, -H2 * 0.5, r * 1.05, -2); }); c.lineWidth = 2; c.strokeStyle = ink; c.beginPath(); c.moveTo(-r * 1.1, 0); c.lineTo(-r * 0.95, -H2 * 0.55); c.lineTo(-r * 0.55, -H2 * 0.55); c.lineTo(-r * 0.4, 0); c.stroke(); var sw = Math.sin(now / 500 + i) * 0.35; c.save(); c.translate(-r * 0.75, -H2 * 0.55); c.rotate(sw); c.beginPath(); c.moveTo(-3, 0); c.lineTo(-3, H2 * 0.4); c.moveTo(3, 0); c.lineTo(3, H2 * 0.4); c.stroke(); blob(c, '#a78bfa', function () { rr(c, -6, H2 * 0.4, 12, 3, 1); }); c.restore(); }
      else { var sw2 = r * 1.2; blob(c, col, function () { rr(c, -sw2 / 2, -H2 * 0.75, sw2, H2 * 0.75, 2); }); windows(-sw2 / 2 + 6, sw2 / 2 - 6, -H2 * 0.72, -H2 * 0.42, 12, 12, 7, 7); for (var st = 0; st < 6; st++) { c.fillStyle = st % 2 ? '#fff' : '#ef4444'; c.beginPath(); c.moveTo(-sw2 / 2 - 3 + st * (sw2 + 6) / 6, -H2 * 0.38); c.lineTo(-sw2 / 2 - 3 + (st + 1) * (sw2 + 6) / 6, -H2 * 0.38); c.lineTo(-sw2 / 2 - 3 + (st + 1) * (sw2 + 6) / 6 - 2, -H2 * 0.3); c.lineTo(-sw2 / 2 - 3 + st * (sw2 + 6) / 6 - 2, -H2 * 0.3); c.closePath(); c.fill(); c.stroke(); } blob(c, '#e0f2fe', function () { rr(c, -sw2 / 2 + 6, -H2 * 0.27, sw2 - 12, H2 * 0.27 - 2, 2); }); blob(c, '#fde68a', function () { rr(c, -sw2 * 0.3, -H2 * 0.92, sw2 * 0.6, 12, 3); }); c.fillStyle = ink; c.font = '700 8px system-ui'; c.textAlign = 'center'; c.fillText(['CAFE', 'BOOKS', 'PIZZA', 'TOYS'][i % 4], 0, -H2 * 0.92 + 9); }
    }
    function winterGear(c, a, now) { // beanie and scarf while it snows
      var top = topOf(a), s = a.human ? a.sc : a.sc * 1.3, col = ['#ef4444', '#3b82f6', '#22c55e', '#a855f7', '#f59e0b'][(a.seed * 10 | 0) % 5];
      c.save(); c.strokeStyle = INK(); c.lineWidth = 1.2;
      if (a.human) { var hx = a.x, hy = a.y - top + 3 * s / 1.4; c.fillStyle = col; c.beginPath(); c.arc(hx, hy + 2, 4.8 * s / 1.4, Math.PI, 0); c.closePath(); c.fill(); c.stroke(); dot(c, hx, hy - 3 * s / 1.4, 2 * s / 1.4, '#fff'); var ny = a.y - top * 0.62; c.fillStyle = col; c.fillRect(a.x - 4 * s / 1.4, ny, 8 * s / 1.4, 2.6 * s / 1.4); c.strokeRect(a.x - 4 * s / 1.4, ny, 8 * s / 1.4, 2.6 * s / 1.4); c.fillRect(a.x - a.dir * 3, ny, 2.4, 7 * s / 1.4); }
      else { var nx = a.x + a.dir * 7 * s / 1.4, ny2 = a.y - top * 0.62; c.fillStyle = col; c.beginPath(); c.ellipse(nx, ny2, 3.5 * s / 1.4, 2.2 * s / 1.4, 0.6 * a.dir, 0, 6.283); c.fill(); c.stroke(); }
      c.restore();
    }
    function sunGear(c, a) { if (!a.human) return; var top = topOf(a), s = a.sc / 1.4, y = a.y - top + 6.3 * s * 1.4 / 1.4; c.fillStyle = '#0f172a'; c.fillRect(a.x - 4.4 * s * 1.4 / 1.4 + a.dir * 0.8, y - 1.2, 3.8 * s, 2.4 * s); c.fillRect(a.x + 0.6 * s + a.dir * 0.8, y - 1.2, 3.8 * s, 2.4 * s); }
    function umbrella(c, a, now) { if (!a.human) return; var top = topOf(a), x = a.x + a.dir * 4, y = a.y - top - 10, col = ['#ef4444', '#3b82f6', '#facc15', '#22c55e'][(a.seed * 10 | 0) % 4]; c.strokeStyle = INK(); c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x, a.y - top * 0.5); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(x, y, 14, Math.PI, 0); c.closePath(); c.fill(); c.stroke(); }
    // ================= v18: fights with naps, a hospital and one winner; deep snow with igloos and plows; team snowball fights; sports =================
    var TEAMC = ['#ef4444', '#3b82f6'], TEAMN = ['RED', 'BLUE'], igloos = [], plows = [], sbRound = 0, sbWin = null, fightWin = null, SPORT = null;
    function hospital() { var R = rowInfo(), W = innerWidth; return { x: W - 95, y: R[R.length - 1].top }; }
    function sendToHospital(a, now) {
      if (a.hosp) return; a.hosp = true; a.target = null; if (a.drg) { a.drg.rider = null; a.drg = null; }
      var H = hospital(), n = all().filter(function (o) { return o.hosp; }).length - 1; a.bed = n;
      var bx = H.x - 48 + (n % 4) * 32, by = H.y - 10 - Math.floor(n / 4) * 30; jumpTo(a, bx, by, 'hosp', { x: bx, y: by }, 1100); pows.push({ x: a.x, y: a.y - 20, t: now, c: '#fecaca' });
    }
    function fightOver(now) {
      FIGHT = 0; var H = hospital(), R = rowInfo();
      all().forEach(function (a, i) { a.target = null; a.dazed = 0; a.napT = 0; a.hits = 0; if (a.hosp) { a.hosp = false; a.relT = 0; setTimeout(function () { var nr = (Math.random() * R.length) | 0; jumpTo(a, a.x - 120 - Math.random() * 200, rowInfo()[nr].top, 'row', nr, 900); }, 400 + i * 120); } });
      var b = g.querySelector('.g-tool[data-tool="fight"]'); if (b) b.setAttribute('aria-pressed', 'false');
    }
    function fightJudge(now) {
      if (!FIGHT) return;
      if (fightWin) { if (now > fightWin.end) { fightWin = null; fightOver(now); } return; }
      var left = all().filter(function (a) { return !a.hosp && a.state !== 'ride' && a.state !== 'safe'; });
      if (left.length <= 1) { var w = left[0]; fightWin = { a: w, end: now + 6000 }; if (w) { w.winT = now; for (var k = 0; k < 6; k++) fireworks.push({ x: w.x + (Math.random() - 0.5) * 300, y: Math.max(60, w.y - 160 - Math.random() * 80), t: now + k * 300, c: pick(['#facc15', '#ef4444', '#22c55e', '#3b82f6']) }); } }
    }
    function drawHospital(c, now) {
      if (!FIGHT && !all().some(function (a) { return a.hosp; })) return;
      var H = hospital(), ink = INK(); c.save(); c.translate(H.x, H.y); c.strokeStyle = ink; c.lineWidth = 2; c.lineJoin = 'round';
      blob(c, '#ffffff', function () { rr(c, -70, -110, 140, 110, 4); }); blob(c, '#fecaca', function () { rr(c, -70, -122, 140, 14, 3); });
      blob(c, '#ef4444', function () { c.rect(-7, -104, 14, 32); }); blob(c, '#ef4444', function () { c.rect(-16, -95, 32, 14); });
      c.fillStyle = ink; c.font = '800 10px system-ui,sans-serif'; c.textAlign = 'center'; c.fillText('HOSPITAL', 0, -112);
      for (var fl = 0; fl < 2; fl++) for (var k = 0; k < 4; k++) { var bx = -48 + k * 32, by = -10 - fl * 30; blob(c, '#e0f2fe', function () { rr(c, bx - 13, by - 3, 26, 6, 2); }); }
      if (Math.floor(now / 400) % 2) dot(c, 58, -112, 4, '#ef4444'); else dot(c, 58, -112, 4, '#3b82f6');
      c.restore();
    }
    function snowballSides(now) { // everyone picks a side; forts on each side of every row
      var A = shuffle(all()); A.forEach(function (a, i) { a.sbTeam = i % 2; a.out = 0; a.fortX = innerWidth * (a.sbTeam ? 0.74 + Math.random() * 0.18 : 0.08 + Math.random() * 0.18); }); sbRound = now; sbWin = null;
    }
    function snowJudge(now) {
      if (!FREEZE) { if (sbRound) { sbRound = 0; all().forEach(function (a) { a.sbTeam = null; a.out = 0; }); } return; }
      if (!sbRound) snowballSides(now);
      all().forEach(function (a) { if (a.sbTeam == null) { a.sbTeam = Math.random() < 0.5 ? 0 : 1; a.fortX = innerWidth * (a.sbTeam ? 0.74 + Math.random() * 0.18 : 0.08 + Math.random() * 0.18); } });
      if (sbWin) { if (now > sbWin.end) snowballSides(now); return; }
      [0, 1].forEach(function (t) { var team = all().filter(function (a) { return a.sbTeam === t; }); if (team.length && team.every(function (a) { return a.out; })) { sbWin = { team: 1 - t, end: now + 4500 }; all().forEach(function (a) { if (a.sbTeam === 1 - t) a.winT = now; }); } });
    }
    function deepSnowStep(now, dt) {
      var W = innerWidth, H = innerHeight;
      var want = SNOWG > 26 ? Math.min(5, Math.floor(SNOWG / 26)) : 0;
      while (igloos.length < want) igloos.push({ x: W * (0.58 + Math.random() * 0.36), b: 0 });
      if (FREEZE && SNOWG > 40 && sleds < 3 && Math.random() < dt * 0.5) { var cand = all().filter(function (a) { return grounded(a) && !a.team && !a.hosp && a.state !== 'sport'; }); if (cand.length) { var sa = pick(cand); sleds++; sa.sl = { v: 0, until: now + 16000 }; jumpTo(sa, W * 0.03, H - snowH(W * 0.03), 'sled', null, 1000); } }
      igloos.forEach(function (ig) { ig.b = Math.min(1, ig.b + dt * 0.18); });
      if (!FREEZE && SNOWG < 20) igloos = igloos.filter(function (ig) { ig.b -= dt * 0.5; return ig.b > 0; });
      if (SNOWG > 40 && plows.length < 2) plows.push({ x: W + 60 + plows.length * 200, dir: plows.length ? -1 : 1, col: plows.length ? '#f59e0b' : '#facc15' });
      plows.forEach(function (p) { p.x += p.dir * 70 * dt; if (p.x > W + 80) p.dir = -1; if (p.x < W * 0.5) p.dir = 1; if (SNOWG > 30) SNOWG -= dt * 1.1; if (Math.random() < dt * 6) chunks.push({ x: p.x + p.dir * 30, y: H - SNOWG - 6, vx: p.dir * (80 + Math.random() * 120), vy: -150 - Math.random() * 150, r: 2 + Math.random() * 3, c: '#ffffff', life: 0.9 }); });
      if (!FREEZE && SNOWG < 25) plows = [];
      if (FREEZE) all().forEach(function (a) { if (!a.human || !grounded(a) || a.out) return; var sp = (rowSpans[a.row] || []).filter(function (s) { return a.x > s.x0 && a.x < s.x1; })[0]; if (sp && sp.it.snow > 1.2) { a.shovelT = now; sp.it.snow -= dt * 0.6; if (Math.random() < dt * 5) chunks.push({ x: a.x + a.dir * 8, y: a.y - 6, vx: a.dir * 120, vy: -180, r: 2, c: '#ffffff', life: 0.7 }); } });
    }
    function drawDeepSnow(c, now) {
      var W = innerWidth, H = innerHeight, ink = INK(), y0 = H - SNOWG; drawRamp(c);
      igloos.forEach(function (ig) { var r = 26 * ig.b; if (r < 2) return; c.save(); c.translate(ig.x, y0 + 2); c.strokeStyle = 'rgba(100,116,139,.9)'; c.lineWidth = 1.5; c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(0, 0, r, Math.PI, 0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); for (var k = 1; k < 3; k++) { c.moveTo(-r * Math.cos(Math.asin(k / 3)), -r * k / 3); c.lineTo(r * Math.cos(Math.asin(k / 3)), -r * k / 3); } c.stroke(); c.fillStyle = '#334155'; c.beginPath(); c.arc(r * 0.45, 0, r * 0.28, Math.PI, 0); c.fill(); c.restore(); });
      plows.forEach(function (p) { c.save(); c.translate(p.x, y0 - 2); c.scale(p.dir, 1); c.strokeStyle = ink; c.lineWidth = 2; blob(c, p.col, function () { rr(c, -22, -18, 34, 14, 3); }); blob(c, '#bfdbfe', function () { rr(c, -4, -26, 14, 9, 2); }); blob(c, '#94a3b8', function () { c.moveTo(14, -18); c.lineTo(28, -22); c.lineTo(28, -2); c.lineTo(14, -4); c.closePath(); }); blob(c, '#334155', function () { c.arc(-14, -3, 4.5, 0, 6.283); }); blob(c, '#334155', function () { c.arc(6, -3, 4.5, 0, 6.283); }); dot(c, -18, -21, 2.4, Math.floor(now / 250) % 2 ? '#f59e0b' : '#fde68a'); c.restore(); });
      if (FREEZE && sbRound) { var R = rowInfo(); R.forEach(function (row) { [0.29, 0.71].forEach(function (fx3) { var x = innerWidth * fx3; c.save(); c.translate(x, row.top); c.fillStyle = '#f8fafc'; c.strokeStyle = 'rgba(100,116,139,.8)'; c.lineWidth = 1.2; for (var b = 0; b < 3; b++) { c.beginPath(); rr(c, -16 + b * 11 - (b === 2 ? 0 : 0), -12, 11, 12, 2); c.fill(); c.stroke(); } c.beginPath(); rr(c, -11, -22, 11, 10, 2); c.fill(); c.stroke(); c.beginPath(); rr(c, 0, -22, 11, 10, 2); c.fill(); c.stroke(); c.restore(); }); }); }
      if (sbWin) { c.save(); c.font = '800 22px system-ui,sans-serif'; c.textAlign = 'center'; c.fillStyle = TEAMC[sbWin.team]; c.strokeStyle = '#fff'; c.lineWidth = 5; var tx = TEAMN[sbWin.team] + ' TEAM WINS THE SNOWBALL FIGHT'; c.strokeText(tx, innerWidth / 2, innerHeight * 0.5); c.fillText(tx, innerWidth / 2, innerHeight * 0.5); c.restore(); }
      if (fightWin && fightWin.a) { c.save(); c.font = '800 22px system-ui,sans-serif'; c.textAlign = 'center'; c.fillStyle = '#b45309'; c.strokeStyle = '#fff'; c.lineWidth = 5; var t2 = nameOf(fightWin.a) + ' WINS THE FIGHT'; c.strokeText(t2, innerWidth / 2, innerHeight * 0.5); c.fillText(t2, innerWidth / 2, innerHeight * 0.5); c.restore(); }
    }

    // ---- sports, seen from above (v19): a field between the top and bottom rows of names, real rules, every player as quick as its kind
    var ATH = { turtle: 0.35, penguin: 0.6, whale: 0.5, seal: 0.55, octopus: 0.6, crab: 0.7, elephant: 0.7, hippo: 0.7, rhino: 0.8, shark: 0.8, orangutan: 0.85, gorilla: 0.9, giraffe: 0.95, dino: 1, cat: 1.15, chimp: 1.1, bird: 1.2, dog: 1.25, bunny: 1.3, lion: 1.3, zebra: 1.3, cheetah: 1.6 };
    function ath(a) { if (a.human) { var L = a.look || {}; return L.chair ? 0.9 : L.old ? 0.7 : L.kid ? 0.95 : 1.05; } return ATH[a.kind] || 1; }
    var SPORTN = { sky: 'SKYBALL', soccer: 'SOCCER', football: 'FOOTBALL', basketball: 'BASKETBALL', ctf: 'CAPTURE THE FLAG', baseball: 'BASEBALL', hide: 'HIDE AND SEEK', gym: 'GYMNASTICS' };
    var SPORTSZ = { sky: [8, 14], soccer: [10, 12], football: [10, 14], basketball: [8, 10], ctf: [8, 14], baseball: [10, 14], hide: [6, 10], gym: [10, 16] };
    function field() { var R = rowInfo(), W = innerWidth, sx0 = W * 0.06, sx1 = W * 0.94, sy0 = Math.max(60, R[0].top - 14), sy1 = Math.min(innerHeight - 50, R[R.length - 1].top + 26); if (SPORT && SPORT.vert) { var x0 = sy0, x1 = sy1, y0 = W - sx1, y1 = W - sx0; return { x0: x0, x1: x1, y0: y0, y1: y1, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; } return { x0: sx0, x1: sx1, y0: sy0, y1: sy1, w: sx1 - sx0, h: sy1 - sy0, cx: (sx0 + sx1) / 2, cy: (sy0 + sy1) / 2 }; }
    function spSwap(S, toV) { if (!S || !S.vert || !!S._v === toV) return; S._v = toV; var W = innerWidth; S.players.forEach(function (p) { var x = p.x, y = p.y; if (toV) { p.x = y; p.y = W - x; } else { p.x = W - y; p.y = x; } if (p.tx != null) { var tx = p.tx, ty = p.ty; if (toV) { p.tx = ty; p.ty = W - tx; } else { p.tx = W - ty; p.ty = tx; } } }); }
    function spTx(c) { if (SPORT && SPORT.vert) c.transform(0, 1, -1, 0, innerWidth, 0); }
    function D(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
    function near(list, p) { var b = null, bd = 1e9; (list || []).forEach(function (a) { if (a === p || a.state !== 'sport') return; var d = D(a, p); if (d < bd) { bd = d; b = a; } }); return b; }
    function say(t) { if (!SPORT) return; SPORT.msg = t; SPORT.msgT = performance.now(); }
    function go(a, x, y, k) { a.tx = x; a.ty = y; a.spk = k || 1; }
    function setSport(t) {
      var on = SPORT && SPORT.t === t; endSport(); if (on) return;
      if (FIGHT) toggleFight();
      var Z = SPORTSZ[t], team = t !== 'hide' && t !== 'gym';
      var P = shuffle(all().filter(function (a) { return ['ride', 'kart', 'safe', 'hospbed', 'balloon', 'grab'].indexOf(a.state) < 0 && !a.hosp && !a.saved; }));
      while (P.length < Z[0]) P.push(addAnimal(Math.random() < 0.4 ? 'person' : null));
      P = P.slice(0, Z[1]); if (team && P.length % 2) P.push(addAnimal(Math.random() < 0.4 ? 'person' : null));
      P = P.filter(function (a) { return a.state !== 'kart'; });
      if (t === 'gym' && !P.some(function (a) { return a.kind === 'dino'; })) P.push(addAnimal('dino'));
      var S = SPORT = { vert: innerHeight > innerWidth && t !== 'gym', t: t, score: [0, 0], players: P, teams: [[], []], roles: [], ball: { x: 0, y: 0, z: 0, vx: 0, vy: 0, held: null, fl: null }, msg: '', msgT: 0, info: SPORTN[t], phase: 'enter', pt: performance.now(), first: 'play' };
      if (team) { P.slice().sort(function (p, q) { return ath(q) - ath(p); }).forEach(function (a, i) { var tm = (i % 4 === 0 || i % 4 === 3) ? 0 : 1; a.team = tm; S.teams[tm].push(a); }); }
      P.forEach(function (a) { if (a.drg) { a.drg.rider = null; a.drg = null; } a.sc0 = a.sc; a.sc = a.sc * 0.8; a.z = 0; a.flip = 0; a.hid = false; a.anim = false; a.tx = null; a.goX = null; a.chase = null; a.napT = 0; a.out = false; a.face = 0; a.pos = null; });
      spSwap(S, true); var F = field(); S.ball.x = F.cx; S.ball.y = F.cy; INIT[t](S, F); P.forEach(function (a) { if (a.tx == null) { a.tx = F.cx; a.ty = F.cy; } }); spSwap(S, false);
      P.forEach(function (a) { jumpTo(a, a.tx, a.ty, 'sport', null, 650 + Math.random() * 500); });
      markSports(); say(SPORTN[t]);
    }
    function endSport() {
      if (!SPORT) return; spSwap(SPORT, false); var R = rowInfo();
      SPORT.players.forEach(function (a) { a.team = null; a.pos = null; a.tx = null; a.z = 0; a.flip = 0; a.hid = false; a.anim = false; a.face = 0; a.route = null; a.run = false; a.fly = false; a.mount = false; if (a.sc0) { a.sc = a.sc0; a.sc0 = null; } if (a.state === 'sport' || (a.state === 'jump' && a.j && a.j.kind === 'sport')) { var ri = (Math.random() * R.length) | 0; jumpTo(a, Math.max(30, Math.min(innerWidth - 30, a.x)), R[ri].top, 'row', ri, 700); } });
      SPORT = null; markSports();
    }
    function markSports() { ['soccer', 'football', 'basketball', 'baseball', 'ctf', 'hide', 'gym', 'sky'].forEach(function (t) { var b = g.querySelector('.g-tool[data-tool="s-' + t + '"]'); if (b) b.setAttribute('aria-pressed', SPORT && SPORT.t === t ? 'true' : 'false'); }); }
    function ballMove(B, now, dt) {
      if (B.fl) { var f = B.fl, u = Math.min(1, (now - f.t0) / f.dur); B.x = f.x0 + (f.x1 - f.x0) * u; B.y = f.y0 + (f.y1 - f.y0) * u; B.z = f.z0 + (f.z1 - f.z0) * u + Math.sin(u * Math.PI) * f.pk; if (u >= 1) { B.fl = null; if (f.cb) f.cb(); } return; }
      if (B.held) { var h = B.held; B.x = h.x + h.dir * 6; B.y = h.y + 1; B.z = B.hz != null ? B.hz : 6; B.hz = null; return; }
      B.x += B.vx * dt; B.y += B.vy * dt; var fr = Math.pow(0.3, dt); B.vx *= fr; B.vy *= fr; B.z = Math.max(0, B.z - 80 * dt);
    }
    function throwB(B, x1, y1, dur, pk, cb, z1) { B.fl = { x0: B.x, y0: B.y, z0: B.z || 0, x1: x1, y1: y1, z1: z1 || 0, t0: performance.now(), dur: dur, pk: pk, cb: cb }; B.held = null; B.hz = null; }
    function loose(S, list, now, r) { var B = S.ball; if (B.held || B.fl || B.z > 12) return null; var b = null, bd = r || 9; list.forEach(function (a) { if (a.state !== 'sport' || (a.noT && now < a.noT) || (a.down && now < a.down)) return; var d = D(a, B); if (d < bd) { bd = d; b = a; } }); if (b) { B.held = b; B.vx = B.vy = 0; } return b; }
    function sportStep(now, dt) {
      var S = SPORT; if (!S) return;
      S.players = S.players.filter(function (a) { return a === fig || a === dog || crit.indexOf(a) >= 0; });
      S.teams = S.teams.map(function (tm) { return tm.filter(function (a) { return S.players.indexOf(a) >= 0; }); });
      var team = S.t !== 'hide' && S.t !== 'gym';
      if (S.players.length < 2 || (team && (!S.teams[0].length || !S.teams[1].length))) { endSport(); return; }
      S.players.forEach(function (a) { if (a.state !== 'sport' && grounded(a) && !bh) jumpTo(a, a.tx != null ? a.tx : innerWidth / 2, a.ty != null ? a.ty : innerHeight / 2, 'sport', null, 600); });
      spSwap(S, true); var F = field();
      if (S.phase === 'enter') { if (now - S.pt > 1400) { S.phase = S.first; S.pt = now; } }
      else STEP[S.t](S, F, now, dt);
      if (!SPORT) return;
      S.players.forEach(function (a) { if (a.state === 'sport') moveP(a, F, now, dt); });
      ballMove(S.ball, now, dt);
      if (S.vert) { spSwap(S, false); S.players.forEach(function (a) { if (a.state === 'sport' && a.tx != null && Math.abs(a.tx - a.x) > 2) a.dir = a.tx > a.x ? 1 : -1; }); }
    }

    // soccer: a keeper, defenders, midfield and forwards; kickoffs, dribbles, passes, tackles, shots, saves, throw-ins, goal kicks
    function scX(F, t, u) { return t ? F.x1 - u * F.w : F.x0 + u * F.w; }
    function soccerInit(S, F) {
      [0, 1].forEach(function (t) {
        var tm = S.teams[t].slice().sort(function (p, q) { return ath(p) - ath(q); });
        tm[0].pos = 'GK'; tm[0].home = { u: 0.03, v: 0.5 };
        var rest = tm.slice(1), m = rest.length, nd = Math.ceil(m / 3), nf = Math.floor(m / 3), nm = m - nd - nf;
        rest.forEach(function (a, i) { var line = i < nd ? 0 : i < nd + nm ? 1 : 2, k = line === 0 ? i : line === 1 ? i - nd : i - nd - nm, c = [nd, nm, nf][line]; a.pos = ['DF', 'MF', 'FW'][line]; a.home = { u: [0.17, 0.32, 0.45][line], v: c === 1 ? [0.5, 0.3, 0.68][line] : (k + 1) / (c + 1) }; });
      });
      S.kickT = Math.random() < 0.5 ? 0 : 1; S.first = 'kick'; soccerLine(S, F);
    }
    function soccerLine(S, F) {
      var B = S.ball; B.held = null; B.fl = null; B.x = F.cx; B.y = F.cy; B.z = 0; B.vx = B.vy = 0;
      S.players.forEach(function (a) { a.z = 0; a.recv = 0; go(a, scX(F, a.team, a.home.u), F.y0 + a.home.v * F.h); a.face = a.team ? -1 : 1; });
      var kt = S.teams[S.kickT]; S.taker = kt.filter(function (a) { return a.pos === 'FW'; })[0] || kt.filter(function (a) { return a.pos !== 'GK'; })[0] || kt[0];
      go(S.taker, F.cx + (S.kickT ? 7 : -7), F.cy); S.phase = 'kick'; S.pt = performance.now(); S.info = 'KICKOFF · ' + TEAMN[S.kickT];
    }
    function soccerStep(S, F, now, dt) {
      var B = S.ball, mouth = F.h * 0.14;
      if (S.phase === 'kick') { if (now - S.pt > 1600 && D(S.taker, B) < 14) { B.held = S.taker; S.last = S.kickT; S.phase = 'play'; S.taker.dec = now + 200; S.info = SPORTN.soccer; } return; }
      if (S.phase === 'goal') { S.teams[S.scorer].forEach(function (a) { a.z = Math.abs(Math.sin(now / 170 + a.seed)) * 7; }); if (now - S.pt > 2600) soccerLine(S, F); return; }
      if (S.phase === 'restart') { var tk = S.taker; go(tk, B.x, B.y, 1.1); if (D(tk, B) < 9 && now - S.pt > 900) { B.held = tk; S.phase = 'play'; tk.dec = 0; S.last = tk.team; } }
      if (S.phase === 'play' && !B.held) {
        if (B.x < F.x0 || B.x > F.x1) {
          var right = B.x > F.x1; B.fl = null;
          if (Math.abs(B.y - F.cy) < mouth) { var sc = right ? 0 : 1; S.score[sc]++; S.scorer = sc; S.kickT = 1 - sc; S.phase = 'goal'; S.pt = now; B.vx = B.vy = 0; B.x = right ? F.x1 + 8 : F.x0 - 8; say('GOAL! ' + TEAMN[sc]); return; }
          var dt0 = right ? 1 : 0, gk = S.teams[dt0].filter(function (a) { return a.pos === 'GK'; })[0] || S.teams[dt0][0];
          B.x = right ? F.x1 - F.w * 0.05 : F.x0 + F.w * 0.05; B.y = F.cy + (Math.random() - 0.5) * mouth; B.z = 0; B.vx = B.vy = 0; S.taker = gk; S.phase = 'restart'; S.pt = now; say('GOAL KICK'); return;
        }
        if (B.y < F.y0 || B.y > F.y1) { var tt = 1 - (S.last || 0); B.fl = null; B.y = Math.max(F.y0, Math.min(F.y1, B.y)); B.x = Math.max(F.x0 + 10, Math.min(F.x1 - 10, B.x)); B.z = 0; B.vx = B.vy = 0; S.taker = near(S.teams[tt].filter(function (a) { return a.pos !== 'GK'; }), B) || S.teams[tt][0]; S.phase = 'restart'; S.pt = now; say('THROW-IN ' + TEAMN[tt]); return; }
        if (!B.fl) { var got = loose(S, S.players, now, 9); if (got) { S.last = got.team; got.dec = now + 250; } }
      }
      var H = B.held; if (H) S.last = H.team;
      [0, 1].forEach(function (t) {
        var tm = S.teams[t], d = t ? -1 : 1, have = H && H.team === t, outf = tm.filter(function (a) { return a.pos !== 'GK'; });
        var chaser = have || (S.phase === 'restart') ? null : near(outf, H || B), bu = t ? (F.x1 - B.x) / F.w : (B.x - F.x0) / F.w;
        tm.forEach(function (a) {
          if (a.state !== 'sport' || (S.phase === 'restart' && a === S.taker)) return;
          if (a === H) { soccerCarry(S, F, a, now); return; }
          if (a.recv && now < a.recv) return;
          if (a.pos === 'GK') { var gx = scX(F, t, 0.03), danger = !H && !B.fl && Math.abs(B.x - gx) < F.w * 0.13 && Math.abs(B.y - F.cy) < F.h * 0.35; if (danger) go(a, B.x, B.y, 1.1); else go(a, gx + d * (bu < 0.3 ? 12 : 0), F.cy + Math.max(-mouth, Math.min(mouth, (B.y - F.cy) * 0.6)), 1); return; }
          if (a === chaser) { var tg = H || B; go(a, tg.x, tg.y, 1.15); if (H && D(a, H) < 10 && now > (a.tk || 0)) { a.tk = now + 700; if (Math.random() < 0.4 * ath(a) / ath(H)) { B.held = a; H.noT = now + 900; H.down = now + 450; a.dec = now + 300; pows.push({ x: H.x, y: H.y - 12, t: now }); S.last = t; } } return; }
          var u = a.home.u + (bu - 0.5) * 0.55 + (have ? 0.14 : -0.03) + (a.pos === 'FW' && have ? 0.1 : 0), v = a.home.v + ((B.y - F.y0) / F.h - 0.5) * 0.3;
          u = Math.max(0.08, Math.min(0.93, u)); v = Math.max(0.06, Math.min(0.94, v));
          go(a, scX(F, t, u) + Math.sin(now / 900 + a.seed) * 6, F.y0 + v * F.h, 0.85);
        });
      });
    }
    function soccerCarry(S, F, a, now) {
      var B = S.ball, t = a.team, d = t ? -1 : 1, gx = t ? F.x0 : F.x1, opp = S.teams[1 - t], mates = S.teams[t];
      B.hz = 0;
      if (a.pos === 'GK') { go(a, scX(F, t, 0.06), F.cy, 0.8); if (now > (a.dec || 0)) { var fw = mates.filter(function (m) { return m !== a && m.state === 'sport' && m.pos !== 'DF'; }); if (fw.length) soccerPass(S, F, a, pick(fw), now); } return; }
      var o = near(opp, a), od = o ? D(o, a) : 999, ty = a.y + (F.cy - a.y) * 0.25 + (o && od < 50 ? (a.y > o.y ? 30 : -30) : 0);
      go(a, a.x + d * 60, Math.max(F.y0 + 8, Math.min(F.y1 - 8, ty)), 0.85);
      if (now < (a.dec || 0)) return; a.dec = now + 300 + Math.random() * 300;
      var dg = Math.hypot(gx - a.x, F.cy - a.y);
      if (dg < F.w * 0.25 && Math.random() < 0.55) { soccerShoot(S, F, a, now); return; }
      if ((od < 26 && Math.random() < 0.75) || Math.random() < 0.12) {
        var best = null, bs = -1e9; mates.forEach(function (m) { if (m === a || m.pos === 'GK' || m.state !== 'sport') return; var mo = near(opp, m), sep = mo ? D(mo, m) : 99, fwd = (m.x - a.x) * d, dist = D(m, a), sc = sep * 1.2 + fwd * 0.5 - Math.abs(dist - 120) * 0.3; if (sc > bs) { bs = sc; best = m; } });
        if (best) soccerPass(S, F, a, best, now);
      }
    }
    function soccerPass(S, F, a, m, now) {
      var B = S.ball, dist = D(a, m), dur = 250 + dist * 2.4, lx = m.x + ((m.tx != null ? m.tx : m.x) - m.x) * 0.3, ly = m.y + ((m.ty != null ? m.ty : m.y) - m.y) * 0.3, pk = dist > F.w * 0.3 ? 34 : 3;
      a.noT = now + 450; a.kickT = now; S.last = a.team; go(m, lx, ly, 1.1); m.recv = now + dur;
      throwB(B, lx, ly, dur, pk, function () {
        var t2 = performance.now(), o = near(S.teams[1 - a.team], B), od = o ? D(o, B) : 99, md = D(m, B);
        if (o && od < 13 && od < md && Math.random() < 0.6) { B.held = o; S.last = o.team; o.dec = t2 + 300; return; }
        if (md < 16 && m.state === 'sport') { B.held = m; m.dec = t2 + 250; return; }
        B.vx = (lx - a.x) / (dist || 1) * 60; B.vy = (ly - a.y) / (dist || 1) * 60;
      });
    }
    function soccerShoot(S, F, a, now) {
      var B = S.ball, t = a.team, mouth = F.h * 0.14, gx = t ? F.x0 - 10 : F.x1 + 10, ty = F.cy + (Math.random() * 2 - 1) * mouth * 0.95, dist = Math.hypot(gx - a.x, ty - a.y), dur = 200 + dist * 1.5;
      a.noT = now + 500; a.kickT = now; S.last = t; say('SHOT!');
      var gk = S.teams[1 - t].filter(function (k) { return k.pos === 'GK'; })[0];
      throwB(B, gx, ty, dur, 4 + Math.random() * 16, function () {
        if (gk && gk.state === 'sport' && Math.abs(gk.y - ty) < 20 + 10 * ath(gk) && Math.random() < 0.45 + (ath(gk) - 1) * 0.3) { B.x = gk.x; B.y = gk.y; B.held = gk; gk.z = 7; gk.dec = performance.now() + 900; S.last = gk.team; say('SAVE!'); setTimeout(function () { gk.z = 0; }, 300); }
      });
    }

    // football: coin toss, kickoff, downs and distance, runs, passes, sacks, punts, field goals, touchdowns
    function fbGeo(F) { var ez = F.w * 0.08, g0 = F.x0 + ez, g1 = F.x1 - ez; return { g0: g0, g1: g1, yd: (g1 - g0) / 100 }; }
    function fbX(F, y) { var G = fbGeo(F); return G.g0 + y * G.yd; }
    function fbY(F, x) { var G = fbGeo(F); return (x - G.g0) / G.yd; }
    function fbDir(t) { return t ? -1 : 1; }
    function fbInit(S, F) {
      [0, 1].forEach(function (t) {
        var tm = S.teams[t].slice().sort(function (p, q) { return ath(q) - ath(p); }), n = tm.length, R = { WR: [], OL: [] };
        R.RB = tm.shift(); R.WR.push(tm.shift()); if (n >= 6) R.WR.push(tm.shift());
        var hi = -1; tm.forEach(function (a, i) { if (hi < 0 && a.human) hi = i; }); R.QB = tm.splice(hi >= 0 ? hi : 0, 1)[0]; R.OL = tm;
        R.QB.pos = 'QB'; R.RB.pos = 'RB'; R.WR.forEach(function (a) { a.pos = 'WR'; }); R.OL.forEach(function (a) { a.pos = 'OL'; });
        S.roles[t] = R;
      });
      S.toss = { win: Math.random() < 0.5 ? 0 : 1 }; S.first = 'toss'; S.info = 'COIN TOSS';
      S.teams.forEach(function (tm, t) { tm.forEach(function (a, i) { if (a === S.roles[t].QB) go(a, F.cx + (t ? 16 : -16), F.cy); else go(a, F.cx + (t ? 1 : -1) * (46 + i * 16), F.y1 - 12); a.face = t ? -1 : 1; }); });
    }
    function fbInfo(S) { var o = S.off, ytg = o ? S.los : 100 - S.los, Y = Math.round(S.los), where = Y === 50 ? 'MIDFIELD' : Y < 50 ? TEAMN[0] + ' ' + Y : TEAMN[1] + ' ' + (100 - Y); return TEAMN[o] + ' BALL · ' + ['1ST', '2ND', '3RD', '4TH'][S.down - 1] + ' & ' + (S.togo >= ytg - 0.5 ? 'GOAL' : Math.max(1, Math.round(S.togo))) + ' · ' + where; }
    function fbCall(S) { var o = S.off, ytg = o ? S.los : 100 - S.los; if (S.down === 4) { if (ytg <= 37) return 'fg'; if (S.togo <= 2 && ytg < 55) return Math.random() < 0.6 ? 'run' : 'pass'; return 'punt'; } return Math.random() < (S.down === 3 && S.togo > 5 ? 0.8 : 0.5) ? 'pass' : 'run'; }
    function fbPick(S) { if (S.play === 'run') return S.togo <= 1 && Math.random() < 0.5 ? FBPLAYS.short[0] : pick(FBPLAYS.run); if (S.play === 'pass') return pick(FBPLAYS.pass); return null; }
    function fbReset(S) { S.players.forEach(function (a) { a.flip = 0; a.z = 0; a.down = 0; a.route = null; a.blk = null; a.blkBy = null; a.slow = 0; a.shed = 0; a.dec = 0; }); }
    function fbKoSet(S, F, now) {
      var k = S.kickBy, r = 1 - k, dk = fbDir(k), ks = k ? 100 - S.koY : S.koY, kx = fbX(F, ks), B = S.ball, yd = fbGeo(F).yd;
      fbReset(S); B.held = null; B.fl = null; B.x = kx; B.y = F.cy; B.z = 0; S.recv = r; S.los0 = null; S.car = null;
      S.kicker = S.roles[k].QB; S.teams[k].forEach(function (a, i) { if (a === S.kicker) go(a, kx - dk * yd * 8, F.cy - 6, 1); else go(a, kx - dk * 6, F.y0 + (i + 0.5) / S.teams[k].length * F.h, 1); a.face = dk; });
      S.ret = S.roles[r].RB; S.teams[r].forEach(function (a, i) { if (a === S.ret) go(a, fbX(F, r ? 95 : 5), F.cy, 1); else go(a, fbX(F, r ? 62 : 38), F.y0 + (i + 0.5) / S.teams[r].length * F.h, 1); a.face = -dk; });
      S.phase = 'koset'; S.pt = now; S.info = 'KICKOFF · ' + TEAMN[k] + ' KICKS';
    }
    function fbKick(S, F, now) {
      var k = S.kickBy, dk = fbDir(k), B = S.ball, land = fbY(F, B.x) + dk * (52 + Math.random() * 14) * (0.9 + 0.1 * Math.min(1.3, ath(S.kicker))), ly = F.cy + (Math.random() - 0.5) * F.h * 0.5;
      land = Math.max(-8, Math.min(108, land)); S.kicker.kickT = now; S.phase = 'kickair'; S.pt = now; S.air = { x: fbX(F, land), y: ly, land: land, kind: 'ko' };
      throwB(B, S.air.x, ly, 2100, 110, function () { fbCatchKick(S, F); });
    }
    function fbCover(S, F, now) {
      var A = S.air, rt = S.recv, kt = 1 - rt;
      S.teams[kt].forEach(function (a, i) { go(a, A.x + ((i % 5) - 2) * 9, A.y + ((i % 3) - 1) * 22, 1.05); });
      S.teams[rt].forEach(function (a) { if (a === S.ret) { go(a, A.x, A.y, 1.15); return; } var c = near(S.teams[kt], a); if (c) { go(a, c.x, c.y, 1); if (D(a, c) < 9) c.slow = now + 200; } });
    }
    function fbCatchKick(S, F) {
      var now = performance.now(), A = S.air, rt = S.recv, B = S.ball, ownEZ = rt ? A.land >= 100 : A.land <= 0;
      S.off = rt; S.fresh = true; S.los0 = null; S.car = null;
      if (ownEZ && (A.kind === 'punt' || Math.random() < 0.7)) { var tb = A.kind === 'punt' ? 20 : 25; fbDead(S, F, fbX(F, rt ? 100 - tb : tb), now, 'TOUCHBACK'); return; }
      if (A.kind === 'punt' && Math.random() < 0.3 && D(S.ret, B) < 22) { fbDead(S, F, B.x, now, 'FAIR CATCH'); return; }
      if (D(S.ret, B) < 22) { B.held = S.ret; S.car = S.ret; S.phase = 'live'; say(A.kind === 'punt' ? 'PUNT RETURN' : 'KICK RETURN'); }
      else { B.vx = B.vy = 0; S.phase = 'loose'; say('LOOSE BALL!'); }
    }
    function fbAlign(S, F) {
      var o = S.off, d = fbDir(o), R = S.roles[o], Df = S.roles[1 - o], lx = fbX(F, S.los), yd = fbGeo(F).yd, cy = F.cy, cl = function (x) { return Math.max(F.x0 + 4, Math.min(F.x1 - 4, x)); };
      var ly = function (k, n, gap) { return cy + (k - (n - 1) / 2) * gap; };
      R.OL.forEach(function (a, k) { go(a, lx - d * 5, ly(k, R.OL.length, 16)); a.face = d; });
      if (S.play === 'fg') { go(R.RB, cl(lx - d * yd * 7), cy); go(R.QB, cl(lx - d * yd * 9.5), cy - 10); }
      else if (S.play === 'punt') { go(R.QB, cl(lx - d * yd * 12), cy); go(R.RB, cl(lx - d * yd * 3), cy + 12); }
      else { go(R.QB, cl(lx - d * yd * 5), cy); go(R.RB, cl(lx - d * yd * 7), cy + 14); }
      R.QB.face = d; R.RB.face = d;
      R.WR.forEach(function (a, k) { go(a, lx - d * 6, k ? F.y1 - F.h * 0.1 : F.y0 + F.h * 0.1); a.face = d; });
      Df.OL.forEach(function (a, k) { go(a, lx + d * 7, ly(k, Df.OL.length, 16)); a.face = -d; });
      Df.WR.forEach(function (a, k) { var w = R.WR[k] || R.WR[0]; go(a, cl(lx + d * yd * 5), w ? w.ty : cy); a.face = -d; });
      go(Df.QB, cl(lx + d * yd * 5), cy); Df.QB.face = -d; go(Df.RB, cl(lx + d * yd * (S.play === 'punt' ? 40 : 13)), cy); Df.RB.face = -d;
    }
    function fbSet(S, F, now) {
      S.play = fbCall(S); S.call = fbPick(S); fbReset(S); fbAlign(S, F); var B = S.ball; B.x = fbX(F, S.los); B.y = F.cy; B.z = 0; B.held = null; B.fl = null; S.car = null;
      S.phase = 'set'; S.pt = now; S.info = fbInfo(S) + (S.play === 'punt' ? ' · PUNT' : S.play === 'fg' ? ' · FIELD GOAL TRY' : S.call ? ' · ' + S.call.n : '');
    }
    function fbRoute(F, a, d, yd, kind) {
      var x = a.tx != null ? a.tx : a.x, y = a.ty != null ? a.ty : a.y, side = y < F.cy ? 1 : -1;
      var R = { go: [[25, 0]], slant: [[3, 0], [14, side * F.h * 0.3]], out: [[9, 0], [10, -side * F.h * 0.22]], curl: [[11, 0], [9, side * 12]], post: [[10, 0], [26, F.cy - y]], flat: [[2, side * F.h * 0.3]], mesh: [[3, 0], [5, side * F.h * 0.45]], corner: [[10, 0], [17, -side * F.h * 0.25]], hitch: [[6, 0], [5, 0]], wheel: [[1, side * F.h * 0.25], [18, side * F.h * 0.28]], screen: [[-3, side * F.h * 0.2]] }[kind] || [[25, 0]];
      return R.map(function (p) { return { x: Math.max(F.x0 + 4, Math.min(F.x1 - 4, x + d * p[0] * yd)), y: Math.max(F.y0 + 8, Math.min(F.y1 - 8, y + p[1])) }; });
    }
    function fbSnap(S, F, now) {
      var o = S.off, R = S.roles[o], B = S.ball, d = fbDir(o), yd = fbGeo(F).yd, rcv = S.play === 'fg' ? R.RB : R.QB;
      S.los0 = S.los; S.phase = 'snap'; S.pt = now; S.kicked = false; S.blitz = null; S.gotSnap = 0; S.tgt = null;
      throwB(B, rcv.x, rcv.y, 320, 6, function () { if (S.phase === 'snap') { B.held = rcv; S.gotSnap = performance.now(); } });
      if (S.play === 'pass') { var C2 = S.call || FBPLAYS.pass[0]; R.WR.forEach(function (a, k) { a.route = fbRoute(F, a, d, yd, C2.w[k % 2]); }); if (C2.b) R.RB.route = fbRoute(F, R.RB, d, yd, C2.b); }
    }
    function fbDead(S, F, x, now, why) {
      var B = S.ball, raw = fbY(F, x), c = S.car, o = S.off;
      if (c) { var dc = fbDir(c.team); if ((dc > 0 && raw < 0) || (dc < 0 && raw > 100)) { S.score[1 - c.team] += 2; say('SAFETY! ' + TEAMN[1 - c.team] + ' +2'); S.kickBy = c.team; S.koY = 20; S.celeT = 1 - c.team; S.phase = 'cele'; S.pt = now; S.car = null; B.held = null; return; } }
      S.car = null; B.held = null; B.fl = null;
      var spot = Math.max(1, Math.min(99, raw)), ytg = o ? spot : 100 - spot;
      if (S.fresh || S.los0 == null) { S.fresh = false; S.los = spot; S.down = 1; S.togo = Math.min(10, ytg); say(why + ' · ' + TEAMN[o] + ' BALL'); }
      else {
        var gain = (spot - S.los0) * fbDir(o), gs = gain >= 0.5 ? ' +' + Math.round(gain) : gain <= -0.5 ? ' ' + Math.round(gain) : ' NO GAIN'; S.los = spot; S.togo -= gain;
        if (S.togo <= 0) { S.down = 1; S.togo = Math.min(10, ytg); say(why + gs + ' · FIRST DOWN!'); }
        else if (S.down >= 4) { S.off = 1 - o; S.down = 1; S.togo = Math.min(10, S.off ? spot : 100 - spot); say('TURNOVER ON DOWNS'); }
        else { S.down++; say(why + gs); }
      }
      S.los0 = null; B.x = fbX(F, S.los); B.y = F.cy; B.z = 0;
      S.players.forEach(function (a) { go(a, a.x, a.y, 0.5); });
      S.phase = 'dead'; S.pt = now;
    }
    function fbTD(S, F, t, now) { S.score[t] += 6; var pat = Math.random() < 0.94; if (pat) S.score[t] += 1; say('TOUCHDOWN ' + TEAMN[t] + '! ' + (pat ? '+7' : '+6 · EXTRA POINT MISSED')); S.kickBy = t; S.koY = 35; S.celeT = t; S.phase = 'cele'; S.pt = now; S.ball.held = null; S.car = null; S.los0 = null; }
    function fbLive(S, F, now) {
      var c = S.car; if (!c) return; var t = c.team, d = fbDir(t), opp = S.teams[1 - t], mates = S.teams[t], G = fbGeo(F);
      var th = near(opp.filter(function (a) { return (a.x - c.x) * d > -10 && !(a.slow && now < a.slow); }), c), ty = c.y;
      if (th && D(th, c) < 70) ty = c.y + (c.y > th.y ? 1 : -1) * 40;
      ty = Math.max(F.y0 + 14, Math.min(F.y1 - 14, ty)); if (c.route && c.route.length) { go(c, c.route[0].x, c.route[0].y, 1.05); if (D(c, c.route[0]) < 8) c.route.shift(); } else go(c, c.x + d * 80, ty, 1.05);
      if ((d > 0 && c.x > G.g1) || (d < 0 && c.x < G.g0)) { fbTD(S, F, t, now); return; }
      if (c.y < F.y0 - 2 || c.y > F.y1 + 2) { fbDead(S, F, c.x, now, 'OUT OF BOUNDS'); return; }
      mates.forEach(function (a) { if (a === c || a.state !== 'sport') return; var b = a.blk; if (!b || D(a, b) > 60) { b = a.blk = near(opp.filter(function (o) { return !o.blkBy || o.blkBy === a; }), c); if (b) b.blkBy = a; } if (b) { go(a, b.x - d * 4, b.y, 1.05); if (D(a, b) < 9) b.slow = now + 250; } else go(a, c.x - d * 20, c.y + (a.seed - 3) * 8, 0.9); });
      opp.forEach(function (a) {
        if (a.state !== 'sport') return; go(a, c.x + (c.tx - c.x) * 0.15, c.y + (c.ty - c.y) * 0.15, 1.1);
        if (SPORT && S.car === c && D(a, c) < 9 && now > (a.tk || 0) && !(a.down && now < a.down)) {
          a.tk = now + 600;
          if (Math.random() < 0.72 * Math.min(1.4, ath(a) / ath(c))) { c.down = now + 900; c.flip = d * 1.4; pows.push({ x: c.x, y: c.y - 10, t: now }); fbDead(S, F, c.x, now, 'TACKLED'); }
          else { a.down = now + 700; a.flip = -d * 1.4; say('BROKEN TACKLE!'); (function (b) { setTimeout(function () { b.flip = 0; }, 700); })(a); }
        }
      });
    }
    function fbThrow(S, F, q, r, now) {
      var B = S.ball, dist = D(q, r), dur = 380 + dist * 1.6, wx = r.tx != null ? r.tx : r.x, wy = r.ty != null ? r.ty : r.y, l = Math.hypot(wx - r.x, wy - r.y) || 1, run = Math.min(l, F.w / 10 * ath(r) * dur / 1000), lx = r.x + (wx - r.x) / l * run, ly = r.y + (wy - r.y) / l * run;
      S.phase = 'air'; S.air2 = { x: lx, y: ly }; S.tgt = r; go(r, lx, ly, 1.1); q.kickT = now;
      throwB(B, lx, ly, dur, 22 + dist * 0.12, function () {
        var t2 = performance.now(), opp = S.teams[1 - q.team], df = near(opp, B), dd = df ? D(df, B) : 99, rd = D(r, B);
        if (df && dd < 12 && dd <= rd + 3) { if (Math.random() < 0.3) { B.held = df; S.car = df; S.off = df.team; S.fresh = true; S.phase = 'live'; say('INTERCEPTION!'); return; } fbDead(S, F, fbX(F, S.los0), t2, 'PASS BROKEN UP · INCOMPLETE'); return; }
        if (rd < 15 && Math.random() < 0.86) { B.held = r; S.car = r; r.route = null; S.phase = 'live'; say('CATCH!'); return; }
        fbDead(S, F, fbX(F, S.los0), t2, 'INCOMPLETE');
      }, 8);
    }
    function fbPlay(S, F, now) {
      var o = S.off, R = S.roles[o], Df = S.roles[1 - o], B = S.ball, d = fbDir(o), yd = fbGeo(F).yd, lx = fbX(F, S.los0), QB = R.QB, tt = (now - S.pt) / 1000, opp = S.teams[1 - o], bh = B.held;
      R.OL.forEach(function (a) { var dl = a.blk; if (!dl || D(a, dl) > 50) { dl = a.blk = near(Df.OL.filter(function (x) { return !x.blkBy || x.blkBy === a; }), a) || near(opp, a); if (dl) dl.blkBy = a; } if (dl) { go(a, dl.x - d * 6, dl.y, 1); if (D(a, dl) < 14 && now > (dl.shed || 0)) { dl.slow = now + 200; if (Math.random() < 0.008) dl.shed = now + 1200; } } });
      Df.OL.forEach(function (a) { var tg = bh || QB; go(a, tg.x, tg.y, 1); });
      if (S.play === 'fg') { fbFG(S, F, now); return; }
      if (S.play === 'punt') { fbPunt(S, F, now); return; }
      if (bh && bh === QB && S.phase === 'snap' && S.play === 'pass' && S.gotSnap && now - S.gotSnap > 1300) { var r1 = near(opp, QB); if (r1 && D(r1, QB) < 9 && !(r1.slow && now < r1.slow)) { QB.down = now + 900; QB.flip = d * 1.4; S.car = QB; pows.push({ x: QB.x, y: QB.y - 10, t: now }); fbDead(S, F, QB.x, now, 'SACK!'); return; } }
      if (S.play === 'run') {
        var rk = (S.call || {}).r || 'dive', sg = Math.random() < 0.5 ? 1 : -1;
        if (bh === QB && rk === 'sneak') { S.car = QB; QB.route = [{ x: lx + d * yd * 3, y: F.cy }]; S.phase = 'live'; return; }
        if (bh === QB) { go(QB, lx - d * yd * (rk === 'draw' ? 7 : 4), F.cy, 0.6); if (rk === 'draw' && now - (S.gotSnap || now) < 1000) { go(R.RB, lx - d * yd * 6, F.cy + 8, 0.5); } else { go(R.RB, QB.x + d * 6, QB.y + 6, 1); if (D(R.RB, QB) < 12) { B.held = R.RB; S.car = R.RB; S.phase = 'live'; var cy2 = F.cy; R.RB.route = rk === 'sweep' ? [{ x: lx - d * yd, y: cy2 + sg * F.h * 0.3 }, { x: lx + d * yd * 4, y: cy2 + sg * F.h * 0.32 }] : rk === 'counter' ? [{ x: lx - d * yd * 2, y: cy2 - sg * 30 }, { x: lx + d * yd * 3, y: cy2 + sg * 40 }] : [{ x: lx + d * yd * 3, y: cy2 + sg * 6 }]; } } } else if (!bh) go(R.RB, lx - d * yd * 6, F.cy + 10, 0.6);
        R.WR.forEach(function (a) { var cb = near(Df.WR, a); if (cb) { go(a, cb.x - d * 4, cb.y, 1); if (D(a, cb) < 9) cb.slow = now + 150; } });
        Df.WR.forEach(function (a, i) { var w = R.WR[i]; if (w) go(a, w.x + d * 10, w.y, 0.9); }); go(Df.QB, lx + d * yd * 2, QB.y, 1); go(Df.RB, lx + d * yd * 8, F.cy, 0.9);
        return;
      }
      if (S.phase === 'snap') go(QB, lx - d * yd * 7.5, F.cy + Math.sin(now / 300) * 4, 0.7);
      [R.RB].concat(R.WR).forEach(function (a) { if (!a.route) { if (a === R.RB) { var bl = near(opp, QB); if (bl) go(a, bl.x - d * 5, bl.y, 1); } return; } if (S.phase === 'air' && a === S.tgt) return; var wp = a.route[0]; go(a, wp.x, wp.y, 1.05); if (D(a, wp) < 6 && a.route.length > 1) a.route.shift(); });
      Df.WR.forEach(function (cb, i) { var w = R.WR[i]; if (!w || tt < 0.25) return; var ax = w.tx != null ? w.tx : w.x, ay = w.ty != null ? w.ty : w.y, l = Math.hypot(ax - w.x, ay - w.y) || 1; go(cb, w.x + (ax - w.x) / l * 6 + d * 4, w.y + (ay - w.y) / l * 6, 0.97); });
      if (S.blitz == null) S.blitz = Math.random() < 0.3; if (R.RB.route) go(Df.QB, R.RB.x + d * 6, R.RB.y, 0.95); else if (S.blitz) go(Df.QB, QB.x, QB.y, 0.9); else go(Df.QB, lx + d * yd * 4, QB.y + Math.sin(now / 500) * 20, 0.8);
      var deep = null; R.WR.forEach(function (w) { if (!deep || (w.x - deep.x) * d > 0) deep = w; }); if (deep) go(Df.RB, deep.x + d * yd * 5, (deep.y + F.cy) / 2, 0.95);
      if (S.phase === 'air') { if (S.air2) { var nd = near(opp, S.air2); if (nd) go(nd, S.air2.x, S.air2.y, 1.1); } return; }
      var C3 = S.call || {}; if (bh !== QB || !S.gotSnap || now - S.gotSnap < (C3.quick ? 550 : C3.pa ? 1500 : 900) || now < (QB.dec || 0)) return; QB.dec = now + 220;
      if (C3.quick && R.RB.route) { fbThrow(S, F, QB, R.RB, now); return; }
      var best = null, bs = -1, thr = Math.max(8, 26 - (tt - 1) * 9);
      [R.RB].concat(R.WR).forEach(function (r) { if (!r.route || r.state !== 'sport') return; var df = near(opp, r), sep = df ? D(df, r) : 99, sc = sep + Math.max(0, (r.x - lx) * d) * 0.08; if (sep > thr && sc > bs) { bs = sc; best = r; } });
      if (best) { fbThrow(S, F, QB, best, now); return; }
      if (tt > 3.4) { if (Math.random() < 0.5) { S.car = QB; S.phase = 'live'; say('QB SCRAMBLE'); } else { S.phase = 'air'; S.air2 = null; throwB(B, QB.x + d * yd * 12, F.y0 - 10, 700, 30, function () { fbDead(S, F, fbX(F, S.los0), performance.now(), 'THROWN AWAY · INCOMPLETE'); }); } }
    }
    function fbFG(S, F, now) {
      var o = S.off, R = S.roles[o], B = S.ball, d = fbDir(o), K = R.QB, Hd = R.RB;
      if (S.phase !== 'snap' || B.held !== Hd || S.kicked) return; go(K, Hd.x, Hd.y - 6, 0.8);
      if (D(K, Hd) > 10 && now - S.pt < 1800) return;
      S.kicked = true; K.kickT = now;
      var ytg = o ? S.los0 : 100 - S.los0, dist = Math.round(ytg + 17), p = Math.max(0.05, Math.min(0.97, 1.02 - Math.max(0, dist - 20) * 0.017)) * (0.85 + 0.15 * Math.min(1.3, ath(K))), good = Math.random() < p;
      var px = d > 0 ? F.x1 - 3 : F.x0 + 3, py = F.cy + (good ? (Math.random() - 0.5) * F.h * 0.08 : (Math.random() < 0.5 ? -1 : 1) * F.h * (0.12 + Math.random() * 0.08));
      say(dist + '-YARD FIELD GOAL TRY'); S.phase = 'fgair';
      throwB(B, px, py, 1400, 70, function () {
        var t2 = performance.now();
        if (good) { S.score[o] += 3; say('FIELD GOAL IS GOOD! ' + TEAMN[o] + ' +3'); S.kickBy = o; S.koY = 35; S.celeT = o; S.phase = 'cele'; S.pt = t2; return; }
        S.off = 1 - o; S.fresh = true; var sp = S.los0 - d * 7; sp = S.off ? Math.min(sp, 80) : Math.max(sp, 20); S.car = null; fbDead(S, F, fbX(F, sp), t2, 'NO GOOD');
      }, 34);
    }
    function fbPunt(S, F, now) {
      var o = S.off, R = S.roles[o], B = S.ball, d = fbDir(o), P = R.QB;
      if (S.phase !== 'snap' || B.held !== P || S.kicked || !S.gotSnap || now - S.gotSnap < 500) return;
      S.kicked = true; P.kickT = now;
      var land = Math.max(-8, Math.min(108, fbY(F, P.x) + d * (38 + Math.random() * 12) * (0.9 + 0.1 * Math.min(1.3, ath(P))))), ly = F.cy + (Math.random() - 0.5) * F.h * 0.4;
      S.recv = 1 - o; S.ret = S.roles[1 - o].RB; S.air = { x: fbX(F, land), y: ly, land: land, kind: 'punt' }; say('PUNT'); S.phase = 'puntair';
      throwB(B, S.air.x, ly, 2200, 120, function () { fbCatchKick(S, F); });
    }
    function fbStep(S, F, now, dt) {
      var B = S.ball;
      if (S.phase === 'toss') { if (now - S.pt > 2600) { S.kickBy = 1 - S.toss.win; S.koY = 35; say('COIN TOSS: ' + (S.toss.win ? 'TAILS' : 'HEADS') + ' · ' + TEAMN[S.toss.win] + ' RECEIVES'); fbKoSet(S, F, now); } return; }
      if (S.phase === 'koset') { if (now - S.pt > 1800) { go(S.kicker, B.x, B.y, 1.1); if (D(S.kicker, B) < 8) fbKick(S, F, now); } return; }
      if (S.phase === 'kickair' || S.phase === 'puntair') { fbCover(S, F, now); return; }
      if (S.phase === 'loose') { S.players.forEach(function (a) { go(a, B.x, B.y, 1.1); }); var got = loose(S, S.players, now, 9); if (got) { if (got.team === S.recv) { S.car = got; S.phase = 'live'; } else { S.off = got.team; S.fresh = true; S.car = null; fbDead(S, F, got.x, now, 'RECOVERED'); } } return; }
      if (S.phase === 'live') { fbLive(S, F, now); return; }
      if (S.phase === 'dead') { if (now - S.pt > 1500) fbSet(S, F, now); return; }
      if (S.phase === 'cele') { S.teams[S.celeT].forEach(function (a) { a.z = Math.abs(Math.sin(now / 170 + a.seed)) * 7; }); if (now - S.pt > 2600) fbKoSet(S, F, now); return; }
      if (S.phase === 'set') { if (now - S.pt > 1900) fbSnap(S, F, now); return; }
      if (S.phase === 'snap' || S.phase === 'air') fbPlay(S, F, now);
    }

    // basketball: tip-off, possessions, man-to-man defense, passes, drives, jump shots, threes, rebounds, steals, a shot clock
    function bbGeo(F) { return { h: [F.x1 - F.w * 0.055, F.x0 + F.w * 0.055], r3: F.h * 0.42 }; }
    function bbSpots(F, t, n) { var G = bbGeo(F), hx = G.h[t], s = t ? 1 : -1, L = [[G.r3 * 1.05, 0], [G.r3, -0.85], [G.r3, 0.85], [F.h * 0.17, 0.6], [G.r3 * 0.98, -1.45]].slice(0, Math.max(3, n)); return L.map(function (p) { return { x: hx + s * p[0] * Math.cos(p[1]), y: F.cy + p[0] * Math.sin(p[1]) }; }); }
    function bbInit(S, F) {
      S.first = 'tip'; S.clock = 14; S.off = 0;
      [0, 1].forEach(function (t) { var tm = S.teams[t], c = tm.slice().sort(function (p, q) { return (q.kind === 'giraffe' ? 2 : 0) + ath(q) - (p.kind === 'giraffe' ? 2 : 0) - ath(p); })[0]; S.teams[t] = [c].concat(tm.filter(function (a) { return a !== c; })); S.teams[t].forEach(function (a, i) { a.pos = i ? 'G' : 'C'; if (!i) go(a, F.cx + (t ? 9 : -9), F.cy); else { var an = (i / tm.length) * Math.PI - Math.PI / 2; go(a, F.cx + (t ? 1 : -1) * (40 + Math.cos(an) * 20), F.cy + Math.sin(an) * F.h * 0.3); } a.face = t ? -1 : 1; }); });
      S.info = 'TIP-OFF';
    }
    function bbStep(S, F, now, dt) {
      var B = S.ball, G = bbGeo(F);
      if (S.phase === 'tip') {
        if (!S.tipped) { S.tipped = true; B.x = F.cx; B.y = F.cy; B.z = 0; throwB(B, F.cx, F.cy, 1200, 50, function () { var c0 = S.teams[0][0], c1 = S.teams[1][0], w = Math.random() < (ath(c0) + (c0.kind === 'giraffe' ? 1 : 0)) / (ath(c0) + ath(c1) + (c0.kind === 'giraffe' ? 1 : 0) + (c1.kind === 'giraffe' ? 1 : 0)) ? 0 : 1, wc = S.teams[w][0]; wc.z = 10; setTimeout(function () { wc.z = 0; }, 300); var to = S.teams[w][1] || wc; S.off = w; say('TIP-OFF WON BY ' + TEAMN[w]); bbPassTo(S, F, wc, to, performance.now()); S.phase = 'play'; S.clock = 14; S.info = SPORTN.basketball; }, 6); S.teams.forEach(function (tm) { tm[0].z = 0; }); }
        return;
      }
      if (S.phase === 'score') { if (now - S.pt > 1300) bbInbound(S, F, now, 1 - S.scoredBy); return; }
      if (S.phase === 'inb') { var ib = S.inb; if ((D(ib, { x: ib.tx, y: ib.ty }) < 5 && now - S.pt > 1000 || now - S.pt > 2600) && B.held === ib) { bbPassTo(S, F, ib, S.rcv, now); S.phase = 'play'; } }
      if (S.phase === 'play') {
        if (B.held) { S.clock -= dt; if (S.clock <= 0) { say('SHOT CLOCK!'); bbInbound(S, F, now, 1 - S.off); return; } }
        if (!B.held && !B.fl) { var got = loose(S, S.players, now, 11); if (got) { if (got.team === S.off && S.rebOn) S.playUsed = false; if (got.team !== S.off) { S.off = got.team; say(S.rebOn ? 'REBOUND ' + TEAMN[got.team] : 'TURNOVER'); } else if (S.rebOn) say('OFFENSIVE REBOUND'); S.rebOn = false; S.clock = 14; got.dec = now + 400; } }
      }
      if (S.off !== S.offWas) { S.offWas = S.off; S.bbp = null; S.playUsed = false; }
      var o = S.off, off = S.teams[o], def = S.teams[1 - o], hx = G.h[o], s = o ? 1 : -1, spots = bbSpots(F, o, off.length), H = B.held;
      off.forEach(function (a, i) {
        if (a.state !== 'sport' || (S.phase === 'inb' && (a === S.inb))) return;
        if (a === H && S.phase === 'play') { bbHandle(S, F, a, now, hx); return; }
        if (a.recv && now < a.recv) return;
        if (S.bbp && a !== H) return;
        if (!H) { if (!B.fl) go(a, B.x, B.y, 1.1); else if (B.reb || S.phase === 'shot') go(a, hx + s * (16 + i * 6), F.cy + (i - 1.5) * 16, 1); return; }
        var sp = spots[i % spots.length]; if (a.cut && now < a.cut) go(a, hx + s * 14, F.cy + (i % 2 ? 10 : -10), 1.15); else { if (Math.random() < dt * 0.15) a.cut = now + 1300; go(a, sp.x, sp.y, 0.9); }
      });
      def.forEach(function (a, i) {
        if (a.state !== 'sport') return; var m = off[i % off.length];
        if (!H && !B.fl) { go(a, B.x, B.y, 1.1); return; }
        if (B.fl && (B.reb || S.phase === 'shot')) { go(a, hx + s * (12 + i * 5), F.cy + (i - 1.5) * 15, 1.05); return; }
        go(a, m.x + (hx - m.x) * 0.25, m.y + (F.cy - m.y) * 0.25, m === H ? 1.05 : 0.95);
        if (H && m === H && S.phase === 'play' && D(a, H) < 11 && Math.random() < dt * 0.35 * ath(a) / ath(H)) { B.held = a; a.dec = now + 500; S.off = a.team; S.clock = 14; say('STEAL!'); }
      });
    }
    function bbRole(S, o, r) { var off = S.teams[o], n = off.length, ix = n >= 5 ? [1, 2, 3, 4, 0][r - 1] : n === 4 ? (r <= 3 ? r : r === 5 ? 0 : -1) : (r <= 2 ? r : r === 5 ? 0 : -1); return ix >= 0 ? off[ix] : null; }
    function bbHandle(S, F, a, now, hx) {
      var B = S.ball, o = a.team, s = o ? 1 : -1, G = bbGeo(F), d0 = Math.hypot(hx - a.x, F.cy - a.y), def = S.teams[1 - o], mates = S.teams[o];
      B.hz = 3 + Math.abs(Math.sin(now / 140)) * 9;
      if ((a.x - F.cx) * -s <= 0) { go(a, hx + s * G.r3 * 1.15, F.cy + Math.sin(now / 700) * 30, 0.95); return; }
      if (!S.bbp && !S.playUsed) { var pl = pick(BBPLAYS); S.bbp = { n: pl.n, s: pl.s, k: 0, st: 0 }; S.playUsed = true; say('PLAY: ' + pl.n); S.info = TEAMN[o] + ' RUNS ' + pl.n; }
      if (S.bbp && bbRunPlay(S, F, now)) { B.hz = 3 + Math.abs(Math.sin(now / 140)) * 9; return; }
      if (a.drive && now < a.drive) go(a, hx + s * 10, F.cy + (a.y - F.cy) * 0.3, 1.05); else { var sp0 = bbSpots(F, o, 3)[0]; go(a, sp0.x + Math.sin(now / 600 + a.seed) * 16, sp0.y + Math.cos(now / 700 + a.seed) * 26, 0.6); }
      if (now < (a.dec || 0)) return; a.dec = now + 450 + Math.random() * 500;
      var cd = near(def, a), open = !cd || D(cd, a) > 22, three = d0 > G.r3;
      if (d0 < 26) { bbShoot(S, F, a, now, 2, open ? 0.64 : 0.5); return; }
      if (S.clock < 3) { bbShoot(S, F, a, now, three ? 3 : 2, three ? 0.25 : 0.32); return; }
      if (open && d0 < G.r3 * 1.3 && Math.random() < (three ? 0.38 : 0.3)) { bbShoot(S, F, a, now, three ? 3 : 2, (three ? 0.36 : 0.45) * (0.85 + 0.15 * Math.min(1.4, ath(a)))); return; }
      if (Math.random() < 0.3) { a.drive = now + 1100; return; }
      var best = null, bs = 0; mates.forEach(function (m) { if (m === a || m.state !== 'sport') return; var md = near(def, m), sep = md ? D(md, m) : 99; if (sep > bs) { bs = sep; best = m; } });
      if (best && Math.random() < 0.7) bbPassTo(S, F, a, best, now);
    }
    function bbPassTo(S, F, a, m, now) {
      var B = S.ball, dist = D(a, m), dur = 200 + dist * 1.6; a.noT = now + 300; m.recv = now + dur; a.kickT = now; go(m, m.x, m.y, 1);
      throwB(B, m.x, m.y, dur, 8, function () {
        var t2 = performance.now(), df = near(S.teams[1 - a.team], B), dd = df ? D(df, B) : 99, md = D(m, B);
        if (df && dd < 10 && dd < md && Math.random() < 0.45) { B.held = df; S.off = df.team; S.clock = 14; df.dec = t2 + 400; say('STEAL!'); return; }
        if (md < 18) { B.held = m; m.dec = t2 + 300; }
      }, 6);
    }
    function bbShoot(S, F, a, now, pts, p) {
      var B = S.ball, G = bbGeo(F), hx = G.h[a.team], d0 = Math.hypot(hx - a.x, F.cy - a.y), dur = 550 + d0 * 2.2, made = Math.random() < p, dunk = d0 < 26 && (ath(a) > 1.1 || a.kind === 'giraffe');
      a.z = dunk ? 18 : 8; setTimeout(function () { a.z = 0; }, dunk ? 500 : 350); a.kickT = now; S.phase = 'shot'; S.shooter = a;
      say(pts === 3 ? 'FOR THREE...' : d0 < 26 ? (dunk ? 'DUNK!' : 'LAYUP...') : 'JUMP SHOT...');
      throwB(B, hx, F.cy, dunk ? 260 : dur, dunk ? 6 : 30 + d0 * 0.25, function () {
        var t2 = performance.now();
        if (made || dunk && Math.random() < 0.9) { S.score[a.team] += pts; say((pts === 3 ? 'THREE! ' : 'SCORE! ') + TEAMN[a.team] + ' +' + pts); S.phase = 'score'; S.pt = t2; S.scoredBy = a.team; B.vx = B.vy = 0; B.z = 0; B.fl = null; return; }
        S.phase = 'play'; B.reb = true; S.rebOn = true; var ang = Math.random() * 6.283, r2 = 18 + Math.random() * 30; say('MISS!');
        throwB(B, hx + Math.cos(ang) * r2 * 0.6 + (a.team ? 1 : -1) * 8, F.cy + Math.sin(ang) * r2, 420, 18, function () { B.reb = false; B.vx = Math.cos(ang) * 40; B.vy = Math.sin(ang) * 40; }, 0);
      }, 26);
    }
    function bbInbound(S, F, now, t) {
      var G = bbGeo(F), hs = G.h[1 - t], B = S.ball, tm = S.teams[t], ib = tm[tm.length - 1], rc = tm[0] === ib ? tm[1] : tm[0], side = hs > F.cx ? 1 : -1;
      S.off = t; S.phase = 'inb'; S.pt = now; S.clock = 14; B.fl = null; B.reb = false; B.held = ib; S.inb = ib; S.rcv = rc || ib;
      go(ib, side > 0 ? F.x1 + 8 : F.x0 - 8, F.cy + 34, 1.1); go(S.rcv, hs - side * 60, F.cy - 20, 1.1); S.rcv.recv = now + 1400;
    }

    // capture the flag: two halves, two flags, two jails; tagged in enemy land means jail; a free teammate can break the jail open
    function ctfGeo(F) { return { mid: F.cx, flag: [{ x: F.x0 + F.w * 0.06, y: F.cy }, { x: F.x1 - F.w * 0.06, y: F.cy }], jail: [{ x: F.x0 + F.w * 0.07, y: F.y0 + F.h * 0.17 }, { x: F.x1 - F.w * 0.07, y: F.y1 - F.h * 0.17 }] }; }
    function ctfInit(S, F) {
      S.flags = [{ held: null }, { held: null }];
      [0, 1].forEach(function (t) { var tm = S.teams[t]; tm.forEach(function (a, i) { a.ctf = i % 2 ? 'def' : 'att'; a.lane = (i + 1) / (tm.length + 1); }); var dfs = tm.filter(function (a) { return a.ctf === 'def'; }); if (dfs.length >= 3) dfs[0].ctf = 'flagd'; });
      ctfReset(S, F); S.first = 'play';
    }
    function ctfReset(S, F) {
      var C = ctfGeo(F); S.flags.forEach(function (f, t) { f.held = null; f.x = C.flag[t].x; f.y = C.flag[t].y; });
      [0, 1].forEach(function (t) { S.teams[t].forEach(function (a) { a.jail = false; a.free = false; a.dash = 0; a.z = 0; var u = a.ctf === 'att' ? 0.42 : 0.25; go(a, t ? F.x1 - u * F.w : F.x0 + u * F.w, F.y0 + a.lane * F.h); a.face = t ? -1 : 1; }); });
    }
    function ctfStep(S, F, now, dt) {
      var C = ctfGeo(F);
      if (S.phase === 'cap') { S.teams[S.celeT].forEach(function (a) { a.z = Math.abs(Math.sin(now / 170 + a.seed)) * 7; }); if (now - S.pt > 2400) { ctfReset(S, F); S.phase = 'play'; } return; }
      function mine(t, x) { return t === 0 ? x < C.mid : x > C.mid; }
      S.flags.forEach(function (f, t) { if (f.held) { f.x = f.held.x - f.held.dir * 6; f.y = f.held.y - 2; } else { f.x = C.flag[t].x; f.y = C.flag[t].y; } });
      S.players.forEach(function (p) {
        if (p.state !== 'sport' || p.jail || p.free || mine(p.team, p.x)) return;
        S.teams[1 - p.team].forEach(function (e) {
          if (p.jail || e.jail || e.state !== 'sport' || !mine(e.team, e.x) || D(e, p) > 9) return;
          p.jail = true; p.dash = 0; var f = S.flags[1 - p.team]; if (f.held === p) { f.held = null; say('FLAG SAVED! ' + nameOf(p) + ' TO JAIL'); } else say('TAGGED! ' + nameOf(p) + ' TO JAIL');
          e.z = 6; setTimeout(function () { e.z = 0; }, 200); pows.push({ x: p.x, y: p.y - 12, t: now });
        });
      });
      for (var i = 0; i < S.players.length; i++) { var p = S.players[i]; if (S.flags[1 - p.team].held === p && mine(p.team, p.x)) { S.score[p.team]++; say('FLAG CAPTURED! ' + TEAMN[p.team]); S.phase = 'cap'; S.pt = now; S.celeT = p.team; return; } }
      [0, 1].forEach(function (t) {
        var tm = S.teams[t], foes = S.teams[1 - t], d = t ? -1 : 1, jailed = tm.filter(function (a) { return a.jail; }), ef = S.flags[1 - t], ofl = S.flags[t], EJ = C.jail[1 - t];
        var intruders = foes.filter(function (e) { return e.state === 'sport' && !e.jail && !e.free && mine(t, e.x); }), live = foes.filter(function (e) { return e.state === 'sport' && !e.jail; });
        tm.forEach(function (a, i) {
          if (a.state !== 'sport') return;
          if (a.jail) { var k = jailed.indexOf(a); go(a, EJ.x + ((k % 3) - 1) * 11, EJ.y + (Math.floor(k / 3) - 0.5) * 11, 1.2); a.face = -d; return; }
          if (a.free) { go(a, C.mid - d * 50, a.y, 1); if (mine(t, a.x)) a.free = false; return; }
          if (ef.held === a) { var th = near(live, a), ty = a.y; if (th && D(th, a) < 70) ty += (a.y > th.y ? 40 : -40); go(a, C.mid - d * 40, Math.max(F.y0 + 10, Math.min(F.y1 - 10, ty)), 1.2); return; }
          var ch = near(intruders, a);
          if (a.ctf !== 'att' && ch && (D(ch, a) < F.w * 0.3 || ch === ofl.held)) { go(a, ch.x, ch.y, 1.15); return; }
          if (a.ctf === 'flagd') { go(a, C.flag[t].x + d * 26, C.flag[t].y + Math.sin(now / 800 + i) * 20, 0.8); return; }
          if (a.ctf === 'def') { go(a, C.mid - d * F.w * 0.12 + Math.sin(now / 900 + i) * 8, F.y0 + a.lane * F.h, 0.8); return; }
          if (mine(t, a.x) && (!a.dash || now > a.dash)) { var gap = live.filter(function (e) { return Math.abs(e.y - a.y) < 50 && Math.abs(e.x - C.mid) < F.w * 0.2; }).length; if (gap === 0 || Math.random() < dt * 0.4) { a.dash = now + 6000; a.goal = jailed.length && Math.random() < 0.7 ? 'jail' : 'flag'; } }
          if (a.dash && now < a.dash) {
            var T0 = a.goal === 'jail' && jailed.length ? EJ : ef, th2 = near(live.filter(function (e) { return mine(1 - t, e.x); }), a), ty2 = T0.y;
            if (th2 && D(th2, a) < 60) { ty2 = a.y + (a.y > th2.y ? 50 : -50); if (D(th2, a) < 30 && Math.abs(a.x - C.mid) < F.w * 0.1 && Math.random() < 0.03) a.dash = 0; }
            go(a, T0.x, Math.max(F.y0 + 8, Math.min(F.y1 - 8, ty2)), 1.15);
            if (T0 === ef && !ef.held && D(a, ef) < 11) { ef.held = a; say(TEAMN[t] + ' HAS THE FLAG!'); }
            if (T0 === EJ && D(a, EJ) < 16) { jailed.forEach(function (j) { j.jail = false; j.free = true; }); a.free = true; a.dash = 0; say('JAILBREAK! ' + TEAMN[t]); }
            return;
          }
          go(a, C.mid - d * 24, F.y0 + a.lane * F.h + Math.sin(now / 600 + i) * 14, 0.7);
        });
      });
    }

    // baseball: a diamond, a pitcher, balls and strikes, hits that fly or roll, fielders, throws to first, runners, three outs a side
    var BSPOS = ['P', 'C', '1B', 'SS', '2B', '3B', 'CF', 'LF', 'RF'];
    function bsGeo(F) { var h = { x: F.cx, y: F.y1 - F.h * 0.07 }, s = Math.min(F.h * 0.33, F.w * 0.14), q = s * 0.707, fence = Math.min(F.h * 0.95, F.w * 0.42); return { home: h, s: s, b: [{ x: h.x + q, y: h.y - q }, { x: h.x, y: h.y - 2 * q }, { x: h.x - q, y: h.y - q }, h], mound: { x: h.x, y: h.y - q * 0.95 }, fence: fence }; }
    function bsSpots(G) { var h = G.home, f = G.fence, P = function (r, an) { return { x: h.x + Math.sin(an) * r, y: h.y - Math.cos(an) * r }; }; return { P: G.mound, C: { x: h.x, y: h.y + 12 }, '1B': P(G.s * 1.15, 0.68), SS: P(G.s * 1.35, -0.3), '2B': P(G.s * 1.35, 0.3), '3B': P(G.s * 1.15, -0.68), CF: P(f * 0.72, 0), LF: P(f * 0.68, -0.5), RF: P(f * 0.68, 0.5) }; }
    function bsInit(S, F) { S.bat = Math.random() < 0.5 ? 0 : 1; S.firstBat = S.bat; S.inn = 1; S.order = [0, 0]; S.first = 'pset'; bsSides(S, F); }
    function bsSides(S, F) {
      var G = bsGeo(F), SP = bsSpots(G);
      S.teams[1 - S.bat].forEach(function (a, i) { a.pos = BSPOS[i] || 'CF'; var p = SP[a.pos]; if (i >= BSPOS.length) p = { x: p.x + (i - 8) * 34, y: p.y + 12 }; a.home = p; go(a, p.x, p.y); a.run = false; a.face = 0; });
      S.teams[S.bat].forEach(function (a) { a.pos = 'BAT'; a.run = false; });
      S.outs = 0; S.balls = S.strikes = 0; S.batter = null; bsNext(S, F);
    }
    function bsPitcher(S) { return S.teams[1 - S.bat].filter(function (a) { return a.pos === 'P'; })[0] || S.teams[1 - S.bat][0]; }
    function bsNext(S, F) {
      var bat = S.teams[S.bat], G = bsGeo(F);
      for (var k = 0; k < bat.length; k++) { var c = bat[S.order[S.bat] % bat.length]; S.order[S.bat]++; if (!c.run) { S.batter = c; break; } }
      go(S.batter, G.home.x - 12, G.home.y - 2, 1); S.batter.face = 1; S.balls = S.strikes = 0; S.hit = null;
      var B = S.ball, P = bsPitcher(S); B.fl = null; B.held = P; S.phase = 'pset'; S.pt = performance.now(); bsDugout(S, F); bsInfo(S);
      S.teams[1 - S.bat].forEach(function (a) { go(a, a.home.x, a.home.y, 0.9); });
    }
    function bsDugout(S, F) { var k = 0; S.teams[S.bat].forEach(function (a) { if (a === S.batter || a.run) return; go(a, F.x0 + 14 + k * 15, F.y1 - 6, 0.9); a.face = 1; k++; }); }
    function bsInfo(S) { S.info = (S.bat === S.firstBat ? 'TOP ' : 'BOTTOM ') + S.inn + ' · ' + TEAMN[S.bat] + ' BATS · ' + S.outs + ' OUT · ' + S.balls + '-' + S.strikes; }
    function bsOut(S, F, a, why) {
      S.outs++; a.run = false; a.rdest = a.rb = null; say(why); bsInfo(S);
      if (S.outs >= 3) { S.phase = 'switch'; S.pt = performance.now(); say(why + ' · THREE OUTS'); }
    }
    function bsRunners(S) { return S.teams[S.bat].filter(function (a) { return a.run; }); }
    function bsHit(S, F, now) {
      var G = bsGeo(F), h = G.home, b = S.batter, r = Math.random(), hr = r < 0.035 + Math.max(0, ath(b) - 1) * 0.05, type = hr ? 'hr' : r < 0.36 ? 'fly' : r < 0.6 ? 'line' : 'ground';
      var ang = (Math.random() * 2 - 1) * 0.72, dist = type === 'hr' ? G.fence * 1.1 : type === 'fly' ? G.fence * (0.5 + Math.random() * 0.45) : type === 'line' ? G.fence * (0.35 + Math.random() * 0.45) : G.fence * (0.28 + Math.random() * 0.5);
      var tx = h.x + Math.sin(ang) * dist, ty = Math.max(F.y0 - 30, h.y - Math.cos(ang) * dist), dur = type === 'hr' ? 2300 : type === 'fly' ? 1700 + dist * 1.5 : type === 'line' ? 600 + dist * 1.2 : 900 + dist * 2.2, pk = type === 'hr' ? 150 : type === 'fly' ? 110 : type === 'line' ? 18 : 3;
      S.hit = { type: type, x: tx, y: ty, t0: now, dur: dur, d: dist / G.fence }; S.phase = 'inplay'; S.fielded = false; S.thrown = false;
      say(type === 'hr' ? 'IT IS... GONE!' : type === 'ground' ? 'GROUND BALL' : type === 'fly' ? 'FLY BALL' : 'LINE DRIVE');
      b.run = true; b.rb = -1; b.rdest = 0;
      var fld = S.teams[1 - S.bat], fd = near(fld.filter(function (a) { return a.pos !== 'C' && a.pos !== '1B' || type !== 'ground'; }), { x: tx, y: ty }); S.fielder = fd; S.icept = null;
      var fb = fld.filter(function (a) { return a.pos === '1B'; })[0]; if (fb && fb !== fd) go(fb, G.b[0].x - 4, G.b[0].y, 1.1);
      if (type === 'ground' && fd) { var v = F.w / 10 * ath(fd); for (var u = 0.2; u <= 1; u += 0.05) { var px = h.x + (tx - h.x) * u, py = h.y + (ty - h.y) * u; if (Math.hypot(px - fd.x, py - fd.y) / v * 1000 < dur * u) { S.icept = { u: u, x: px, y: py }; break; } } go(fd, S.icept ? S.icept.x : tx, S.icept ? S.icept.y : ty, 1.15); }
      else if (fd) go(fd, tx, ty, 1.15);
      if (type === 'hr') { bsRunners(S).forEach(function (a) { a.rdest = 3; }); }
      else if (type === 'ground') { bsRunners(S).forEach(function (a) { if (a !== b) a.rdest = Math.min(3, a.rb + 1); }); }
      throwB(S.ball, tx, ty, dur, pk, function () { bsLanded(S, F); });
    }
    function bsLanded(S, F) {
      var now = performance.now(), Hh = S.hit, B = S.ball, fd = S.fielder; if (!Hh) return;
      if (Hh.type === 'hr') { S.ball.z = 0; say('HOME RUN!'); return; }
      if ((Hh.type === 'fly' || Hh.type === 'line') && fd && D(fd, B) < 16) { B.held = fd; S.fielded = true; bsRunners(S).forEach(function (a) { if (a !== S.batter) a.rdest = a.rb; }); bsOut(S, F, S.batter, Hh.type === 'fly' ? 'CAUGHT! FLY OUT' : 'SNAGGED! LINE OUT'); return; }
      var n = Hh.d < 0.6 ? 1 : Hh.d < 0.86 ? 2 : 3; if (Hh.type === 'ground') n = 1; S.bases0 = n;
      S.batter.rdest = n - 1; bsRunners(S).forEach(function (a) { if (a !== S.batter) a.rdest = Math.min(3, Math.max(a.rdest, a.rb + n)); });
      say(n === 1 ? 'BASE HIT!' : n === 2 ? 'DOUBLE!' : 'TRIPLE!'); B.vx = (Hh.x - bsGeo(F).home.x) * 0.1; B.vy = (Hh.y - bsGeo(F).home.y) * 0.1;
    }
    function bsStep(S, F, now, dt) {
      var G = bsGeo(F), B = S.ball, P = bsPitcher(S), b = S.batter;
      if (S.phase === 'switch') { if (now - S.pt > 2200) { bsRunners(S).forEach(function (a) { a.run = false; }); S.bat = 1 - S.bat; if (S.bat === S.firstBat) S.inn++; say((S.bat === S.firstBat ? 'TOP ' : 'BOTTOM ') + S.inn + ' · ' + TEAMN[S.bat] + ' BATS'); bsSides(S, F); } return; }
      if (S.phase === 'pset') { if (B.held !== P && !B.fl) B.held = P; go(P, G.mound.x, G.mound.y, 0.8); P.face = 1; if (now - S.pt > 1300 && b && D(b, { x: b.tx, y: b.ty }) < 4) { S.phase = 'pitch'; P.kickT = now; throwB(B, G.home.x - 3, G.home.y - 4, 480, 5, function () { bsPitched(S, F); }, 4); } }
      if (S.phase === 'inplay') {
        var Hh = S.hit, fd = S.fielder;
        if (B.fl && Hh && Hh.type === 'ground' && S.icept && fd && !S.fielded && (now - Hh.t0) / Hh.dur >= S.icept.u && D(fd, B) < 12) { B.fl = null; B.held = fd; S.fielded = true; }
        if (!B.fl && !B.held && fd) { go(fd, B.x, B.y, 1.15); if (D(fd, B) < 9) { B.held = fd; S.fielded = true; } }
        if (B.held && B.held.team !== S.bat && S.fielded && !S.thrown) {
          S.thrown = true; var f1 = B.held, fb = S.teams[1 - S.bat].filter(function (a) { return a.pos === '1B'; })[0], bt = S.batter;
          if (Hh && Hh.type === 'ground' && bt.run && bt.rb < 0 && fb && fb !== f1) { var dd = D(f1, fb); f1.kickT = now; throwB(B, fb.x, fb.y, 250 + dd * 1.1, 10, function () { B.held = fb; if (bt.run && bt.rb < 0) { bsOut(S, F, bt, 'OUT AT FIRST!'); bsRunners(S).forEach(function (a) { if (a.rdest > a.rb + 1) a.rdest = a.rb + 1; }); } else say('SAFE AT FIRST!'); }, 8); }
          else { var cut = S.teams[1 - S.bat].filter(function (a) { return a.pos === 'SS'; })[0] || P; if (cut !== f1) { f1.kickT = now; throwB(B, cut.x, cut.y, 300 + D(f1, cut) * 1.1, 16, function () { B.held = cut; }, 8); } }
        }
        bsRunners(S).forEach(function (a) {
          if (a.rb >= a.rdest) { if (a.rb >= 0 && a.rb < 3) go(a, G.b[a.rb].x, G.b[a.rb].y - 2, 1); return; }
          var nb = G.b[a.rb + 1]; go(a, nb.x, nb.y - 2, 1.1);
          if (D(a, { x: nb.x, y: nb.y - 2 }) < 5) { a.rb++; if (a.rb === 3) { a.run = false; S.score[S.bat]++; say('RUN SCORES! ' + TEAMN[S.bat]); bsDugout(S, F); } }
        });
        if (S.phase !== 'inplay') return;
        var moving = bsRunners(S).some(function (a) { return a.rb < a.rdest; });
        if (!moving && !B.fl && (B.held || (Hh && Hh.type === 'hr'))) { if (!S.endT) S.endT = now; if (now - S.endT > 900) { S.endT = 0; B.fl = null; B.held = P; bsNext(S, F); } } else S.endT = 0;
      }
      if (S.phase === 'ret') { if (B.held === P || (!B.fl && now - S.pt > 900)) { B.held = P; S.phase = 'pset'; S.pt = now; } }
    }
    function bsPitched(S, F) {
      var now = performance.now(), b = S.batter, r = Math.random(), C = S.teams[1 - S.bat].filter(function (a) { return a.pos === 'C'; })[0], P = bsPitcher(S), G = bsGeo(F), B = S.ball;
      var back = function () { S.phase = 'ret'; S.pt = now; B.x = G.home.x; B.y = G.home.y + 8; throwB(B, P.x, P.y, 520, 14, function () { B.held = P; }, 6); bsInfo(S); };
      if (r < 0.31) { S.balls++; if (S.balls >= 4) { say('BALL FOUR · WALK'); var occ = [null, null, null]; bsRunners(S).forEach(function (a) { if (a.rb >= 0 && a.rb < 3) occ[a.rb] = a; }); if (occ[0]) { if (occ[1]) { if (occ[2]) occ[2].rdest = 3; occ[1].rdest = 2; } occ[0].rdest = 1; } b.run = true; b.rb = -1; b.rdest = 0; S.hit = null; S.fielded = true; S.thrown = true; B.held = C || P; S.phase = 'inplay'; return; } say('BALL ' + S.balls); back(); return; }
      b.swing = now;
      if (r < 0.58) { S.strikes++; if (S.strikes >= 3) { bsOut(S, F, b, 'STRIKEOUT!'); if (S.phase !== 'switch') { B.held = P; bsNext(S, F); } return; } say('STRIKE ' + S.strikes); back(); return; }
      if (r < 0.72) { if (S.strikes < 2) S.strikes++; say('FOUL BALL'); S.phase = 'ret'; S.pt = now; throwB(B, G.home.x + (Math.random() < 0.5 ? -1 : 1) * F.w * 0.3, G.home.y - 40, 700, 60, function () { B.x = P.x; B.y = P.y; B.held = P; }); bsInfo(S); return; }
      bsHit(S, F, now);
    }

    // hide and seek: hiding places, a seeker who counts, peeks and searches, a race back to base; the first one tagged is it next
    function hsInit(S, F) {
      var n = S.players.length, types = ['bush', 'box', 'tree', 'barrel', 'shed', 'bush', 'tree', 'box']; S.spots = [];
      for (var k = 0; k < n + 3; k++) for (var tr = 0; tr < 60; tr++) { var x = F.x0 + F.w * (0.05 + Math.random() * 0.9), y = F.y0 + F.h * (0.2 + Math.random() * 0.75); if (Math.hypot(x - F.cx, (y - F.cy) * 1.6) < F.h * 0.45) continue; if (S.spots.some(function (s) { return Math.hypot(s.x - x, s.y - y) < 62; })) continue;  S.spots.push({ x: x, y: y, type: types[k % types.length], who: null, seed: Math.random() * 9 }); break; }
      S.seeker = S.players[0]; S.found = []; S.first = 'count'; S.rd = false;
      S.players.forEach(function (a, i) { var an = i / n * 6.283; go(a, F.cx + Math.cos(an) * 46, F.cy + Math.sin(an) * 26); });
    }
    function hsRound(S, F) {
      var sk = S.seeker; S.found = []; S.tagged = null; S.racer = null; S.look = null; S.lookT = 0; S.checked = [];
      S.spots.forEach(function (s) { s.who = null; }); S.players.forEach(function (a) { a.hid = false; a.safe = false; a.found = false; a.tag = false; a.spot = null; a.z = 0; });
      go(sk, F.cx, F.cy, 1); sk.face = 1;
      var free = S.spots.slice().sort(function (p, q) { return Math.hypot(p.x - F.cx, p.y - F.cy) - Math.hypot(q.x - F.cx, q.y - F.cy); }), hiders = S.players.filter(function (a) { return a !== sk; }).sort(function (p, q) { return ath(p) - ath(q); });
      hiders.forEach(function (a, i) { var lo = Math.min(free.length - 1, i), k = lo + ((Math.random() * Math.min(3, free.length - lo)) | 0), sp = free.splice(k, 1)[0]; if (!sp) return; sp.who = a; a.spot = sp; go(a, sp.x, sp.y - 1, 1.1); });
      S.info = nameOf(sk) + ' IS COUNTING';
    }
    function hsStep(S, F, now, dt) {
      var sk = S.seeker; if (S.players.indexOf(sk) < 0) { S.seeker = sk = S.players[0]; S.rd = false; S.phase = 'count'; S.pt = now; }
      var base = { x: F.cx, y: F.cy };
      if (S.phase === 'regroup') { if (now - S.pt > 2200) { S.phase = 'count'; S.pt = now; S.rd = false; } return; }
      if (S.phase === 'count') {
        if (!S.rd) { hsRound(S, F); S.rd = true; S.pt = now; }
        S.count = Math.max(1, 10 - Math.floor((now - S.pt) / 550)); sk.dir = 1;
        S.players.forEach(function (a) { if (a !== sk && a.spot && D(a, { x: a.spot.x, y: a.spot.y - 1 }) < 3) a.hid = true; });
        if (now - S.pt > 5600) { S.phase = 'seek'; S.pt = now; say('READY OR NOT, HERE I COME!'); S.info = nameOf(sk) + ' IS SEEKING'; }
        return;
      }
      S.players.forEach(function (a) { if (a === sk || !a.found || a.safe) return; go(a, F.cx + (a.seed - 3) * 10, F.cy + 16, a.tag ? 0.7 : 1.2); if (!a.tag && D(a, base) < 22) { a.safe = true; say(nameOf(a) + ' IS SAFE!'); if (S.racer === a) S.racer = null; } });
      if (S.racer && !S.racer.safe && !S.racer.tag) { go(sk, S.racer.x, S.racer.y, 1.2); if (D(sk, S.racer) < 10) { S.racer.tag = true; if (!S.tagged) S.tagged = S.racer; say('TAGGED ' + nameOf(S.racer) + '!'); S.racer = null; } return; }
      S.racer = null;
      S.players.forEach(function (a) {
        if (a === sk || a.found) return;
        if (a.hid && D(a, sk) > F.w * 0.35 && Math.random() < dt * 0.05) { var em = S.spots.filter(function (s) { return !s.who && S.checked.indexOf(s) < 0; }); if (em.length) { var ns = pick(em); a.spot.who = null; ns.who = a; a.spot = ns; a.hid = false; go(a, ns.x, ns.y - 1, 1.15); } }
        if (!a.hid && a.spot && D(a, { x: a.spot.x, y: a.spot.y - 1 }) < 3) a.hid = true;
        if (!a.hid && D(a, sk) < 40) { a.found = true; S.found.push(a); if (a.spot) a.spot.who = null; say('I SEE ' + nameOf(a) + '!'); S.racer = a; }
      });
      if (S.racer) return;
      if (!S.look || S.checked.indexOf(S.look) >= 0) { var un = S.spots.filter(function (s) { return S.checked.indexOf(s) < 0; }); if (!un.length) { S.checked = []; un = S.spots.slice(); } un.sort(function (p, q) { return D(sk, p) - D(sk, q); }); S.look = Math.random() < 0.75 ? un[0] : pick(un); }
      var lp = { x: S.look.x + 16, y: S.look.y + 6 }; go(sk, lp.x, lp.y, 0.95);
      if (D(sk, lp) < 5) { if (!S.lookT) S.lookT = now; sk.dir = -1; if (now - S.lookT > 600) { S.lookT = 0; S.checked.push(S.look); var w = S.look.who; if (w && !w.found) { w.found = true; w.hid = false; S.look.who = null; S.found.push(w); say('FOUND ' + nameOf(w) + '!'); S.racer = w; w.z = 9; setTimeout(function () { w.z = 0; }, 250); } S.look = null; } }
      if (!S.players.some(function (a) { return a !== sk && (!a.found || (!a.safe && !a.tag)); })) { var nx = S.tagged || S.found[S.found.length - 1] || sk; S.seeker = nx; say(nameOf(nx) + ' IS IT!'); S.phase = 'regroup'; S.pt = now; S.players.forEach(function (a) { a.hid = false; go(a, F.cx + (Math.random() - 0.5) * 90, F.cy + (Math.random() - 0.5) * 50, 0.9); }); }
      S.info = nameOf(sk) + ' IS SEEKING · FOUND ' + S.found.length + ' OF ' + (S.players.length - 1);
    }

    // ---- v28 gymnastics: all eight apparatus at once (women: vault, uneven bars, beam, floor; men: floor, pommel horse, rings, vault, parallel bars, high bar)
    // a line waits at each; full routines of real named skills; falls, wobbles and steps; D score + E score, as under the FIG Code of Points
    var GYEV = ['vault', 'ubars', 'beam', 'floor', 'pommel', 'rings', 'pbars', 'hbar'],
      GYEN = { vault: 'VAULT', ubars: 'UNEVEN BARS', beam: 'BALANCE BEAM', floor: 'FLOOR', pommel: 'POMMEL HORSE', rings: 'RINGS', pbars: 'PARALLEL BARS', hbar: 'HIGH BAR' },
      GYMW = { vault: 'W + M', ubars: 'W', beam: 'W', floor: 'W + M', pommel: 'M', rings: 'M', pbars: 'M', hbar: 'M' },
      GYH = { vault: 30, ubL: 34, ubH: 58, beam: 26, pommel: 24, rings: 56, pbars: 32, hbar: 62 };
    function gyGeo(F) {
      var port = F.h > F.w * 1.1, cols = port ? 2 : 4, rws = port ? 4 : 2, cw = F.w / cols, ch = F.h / rws, u = Math.max(0.55, Math.min(1.15, ch / 118, cw / 150)), out = {};
      GYEV.forEach(function (ev, i) { var col = i % cols, row = (i / cols) | 0, x0 = F.x0 + col * cw, y0 = F.y0 + row * ch; out[ev] = { ev: ev, x0: x0, y0: y0, w: cw, h: ch, x1: x0 + cw, cx: x0 + cw / 2, gy: y0 + ch * 0.68, u: u, X: function (k) { return x0 + cw * k; } }; });
      return out;
    }
    function arc(u, h) { return Math.sin(Math.max(0, Math.min(1, u)) * Math.PI) * h; }
    function gyL(p, q, u) { return p + (q - p) * Math.max(0, Math.min(1, u)); }
    function gyRoutine(S, P, a) {
      var T = topOf(a), u = P.u, X = P.X, ev = P.ev, R = T * 0.55, m = [], k = Math.min(1, ath(a) / 1.3), TAU = Math.PI * 2;
      function sw(bx, bh, r, ph) { return { x: bx - r * Math.sin(ph), z: bh - T / 2 - r * Math.cos(ph), f: ph }; }
      function M(n, d, p, o) { var q = { n: n, d: d, p: p }; if (o) for (var key in o) q[key] = o[key]; m.push(q); return q; }
      function run(n, d, x0, x1, z, dir) { return M(n, d, function (t) { return { x: gyL(x0, x1, t), z: z || 0, f: 0, d: dir || (x1 >= x0 ? 1 : -1), mv: true }; }); }
      function fly(n, d, A, B, h, rot, tw, dir, o) { return M(n, d, function (t) { var dd = dir || 1; if (tw) dd = (Math.floor(t * tw * 2) % 2 ? -1 : 1) * (dir || 1); return { x: gyL(A.x, B.x, t), z: gyL(A.z, B.z, t) + arc(t, h), f: (A.f || 0) + rot * t, d: dd }; }, o); }
      function swing(n, d, bx, bh, r, p0, p1, o) { return M(n, d, function (t) { var s = sw(bx, bh, r, gyL(p0, p1, t)); s.d = 1; return s; }, o); }
      function hold(n, d, x, z, f, o) { return M(n, d, function (t) { return { x: x + (o && o.shake ? Math.sin(t * 60) * 0.6 : 0), z: z, f: f, d: 1 }; }, o); }
      function spin(n, d, x, z, f, turns) { return M(n, d, function (t) { return { x: x, z: z, f: f || 0, d: Math.floor(t * turns * 2) % 2 ? -1 : 1 }; }); }
      function toZero(ph) { return Math.ceil(ph / TAU) * TAU - ph; }
      var out = { m: m, D: 0, rex: 0 }, rexNow = a === S.rex && S.rexS < 3 ? S.rexS : -1;
      if (ev === 'rings' && rexNow === 0 || ev === 'pbars' && rexNow === 1) {
        var bh2 = ev === 'rings' ? GYH.rings * u : GYH.pbars * u, rx = ev === 'rings' ? X(0.5) : X(0.42);
        hold('T-REX STEPS UP', 0.7, rx, 0, 0);
        fly('JUMPS FOR THE ' + (ev === 'rings' ? 'RINGS' : 'BARS'), 0.7, { x: rx, z: 0 }, { x: rx, z: 0 }, Math.max(4, bh2 - T * 1.05), 0);
        fly('JUMPS AGAIN', 0.7, { x: rx, z: 0 }, { x: rx, z: 0 }, Math.max(4, bh2 - T * 1.0), 0);
        spin('ARMS TOO SHORT', 1.6, rx, 0, 0, 3);
        out.rex = 1; return out;
      }
      if (ev === 'vault') {
        var V = pick([['YURCHENKO FULL', 1, 2, 1, 4.6], ['AMANAR', 1, 2, 2.5, 5.8], ['CHENG', 1, 2, 1.5, 6.0], ['TSUKAHARA DOUBLE', 0, 4, 0, 5.2], ['HANDSPRING FRONT PIKE', 0, 2, 0, 4.6], ['DRAGULESCU', 0, 4, 0.5, 5.6]]), sb = X(0.5), tb = X(0.6), VH = GYH.vault * u, ld = X(0.86);
        run('RUN', 1.3, X(0.1), sb - 10 * u);
        fly(V[1] ? 'ROUND-OFF' : 'HURDLE', 0.3, { x: sb - 10 * u, z: 0 }, { x: sb, z: 0 }, 6 * u, V[1] ? TAU : 0);
        fly(V[1] ? 'BACK HANDSPRING ON' : 'HANDSPRING ON', 0.3, { x: sb, z: 0, f: 0 }, { x: tb, z: VH }, 4 * u, V[1] ? -Math.PI : Math.PI);
        fly(V[0], 0.9, { x: tb, z: VH, f: V[1] ? -Math.PI : Math.PI }, { x: ld, z: 0 }, 50 * u, (V[1] ? -1 : 1) * (Math.PI + V[2] * Math.PI), V[3], 1, { fl: 1, fu: 0.9 });
        out.D = V[4];
      } else if (ev === 'ubars') {
        var lb = X(0.36), hb = X(0.56), LH = GYH.ubL * u, HH = GYH.ubH * u, ph;
        fly('JUMP TO LOW BAR', 0.4, { x: lb - 14 * u, z: 0, f: 0 }, sw(lb, LH, R, -0.6), 6 * u, -0.6);
        swing('GLIDE KIP', 0.8, lb, LH, R, -0.6, 0.9);
        swing('CAST TO HANDSTAND', 0.6, lb, LH, R, 0.9, Math.PI);
        swing('CLEAR HIP CIRCLE', 0.9, lb, LH, R, Math.PI, 3 * Math.PI);
        fly('SHAPOSHNIKOVA', 0.7, sw(lb, LH, R, 3 * Math.PI), sw(hb, HH, R, 2 * Math.PI), 18 * u, -Math.PI, 0, 1, { fl: 1 });
        swing('GIANT SWINGS', 1.6, hb, HH, R, 2 * Math.PI, 6.8 * Math.PI);
        fly('TKATCHEV', 0.8, sw(hb, HH, R, 6.8 * Math.PI), sw(hb, HH, R, 7.2 * Math.PI), 26 * u, 0.4 * Math.PI, 0, 1, { fl: 1 });
        swing('GIANT', 1.0, hb, HH, R, 7.2 * Math.PI, 9.6 * Math.PI);
        fly('DOUBLE LAYOUT', 0.9, sw(hb, HH, R, 9.6 * Math.PI), { x: X(0.86), z: 0 }, 46 * u, toZero(9.6 * Math.PI) + 4 * Math.PI, 0, 1, { fl: 1, fu: 0.92 });
        out.D = 5.0;
      } else if (ev === 'beam') {
        var b0 = X(0.18), L = X(0.72) - b0, BH = GYH.beam * u, Bx = function (q) { return b0 + L * q; };
        fly('MOUNT', 0.5, { x: b0 - 12 * u, z: 0 }, { x: Bx(0.04), z: BH }, 10 * u, 0);
        fly('SWITCH LEAP', 0.6, { x: Bx(0.04), z: BH }, { x: Bx(0.28), z: BH }, 14 * u, 0, 0, 1, { fl: 1 });
        fly('BACK HANDSPRING', 0.45, { x: Bx(0.28), z: BH }, { x: Bx(0.16), z: BH }, 10 * u, -TAU, 0, 1, { fl: 1 });
        fly('LAYOUT STEP-OUT', 0.5, { x: Bx(0.16), z: BH }, { x: Bx(0.05), z: BH }, 14 * u, -TAU, 0, 1, { fl: 1 });
        spin('FULL TURN', 0.6, Bx(0.05), BH, 0, 2);
        fly('AERIAL CARTWHEEL', 0.6, { x: Bx(0.05), z: BH }, { x: Bx(0.4), z: BH }, 16 * u, TAU, 0, 1, { fl: 1 });
        fly('SPLIT JUMP', 0.5, { x: Bx(0.4), z: BH }, { x: Bx(0.55), z: BH }, 14 * u, 0, 0, 1, { wb: 1 });
        fly('ROUND-OFF', 0.35, { x: Bx(0.55), z: BH }, { x: Bx(0.8), z: BH }, 6 * u, TAU, 0, 1, { wb: 1 });
        fly('DOUBLE PIKE DISMOUNT', 0.8, { x: Bx(0.8), z: BH }, { x: X(0.9), z: 0 }, 36 * u, 4 * Math.PI, 0, 1, { fl: 1, fu: 0.92 });
        out.D = rexNow === 2 ? 5.9 : 4.6;
      } else if (ev === 'floor') {
        var f0 = X(0.06), W = X(0.94) - f0, Fx = function (q) { return f0 + W * q; }, men = Math.random() < 0.5;
        run('RUN', 0.4, Fx(0), Fx(0.08));
        fly('ROUND-OFF', 0.3, { x: Fx(0.08), z: 0 }, { x: Fx(0.2), z: 0 }, 6 * u, TAU);
        fly('BACK HANDSPRING', 0.3, { x: Fx(0.2), z: 0 }, { x: Fx(0.32), z: 0 }, 8 * u, -TAU, 0, -1);
        fly('DOUBLE BACK', 0.75, { x: Fx(0.32), z: 0 }, { x: Fx(0.55), z: 0 }, 44 * u, -4 * Math.PI, 0, -1, { fl: 1, fu: 0.92 });
        fly('SWITCH LEAP', 0.55, { x: Fx(0.55), z: 0 }, { x: Fx(0.7), z: 0 }, 14 * u, 0);
        if (men) M('THOMAS FLAIR', 1.2, function (t) { var th = t * 3 * TAU; return { x: Fx(0.7) + Math.sin(th) * 8 * u, z: 4 * u, f: Math.PI / 2 + Math.cos(th) * 0.4, d: Math.sin(th) > 0 ? 1 : -1 }; });
        else spin('FULL TURN', 0.6, Fx(0.7), 0, 0, 2);
        run('TO THE CORNER', 0.5, Fx(0.7), Fx(0.94));
        fly('ROUND-OFF', 0.3, { x: Fx(0.94), z: 0 }, { x: Fx(0.82), z: 0 }, 6 * u, -TAU, 0, -1);
        fly(men ? 'FULL-TWISTING LAYOUT' : 'DOUBLE PIKE', 0.75, { x: Fx(0.82), z: 0 }, { x: Fx(0.5), z: 0 }, 40 * u, men ? 2 * Math.PI : 4 * Math.PI, men ? 1 : 0, 1, { fl: 1, fu: 0.92 });
        out.D = men ? 5.3 : 5.1;
      } else if (ev === 'pommel') {
        var hx = X(0.5), PHz = GYH.pommel * u - T * 0.28;
        fly('MOUNT', 0.4, { x: hx - 20 * u, z: 0 }, { x: hx, z: PHz }, 6 * u, 0);
        var circ = function (n, d, amp, travel, o) { return M(n, d, function (t) { var th = t * (d / 0.45) * TAU; return { x: hx + travel * (t - 0.5) * 2 + Math.sin(th) * amp * u, z: PHz + (amp > 10 ? 3 * u : 0), f: (amp > 10 ? 1.45 : 1.3) * Math.cos(th), d: Math.sin(th) > 0 ? 1 : -1 }; }, o); };
        circ('CIRCLES', 1.6, 9, 0);
        circ('FLAIRS', 1.4, 13, 0, { fl: 1 });
        M('SCISSORS', 1.0, function (t) { return { x: hx, z: PHz + 2 * u, f: 0.5 * Math.sin(t * 6 * Math.PI), d: Math.floor(t * 8) % 2 ? -1 : 1 }; });
        circ('MAGYAR TRAVEL', 1.4, 9, P.w * 0.12, { fl: 1 });
        fly('HANDSTAND DISMOUNT', 0.9, { x: hx + P.w * 0.12, z: PHz, f: 0 }, { x: X(0.8), z: 0 }, 22 * u, TAU, 0, 1, { fl: 1, fu: 0.92 });
        out.D = 5.4;
      } else if (ev === 'rings') {
        var rx2 = X(0.5), RH = GYH.rings * u, sup = RH - T / 2 + T * 0.12, R2 = T * 0.5;
        fly('JUMP TO HANG', 0.45, { x: rx2, z: 0, f: 0 }, sw(rx2, RH, R2, 0), 4 * u, 0);
        M('KIP TO SUPPORT', 0.7, function (t) { var s = sw(rx2, RH, R2, 0); return { x: rx2, z: gyL(s.z, sup, t), f: 0, d: 1 }; });
        hold('IRON CROSS', 1.4, rx2, RH - T * 0.45, 0, { shake: 1, wb: 1 });
        hold('PLANCHE', 1.1, rx2, RH - T / 2, Math.PI / 2, { shake: 1 });
        hold('MALTESE', 1.1, rx2, RH - T / 2 - 3 * u, Math.PI / 2, { shake: 1, wb: 1 });
        swing('SWING TO HANDSTAND', 0.9, rx2, RH, R2, Math.PI / 2, Math.PI);
        swing('BACK GIANT', 1.0, rx2, RH, R2, Math.PI, 3 * Math.PI);
        fly('DOUBLE-DOUBLE DISMOUNT', 0.9, sw(rx2, RH, R2, 3 * Math.PI), { x: X(0.82), z: 0 }, 40 * u, 5 * Math.PI, 2, 1, { fl: 1, fu: 0.92 });
        out.D = 5.6;
      } else if (ev === 'pbars') {
        var p0 = X(0.32), p1 = X(0.68), PB = GYH.pbars * u, zs = PB - T / 2 + T * 0.1;
        fly('JUMP TO SUPPORT', 0.4, { x: p0 - 10 * u, z: 0 }, { x: p0 + 6 * u, z: zs }, 6 * u, 0);
        M('SUPPORT SWINGS', 1.2, function (t) { return { x: gyL(p0 + 6 * u, X(0.42), t), z: zs, f: 1.1 * Math.sin(t * 4 * Math.PI), d: 1 }; });
        M('PEACH BASKET', 0.8, function (t) { return { x: gyL(X(0.42), X(0.47), t), z: zs - arc(t, 14 * u), f: t * TAU, d: 1 }; }, { fl: 1 });
        M('PRESS TO HANDSTAND', 0.8, function (t) { return { x: X(0.47), z: gyL(zs, PB, t), f: gyL(0, Math.PI, t), d: 1 }; });
        spin('HEALY', 0.8, X(0.47), PB, Math.PI, 2);
        spin('DIAMIDOV', 0.7, X(0.5), PB, Math.PI, 2);
        fly('TIPPELT', 0.7, { x: X(0.5), z: PB, f: Math.PI }, { x: X(0.6), z: PB }, 14 * u, TAU, 0, 1, { fl: 1 });
        fly('DOUBLE PIKE DISMOUNT', 0.8, { x: X(0.6), z: PB, f: Math.PI }, { x: X(0.86), z: 0 }, 36 * u, 3 * Math.PI, 0, 1, { fl: 1, fu: 0.92 });
        out.D = 5.5;
      } else {
        var bx = X(0.45), HB = GYH.hbar * u;
        fly('JUMP TO BAR', 0.4, { x: bx - 12 * u, z: 0, f: 0 }, sw(bx, HB, R, 0), 6 * u, 0);
        swing('KIP', 0.6, bx, HB, R, 0, 0.6 * Math.PI);
        swing('CAST TO HANDSTAND', 0.5, bx, HB, R, 0.6 * Math.PI, Math.PI);
        swing('GIANT SWINGS', 1.6, bx, HB, R, Math.PI, 6.25 * Math.PI);
        fly('KOVACS', 0.9, sw(bx, HB, R, 6.25 * Math.PI), sw(bx, HB, R, 7.75 * Math.PI), 34 * u, 3.5 * Math.PI, 0, 1, { fl: 1 });
        swing('GIANT', 0.6, bx, HB, R, 7.75 * Math.PI, 8.8 * Math.PI);
        fly('TKATCHEV', 0.8, sw(bx, HB, R, 8.8 * Math.PI), sw(bx, HB, R, 9.2 * Math.PI), 28 * u, 0.4 * Math.PI, 0, 1, { fl: 1 });
        M('PIROUETTE', 1.0, function (t) { var s = sw(bx, HB, R, gyL(9.2 * Math.PI, 11 * Math.PI, t)); s.d = t > 0.75 && Math.floor(t * 16) % 2 ? -1 : 1; s.f = s.f * s.d * s.d; return s; });
        swing('GIANT', 0.5, bx, HB, R, 11 * Math.PI, 11.6 * Math.PI);
        fly('FULL-TWISTING DOUBLE LAYOUT', 0.95, sw(bx, HB, R, 11.6 * Math.PI), { x: X(0.84), z: 0 }, 48 * u, toZero(11.6 * Math.PI) + 4 * Math.PI, 1, 1, { fl: 1, fu: 0.92 });
        out.D = 5.7;
      }
      var last = m[m.length - 1], lp = last.p(1), lx = lp.x;
      M('LANDING', 0.5, function (t) { return { x: lx + (out.step ? arc(Math.min(1, t * 2), 5 * u) : 0), z: 0, f: 0, d: 1 }; });
      out.D = Math.round((out.D * (0.82 + 0.18 * k) + Math.random() * 0.3) * 10) / 10;
      if (rexNow !== 2) {
        var fls = [], wbs = []; m.forEach(function (q, i) { if (q.fl) fls.push(i); if (q.wb) wbs.push(i); });
        var pf = 0.1 + Math.max(0, 1 - ath(a)) * 0.18, r0 = Math.random();
        if (r0 < pf && fls.length) out.fallI = pick(fls);
        else if (r0 < pf + 0.22 && wbs.length) out.wobI = pick(wbs);
        else if (r0 < pf + 0.5) out.step = true;
      } else out.D = 5.9;
      return out;
    }
    function gyPut(a, p) { a.x = p.x; a.z = Math.max(0, p.z); a.dir = p.d || 1; a.flip = (p.f || 0) * a.dir; a.moving = !!p.mv; }
    function gyInit(S, F) {
      var G = gyGeo(F); S.best = {}; S.first = 'run'; S.info = 'GYMNASTICS · ALL 8 EVENTS'; S.st = {}; S.rexS = 0;
      GYEV.forEach(function (ev) { S.st[ev] = { q: [], perf: null, ph: 'idle' }; });
      S.rex = S.players.filter(function (a) { return a.kind === 'dino'; })[0] || null;
      if (S.rex) S.st.rings.q.push(S.rex);
      var k = 0; S.players.forEach(function (a) { if (a === S.rex) return; S.st[GYEV[k++ % 8]].q.push(a); });
      gyLine(S, G);
    }
    function gyLine(S, G) { GYEV.forEach(function (ev) { var st = S.st[ev], P = G[ev]; st.q.forEach(function (a, i) { go(a, P.x0 + P.w * 0.07 + i * 15 * P.u, P.gy + 15 * P.u, 0.8); a.face = 1; }); }); }
    function gyBoard(S) { return Object.keys(S.best || {}).map(function (k) { return { n: k, s: S.best[k] }; }).sort(function (p, q) { return q.s - p.s; }); }
    function gyNext(S, ev, a) {
      if (a === S.rex && S.rexS < 3) { S.rexS++; if (S.rexS === 1) { S.st.pbars.q.unshift(a); return; } if (S.rexS === 2) { S.st.beam.q.unshift(a); return; } }
      S.st[GYEV[(GYEV.indexOf(ev) + 1) % 8]].q.push(a);
    }
    function gyStep(S, F, now, dt) {
      var G = gyGeo(F), live = function (a) { return S.players.indexOf(a) >= 0; };
      GYEV.forEach(function (ev) {
        var st = S.st[ev], P = G[ev]; st.q = st.q.filter(live);
        if (st.perf && !live(st.perf)) { st.perf = null; st.ph = 'idle'; st.fall = null; }
        if (!st.perf && st.q.length) { var nx = st.perf = st.q.shift(); st.R = gyRoutine(S, P, nx); var s0 = st.R.m[0].p(0); go(nx, s0.x, P.gy, 1); st.ph = 'walk'; st.lab = ''; }
        var a = st.perf; if (!a) return;
        if (st.ph === 'walk') { if (D(a, { x: a.tx, y: a.ty }) < 3) { st.ph = 'go'; st.mi = 0; st.mt = now; a.anim = true; a.y = P.gy; } return; }
        if (st.ph === 'go') { gyRun(S, ev, st, P, a, now); return; }
        if (st.ph === 'judge' && now - st.pt > 2300) { a.anim = false; a.tx = a.x; a.ty = a.y; gyNext(S, ev, a); st.perf = null; st.ph = 'idle'; st.lab = ''; }
      });
      gyLine(S, G);
    }
    function gyRun(S, ev, st, P, a, now) {
      var R = st.R; a.y = P.gy;
      if (st.fall) {
        var fz = st.fall, t = (now - fz.t0) / 1000;
        gyPut(a, t < 0.35 ? { x: fz.x, z: fz.z * (1 - t / 0.35), f: 1.45 * t / 0.35 } : t < 1.15 ? { x: fz.x, z: 0, f: 1.45 } : { x: fz.x, z: 0, f: 1.45 * Math.max(0, 1 - (t - 1.15) / 0.3) });
        if (t < 1.45) return;
        st.fall = null; var nxt = R.m[st.mi + 1];
        if (!nxt || nxt.n === 'LANDING') { st.mi = R.m.length; }
        else { var tg = nxt.p(0), A = { x: fz.x, z: 0, f: 0 }; if (tg.z > 2 || Math.abs(tg.x - fz.x) > 4) R.m.splice(st.mi + 1, 0, { n: tg.z > 2 ? 'REMOUNT' : 'BACK TO IT', d: 0.6, p: function (q) { return { x: gyL(A.x, tg.x, q), z: gyL(0, tg.z, q) + arc(q, 8 * P.u), f: gyL(0, tg.f || 0, q), d: 1, mv: q < 1 }; } }); st.mi++; }
        st.mt = now;
      }
      var Mv = R.m[st.mi];
      if (!Mv) { gyJudge(S, ev, st, P, a, now); return; }
      var u = (now - st.mt) / (Mv.d * 1000);
      if (st.mi === R.fallI && !R.fell && u >= (Mv.fu || 0.7)) { R.fell = true; var pf = Mv.p(Math.min(1, u)); st.fall = { t0: now, x: pf.x, z: Math.max(0, pf.z) }; st.lab = 'FALL'; st.labT = now; return; }
      if (u >= 1) { st.mi++; st.mt = now; if (st.mi >= R.m.length) { gyJudge(S, ev, st, P, a, now); return; } Mv = R.m[st.mi]; u = 0; }
      var p = Mv.p(Math.max(0, Math.min(1, u))); if (st.mi === R.wobI) p.f = (p.f || 0) + Math.sin(u * 28) * 0.38 * (1 - u);
      gyPut(a, p); st.lab = Mv.n; st.labT = now;
    }
    function gyJudge(S, ev, st, P, a, now) {
      var R = st.R, nm = nameOf(a); a.flip = 0; a.z = 0; a.moving = false; st.ph = 'judge'; st.pt = now; st.lab = '';
      if (R.rex) { st.card = { t: now, v: 'NO SCORE', s: 'ARMS TOO SHORT' }; say('T-REX CAN’T REACH THE ' + GYEN[ev] + '!'); return; }
      var k = Math.min(1, ath(a) / 1.3), E = 8.15 + 0.85 * k + Math.random() * 0.45 - (R.fell ? 1 : 0) - (R.wobI != null ? 0.3 : 0) - (R.step ? 0.1 : 0);
      if (a === S.rex && S.rexS === 2) E = 9.3 + Math.random() * 0.15;
      E = Math.max(5, Math.min(9.8, Math.round(E * 1000) / 1000)); var tot = Math.round((R.D + E) * 1000) / 1000;
      st.card = { t: now, v: tot.toFixed(3), s: 'D ' + R.D.toFixed(1) + '  E ' + E.toFixed(3), bad: R.fell ? 'FALL −1.0' : R.wobI != null ? 'WOBBLE' : R.step ? 'STEP' : '' };
      var key = nm; if (!S.best[key] || tot > S.best[key]) S.best[key] = tot;
      if (a === S.rex && S.rexS === 2) say('T-REX NAILS THE BEAM! ' + tot.toFixed(3));
    }
    function gyDrawBack(c, S, F, now) {
      var G = gyGeo(F), ink = INK(), steel = DARK() ? '#94a3b8' : '#64748b', pad = DARK() ? 'rgba(148,163,184,.22)' : 'rgba(148,163,184,.3)';
      GYEV.forEach(function (ev) {
        var P = G[ev], u = P.u, gy = P.gy, X = P.X; c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
        function mat(a, b) { c.fillStyle = pad; c.beginPath(); rr(c, a, gy - 1, b - a, 4 * u, 2); c.fill(); }
        function aframe(x, h, s) { line(c, [[x - s * u, gy], [x, gy - h], [x + s * u, gy]], steel, 1.6); }
        function bar(x, h) { c.strokeStyle = ink; c.lineWidth = 1.4; c.fillStyle = '#e2e8f0'; c.beginPath(); c.arc(x, gy - h, 2.4 * u, 0, 6.283); c.fill(); c.stroke(); }
        if (ev === 'vault') { line(c, [[X(0.08), gy + 1], [X(0.48), gy + 1]], pad, 3); mat(X(0.66), X(0.97)); c.fillStyle = '#e2e8f0'; c.strokeStyle = ink; c.lineWidth = 1; c.beginPath(); c.moveTo(X(0.47), gy); c.lineTo(X(0.53), gy - 4 * u); c.lineTo(X(0.53), gy); c.closePath(); c.fill(); c.stroke(); var VH = GYH.vault * u; line(c, [[X(0.6), gy], [X(0.6), gy - VH]], steel, 2.4); line(c, [[X(0.6) - 7 * u, gy], [X(0.6) + 7 * u, gy]], steel, 2); c.fillStyle = '#f1f5f9'; c.beginPath(); rr(c, X(0.6) - 10 * u, gy - VH - 4 * u, 20 * u, 6 * u, 3 * u); c.fill(); c.stroke(); }
        if (ev === 'ubars') { mat(X(0.2), X(0.97)); aframe(X(0.36), GYH.ubL * u, 12); aframe(X(0.56), GYH.ubH * u, 14); bar(X(0.36), GYH.ubL * u); bar(X(0.56), GYH.ubH * u); }
        if (ev === 'beam') { mat(X(0.1), X(0.97)); var BH = GYH.beam * u; [X(0.26), X(0.64)].forEach(function (x) { line(c, [[x - 4 * u, gy], [x, gy - BH], [x + 4 * u, gy]], steel, 1.6); }); c.fillStyle = '#d6b48c'; c.strokeStyle = ink; c.lineWidth = 1.1; c.beginPath(); rr(c, X(0.18), gy - BH - 1, X(0.72) - X(0.18), 4 * u, 1.5); c.fill(); c.stroke(); }
        if (ev === 'floor') { c.fillStyle = DARK() ? 'rgba(59,130,246,.14)' : 'rgba(59,130,246,.09)'; c.beginPath(); rr(c, X(0.04), gy - 2, X(0.96) - X(0.04), 6 * u, 2); c.fill(); c.setLineDash([4, 4]); c.strokeStyle = 'rgba(59,130,246,.45)'; c.lineWidth = 1; c.stroke(); c.setLineDash([]); }
        if (ev === 'pommel') { mat(X(0.25), X(0.9)); var PH = GYH.pommel * u, hx = X(0.5); line(c, [[hx, gy], [hx, gy - PH + 4 * u]], steel, 2.4); line(c, [[hx - 9 * u, gy], [hx + 9 * u, gy]], steel, 2); c.fillStyle = '#a16207'; c.strokeStyle = ink; c.lineWidth = 1.1; c.beginPath(); rr(c, hx - 24 * u, gy - PH, 48 * u, 8 * u, 4 * u); c.fill(); c.stroke(); [-6, 6].forEach(function (o) { c.strokeStyle = ink; c.lineWidth = 1.6; c.beginPath(); c.arc(hx + o * u, gy - PH, 3 * u, Math.PI, 0); c.stroke(); }); }
        if (ev === 'rings') { mat(X(0.3), X(0.95)); var RH = GYH.rings * u, rx = X(0.5), top = gy - RH - 24 * u; line(c, [[rx - P.w * 0.2, gy], [rx - P.w * 0.2, top], [rx + P.w * 0.2, top], [rx + P.w * 0.2, gy]], steel, 1.8); [-3, 3].forEach(function (o) { line(c, [[rx + o * u, top], [rx + o * u, gy - RH - 3 * u]], 'rgba(100,116,139,.8)', 0.9); c.strokeStyle = '#a16207'; c.lineWidth = 1.6; c.beginPath(); c.arc(rx + o * u, gy - RH, 2.6 * u, 0, 6.283); c.stroke(); }); }
        if (ev === 'pbars') { mat(X(0.2), X(0.95)); var PB = GYH.pbars * u; [X(0.36), X(0.64)].forEach(function (x) { line(c, [[x, gy], [x, gy - PB]], steel, 2); }); line(c, [[X(0.3), gy - PB], [X(0.7), gy - PB]], '#a16207', 2.6); line(c, [[X(0.31), gy - PB + 3 * u], [X(0.69), gy - PB + 3 * u]], 'rgba(161,98,7,.55)', 2); }
        if (ev === 'hbar') { mat(X(0.25), X(0.97)); aframe(X(0.45), GYH.hbar * u, 16); bar(X(0.45), GYH.hbar * u); }
        c.font = '800 ' + Math.round(8 + u) + 'px system-ui,sans-serif'; c.textAlign = 'center'; c.fillStyle = DARK() ? 'rgba(226,232,240,.6)' : 'rgba(15,23,42,.5)'; c.fillText(GYEN[ev] + ' · ' + GYMW[ev], P.cx, Math.min(P.y0 + P.h - 4, gy + 32 * u));
        c.restore();
      });
    }
    function gyDrawFront(c, S, F, now) {
      var G = gyGeo(F), ink = INK();
      GYEV.forEach(function (ev) {
        var st = S.st[ev], P = G[ev], u = P.u, a = st.perf; c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
        if (a && st.lab && (st.ph === 'go' || st.lab === 'FALL')) { var ly = Math.max(P.y0 + 8, a.y - (a.z || 0) - topOf(a) - 10); c.font = '800 9px system-ui,sans-serif'; c.lineWidth = 3; c.strokeStyle = DARK() ? '#0f172a' : '#fff'; c.strokeText(st.fall ? 'FALL' : st.lab, a.x, ly); c.fillStyle = st.fall ? '#dc2626' : (DARK() ? '#e2e8f0' : '#0e7490'); c.fillText(st.fall ? 'FALL' : st.lab, a.x, ly); }
        if (st.card && now - st.card.t < 2400) { var cy = Math.max(P.y0 + 16, P.gy - 76 * u), w = 74, h = st.card.bad ? 40 : 30; c.fillStyle = DARK() ? 'rgba(15,23,42,.92)' : 'rgba(255,255,255,.96)'; c.strokeStyle = 'rgba(14,116,144,.55)'; c.lineWidth = 1; c.beginPath(); rr(c, P.cx - w / 2, cy - 15, w, h, 6); c.fill(); c.stroke(); c.fillStyle = DARK() ? '#67e8f9' : '#0e7490'; c.font = '900 13px system-ui,sans-serif'; c.fillText(st.card.v, P.cx, cy - 4); c.font = '700 8px system-ui,sans-serif'; c.fillStyle = DARK() ? '#cbd5e1' : '#475569'; c.fillText(st.card.s, P.cx, cy + 7); if (st.card.bad) { c.fillStyle = '#dc2626'; c.fillText(st.card.bad, P.cx, cy + 17); } }
        c.restore();
      });
    }
    // ---- v20: the players run in the lanes between the rows of names; they cross a row only through a gap, or the letters knock them over
    function bands(now) {
      var S = SPORT; if (S && S._bt === now) return S._bands; var F = field(), out = [];
      rowSpans.forEach(function (L) { if (L.y == null) return; var y0 = L.y - 6, y1 = L.y + 15; if (y1 < F.y0 - 30 || y0 > F.y1 + 30) return; out.push({ y0: y0, y1: y1, sp: L.slice().sort(function (p, q) { return p.x0 - q.x0; }) }); });
      if (S) { S._bt = now; S._bands = out; } return out;
    }
    function lanes(F) { var B = bands(performance.now()), L = [], top = F.y0; B.filter(function (b) { return b.y1 > F.y0 && b.y0 < F.y1; }).forEach(function (b) { if (b.y0 - top > 20) L.push({ y0: top, y1: b.y0 - 2 }); top = b.y1 + 2; }); if (F.y1 - top > 20) L.push({ y0: top, y1: F.y1 }); L.forEach(function (l) { l.cy = (l.y0 + l.y1) / 2; l.h = l.y1 - l.y0; }); return L.length ? L : [{ y0: F.y0, y1: F.y1, cy: F.cy, h: F.h }]; }
    function gaps(b, need) { var F = field(), lo = F.x0 - 10, hi = F.x1 + 10, G = [], x = -1e4; b.sp.forEach(function (s) { G.push({ a: x, b: s.x0 }); x = Math.max(x, s.x1); }); G.push({ a: x, b: 1e4 }); return G.map(function (gp) { return { a: Math.max(lo, gp.a), b: Math.min(hi, gp.b) }; }).filter(function (gp) { return gp.b - gp.a > need; }); }
    function laneSteer(a, now) { // returns where to head right now so the path only crosses rows through gaps
      var B = bands(now), tx = a.tx, ty = a.ty;
      B.forEach(function (b) { if (ty > b.y0 - 2 && ty < b.y1 + 2) ty = (ty - b.y0 < b.y1 - ty) ? b.y0 - 4 : b.y1 + 4; });
      for (var i = 0; i < B.length; i++) {
        var b = B[i], up = a.y > b.y1 && ty < b.y0, down = a.y < b.y0 && ty > b.y1, inside = a.y >= b.y0 && a.y <= b.y1; if (!up && !down && !inside) continue;
        var mg = 8 + 36 * 34 / Math.max(20, field().w / 10 * ath(a) * (a.spk || 1)), want = a.x + (tx - a.x) * 0.35, G = gaps(b, mg * 2), best = null, bd = 1e9; G.forEach(function (gp) { var c = Math.max(gp.a + mg, Math.min(gp.b - mg, want)), d = Math.abs(c - a.x) + Math.abs(c - want) * 0.5; if (d < bd) { bd = d; best = { c: c, a: gp.a, b: gp.b }; } });
        if (!best) continue; if (inside) return { x: best.c, y: ty };
        var edge = up ? b.y1 + 5 : b.y0 - 5;
        if (a.x < best.a + mg || a.x > best.b - mg) return { x: best.c, y: Math.abs(a.y - edge) < 30 ? edge : a.y + (edge - a.y) * 0.5 };
        return { x: best.c, y: up ? b.y0 - 6 : b.y1 + 6 };
      }
      return { x: tx, y: ty };
    }
    function letterKnock(a, now) {
      if (a.fly || (a.down && now < a.down)) return; var B = bands(now);
      for (var i = 0; i < B.length; i++) { var b = B[i]; if (a.y <= b.y0 || a.y >= b.y1) continue; for (var k = 0; k < b.sp.length; k++) { var s = b.sp[k]; if (a.x > s.x0 - 3 && a.x < s.x1 + 3) {
        a.down = now + 1000; a.flip = 1.35; (function (p) { setTimeout(function () { if (p.down && performance.now() >= p.down - 30) p.flip = 0; }, 1000); })(a); a.y = (a.y - b.y0 < b.y1 - a.y) ? b.y0 - 3 : b.y1 + 3; pows.push({ x: a.x, y: a.y - 8, t: now });
        var S = SPORT; if (S && now - (S.knockT || 0) > 2500) { S.knockT = now; say('KNOCKED OVER BY THE LETTERS!'); } if (S && S.ball.held === a) { if (S.t === 'football' && S.car === a && S.phase === 'live') fbDead(S, field(), a.x, now, 'DOWNED BY THE LETTERS'); else { S.ball.held = null; S.ball.vx = (Math.random() - 0.5) * 60; S.ball.vy = 0; } }
        return; } } }
    }
    function moveP(a, F, now, dt) {
      if (a.tx == null || a.anim) return;
      if (a.down && now < a.down) { a.moving = false; return; }
      var st = { x: a.tx, y: a.ty }, dx = st.x - a.x, dy = st.y - a.y, d = Math.hypot(dx, dy), v = F.w / 10 * Math.pow(ath(a), 1.5) * (a.spk || 1) * (a.slow && now < a.slow ? 0.3 : 1);
      if (d > 1.2) { var s = Math.min(d, v * dt); a.x += dx / d * s; a.y += dy / d * s; if (Math.abs(dx) > 0.6) a.dir = dx > 0 ? 1 : -1; a.moving = true; } else { a.moving = false; if (a.face) a.dir = a.face; }
      a.x = Math.max(F.x0 - 30, Math.min(F.x1 + 30, a.x));
    }

    // ---- basketball playbook: real half-court sets; feet from the baseline (u) and from the middle (v); roles 1 to 5
    var BBPLAYS = [
      { n: 'PICK AND ROLL', s: [{ d: 1.4, p: { 1: [28, 0], 2: [21, 19], 3: [4, -22], 4: [21, -19], 5: [19, 6] }, b: 1 }, { d: 1.2, p: { 5: [25, 3] }, b: 1 }, { d: 1.3, p: { 1: [18, 12], 5: [8, 2] }, b: 1 }, { d: 0.8, b: 5, shot: 5 }] },
      { n: 'GIVE AND GO', s: [{ d: 1.4, p: { 1: [28, 0], 2: [21, 19], 3: [4, -22], 4: [21, -19], 5: [7, -6] }, b: 1 }, { d: 1, b: 2 }, { d: 1.3, p: { 1: [6, 2] }, b: 2 }, { d: 0.8, b: 1, shot: 1 }] },
      { n: 'BACKDOOR CUT', s: [{ d: 1.4, p: { 1: [28, 0], 2: [24, 19], 3: [4, -22], 4: [21, -19], 5: [19, -4] }, b: 1 }, { d: 0.9, b: 5, p: { 2: [26, 21] } }, { d: 1.1, p: { 2: [5, 3] }, b: 5 }, { d: 0.8, b: 2, shot: 2 }] },
      { n: 'HORNS', s: [{ d: 1.4, p: { 1: [28, 0], 2: [4, 22], 3: [4, -22], 4: [19, 8], 5: [19, -8] }, b: 1 }, { d: 1, b: 4 }, { d: 1.2, p: { 5: [6, -3], 1: [24, -14] }, b: 4 }, { d: 0.8, b: 5, shot: 5 }] },
      { n: 'FLEX CUT', s: [{ d: 1.4, p: { 1: [24, -10], 2: [24, 10], 3: [5, -14], 4: [7, -6], 5: [19, 12] }, b: 1 }, { d: 1.3, p: { 3: [5, 6] }, b: 1 }, { d: 0.8, b: 3, shot: 3 }] },
      { n: 'UCLA CUT', s: [{ d: 1.4, p: { 1: [28, 0], 2: [21, 19], 3: [4, -22], 4: [21, -19], 5: [19, -4] }, b: 1 }, { d: 1, b: 2 }, { d: 1.3, p: { 1: [6, 4] }, b: 2 }, { d: 0.8, b: 1, shot: 1 }] },
      { n: 'FLOPPY', s: [{ d: 1.4, p: { 1: [28, 0], 2: [4, 0], 3: [21, -19], 4: [7, 6], 5: [7, -6] }, b: 1 }, { d: 1.4, p: { 2: [21, 20] }, b: 1 }, { d: 0.9, b: 2, shot: 2 }] },
      { n: 'DRIVE AND KICK', s: [{ d: 1.4, p: { 1: [28, 0], 2: [21, 19], 3: [4, -22], 4: [21, -19], 5: [4, 22] }, b: 1 }, { d: 1.4, p: { 1: [12, 0] }, b: 1 }, { d: 0.9, b: 3, shot: 3 }] },
      { n: 'POST UP', s: [{ d: 1.4, p: { 1: [24, 12], 2: [21, -19], 3: [4, -22], 4: [26, -4], 5: [8, 7] }, b: 1 }, { d: 1, b: 5 }, { d: 1.2, p: { 5: [5, 4] }, b: 5 }, { d: 0.6, b: 5, shot: 5 }] },
      { n: 'PICK AND POP', s: [{ d: 1.4, p: { 1: [28, 0], 2: [21, 19], 3: [4, 22], 4: [7, 6], 5: [19, -6] }, b: 1 }, { d: 1.1, p: { 5: [25, -3] }, b: 1 }, { d: 1.2, p: { 1: [16, -10], 5: [23, -15] }, b: 1 }, { d: 0.8, b: 5, shot: 5 }] },
      { n: 'SPAIN PICK AND ROLL', s: [{ d: 1.4, p: { 1: [28, 0], 2: [4, 22], 3: [4, -22], 4: [17, 0], 5: [21, 6] }, b: 1 }, { d: 1.2, p: { 5: [25, 3], 4: [22, 2] }, b: 1 }, { d: 1.2, p: { 1: [18, 12], 5: [7, 1], 4: [24, -6] }, b: 1 }, { d: 0.8, b: 4, shot: 4 }] },
      { n: 'HAMMER', s: [{ d: 1.4, p: { 1: [28, 0], 2: [21, 19], 3: [4, -22], 4: [21, -19], 5: [7, 6] }, b: 1 }, { d: 1.3, p: { 1: [9, 16], 3: [3, -20] }, b: 1 }, { d: 0.7, p: { 3: [2, -22] }, b: 3, shot: 3 }] }
    ];
    function bbPt(F, t, u, v) { var G = bbGeo(F), side = t ? -1 : 1, base = side > 0 ? F.x1 : F.x0; return { x: base - side * (u / 47) * (F.w / 2), y: F.cy + (v / 25) * F.h * 0.46 }; }
    function bbRunPlay(S, F, now) { // returns true while a set is running
      var P = S.bbp, o = S.off, off = S.teams[o], B = S.ball; if (!P) return false;
      var st = P.s[P.k]; if (!st) { S.bbp = null; return false; } var rp = function (r) { return bbRole(S, o, r); };
      if (!P.st) { P.st = now; if (st.p) Object.keys(st.p).forEach(function (r) { var a = rp(+r); if (a) { var q = bbPt(F, o, st.p[r][0], st.p[r][1]); go(a, q.x, q.y, 1); } });
        var who = rp(st.b || 1) || rp(1) || off[0]; if (B.held && B.held !== who && B.held.team === o && !B.fl) bbPassTo(S, F, B.held, who, now); }
      if (st.shot && B.held && B.held === (rp(st.shot) || rp(1) || off[0])) { var a = B.held, G = bbGeo(F), d0 = Math.hypot(G.h[o] - a.x, F.cy - a.y), cd = near(S.teams[1 - o], a), open = !cd || D(cd, a) > 20, three = d0 > G.r3; S.bbp = null; bbShoot(S, F, a, now, three ? 3 : 2, (d0 < 28 ? 0.62 : three ? 0.38 : 0.48) * (open ? 1 : 0.7) * (0.85 + 0.15 * Math.min(1.4, ath(a)))); return true; }
      if (now - P.st > st.d * 1000 && !B.fl) { P.k++; P.st = 0; if (P.k >= P.s.length) { S.bbp = null; return false; } }
      return true;
    }

    // ---- football playbook: calls chosen by down and distance
    var FBPLAYS = { run: [{ n: 'INSIDE DIVE', r: 'dive' }, { n: 'TOSS SWEEP', r: 'sweep' }, { n: 'COUNTER', r: 'counter' }, { n: 'DRAW', r: 'draw' }], pass: [{ n: 'FOUR VERTICALS', w: ['go', 'go'], b: 'wheel' }, { n: 'SLANTS', w: ['slant', 'slant'], b: 'flat' }, { n: 'MESH', w: ['mesh', 'mesh'], b: 'flat' }, { n: 'SMASH', w: ['corner', 'hitch'], b: null }, { n: 'CURL FLAT', w: ['curl', 'curl'], b: 'flat' }, { n: 'POST CORNER', w: ['post', 'corner'], b: null }, { n: 'PLAY ACTION DEEP', w: ['go', 'post'], b: null, pa: true }, { n: 'RB SCREEN', w: ['go', 'go'], b: 'screen', quick: true }], short: [{ n: 'QB SNEAK', r: 'sneak' }] };

    // ---- skyball: our own flying game; riders on winged mounts pass the skyball through hoops, beaters swat bumpers, seekers chase the firefly
    function skGeo(F) { var y0 = F.y0, y1 = F.y1, cy = (y0 + y1) / 2, h = y1 - y0; return { x0: F.x0, x1: F.x1, y0: y0, y1: y1, cy: cy, h: h, w: F.w, hoops: [[0, 1, 2].map(function (k) { return { x: F.x0 + F.w * 0.035, y: cy + (k - 1) * h * 0.2 }; }), [0, 1, 2].map(function (k) { return { x: F.x1 - F.w * 0.035, y: cy + (k - 1) * h * 0.2 }; })] }; }
    var SKROLE = ['SEEK', 'KEEP', 'CHASE', 'CHASE', 'BEAT', 'CHASE', 'BEAT'];
    function skInit(S, F) {
      var K = skGeo(F); S.first = 'play'; S.info = 'SKYBALL · GOALS 10 · FIREFLY 30';
      [0, 1].forEach(function (t) { S.teams[t].forEach(function (a, i) { a.pos = SKROLE[i] || 'CHASE'; a.fly = true; a.mount = true; var d = t ? -1 : 1; go(a, (t ? K.x1 : K.x0) + d * K.w * (0.12 + (i % 3) * 0.08), K.y0 + (i + 1) / (S.teams[t].length + 1) * K.h); }); });
      S.ball = { x: (K.x0 + K.x1) / 2, y: K.cy, z: 0, vx: 0, vy: 0, held: null, fl: null };
      S.bump = [0, 1].map(function (k) { return { x: (K.x0 + K.x1) / 2, y: K.y0 + K.h * (0.25 + k * 0.5), vx: (k ? -1 : 1) * 160, vy: 60, hitT: 0 }; });
      S.fire = { x: (K.x0 + K.x1) / 2, y: K.cy, vx: 0, vy: 0, on: false, t0: performance.now() };
    }
    function skStep(S, F, now, dt) {
      var K = skGeo(F), B = S.ball;
      S.players.forEach(function (a) { a.z = 26 + Math.sin(now / 260 + a.seed * 3) * 5; });
      if (S.phase === 'reset') { if (now - S.pt > 2600) { skInit(S, F); S.phase = 'play'; } return; }
      var bump = S.bump, fire = S.fire;
      bump.forEach(function (b) { if (now > b.hitT + 1200) { var tgt = b.tgt; if (!tgt || Math.random() < dt * 0.3) tgt = b.tgt = pick(S.players); var l = Math.hypot(tgt.x - b.x, tgt.y - b.y) || 1; b.vx += (tgt.x - b.x) / l * 260 * dt; b.vy += (tgt.y - b.y) / l * 260 * dt; } var sp = Math.hypot(b.vx, b.vy), mx = 230; if (sp > mx) { b.vx *= mx / sp; b.vy *= mx / sp; } b.x += b.vx * dt; b.y += b.vy * dt; if (b.x < K.x0 || b.x > K.x1) b.vx *= -1; if (b.y < K.y0 || b.y > K.y1) b.vy *= -1; b.x = Math.max(K.x0, Math.min(K.x1, b.x)); b.y = Math.max(K.y0, Math.min(K.y1, b.y));
        S.players.forEach(function (a) { if (D(a, b) > 12 || (a.down && now < a.down)) return; if (a.pos === 'BEAT') { var foes = S.teams[1 - a.team], f = pick(foes); var l2 = Math.hypot(f.x - b.x, f.y - b.y) || 1; b.vx = (f.x - b.x) / l2 * 330; b.vy = (f.y - b.y) / l2 * 330; b.hitT = now; a.kickT = now; b.tgt = f; } else if (now - b.hitT > 300 || b.tgt === a) { a.down = now + 1300; a.flip = 6.28; (function (p) { setTimeout(function () { p.flip = 0; }, 1300); })(a); pows.push({ x: a.x, y: a.y - a.z, t: now }); if (B.held === a) { B.held = null; B.vx = (Math.random() - 0.5) * 120; B.vy = (Math.random() - 0.5) * 120; } if (now - (S.bmsgT || 0) > 3000) { S.bmsgT = now; say('BUMPED! ' + nameOf(a)); } b.vx *= -1; b.vy *= -1; b.hitT = now; } }); });
      if (!fire.on && now - fire.t0 > 15000) { fire.on = true; say('THE FIREFLY IS LOOSE!'); }
      if (fire.on) { if (Math.random() < dt * 1.5) { fire.vx = (Math.random() - 0.5) * 520; fire.vy = (Math.random() - 0.5) * 380; } fire.x += fire.vx * dt; fire.y += fire.vy * dt; if (fire.x < K.x0 || fire.x > K.x1) fire.vx *= -1; if (fire.y < K.y0 || fire.y > K.y1) fire.vy *= -1; fire.x = Math.max(K.x0, Math.min(K.x1, fire.x)); fire.y = Math.max(K.y0, Math.min(K.y1, fire.y)); }
      if (!B.held && !B.fl) { B.x += B.vx * dt; B.y += B.vy * dt; B.vx *= Math.pow(0.4, dt); B.vy *= Math.pow(0.4, dt); B.y = Math.max(K.y0, Math.min(K.y1, B.y)); B.x = Math.max(K.x0, Math.min(K.x1, B.x)); var got = near(S.players.filter(function (a) { return (a.pos === 'CHASE' || a.pos === 'KEEP') && !(a.down && now > 0 && now < a.down); }), B); if (got && D(got, B) < 12) { B.held = got; got.dec = now + 400; } }
      B.z = B.held ? B.held.z + 6 : 24;
      var H = B.held;
      [0, 1].forEach(function (t) {
        var tm = S.teams[t], foes = S.teams[1 - t], d = t ? -1 : 1, mine = K.hoops[t], theirs = K.hoops[1 - t], have = H && H.team === t;
        var chasers = tm.filter(function (a) { return a.pos === 'CHASE'; }), hunter = have ? null : near(chasers, H || B);
        tm.forEach(function (a, i) {
          if (a.down && now < a.down) return;
          if (a.pos === 'SEEK') { if (fire.on) { go(a, fire.x, fire.y, 1.25); if (D(a, fire) < 10 && Math.random() < 0.025 * ath(a)) { S.score[t] += 30; say('FIREFLY CAUGHT! ' + TEAMN[t] + ' +30'); S.phase = 'reset'; S.pt = now; fire.on = false; } } else go(a, (K.x0 + K.x1) / 2 + Math.sin(now / 1500 + t * 3) * K.w * 0.2, K.y0 + 20 + t * (K.h - 40), 0.6); return; }
          if (a.pos === 'KEEP') { var hy = Math.max(mine[0].y, Math.min(mine[2].y, (H || B).y)); go(a, mine[1].x + d * 18, hy, 1.1); if (a === H) { if (now > (a.dec || 0)) { var tg = pick(chasers); if (tg) skPass(S, a, tg, now); } } return; }
          if (a.pos === 'BEAT') { var bb = bump[0], bd = D(a, bump[0]); if (D(a, bump[1]) < bd) bb = bump[1]; var mateNear = tm.some(function (m) { return m !== a && D(m, bb) < 90; }); go(a, mateNear ? bb.x : a.x + (bb.x - a.x) * 0.5, mateNear ? bb.y : a.y + (bb.y - a.y) * 0.5, 1.1); return; }
          if (a === H) { var th = near(foes, a), ty = theirs[1].y + Math.sin(now / 500 + i) * 40; if (th && D(th, a) < 50) ty = a.y + (a.y > th.y ? 50 : -50); go(a, theirs[1].x - d * K.w * 0.16, Math.max(K.y0, Math.min(K.y1, ty)), 1.05);
            if (now > (a.dec || 0)) { a.dec = now + 400 + Math.random() * 400; if (Math.abs(a.x - theirs[1].x) < K.w * 0.24) { skShoot(S, K, a, now); return; } if (th && D(th, a) < 34) { var mt = chasers.filter(function (m) { return m !== a; }); if (mt.length) skPass(S, a, pick(mt), now); } } return; }
          if (a === hunter) { var tg2 = H || B; go(a, tg2.x, tg2.y, 1.15); if (H && D(a, H) < 11 && now > (a.tk || 0)) { a.tk = now + 900; if (Math.random() < 0.3) { B.held = a; a.dec = now + 400; say('STOLEN!'); } } return; }
          go(a, have ? theirs[1].x - d * K.w * (0.25 + (i % 3) * 0.07) : (K.x0 + K.x1) / 2 - d * K.w * 0.1, K.y0 + ((i % 3) + 1) / 4 * K.h + Math.sin(now / 700 + i) * 20, 0.9);
        });
      });
    }
    function skPass(S, a, m, now) { var B = S.ball, dist = D(a, m), dur = 250 + dist * 1.8; a.kickT = now; a.dec = now + 500; m.recv = now + dur; throwB(B, m.x, m.y, dur, 14, function () { if (D(m, B) < 22 && !(m.down && performance.now() < m.down)) B.held = m; else { B.vx = 0; B.vy = 0; } }, 24); }
    function skShoot(S, K, a, now) {
      var B = S.ball, t = a.team, hp = pick(K.hoops[1 - t]), kp = S.teams[1 - t].filter(function (k) { return k.pos === 'KEEP'; })[0], dur = 300 + D(a, hp) * 1.5; a.kickT = now; say('SHOT AT THE HOOP!');
      throwB(B, hp.x, hp.y, dur, 18, function () { var t2 = performance.now(); if (kp && !(kp.down && t2 < kp.down) && Math.abs(kp.y - hp.y) < 26 && Math.random() < 0.5) { B.held = kp; kp.dec = t2 + 700; say('BLOCKED BY THE KEEPER!'); return; } S.score[t] += 10; say('GOAL! ' + TEAMN[t] + ' +10'); B.x = (K.x0 + K.x1) / 2; B.y = K.cy; B.vx = B.vy = 0; var r = S.teams[1 - t].filter(function (k) { return k.pos === 'KEEP'; })[0]; if (r) { B.held = r; r.dec = t2 + 900; } }, 30);
    }
    function drawSkyball(c, S, now) { // hoops, bumpers and the firefly
      var F = field(), K = skGeo(F), ink = INK();
      K.hoops.forEach(function (H2, t) { H2.forEach(function (h) { c.save(); c.strokeStyle = '#94a3b8'; c.lineWidth = 3; c.beginPath(); c.moveTo(h.x, h.y + 40); c.lineTo(h.x, h.y - 18); c.stroke(); c.strokeStyle = ink; c.lineWidth = 1.5; c.fillStyle = 'rgba(0,0,0,0)'; c.beginPath(); c.ellipse(h.x, h.y - 30, 5, 13, 0, 0, 6.283); c.lineWidth = 4; c.strokeStyle = TEAMC[t]; c.stroke(); c.lineWidth = 1.2; c.strokeStyle = ink; c.stroke(); c.restore(); }); });
      (S.bump || []).forEach(function (b) { c.save(); c.fillStyle = 'rgba(15,23,42,.15)'; c.beginPath(); c.ellipse(b.x, b.y + 22, 5, 2, 0, 0, 6.283); c.fill(); c.fillStyle = '#334155'; c.strokeStyle = ink; c.lineWidth = 1.2; c.beginPath(); c.arc(b.x, b.y - 8, 5.5, 0, 6.283); c.fill(); c.stroke(); dot(c, b.x - 2, b.y - 10, 1.3, '#94a3b8'); c.restore(); });
      var f = S.fire; if (f && f.on) { c.save(); var gl = c.createRadialGradient(f.x, f.y - 20, 0, f.x, f.y - 20, 14); gl.addColorStop(0, 'rgba(253,224,71,.95)'); gl.addColorStop(1, 'rgba(253,224,71,0)'); c.fillStyle = gl; c.beginPath(); c.arc(f.x, f.y - 20, 14, 0, 6.283); c.fill(); dot(c, f.x, f.y - 20, 3, '#facc15'); var wf = Math.sin(now / 30) * 4; c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(f.x - 4, f.y - 22, 4, 1.6 + wf * 0.2, -0.5, 0, 6.283); c.ellipse(f.x + 4, f.y - 22, 4, 1.6 - wf * 0.2, 0.5, 0, 6.283); c.stroke(); c.restore(); }
      var B = S.ball; c.save(); c.fillStyle = 'rgba(15,23,42,.15)'; c.beginPath(); c.ellipse(B.x, B.y + 2, 4, 1.6, 0, 0, 6.283); c.fill(); c.fillStyle = '#dc2626'; c.strokeStyle = ink; c.lineWidth = 1.2; c.beginPath(); c.arc(B.x, B.y - (B.z || 0), 5, 0, 6.283); c.fill(); c.stroke(); c.restore();
    }
    function drawMount(c, a, now) { // a winged mount in the team colour, under the rider
      var col = a.team != null ? TEAMC[a.team] : '#a78bfa', x = a.x, y = a.y - (a.z || 0) + 2, fl = Math.sin(now / 90 + a.seed * 5), ink = INK();
      c.save(); c.fillStyle = 'rgba(15,23,42,.13)'; c.beginPath(); c.ellipse(a.x, a.y + 2, 12, 3, 0, 0, 6.283); c.fill();
      c.translate(x, y); c.scale(a.dir || 1, 1); c.strokeStyle = ink; c.lineWidth = 1.5; c.lineJoin = 'round';
      blob(c, '#fff', function () { c.moveTo(-4, -2); c.lineTo(-14, -12 - fl * 8); c.lineTo(-2, -6); c.closePath(); });
      blob(c, col, function () { c.ellipse(0, 0, 13, 4.5, 0, 0, 6.283); });
      blob(c, col, function () { c.arc(13, -3, 4, 0, 6.283); }); dot(c, 14.5, -4, 0.8, ink);
      blob(c, col, function () { c.moveTo(-12, 0); c.lineTo(-20, -4); c.lineTo(-19, 3); c.closePath(); });
      blob(c, '#fff', function () { c.moveTo(2, -2); c.lineTo(-6, -14 - fl * 8); c.lineTo(6, -5); c.closePath(); });
      c.restore();
    }
    var INIT = { sky: skInit, soccer: soccerInit, football: fbInit, basketball: bbInit, ctf: ctfInit, baseball: bsInit, hide: hsInit, gym: gyInit };
    var STEP = { sky: skStep, soccer: soccerStep, football: fbStep, basketball: bbStep, ctf: ctfStep, baseball: bsStep, hide: hsStep, gym: gyStep };
    // ---- drawing the fields (behind the names) and the balls, flags, hiding places, judges and scoreboard (in front)
    function turf(c, F, a, b, n) { for (var k = 0; k < n; k++) { c.fillStyle = k % 2 ? a : b; c.fillRect(F.x0 + F.w * k / n, F.y0, F.w / n + 0.5, F.h); } }
    function line(c, pts, col, w) { c.strokeStyle = col; c.lineWidth = w || 2; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); }
    function drawSportBack(c, now) { // v27: no field over the site: only goals, end zones and the places that matter
      var S = SPORT; if (!S) return; spSwap(S, true); c.save(); spTx(c); try { drawSportBack0(c, S, now); } finally { c.restore(); spSwap(S, false); }
    }
    function drawSportBack0(c, S, now) {
      var F = field(), ink = INK(); c.lineJoin = 'round'; c.lineCap = 'round';
      function lab(t, x, y) { c.save(); c.translate(x, y); if (S.vert) c.rotate(-Math.PI / 2); c.font = '800 9px system-ui,sans-serif'; c.textAlign = 'center'; c.fillStyle = ink; c.fillText(t, 0, 0); c.restore(); }
      function ticks(x) { line(c, [[x, F.y0], [x, F.y0 + 10]], 'rgba(100,116,139,.6)', 2); line(c, [[x, F.y1], [x, F.y1 - 10]], 'rgba(100,116,139,.6)', 2); }
      if (S.t === 'soccer') {
        var m2 = F.h * 0.14;
        [0, 1].forEach(function (t) { var x = t ? F.x1 : F.x0, sd = t ? 1 : -1; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(Math.min(x, x + sd * 14), F.cy - m2, 14, m2 * 2); for (var q = F.cy - m2 + 6; q < F.cy + m2; q += 6) line(c, [[x, q], [x + sd * 14, q]], 'rgba(100,116,139,.45)', 0.8); for (var q2 = 4; q2 < 14; q2 += 4) line(c, [[x + sd * q2, F.cy - m2], [x + sd * q2, F.cy + m2]], 'rgba(100,116,139,.45)', 0.8); c.strokeStyle = TEAMC[t]; c.lineWidth = 3; c.beginPath(); c.moveTo(x, F.cy - m2); c.lineTo(x + sd * 14, F.cy - m2); c.lineTo(x + sd * 14, F.cy + m2); c.lineTo(x, F.cy + m2); c.stroke(); });
        [[F.x0, F.y0], [F.x1, F.y0], [F.x0, F.y1], [F.x1, F.y1]].forEach(function (p, k) { dot(c, p[0], p[1], 3, k % 2 ? TEAMC[1] : TEAMC[0]); });
      }
      if (S.t === 'football') {
        var G = fbGeo(F); [0, 1].forEach(function (t) { var x0 = t ? G.g1 : F.x0, w = G.g0 - F.x0; c.fillStyle = TEAMC[t]; c.globalAlpha = 0.1; c.fillRect(x0, F.y0, w, F.h); c.globalAlpha = 1; c.setLineDash([6, 5]); c.strokeStyle = TEAMC[t]; c.lineWidth = 1.5; c.strokeRect(x0, F.y0, w, F.h); c.setLineDash([]); lab(TEAMN[t] + ' END ZONE', x0 + w / 2, F.cy); });
        [F.x0 + 2, F.x1 - 2].forEach(function (x) { line(c, [[x, F.cy - F.h * 0.07], [x, F.cy + F.h * 0.07]], '#eab308', 4); dot(c, x, F.cy, 3, '#ca8a04'); });
        if (S.los != null && ['set', 'snap', 'air', 'dead'].indexOf(S.phase) >= 0) { var L0 = S.los0 != null ? S.los0 : S.los, lx = fbX(F, L0); line(c, [[lx, F.y0], [lx, F.y0 + 16]], '#2563eb', 4); line(c, [[lx, F.y1], [lx, F.y1 - 16]], '#2563eb', 4); var fdY = L0 + fbDir(S.off) * S.togo; if (fdY > 0 && fdY < 100) { var fx = fbX(F, fdY); line(c, [[fx, F.y0], [fx, F.y0 + 16]], '#facc15', 4); line(c, [[fx, F.y1], [fx, F.y1 - 16]], '#facc15', 4); } }
      }
      if (S.t === 'basketball') { var bcol = DARK() ? 'rgba(226,232,240,.5)' : 'rgba(15,23,42,.38)'; [0, 1].forEach(function (t) { var P = function (u, v) { var p = bbPt(F, t, u, v); return [p.x, p.y]; }, k, pts = [], p3 = [], a0 = Math.asin(22 / 23.75);
        line(c, [P(0, -8), P(19, -8), P(19, 8), P(0, 8)], bcol, 1.6);
        for (k = 0; k <= 36; k++) { var an = k / 36 * 6.283; pts.push(P(19 + 6 * Math.cos(an), 6 * Math.sin(an))); } line(c, pts, bcol, 1.2);
        p3.push(P(0, -22)); for (k = 0; k <= 48; k++) { var an2 = -a0 + 2 * a0 * k / 48; p3.push(P(5.25 + 23.75 * Math.cos(an2), 23.75 * Math.sin(an2))); } p3.push(P(0, 22)); line(c, p3, bcol, 1.6);
        lab('FREE THROW', P(19, 0)[0] + (t ? -1 : 1) * 0, P(19, -9.5)[1]); lab('3-POINT LINE', P(14, 0)[0], P(14, 21)[1] + 4); }); }
      if (S.t === 'ctf') { var C = ctfGeo(F); ticks(F.cx); C.jail.forEach(function (J) { var w = 54, h = 40; c.fillStyle = 'rgba(148,163,184,.18)'; c.fillRect(J.x - w / 2, J.y - h / 2, w, h); c.strokeStyle = ink; c.lineWidth = 2; c.strokeRect(J.x - w / 2, J.y - h / 2, w, h); for (var bx = J.x - w / 2 + 9; bx < J.x + w / 2; bx += 9) line(c, [[bx, J.y - h / 2], [bx, J.y + h / 2]], 'rgba(15,23,42,.5)', 1.2); lab('JAIL', J.x, J.y - h / 2 - 4); }); C.flag.forEach(function (P, t) { c.strokeStyle = TEAMC[t]; c.lineWidth = 1.5; c.setLineDash([3, 3]); c.beginPath(); c.arc(P.x, P.y, 14, 0, 6.283); c.stroke(); c.setLineDash([]); }); }
      if (S.t === 'baseball') { var BS = bsGeo(F), h = BS.home; c.fillStyle = 'rgba(232,201,160,.6)'; c.beginPath(); c.arc(BS.mound.x, BS.mound.y, 8, 0, 6.283); c.fill(); BS.b.slice(0, 3).forEach(function (b) { c.save(); c.translate(b.x, b.y); c.rotate(Math.PI / 4); c.fillStyle = '#fff'; c.strokeStyle = ink; c.lineWidth = 1.2; c.fillRect(-4.5, -4.5, 9, 9); c.strokeRect(-4.5, -4.5, 9, 9); c.restore(); }); c.fillStyle = '#fff'; c.strokeStyle = ink; c.lineWidth = 1.2; c.beginPath(); c.moveTo(h.x - 5, h.y - 3); c.lineTo(h.x + 5, h.y - 3); c.lineTo(h.x + 5, h.y + 1); c.lineTo(h.x, h.y + 5); c.lineTo(h.x - 5, h.y + 1); c.closePath(); c.fill(); c.stroke(); }
      if (S.t === 'hide') { c.fillStyle = 'rgba(253,230,138,.8)'; c.strokeStyle = ink; c.lineWidth = 1.5; c.beginPath(); c.ellipse(F.cx, F.cy + 10, 30, 14, 0, 0, 6.283); c.fill(); c.stroke(); lab('BASE', F.cx, F.cy + 13); }
      if (S.t === 'gym') gyDrawBack(c, S, F, now);
    }
    function drawBall(c, S, now) {
      var B = S.ball, ink = INK(); if (S.t === 'ctf' || S.t === 'hide' || S.t === 'gym' || S.t === 'sky') return; if (S.t === 'football' && S.phase === 'toss') return;
      c.save(); c.fillStyle = 'rgba(15,23,42,.18)'; c.beginPath(); c.ellipse(B.x, B.y + 1, 4, 1.6, 0, 0, 6.283); c.fill(); c.translate(B.x, B.y - (B.z || 0) - 3); c.strokeStyle = ink; c.lineWidth = 1.2;
      if (S.t === 'soccer') { c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 4.5, 0, 6.283); c.fill(); c.stroke(); dot(c, 0, 0, 1.5, '#0f172a'); dot(c, 2.6, -2.2, 0.9, '#0f172a'); dot(c, -2.6, 2.2, 0.9, '#0f172a'); }
      else if (S.t === 'basketball') { c.fillStyle = '#f97316'; c.beginPath(); c.arc(0, 0, 4.8, 0, 6.283); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-4.8, 0); c.lineTo(4.8, 0); c.moveTo(0, -4.8); c.lineTo(0, 4.8); c.stroke(); }
      else if (S.t === 'baseball') { c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 2.8, 0, 6.283); c.fill(); c.stroke(); c.strokeStyle = '#ef4444'; c.lineWidth = 0.7; c.beginPath(); c.arc(-2.5, 0, 2, -0.9, 0.9); c.stroke(); }
      else { c.rotate(B.fl ? now / 80 : -0.4); c.fillStyle = '#92400e'; c.beginPath(); c.ellipse(0, 0, 6.5, 3.8, 0, 0, 6.283); c.fill(); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(-2.4, 0); c.lineTo(2.4, 0); for (var k = -1; k <= 1; k++) { c.moveTo(k * 1.4, -1); c.lineTo(k * 1.4, 1); } c.stroke(); }
      c.restore();
    }
    function hideSpot(c, s, now) {
      var ink = INK(); c.save(); c.translate(s.x, s.y + 4); c.strokeStyle = ink; c.lineWidth = 1.8; c.lineJoin = 'round';
      if (s.type === 'bush') { ['#4ade80', '#22c55e', '#86efac'].forEach(function (col, k) { blob(c, col, function () { c.arc((k - 1) * 11, -12 - (k === 1 ? 8 : 0), 13, 0, 6.283); }); }); blob(c, '#4ade80', function () { c.ellipse(0, -6, 24, 9, 0, 0, 6.283); }); dot(c, -6, -18, 1.8, '#f472b6'); dot(c, 8, -12, 1.8, '#facc15'); }
      else if (s.type === 'box') { blob(c, '#d6a26a', function () { rr(c, -18, -30, 36, 30, 2); }); c.beginPath(); c.moveTo(-18, -22); c.lineTo(18, -22); c.moveTo(0, -30); c.lineTo(0, -22); c.stroke(); }
      else if (s.type === 'tree') { tube(c, 1, 9, '#a16207', function () { c.moveTo(0, 0); c.lineTo(0, -26); }); [[-12, -30], [12, -30], [0, -42]].forEach(function (p, k) { blob(c, ['#22c55e', '#4ade80', '#16a34a'][k], function () { c.arc(p[0], p[1], 14, 0, 6.283); }); }); }
      else if (s.type === 'barrel') { blob(c, '#b45309', function () { c.ellipse(0, -16, 14, 17, 0, 0, 6.283); }); c.beginPath(); c.moveTo(-13, -22); c.lineTo(13, -22); c.moveTo(-13, -10); c.lineTo(13, -10); c.stroke(); }
      else { blob(c, '#fca5a5', function () { rr(c, -22, -26, 44, 26, 2); }); blob(c, '#ef4444', function () { c.moveTo(-26, -26); c.lineTo(0, -42); c.lineTo(26, -26); c.closePath(); }); blob(c, '#fef3c7', function () { rr(c, -5, -16, 10, 16, 1); }); }
      c.restore();
    }
    function drawScore(c, S, now) {
      var gb = g.querySelector('.g-get'); if (!gb) return; var r = gb.getBoundingClientRect(); if (!r.width) return;
      var h = Math.max(26, r.height), cy = r.top + r.height / 2, L, R2, cL = TEAMC[0], cR = TEAMC[1];
      if (S.t === 'hide') { L = 'IT: ' + (S.seeker ? nameOf(S.seeker) : ''); R2 = 'FOUND ' + (S.found ? S.found.length : 0) + '/' + (S.players.length - 1); cL = cR = '#7c3aed'; }
      else if (S.t === 'gym') { var bd = gyBoard(S); L = bd[0] ? '1. ' + bd[0].n + ' ' + bd[0].s.toFixed(3) : 'GYMNASTICS'; R2 = bd[1] ? '2. ' + bd[1].n + ' ' + bd[1].s.toFixed(3) : '8 EVENTS AT ONCE'; cL = cR = '#0e7490'; }
      else { L = TEAMN[0] + '  ' + S.score[0]; R2 = S.score[1] + '  ' + TEAMN[1]; }
      c.save(); c.textBaseline = 'middle'; c.font = '800 14px system-ui,sans-serif';
      var wL = c.measureText(L).width + 26, wR = c.measureText(R2).width + 26;
      function box(x, w, col, txt) { c.fillStyle = col; c.beginPath(); rr(c, x, cy - h / 2, w, h, h / 2); c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(txt, x + w / 2, cy + 1); }
      var tight = r.left - 8 - wL < 150 || r.right + 8 + wR > innerWidth - 150; if (tight) { h = 20; cy = Math.min(innerHeight - 12, r.bottom + 13); box(innerWidth / 2 - 4 - wL, wL, cL, L); box(innerWidth / 2 + 4, wR, cR, R2); } else { box(r.left - 8 - wL, wL, cL, L); box(r.right + 8, wR, cR, R2); }
      var info = S.t === 'gym' && gyBoard(S)[2] ? '3. ' + gyBoard(S)[2].n + ' ' + gyBoard(S)[2].s.toFixed(3) : (S.info || SPORTN[S.t]);
      c.font = '700 11px system-ui,sans-serif'; var wi = c.measureText(info).width + 20, xi = r.right + 8 + wR + 8, yi = cy;
      if (tight) { c.restore(); return; } else if (xi + wi > innerWidth - 150) { xi = r.left - 8 - wL - 8 - wi; if (xi < 150) { xi = Math.max(6, innerWidth / 2 - wi / 2); yi = Math.min(innerHeight - 12, r.bottom + 12); } }
      c.fillStyle = 'rgba(255,255,255,.95)'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 1; c.beginPath(); rr(c, xi, yi - 11, wi, 22, 11); c.fill(); c.stroke(); c.fillStyle = '#334155'; c.textAlign = 'center'; c.fillText(info, xi + wi / 2, yi + 1);
      c.restore();
    }
    function drawSportFront(c, now) {
      var S = SPORT; if (!S) return; spSwap(S, true); c.save(); spTx(c); try { drawSportFront0(c, S, now); } finally { c.restore(); spSwap(S, false); }
      if (S.msg && now - S.msgT < 1900) { c.save(); c.font = '900 20px system-ui,sans-serif'; c.textAlign = 'center'; c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineJoin = 'round'; c.strokeText(S.msg, innerWidth / 2, innerHeight * 0.46); c.fillStyle = '#0f172a'; c.fillText(S.msg, innerWidth / 2, innerHeight * 0.46); c.restore(); }
      drawScore(c, S, now);
    }
    function drawSportFront0(c, S, now) {
      var F = field(), ink = INK();
      if (S.t === 'hide' && S.spots) { S.spots.forEach(function (s) { hideSpot(c, s, now); }); if (S.phase === 'count' && S.seeker) { var sk = S.seeker, by = sk.y - topOf(sk) - 16; c.save(); c.fillStyle = '#fff'; c.strokeStyle = ink; c.lineWidth = 1.2; c.beginPath(); rr(c, sk.x - 18, by - 12, 36, 18, 8); c.fill(); c.stroke(); c.fillStyle = ink; c.font = '800 11px system-ui,sans-serif'; c.textAlign = 'center'; c.fillText(S.count + '...', sk.x, by + 1); c.restore(); } }
      if (S.t === 'ctf' && S.flags) S.flags.forEach(function (f, t) { c.save(); c.translate(f.x, f.y - (f.held ? 10 : 0)); c.strokeStyle = ink; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -30); c.stroke(); c.fillStyle = TEAMC[t]; c.beginPath(); c.moveTo(0, -30); c.lineTo(16 + Math.sin(now / 150) * 2, -24); c.lineTo(0, -18); c.closePath(); c.fill(); c.stroke(); c.restore(); });
      if (S.t === 'basketball') { var BG = bbGeo(F); BG.h.forEach(function (hx) { var side = hx > F.cx ? 1 : -1, bx = hx + side * 7; c.save(); c.strokeStyle = ink; c.lineWidth = 2; line(c, [[hx + side * 16, F.cy], [bx, F.cy - 26]], '#64748b', 3); line(c, [[bx, F.cy - 38], [bx, F.cy - 14]], ink, 3); c.strokeStyle = '#f97316'; c.lineWidth = 2.2; c.beginPath(); c.ellipse(hx, F.cy - 26, 6, 2.5, 0, 0, 6.283); c.stroke(); c.restore(); }); }
      if (S.t === 'football' && S.phase === 'toss') { var tz = Math.max(0, Math.sin(Math.min(1, (now - S.pt) / 1800) * Math.PI) * 50); c.save(); c.translate(F.cx, F.cy - 4 - tz); c.scale(Math.abs(Math.cos(now / 50)) + 0.08, 1); c.fillStyle = '#facc15'; c.strokeStyle = '#b45309'; c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, 6, 0, 6.283); c.fill(); c.stroke(); c.restore(); }
      if (S.t === 'baseball' && S.batter && S.batter.state === 'sport') { var bt = S.batter, sw = bt.swing ? Math.min(1, (now - bt.swing) / 220) : 0, an = -2.2 + sw * 2.8; if (S.phase === 'pset' || S.phase === 'pitch' || (bt.swing && now - bt.swing < 400)) { var hx2 = bt.x + 3, hy2 = bt.y - topOf(bt) * 0.5; c.save(); line(c, [[hx2, hy2], [hx2 + Math.cos(an) * 16, hy2 + Math.sin(an) * 16]], '#92400e', 3); c.restore(); } }
      if (S.t === 'sky') drawSkyball(c, S, now); else drawBall(c, S, now);
      if (S.t === 'gym' && S.st) gyDrawFront(c, S, F, now);
    }
    function teamMark(c, a, now) { // a team headband for sports and snowball fights
      var t = SPORT && a.team != null ? a.team : (FREEZE && a.sbTeam != null ? a.sbTeam : null); if (t == null) return;
      var top = topOf(a), s = a.human ? a.sc / 1.4 : a.sc * 1.3 / 1.4; c.fillStyle = TEAMC[t]; c.strokeStyle = INK(); c.lineWidth = 1; c.beginPath(); c.ellipse(a.x + (a.human ? 0 : a.dir * 8 * s), a.y - top + 6 * s, 5.5 * s, 1.8 * s, 0, 0, 6.283); c.fill(); c.stroke();
    }
    function sleepPose(a, now) { return (a.napT && now < a.napT) || a.out || a.hosp && a.state === 'hospbed'; }
    // ---- the black hole: the animals slide toward it; the people throw every one of them up to safety
    var safeN = 0;
    function safeSpot() { var t = g.querySelector('.g-mark .g-line').getBoundingClientRect(), k = safeN++, side = k % 2 ? 1 : -1, off = Math.ceil(k / 2) * 30; return { x: Math.max(30, Math.min(innerWidth - 30, t.left + t.width / 2 + side * off)), y: t.top }; }
    function rescue2(now) { // the hole drags the animals in, slowly; each person goes out, grabs one and hauls it back up to safety
      var dt = Math.min(0.1, (now - (rescue2.last || now)) / 1000); rescue2.last = now; var c0 = scr(new T.Vector3(0, 0, 0)), hx = c0[0], hy = c0[1];
      all().forEach(function (a) { if (!a.human && !a.saved && a.state !== 'pulled' && a.state !== 'ride' && a.state !== 'hospbed' && a.state !== 'sport' && a.state !== 'kart' && (grounded(a) || a.state === 'onSphere' || a.state === 'soar' || a.state === 'balloon')) { a.state = 'pulled'; a.pullT = now; } });
      all().forEach(function (a) { if (a.human && (grounded(a) || a.state === 'onSphere') && a.state !== 'sport') { a.state = 'rescue'; a.resc = null; } });
      var pulled = all().filter(function (a) { return a.state === 'pulled'; });
      pulled.forEach(function (a) { if (a.carrier) return; var dx = hx - a.x, dy = hy - a.y, d = Math.hypot(dx, dy) || 1, v = Math.min(26, 8 + (now - a.pullT) / 1000 * 3); if (d > 70) { a.x += dx / d * v * dt; a.y += dy / d * v * dt; } a.x += Math.sin(now / 90 + a.seed * 9) * 0.4; a.dir = dx > 0 ? -1 : 1; a.moving = true; a.flip = (dx > 0 ? 1 : -1) * 0.35 * Math.min(1, (now - a.pullT) / 2500); });
      all().forEach(function (r) {
        if (r.state !== 'rescue') return; r.moving = true; r.flip = 0;
        if (r.carry) { var an = r.carry, sp = r.dest, dx = sp.x - r.x, dy = sp.y - r.y, d = Math.hypot(dx, dy); if (d > 3) { var v = 34; r.x += dx / d * Math.min(d, v * dt); r.y += dy / d * Math.min(d, v * dt); r.dir = dx > 0 ? 1 : -1; } an.x = r.x - r.dir * 12; an.y = r.y + 6 + Math.sin(now / 120) * 2; an.flip = 0; an.dir = r.dir;
          if (d <= 3) { an.state = 'safe'; an.sx = sp.x; an.sy = sp.y; an.x = sp.x; an.y = sp.y; an.saved = true; an.carrier = null; r.carry = null; r.resc = null; hearts.push({ x: an.x, y: an.y - 20, t: now }); } return; }
        if (!r.resc || r.resc.state !== 'pulled' || r.resc.carrier) { var free = pulled.filter(function (a) { return !a.carrier && !all().some(function (o) { return o !== r && o.resc === a; }); }); free.sort(function (p, q) { return (p === dog && r.hero ? -1e6 : 0) + Math.hypot(p.x - r.x, p.y - r.y) - (q === dog && r.hero ? -1e6 : 0) - Math.hypot(q.x - r.x, q.y - r.y); }); r.resc = free[0] || null; }
        var tg = r.resc; if (!tg) { if (!pulled.length) { var sp2 = safeSpot(); jumpTo(r, sp2.x, sp2.y, 'safe', sp2, 900); } return; }
        var ddx = tg.x - r.x, ddy = tg.y - r.y, dd = Math.hypot(ddx, ddy) || 1; if (dd > 12) { r.x += ddx / dd * Math.min(dd, 55 * dt); r.y += ddy / dd * Math.min(dd, 55 * dt); r.dir = ddx > 0 ? 1 : -1; }
        else { tg.carrier = r; r.carry = tg; r.dest = safeSpot(); }
      });
    }
    function drawRescueLinks(c, now) { all().forEach(function (r) { if (r.state === 'rescue' && r.carry) { var an = r.carry; c.save(); c.strokeStyle = INK(); c.lineWidth = 2; c.beginPath(); c.moveTo(r.x - r.dir * 4, r.y - topOf(r) * 0.55); c.lineTo(an.x + r.dir * 3, an.y - topOf(an) * 0.6); c.stroke(); c.restore(); } else if (r.state === 'pulled' && !r.carrier && bh) { var c0 = scr(new T.Vector3(0, 0, 0)); c.save(); c.strokeStyle = 'rgba(99,102,241,.25)'; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(r.x, r.y - 8); c.lineTo(c0[0], c0[1]); c.stroke(); c.restore(); } }); }
    function rescueStep(now) {
      var R = rowInfo();
      if (!bh || bh.reset) {
        all().forEach(function (a) { if (a.state === 'safe') { if (!a.relT) a.relT = now + 400 + Math.random() * 1400; if (now > a.relT) { a.relT = 0; a.saved = false; jumpTo(a, a.x + (Math.random() - 0.5) * 80, R[0].top, 'row', 0, 650); } } });
        all().forEach(function (a) { if (a.state === 'pulled' || a.state === 'rescue') { a.state = 'fly'; a.vx = 0; a.vy = 0; a.py = a.y; a.flip = 0; a.carrier = null; a.carry = null; a.resc = null; } });
        if (!bh) safeN = 0; return;
      }
      rescue2(now); return;
      var animals = all().filter(function (a) { return !a.human && !a.saved && a.state !== 'ride' && a.state !== 'hospbed'; });
      animals.forEach(function (an) { if (an.state === 'onSphere' || an.state === 'soar') jumpTo(an, an.x, R[nearestRow(an.y + 30)].top, 'row', nearestRow(an.y + 30), 500); if (an.state === 'balloon') an.balloonEnd = 0; });
      var free = animals.filter(function (an) { return !an.rescuer && (grounded(an)); });
      all().filter(function (r) { return r.human; }).forEach(function (r) {
        if (r.state === 'ride' || r.state === 'grab' || r.state === 'jump' || r.state === 'fly' || r.state === 'balloon' || r.state === 'kart') return;
        if (r.resc && (r.resc.saved || r.resc.rescuer !== r)) r.resc = null;
        if (r.resc) return;
        if (free.length) { free.sort(function (p, q2) { return (p === dog ? -1e6 : 0) + Math.hypot(p.x - r.x, p.y - r.y) - (q2 === dog ? -1e6 : 0) - Math.hypot(q2.x - r.x, q2.y - r.y); }); var an = r.hero && free.indexOf(dog) >= 0 ? dog : free[0]; free.splice(free.indexOf(an), 1); an.rescuer = r; r.resc = an; jumpTo(r, an.x, an.y, 'grab', an, 420); }
        else if (!animals.length && r.state !== 'safe') { var sp = safeSpot(); jumpTo(r, sp.x, sp.y, 'safe', sp, 800); }
      });
    }

    // ---- four dragons: green, red, black, and blue (the blue one squirts water on fires)
    var DCOL = { green: ['#86efac', '#16a34a', '#dcfce7'], red: ['#fca5a5', '#dc2626', '#fee2e2'], black: ['#64748b', '#1e293b', '#cbd5e1'], blue: ['#93c5fd', '#2563eb', '#dbeafe'] };
    var dragons = ['green', 'red', 'black', 'blue'].map(function (c, i) { return { col: c, state: 'away', x: -200, y: 200, vx: 0, vy: 0, t: 0, dir: 1, hx: 0, hy: 0, next: performance.now() + 14000 + i * 11000, rider: null, seed: i * 1.7 }; });
    function saddleOf(d) { return { x: d.x - d.dir * 2.5, y: d.y - 8.5 }; }
    function steerD(d, tx, ty, rate, dt) { var ax = (tx - d.x) * rate, ay = (ty - d.y) * rate; d.vx += (ax - d.vx) * Math.min(1, dt * 4); d.vy += (ay - d.vy) * Math.min(1, dt * 4); d.x += d.vx * dt; d.y += d.vy * dt; if (Math.abs(d.vx) > 25) d.dir = d.vx > 0 ? 1 : -1; }
    function defends(r) { return r && (r.human || r.pet); }
    function boardDragon(a, d, now) {
      if (d.state === 'leave' || d.state === 'away' || d.state === 'drop') { a.state = 'fly'; a.vx = 0; a.vy = 0; return; }
      if (d.rider && d.rider !== a) {
        if (defends(d.rider)) { d.rider.swing = now; d.rider.punch = now; a.state = 'fly'; a.vx = (a.x < d.x ? -1 : 1) * 420; a.vy = -320; pows.push({ x: a.x, y: a.y - 14, t: now }); return; }
        var old = d.rider; old.drg = null; old.state = 'fly'; old.vx = (Math.random() < 0.5 ? -1 : 1) * 380; old.vy = -300; pows.push({ x: old.x, y: old.y - 14, t: now });
      }
      d.rider = a; a.drg = d; a.state = 'ride'; if (d.host === a) d.host = null;
      if (d.state === 'wait') { d.state = 'ride'; d.t = 0; }
    }
    function hijack(a) {
      var near = dragons.filter(function (d) { return d.state === 'ride' && Math.hypot(d.x - a.x, d.y - a.y) < 300; });
      if (!near.length) return false; var d = pick(near), sd = saddleOf(d); jumpTo(a, sd.x, sd.y, 'dragon', d, 520); return true;
    }
    function dragonsStep(now, dt) {
      var W = innerWidth, H = innerHeight;
      dragons.forEach(function (d) {
        if (d.state === 'away') {
          if (now > d.next && !done && !bh && WORLD !== 'kart') {
            var hosts = all().filter(function (a) { return grounded(a) && !a.host && !(a.hero && fig.state !== 'walk') && !(a.squirt); });
            if (!hosts.length) { d.next = now + 3000; return; }
            var h = pick(hosts); d.host = h; h.host = d; d.state = 'arrive'; d.dir = Math.random() < 0.5 ? 1 : -1; d.x = d.dir > 0 ? -90 : W + 90; d.y = H * (0.25 + Math.random() * 0.4); d.vx = d.dir * 120; d.vy = 0; d.t = 0;
          }
          return;
        }
        d.t += dt;
        if ((bh || WORLD === 'kart') && d.state !== 'leave' && d.state !== 'drop') { if (d.rider) dropD(d); else { d.state = 'leave'; if (d.host) { d.host.host = null; d.host = null; } } }
        if (d.state === 'arrive') { var h = d.host; if (!h) { d.state = 'leave'; return; } d.hx = Math.max(130, Math.min(W - 130, h.x + (h.x < W / 2 ? 70 : -70))); d.hy = Math.max(140, h.y - 40); steerD(d, d.hx, d.hy, 2.2, dt); if (Math.hypot(d.hx - d.x, d.hy - d.y) < 12) { d.state = 'wait'; d.waitEnd = now + 5000; d.called = false; } }
        else if (d.state === 'wait') {
          steerD(d, d.hx, d.hy + Math.sin(now / 300) * 3, 4, dt); var h2 = d.host;
          if (h2 && !d.called && grounded(h2)) { d.called = true; var sd = saddleOf(d); jumpTo(h2, sd.x, sd.y, 'dragon', d, 620); }
          if (now > d.waitEnd && !(h2 && h2.state === 'jump')) { d.state = 'leave'; if (h2) { h2.host = null; d.host = null; } }
        }
        else if (d.state === 'ride') {
          var tx = W / 2 + W * 0.34 * Math.sin(d.t * 0.8 - 1.4 + d.seed), ty = H / 2 + H * 0.26 * Math.sin(d.t * 1.6 + d.seed);
          if (d.col === 'blue') { var fire = units.filter(function (U) { return U.burn; })[0]; if (fire) { var s = sphereScr(fire); tx = s.x - d.dir * 70; ty = s.y - s.r - 50; if (Math.hypot(tx - d.x, ty - d.y) < 40 && !d.squirt) { d.squirt = { U: fire, t: now }; setTimeout(function () { douse(fire); fire.wet = performance.now(); }, 700); } } }
          if (d.squirt && now - d.squirt.t > 1300) d.squirt = null;
          steerD(d, tx, ty, 2.4, dt); if (d.t > 9 + d.seed) dropD(d);
          if (d.rider && d.rider.drg !== d) d.rider = null;
        }
        else if (d.state === 'drop') { steerD(d, d.hx, d.hy, 2.4, dt); if (Math.hypot(d.hx - d.x, d.hy - d.y) < 10 && Math.abs(d.vx) + Math.abs(d.vy) < 80) { var R = rowInfo(), r = d.rider; if (r && r.state === 'ride') { r.drg = null; jumpTo(r, d.x + d.dir * 30, R[d.dropRow].top, 'row', d.dropRow, 520); } d.rider = null; d.state = 'leave'; d.t = 0; } }
        else if (d.state === 'leave') { steerD(d, d.dir > 0 ? W + 200 : -200, d.y - 60, 1.2, dt); if (d.x < -150 || d.x > W + 150) { d.state = 'away'; d.next = now + 12000 + Math.random() * 18000; if (d.host) { d.host.host = null; d.host = null; } } }
      });
    }
    function dropD(d) { var R = rowInfo(), nr = Math.max(0, Math.min(R.length - 1, nearestRow(d.y))); d.state = 'drop'; d.dropRow = nr; d.hx = Math.max(80, Math.min(innerWidth - 80, d.x)); d.hy = R[nr].top - 46; }

    // ---- fights: everyone has a favorite target; whoever is thrown first forgets the plan for a moment
    function toggleFight() { if (FIGHT) { fightWin = null; fightOver(performance.now()); } else startFight(); }
    function startFight() { var now = performance.now(); FIGHT = 1e15; fightWin = null; var bf = g.querySelector('.g-tool[data-tool="fight"]'); if (bf) bf.setAttribute('aria-pressed', 'true'); all().forEach(function (a) { a.hits = 0; a.hosp = false; a.napT = 0; }); while (crit.length < 2) addAnimal(); var A = all(); A.forEach(function (a) { var others = A.filter(function (o) { return o !== a; }); a.target = pick(others); a.cool = now + Math.random() * 700; a.dazed = 0; }); }
    function throwAt(f, now) {
      var tg = units.filter(function (U) { return !U.dead; }), s = tg.length ? sphereScr(pick(tg)) : { x: innerWidth / 2, y: innerHeight / 2 }, t = 0.55 + Math.random() * 0.25;
      if (f.drg) { f.drg.rider = null; f.drg = null; }
      f.hits = (f.hits || 0) + 1;
      f.state = 'fly'; f.vx = Math.max(-1800, Math.min(1800, (s.x - f.x) / t)); f.vy = Math.max(-1800, Math.min(1200, (s.y + 12 - f.y) / t - 700 * t)); f.py = f.y;
    }
    function fightStep(now, dt) {
      if (!FIGHT) return;
      if (fightWin) return;
      var R = rowInfo(), A = all().filter(function (a) { return !a.hosp; });
      A.forEach(function (a) {
        if ((a.hits || 0) >= 3 && grounded(a)) { sendToHospital(a, now); return; }
        if (!grounded(a) || (a.dazed && now < a.dazed) || (a.napT && now < a.napT)) return;
        if (Math.random() < dt * 0.14) { a.napT = now + 1800 + Math.random() * 1700; return; }
        var f = a.target;
        if (!f || f.hosp || f.state === 'safe' || f.state === 'kart' || f.state === 'hospbed') { var others = A.filter(function (o) { return o !== a; }); a.target = f = pick(others); if (!f) return; }
        if (f.row !== a.row) { if (grounded(f) && now > (a.cool || 0)) { a.cool = now + 700; jumpTo(a, f.x, R[f.row].top, 'row', f.row, 650); } return; }
        var dx = f.x - a.x; a.dir = dx > 0 ? 1 : -1; a.moving = true;
        if (Math.abs(dx) > 18) a.x += a.dir * 150 * dt;
        else if (now > (a.cool || 0) && grounded(f)) { a.cool = now + 700 + Math.random() * 600; a.punch = now; if (a.hero) fig.swing = now; throwAt(f, now); f.dazed = now + 1600; if (Math.random() < 0.5) f.target = a; pows.push({ x: (a.x + f.x) / 2, y: a.y - 22, t: now }); }
      });
    }
    function knocks(now) {
      var A = all();
      A.forEach(function (a) {
        if (a.state !== 'fly' || Math.abs(a.vx) + Math.abs(a.vy) < 350) return;
        A.forEach(function (o) { if (o === a || !grounded(o)) return; if (Math.abs(o.x - a.x) < 16 && Math.abs(o.y - a.y) < 26) { o.state = 'fly'; o.vx = a.vx * 0.6; o.vy = -380; o.py = o.y; a.vx *= 0.4; if (FIGHT) { o.dazed = now + 1200; o.hits = (o.hits || 0) + 1; } pows.push({ x: o.x, y: o.y - 20, t: now }); } });
      });
    }

    // ---- elements and parties
    function gust() { WIND = performance.now() + 4500; windDir = Math.random() < 0.5 ? 1 : -1; }
    function party() {
      var now = performance.now(); PARTY = now + 10000; var C2 = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6'];
      for (var i = 0; i < 170; i++) confetti.push({ x: Math.random() * innerWidth, y: -Math.random() * innerHeight * 0.8, vx: (Math.random() - 0.5) * 60, vy: 70 + Math.random() * 120, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 10, c: C2[i % C2.length], w: 5 + Math.random() * 5 });
      var A = shuffle(all().filter(function (a) { return grounded(a) || a.state === 'onSphere'; })); A.forEach(function (a) { a.partner = null; });
      for (var k = 0; k + 1 < A.length; k += 2) { A[k].partner = A[k + 1]; A[k + 1].partner = A[k]; A[k].lead = true; A[k + 1].lead = false; }
    }
    var KIOSK = [['DRINKS', '#3b82f6'], ['SNACKS', '#f59e0b'], ['ICE CREAM', '#ec4899']], TREATS = ['soda', 'juice', 'cupcake', 'pizza', 'popcorn', 'icecream'];
    function toggleParty() { if (PARTY) { PARTY = 0; all().forEach(function (a) { a.partner = null; a.treat = null; }); } else { party(); PARTY = 1e15; all().forEach(function (a) { if (Math.random() < 0.4) a.treat = pick(TREATS); }); } var b = g.querySelector('.g-tool[data-tool="party"]'); if (b) b.setAttribute('aria-pressed', PARTY ? 'true' : 'false'); }
    function kioskXs() { var W = innerWidth; return [W * 0.2, W * 0.5, W * 0.8]; }
    function crowd() { for (var q = 0; q < 10; q++) addAnimal(Math.random() < 0.35 ? 'person' : null); }
    function drawKiosks(c, now) {
      if (!PARTY) return; var R = rowInfo(), y = R[R.length - 1].top, ink = INK();
      kioskXs().forEach(function (x, i) { var K = KIOSK[i]; c.save(); c.translate(x, y); c.strokeStyle = ink; c.lineWidth = 2; c.lineJoin = 'round';
        blob(c, '#fff', function () { rr(c, -26, -26, 52, 26, 3); }); c.beginPath(); c.moveTo(-24, -26); c.lineTo(-24, -52); c.moveTo(24, -26); c.lineTo(24, -52); c.stroke();
        for (var st = 0; st < 6; st++) { c.fillStyle = st % 2 ? '#fff' : K[1]; c.beginPath(); c.moveTo(-30 + st * 10, -52); c.lineTo(-20 + st * 10, -52); c.lineTo(-20 + st * 10, -44); c.quadraticCurveTo(-25 + st * 10, -40, -30 + st * 10, -44); c.closePath(); c.fill(); c.stroke(); }
        c.fillStyle = K[1]; c.font = '800 8px system-ui,sans-serif'; c.textAlign = 'center'; c.fillText(K[0], 0, -14);
        if (i === 0) { dot(c, -12, -30, 3, '#60a5fa'); dot(c, -4, -30, 3, '#f87171'); dot(c, 4, -30, 3, '#4ade80'); dot(c, 12, -30, 3, '#facc15'); }
        if (i === 1) { blob(c, '#fde68a', function () { rr(c, -14, -34, 10, 8, 2); }); blob(c, '#f87171', function () { c.moveTo(2, -27); c.lineTo(14, -27); c.lineTo(8, -36); c.closePath(); }); }
        if (i === 2) { blob(c, '#f9a8d4', function () { c.arc(-6, -33, 4, 0, 6.283); }); blob(c, '#a5f3fc', function () { c.arc(6, -33, 4, 0, 6.283); }); }
        c.restore(); });
    }
    function drawTreat(c, a, now) {
      var t = a.treat; if (!t || !PARTY) return; var top = topOf(a), x = a.x + a.dir * (a.human ? 9 : 10), y = a.y - top * (a.human ? 0.42 : 0.55) - Math.abs(Math.sin(now / 400 + a.seed)) * 2;
      c.save(); c.translate(x, y); c.strokeStyle = INK(); c.lineWidth = 1;
      if (t === 'soda' || t === 'juice') { c.fillStyle = t === 'soda' ? '#ef4444' : '#f59e0b'; c.beginPath(); c.moveTo(-3, -4); c.lineTo(3, -4); c.lineTo(2.2, 4); c.lineTo(-2.2, 4); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(1, -4); c.lineTo(2.5, -8); c.stroke(); }
      else if (t === 'cupcake') { c.fillStyle = '#f9a8d4'; c.beginPath(); c.arc(0, -2, 3.5, Math.PI, 0); c.fill(); c.stroke(); c.fillStyle = '#d97706'; c.fillRect(-3, -2, 6, 4); c.strokeRect(-3, -2, 6, 4); dot(c, 0, -5.5, 1, '#ef4444'); }
      else if (t === 'pizza') { c.fillStyle = '#fde68a'; c.beginPath(); c.moveTo(-4, -4); c.lineTo(4, -4); c.lineTo(0, 5); c.closePath(); c.fill(); c.stroke(); dot(c, -1, -2, 0.9, '#ef4444'); dot(c, 1.3, 0, 0.9, '#ef4444'); }
      else if (t === 'popcorn') { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-3.5, -3); c.lineTo(3.5, -3); c.lineTo(2.5, 4); c.lineTo(-2.5, 4); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#ef4444'; c.fillRect(-1, -3, 2, 7); dot(c, -1.5, -4, 1.6, '#fef3c7'); dot(c, 1.5, -4.5, 1.6, '#fef3c7'); }
      else { c.fillStyle = '#fde68a'; c.beginPath(); c.moveTo(-2.5, -1); c.lineTo(2.5, -1); c.lineTo(0, 5); c.closePath(); c.fill(); c.stroke(); dot(c, 0, -3, 2.8, '#f9a8d4'); }
      c.restore();
    }
    function partyStep(now, dt) {
      if (!PARTY) return;
      if (Math.floor(now / 6000) !== partyStep.k) { partyStep.k = Math.floor(now / 6000); var U2 = shuffle(all().filter(function (a) { return !a.partner && grounded(a); })); for (var k = 0; k + 1 < U2.length; k += 2) { U2[k].partner = U2[k + 1]; U2[k + 1].partner = U2[k]; U2[k].lead = true; U2[k + 1].lead = false; } }
      if (confetti.length < 110) for (var q = 0; q < 2; q++) confetti.push({ x: Math.random() * innerWidth, y: -10, vx: (Math.random() - 0.5) * 60, vy: 70 + Math.random() * 120, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 10, c: pick(['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899']), w: 5 + Math.random() * 5 });
      var Rb = rowInfo().length - 1; all().forEach(function (a) { if (!a.treat && grounded(a) && a.row === Rb && kioskXs().some(function (x) { return Math.abs(a.x - x) < 30; })) a.treat = pick(TREATS); });
      if (now > PARTY) { PARTY = 0; all().forEach(function (a) { a.partner = null; }); return; }
      var R = rowInfo();
      all().forEach(function (a) {
        var p = a.partner;
        if (!p) { if (grounded(a) && Math.random() < dt * 1.1) { a.state = 'fly'; a.vx = (Math.random() - 0.5) * 60; a.vy = -360; a.py = a.y; } return; }
        if (!grounded(a)) return;
        if (a.state === 'onSphere') return;
        if (p.row !== a.row) { if (a.lead && grounded(p) && now > (a.cool || 0)) { a.cool = now + 900; jumpTo(a, p.x + 20, R[p.row].top, 'row', p.row, 650); } return; }
        var dx = p.x - a.x, want = 20;
        if (Math.abs(dx) > want + 4) { a.dir = dx > 0 ? 1 : -1; a.x += a.dir * 90 * dt; a.moving = true; return; }
        a.dir = dx > 0 ? 1 : -1; a.dancing = now; a.moving = true;
        var beat = Math.floor((now + (a.lead ? 0 : 260)) / 520);
        if (beat !== a.beat) { a.beat = beat; if (beat % 4 === 3) { a.dir = -a.dir; } a.state = 'fly'; a.vx = 0; a.vy = -230; a.py = a.y; }
      });
    }
    function freeze() {
      var now = performance.now(); FREEZE = now + 12000;
      units.forEach(function (U) { douse(U); U.fz = U.rig.position.clone(); U.frot = U.rig.rotation.clone(); U.vel.set(0, 0, 0); U.spinV = U.spinX = 0; });
    }
    function snowStep(now, dt) {
      var W = innerWidth, H = innerHeight;
      if (FREEZE && now > FREEZE) FREEZE = 0;
      if (FREEZE) {
        for (var i = 0; i < 6; i++) if (flakes.length < 600) flakes.push({ x: Math.random() * W, y: -6, vy: 35 + Math.random() * 45, ph: Math.random() * 6, r: 1 + Math.random() * 2.2 });
        units.forEach(function (U) { U.snow = Math.min(3, (U.snow || 0) + dt * 0.08); });
        all().forEach(function (a) { a.snow = Math.min(1, (a.snow || 0) + dt * 0.1);
          if (grounded(a) && !a.squirt && !a.out && !sbWin && now > (a.sbT || 0)) { a.sbT = now + 1100 + Math.random() * 1600; var others = all().filter(function (o) { return o !== a && !o.out && (a.sbTeam == null || o.sbTeam !== a.sbTeam) && (grounded(o) || o.state === 'onSphere'); }); if (others.length) { var o = pick(others), t = 0.6, hx = a.x, hy = a.y - 18 * a.sc / 1.4, ty = o.y - 12; a.dir = o.x > a.x ? 1 : -1; a.aimT = now; a.throwT = now; snowballs.push({ x: hx, y: hy, vx: (o.x - hx) / t, vy: (ty - hy) / t - 450 * t, by: a, life: 2 }); } } });
      } else { units.forEach(function (U) { if (U.snow) U.snow = Math.max(0, U.snow - dt * 0.3); }); }
      flakes.forEach(function (f) { f.y += f.vy * dt; f.x += Math.sin(now / 700 + f.ph) * 12 * dt; if (!f.stuck) { var ri = rowHit(f.x, f.y); if (ri && Math.random() < 0.35) { ri.it.snow = Math.min(3, (ri.it.snow || 0) + 0.08); f.dead = true; } } });
      flakes = flakes.filter(function (f) { return !f.dead && f.y < H + 10; });
      snowballs.forEach(function (b) {
        b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
        all().forEach(function (o) { if (b.dead || o === b.by || o.state === 'kart') return; var s = o.sc / 1.4, bw = b.big ? 18 : 11; if (Math.abs(o.x - b.x) < bw * s && b.y > o.y - 30 * s - (b.big ? 8 : 0) && b.y < o.y + 4) { b.dead = true; o.snowT = performance.now(); o.snow = Math.min(3, (o.snow || 0) + (b.big ? 1 : 0.3)); if (FREEZE && b.by && b.by.sbTeam != null && o.sbTeam != null && b.by.sbTeam !== o.sbTeam) { o.out = performance.now(); pows.push({ x: o.x, y: o.y - 20, t: performance.now(), c: '#ffffff' }); } if (b.big) { snowBurst(b.x, b.y); if (o.drg) { o.drg.rider = null; o.drg = null; } o.state = 'fly'; o.vx = b.vx * 0.4; o.vy = -350; o.py = o.y; } else if (grounded(o)) o.x += (b.vx > 0 ? 1 : -1) * 10; pows.push({ x: b.x, y: b.y, t: performance.now(), c: '#ffffff' }); } });
        if (!b.dead) units.forEach(function (U) { if (b.dead) return; var s = sphereScr(U); if (Math.hypot(b.x - s.x, b.y - s.y) < s.r) { b.dead = true; U.snow = Math.min(2, (U.snow || 0) + (b.big ? 0.9 : 0.2)); if (b.big) snowBurst(b.x, b.y); if (!FREEZE) U.shiver = 1; pows.push({ x: b.x, y: b.y, t: performance.now(), c: '#ffffff' }); } });
        if (b.y > H + 10 || b.life < 0) b.dead = true;
      });
      snowballs = snowballs.filter(function (b) { return !b.dead; });
      SN.forEach(function (it) { if (it.snow && !FREEZE) it.snow = Math.max(0, it.snow - dt * 0.25); });
    }
    function rowHit(x, y) { for (var r = 0; r < 4; r++) { var L = rowSpans[r]; if (!L.length || Math.abs(y - L.y) > 5) continue; for (var i = 0; i < L.length; i++) if (x > L[i].x0 && x < L[i].x1) return { it: L[i].it, r: r }; } return null; }
    function snowBurst(x, y) { for (var q = 0; q < 22; q++) chunks.push({ x: x, y: y, vx: (Math.random() - 0.5) * 420, vy: -100 - Math.random() * 300, r: 2 + Math.random() * 3, c: '#ffffff', life: 1.2 }); }
    function blowBubbles() { var now = performance.now(); for (var i = 0; i < 26; i++) bubbles.push({ x: 20 + Math.random() * (innerWidth - 40), y: innerHeight + 20 + Math.random() * 360, r: 14 + Math.random() * 24, vy: 55 + Math.random() * 70, ph: Math.random() * 6, cap: null, t0: now }); }
    function quake() { var now = performance.now(); QUAKE = now + 2600; if (WORLD === 'tens') units.forEach(function (U) { var lv = liveCables(U); for (var m = 0; m < 2 && lv.length; m++) snap(U, U.cables.indexOf(pick(lv)), false); }); }
    function popBubble(b, now) { b.pop = now; if (b.cap) { var a = b.cap; b.cap = null; a.bub = null; if (a.state === 'grab' && !(drag && drag.a === a)) { a.state = 'fly'; a.vx = (Math.random() - 0.5) * 200; a.vy = 0; a.py = a.y; } } }
    function resetAll() {
      crit.length = 0; FIGHT = WIND = PARTY = FREEZE = QUAKE = 0; confetti = []; flakes = []; snowballs = []; drops = []; personN = 0; kindN = 0;
      bubbles.forEach(function (b) { if (b.cap) { b.cap.bub = null; b.cap.state = 'fly'; } }); bubbles = [];
      dragons.forEach(function (d) { if (d.rider) { d.rider.drg = null; d.rider.state = 'fly'; } d.rider = null; d.host = null; if (d.state !== 'away') d.state = 'leave'; });
      [fig, dog].forEach(function (a) { a.host = null; a.snow = 0; a.wet = 0; if (a.state !== 'walk') { a.state = 'fly'; a.vx = 0; a.vy = 0; } });
      units.forEach(function (U) { rebuild(U); U.graf = []; U.tiltT = 0; U.tilt = 0; U.truck = null; U.cleaner = null; U.paint = null; U.snow = 0; U.balloonT = 0; U.vel.set(0, 0, 0); U.spinV = U.spinX = 0; U.rig.position.copy(U.home); });
      var dw = DEFW(); WPICK = false; if (WORLD !== dw) setWorld(dw);
      SPRINK = SUN = RAIN = false; WIND = 0; if (UFOS) { UFOS = null; markEl3(); } falling = []; units.forEach(function (U) { U.keep = null; U.balN = 0; U.balC = null; if (U.flyT) { U.flyT = 0; U.backT = 0; if (U.home0) U.home.copy(U.home0); } }); all().forEach(function (a) { a.abd = false; a.balloonN = 0; }); TORN = null; HAIL = FOG = AURORA = false; hail = []; meteors = []; pools = []; markEl2(); FREEZE = 0; if (PARTY) toggleParty(); endSport(); FIGHT = 0; fightWin = null; igloos = []; plows = []; sbRound = 0; all().forEach(function (a) { a.hosp = false; a.out = 0; a.napT = 0; a.sbTeam = null; a.team = null; if (a.state === 'hospbed') a.state = 'walk'; }); WLV = 0; SNOWG = 0; RAINBOW = 0; rain = []; chunks = []; markEl();
      setTimeout(saveScene, 50);
    }
    function updateFx(now, dt) {
      var W = innerWidth, H = innerHeight;
      fightStep(now, dt); fightJudge(now); knocks(now); partyStep(now, dt); snowStep(now, dt); snowJudge(now); deepSnowStep(now, dt); sportStep(now, dt);
      if (WIND) {
        if (now > WIND) WIND = 0;
        else { if (!FREEZE) units.forEach(function (U) { U.vel.x += windDir * U.k * 30 * dt; U.spinV += windDir * dt * 4; });
          all().forEach(function (a) { if (grounded(a)) { a.x += windDir * 70 * dt; if (Math.random() < dt * 0.35) { a.state = 'fly'; a.vx = windDir * (300 + Math.random() * 300); a.vy = -300 - Math.random() * 250; a.py = a.y; } } else if (a.state === 'fly') a.vx += windDir * 900 * dt; }); }
      }
      if (PARTY && !FREEZE) units.forEach(function (U, n) { U.spinV += Math.sin(now / 350 + n) * dt * 14; });
      confetti.forEach(function (p) { p.x += (p.vx + Math.sin(now / 300 + p.r) * 30) * dt; p.y += p.vy * dt; p.r += p.vr * dt; });
      confetti = confetti.filter(function (p) { return p.y < H + 20; });
      if (QUAKE) {
        var tq = (QUAKE - now) / 2600;
        if (tq <= 0) { QUAKE = 0; [cv, fx, stack, snake].forEach(function (el) { if (el) el.style.transform = ''; }); }
        else { var amp = 12 * tq, sx = ((Math.random() - 0.5) * amp).toFixed(1), sy = ((Math.random() - 0.5) * amp).toFixed(1); [cv, fx, stack, snake].forEach(function (el) { if (el) el.style.transform = 'translate(' + sx + 'px,' + sy + 'px)'; });
          if (!FREEZE) units.forEach(function (U) { U.vel.add(new T.Vector3((Math.random() - 0.5), (Math.random() - 0.5), 0).multiplyScalar(U.k * 30 * dt)); U.shiver = Math.max(U.shiver, 0.5); });
          all().forEach(function (a) { if (grounded(a) && Math.random() < dt * 1.6) { a.state = 'fly'; a.vx = (Math.random() - 0.5) * 300; a.vy = -250 - Math.random() * 250; a.py = a.y; } }); }
      }
      bubbles.forEach(function (b) {
        b.y -= b.vy * dt; b.x += Math.sin(now / 600 + b.ph) * 22 * dt;
        if (!b.cap && b.r > 20 && b.y < H) all().forEach(function (a) { if (!b.cap && !a.bub && (grounded(a) || a.state === 'fly') && Math.hypot(a.x - b.x, a.y - 12 - b.y) < b.r) { b.cap = a; a.bub = b; a.state = 'grab'; } });
        if (b.cap) { b.cap.x = b.x; b.cap.y = b.y + b.r * 0.5; }
        if (b.y < 40 + b.r) popBubble(b, now);
      });
      bubbles = bubbles.filter(function (b) { return !b.pop; });
      pows = pows.filter(function (p) { return now - p.t < 450; });
    }

    // ---- sprinklers: gushing droplets that sweep back and forth and splash on whatever they hit
    var sprinkleT = 0, waveT = 0, waveDir = 1, bh = null, pullAmt = 0;
    function drench() { units.forEach(function (U) { douse(U); U.wet = performance.now(); }); }
    function sprinkle() { sprinkleT = performance.now(); setTimeout(drench, 1800); }
    function waterWave(dir) { waveT = performance.now(); waveDir = dir || 1; setTimeout(drench, 450); all().forEach(function (a) { a.wet = performance.now() + 600; }); }
    function circleTrack(d, x, y) {
      d.pts = d.pts || []; d.pts.push([x, y]); if (d.pts.length < 8) return;
      var cx = 0, cy = 0; d.pts.forEach(function (p) { cx += p[0]; cy += p[1]; }); cx /= d.pts.length; cy /= d.pts.length;
      var acc = 0, span = 0;
      for (var i = 1; i < d.pts.length; i++) {
        var a1 = Math.atan2(d.pts[i - 1][1] - cy, d.pts[i - 1][0] - cx), a2 = Math.atan2(d.pts[i][1] - cy, d.pts[i][0] - cx), da = a2 - a1;
        if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; acc += da;
        span = Math.max(span, Math.hypot(d.pts[i][0] - cx, d.pts[i][1] - cy));
      }
      if (Math.abs(acc) > Math.PI * 1.85 && span > 30 && !d.circled) { d.circled = true; waterPool(cx, cy); }
    }
    function sprinkHeads() { var W = innerWidth, n = Math.max(3, Math.round(W / 260)), out = []; for (var i = 0; i < n; i++) out.push((i + 0.5) * W / n); return out; }
    function splash(x, y, n, col) { for (var q = 0; q < n; q++) drops.push({ x: x, y: y, vx: (Math.random() - 0.5) * 160, vy: -60 - Math.random() * 140, life: 0.35, r: 0.9, sp: 1, col: col }); }
    function waterStep(now, dt) {
      var H = innerHeight, on = sprinkleT && now - sprinkleT < 3400;
      if (on) sprinkHeads().forEach(function (hx, i) {
        var sweep = Math.sin(now / 420 + i * 1.7) * 0.95;
        for (var k = 0; k < 5; k++) { var ang = sweep + (Math.random() - 0.5) * 0.22, sp = 520 + Math.random() * 260; drops.push({ x: hx + Math.sin(ang) * 6, y: 16, vx: Math.sin(ang) * sp, vy: Math.cos(ang) * sp * 0.55 + 40, life: 2.2, r: 1.5 + Math.random() * 1.3 }); }
      });
      var A = all(), S = units.map(function (U) { return [U, sphereScr(U)]; });
      for (var i = 0; i < drops.length; i++) {
        var d = drops[i]; d.vy += 900 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.life -= dt;
        if (d.sp || d.life <= 0 || d.y > H + 10) { if (d.life <= 0 || d.y > H + 10) d.dead = true; continue; }
        if ((i + (now | 0)) % 2) continue; // check half the drops each frame
        var hitR = rowHit(d.x, d.y); if (hitR && d.vy > 0) { hitR.it.wet = now; d.dead = true; splash(d.x, d.y - 2, 2); continue; }
        for (var k2 = 0; k2 < A.length; k2++) { var a = A[k2], s2 = a.sc / 1.4; if (a.state !== 'kart' && Math.abs(a.x - d.x) < 9 * s2 && d.y > a.y - 30 * s2 && d.y < a.y) { a.wet = now; a.shake = 0; d.dead = true; splash(d.x, d.y, 2); break; } }
        if (d.dead) continue;
        for (var k3 = 0; k3 < S.length; k3++) { var sp3 = S[k3][1]; if (Math.abs(d.x - sp3.x) < sp3.r && Math.abs(d.y - sp3.y) < sp3.r && Math.hypot(d.x - sp3.x, d.y - sp3.y) < sp3.r) { var U = S[k3][0]; if (U.burn) douse(U); U.wet = now; d.dead = true; splash(d.x, d.y, 2); break; } }
      }
      drops = drops.filter(function (d) { return !d.dead; });
      if (drops.length > 2200) drops.splice(0, drops.length - 2200);
      SN.forEach(function (it) { var w = it.wet && now - it.wet < 3800; if (w !== it.wc) { it.wc = w; it.el.classList.toggle('wet', !!w); } if (w && it.vis && Math.random() < dt * 2) drops.push({ x: it.x0 + Math.random() * (it.x1 - it.x0), y: it.yb, vx: 0, vy: 30, life: 0.8, r: 1.2, sp: 1 }); });
    }

    // ---- tools for your hand
    var magnet = null, toolFx = [];
    var PAINT = ['#ef4444', '#f59e0b', '#22c55e', '#06b6d4', '#8b5cf6', '#ec4899'], paintN = 0;
    function sphereAt(x, y) { var best = null; units.forEach(function (U) { var s = sphereScr(U); if (Math.hypot(x - s.x, y - s.y) < s.r) best = U; }); return best; }
    function useTool(id, x, y, now) {
      var ag = agentAt(x, y), U = sphereAt(x, y);
      if (id === 'hammer') {
        toolFx.push({ k: 'hammer', x: x, y: y, t: now }); pows.push({ x: x, y: y, t: now });
        if (U && WORLD !== 'tens') smashObj(U);
        else if (U && !FREEZE) { var s = sphereScr(U), ppw = pxPerWorld(); collapse(U, 6); U.vel.add(new T.Vector3((s.x - x) / ppw * 4, -(s.y - y) / ppw * 4 - 2, 0)); U.spinV += (Math.random() - 0.5) * 20; U.shiver = 1; var lv = liveCables(U); for (var m = 0; m < 4 && lv.length; m++) snap(U, U.cables.indexOf(lv[m]), false); }
        all().forEach(function (a) { if (Math.hypot(a.x - x, a.y - 12 - y) < 70 && (grounded(a) || a.state === 'onSphere')) { a.state = 'fly'; a.vx = (a.x - x) * 6; a.vy = -420; a.py = a.y; } });
      } else if (id === 'paint') {
        var col = PAINT[paintN++ % PAINT.length]; toolFx.push({ k: 'paint', x: x, y: y, t: now, c: col });
        if (ag && ag.human) ag.look.shirt = col; else if (ag) ag.tint = col; else if (U) U.paint = new T.Color(col);
      } else if (id === 'balloon') {
        var bc = PAINT[paintN++ % PAINT.length];
        if (ag) { if (ag.drg) { ag.drg.rider = null; ag.drg = null; } ag.balloonN = ag.state === 'balloon' ? (ag.balloonN || 1) + 1 : 1; ag.balC = (ag.state === 'balloon' ? ag.balC || [] : []).concat([bc]); ag.state = 'balloon'; ag.balloonEnd = ag.balloonN >= 3 ? 1e15 : now + 6000; ag.balloonC = bc; }
        else if (U) addBalloonU(U, bc, now);
      } else if (id === 'snowball') {
        var fromX = fig.alpha > 0 && fig.state !== 'kart' ? fig.x : innerWidth / 2, fromY = fig.alpha > 0 && fig.state !== 'kart' ? fig.y - 18 : innerHeight - 20, t = 0.55;
        fig.throwT = now; snowballs.push({ x: fromX, y: fromY, vx: (x - fromX) / t, vy: (y - fromY) / t - 450 * t, by: fig, life: 2 });
      } else if (id === 'feather') {
        toolFx.push({ k: 'feather', x: x, y: y, t: now });
        if (ag) { ag.tickle = now + 2000; } else if (U && !FREEZE) { U.spinV += 14; U.shiver = 1; }
      }
    }
    function toolStep(now, dt) {
      units.forEach(function (U) { U.tilt = (U.tilt || 0) + ((U.tiltT || 0) - (U.tilt || 0)) * Math.min(1, dt * 2.5); });
      toolFx = toolFx.filter(function (f) { return now - f.t < 700; });
      balloonStep(now, dt); fallStep(now, dt); ufoStep(now, dt);
      all().forEach(function (a) { if (a.tickle && now < a.tickle && grounded(a) && now > (a.hopT || 0)) { a.hopT = now + 350; a.state = 'fly'; a.vx = (Math.random() - 0.5) * 40; a.vy = -200; a.py = a.y; } });
      if (magnet && magnet.on) {
        var ppw = pxPerWorld();
        if (!FREEZE) units.forEach(function (U) { var s = sphereScr(U), dx = magnet.x - s.x, dy = magnet.y - s.y, d = Math.hypot(dx, dy); if (d < 340 && d > 5) { var f = (1 - d / 340) * 26; U.vel.x += dx / d * f * dt * U.k; U.vel.y -= dy / d * f * dt * U.k; } });
        all().forEach(function (a) { var dx = magnet.x - a.x, d = Math.abs(dx); if (d < 240 && grounded(a)) a.x += Math.sign(dx) * 60 * dt; else if (a.state === 'fly') { a.vx += (magnet.x - a.x) * dt * 3; a.vy += (magnet.y - a.y) * dt * 3; } });
      }
    }

    // ---- worlds: the tensegrities can turn into a city, a go-kart track, a jungle, outer space, or a cave of treasures
    function setWorld(w) {
      if (SPORT && w !== WORLD) endSport();
      if (w === WORLD || bh) return;
      var now = performance.now(); worldFrom = WORLD; WORLD = w; worldT = now;
      if (worldFrom === 'kart') all().forEach(function (a) { if (a.state === 'kart' || (a.state === 'jump' && a.j.kind === 'kart')) { var R = rowInfo(), nr = nearestRow(a.y); a.kart = null; jumpTo(a, a.x, R[nr].top, 'row', nr, 700); } });
      if (w === 'kart') { var i = 0; all().forEach(function (a) { if (a.state !== 'safe' && a.state !== 'grab') { if (a.drg) { a.drg.rider = null; a.drg = null; } toKart(a, i++); } }); }
      units.forEach(function (U) { spark(U.rig.position.clone(), 6, 2 * U.k * 3); });
      g.classList.toggle('w-dark', DARK()); g.classList.toggle('g-night', DARK()); g.classList.toggle('w-cave', w === 'cave'); g.classList.toggle('w-glass', w === 'glass');
      markWorlds();
    }
    function tensF(now) { var t = (now - worldT) / 1000; if (WORLD === 'tens') return worldFrom === 'tens' ? 1 : ease((t - 0.5) / 0.8); return worldFrom === 'tens' ? 1 - ease(t / 0.8) : 0; }
    function objF(w, now) { var t = (now - worldT) / 1000; if (w === WORLD) { var x = Math.max(0, Math.min(1, (t - 0.35) / 0.9)); return x >= 1 ? 1 : 1 - Math.pow(1 - x, 3) * Math.cos(x * 7) ; } if (w === worldFrom) return Math.max(0, 1 - t / 0.6); return 0; }
    var KARTC = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6', '#f97316'];
    function rekart(a) { var k = a.kart; if (!k) return; a.kartLost = 0; a.helper = null; var p = trackPt(k.u, k.lane); jumpTo(a, p.x, p.y, 'kart', null, 700); }
    function worldStep(now, dt) {
      if (WORLD === 'kart') {
        var KA = all().filter(function (a) { return a.state === 'kart'; });
        KA.forEach(function (a) { if (!(FIGHT || a.role === 'pyro') || now < (a.cool || 0) || a.state !== 'kart') return; KA.forEach(function (o) { if (o === a || o.state !== 'kart' || a.state !== 'kart') return; if (Math.hypot(o.x - a.x, o.y - a.y) < 34) { a.cool = now + 1800; a.punch = now; o.state = 'fly'; o.vx = (Math.random() - 0.5) * 520; o.vy = -480; o.py = o.y; o.kartLost = now; o.helper = null; o.dazed = now + 1500; pows.push({ x: o.x, y: o.y - 14, t: now }); } }); });
        all().forEach(function (v) { if (!v.kartLost || !grounded(v)) return; if (MODE === 'mixed' && !v.helper && now - v.kartLost < 9000) { var hs = KA.filter(function (h) { return h.role === 'fix' && h.state === 'kart'; }); if (hs.length) { hs.sort(function (p, q2) { return Math.hypot(p.x - v.x, p.y - v.y) - Math.hypot(q2.x - v.x, q2.y - v.y); }); var h = hs[0]; v.helper = h; jumpTo(h, v.x, v.y, 'help', v, 650); } } else if (!v.helper && now - v.kartLost > (MODE === 'mixed' ? 9000 : 2400)) rekart(v); });
      }
      all().forEach(function (a) { if (a.state !== 'kart' || !a.kart) return; var k = a.kart; k.u += k.sp * dt * (1 + 0.3 * Math.sin(now / 1700 + a.seed)) * ((a.role === 'pyro' || FIGHT) && now > (a.cool || 0) ? 1.45 : 1); var p = trackPt(k.u, k.lane); a.x = p.x; a.y = p.y; a.kang = p.ang; a.dir = Math.cos(p.ang) >= 0 ? 1 : -1; a.moving = false; });
    }
    function markWorlds() { g.querySelectorAll('.g-tool[data-tool^="w-"]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tool') === 'w-' + WORLD ? 'true' : 'false'); }); }
    function markModes() { g.querySelectorAll('.g-tool[data-tool^="m-"]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tool') === 'm-' + MODE ? 'true' : 'false'); }); var w = g.querySelector('.g-cw.tr'); if (w) w.classList.toggle('on', MODE !== 'calm'); }

    // ---- the black hole timeline: a slow pull and squeeze, held until every animal is safe, then the collapse and the release
    function blackhole() { if (bh || done) return; bh = { t: performance.now(), reset: false, last: performance.now() }; units.forEach(function (U) { U.burn = 0; }); safeN = 0; all().forEach(function (a) { a.saved = false; a.rescuer = null; a.resc = null; }); }
    function holeSuck(k, now) { // the whole screen leans into the hole: names, title and all
      var c0 = scr(new T.Vector3(0, 0, 0)), els = [snake, g.querySelector('.g-mark')];
      els.forEach(function (el, i) { if (!el) return; if (k <= 0.001) { el.style.transform = ''; el.style.transformOrigin = ''; el.style.filter = ''; return; } var r = el.getBoundingClientRect(), ox = c0[0] - r.left , oy = c0[1] - r.top; el.style.transformOrigin = ox + 'px ' + oy + 'px'; el.style.transform = 'rotate(' + (k * k * (i ? 14 : 38) + Math.sin(now / 120) * k * 1.5) + 'deg) scale(' + (1 - (i ? 0.35 : 0.78) * k * k) + ')'; el.style.filter = 'blur(' + (k * 1.2).toFixed(2) + 'px)'; });
    }
    function updateHole(now) { // v20: about five slow seconds of pull, a collapse, a pause, then everything returns
      pullAmt = 0;
      if (!bh) return false;
      var e2 = (now - bh.t) / 1000, PULL = 1.6, SPIN = 6.6, GONE = 8.6, BACK = 10.4;
      if (e2 > 3.2 && !bh.held && all().some(function (a) { return !a.human && !a.saved && a.state !== 'ride' && a.state !== 'sport' && a.state !== 'kart'; })) { if (!bh.wait) bh.wait = now; if (now - bh.wait < 45000) { bh.t += now - bh.last; e2 = (now - bh.t) / 1000; } else bh.held = true; }
      bh.last = now;
      if (e2 >= 3.4 && !bh.forced && bh.held) { bh.forced = true; all().forEach(function (a) { if (!a.human && !a.saved && a.state !== 'ride') { var sp = safeSpot(); a.saved = true; jumpTo(a, sp.x, sp.y, 'safe', sp, 700); } }); }
      var suck = e2 < PULL ? 0 : e2 < SPIN ? ease((e2 - PULL) / (SPIN - PULL)) : e2 < GONE ? 1 : 1 - ease(Math.min(1, (e2 - GONE) / (BACK - GONE - 0.4)));
      holeSuck(suck * 0.85, now);
      if (e2 < PULL) { var t = ease(e2 / PULL); pullAmt = 0.4 + t * 2; units.forEach(function (U, n) { U.kv = U.k * (1 - 0.3 * t); U.rig.scale.set(U.kv * (1 + 0.1 * t * Math.sin(now / 90 + n)), U.kv * (1 - 0.1 * t * Math.sin(now / 90 + n)), U.kv); }); return false; }
      if (!bh.from) { bh.from = true; units.forEach(function (U) { U.bhFrom = U.rig.position.clone(); }); }
      units.forEach(function (U, n) {
        if (e2 < SPIN) { var t2 = Math.pow((e2 - PULL) / (SPIN - PULL), 1.6), ang = t2 * t2 * 7 + n * 0.08, p0 = U.bhFrom, rr2 = 1 - t2; U.rig.position.set((p0.x * Math.cos(ang) - p0.y * Math.sin(ang)) * rr2, (p0.x * Math.sin(ang) + p0.y * Math.cos(ang)) * rr2, 0); U.kv = U.k * 0.7 * Math.max(0.02, 1 - t2 * 0.98); U.rig.scale.setScalar(U.kv); U.spinV = 4 + 20 * t2; }
        else if (e2 < GONE) { U.rig.visible = false; if (!bh.reset) rebuild(U); }
        else { U.rig.visible = true; var t3 = ease(Math.min(1, (e2 - GONE) / (BACK - GONE))); U.rig.position.copy(U.home).multiplyScalar(t3); U.kv = U.k * Math.max(0.02, t3); U.rig.scale.setScalar(U.kv); U.vel.set(0, 0, 0); }
      });
      if (e2 >= SPIN && !bh.reset) { bh.reset = true; spark(new T.Vector3(0, 0, 0), 40, 2.4); FLASH = now; }
      if (e2 > BACK + 0.3) { units.forEach(function (U) { U.rig.visible = true; U.kv = 0; U.rig.scale.setScalar(U.k); U.rig.position.copy(U.home); U.spinV = 0; }); holeSuck(0, now); bh = null; return false; }
      return true;
    }
    function agentAt(x, y) {
      var list = [fig].concat(crit.slice().reverse(), [dog]);
      for (var k = 0; k < list.length; k++) { var a = list[k]; if (a === fig && fig.alpha <= 0) continue; var s = a.sc * (a.human ? 1 : 1.3) / 1.4 * 1.4; if (Math.hypot(x - a.x, y - (a.y - 12 * s)) < 16 * s + 8) return a; }
      return null;
    }
    // ================= v15 drawing (the animal style is frozen: pastel fill, dark outline, as of v14.1) =================
    var WATER_INK = 'rgba(59,130,246,';
    function rr(c, x, y, w, h, r) { c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r); c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); }
    function drawMore(c, a, K, ph, sw, m, now, sc, ink) { // great apes, African animals, ocean animals
      if (K === 'gorilla' || K === 'chimp' || K === 'orangutan') {
        var BODY = K === 'gorilla' ? '#6b7280' : K === 'chimp' ? '#8b5a2b' : '#ea580c', FACE = K === 'gorilla' ? '#d6d3d1' : K === 'chimp' ? '#f5d0a9' : '#d4a373', big = K === 'gorilla' ? 1.15 : 1;
        tube(c, sc, 2.8, BODY, function () { c.moveTo(-5, -9); c.lineTo(-6 + sw * 2.5, 0); }); tube(c, sc, 2.8, BODY, function () { c.moveTo(-1, -9); c.lineTo(-1 - sw * 2.5, 0); });
        blob(c, BODY, function () { c.ellipse(-1, -13 * big, 8.5 * big, 7 * big, -0.35, 0, 6.283); });
        if (K === 'orangutan') { c.strokeStyle = '#c2410c'; c.lineWidth = 1.2 / sc; c.beginPath(); for (var f = -6; f <= 3; f += 3) { c.moveTo(f, -9); c.lineTo(f - 1, -5.5); } c.stroke(); c.strokeStyle = ink; c.lineWidth = 2.1 / sc; }
        var reach = K === 'orangutan' ? 2 : 0;
        tube(c, sc, 3, BODY, function () { c.moveTo(5, -17 * big); c.lineTo(9 + reach - sw * 2, 0); });
        blob(c, BODY, function () { c.arc(8, -21 * big, 5 * big, 0, 6.283); });
        if (K === 'chimp') { blob(c, FACE, function () { c.arc(3.8, -22, 1.8, 0, 6.283); }); }
        blob(c, FACE, function () { c.ellipse(9.8, -20 * big, 3.3, 2.9, 0, 0, 6.283); });
        c.beginPath(); c.moveTo(7.5, -22.6 * big); c.lineTo(12, -22.4 * big); c.stroke();
        dot(c, 10, -21 * big, 0.8, ink); dot(c, 12.2, -19.2 * big, 0.6, ink);
        c.beginPath(); c.arc(10.5, -18.8 * big, 1.2, 0.4, 2.6); c.stroke();
        return true;
      }
      if (K === 'lion') {
        c.beginPath(); c.moveTo(-6, -8); c.lineTo(-6 + sw * 3, 0); c.moveTo(-3, -8); c.lineTo(-3 - sw * 3, 0); c.moveTo(4, -8); c.lineTo(4 - sw * 3, 0); c.moveTo(7, -8); c.lineTo(7 + sw * 3, 0); c.stroke();
        tube(c, sc, 2, '#fbbf24', function () { c.moveTo(-9, -11); c.quadraticCurveTo(-15, -12, -15 + Math.sin(now / 300), -19); }); dot(c, -15 + Math.sin(now / 300), -20, 1.8, '#b45309');
        blob(c, '#fbbf24', function () { c.ellipse(0, -11, 10, 5.2, 0, 0, 6.283); });
        blob(c, '#d97706', function () { for (var k = 0; k < 14; k++) { var an = k / 14 * 6.283, r = k % 2 ? 5.2 : 7.2; c.lineTo(10 + Math.cos(an) * r, -16 + Math.sin(an) * r); } c.closePath(); });
        blob(c, '#fcd34d', function () { c.arc(10.5, -16, 4.2, 0, 6.283); });
        dot(c, 11.6, -17, 0.8, ink); dot(c, 14.2, -15.2, 0.9, '#7c2d12');
        return true;
      }
      if (K === 'cheetah') {
        c.beginPath(); c.moveTo(-6, -8); c.lineTo(-6 + sw * 4, 0); c.moveTo(-3, -8); c.lineTo(-3 - sw * 4, 0); c.moveTo(4, -8); c.lineTo(4 - sw * 4, 0); c.moveTo(7, -8); c.lineTo(7 + sw * 4, 0); c.stroke();
        tube(c, sc, 1.8, '#fbbf24', function () { c.moveTo(-10, -11); c.quadraticCurveTo(-18, -10, -20 + Math.sin(now / 250) * 2, -16); }); dot(c, -20 + Math.sin(now / 250) * 2, -16.5, 1.3, '#422006');
        blob(c, '#fbbf24', function () { c.ellipse(0, -11, 11, 4.4, 0, 0, 6.283); });
        [[-7, -12], [-3, -9.3], [1, -13], [5, -10], [-4, -14.2], [7, -12.6], [-8.5, -9.8], [2.5, -8.8]].forEach(function (p) { dot(c, p[0], p[1], 1.05, '#422006'); });
        tube(c, sc, 3, '#fbbf24', function () { c.moveTo(8, -13); c.lineTo(11, -17); });
        blob(c, '#fbbf24', function () { c.arc(12.5, -18, 3.7, 0, 6.283); });
        blob(c, '#fbbf24', function () { c.moveTo(10.3, -20.8); c.lineTo(10.8, -23.6); c.lineTo(12.6, -21.4); c.closePath(); });
        dot(c, 13.4, -18.9, 0.8, ink); c.strokeStyle = '#422006'; c.lineWidth = 0.9 / sc; c.beginPath(); c.moveTo(13.3, -18.1); c.lineTo(14.1, -15.6); c.stroke(); c.strokeStyle = ink; c.lineWidth = 2.1 / sc; dot(c, 15.9, -17.4, 0.8, ink);
        return true;
      }
      if (K === 'zebra') {
        c.beginPath(); [-7, -4, 4, 7].forEach(function (lx, i) { var o = (i % 2 ? -1 : 1) * sw * 3; c.moveTo(lx, -9); c.lineTo(lx + o, 0); }); c.stroke();
        c.beginPath(); c.moveTo(-9, -13); c.lineTo(-12, -7); c.stroke();
        blob(c, '#fff', function () { c.ellipse(0, -12.5, 9.5, 5, 0, 0, 6.283); });
        c.lineWidth = 1.5 / sc; c.beginPath(); [-6, -3, 0, 3, 6].forEach(function (sx) { c.moveTo(sx, -17); c.lineTo(sx - 1, -9); }); c.stroke(); c.lineWidth = 2.1 / sc;
        tube(c, sc, 3.4, '#fff', function () { c.moveTo(6, -15); c.lineTo(10, -23); });
        blob(c, '#fff', function () { c.ellipse(12.5, -23.5, 4.8, 2.8, 0.35, 0, 6.283); });
        blob(c, '#1f2937', function () { c.moveTo(6.5, -16.5); c.lineTo(8, -25); c.lineTo(10, -24); c.lineTo(8.5, -16); c.closePath(); });
        dot(c, 12.2, -24.4, 0.8, ink); dot(c, 16.2, -22.4, 0.7, ink);
        return true;
      }
      if (K === 'hippo' || K === 'rhino') {
        var B = K === 'hippo' ? '#c4b5fd' : '#a8a29e';
        [[-8, 1], [-4, -1], [3, -1], [7, 1]].forEach(function (L) { blob(c, B, function () { c.rect(L[0] + sw * L[1], -6.5, 3.6, 6.5); }); });
        blob(c, B, function () { c.ellipse(0, -11, 11.5, 7, 0, 0, 6.283); });
        if (K === 'hippo') {
          blob(c, B, function () { rr(c, 7, -18, 10, 9, 3.5); }); dot(c, 15.5, -15.5, 0.8, ink); dot(c, 13.8, -15.8, 0.8, ink);
          blob(c, B, function () { c.arc(8.5, -18.5, 1.6, 0, 6.283); }); dot(c, 10.6, -17, 0.9, ink);
        } else {
          blob(c, B, function () { c.moveTo(7, -17); c.lineTo(15, -15); c.lineTo(18, -10); c.lineTo(9, -8); c.closePath(); });
          blob(c, '#f8fafc', function () { c.moveTo(14, -14); c.lineTo(17, -21); c.lineTo(16.6, -13.6); c.closePath(); });
          blob(c, '#f8fafc', function () { c.moveTo(11.5, -15.5); c.lineTo(12.5, -19); c.lineTo(13.2, -15.2); c.closePath(); });
          blob(c, B, function () { c.moveTo(8, -16.5); c.lineTo(7.5, -20.5); c.lineTo(9.6, -17); c.closePath(); }); dot(c, 10.8, -14.2, 0.8, ink);
        }
        return true;
      }
      if (K === 'crab') {
        var cl = Math.sin(now / 200) * 1.5;
        c.beginPath(); for (var k2 = -1; k2 <= 1; k2++) { var o2 = m ? Math.sin(ph + k2) * 1.5 : 0; c.moveTo(-5 + k2 * 2, -6); c.lineTo(-9 + k2 * 2 + o2, -4); c.lineTo(-10 + k2 * 2 + o2, 0); c.moveTo(5 + k2 * 2, -6); c.lineTo(9 + k2 * 2 - o2, -4); c.lineTo(10 + k2 * 2 - o2, 0); } c.stroke();
        tube(c, sc, 1.8, '#f87171', function () { c.moveTo(-6, -9); c.lineTo(-10, -15); }); tube(c, sc, 1.8, '#f87171', function () { c.moveTo(6, -9); c.lineTo(10, -15); });
        blob(c, '#f87171', function () { c.arc(-10.5, -17.5 + cl, 3.2, 0.5, 5.8); c.lineTo(-10.5, -17.5 + cl); c.closePath(); });
        blob(c, '#f87171', function () { c.arc(10.5, -17.5 - cl, 3.2, -2.6, 2.6, true); c.lineTo(10.5, -17.5 - cl); c.closePath(); });
        blob(c, '#f87171', function () { c.ellipse(0, -7.5, 8.5, 5, 0, 0, 6.283); });
        c.beginPath(); c.moveTo(-2, -12); c.lineTo(-2.4, -15); c.moveTo(2, -12); c.lineTo(2.4, -15); c.stroke();
        blob(c, '#fff', function () { c.arc(-2.4, -16, 1.5, 0, 6.283); }); blob(c, '#fff', function () { c.arc(2.4, -16, 1.5, 0, 6.283); });
        dot(c, -2.2, -16, 0.7, ink); dot(c, 2.6, -16, 0.7, ink);
        return true;
      }
      if (K === 'shark') {
        c.beginPath(); c.moveTo(-2, -6); c.lineTo(-3 + sw * 2.5, 0); c.moveTo(3, -6); c.lineTo(3 - sw * 2.5, 0); c.stroke();
        blob(c, '#94a3b8', function () { c.moveTo(-11, -10); c.lineTo(-17, -17); c.lineTo(-15, -10); c.lineTo(-17, -4); c.closePath(); });
        blob(c, '#94a3b8', function () { c.moveTo(-2, -14); c.lineTo(1, -21); c.lineTo(4, -14); c.closePath(); });
        blob(c, '#94a3b8', function () { c.ellipse(0, -10, 12, 5, 0, 0, 6.283); });
        c.fillStyle = '#f1f5f9'; c.beginPath(); c.ellipse(2, -7.6, 9, 2.4, 0, 0, 6.283); c.fill();
        c.beginPath(); c.moveTo(6, -8); c.lineTo(11.5, -8.5); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); for (var tt = 6.5; tt < 11; tt += 1.5) { c.moveTo(tt, -8.2); c.lineTo(tt + 0.7, -7); c.lineTo(tt + 1.4, -8.3); } c.fill();
        c.lineWidth = 1 / sc; c.beginPath(); c.moveTo(2, -12); c.lineTo(1.5, -9.5); c.moveTo(3.5, -12); c.lineTo(3, -9.5); c.stroke(); c.lineWidth = 2.1 / sc;
        dot(c, 8, -11.5, 0.9, ink);
        return true;
      }
      if (K === 'whale') {
        var bob2 = m ? Math.abs(Math.sin(ph * 0.5)) * 2 : 0; c.translate(0, -bob2);
        blob(c, '#60a5fa', function () { c.moveTo(-12, -9); c.quadraticCurveTo(-18, -16, -21, -19); c.lineTo(-17, -12); c.lineTo(-23, -12); c.closePath(); });
        blob(c, '#60a5fa', function () { c.ellipse(0, -8, 13, 7.5, 0, 0, 6.283); });
        c.fillStyle = '#dbeafe'; c.beginPath(); c.ellipse(2, -3.6, 9.5, 2.6, 0, 0, 6.283); c.fill();
        c.lineWidth = 1 / sc; c.beginPath(); c.moveTo(-3, -2.5); c.lineTo(7, -2.5); c.moveTo(-2, -4.2); c.lineTo(8, -4.2); c.stroke(); c.lineWidth = 2.1 / sc;
        dot(c, 8.5, -9, 1, ink); c.beginPath(); c.arc(9.5, -6.6, 1.6, 0.3, 2.6); c.stroke();
        var sp = (now / 1000 + a.seed) % 4; if (sp < 0.9) { c.strokeStyle = '#3b82f6'; c.lineWidth = 1.4 / sc; c.beginPath(); c.moveTo(2, -15.5); c.lineTo(2, -15.5 - sp * 8); c.moveTo(2, -15.5); c.lineTo(-1.5, -14 - sp * 6); c.moveTo(2, -15.5); c.lineTo(5.5, -14 - sp * 6); c.stroke(); c.strokeStyle = ink; c.lineWidth = 2.1 / sc; }
        return true;
      }
      if (K === 'seal') {
        var lift = m ? Math.abs(Math.sin(ph * 0.7)) * 1.5 : 0;
        blob(c, '#cbd5e1', function () { c.moveTo(-10, -2); c.lineTo(-15, -6); c.lineTo(-14, 0); c.closePath(); });
        blob(c, '#cbd5e1', function () { c.ellipse(-1, -5 - lift, 10, 4.8, -0.15, 0, 6.283); });
        blob(c, '#cbd5e1', function () { c.moveTo(1, -2); c.lineTo(4, 0.5); c.lineTo(6, -2); c.closePath(); });
        blob(c, '#cbd5e1', function () { c.arc(8, -11 - lift, 3.8, 0, 6.283); });
        dot(c, 9, -12 - lift, 0.8, ink); dot(c, 11.8, -10.6 - lift, 0.8, ink);
        c.lineWidth = 0.7 / sc; c.beginPath(); c.moveTo(11, -10 - lift); c.lineTo(14.5, -10.5 - lift); c.moveTo(11, -9.4 - lift); c.lineTo(14.5, -9 - lift); c.stroke(); c.lineWidth = 2.1 / sc;
        if ((a.seed * 10 | 0) % 2) { blob(c, '#ef4444', function () { c.arc(12, -16.5 - lift + Math.sin(now / 200), 2.4, 0, 6.283); }); }
        return true;
      }
      return false;
    }
    var KTOP = { cheetah: 22, dino: 29, octopus: 24, elephant: 23, cat: 19, bird: 17, dog: 20, giraffe: 40, penguin: 20, turtle: 14, bunny: 24, gorilla: 26, lion: 23, crab: 20, zebra: 27, chimp: 26, hippo: 19, shark: 20, orangutan: 26, rhino: 21, whale: 17, seal: 15 };
    function topOf(a) { return a.human ? 30 * a.sc * (a.look ? a.look.h : 1) : (KTOP[a.kind] || 22) * a.sc * 1.3; }
    function drawPerson(c, a, now) {
      var L = a.look, s = a.sc, st = a.state, ink = INK(), sit = st === 'ride' || st === 'kart', air = st === 'fly' || st === 'jump' || st === 'grab' || st === 'balloon';
      var moving = a.moving && !sit && !L.chair, sw = moving ? Math.sin(a.ph * (st === 'play' ? 1.8 : 1)) * 0.6 : air ? Math.sin(a.ph * 2) * 0.5 : 0;
      var h = L.h, w = L.w, hipY = L.chair || sit ? -10.5 : -9 * h, shY = hipY - 8.5 * h, hr = L.kid ? 4.3 : 4.6, hy = shY - hr - 0.3, d = a.dir;
      c.save(); c.translate(a.x, a.y);
      if (st === 'fly' && (FIGHT || WIND || QUAKE) && Math.abs(a.vx) > 200) { c.translate(0, -18); c.rotate(now / 120 * (a.vx > 0 ? 1 : -1)); c.translate(0, 18); }
      c.scale(s, s); c.strokeStyle = ink; c.lineWidth = 2.1 / s; c.lineCap = 'round'; c.lineJoin = 'round';
      var legC = L.dress ? L.skin : L.pants;
      if (L.chair) {
        blob(c, '#e2e8f0', function () { c.arc(-1.5, -5.6, 5.6, 0, 6.283); }); c.lineWidth = 1 / s; c.beginPath(); for (var k = 0; k < 3; k++) { var an = k * 1.05 + (a.moving ? a.x / 6 : 0); c.moveTo(-1.5 + Math.cos(an) * 5, -5.6 + Math.sin(an) * 5); c.lineTo(-1.5 - Math.cos(an) * 5, -5.6 - Math.sin(an) * 5); } c.stroke(); c.lineWidth = 2.1 / s;
        c.beginPath(); c.moveTo(-4.5 * d, -10.5); c.lineTo(-5.5 * d, -20); c.moveTo(-4.5, -10.5); c.lineTo(5, -10.5); c.lineTo(6.5 * d, -2); c.stroke(); dot(c, 6.5 * d, -1.6, 1.5, '#94a3b8');
      }
      if (L.chair || sit) { [0, -1].forEach(function (o) { tube(c, s, 2.5, legC, function () { c.moveTo(o, hipY); c.lineTo(6 * d + o, hipY); c.lineTo(7 * d + o, hipY + 7.5); }); }); }
      else [-1, 1].forEach(function (k) { var fx = k * 1.8 * w + k * Math.sin(sw) * 5.5; tube(c, s, 2.4 * Math.min(1.3, w), legC, function () { c.moveTo(k * 1.3 * w, hipY); c.lineTo(fx, -1); }); dot(c, fx + d * 0.8, -0.6, 1.3, ink); });
      if (L.hair === 'long' || L.hair === 'locs' || L.hair === 'scarf') blob(c, L.hairC, function () { rr(c, -hr - 1, hy - 1, hr * 2 + 2, hr + 5.5, 2.5); });
      if (L.hair === 'ponytail') blob(c, L.hairC, function () { c.ellipse(-d * (hr + 1.5), hy + 2, 1.8, 4, d * 0.4, 0, 6.283); });
      if (L.dress) blob(c, L.shirt, function () { c.moveTo(-2.6 * w, shY); c.lineTo(2.6 * w, shY); c.lineTo(5.6 * w, hipY + 2.5); c.lineTo(-5.6 * w, hipY + 2.5); c.closePath(); });
      else blob(c, L.shirt, function () { if (w > 1.25) c.ellipse(0, (shY + hipY) / 2, 3.4 * w, (hipY - shY) / 2 + 0.8, 0, 0, 6.283); else rr(c, -2.8 * w, shY, 5.6 * w, hipY - shY + 1, 2.2); });
      var sY = shY + 1.2, hands, t2 = now;
      var up = air || st === 'safe' || st === 'balloon' || (PARTY && a.dancing && now - a.dancing < 300 && Math.floor(now / 260) % 2);
      if (sit) hands = [[5 * d, sY + 6], [6.5 * d, sY + 5]];
      else if (st === 'onSphere') hands = [[-6, sY + 5 + Math.sin(now / 120) * 2.5], [6, sY + 5 - Math.sin(now / 120) * 2.5]];
      else if ((a.throwT && now - a.throwT < 320) || (a.punch && now - a.punch < 260) || (a.swing && now - a.swing < 260)) hands = [[-3.5 * d, sY + 7], [8 * d, sY - 2]];
      else if ((a.kindT && a.kindT.start) || (a.hugT && now - a.hugT < 300)) { var kty = a.kindT ? a.kindT.type : 'hug'; hands = kty === 'pet' ? [[-3.4 * w, sY + 7.5], [9 * d, sY - 3 + Math.sin(now / 150) * 1.5]] : kty === 'hug' ? [[7 * d, sY + 2], [8 * d, sY + 4]] : [[-3.4 * w, sY + 7.5], [8 * d, sY + 1]]; }
      else if ((a.paintT && now - a.paintT < 900) || (a.scrub && now - a.scrub < 1300)) hands = [[-3.4 * w, sY + 7.5], [8 * d, sY - 4 + Math.sin(now / 60) * 2]];
      else if (up) hands = [[-6.5, sY - 6 + Math.sin(now / 90) * 1.5], [6.5, sY - 6 - Math.sin(now / 90) * 1.5]];
      else if (st === 'look' && a.hero) hands = [[-3.6 * w, sY + 7.5], [6.5, sY - 4 + Math.sin(now / 100) * 3]];
      else hands = [[-3.4 * w - Math.sin(sw) * 3.5, sY + 7.5], [3.4 * w + Math.sin(sw) * 3.5, sY + 7.5]];
      hands.forEach(function (p, i) { var sx = (i ? 1 : -1) * 2.3 * Math.min(w, 1.25); tube(c, s, 2.1, L.shirt, function () { c.moveTo(sx, sY); c.lineTo(p[0], p[1]); }); dot(c, p[0], p[1], 1.2, L.skin); });
      if (L.old && !sit && !L.chair && !air && st !== 'onSphere') { c.strokeStyle = '#78350f'; c.lineWidth = 1.4 / s; c.beginPath(); c.moveTo(hands[1][0], hands[1][1]); c.lineTo(hands[1][0] + d, 0); c.stroke(); c.strokeStyle = ink; c.lineWidth = 2.1 / s; }
      if (a.kindT && a.kindT.start && (a.kindT.type === 'feed' || a.kindT.type === 'gift')) { var fh = hands[1]; if (a.kindT.type === 'gift') { c.strokeStyle = '#16a34a'; c.lineWidth = 1.2 / s; c.beginPath(); c.moveTo(fh[0], fh[1]); c.lineTo(fh[0] + d * 2, fh[1] - 6); c.stroke(); c.strokeStyle = ink; dot(c, fh[0] + d * 2, fh[1] - 7, 2, '#f472b6'); } else if (a.kindT.o.kind === 'dog') { blob(c, '#fefce8', function () { rr(c, fh[0] - 3, fh[1] - 1.2, 6, 2.4, 1.2); }); } else blob(c, '#ef4444', function () { c.arc(fh[0] + d, fh[1] - 1, 2.2, 0, 6.283); }); }
      if (a.paintT && now - a.paintT < 900) { var ph2 = hands[1]; blob(c, a.paintC, function () { rr(c, ph2[0] - 1.6, ph2[1] - 4, 3.2, 5, 1); }); }
      if (a.scrub && now - a.scrub < 1300) { var sh3 = hands[1]; blob(c, '#fde047', function () { rr(c, sh3[0] - 2.5, sh3[1] - 1.5, 5, 3, 1); }); }
      c.beginPath(); c.moveTo(0, shY); c.lineTo(0, hy + hr); c.stroke();
      if (L.hair === 'scarf') { blob(c, L.hairC, function () { c.arc(0, hy, hr + 1.2, 0, 6.283); }); c.fillStyle = L.skin; c.beginPath(); c.ellipse(d * 0.6, hy + 0.5, hr * 0.72, hr * 0.8, 0, 0, 6.283); c.fill(); }
      else blob(c, L.skin, function () { c.arc(0, hy, hr, 0, 6.283); });
      var hc = L.hairC;
      if (L.hair === 'short' || L.hair === 'long' || L.hair === 'ponytail' || L.hair === 'bob') blob(c, hc, function () { c.arc(0, hy, hr + 0.4, Math.PI * 1.08, Math.PI * 1.92); c.quadraticCurveTo(0, hy - hr * 0.35, -hr * 0.92, hy - hr * 0.35); c.closePath(); });
      if (L.hair === 'bob') { blob(c, hc, function () { rr(c, -hr - 0.8, hy - 1.5, 2, 5, 1); }); blob(c, hc, function () { rr(c, hr - 1.2, hy - 1.5, 2, 5, 1); }); }
      if (L.hair === 'bun') { blob(c, hc, function () { c.arc(0, hy, hr + 0.4, Math.PI * 1.08, Math.PI * 1.92); c.closePath(); }); blob(c, hc, function () { c.arc(0, hy - hr - 1.5, 2.2, 0, 6.283); }); }
      if (L.hair === 'curly' || L.hair === 'locs') { c.fillStyle = hc; for (var k2 = 0; k2 < 7; k2++) { var an2 = Math.PI * (1.05 + k2 * 0.15); c.beginPath(); c.arc(Math.cos(an2) * hr, hy + Math.sin(an2) * hr, 1.9, 0, 6.283); c.fill(); c.stroke(); } }
      var lx = a.hero ? Math.cos(Math.atan2(fig.lookY - (a.y - 25), fig.lookX - a.x)) * 1.4 : d * 0.9, ly = a.hero ? Math.sin(Math.atan2(fig.lookY - (a.y - 25), fig.lookX - a.x)) * 1.1 : 0;
      dot(c, -1.6 + lx, hy - 0.3 + ly, 0.75, '#0f172a'); dot(c, 1.6 + lx, hy - 0.3 + ly, 0.75, '#0f172a');
      if (L.beard) blob(c, hc, function () { c.arc(0, hy + 0.8, hr - 0.4, 0.25, Math.PI - 0.25); c.closePath(); });
      else { c.strokeStyle = '#0f172a'; c.lineWidth = 0.9 / s; c.beginPath(); c.arc(lx * 0.5, hy + 1.3, 1.5, 0.35, Math.PI - 0.35); c.stroke(); }
      if (L.glasses) { c.strokeStyle = '#0f172a'; c.lineWidth = 0.8 / s; c.beginPath(); c.arc(-1.7 + lx, hy - 0.3, 1.5, 0, 6.283); c.moveTo(3.2 + lx, hy - 0.3); c.arc(1.7 + lx, hy - 0.3, 1.5, 0, 6.283); c.moveTo(-0.2 + lx, hy - 0.4); c.lineTo(0.2 + lx, hy - 0.4); c.stroke(); }
      c.restore();
      if (a.hero) { c.save(); c.translate(a.x, a.y); c.scale(1.4, 1.4); c.translate(-a.x, -a.y); drawItem(c, a.x, a.y, now); c.restore(); }
    }
    var SMK = 3, SMW = 520, SMS = 130, SMC = 760; // three swings: wind-up, strike, follow-through
    function smashAngle(now) { var S = fig.smash; if (!S) return -0.45; var t = now - S.t0, k = Math.floor(t / SMC), u = t - k * SMC; if (k >= SMK) return -0.45; if (u < SMW) return -0.45 - ease(u / SMW) * 2.0; if (u < SMW + SMS) return -2.45 + ((u - SMW) / SMS) * 3.75; return 1.3 - ((u - SMW - SMS) / (SMC - SMW - SMS)) * 0.4; }
    function heroSmashStep(now) {
      var S = fig.smash; if (!S) return; if (fig.state !== 'onSphere' || fig.U !== S.U || !fig.item) { fig.smash = null; return; }
      var t = now - S.t0; if (t >= SMK * SMC) { fig.smash = null; return; }
      var hitAt = S.k * SMC + SMW + SMS; if (t < hitAt) return; S.k++;
      var U = S.U, sp = sphereScr(U), hx = fig.x + fig.dir * 16, hy = fig.y + 2; pows.push({ x: hx, y: hy, t: now }); fig.swing = now; fig.hitT = now;
      for (var q = 0; q < 8; q++) chunks.push({ x: hx, y: hy, vx: (Math.random() - 0.5) * 220, vy: -80 - Math.random() * 180, r: 2, c: fig.item === 'hammer' ? '#94a3b8' : '#e2e8f0', life: 0.6 });
      if (WORLD === 'tens') { var lv = liveCables(U); for (var m = 0; m < 2 && m < lv.length; m++) snap(U, U.cables.indexOf(lv[m]), false); U.vel.add(new T.Vector3(fig.dir * 0.6, -1.4, 0).multiplyScalar(U.k * 2)); U.spinV += fig.dir * 8; if (fig.item === 'hammer' && S.k === SMK) collapse(U, 4); }
      else if (fig.item === 'sword') cutObj2(U, (Math.random() - 0.5) * 0.9, sp.x + (Math.random() - 0.5) * sp.r * 0.6, sp.y + (Math.random() - 0.5) * sp.r * 0.6);
      else { U.vel.add(new T.Vector3(0, -1.2, 0).multiplyScalar(U.k * 2)); U.shiver = 1; if (S.k === SMK) smashObj(U); }
    }
    function drawItem(c, x, y, now) {
      if (!fig.item) return;
      var hx = x + fig.dir * 8, hy = y - 11, an = smashAngle(now), S = fig.smash, inStrike = S && ((now - S.t0) % SMC) > SMW && ((now - S.t0) % SMC) < SMW + SMS + 60;
      c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
      if (fig.labelT && now - fig.labelT < 1800) { var nm = { sword: 'Sword!', hammer: 'Hammer!', torch: 'Torch!' }[fig.item]; if (nm) { c.font = '800 9px system-ui,sans-serif'; c.textAlign = 'center'; c.lineWidth = 3; c.strokeStyle = '#fff'; c.strokeText(nm, x, y - 44); c.fillStyle = '#0f172a'; c.fillText(nm, x, y - 44); } }
      if (fig.item === 'sword' || fig.item === 'hammer') {
        if (inStrike) { c.strokeStyle = 'rgba(148,163,184,.45)'; c.lineWidth = 5; c.beginPath(); c.arc(hx, hy, 20, fig.dir > 0 ? -Math.PI / 2 - 0.9 : -Math.PI / 2 + 0.9, fig.dir > 0 ? 0.2 : Math.PI - 0.2, fig.dir < 0); c.stroke(); }
        c.translate(hx, hy); c.rotate(fig.dir * an); var ink = INK();
        if (fig.item === 'hammer') { c.strokeStyle = ink; c.lineWidth = 4.2; c.beginPath(); c.moveTo(0, 3); c.lineTo(0, -19); c.stroke(); c.strokeStyle = '#b45309'; c.lineWidth = 2.6; c.stroke(); c.fillStyle = '#94a3b8'; c.strokeStyle = ink; c.lineWidth = 1.4; c.beginPath(); rr(c, -8, -25, 16, 8, 1.5); c.fill(); c.stroke(); c.fillStyle = '#cbd5e1'; c.fillRect(-7, -24, 14, 2); }
        else { c.strokeStyle = ink; c.lineWidth = 3.4; c.beginPath(); c.moveTo(0, 3); c.lineTo(0, -2); c.stroke(); c.strokeStyle = '#7c2d12'; c.lineWidth = 2.2; c.stroke(); c.strokeStyle = ink; c.lineWidth = 2; c.beginPath(); c.moveTo(-5, -2); c.lineTo(5, -2); c.stroke(); c.fillStyle = '#e2e8f0'; c.beginPath(); c.moveTo(-2, -3); c.lineTo(-2, -22); c.lineTo(0, -26); c.lineTo(2, -22); c.lineTo(2, -3); c.closePath(); c.fill(); c.lineWidth = 1.1; c.stroke(); c.strokeStyle = 'rgba(100,116,139,.6)'; c.beginPath(); c.moveTo(0, -4); c.lineTo(0, -21); c.stroke(); }
      }
      if (fig.item === 'torch') { c.strokeStyle = '#92400e'; c.lineWidth = 3; c.beginPath(); c.moveTo(hx, hy + 2); c.lineTo(hx + fig.dir * 2, hy - 10); c.stroke(); var fl2 = 1 + Math.sin(now / 60) * 0.15; var gr5 = c.createRadialGradient(hx + fig.dir * 2, hy - 14, 0, hx + fig.dir * 2, hy - 14, 7 * fl2); gr5.addColorStop(0, 'rgba(255,250,220,1)'); gr5.addColorStop(0.4, 'rgba(255,180,60,.95)'); gr5.addColorStop(1, 'rgba(255,90,0,0)'); c.fillStyle = gr5; c.beginPath(); c.ellipse(hx + fig.dir * 2, hy - 15, 4.5 * fl2, 7 * fl2, 0, 0, 6.283); c.fill(); }
      if (fig.item === 'water') fig.item = null;
      if (false) { c.strokeStyle = '#dc2626'; c.lineWidth = 3.2; c.beginPath(); c.moveTo(x, y - 12); c.quadraticCurveTo(hx - fig.dir * 4, hy + 6, hx + fig.dir * 3, hy - 2); c.stroke(); c.fillStyle = '#facc15'; c.fillRect(hx + fig.dir * 3 - 2, hy - 4, 4, 4); }
      c.restore();
    }
    function arcDrops(c, x0, y0, x1, y1, now, t) { // a stream of separate droplets along an arc
      var mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 50;
      for (var k = 0; k < 16; k++) { var u = ((now / 500 + k / 16) % 1), x = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, y = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1; c.fillStyle = 'rgba(59,130,246,' + (0.85 * (1 - t)).toFixed(2) + ')'; c.beginPath(); c.arc(x, y, 2.2, 0, 6.283); c.fill(); c.fillStyle = 'rgba(255,255,255,' + (0.8 * (1 - t)).toFixed(2) + ')'; c.beginPath(); c.arc(x - 0.6, y - 0.6, 0.7, 0, 6.283); c.fill(); }
    }
    function drawKart(c, a, front) {
      var k = a.kart; if (!k) return; var ink = INK();
      c.save(); c.translate(a.x, a.y + 3); c.scale(a.dir, 1); c.strokeStyle = ink; c.lineWidth = 2; c.lineJoin = 'round';
      if (!front) { blob(c, '#475569', function () { c.arc(-10, 5, 4, 0, 6.283); }); blob(c, '#475569', function () { c.arc(10, 5, 4, 0, 6.283); }); }
      else { blob(c, k.col, function () { c.moveTo(-15, -4); c.lineTo(12, -4); c.lineTo(17, 1); c.lineTo(15, 4); c.lineTo(-15, 4); c.closePath(); }); c.fillStyle = '#fff'; c.beginPath(); c.arc(1, 0, 2.6, 0, 6.283); c.fill(); c.fillStyle = ink; c.font = 'bold 4px system-ui'; c.textAlign = 'center'; c.fillText(String((crit.indexOf(a) + 3) % 99), 1, 1.5); blob(c, '#334155', function () { c.arc(-10, 5, 3.6, 0, 6.283); }); blob(c, '#334155', function () { c.arc(10, 5, 3.6, 0, 6.283); }); }
      c.restore();
    }
    function drawAgent(c, a, now) {
      if (a.hero && fig.alpha <= 0) return;
      var z = a.z || 0;
      var under = (grounded(a) || a.state === 'sport') && a.y > innerHeight - WLV + 6, dive = under && WLV >= 110 && a.y > innerHeight - WLV + 30, flt = WLV > 24 && under && !dive, oy = a.y, raft = flt && ((a.seed * 10) | 0) % 3 === 0;
      if (dive) a.y = oy + Math.sin(now / 300 + a.seed * 5) * 5;
      if (flt) { a.y = innerHeight - WLV + (raft ? 2 : 10) + Math.sin(now / 400 + a.seed * 4) * 2; if (raft) { c.save(); c.strokeStyle = INK(); c.lineWidth = 1.5; c.fillStyle = '#b45309'; c.beginPath(); rr(c, a.x - 18, a.y - 2, 36, 7, 2); c.fill(); c.stroke(); c.strokeStyle = 'rgba(120,53,15,.6)'; c.beginPath(); for (var pk = -12; pk <= 12; pk += 8) { c.moveTo(a.x + pk, a.y - 2); c.lineTo(a.x + pk, a.y + 5); } c.stroke(); c.restore(); } }
      if (a.state === 'sled') drawSled(c, a);
      if (a.mount && a.state === 'sport') drawMount(c, a, now);
      else if (a.state === 'sport') { c.fillStyle = 'rgba(15,23,42,' + (z ? 0.12 : 0.16) + ')'; c.beginPath(); c.ellipse(a.x, a.y + 1, 9 * a.sc / 1.4, 2.6, 0, 0, 6.283); c.fill(); if (a.team != null && SPORT && SPORT.teams[a.team] && SPORT.teams[a.team].indexOf(a) >= 0) { c.strokeStyle = TEAMC[a.team]; c.lineWidth = 2; c.beginPath(); c.ellipse(a.x, a.y + 1, 10 * a.sc / 1.4, 3.2, 0, 0, 6.283); c.stroke(); } }
      a.y -= z;
      if (a.flip) { var fc = a.y - topOf(a) / 2; c.save(); c.translate(a.x, fc); c.rotate(a.flip * (a.dir || 1)); c.translate(-a.x, -fc); drawAgent1(c, a, now); c.restore(); }
      else drawAgent1(c, a, now);
      a.y += z;
      if (a.state === 'balloon' && (a.balloonN || 1) > 1) { var tp = a.y - topOf(a); for (var bk = 1; bk < a.balloonN; bk++) { var bx2 = a.x + (bk % 2 ? -1 : 1) * Math.ceil(bk / 2) * 14 + Math.sin(now / 500 + bk) * 4, by2 = tp - 34 - bk * 4; c.strokeStyle = INK(); c.lineWidth = 1; c.beginPath(); c.moveTo(a.x, tp + 4); c.lineTo(bx2, by2 + 12); c.stroke(); c.fillStyle = (a.balC || [])[bk] || '#f472b6'; c.lineWidth = 1.4; c.beginPath(); c.ellipse(bx2, by2, 9, 12, 0, 0, 6.283); c.fill(); c.stroke(); } }
      if (dive) { drawScuba(c, a, now, false); a.y = oy; }
      if (flt && !raft) drawScuba(c, a, now, true);
      if (flt) { if (!raft) { c.save(); c.strokeStyle = INK(); c.lineWidth = 1.3; c.fillStyle = ['#f472b6', '#facc15', '#22d3ee'][((a.seed * 7) | 0) % 3]; c.beginPath(); c.ellipse(a.x, a.y - 5, 13 * a.sc / 1.4, 4, 0, 0, 6.283); c.fill(); c.stroke(); c.fillStyle = 'rgba(96,165,250,.55)'; c.beginPath(); c.ellipse(a.x, a.y - 2, 15, 3, 0, 0, 6.283); c.fill(); c.restore(); } a.y = oy; }
    }
    function drawAgent1(c, a, now) {
      var s = a.human ? a.sc : a.sc * 1.3, top = topOf(a);
      if (a.state === 'balloon') { var bx = a.x + Math.sin(now / 500 + a.seed) * 6, by = a.y - top - 34; c.strokeStyle = INK(); c.lineWidth = 1; c.beginPath(); c.moveTo(a.x, a.y - top + 4); c.quadraticCurveTo(a.x + 6, a.y - top - 14, bx, by + 12); c.stroke(); c.save(); c.strokeStyle = INK(); c.lineWidth = 2; c.fillStyle = a.balloonC; c.beginPath(); c.ellipse(bx, by, 9, 11.5, 0, 0, 6.283); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(bx - 3, by - 4, 2, 3.5, -0.4, 0, 6.283); c.fill(); c.restore(); }
      if (a.state === 'kart') drawKart(c, a, false);
      c.save();
      var cy = a.y - top / 2;
      if (a.shake && now - a.shake < 700) { c.translate(a.x, cy); c.rotate(Math.sin(now / 22) * 0.28); c.translate(-a.x, -cy); }
      if (a.tickle && now < a.tickle) { c.translate(a.x, a.y); c.rotate(Math.sin(now / 50) * 0.12); c.translate(-a.x, -a.y); }
      var zz = sleepPose(a, now); if (zz) { c.translate(a.x, a.y); c.rotate(a.dir * Math.PI / 2 * 0.95); c.translate(-a.x, -a.y); }
      if (a.human) drawPerson(c, a, now); else drawCrit(c, a, now);
      c.restore();
      if (zz) { c.fillStyle = INK(); c.font = '700 10px system-ui,sans-serif'; c.textAlign = 'left'; var zt = (now / 600) % 1; c.globalAlpha = 1 - zt; c.fillText('z', a.x + 8, a.y - 14 - zt * 12); c.font = '700 13px system-ui,sans-serif'; c.fillText('Z', a.x + 14, a.y - 22 - zt * 14); c.globalAlpha = 1; }
      if (a.state === 'hospbed') { c.fillStyle = '#fff'; c.strokeStyle = INK(); c.lineWidth = 1; c.beginPath(); c.rect(a.x - 12, a.y - 9, 6, 5); c.fill(); c.stroke(); c.fillStyle = '#ef4444'; c.fillRect(a.x - 10, a.y - 8, 2, 3); }
      if (a.winT && now - a.winT < 6000) { var wy = a.y - topOf(a) - 18; c.save(); c.translate(a.x, wy); c.strokeStyle = INK(); c.lineWidth = 1.3; c.fillStyle = '#facc15'; c.beginPath(); c.moveTo(-7, -8); c.lineTo(7, -8); c.quadraticCurveTo(7, 3, 0, 3); c.quadraticCurveTo(-7, 3, -7, -8); c.fill(); c.stroke(); c.fillRect(-1.5, 3, 3, 4); c.fillRect(-5, 7, 10, 2.5); c.strokeRect(-5, 7, 10, 2.5); c.restore(); }
      teamMark(c, a, now);
      if (a.state === 'kart') drawKart(c, a, true);
      if (FREEZE) winterGear(c, a, now); else if (SUN) sunGear(c, a);
      drawTreat(c, a, now);
      if (RAIN && grounded(a)) umbrella(c, a, now);
      if (a.loot && WORLD === 'cave') { var lt = topOf(a), lx = a.x, ly = a.y - lt; c.save(); c.strokeStyle = INK(); c.lineWidth = 1; if (a.loot === 'crown') { c.fillStyle = '#facc15'; c.beginPath(); c.moveTo(lx - 6, ly); c.lineTo(lx - 7, ly - 7); c.lineTo(lx - 3, ly - 3); c.lineTo(lx, ly - 8); c.lineTo(lx + 3, ly - 3); c.lineTo(lx + 7, ly - 7); c.lineTo(lx + 6, ly); c.closePath(); c.fill(); c.stroke(); } else if (a.loot === 'gem') { c.fillStyle = '#a5f3fc'; c.beginPath(); c.moveTo(lx + a.dir * 9, ly + 8); c.lineTo(lx + a.dir * 13, ly + 12); c.lineTo(lx + a.dir * 9, ly + 17); c.lineTo(lx + a.dir * 5, ly + 12); c.closePath(); c.fill(); c.stroke(); } else if (a.loot === 'necklace') { c.strokeStyle = '#f8fafc'; c.lineWidth = 2.4; c.beginPath(); c.arc(lx, ly + lt * 0.3, 5, 0.2, Math.PI - 0.2); c.stroke(); } else { c.fillStyle = '#fde047'; c.beginPath(); c.ellipse(lx + a.dir * 8, ly + lt * 0.5 + Math.sin(now / 150) * 3, 3, 3, 0, 0, 6.283); c.fill(); c.stroke(); } c.restore(); }
      if (a.truck) drawTruck(c, a, now);
      if (a.paintT && now - a.paintT < 900 && a.U) { var gs = sphereScr(a.U); c.fillStyle = a.paintC; for (var pq = 0; pq < 8; pq++) { var u2 = ((now / 300 + pq / 8) % 1); c.globalAlpha = 0.7 * (1 - u2); c.beginPath(); c.arc(a.x + a.dir * 10 + (gs.x - a.x) * u2 * 0.5, a.y - 20 + (gs.y - a.y) * u2 * 0.4 + Math.sin(pq) * 3, 1.5 + u2 * 2, 0, 6.283); c.fill(); } c.globalAlpha = 1; }
      if (a.tint && !a.human) [[-5, 0.55], [3, 0.45], [7, 0.7]].forEach(function (p) { c.fillStyle = a.tint; c.beginPath(); c.arc(a.x + p[0] * a.dir * s / 1.4, a.y - top * p[1], 2.2 * s / 1.4, 0, 6.283); c.fill(); });
      if (a.wet && now - a.wet < 2600) for (var k = 0; k < 3; k++) { var dy = ((now / 7 + k * 41) % 24); c.fillStyle = 'rgba(59,130,246,.75)'; c.beginPath(); c.ellipse(a.x + (k - 1) * 5 * s / 1.4, a.y - top * 0.7 + dy, 1.2, 1.9, 0, 0, 6.283); c.fill(); }
      if (a.snow > 0.05) { c.fillStyle = '#fff'; c.strokeStyle = 'rgba(148,163,184,.8)'; c.lineWidth = 1; c.beginPath(); c.ellipse(a.x + (a.human ? 0 : a.dir * 4 * s / 1.4), a.y - top - 1, 6 * s / 1.4 * a.snow, 2.6 * a.snow + 0.5, 0, Math.PI, 0); c.fill(); c.stroke(); }
      if (a.dazed && now < a.dazed) for (var k2 = 0; k2 < 3; k2++) { var an = now / 180 + k2 * 2.1; c.fillStyle = '#facc15'; c.strokeStyle = INK(); c.lineWidth = 0.8; c.save(); c.translate(a.x + Math.cos(an) * 9, a.y - top - 5 + Math.sin(an) * 3); c.beginPath(); for (var q = 0; q < 10; q++) { var r = q % 2 ? 1.3 : 3, aa = q / 10 * 6.283; c.lineTo(Math.cos(aa) * r, Math.sin(aa) * r); } c.closePath(); c.fill(); c.stroke(); c.restore(); }
      if (a.tickle && now < a.tickle) { c.fillStyle = INK(); c.font = '600 11px system-ui,sans-serif'; c.textAlign = 'center'; c.fillText(Math.floor(now / 250) % 2 ? 'hee hee' : 'ha ha', a.x, a.y - top - 8); }
      if (a.squirt && now - a.squirt.t < 1400) { var sq = sphereScr(a.squirt.U), sc2 = a.sc * 1.3; arcDrops(c, a.x + a.dir * 17 * sc2, a.y - 3 * sc2, sq.x, sq.y, now, Math.max(0, (now - a.squirt.t - 900) / 500)); }
      if (a.spray && now - a.spray < 900 && a.sprayU) { var sp = sphereScr(a.sprayU); arcDrops(c, a.x + a.dir * 8, a.y - top * 0.5, sp.x, sp.y, now, (now - a.spray) / 900); }
      if (fig.spray && a.hero && now - fig.spray < 900 && fig.sprayU) { var sp2 = sphereScr(fig.sprayU); arcDrops(c, a.x + a.dir * 12, a.y - 16, sp2.x, sp2.y, now, (now - fig.spray) / 900); }
      if (a.match && now - a.match < 900) { var mx = a.x + a.dir * 10, my = a.y - top * 0.45; var gm = c.createRadialGradient(mx, my - 4, 0, mx, my - 4, 5); gm.addColorStop(0, 'rgba(255,250,220,1)'); gm.addColorStop(1, 'rgba(255,120,20,0)'); c.fillStyle = gm; c.beginPath(); c.ellipse(mx, my - 5, 3, 5, 0, 0, 6.283); c.fill(); }
    }
    function drawAgents(c, now) { var A = all(); A.sort(function (p, q2) { return (p.state === 'ride' ? 1 : 0) - (q2.state === 'ride' ? 1 : 0) || (SPORT ? p.y - q2.y : 0); }); A.forEach(function (a) { if (a.state !== 'ride') drawAgent(c, a, now); }); if (ball.on) { c.fillStyle = '#f59e0b'; c.strokeStyle = INK(); c.lineWidth = 1.2; c.beginPath(); c.arc(ball.x, ball.y, 3.4, 0, 6.283); c.fill(); c.stroke(); } }
    function drawDragons(c, now) {
      dragons.forEach(function (d) {
        if (d.state === 'away') return;
        var x = d.x, y = d.y, dr = d.dir, fl = Math.sin(now / (d.state === 'wait' ? 160 : 110) + d.seed), sc = 1.25, ink = INK(), P = DCOL[d.col], BODY = P[0], DK = P[1], WING = P[2];
        c.save(); c.translate(x, y); c.scale(dr * sc, sc); c.strokeStyle = ink; c.lineWidth = 2.1 / sc; c.lineCap = 'round'; c.lineJoin = 'round';
        blob(c, WING, function () { c.moveTo(-12, -3); c.lineTo(-30, -24 - fl * 14); c.lineTo(-20, -20 - fl * 10); c.lineTo(-14, -24 - fl * 12); c.lineTo(-6, -14 - fl * 6); c.lineTo(4, -5); c.closePath(); });
        tube(c, sc, 4, BODY, function () { c.moveTo(-26, 2); c.quadraticCurveTo(-44, 9 + fl * 4, -56, -2); });
        blob(c, DK, function () { c.moveTo(-56, -2); c.lineTo(-66, -8); c.lineTo(-62, 0); c.lineTo(-66, 5); c.closePath(); });
        c.beginPath(); c.moveTo(-14, 8); c.lineTo(-17, 14); c.lineTo(-14, 14); c.moveTo(6, 8); c.lineTo(4, 14); c.lineTo(7, 14); c.stroke();
        blob(c, BODY, function () { c.ellipse(-6, 2, 23, 9, -0.06, 0, 6.283); });
        c.fillStyle = WING; c.beginPath(); c.ellipse(-4, 6.5, 15, 3.2, -0.05, 0, 6.283); c.fill();
        blob(c, DK, function () { c.moveTo(-24, -4); c.lineTo(-21, -9); c.lineTo(-18, -5.5); c.lineTo(-15, -10); c.lineTo(-12, -6.5); c.closePath(); });
        tube(c, sc, 5.5, BODY, function () { c.moveTo(12, -2); c.quadraticCurveTo(21, -9, 24, -17); });
        var jaw = Math.abs(Math.sin(now / 400 + d.seed)) * 1.5 + (d.squirt ? 2 : 0);
        blob(c, BODY, function () { c.moveTo(20, -18); c.lineTo(21, -25); c.lineTo(33, -25); c.lineTo(35, -21); c.lineTo(26, -20); c.lineTo(34, -20 + jaw); c.lineTo(33, -17.5 + jaw); c.lineTo(22, -15); c.closePath(); });
        blob(c, DK, function () { c.moveTo(22, -25); c.lineTo(18, -31); c.lineTo(25, -25.5); c.closePath(); });
        dot(c, 26, -22.5, 1, d.col === 'black' ? '#fde047' : ink);
        blob(c, '#e2e8f0', function () { c.ellipse(-2, -6.5, 6.5, 2.4, 0, 0, 6.283); });
        c.restore();
        if (d.rider) drawAgent(c, d.rider, now);
        c.save(); c.translate(x, y); c.scale(dr * sc, sc); c.strokeStyle = ink; c.lineWidth = 2.1 / sc; c.lineJoin = 'round';
        blob(c, WING, function () { c.moveTo(-4, -4); c.lineTo(-14, -26 + fl * 12); c.lineTo(-6, -22 + fl * 9); c.lineTo(0, -24 + fl * 10); c.lineTo(8, -6); c.closePath(); });
        c.restore();
        if (d.squirt && d.col === 'blue') { var s = sphereScr(d.squirt.U); arcDrops(c, x + dr * 42, y - 23, s.x, s.y, now, Math.max(0, (now - d.squirt.t - 900) / 400)); }
      });
    }
    // ================= v20: themed pieces in the tensegrity spots, a brighter cave, pools, puddles, sledding, rafts, more weather =================
    var THEMEN = { dogs: 'Dog park', careers: 'Career city', parents: 'Home sweet home', joy: 'Art studio', fun: 'Game room', exist: 'Big questions', calm: 'Quiet garden' };
    var THC = { dogs: ['#f5c58a', '#b45309', '#fde68a', '#7c2d12'], careers: ['#93c5fd', '#1d4ed8', '#e0e7ff', '#1e3a8a'], parents: ['#fbcfe8', '#be185d', '#fde68a', '#9d174d'], joy: ['#fdba74', '#c2410c', '#a7f3d0', '#7c3aed'], fun: ['#86efac', '#059669', '#fde047', '#db2777'], exist: ['#cbd5e1', '#475569', '#c4b5fd', '#1e293b'], calm: ['#99f6e4', '#0f766e', '#d9f99d', '#134e4a'] };
    function drawThemeObj(c, i, r, now) { // drawn with (0,0) at the foot of the spot; the piece fills about 2r tall
      var P = THC[tm] || THC.dogs, ink = INK(), v = i % 4, bob = Math.sin(now / 700 + i) * 2;
      c.lineWidth = 2; c.strokeStyle = ink; c.lineJoin = 'round'; c.lineCap = 'round';
      if (tm === 'dogs') {
        if (v === 0 || v === 2) { var fur = ['#f5c58a', '#a16207', '#f8fafc', '#fde68a'][(i >> 1) % 4], ear = ['#b45309', '#713f12', '#334155', '#d97706'][(i >> 1) % 4], wag = Math.sin(now / 300 + i) * 0.15;
          blob(c, ear, function () { c.ellipse(-r * 0.62, -r * 1.05, r * 0.24, r * 0.5, 0.35 + wag, 0, 6.283); }); blob(c, ear, function () { c.ellipse(r * 0.62, -r * 1.05, r * 0.24, r * 0.5, -0.35 - wag, 0, 6.283); });
          blob(c, fur, function () { c.ellipse(0, -r * 1.05 + bob, r * 0.62, r * 0.66, 0, 0, 6.283); });
          if ((i >> 1) % 4 === 2) blob(c, '#334155', function () { c.ellipse(-r * 0.25, -r * 1.25 + bob, r * 0.2, r * 0.18, 0, 0, 6.283); });
          blob(c, '#fff7ed', function () { c.ellipse(0, -r * 0.82 + bob, r * 0.34, r * 0.26, 0, 0, 6.283); });
          dot(c, -r * 0.24, -r * 1.18 + bob, r * 0.07, ink); dot(c, r * 0.24, -r * 1.18 + bob, r * 0.07, ink); dot(c, -r * 0.21, -r * 1.21 + bob, r * 0.025, '#fff');
          blob(c, '#1f2937', function () { c.ellipse(0, -r * 0.92 + bob, r * 0.11, r * 0.08, 0, 0, 6.283); });
          var tg = Math.abs(Math.sin(now / 250 + i)) * r * 0.08; blob(c, '#fb7185', function () { c.ellipse(r * 0.04, -r * 0.66 + bob + tg, r * 0.09, r * 0.13 + tg * 0.5, 0, 0, 6.283); });
          c.beginPath(); c.moveTo(-r * 0.12, -r * 0.78 + bob); c.quadraticCurveTo(0, -r * 0.7 + bob, r * 0.12, -r * 0.78 + bob); c.stroke();
          blob(c, '#ef4444', function () { rr(c, -r * 0.42, -r * 0.48, r * 0.84, r * 0.12, r * 0.06); }); dot(c, 0, -r * 0.36, r * 0.07, '#facc15');
        } else if (v === 1) { c.save(); c.translate(0, -r); c.rotate(Math.sin(i) * 0.4); blob(c, '#fff', function () { c.ellipse(0, r * 0.22, r * 0.42, r * 0.34, 0, 0, 6.283); }); blob(c, '#b45309', function () { c.ellipse(0, r * 0.22, r * 0.34, r * 0.27, 0, 0, 6.283); }); [[-0.42, -0.25], [-0.15, -0.5], [0.15, -0.5], [0.42, -0.25]].forEach(function (p) { blob(c, '#b45309', function () { c.ellipse(p[0] * r, p[1] * r, r * 0.13, r * 0.17, p[0] * 0.8, 0, 6.283); }); }); c.restore(); }
        else { c.save(); c.translate(0, -r * 0.9); c.rotate(-0.35 + Math.sin(now / 900 + i) * 0.05); blob(c, '#fef3c7', function () { rr(c, -r * 0.6, -r * 0.09, r * 1.2, r * 0.18, r * 0.08); [-1, 1].forEach(function (sd) { c.moveTo(sd * r * 0.6, 0); c.arc(sd * r * 0.68, -r * 0.1, r * 0.13, 0, 6.283); c.moveTo(sd * r * 0.6, 0); c.arc(sd * r * 0.68, r * 0.1, r * 0.13, 0, 6.283); }); }); c.restore(); var by = -r * 0.25 - Math.abs(Math.sin(now / 380 + i)) * r * 0.5; blob(c, '#a3e635', function () { c.arc(r * 0.55, by, r * 0.18, 0, 6.283); }); c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.beginPath(); c.arc(r * 0.55, by, r * 0.12, 0.4, 2.4); c.stroke(); }
        return;
      }
      if (tm === 'careers') {
        if (v === 0) { blob(c, '#7c2d12', function () { rr(c, -r * 0.2, -r * 1.45, r * 0.4, r * 0.2, r * 0.05); }); blob(c, '#b45309', function () { rr(c, -r * 0.7, -r * 1.3, r * 1.4, r * 0.95, r * 0.12); }); c.beginPath(); c.moveTo(-r * 0.7, -r * 0.95); c.lineTo(r * 0.7, -r * 0.95); c.stroke(); blob(c, '#facc15', function () { rr(c, -r * 0.1, -r * 1.02, r * 0.2, r * 0.14, 2); }); }
        else if (v === 1) { blob(c, '#cbd5e1', function () { c.moveTo(-r * 0.8, -r * 0.35); c.lineTo(r * 0.8, -r * 0.35); c.lineTo(r * 0.95, -r * 0.2); c.lineTo(-r * 0.95, -r * 0.2); c.closePath(); }); blob(c, '#1e293b', function () { rr(c, -r * 0.7, -r * 1.45, r * 1.4, r * 1.08, r * 0.08); }); blob(c, '#e0f2fe', function () { rr(c, -r * 0.6, -r * 1.36, r * 1.2, r * 0.9, r * 0.04); }); var bh2 = [0.3, 0.5, 0.42, 0.7, 0.85]; bh2.forEach(function (h, k) { var hh = h * r * 0.7 * (0.85 + 0.15 * Math.sin(now / 500 + k + i)); c.fillStyle = k === 4 ? '#22c55e' : '#3b82f6'; c.fillRect(-r * 0.48 + k * r * 0.2, -r * 0.5 - hh, r * 0.13, hh); }); }
        else if (v === 2) { blob(c, '#facc15', function () { c.moveTo(-r * 0.5, -r * 1.6); c.lineTo(r * 0.5, -r * 1.6); c.quadraticCurveTo(r * 0.5, -r * 0.95, 0, -r * 0.9); c.quadraticCurveTo(-r * 0.5, -r * 0.95, -r * 0.5, -r * 1.6); c.closePath(); }); c.beginPath(); c.arc(-r * 0.5, -r * 1.38, r * 0.2, Math.PI * 0.5, Math.PI * 1.5); c.arc(r * 0.5, -r * 1.38, r * 0.2, -Math.PI * 0.5, Math.PI * 0.5); c.stroke(); blob(c, '#eab308', function () { rr(c, -r * 0.1, -r * 0.92, r * 0.2, r * 0.4, 2); }); blob(c, '#1d4ed8', function () { rr(c, -r * 0.4, -r * 0.52, r * 0.8, r * 0.3, r * 0.06); }); dot(c, 0, -r * 1.3, r * 0.12, '#fff'); }
        else { var fl2 = Math.sin(now / 120 + i) * r * 0.08; blob(c, '#f97316', function () { c.moveTo(-r * 0.15, -r * 0.5); c.lineTo(0, -r * 0.1 + fl2 * 3); c.lineTo(r * 0.15, -r * 0.5); c.closePath(); }); blob(c, '#e2e8f0', function () { c.moveTo(0, -r * 1.9); c.quadraticCurveTo(r * 0.38, -r * 1.4, r * 0.25, -r * 0.6); c.lineTo(-r * 0.25, -r * 0.6); c.quadraticCurveTo(-r * 0.38, -r * 1.4, 0, -r * 1.9); c.closePath(); }); blob(c, '#3b82f6', function () { c.arc(0, -r * 1.3, r * 0.13, 0, 6.283); }); blob(c, '#ef4444', function () { c.moveTo(-r * 0.25, -r * 0.85); c.lineTo(-r * 0.5, -r * 0.5); c.lineTo(-r * 0.25, -r * 0.6); c.closePath(); c.moveTo(r * 0.25, -r * 0.85); c.lineTo(r * 0.5, -r * 0.5); c.lineTo(r * 0.25, -r * 0.6); c.closePath(); }); }
        return;
      }
      if (tm === 'parents') {
        if (v === 0) { blob(c, '#fde68a', function () { rr(c, -r * 0.7, -r * 1.15, r * 1.4, r * 1.1, 3); }); blob(c, '#be185d', function () { c.moveTo(-r * 0.85, -r * 1.1); c.lineTo(0, -r * 1.75); c.lineTo(r * 0.85, -r * 1.1); c.closePath(); }); blob(c, '#92400e', function () { rr(c, -r * 0.18, -r * 0.55, r * 0.36, r * 0.5, 2); }); c.fillStyle = '#ef4444'; c.beginPath(); var hx = r * 0.4, hy = -r * 0.85, hs = r * 0.12 * (1 + 0.1 * Math.sin(now / 300)); c.moveTo(hx, hy + hs); c.bezierCurveTo(hx - hs * 2, hy - hs * 0.5, hx - hs, hy - hs * 1.8, hx, hy - hs * 0.8); c.bezierCurveTo(hx + hs, hy - hs * 1.8, hx + hs * 2, hy - hs * 0.5, hx, hy + hs); c.fill(); }
        else if (v === 1) { blob(c, '#fff', function () { c.moveTo(-r * 0.55, -r * 1.05); c.lineTo(r * 0.45, -r * 1.05); c.quadraticCurveTo(r * 0.45, -r * 0.35, -r * 0.05, -r * 0.35); c.quadraticCurveTo(-r * 0.55, -r * 0.35, -r * 0.55, -r * 1.05); c.closePath(); }); c.beginPath(); c.arc(r * 0.5, -r * 0.8, r * 0.16, -1.4, 1.4); c.stroke(); blob(c, '#fbcfe8', function () { c.ellipse(-r * 0.05, -r * 0.3, r * 0.7, r * 0.12, 0, 0, 6.283); }); c.strokeStyle = 'rgba(100,116,139,.6)'; c.lineWidth = 1.6; for (var st2 = 0; st2 < 3; st2++) { var ox = -r * 0.3 + st2 * r * 0.25, ph2 = now / 500 + st2; c.beginPath(); c.moveTo(ox, -r * 1.15); c.bezierCurveTo(ox + Math.sin(ph2) * 8, -r * 1.35, ox - Math.sin(ph2) * 8, -r * 1.5, ox, -r * 1.7); c.stroke(); } }
        else if (v === 2) { blob(c, '#9d174d', function () { rr(c, -r * 0.75, -r * 1.55, r * 1.5, r * 1.1, r * 0.25); }); blob(c, '#ec4899', function () { rr(c, -r * 0.85, -r * 0.95, r * 1.7, r * 0.5, r * 0.15); }); blob(c, '#fde68a', function () { rr(c, -r * 0.45, -r * 1.3, r * 0.9, r * 0.55, r * 0.1); }); c.strokeStyle = '#f59e0b'; c.lineWidth = 1.2; for (var kk2 = 0; kk2 < 4; kk2++) { c.beginPath(); c.moveTo(-r * 0.4, -r * 1.2 + kk2 * r * 0.12); c.lineTo(r * 0.4, -r * 1.2 + kk2 * r * 0.12); c.stroke(); } c.strokeStyle = ink; c.lineWidth = 2; c.beginPath(); c.moveTo(-r * 0.6, -r * 0.45); c.lineTo(-r * 0.6, 0); c.moveTo(r * 0.6, -r * 0.45); c.lineTo(r * 0.6, 0); c.stroke(); }
        else { blob(c, '#fff', function () { rr(c, -r * 0.7, -r * 1.65, r * 1.4, r * 1.25, 3); }); blob(c, '#fce7f3', function () { rr(c, -r * 0.56, -r * 1.5, r * 1.12, r * 0.95, 2); }); [[-0.3, '#f59e0b', 1], [0, '#ec4899', 0.8], [0.3, '#3b82f6', 1]].forEach(function (p) { var px = p[0] * r, hh2 = r * 0.5 * p[2]; dot(c, px, -r * 0.62 - hh2, r * 0.1, p[1]); c.strokeStyle = p[1]; c.lineWidth = 2.4; c.beginPath(); c.moveTo(px, -r * 0.55 - hh2 * 0.8); c.lineTo(px, -r * 0.6); c.stroke(); }); c.strokeStyle = ink; c.lineWidth = 2; c.beginPath(); c.moveTo(-r * 0.2, -r * 0.4); c.lineTo(0, -r * 0.1); c.lineTo(r * 0.2, -r * 0.4); c.stroke(); }
        return;
      }
      if (tm === 'joy') {
        if (v === 0) { blob(c, '#fde68a', function () { c.ellipse(0, -r, r * 0.8, r * 0.6, -0.2, 0, 6.283); }); ['#ef4444', '#3b82f6', '#22c55e', '#a855f7', '#f97316'].forEach(function (cl, k) { dot(c, -r * 0.45 + k * r * 0.22, -r * (1.25 - (k % 2) * 0.2), r * 0.11, cl); }); blob(c, '#fff', function () { c.arc(r * 0.35, -r * 0.8, r * 0.13, 0, 6.283); }); }
        else if (v === 1) { c.beginPath(); c.moveTo(-r * 0.6, 0); c.lineTo(-r * 0.2, -r * 1.8); c.lineTo(r * 0.2, -r * 1.8); c.lineTo(r * 0.6, 0); c.stroke(); blob(c, '#fff', function () { rr(c, -r * 0.65, -r * 1.65, r * 1.3, r * 1.0, 2); }); var sx = Math.sin(now / 800 + i) * r * 0.1; blob(c, '#fde047', function () { c.arc(r * 0.3 + sx, -r * 1.35, r * 0.14, 0, 6.283); }); blob(c, '#86efac', function () { c.moveTo(-r * 0.6, -r * 0.7); c.quadraticCurveTo(-r * 0.2, -r * 1.2, r * 0.1, -r * 0.9); c.quadraticCurveTo(r * 0.4, -r * 1.1, r * 0.6, -r * 0.7); c.closePath(); }); }
        else if (v === 2) { tube(c, 1, 3, '#16a34a', function () { c.moveTo(0, 0); c.quadraticCurveTo(r * 0.1, -r * 0.6, 0, -r * 1.1); }); var sp2 = now / 3000 + i; for (var pe = 0; pe < 8; pe++) { var an = pe / 8 * 6.283 + sp2; blob(c, ['#f472b6', '#fb923c'][pe % 2], function () { c.ellipse(Math.cos(an) * r * 0.32, -r * 1.3 + Math.sin(an) * r * 0.32, r * 0.24, r * 0.12, an, 0, 6.283); }); } blob(c, '#facc15', function () { c.arc(0, -r * 1.3, r * 0.18, 0, 6.283); }); }
        else { c.save(); c.translate(0, -r); c.rotate(0.7 + Math.sin(now / 600 + i) * 0.15); blob(c, '#a16207', function () { rr(c, -r * 0.06, -r * 0.2, r * 0.12, r * 0.9, 2); }); blob(c, '#94a3b8', function () { rr(c, -r * 0.08, -r * 0.35, r * 0.16, r * 0.18, 1); }); blob(c, '#7c3aed', function () { c.moveTo(-r * 0.08, -r * 0.35); c.quadraticCurveTo(0, -r * 0.65, r * 0.08, -r * 0.35); c.closePath(); }); c.restore(); ['#7c3aed', '#ec4899', '#22d3ee'].forEach(function (cl, k) { c.fillStyle = cl; c.globalAlpha = 0.7; c.beginPath(); c.arc(-r * 0.5 + k * r * 0.2, -r * (0.35 + k * 0.15), r * (0.12 - k * 0.02), 0, 6.283); c.fill(); c.globalAlpha = 1; }); }
        return;
      }
      if (tm === 'fun') {
        if (v === 0) { blob(c, '#475569', function () { c.moveTo(-r * 0.8, -r * 1.1); c.quadraticCurveTo(-r * 0.9, -r * 0.4, -r * 0.55, -r * 0.45); c.lineTo(-r * 0.3, -r * 0.7); c.lineTo(r * 0.3, -r * 0.7); c.lineTo(r * 0.55, -r * 0.45); c.quadraticCurveTo(r * 0.9, -r * 0.4, r * 0.8, -r * 1.1); c.quadraticCurveTo(r * 0.6, -r * 1.35, 0, -r * 1.3); c.quadraticCurveTo(-r * 0.6, -r * 1.35, -r * 0.8, -r * 1.1); c.closePath(); }); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(-r * 0.55, -r * 1.05); c.lineTo(-r * 0.35, -r * 1.05); c.moveTo(-r * 0.45, -r * 1.15); c.lineTo(-r * 0.45, -r * 0.95); c.stroke(); [['#ef4444', 0.4, -1.12], ['#22c55e', 0.55, -1.0], ['#3b82f6', 0.25, -1.0], ['#facc15', 0.4, -0.88]].forEach(function (b) { dot(c, b[1] * r, b[2] * r, r * 0.07, b[0]); }); }
        else if (v === 1) { [[-0.35, 0.2], [0.3, -0.25]].forEach(function (d2, k) { c.save(); c.translate(d2[0] * r, -r * 0.8); c.rotate(d2[1] + Math.sin(now / 700 + i + k) * 0.1); blob(c, '#fff', function () { rr(c, -r * 0.3, -r * 0.3, r * 0.6, r * 0.6, r * 0.1); }); var pips = k ? [[-1, -1], [1, 1], [0, 0], [-1, 1], [1, -1]] : [[-1, -1], [1, 1], [0, 0]]; pips.forEach(function (p) { dot(c, p[0] * r * 0.15, p[1] * r * 0.15, r * 0.05, '#db2777'); }); c.restore(); }); }
        else if (v === 2) { ['#f472b6', '#facc15', '#60a5fa'].forEach(function (cl, k) { var bx = (k - 1) * r * 0.4, by2 = -r * (1.35 + (k % 2) * 0.2) + Math.sin(now / 500 + k + i) * 3; c.beginPath(); c.moveTo(0, -r * 0.2); c.lineTo(bx, by2 + r * 0.3); c.stroke(); blob(c, cl, function () { c.ellipse(bx, by2, r * 0.25, r * 0.31, 0, 0, 6.283); }); }); }
        else { var kx = Math.sin(now / 900 + i) * r * 0.15; blob(c, '#22d3ee', function () { c.moveTo(kx, -r * 1.9); c.lineTo(kx + r * 0.45, -r * 1.35); c.lineTo(kx, -r * 0.85); c.lineTo(kx - r * 0.45, -r * 1.35); c.closePath(); }); c.beginPath(); c.moveTo(kx, -r * 1.9); c.lineTo(kx, -r * 0.85); c.moveTo(kx - r * 0.45, -r * 1.35); c.lineTo(kx + r * 0.45, -r * 1.35); c.stroke(); c.beginPath(); c.moveTo(kx, -r * 0.85); c.bezierCurveTo(kx - r * 0.3, -r * 0.6, kx + r * 0.3, -r * 0.4, 0, 0); c.stroke(); [0.55, 0.38, 0.2].forEach(function (t) { dot(c, kx * (t / 0.85) + Math.sin(t * 20) * 4, -r * t, r * 0.06, '#db2777'); }); }
        return;
      }
      if (tm === 'exist') {
        if (v === 0) { var sd2 = ((now / 4000) + i * 0.3) % 1; blob(c, '#a16207', function () { rr(c, -r * 0.55, -r * 1.85, r * 1.1, r * 0.14, 2); rr(c, -r * 0.55, -r * 0.2, r * 1.1, r * 0.14, 2); }); blob(c, 'rgba(224,242,254,.7)', function () { c.moveTo(-r * 0.42, -r * 1.7); c.lineTo(r * 0.42, -r * 1.7); c.quadraticCurveTo(r * 0.42, -r * 1.15, 0, -r * 1.02); c.quadraticCurveTo(r * 0.42, -r * 0.9, r * 0.42, -r * 0.2); c.lineTo(-r * 0.42, -r * 0.2); c.quadraticCurveTo(-r * 0.42, -r * 0.9, 0, -r * 1.02); c.quadraticCurveTo(-r * 0.42, -r * 1.15, -r * 0.42, -r * 1.7); c.closePath(); }); c.fillStyle = '#fbbf24'; c.beginPath(); c.moveTo(-r * 0.3 * (1 - sd2), -r * (1.2 + 0.4 * (1 - sd2))); c.lineTo(r * 0.3 * (1 - sd2), -r * (1.2 + 0.4 * (1 - sd2))); c.lineTo(0, -r * 1.08); c.fill(); c.beginPath(); c.moveTo(-r * 0.38, -r * 0.24); c.lineTo(r * 0.38, -r * 0.24); c.lineTo(0, -r * 0.24 - r * 0.5 * sd2); c.fill(); c.fillRect(-1, -r * 1.05, 2, r * 0.8); }
        else if (v === 1) { c.font = '900 ' + Math.round(r * 1.6) + 'px Georgia,serif'; c.textAlign = 'center'; c.fillStyle = '#c4b5fd'; c.lineWidth = 2; c.strokeText('?', 0, -r * 0.3 + bob); c.fillText('?', 0, -r * 0.3 + bob); }
        else if (v === 2) { blob(c, '#f8fafc', function () { rr(c, -r * 0.22, -r * 1.05, r * 0.44, r * 0.95, 3); }); c.beginPath(); c.moveTo(0, -r * 1.05); c.lineTo(0, -r * 1.15); c.stroke(); var fk = Math.sin(now / 90 + i) * r * 0.04, gl2 = c.createRadialGradient(0, -r * 1.35, 0, 0, -r * 1.35, r * 0.6); gl2.addColorStop(0, 'rgba(253,224,71,.5)'); gl2.addColorStop(1, 'rgba(253,224,71,0)'); c.fillStyle = gl2; c.beginPath(); c.arc(0, -r * 1.35, r * 0.6, 0, 6.283); c.fill(); blob(c, '#fbbf24', function () { c.moveTo(0, -r * 1.65 + fk); c.quadraticCurveTo(r * 0.14, -r * 1.3, 0, -r * 1.17); c.quadraticCurveTo(-r * 0.14, -r * 1.3, 0, -r * 1.65 + fk); c.closePath(); }); }
        else { blob(c, '#fff', function () { c.moveTo(0, -r * 0.5); c.quadraticCurveTo(-r * 0.4, -r * 0.65, -r * 0.85, -r * 0.55); c.lineTo(-r * 0.85, -r * 1.35); c.quadraticCurveTo(-r * 0.4, -r * 1.45, 0, -r * 1.3); c.quadraticCurveTo(r * 0.4, -r * 1.45, r * 0.85, -r * 1.35); c.lineTo(r * 0.85, -r * 0.55); c.quadraticCurveTo(r * 0.4, -r * 0.65, 0, -r * 0.5); c.closePath(); }); c.beginPath(); c.moveTo(0, -r * 1.3); c.lineTo(0, -r * 0.5); c.stroke(); c.strokeStyle = '#94a3b8'; c.lineWidth = 1.2; for (var ln = 0; ln < 4; ln++) { c.beginPath(); c.moveTo(-r * 0.7, -r * (1.18 - ln * 0.15)); c.lineTo(-r * 0.15, -r * (1.12 - ln * 0.15)); c.moveTo(r * 0.15, -r * (1.12 - ln * 0.15)); c.lineTo(r * 0.7, -r * (1.18 - ln * 0.15)); c.stroke(); } }
        return;
      }
      // calm
      if (v === 0) { [-0.5, 0.5, -0.25, 0.25, 0].forEach(function (a2, k) { c.save(); c.translate(0, -r * 0.55); c.rotate(a2 * 1.6); blob(c, k === 4 ? '#f9a8d4' : '#fbcfe8', function () { c.moveTo(0, 0); c.quadraticCurveTo(-r * 0.25, -r * 0.45, 0, -r * 0.8); c.quadraticCurveTo(r * 0.25, -r * 0.45, 0, 0); c.closePath(); }); c.restore(); }); blob(c, '#86efac', function () { c.ellipse(0, -r * 0.45, r * 0.8, r * 0.14, 0, 0, 6.283); }); }
      else if (v === 1) { [[0.6, 0.2], [0.48, 0.17], [0.36, 0.15], [0.24, 0.13]].reduce(function (y, s2, k) { blob(c, ['#cbd5e1', '#94a3b8', '#e2e8f0', '#a8a29e'][k], function () { c.ellipse(Math.sin(k * 2.1 + i) * r * 0.06, y - s2[1] * r, s2[0] * r, s2[1] * r, 0, 0, 6.283); }); return y - s2[1] * r * 1.9; }, 0); }
      else if (v === 2) { c.fillStyle = '#ccfbf1'; c.beginPath(); c.moveTo(-r, 0); for (var wx = -r; wx <= r; wx += 4) c.lineTo(wx, -r * 0.6 - Math.sin(wx / r * 3 + now / 600 + i) * r * 0.15); c.lineTo(r, 0); c.closePath(); c.fill(); c.strokeStyle = '#0f766e'; c.beginPath(); for (var wx2 = -r; wx2 <= r; wx2 += 4) { var wy = -r * 0.6 - Math.sin(wx2 / r * 3 + now / 600 + i) * r * 0.15; if (wx2 === -r) c.moveTo(wx2, wy); else c.lineTo(wx2, wy); } c.stroke(); }
      else { blob(c, '#fef9c3', function () { c.arc(0, -r * 1.2, r * 0.5, 0.6, 5.7); c.arc(r * 0.2, -r * 1.25, r * 0.42, 5.4, 0.9, true); c.closePath(); }); [[-0.7, -1.7], [0.6, -1.6], [0.75, -0.9]].forEach(function (p, k) { var tw2 = 0.6 + 0.4 * Math.sin(now / 400 + k + i); dot(c, p[0] * r, p[1] * r, r * 0.06 * tw2 + 1, '#facc15'); }); }
    }
    // ---- the cave: light stone, layered rock teeth with drips and crystals
    function drawCaveTop(c, now, W, k) {
            c.fillStyle = '#a8977f'; c.beginPath(); c.moveTo(0, 0); for (var x = 0; x <= W + 20; x += 20) c.lineTo(x, (10 + Math.sin(x * 0.05) * 5 + Math.sin(x * 0.013) * 6) * k); c.lineTo(W, 0); c.closePath(); c.fill();
      var tm0 = g.querySelector('h1.g-mark'), TR = tm0 ? tm0.getBoundingClientRect() : null; // v29: never hang over the title
      for (var s = 0; s < W; s += 38) { var h = (14 + srnd(s, 1) * 30) * k, w = 7 + srnd(s, 2) * 9, x0 = s + srnd(s, 3) * 16, y0 = 10, over = TR && TR.width && x0 + w > TR.left - 6 && x0 - w < TR.right + 6;
        if (over) { h = Math.min(h, Math.max(0, TR.top - 6 - y0)); if (h < 5) continue; }
        var gr = c.createLinearGradient(x0 - w, 0, x0 + w, 0); gr.addColorStop(0, '#8b7b65'); gr.addColorStop(0.45, '#c9b89e'); gr.addColorStop(1, '#7a6a55'); c.fillStyle = gr; c.strokeStyle = '#6b5b47'; c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(x0 - w, y0); c.quadraticCurveTo(x0 - w * 0.55, y0 + h * 0.5, x0 - w * 0.12, y0 + h * 0.92); c.quadraticCurveTo(x0, y0 + h * 1.02, x0 + w * 0.12, y0 + h * 0.92); c.quadraticCurveTo(x0 + w * 0.55, y0 + h * 0.5, x0 + w, y0); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x0 - w * 0.3, y0 + 4); c.quadraticCurveTo(x0 - w * 0.25, y0 + h * 0.5, x0 - w * 0.05, y0 + h * 0.8); c.stroke();
        c.strokeStyle = 'rgba(107,91,71,.4)'; c.beginPath(); c.moveTo(x0 - w * 0.6, y0 + h * 0.25); c.lineTo(x0 + w * 0.5, y0 + h * 0.3); c.moveTo(x0 - w * 0.4, y0 + h * 0.5); c.lineTo(x0 + w * 0.35, y0 + h * 0.55); c.stroke();
        var dp = ((now / (1400 + srnd(s, 4) * 1600)) + srnd(s, 5)) % 1; if (srnd(s, 6) < 0.5 && !over) { c.fillStyle = 'rgba(147,197,253,.9)'; c.beginPath(); c.ellipse(x0, y0 + h + dp * dp * 160, 1.6, 2.4, 0, 0, 6.283); c.fill(); }
        if (srnd(s, 7) < 0.3) { c.fillStyle = ['#a5f3fc', '#f0abfc', '#fde68a'][s % 3]; c.strokeStyle = '#6b5b47'; c.beginPath(); c.moveTo(x0 + w * 0.7, y0 + 2); c.lineTo(x0 + w * 0.95, y0 + 12); c.lineTo(x0 + w * 1.2, y0 + 2); c.closePath(); c.fill(); c.stroke(); }
      }
    }
    // ---- swirl a circle: water wells up where you swirled and ripples out as a round pool
    var pools = [];
    function waterPool(x, y) { var now = performance.now(); pools.push({ x: x, y: y, t: now }); for (var q = 0; q < 60; q++) { var an = q / 60 * 6.283 * 3, sp = 120 + q * 4; drops.push({ x: x, y: y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp * 0.6 - 160, life: 1.4, r: 1.4 + Math.random() }); } all().forEach(function (a) { if (Math.hypot(a.x - x, a.y - y) < 220) a.wet = now; }); setTimeout(drench, 600); }
    function drawPools(c, now) {
      pools = pools.filter(function (p) { return now - p.t < 7000; });
      pools.forEach(function (p) { var t = Math.max(0, (now - p.t) / 1000), R = Math.min(1, t / 1.4) * 170, al = t < 4 ? 1 : Math.max(0, 1 - (t - 4) / 3);
        c.save(); c.globalAlpha = al; var gr = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, R + 1); gr.addColorStop(0, 'rgba(59,130,246,.35)'); gr.addColorStop(0.8, 'rgba(96,165,250,.25)'); gr.addColorStop(1, 'rgba(147,197,253,0)'); c.fillStyle = gr; c.beginPath(); c.ellipse(p.x, p.y, R, R * 0.62, 0, 0, 6.283); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.6; for (var k = 0; k < 4; k++) { var rk = ((t * 70 + k * 45) % 180); if (rk > R) continue; c.globalAlpha = al * (1 - rk / 180); c.beginPath(); c.ellipse(p.x, p.y, rk, rk * 0.62, 0, 0, 6.283); c.stroke(); }
        c.globalAlpha = al; c.strokeStyle = 'rgba(37,99,235,.6)'; c.lineWidth = 2; c.beginPath(); for (var a2 = 0; a2 < 12.56; a2 += 0.2) { var rr3 = a2 * 4 * Math.min(1, t); c.lineTo(p.x + Math.cos(a2 + t * 4) * rr3, p.y + Math.sin(a2 + t * 4) * rr3 * 0.62); } c.stroke(); c.restore(); });
    }
    // ---- rain: puddles gather on the words; animals splash in them; the friend holds the umbrella over the dog
    function puddleStep(now, dt) {
      SN.forEach(function (it) { if (!it.vis) return; if (RAIN && Math.random() < dt * 0.25) it.pud = Math.min(1, (it.pud || 0) + 0.35); else if (!RAIN && it.pud) it.pud = Math.max(0, it.pud - dt * (SUN ? 0.4 : 0.05)); });
    }
    function drawPuddles(c, now) {
      SN.forEach(function (it) { if (!it.vis || !(it.pud > 0.02)) return; var cx = (it.x0 + it.x1) / 2, w = (it.x1 - it.x0) * 0.42 * it.pud, y = it.yb - 13; c.save(); c.fillStyle = 'rgba(96,165,250,' + (0.35 + 0.25 * it.pud) + ')'; c.strokeStyle = 'rgba(37,99,235,.45)'; c.lineWidth = 1; c.beginPath(); c.ellipse(cx, y, w, 2.6 + it.pud * 1.6, 0, 0, 6.283); c.fill(); c.stroke(); if (RAIN) { var rp = ((now / 600 + it.off * 0.13) % 1 + 1) % 1; c.strokeStyle = 'rgba(255,255,255,' + (0.8 * (1 - rp)) + ')'; c.beginPath(); c.ellipse(cx + Math.sin(it.off) * w * 0.4, y, 2 + rp * 8, 0.8 + rp * 2.5, 0, 0, 6.283); c.stroke(); } c.restore(); });
    }
    function rainPlay(a, now) { // returns a target x, or null; a hop into a puddle makes a splash
      if (!RAIN || a.human || !grounded(a) || FIGHT || SPORT) return null;
      if (a.pet && grounded(fig) && fig.row === a.row) { if (!a.rmT || now > a.rmT) { a.rmT = now + 7000 + Math.random() * 5000; a.rmode = Math.random() < 0.5 ? 'shelter' : 'play'; } if (a.rmode === 'shelter') return fig.x + fig.dir * 3; }
      else if (!a.pet && (a.seed * 7 | 0) % 3 !== 0) return null;
      var best = null, bd = 1e9; (rowSpans[a.row] || []).forEach(function (sp) { if (!(sp.it.pud > 0.3)) return; var cx = (sp.x0 + sp.x1) / 2, d = Math.abs(cx - a.x); if (d < bd) { bd = d; best = sp; } }); if (!best) return null;
      var cx2 = (best.x0 + best.x1) / 2; if (bd < 6 && now > (a.hopT || 0)) { a.hopT = now + 1400 + Math.random() * 1500; var R = rowInfo(); jumpTo(a, a.x + (Math.random() - 0.5) * 10, R[a.row].top, 'row', a.row, 420); a.splashIt = best.it; }
      return cx2;
    }
    // ---- deep snow: plows heap it on the left into a hill; the right becomes a snow village; sleds, then a ramp
    function snowH(x) { var W = innerWidth, f = Math.max(0, 1 - x / (W * 0.5)); return Math.min(innerHeight * 0.75, SNOWG * (1 + 1.7 * Math.pow(f, 1.3))); }
    var sleds = 0;
    function sledStep(a, now, dt) {
      var W = innerWidth, H = innerHeight, sl = a.sl;
      if (!sl.air) { sl.v = Math.min(420, sl.v + dt * (120 + snowH(a.x) * 0.6 * (1 - a.x / W))); a.x += sl.v * dt; a.y = H - snowH(a.x) + 2; a.dir = 1; a.moving = false;
        var rampX = W * 0.46; if (SNOWG > 70 && !sl.done && a.x > rampX - 4 && a.x < rampX + 10) { sl.air = true; sl.vx = sl.v * 0.9; sl.vy = -sl.v * 0.85; sl.done = true; } }
      else { sl.vy += 700 * dt; a.x += sl.vx * dt; a.y += sl.vy * dt; sl.spin = (sl.spin || 0) + dt * 6; a.flip = SNOWG > 110 ? sl.spin : 0; if (sl.vy > 0 && a.y > H - snowH(a.x) + 2) { sl.air = false; sl.v = sl.vx * 0.6; a.flip = 0; for (var q = 0; q < 10; q++) chunks.push({ x: a.x, y: a.y, vx: (Math.random() - 0.5) * 200, vy: -100 - Math.random() * 150, r: 2, c: '#ffffff', life: 0.7 }); } }
      if (a.x > W * 0.6 || now > sl.until || !FREEZE) { a.flip = 0; sleds--; var R = rowInfo(), nr = nearestRow(a.y); jumpTo(a, a.x, R[nr].top, 'row', nr, 800); a.sl = null; }
    }
    function drawSled(c, a) { var x = a.x, y = a.y; c.save(); c.translate(x, y); c.rotate(a.flip || 0); c.strokeStyle = INK(); c.lineWidth = 1.5; c.fillStyle = '#dc2626'; c.beginPath(); rr(c, -14, -6, 26, 5, 2); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-14, 1); c.lineTo(14, 1); c.quadraticCurveTo(18, 1, 17, -4); c.stroke(); c.restore(); }
    function drawRamp(c) { if (SNOWG <= 70) return; var W = innerWidth, H = innerHeight, x = W * 0.46, y = H - snowH(x); c.save(); c.fillStyle = '#fff'; c.strokeStyle = 'rgba(100,116,139,.8)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - 40, y + 2); c.quadraticCurveTo(x, y + 2, x + 10, y - 26); c.lineTo(x + 14, y + 2); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    // ---- more weather: tornado, hail, fog, aurora (switches) and meteors, eclipse (moments)
    var TORN = null, HAIL = false, FOG = false, AURORA = false, ECLIPSE = 0, meteors = [], hail = [];
    function toggleTornado() { TORN = TORN ? null : { x: -60, dir: 1, t: performance.now() }; markEl2(); }
    function toggleHail() { HAIL = !HAIL; markEl2(); }
    function toggleFog() { FOG = !FOG; markEl2(); }
    function toggleAurora() { AURORA = !AURORA; markEl2(); }
    function meteorShower() { var now = performance.now(), R = rowInfo(), vis = units.filter(function (U) { return !U.dead && U.rig.visible !== false; }); for (var k = 0; k < 14; k++) { var U = vis.length && Math.random() < 0.7 ? pick(vis) : null, sp = U ? sphereScr(U) : null, tx = U ? sp.x : Math.random() * innerWidth, ty = U ? sp.y : R[(Math.random() * R.length) | 0].top, T = 0.9 + Math.random() * 0.5, sx = tx + 260 + Math.random() * 200, sy = -60 - Math.random() * 120; meteors.push({ x: sx, y: sy, vx: (tx - sx) / T, vy: (ty - sy) / T, ty: ty, U: U, t: now + k * 260, hit: false }); } }
    function eclipseNow() { ECLIPSE = performance.now(); }
    function markEl2() { [['tornado', !!TORN], ['hail', HAIL], ['fog', FOG], ['aurora', AURORA]].forEach(function (p) { var b = g.querySelector('.g-tool[data-tool="' + p[0] + '"]'); if (b) b.setAttribute('aria-pressed', p[1] ? 'true' : 'false'); }); }
    function weather2Step(now, dt) {
      var W = innerWidth, H = innerHeight;
      if (TORN) { TORN.x += TORN.dir * 90 * dt; if (TORN.x > W + 80) TORN.dir = -1; if (TORN.x < -80) TORN.dir = 1;
        all().forEach(function (a) { if (Math.abs(a.x - TORN.x) < 40 && (grounded(a) || a.state === 'onSphere') && Math.random() < dt * 2) { a.state = 'fly'; a.vx = TORN.dir * 300 + (Math.random() - 0.5) * 200; a.vy = -650 - Math.random() * 200; a.py = a.y; a.dazed = now + 2500; } });
        units.forEach(function (U) { var s = sphereScr(U); if (Math.abs(s.x - TORN.x) < 60) { U.spinV += dt * 30; U.vel.y += dt * 2; } }); }
      if (HAIL) { for (var k = 0; k < 3; k++) hail.push({ x: Math.random() * W, y: -10, vy: 500 + Math.random() * 200, vx: (WIND ? windDir * 120 : 20), b: 0 }); }
      var R = rowInfo();
      hail.forEach(function (h) { h.vy += 900 * dt; h.x += h.vx * dt; h.y += h.vy * dt; var hr = rowHit(h.x, h.y); if ((hr && h.vy > 0) || h.y > H - Math.max(WLV, SNOWG)) { if (h.b < 2) { h.vy = -h.vy * 0.35; h.b++; } else h.dead = true; } all().forEach(function (a) { if (!h.dead && Math.abs(a.x - h.x) < 8 && h.y > a.y - 30 && h.y < a.y && h.vy > 0) { a.dazed = now + 500; h.vy *= -0.3; h.b = 3; } }); if (h.y > H + 10) h.dead = true; });
      hail = hail.filter(function (h) { return !h.dead; }); if (hail.length > 600) hail.splice(0, hail.length - 600);
      meteors.forEach(function (m) { if (now < m.t) return; m.x += m.vx * dt; m.y += m.vy * dt; var targetY = m.ty != null ? m.ty : R[R.length - 1].top; if (!m.hit && m.y > targetY - 4) { m.hit = true; pows.push({ x: m.x, y: m.y, t: now, c: '#fb923c' }); for (var q = 0; q < 14; q++) chunks.push({ x: m.x, y: m.y, vx: (Math.random() - 0.5) * 300, vy: -120 - Math.random() * 220, r: 2.4, c: q % 2 ? '#fb923c' : '#78716c', life: 0.9 }); if (m.U && !m.U.dead) { if (WORLD === 'tens') { collapse(m.U, 3); m.U.spinV += 15; if (Math.random() < 0.5) ignite(m.U); } else smashObj(m.U); } all().forEach(function (a) { if (Math.hypot(a.x - m.x, a.y - m.y) < 60 && grounded(a)) { a.state = 'fly'; a.vx = (a.x - m.x) * 5; a.vy = -380; a.py = a.y; } }); } });
      meteors = meteors.filter(function (m) { return !m.hit || now - m.t < 400; });
    }
    function drawWeather2Back(c, now, W, H) {
      if (AURORA) { for (var b = 0; b < 3; b++) { c.save(); var col = ['rgba(52,211,153,', 'rgba(167,139,250,', 'rgba(56,189,248,'][b]; c.beginPath(); for (var x = 0; x <= W; x += 16) { var y = 60 + b * 26 + Math.sin(x / 140 + now / (1400 + b * 300) + b) * 22; if (!x) c.moveTo(x, y); else c.lineTo(x, y); } for (var x2 = W; x2 >= 0; x2 -= 16) c.lineTo(x2, 150 + b * 24 + Math.sin(x2 / 110 + now / 1700 + b) * 30); c.closePath(); var gr = c.createLinearGradient(0, 40, 0, 220); gr.addColorStop(0, col + '0)'); gr.addColorStop(0.5, col + '.35)'); gr.addColorStop(1, col + '0)'); c.fillStyle = gr; c.fill(); c.restore(); } }
      if (ECLIPSE) { var t = (now - ECLIPSE) / 1000; if (t > 9) ECLIPSE = 0; else { var cov = t < 3 ? t / 3 : t < 6 ? 1 : 1 - (t - 6) / 3, sx = W * 0.82, sy = 70; c.save(); c.fillStyle = 'rgba(15,23,42,' + 0.55 * cov + ')'; c.fillRect(0, 0, W, H); var gl = c.createRadialGradient(sx, sy, 20, sx, sy, 70); gl.addColorStop(0, 'rgba(254,240,138,.9)'); gl.addColorStop(1, 'rgba(254,240,138,0)'); c.fillStyle = gl; c.beginPath(); c.arc(sx, sy, 70, 0, 6.283); c.fill(); dot(c, sx, sy, 24, '#fde047'); dot(c, sx - 50 + cov * 50, sy, 24.5, '#1e293b'); for (var s2 = 0; s2 < 30; s2++) { dot(c, srnd(s2, 1) * W, srnd(s2, 2) * H * 0.6, 1.2, 'rgba(255,255,255,' + cov + ')'); } c.restore(); } }
    }
    function drawWeather2Front(c, now, W, H) {
      if (TORN) { var x = TORN.x, gb = H - 20; c.save(); for (var k = 0; k < 28; k++) { var u = k / 28, y = gb - u * (H * 0.8), w = 12 + u * u * 120, sw = Math.sin(now / 120 + k * 0.7) * (8 + u * 30); c.strokeStyle = 'rgba(100,116,139,' + (0.35 - u * 0.15) + ')'; c.lineWidth = 3; c.beginPath(); c.ellipse(x + sw, y, w, 6 + u * 10, 0, 0, 6.283); c.stroke(); } for (var d2 = 0; d2 < 10; d2++) { var a2 = now / 200 + d2, hh = (d2 / 10) * H * 0.6; dot(c, x + Math.cos(a2) * (20 + d2 * 8), gb - hh, 2, '#78716c'); } c.restore(); }
      hail.forEach(function (h) { c.fillStyle = '#f8fafc'; c.strokeStyle = 'rgba(148,163,184,.9)'; c.lineWidth = 1; c.beginPath(); c.arc(h.x, h.y, 2.6, 0, 6.283); c.fill(); c.stroke(); });
      meteors.forEach(function (m) { if (now < m.t) return; c.save(); if (!m.hit) { var gr = c.createLinearGradient(m.x, m.y, m.x - m.vx * 0.25, m.y - m.vy * 0.25); gr.addColorStop(0, 'rgba(254,215,170,1)'); gr.addColorStop(1, 'rgba(251,146,60,0)'); c.strokeStyle = gr; c.lineWidth = 5; c.beginPath(); c.moveTo(m.x, m.y); c.lineTo(m.x - m.vx * 0.25, m.y - m.vy * 0.25); c.stroke(); dot(c, m.x, m.y, 4, '#fff7ed'); } else { var f = (now - m.t) / 400; c.globalAlpha = Math.max(0, 1 - f); c.strokeStyle = '#fb923c'; c.lineWidth = 3; c.beginPath(); c.arc(m.x, m.y, 10 + f * 40, 0, 6.283); c.stroke(); } c.restore(); });
      if (FOG) { c.save(); for (var b = 0; b < 4; b++) { var fx = ((now / (60 + b * 20)) % (W + 600)) - 300, fy = H * (0.2 + b * 0.22); var gr2 = c.createRadialGradient(fx, fy, 10, fx, fy, 300); gr2.addColorStop(0, 'rgba(241,245,249,.75)'); gr2.addColorStop(1, 'rgba(241,245,249,0)'); c.fillStyle = gr2; c.fillRect(fx - 300, fy - 300, 600, 600); var fx2 = W - fx; c.fillStyle = gr2; c.save(); c.translate(fx2 - fx, 60); c.fillRect(fx - 300, fy - 300, 600, 600); c.restore(); } c.fillStyle = 'rgba(241,245,249,.25)'; c.fillRect(0, 0, W, H); c.restore(); }
    }
    // ---- v21: a sword can cut a piece as many times as you like; cut-off parts fall to the ground
    var falling = [];
    function cutObj2(U, ang, px, py) {
      var now = performance.now(), s = sphereScr(U); if (U.smash && now - U.smash < 4800) return; if (U.lastCut && now - U.lastCut < 160) return; U.lastCut = now;
      var ca = Math.cos(ang), sa = Math.sin(ang), nx = -sa, ny = ca, off = (px - s.x) * nx + (py - s.y) * ny, base = (0 - 0) * nx + (s.r) * ny; // base point (s.x, s.y + r) relative to centre
      var keep = base - off >= 0 ? 1 : -1; U.keep = U.keep || []; var falls = (U.keep || []).slice(); falls.push({ ca: ca, sa: sa, off: off, side: -keep });
      U.keep.push({ ca: ca, sa: sa, off: off, side: keep }); U.keepT = now;
      falling.push({ U: U, i: units.indexOf(U), w: WORLD, cl: falls, x0: s.x, y0: s.y, r: s.r, t: now, vx: -keep * nx * 60 + (Math.random() - 0.5) * 40, vy: -keep * ny * 60 - 80, rot: 0, vr: (Math.random() - 0.5) * 3, dy: 0, dx: 0 });
      if (falling.length > 40) falling.shift();
    }
    function clipHalf(c, cx, cy, L) { var p = L, ca = p.ca, sa = p.sa, nx = -sa, ny = ca, ox = cx + nx * p.off, oy = cy + ny * p.off, R = 4000, sd = p.side; c.beginPath(); c.moveTo(ox + ca * R, oy + sa * R); c.lineTo(ox - ca * R, oy - sa * R); c.lineTo(ox - ca * R + nx * sd * R, oy - sa * R + ny * sd * R); c.lineTo(ox + ca * R + nx * sd * R, oy + sa * R + ny * sd * R); c.closePath(); c.clip(); }
    function fallStep(now, dt) {
      var H = innerHeight;
      falling.forEach(function (f) { if (f.rest) return; f.vy += 900 * dt; f.dx += f.vx * dt; f.dy += f.vy * dt; f.rot += f.vr * dt; var floor = H - 14 - Math.max(WLV, SNOWG) - f.y0; if (f.dy > floor) { f.dy = floor; if (f.vy > 120) { f.vy *= -0.3; f.vx *= 0.6; f.vr *= 0.5; } else { f.rest = now; } } });
      falling = falling.filter(function (f) { return !f.rest || now - f.rest < 6000; });
      units.forEach(function (U) { if (U.keep && U.keep.length && now - U.keepT > 9000) { U.keep = null; U.regrow = now; } });
    }
    function drawFalling(c, now) {
      falling.forEach(function (f) { if (f.w !== WORLD) return; var al = f.rest ? Math.max(0, 1 - (now - f.rest) / 6000) : 1; c.save(); c.globalAlpha = al; c.translate(f.x0 + f.dx, f.y0 + f.dy); c.rotate(f.rot); c.translate(-f.x0, -f.y0); f.cl.forEach(function (L) { clipHalf(c, f.x0, f.y0, L); }); drawObjAt(c, f.w, f.U, f.i, now, f.x0, f.y0, f.r); c.restore(); });
    }
    function drawObjAt(c, w, U, i, now, x, y, r) { c.save(); c.translate(x, y); drawObjBody(c, w, U, i, r, now); c.restore(); }
    // ---- balloons: each one lifts more; with three or more the thing floats right off the page and comes back later
    function balloonStep(now, dt) {
      var ppw = pxPerWorld();
      units.forEach(function (U) {
        if (U.flyT) { var up = (40 + (now - U.flyT) / 1000 * 50) / ppw * dt; U.home.y += up; if (sphereScr(U).y < -260 && !U.backT) U.backT = now + 2500; if (U.backT && now > U.backT) { U.flyT = 0; U.backT = 0; U.balN = 0; U.balloonT = 0; U.home.copy(U.home0); U.rig.position.copy(U.home); U.vel.set(0, 0, 0); U.regrow = now; } return; }
        if (U.balloonT && now - U.balloonT < 4500 && !FREEZE) U.vel.y += U.k * 14 * dt * (U.balN || 1); else if (U.balloonT && now - U.balloonT >= 4500) { U.balloonT = 0; U.balN = 0; }
      });
    }
    function addBalloonU(U, bc, now) { U.balN = (U.balN || 0) + 1; U.balloonT = now; U.balloonC = bc; U.balC = (U.balC || []).concat([bc]).slice(-6); if (U.balN >= 3 && !U.flyT) { U.flyT = now; U.home0 = U.home.clone(); } }
    function drawBalloonsU(c, now) {
      units.forEach(function (U) { if (!(U.flyT || (U.balloonT && now - U.balloonT < 4500))) return; var s2 = sphereScr(U), n = Math.max(1, U.balN || 1), cols = U.balC || [U.balloonC];
        for (var k = 0; k < n; k++) { var off = (k - (n - 1) / 2) * 16, bx = s2.x + off + Math.sin(now / 500 + k) * 5, by = s2.y - s2.r - 46 - Math.abs(off) * 0.3; c.strokeStyle = INK(); c.lineWidth = 1; c.beginPath(); c.moveTo(s2.x, s2.y - s2.r); c.lineTo(bx, by + 13); c.stroke(); c.fillStyle = cols[k % cols.length] || '#ef4444'; c.lineWidth = 1.4; c.beginPath(); c.ellipse(bx, by, 10, 13, 0, 0, 6.283); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(bx - 3, by - 4, 2.5, 4, -0.4, 0, 6.283); c.fill(); } });
    }
    // ---- alien invasion: saucers sweep in, beam animals up, and the people fight back with water and snowballs
    var UFOS = null;
    function toggleUfo() { if (UFOS) { UFOS.leave = performance.now(); } else { var W = innerWidth; UFOS = { t: performance.now(), s: [0, 1, 2].map(function (k) { return { x: -120 - k * 200, y: 70 + k * 40, dir: 1, seed: k * 2.1, beam: null, hits: 0 }; }) }; say2('ALIEN INVASION!'); } markEl3(); }
    function markEl3() { var b = g.querySelector('.g-tool[data-tool="ufo"]'); if (b) b.setAttribute('aria-pressed', UFOS && !UFOS.leave ? 'true' : 'false'); }
    var bigMsg = null; function say2(t) { bigMsg = { t: t, at: performance.now() }; }
    function ufoStep(now, dt) {
      if (!UFOS) return; var W = innerWidth;
      UFOS.s.forEach(function (u, k) {
        if (UFOS.leave) { u.y -= 160 * dt; if (u.beam && u.beam.a) { u.beam.a.state = 'fly'; u.beam.a.vx = 0; u.beam.a.vy = 0; } u.beam = null; return; }
        u.x += u.dir * (70 + k * 15) * dt; if (u.x > W - 60) u.dir = -1; if (u.x < 60 && now - UFOS.t > 3000) u.dir = 1; u.y = 70 + k * 40 + Math.sin(now / 700 + u.seed) * 12;
        if (!u.beam && now - UFOS.t > 2500 && Math.random() < dt * 0.25) { var tg = all().filter(function (a) { return !a.human && grounded(a) && Math.abs(a.x - u.x) < 160 && !a.abd; }); if (tg.length) { var a = pick(tg); u.beam = { a: a, t: now }; a.abd = true; a.state = 'fly'; a.vx = 0; a.vy = 0; } }
        if (u.beam) { var a2 = u.beam.a, el = (now - u.beam.t) / 1000; a2.x += (u.x - a2.x) * Math.min(1, dt * 3); a2.y += (u.y + 26 - a2.y) * Math.min(1, dt * 0.9); a2.vy = 0; a2.vx = 0; a2.dazed = now + 300;
          if (el > 4.5) { a2.abd = false; a2.state = 'fly'; a2.vy = 60; u.beam = null; } }
        all().forEach(function (h) { if (!h.human || !grounded(h) || Math.random() > dt * 0.6 || Math.abs(h.x - u.x) > 260) return; h.throwT = now; snowballs.push({ x: h.x, y: h.y - 18, vx: (u.x - h.x) / 0.6, vy: (u.y - h.y + 18) / 0.6 - 450 * 0.6, by: h, life: 1.2, ufo: u }); });
      });
      snowballs.forEach(function (sb) { if (!sb.ufo || sb.dead) return; var u = sb.ufo; if (Math.abs(sb.x - u.x) < 34 && Math.abs(sb.y - u.y) < 16) { sb.life = 0; u.hits++; pows.push({ x: sb.x, y: sb.y, t: now, c: '#86efac' }); if (u.hits % 6 === 0 && u.beam) { var a3 = u.beam.a; a3.abd = false; a3.state = 'fly'; a3.vy = 80; u.beam = null; say2('RESCUED!'); } } });
      if (UFOS.leave && UFOS.s.every(function (u) { return u.y < -80; })) { all().forEach(function (a) { a.abd = false; }); UFOS = null; markEl3(); }
    }
    function drawUfos(c, now) {
      if (!UFOS) return; var ink = INK();
      UFOS.s.forEach(function (u) {
        if (u.beam) { var gr = c.createLinearGradient(0, u.y, 0, u.y + 220); gr.addColorStop(0, 'rgba(134,239,172,.55)'); gr.addColorStop(1, 'rgba(134,239,172,0)'); c.fillStyle = gr; c.beginPath(); c.moveTo(u.x - 12, u.y + 8); c.lineTo(u.x + 12, u.y + 8); c.lineTo(u.x + 60, u.y + 230); c.lineTo(u.x - 60, u.y + 230); c.closePath(); c.fill(); }
        c.save(); c.translate(u.x, u.y); c.rotate(Math.sin(now / 500 + u.seed) * 0.08); c.strokeStyle = ink; c.lineWidth = 1.8;
        blob(c, 'rgba(186,230,253,.9)', function () { c.arc(0, -6, 13, Math.PI, 0); c.closePath(); });
        blob(c, '#86efac', function () { c.arc(0, -4, 5, 0, 6.283); }); dot(c, -2, -5, 1.2, ink); dot(c, 2, -5, 1.2, ink); c.beginPath(); c.moveTo(-2, -9); c.lineTo(-4, -14); c.moveTo(2, -9); c.lineTo(4, -14); c.stroke();
        blob(c, '#94a3b8', function () { c.ellipse(0, 0, 34, 9, 0, 0, 6.283); });
        for (var k = 0; k < 6; k++) dot(c, -25 + k * 10, 1, 2.2, ((now / 150 + k) | 0) % 2 ? '#fde047' : '#f472b6');
        c.restore();
      });
      if (bigMsg && now - bigMsg.at < 2000) { c.save(); c.font = '900 22px system-ui,sans-serif'; c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = '#fff'; c.lineJoin = 'round'; c.strokeText(bigMsg.t, innerWidth / 2, innerHeight * 0.45); c.fillStyle = '#15803d'; c.fillText(bigMsg.t, innerWidth / 2, innerHeight * 0.45); c.restore(); }
    }
    // ---- jungle monkeys, done like real ones: swing, reach the next vine, hold both and sway back, let go, swing on
    function drawMonkeys(c, now, W, k) {
      var ink = INK(), L = 54, gap = 92, MK = [['#8b5a2b', '#f5d0a9', 1], ['#c2410c', '#fed7aa', 1.15], ['#57534e', '#e7e5e4', 0.9], ['#1f2937', '#f8fafc', 1.05], ['#a16207', '#fde68a', 0.85]];
      for (var m = 0; m < MK.length; m++) {
        var P = MK[m], sz = P[2], per = 1.5 + m * 0.17, t = now / 1000 / per + m * 2.3, n = Math.floor(t), u = t - n, dir = m % 2 ? -1 : 1, top = 6 + (m % 3) * 7, LL = L * sz;
        var span = W + 4 * gap, base = (((n * gap + m * W / 5) % span) + span) % span - 2 * gap;
        var A = { x: dir > 0 ? base : W - base, y: top }, Bp = { x: A.x + dir * gap, y: top };
        var hand1 = A, hand2 = null, body, th;
        if (u < 0.55) { th = dir * (-0.85 + 1.9 * (u / 0.55)); body = { x: A.x + Math.sin(th) * LL, y: A.y + Math.cos(th) * LL * k }; if (u > 0.4) hand2 = { x: body.x + (Bp.x - body.x) * ((u - 0.4) / 0.15), y: body.y - LL * 0.5 + (Bp.y - (body.y - LL * 0.5)) * ((u - 0.4) / 0.15) }; }
        else if (u < 0.78) { var v = (u - 0.55) / 0.23, sc0 = { x: Bp.x + Math.sin(-dir * 0.75) * LL, y: Bp.y + Math.cos(0.75) * LL * k }, end = { x: A.x + Math.sin(dir * 1.05) * LL, y: A.y + Math.cos(1.05) * LL * k }, sway = Math.sin(v * Math.PI); body = { x: end.x + (sc0.x - end.x) * v, y: end.y + (sc0.y - end.y) * v + sway * 10 * k }; hand2 = Bp; }
        else { var w2 = (u - 0.78) / 0.22, thB = dir * (-0.75 - 0.1 * Math.sin(w2 * Math.PI / 2)); hand1 = Bp; body = { x: Bp.x + Math.sin(thB) * LL, y: Bp.y + Math.cos(thB) * LL * k }; if (w2 < 0.3) hand2 = A; }
        c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#15803d'; c.lineWidth = 2;
        [A, Bp].forEach(function (V) { c.beginPath(); c.moveTo(V.x, 0); c.lineTo(V.x, V.y); c.stroke(); dot(c, V.x, V.y, 2.2, '#4ade80'); });
        c.strokeStyle = ink; c.lineWidth = 1.6; c.lineJoin = 'round'; c.lineCap = 'round';
        var sh = { x: body.x, y: body.y - 10 * sz };
        [hand1, hand2].forEach(function (h) { if (!h) return; tube(c, 1, 2.4 * sz, P[0], function () { c.moveTo(sh.x, sh.y); c.quadraticCurveTo((sh.x + h.x) / 2 + dir * 4, (sh.y + h.y) / 2, h.x, h.y); }); });
        c.translate(body.x, body.y); c.scale(dir * sz, sz);
        tube(c, 1, 2, P[0], function () { c.moveTo(-3, 6); c.quadraticCurveTo(-14, 12, -11, 2 + Math.sin(now / 220 + m) * 3); });
        blob(c, P[0], function () { c.ellipse(0, 0, 6, 9, 0.15, 0, 6.283); });
        tube(c, 1, 2.2, P[0], function () { c.moveTo(-2, 7); c.lineTo(-4 + Math.sin(now / 180 + m) * 2, 15); }); tube(c, 1, 2.2, P[0], function () { c.moveTo(2, 7); c.lineTo(4 - Math.sin(now / 180 + m) * 2, 15); });
        blob(c, P[0], function () { c.arc(1, -11, 5.4, 0, 6.283); }); blob(c, P[1], function () { c.ellipse(2.5, -10, 3.4, 2.8, 0, 0, 6.283); }); blob(c, P[0], function () { c.arc(-3.5, -12, 2, 0, 6.283); });
        dot(c, 1.5, -11, 0.75, ink); dot(c, 4, -11, 0.75, ink); c.beginPath(); c.arc(3, -9, 1.2, 0.3, 2.8); c.stroke();
        c.restore();
      }
    }
    // ---- v22: deep water brings bigger sea life, a coral reef party, snorkels and scuba gear
    var SEAK = ['jelly', 'turtle', 'dolphin', 'manta', 'shark', 'whale'];
    function drawSea(c, now) {
      if (WLV < 40) return; var W = innerWidth, H = innerHeight, surf = H - WLV, n = Math.min(SEAK.length, 1 + Math.floor((WLV - 40) / 55)), ink = INK();
      if (WLV >= 110) { // the reef, with a party going on
        c.save(); var base = H - 4;
        for (var k = 0; k < Math.ceil(W / 70); k++) { var x = k * 70 + 20 + srnd(k, 4) * 30, sw2 = Math.sin(now / 900 + k) * 4, col = ['#fb7185', '#f97316', '#a78bfa', '#facc15', '#34d399', '#f472b6'][k % 6];
          c.strokeStyle = ink; c.lineWidth = 1.4;
          if (k % 3 === 0) { tube(c, 1, 5, col, function () { c.moveTo(x, base); c.lineTo(x + sw2, base - 34); c.moveTo(x, base - 14); c.lineTo(x - 12 + sw2, base - 30); c.moveTo(x, base - 20); c.lineTo(x + 12 + sw2, base - 42); }); }
          else if (k % 3 === 1) { blob(c, col, function () { c.ellipse(x, base - 10, 18, 11, 0, Math.PI, 0); c.closePath(); }); for (var t2 = 0; t2 < 7; t2++) { c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 12 + t2 * 4, base - 18); c.quadraticCurveTo(x - 12 + t2 * 4 + sw2, base - 30, x - 12 + t2 * 4 + sw2 * 1.6, base - 36); c.stroke(); } }
          else { c.fillStyle = col; c.globalAlpha = 0.85; c.beginPath(); c.moveTo(x, base); for (var f = 0; f <= 10; f++) { var an = Math.PI + f / 10 * Math.PI; c.lineTo(x + Math.cos(an) * 22 + sw2 * 0.5, base + Math.sin(an) * 30); } c.closePath(); c.fill(); c.globalAlpha = 1; c.strokeStyle = ink; c.stroke(); }
        }
        var bx = W / 2, by = Math.max(surf + 40, H - 170); c.strokeStyle = ink; c.lineWidth = 1; c.beginPath(); c.moveTo(bx, surf); c.lineTo(bx, by - 12); c.stroke(); var dg = c.createRadialGradient(bx - 4, by - 4, 2, bx, by, 13); dg.addColorStop(0, '#fff'); dg.addColorStop(1, '#94a3b8'); c.fillStyle = dg; c.beginPath(); c.arc(bx, by, 12, 0, 6.283); c.fill(); c.stroke();
        c.save(); c.beginPath(); c.rect(0, surf, W, WLV); c.clip();
        for (var l = 0; l < 6; l++) { var la = now / 900 + l * 1.05; c.fillStyle = ['rgba(244,114,182,.16)', 'rgba(250,204,21,.16)', 'rgba(96,165,250,.16)'][l % 3]; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + Math.cos(la) * 600, by + Math.sin(la) * 600); c.lineTo(bx + Math.cos(la + 0.12) * 600, by + Math.sin(la + 0.12) * 600); c.closePath(); c.fill(); } c.restore();
        for (var q = 0; q < 14; q++) { var qx = srnd(q, 9) * W, qy = H - ((now / (20 + q) + q * 70) % Math.max(40, WLV)); dot(c, qx + Math.sin(now / 300 + q) * 5, qy, 2 + (q % 3), ['rgba(255,255,255,.8)', 'rgba(244,114,182,.7)', 'rgba(250,204,21,.7)'][q % 3]); }
        c.restore();
      }
      for (var m = 0; m < n; m++) { var kind = SEAK[m], sp = 30 + m * 9, dirS = m % 2 ? -1 : 1, span = W + 400, xx = ((now / 1000 * sp + m * 330) % span) - 200; if (dirS < 0) xx = W - xx; var yy = surf + 30 + ((m * 0.37) % 1) * Math.max(10, WLV - 70) + Math.sin(now / 1200 + m) * 8; seaBeast(c, kind, xx, yy, dirS, now, ink); }
    }
    function seaBeast(c, kind, x, y, d, now, ink) {
      c.save(); c.translate(x, y); c.scale(d, 1); c.strokeStyle = ink; c.lineWidth = 1.8; c.lineJoin = 'round'; var fl = Math.sin(now / 260);
      if (kind === 'whale') { blob(c, '#60a5fa', function () { c.moveTo(-70, 0); c.quadraticCurveTo(-60, -34, 10, -30); c.quadraticCurveTo(62, -26, 66, 4); c.quadraticCurveTo(40, 26, -30, 18); c.quadraticCurveTo(-60, 14, -70, 0); c.closePath(); }); blob(c, '#bfdbfe', function () { c.moveTo(-30, 16); c.quadraticCurveTo(20, 24, 60, 6); c.quadraticCurveTo(20, 12, -30, 16); c.closePath(); }); blob(c, '#60a5fa', function () { c.moveTo(-68, 0); c.lineTo(-92, -16 + fl * 6); c.lineTo(-86, 2); c.lineTo(-94, 16 + fl * 6); c.closePath(); }); dot(c, 44, -8, 2.4, ink); c.beginPath(); c.arc(50, 4, 8, 0.3, 1.3); c.stroke(); }
      else if (kind === 'shark') { blob(c, '#94a3b8', function () { c.moveTo(-46, 0); c.quadraticCurveTo(-10, -18, 40, -4); c.lineTo(48, 2); c.quadraticCurveTo(0, 14, -46, 0); c.closePath(); }); blob(c, '#94a3b8', function () { c.moveTo(-4, -12); c.lineTo(6, -30); c.lineTo(14, -10); c.closePath(); c.moveTo(-44, 0); c.lineTo(-62, -14 + fl * 4); c.lineTo(-56, 2); c.lineTo(-62, 12 + fl * 4); c.closePath(); }); dot(c, 32, -4, 1.8, ink); c.beginPath(); c.moveTo(36, 4); c.lineTo(44, 3); c.stroke(); }
      else if (kind === 'manta') { blob(c, '#475569', function () { c.moveTo(30, 0); c.quadraticCurveTo(0, -30 - fl * 10, -24, -8); c.lineTo(-24, 8); c.quadraticCurveTo(0, 30 + fl * 10, 30, 0); c.closePath(); }); c.beginPath(); c.moveTo(-24, 0); c.lineTo(-56, fl * 6); c.stroke(); dot(c, 20, -4, 1.5, '#fff'); dot(c, 20, 4, 1.5, '#fff'); }
      else if (kind === 'dolphin') { blob(c, '#93c5fd', function () { c.moveTo(-36, 0); c.quadraticCurveTo(-10, -16, 26, -6); c.lineTo(40, -2); c.lineTo(28, 2); c.quadraticCurveTo(0, 12, -36, 0); c.closePath(); c.moveTo(-4, -10); c.lineTo(2, -22); c.lineTo(8, -8); c.closePath(); c.moveTo(-34, 0); c.lineTo(-48, -10 + fl * 4); c.lineTo(-48, 8 + fl * 4); c.closePath(); }); dot(c, 22, -4, 1.6, ink); }
      else if (kind === 'turtle') { blob(c, '#86efac', function () { c.ellipse(-4, 0, 10, 6, 0, 0, 6.283); c.moveTo(-10, 6); c.lineTo(-20, 12 + fl * 4); c.lineTo(-8, 8); c.moveTo(4, 6); c.lineTo(14, 12 - fl * 4); c.lineTo(6, 8); }); blob(c, '#4d7c0f', function () { c.ellipse(0, -2, 16, 11, 0, Math.PI, 0); c.closePath(); }); blob(c, '#86efac', function () { c.arc(20, -2, 5, 0, 6.283); }); dot(c, 22, -3, 1, ink); }
      else { var gl = 0.6 + 0.4 * Math.sin(now / 400); blob(c, 'rgba(244,114,182,' + (0.55 + 0.2 * gl) + ')', function () { c.arc(0, 0, 13, Math.PI, 0); c.closePath(); }); c.strokeStyle = 'rgba(244,114,182,.8)'; for (var t = 0; t < 5; t++) { c.beginPath(); c.moveTo(-9 + t * 4.5, 0); c.quadraticCurveTo(-9 + t * 4.5 + fl * 4, 12, -9 + t * 4.5 - fl * 3, 26); c.stroke(); } }
      c.restore();
    }
    function drawScuba(c, a, now, snorkel) { // goggles over the eyes, a tank on the back (or just a snorkel at the surface)
      var ink = INK(), hx = a.x + (a.human ? 0 : (a.dir || 1) * 8 * a.sc / 1.4), hy = a.y - topOf(a) + (a.human ? 8 : 7);
      c.save(); c.strokeStyle = ink; c.lineWidth = 1.3;
      if (!snorkel) { c.fillStyle = '#facc15'; c.beginPath(); rr(c, a.x - (a.dir || 1) * 9 - 3, a.y - topOf(a) * 0.65, 6, 13, 3); c.fill(); c.stroke(); }
      c.fillStyle = 'rgba(125,211,252,.7)'; c.beginPath(); rr(c, hx - 6, hy - 3, 12, 6, 3); c.fill(); c.stroke(); c.strokeStyle = '#0ea5e9'; c.lineWidth = 2; c.beginPath(); c.moveTo(hx - 6, hy); c.lineTo(hx - 9, hy); c.stroke();
      c.strokeStyle = '#f97316'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(hx + 4, hy + 4); c.quadraticCurveTo(hx + 9, hy + 3, hx + 8, hy - 12); c.stroke();
      if (!snorkel && ((now / 600 + a.seed * 7) % 1) < 0.6) { var bt = (now / 600 + a.seed * 7) % 1; dot(c, hx + 6, hy - 6 - bt * 30, 1.6 + bt, 'rgba(255,255,255,.85)'); dot(c, hx + 9, hy - 14 - bt * 26, 1.2, 'rgba(255,255,255,.75)'); }
      c.restore();
    }
    // ---- v22: tap the title for a tensegrity sphere you can swipe to put in a code
    var KSPH = null;
    function kSphere() {
      if (KSPH) { KSPH.m.hidden = false; KSPH.reset(); return; }
      var phi = (1 + Math.sqrt(5)) / 2, V = []; [[0, 1, phi], [1, phi, 0], [phi, 0, 1]].forEach(function (p) { [-1, 1].forEach(function (s1) { [-1, 1].forEach(function (s2) { V.push([p[0] * (p[0] ? s1 : 1), p[1] * (p[0] ? (p[1] ? s2 : 1) : s1), p[2] * (p[0] ? (p[2] ? s2 : 1) : (p[1] ? s2 : 1))]); }); }); });
      V = [];
      [-1, 1].forEach(function (s1) { [-1, 1].forEach(function (s2) { V.push([0, s1, s2 * phi]); V.push([s1, s2 * phi, 0]); V.push([s2 * phi, 0, s1]); }); });
      var E = []; for (var i = 0; i < V.length; i++) for (var j = i + 1; j < V.length; j++) { var d = Math.hypot(V[i][0] - V[j][0], V[i][1] - V[j][1], V[i][2] - V[j][2]); if (Math.abs(d - 2) < 0.01) E.push([i, j, (V[i][0] === V[j][0] && V[i][2] === V[j][2]) || (V[i][1] === V[j][1] && V[i][2] === V[j][2]) || (V[i][0] === V[j][0] && V[i][1] === V[j][1])]); }
      var m = document.createElement('div'); m.className = 'g-modal g-ksph'; m.innerHTML = '<div class="g-card g-kcard" role="dialog" aria-modal="true" aria-labelledby="g-kst"><h2 id="g-kst">Swipe the sphere</h2><p class="g-kms">Swipe it up, down, left or right. Each site has its own pattern of eight.</p><canvas width="560" height="560" aria-label="A tensegrity sphere you can swipe"></canvas><p class="g-kdots" aria-live="polite"></p><p class="g-cl"><button type="button" class="g-btn ghost g-kclose">Close</button></p></div>';
      g.appendChild(m); var cvk = m.querySelector('canvas'), cx2 = cvk.getContext('2d'), dots = m.querySelector('.g-kdots'), Rm = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], vx = 0.4, vy = 0.25, mine = [], st = null, last = performance.now();
      function rot(R, ax, an) { var c = Math.cos(an), s = Math.sin(an), Q = ax === 'x' ? [[1, 0, 0], [0, c, -s], [0, s, c]] : [[c, 0, s], [0, 1, 0], [-s, 0, c]]; return Q.map(function (r) { return [0, 1, 2].map(function (k) { return r[0] * R[0][k] + r[1] * R[1][k] + r[2] * R[2][k]; }); }); }
      function show() { dots.textContent = [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return k < mine.length ? { U: '↑', D: '↓', L: '←', R: '→' }[mine[k]] : '○'; }).join(' '); }
      function draw(now) {
        if (m.hidden || !alive) return; var dt = Math.min(0.05, (now - last) / 1000); last = now; Rm = rot(rot(Rm, 'y', vx * dt), 'x', vy * dt); vx *= Math.pow(0.6, dt); vy *= Math.pow(0.6, dt); if (Math.abs(vx) < 0.25) vx = vx < 0 ? -0.25 : 0.25;
        var Wc = cvk.width, S2 = Wc * 0.185, C0 = Wc / 2, OR = Wc * 0.45, dk = DARK(), P = V.map(function (v) { var x = Rm[0][0] * v[0] + Rm[0][1] * v[1] + Rm[0][2] * v[2], y = Rm[1][0] * v[0] + Rm[1][1] * v[1] + Rm[1][2] * v[2], z = Rm[2][0] * v[0] + Rm[2][1] * v[1] + Rm[2][2] * v[2]; return [C0 + x * S2, C0 - y * S2, z]; });
        cx2.clearRect(0, 0, Wc, Wc);
        // v28: the tensegrity floats inside a glass orb; graphite struts, silver tendons, no loud colors
        var gb = cx2.createRadialGradient(C0 - OR * 0.3, C0 - OR * 0.35, OR * 0.05, C0, C0, OR); gb.addColorStop(0, dk ? 'rgba(148,163,184,.22)' : 'rgba(255,255,255,.95)'); gb.addColorStop(0.7, dk ? 'rgba(51,65,85,.35)' : 'rgba(226,232,240,.55)'); gb.addColorStop(1, dk ? 'rgba(15,23,42,.55)' : 'rgba(148,163,184,.45)');
        cx2.fillStyle = gb; cx2.beginPath(); cx2.arc(C0, C0, OR, 0, 6.283); cx2.fill();
        
        var items = E.map(function (e) { return { e: e, z: (P[e[0]][2] + P[e[1]][2]) / 2 }; }).sort(function (a, b) { return a.z - b.z; });
        cx2.lineCap = 'round';
        items.forEach(function (it) { var e = it.e, p0 = P[e[0]], p1 = P[e[1]], f = (it.z + 2) / 4; cx2.beginPath(); cx2.moveTo(p0[0], p0[1]); cx2.lineTo(p1[0], p1[1]);
          if (!e[2]) { cx2.strokeStyle = dk ? 'rgba(203,213,225,' + (0.25 + 0.5 * f) + ')' : 'rgba(71,85,105,' + (0.25 + 0.5 * f) + ')'; cx2.lineWidth = 1.2; cx2.stroke(); }
          else { var gr = cx2.createLinearGradient(p0[0], p0[1] - 6, p0[0], p0[1] + 6); cx2.strokeStyle = dk ? 'rgba(226,232,240,' + (0.35 + 0.6 * f) + ')' : 'rgba(30,41,59,' + (0.35 + 0.6 * f) + ')'; cx2.lineWidth = 7 + it.z * 2.2; cx2.stroke(); cx2.strokeStyle = dk ? 'rgba(15,23,42,.5)' : 'rgba(255,255,255,' + (0.18 + 0.3 * f) + ')'; cx2.lineWidth = 1.6; cx2.stroke(); } });
        P.forEach(function (p) { var f = (p[2] + 2) / 4; cx2.fillStyle = dk ? 'rgba(241,245,249,' + (0.4 + 0.6 * f) + ')' : 'rgba(15,23,42,' + (0.4 + 0.6 * f) + ')'; cx2.beginPath(); cx2.arc(p[0], p[1], 2.5 + p[2] * 0.8, 0, 6.283); cx2.fill(); });
        cx2.strokeStyle = dk ? 'rgba(226,232,240,.35)' : 'rgba(100,116,139,.35)'; cx2.lineWidth = 1.5; cx2.beginPath(); cx2.arc(C0, C0, OR, 0, 6.283); cx2.stroke();
        var hl = cx2.createRadialGradient(C0 - OR * 0.38, C0 - OR * 0.48, 0, C0 - OR * 0.38, C0 - OR * 0.48, OR * 0.42); hl.addColorStop(0, 'rgba(255,255,255,.85)'); hl.addColorStop(1, 'rgba(255,255,255,0)'); cx2.fillStyle = hl; cx2.beginPath(); cx2.ellipse(C0 - OR * 0.38, C0 - OR * 0.48, OR * 0.36, OR * 0.22, -0.6, 0, 6.283); cx2.fill();
        cx2.strokeStyle = 'rgba(255,255,255,.55)'; cx2.lineWidth = 3; cx2.beginPath(); cx2.arc(C0, C0, OR * 0.93, 0.35, 1.25); cx2.stroke();
        requestAnimationFrame(draw);
      }
      cvk.addEventListener('pointerdown', function (e) { st = [e.clientX, e.clientY]; try { cvk.setPointerCapture(e.pointerId); } catch (x) {} });
      cvk.addEventListener('pointerup', function (e) { if (!st) return; var dx = e.clientX - st[0], dy = e.clientY - st[1]; st = null; if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return; var t = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'L' : 'R') : (dy < 0 ? 'U' : 'D'); if (t === 'L') vx = -5; if (t === 'R') vx = 5; if (t === 'U') vy = 5; if (t === 'D') vy = -5; mine.push(t); if (mine.length > 8) mine.shift(); show(); token(t); });
      cvk.style.touchAction = 'none';
      m.querySelector('.g-kclose').addEventListener('click', function () { m.hidden = true; }); m.addEventListener('click', function (e) { if (e.target === m) m.hidden = true; });
      KSPH = { m: m, reset: function () { mine = []; show(); last = performance.now(); requestAnimationFrame(draw); } };
      KSPH.reset();
    }
    // ---- v25: Liquid glass, the default: glass orbs holding anatomy, life, and the universe
    var GLI = ['heart', 'cell', 'galaxy', 'leaf', 'brain', 'planet', 'dna', 'eye', 'lungs', 'atom', 'tree', 'star'];
    var GLC = { heart: '225,29,72', cell: '16,185,129', galaxy: '129,140,248', brain: '217,138,150', leaf: '22,163,74', planet: '201,164,107', lungs: '244,63,94', dna: '139,92,246', atom: '2,132,199', eye: '14,165,233', tree: '21,128,61', star: '234,179,8' };
    // ---- v28: next-generation fills for the glass orbs: layered, lit, and always moving
    var GLD = {
      heart: function (c, s, t, A, nt) {
        var beat = Math.max(0, Math.sin(t * 7.2)) * Math.max(0, Math.sin(t * 3.6)), b = 1 + 0.07 * beat;
        for (var k = 0; k < 3; k++) { var rp = ((t * 1.2 + k / 3) % 1); c.strokeStyle = A(0.25 * (1 - rp)); c.lineWidth = 1; c.beginPath(); c.arc(0, 0, s * (0.6 + rp * 0.9), 0, 6.283); c.stroke(); }
        c.save(); c.scale(b, b);
        var hp = function () { c.beginPath(); c.moveTo(0, s * 0.78); c.bezierCurveTo(-s * 1.15, s * 0.02, -s * 0.72, -s * 0.9, 0, -s * 0.36); c.bezierCurveTo(s * 0.72, -s * 0.9, s * 1.15, s * 0.02, 0, s * 0.78); c.closePath(); };
        var gr = c.createRadialGradient(-s * 0.3, -s * 0.35, s * 0.05, 0, 0, s * 1.05); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(0.35, A(0.65)); gr.addColorStop(1, A(0.95));
        c.shadowColor = A(0.6); c.shadowBlur = s * 0.35 * (0.5 + beat); hp(); c.fillStyle = gr; c.fill(); c.shadowBlur = 0;
        c.save(); hp(); c.clip(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = Math.max(1, s / 30);
        [[-0.25, -0.1, 0.35, 0.5], [0.2, -0.2, -0.15, 0.55], [0.05, 0.05, 0.1, 0.6]].forEach(function (v) { c.beginPath(); c.moveTo(v[0] * s, v[1] * s); c.quadraticCurveTo(v[2] * s, (v[1] + 0.25) * s, v[0] * s * 0.5, v[3] * s); c.stroke(); });
        c.restore(); c.restore();
        var path = function (u) { return u < 0.5 ? [-s * 0.15 + Math.sin(u * 6.28) * s * 0.55, -s * 0.4 - Math.sin(u * 3.14) * s * 0.45] : [s * 0.15 + Math.sin(u * 6.28) * s * 0.55, -s * 0.4 - Math.sin(u * 3.14) * s * 0.45]; };
        c.strokeStyle = A(0.55); c.lineWidth = Math.max(1.6, s / 11); c.beginPath(); c.moveTo(-s * 0.1, -s * 0.38); c.bezierCurveTo(-s * 0.1, -s * 0.95, s * 0.55, -s * 0.95, s * 0.5, -s * 0.5); c.stroke();
        for (var q = 0; q < 7; q++) { var uu = (t * 0.5 + q / 7) % 1, x = (-0.1 + 0.6 * uu) * s, y = -s * (0.38 + Math.sin(uu * Math.PI) * 0.5); dot(c, x, y, Math.max(1, s / 16), 'rgba(255,255,255,.85)'); }
        c.strokeStyle = A(0.8); c.lineWidth = Math.max(1, s / 28); c.beginPath(); for (var e = 0; e <= 40; e++) { var ex = -s * 1.4 + e / 40 * s * 2.8, ph = ((e / 40) * 2 - t * 0.9) % 1, ec = ph < 0 ? ph + 1 : ph, ey = s * 1.05 + (ec > 0.45 && ec < 0.5 ? -s * 0.35 * Math.sin((ec - 0.45) / 0.05 * Math.PI) : ec > 0.5 && ec < 0.53 ? s * 0.12 : 0); if (e) c.lineTo(ex, ey); else c.moveTo(ex, ey); } c.stroke();
      },
      cell: function (c, s, t, A, nt) {
        c.save(); c.rotate(t * 0.06);
        var mem = function (sc) { c.beginPath(); for (var a = 0; a <= 6.3; a += 0.15) { var rr = s * sc * (1 + 0.04 * Math.sin(a * 5 + t * 1.3) + 0.03 * Math.sin(a * 3 - t)); c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.92); } c.closePath(); };
        var gr = c.createRadialGradient(-s * 0.3, -s * 0.3, s * 0.1, 0, 0, s * 1.05); gr.addColorStop(0, 'rgba(255,255,255,.6)'); gr.addColorStop(1, A(0.28)); mem(1); c.fillStyle = gr; c.fill(); c.strokeStyle = A(0.85); c.lineWidth = Math.max(1.6, s / 14); c.stroke(); mem(0.9); c.strokeStyle = A(0.3); c.lineWidth = 1; c.stroke();
        c.strokeStyle = A(0.35); c.lineWidth = Math.max(0.8, s / 40); for (var e = 0; e < 4; e++) { c.beginPath(); for (var a2 = -0.9; a2 <= 0.9; a2 += 0.08) { var rr2 = s * (0.48 + e * 0.07) + Math.sin(a2 * 14 + t * 2 + e) * s * 0.02; c.lineTo(Math.cos(a2 + 2.2) * rr2, Math.sin(a2 + 2.2) * rr2); } c.stroke(); }
        var ng = c.createRadialGradient(s * 0.05, -s * 0.12, 0, s * 0.12, -s * 0.05, s * 0.36); ng.addColorStop(0, A(0.55)); ng.addColorStop(1, A(0.85)); c.fillStyle = ng; c.beginPath(); c.ellipse(s * 0.12, -s * 0.05, s * 0.34, s * 0.3, 0.3, 0, 6.283); c.fill();
        dot(c, s * 0.18, -s * 0.08, s * 0.1, 'rgba(255,255,255,.55)');
        for (var m = 0; m < 4; m++) { var ma = m * 1.57 + t * 0.25, mx = Math.cos(ma) * s * 0.62, my = Math.sin(ma) * s * 0.55; c.save(); c.translate(mx, my); c.rotate(ma + 1.2); c.fillStyle = A(0.45); c.strokeStyle = A(0.9); c.lineWidth = Math.max(0.8, s / 40); c.beginPath(); c.ellipse(0, 0, s * 0.16, s * 0.07, 0, 0, 6.283); c.fill(); c.stroke(); c.beginPath(); for (var z = -0.12; z <= 0.12; z += 0.03) c.lineTo(z * s, (Math.round(z / 0.03) % 2 ? 1 : -1) * s * 0.04); c.stroke(); c.restore(); }
        for (var v = 0; v < 9; v++) { var vp = (t * 0.25 + v / 9) % 1, va = v * 2.4, vr = s * (0.38 + vp * 0.5); dot(c, Math.cos(va) * vr, Math.sin(va) * vr, Math.max(0.8, s * 0.04 * (1 - vp * 0.5)), A(0.9 * (1 - vp))); }
        c.restore();
      },
      brain: function (c, s, t, A, nt) {
        var gr = c.createRadialGradient(-s * 0.25, -s * 0.3, s * 0.1, 0, 0, s); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, A(0.22));
        c.beginPath(); c.moveTo(0, -s * 0.72); c.bezierCurveTo(-s * 0.55, -s * 0.85, -s * 1.02, -s * 0.4, -s * 0.92, s * 0.1); c.bezierCurveTo(-s * 0.85, s * 0.55, -s * 0.35, s * 0.72, 0, s * 0.5); c.bezierCurveTo(s * 0.35, s * 0.72, s * 0.85, s * 0.55, s * 0.92, s * 0.1); c.bezierCurveTo(s * 1.02, -s * 0.4, s * 0.55, -s * 0.85, 0, -s * 0.72); c.closePath(); c.fillStyle = gr; c.fill(); c.strokeStyle = A(0.8); c.lineWidth = Math.max(1.4, s / 16); c.stroke();
        c.strokeStyle = A(0.35); c.lineWidth = Math.max(0.8, s / 34); [[-0.6, -0.45, -0.2, -0.1, -0.55, 0.2], [-0.75, 0.05, -0.35, 0.15, -0.6, 0.45], [0.6, -0.45, 0.2, -0.1, 0.55, 0.2], [0.75, 0.05, 0.35, 0.15, 0.6, 0.45], [-0.3, -0.6, -0.05, -0.35, -0.3, -0.25], [0.3, -0.6, 0.05, -0.35, 0.3, -0.25]].forEach(function (g) { c.beginPath(); c.moveTo(g[0] * s, g[1] * s); c.quadraticCurveTo(g[2] * s, g[3] * s, g[4] * s, g[5] * s); c.stroke(); });
        line(c, [[0, -s * 0.7], [0, s * 0.48]], A(0.45), Math.max(1, s / 26));
        var N = [], n = 16; for (var k = 0; k < n; k++) { var a = k * 2.399, r0 = Math.sqrt((k + 0.5) / n) * s * 0.72; N.push([Math.cos(a) * r0 * 1.15, Math.sin(a) * r0 * 0.78 - s * 0.08]); }
        var E2 = []; N.forEach(function (p, i) { N.forEach(function (q, j) { if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1]) < s * 0.42) E2.push([i, j]); }); });
        c.lineWidth = Math.max(0.6, s / 50); E2.forEach(function (e) { c.strokeStyle = A(0.22); c.beginPath(); c.moveTo(N[e[0]][0], N[e[0]][1]); c.lineTo(N[e[1]][0], N[e[1]][1]); c.stroke(); });
        E2.forEach(function (e, k) { var ph = (t * 0.9 + k * 0.37) % 2.2; if (ph > 1) return; var p = N[e[0]], q = N[e[1]]; c.shadowColor = A(1); c.shadowBlur = s * 0.15; dot(c, p[0] + (q[0] - p[0]) * ph, p[1] + (q[1] - p[1]) * ph, Math.max(1, s / 22), 'rgba(255,255,255,.95)'); c.shadowBlur = 0; });
        N.forEach(function (p, k) { var fire = Math.max(0, Math.sin(t * 2.3 + k * 1.7)); dot(c, p[0], p[1], Math.max(1, s / 20) * (1 + fire * 0.6), A(0.5 + fire * 0.5)); });
      },
      leaf: function (c, s, t, A, nt) {
        for (var p = 0; p < 7; p++) { var pu = (t * 0.45 + p / 7) % 1, px = -s * 0.9 + p * s * 0.3; c.strokeStyle = 'rgba(250,204,21,' + (0.55 * (1 - pu)) + ')'; c.lineWidth = Math.max(0.8, s / 40); c.beginPath(); c.moveTo(px + pu * s * 0.3, -s * 1.1 + pu * s * 0.9); c.lineTo(px + pu * s * 0.3 + s * 0.08, -s * 1.1 + pu * s * 0.9 + s * 0.14); c.stroke(); }
        c.save(); c.rotate(-0.55 + Math.sin(t * 0.9) * 0.06);
        var lf = function () { c.beginPath(); c.moveTo(0, s * 0.95); c.bezierCurveTo(-s * 0.95, s * 0.45, -s * 0.75, -s * 0.6, 0, -s * 1.0); c.bezierCurveTo(s * 0.75, -s * 0.6, s * 0.95, s * 0.45, 0, s * 0.95); c.closePath(); };
        var gr = c.createLinearGradient(-s, -s, s, s); gr.addColorStop(0, 'rgba(255,255,255,.6)'); gr.addColorStop(0.5, A(0.55)); gr.addColorStop(1, A(0.9)); lf(); c.fillStyle = gr; c.fill(); c.strokeStyle = A(0.9); c.lineWidth = Math.max(1.2, s / 20); c.stroke();
        c.save(); lf(); c.clip(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = Math.max(1, s / 26); c.beginPath(); c.moveTo(0, s * 1.1); c.lineTo(0, -s * 0.95); c.stroke();
        for (var v = 0; v < 6; v++) { var vy = s * 0.6 - v * s * 0.28; [-1, 1].forEach(function (sd) { c.lineWidth = Math.max(0.7, s / 44); c.strokeStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(0, vy); c.quadraticCurveTo(sd * s * 0.3, vy - s * 0.12, sd * s * 0.62, vy - s * 0.35); c.stroke(); }); }
        var fl = (t * 0.6) % 1; c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = Math.max(1.4, s / 16); c.beginPath(); c.moveTo(0, s * 1.0 - fl * s * 1.9); c.lineTo(0, s * 0.85 - fl * s * 1.9); c.stroke();
        c.restore(); c.restore();
        for (var o = 0; o < 6; o++) { var ou = (t * 0.3 + o / 6) % 1, ox = s * (0.2 + 0.12 * o) * (o % 2 ? 1 : -1) + Math.sin(t * 2 + o) * s * 0.05; c.strokeStyle = A(0.7 * (1 - ou)); c.lineWidth = Math.max(0.8, s / 40); c.beginPath(); c.arc(ox, s * 0.9 - ou * s * 1.9, Math.max(1.2, s * 0.06), 0, 6.283); c.stroke(); }
      },
      planet: function (c, s, t, A, nt) {
        var pr = s * 0.62, tilt = -0.32, ma = t * 0.7, mx = Math.cos(ma) * s * 1.15, my = Math.sin(ma) * s * 0.28, mBack = Math.sin(ma) < 0;
        var ring = function (back) { c.save(); c.rotate(tilt); for (var k = 0; k < 4; k++) { c.strokeStyle = A(0.25 + k * 0.12); c.lineWidth = Math.max(1, s / 30) * (k === 2 ? 2.2 : 1); c.beginPath(); c.ellipse(0, 0, s * (0.95 + k * 0.08), s * (0.22 + k * 0.02), 0, back ? Math.PI : 0, back ? 2 * Math.PI : Math.PI); c.stroke(); } for (var d = 0; d < 36; d++) { var da = d * 0.1745 + t * 0.35, inB = Math.sin(da) < 0; if (inB !== back) continue; dot(c, Math.cos(da) * s * 1.05, Math.sin(da) * s * 0.25, Math.max(0.6, s / 55), 'rgba(255,255,255,.8)'); } c.restore(); };
        var moon = function () { var mg = c.createRadialGradient(mx - s * 0.04, my - s * 0.04, 0, mx, my, s * 0.12); mg.addColorStop(0, '#fff'); mg.addColorStop(1, 'rgba(148,163,184,.9)'); c.fillStyle = mg; c.beginPath(); c.arc(mx, my, s * 0.11, 0, 6.283); c.fill(); };
        if (mBack) moon(); ring(true);
        var gr = c.createRadialGradient(-pr * 0.4, -pr * 0.45, pr * 0.1, 0, 0, pr); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.45, A(0.6)); gr.addColorStop(1, A(1)); c.fillStyle = gr; c.beginPath(); c.arc(0, 0, pr, 0, 6.283); c.fill();
        c.save(); c.beginPath(); c.arc(0, 0, pr, 0, 6.283); c.clip(); c.rotate(tilt * 0.5);
        for (var b = -4; b <= 4; b++) { var by = b * pr * 0.22, wob = Math.sin(t * 0.8 + b) * pr * 0.04; c.strokeStyle = b % 2 ? 'rgba(255,255,255,.28)' : A(0.35); c.lineWidth = pr * 0.09; c.beginPath(); for (var xx = -pr; xx <= pr; xx += pr / 10) c.lineTo(xx, by + Math.sin(xx / pr * 3 + t * 0.6 + b) * pr * 0.03 + wob); c.stroke(); }
        var sx = ((t * 0.12) % 1) * pr * 2.6 - pr * 1.3; c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(sx, pr * 0.22, pr * 0.16, pr * 0.08, 0, 0, 6.283); c.fill();
        var sh = c.createLinearGradient(-pr, 0, pr, 0); sh.addColorStop(0, 'rgba(15,23,42,0)'); sh.addColorStop(0.6, 'rgba(15,23,42,0)'); sh.addColorStop(1, 'rgba(15,23,42,.35)'); c.fillStyle = sh; c.fillRect(-pr, -pr, pr * 2, pr * 2); c.restore();
        ring(false); if (!mBack) moon();
      },
      lungs: function (c, s, t, A, nt) {
        var br = 1 + 0.07 * Math.sin(t * 1.6), inh = Math.sin(t * 1.6) > 0;
        [-1, 1].forEach(function (sd) {
          c.save(); c.translate(sd * s * 0.08, 0); c.scale(br, br);
          var lob = function () { c.beginPath(); c.moveTo(sd * s * 0.12, -s * 0.55); c.bezierCurveTo(sd * s * 0.6, -s * 0.75, sd * s * 0.95, -s * 0.05, sd * s * 0.8, s * 0.55); c.bezierCurveTo(sd * s * 0.65, s * 0.85, sd * s * 0.2, s * 0.75, sd * s * 0.14, s * 0.45); c.closePath(); };
          var gr = c.createRadialGradient(sd * s * 0.35, -s * 0.2, s * 0.05, sd * s * 0.45, s * 0.1, s * 0.8); gr.addColorStop(0, 'rgba(255,255,255,.7)'); gr.addColorStop(1, A(0.55)); lob(); c.fillStyle = gr; c.fill(); c.strokeStyle = A(0.85); c.lineWidth = Math.max(1.2, s / 18); c.stroke();
          c.save(); lob(); c.clip();
          (function tree(x, y, ang, len, d) { if (d > 4) { var tw = 0.5 + 0.5 * Math.sin(t * 3 + x * 9 + y * 7); dot(c, x, y, Math.max(0.8, s * 0.035), A(0.4 + 0.5 * tw)); return; } var x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len; c.strokeStyle = A(0.75 - d * 0.1); c.lineWidth = Math.max(0.6, s / 22 / (d + 1)); c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); tree(x2, y2, ang - 0.45, len * 0.72, d + 1); tree(x2, y2, ang + 0.42, len * 0.72, d + 1); })(sd * s * 0.12, -s * 0.35, Math.PI / 2 - sd * 0.75, s * 0.3, 0);
          c.restore(); c.restore();
        });
        c.strokeStyle = A(0.85); c.lineWidth = Math.max(1.6, s / 12); c.beginPath(); c.moveTo(0, -s * 1.0); c.lineTo(0, -s * 0.42); c.moveTo(0, -s * 0.42); c.quadraticCurveTo(0, -s * 0.36, -s * 0.18, -s * 0.33); c.moveTo(0, -s * 0.42); c.quadraticCurveTo(0, -s * 0.36, s * 0.18, -s * 0.33); c.stroke();
        for (var q = 0; q < 6; q++) { var qu = (t * 0.7 + q / 6) % 1, qy = inh ? -s * 1.1 + qu * s * 0.7 : -s * 0.4 - qu * s * 0.7; dot(c, Math.sin(q * 2 + t) * s * 0.04, qy, Math.max(0.8, s / 30), 'rgba(255,255,255,' + (0.85 * (1 - qu)) + ')'); }
      },
      eye: function (c, s, t, A, nt) {
        var cyc = t % 6, bl = cyc > 5.75 ? Math.sin((cyc - 5.75) / 0.25 * Math.PI) : 0, op = 1 - bl, lk = Math.sin(t * 0.6) * s * 0.18, lky = Math.sin(t * 0.43) * s * 0.06, dil = 0.32 + 0.08 * Math.sin(t * 0.9);
        c.save(); c.beginPath(); c.moveTo(-s * 1.05, 0); c.quadraticCurveTo(0, -s * 0.95 * op, s * 1.05, 0); c.quadraticCurveTo(0, s * 0.95 * op, -s * 1.05, 0); c.closePath();
        var sc = c.createRadialGradient(0, 0, s * 0.2, 0, 0, s * 1.05); sc.addColorStop(0, '#fff'); sc.addColorStop(1, 'rgba(226,232,240,.95)'); c.fillStyle = sc; c.fill(); c.strokeStyle = A(0.8); c.lineWidth = Math.max(1.2, s / 18); c.stroke(); c.clip();
        c.strokeStyle = 'rgba(244,63,94,.25)'; c.lineWidth = 0.6; [[-0.95, 0.05, -0.6, -0.1], [0.95, -0.05, 0.62, 0.1], [-0.9, -0.12, -0.7, -0.25]].forEach(function (v) { c.beginPath(); c.moveTo(v[0] * s, v[1] * s); c.quadraticCurveTo((v[0] + v[2]) / 2 * s, (v[1] + 0.06) * s, v[2] * s, v[3] * s); c.stroke(); });
        c.translate(lk, lky); var ir = s * 0.52, ig = c.createRadialGradient(0, 0, ir * 0.2, 0, 0, ir); ig.addColorStop(0, A(0.5)); ig.addColorStop(0.7, A(0.95)); ig.addColorStop(1, 'rgba(15,23,42,.9)'); c.fillStyle = ig; c.beginPath(); c.arc(0, 0, ir, 0, 6.283); c.fill();
        c.lineWidth = Math.max(0.5, s / 60); for (var f = 0; f < 48; f++) { var fa = f / 48 * 6.283 + Math.sin(f * 7.3) * 0.05, r1 = ir * (dil + 0.05), r2 = ir * (0.86 + 0.1 * Math.sin(f * 3.1)); c.strokeStyle = f % 3 ? 'rgba(255,255,255,.28)' : 'rgba(15,23,42,.25)'; c.beginPath(); c.moveTo(Math.cos(fa) * r1, Math.sin(fa) * r1); c.lineTo(Math.cos(fa) * r2, Math.sin(fa) * r2); c.stroke(); }
        c.fillStyle = '#020617'; c.beginPath(); c.arc(0, 0, ir * dil, 0, 6.283); c.fill();
        c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(-ir * 0.32, -ir * 0.35, ir * 0.16, ir * 0.11, -0.5, 0, 6.283); c.fill(); dot(c, ir * 0.25, ir * 0.22, ir * 0.05, 'rgba(255,255,255,.7)');
        c.restore();
        if (bl > 0) { c.fillStyle = A(0.5); c.beginPath(); c.moveTo(-s * 1.05, 0); c.quadraticCurveTo(0, -s * 0.95, s * 1.05, 0); c.quadraticCurveTo(0, -s * 0.95 * op, -s * 1.05, 0); c.fill(); }
      },
      tree: function (c, s, t, A, nt) {
        var wind = Math.sin(t * 0.9) * 0.06 + Math.sin(t * 2.3) * 0.02, leaves = [];
        c.save(); c.translate(0, s * 0.75); c.globalAlpha = 0.35;
        (function root(x, y, ang, len, d) { if (d > 3) return; var x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len; c.strokeStyle = A(0.8); c.lineWidth = Math.max(0.6, s / 16 / (d + 1)); c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); root(x2, y2, ang - 0.5, len * 0.7, d + 1); root(x2, y2, ang + 0.5, len * 0.7, d + 1); })(0, 0, Math.PI / 2, s * 0.18, 0);
        c.globalAlpha = 1;
        (function br(x, y, ang, len, d) { var x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len; c.strokeStyle = d < 2 ? 'rgba(120,53,15,.9)' : A(0.85); c.lineWidth = Math.max(0.6, s / 9 * Math.pow(0.66, d)); c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); if (d >= 6) { leaves.push([x2, y2, d]); return; } var sw = wind * (d + 1) * 0.6; br(x2, y2, ang - 0.42 + sw, len * 0.76, d + 1); br(x2, y2, ang + 0.38 + sw, len * 0.74, d + 1); })(0, 0, -Math.PI / 2, s * 0.42, 0);
        leaves.forEach(function (L, k) { var tw = 0.55 + 0.45 * Math.sin(t * 2 + k * 1.3); dot(c, L[0], L[1], Math.max(1.2, s * 0.075), A(0.35 + 0.45 * tw)); if (k % 3 === 0) dot(c, L[0] + s * 0.03, L[1] - s * 0.03, Math.max(0.8, s * 0.04), 'rgba(255,255,255,.6)'); });
        for (var f = 0; f < 3; f++) { var fu = (t * 0.25 + f / 3) % 1, lf = leaves[(f * 17) % leaves.length]; if (!lf) continue; dot(c, lf[0] + Math.sin(fu * 9 + f) * s * 0.15, lf[1] + fu * s * 0.9, Math.max(1, s * 0.05), A(0.7 * (1 - fu))); }
        c.restore();
      },
      star: function (c, s, t, A, nt) {
        var pul = 1 + 0.06 * Math.sin(t * 2.2);
        var cg = c.createRadialGradient(0, 0, 0, 0, 0, s * 1.15); cg.addColorStop(0, 'rgba(255,255,255,1)'); cg.addColorStop(0.18, 'rgba(255,251,235,.95)'); cg.addColorStop(0.35, A(0.7)); cg.addColorStop(1, A(0)); c.fillStyle = cg; c.beginPath(); c.arc(0, 0, s * 1.15 * pul, 0, 6.283); c.fill();
        c.save(); c.rotate(t * 0.15); for (var k = 0; k < 28; k++) { var a = k / 28 * 6.283, L = s * (0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.7 + k * 2.1))) * (k % 7 === 0 ? 1.25 : 1); c.strokeStyle = A(0.45); c.lineWidth = Math.max(0.6, s / 50); c.beginPath(); c.moveTo(Math.cos(a) * s * 0.25, Math.sin(a) * s * 0.25); c.lineTo(Math.cos(a) * L, Math.sin(a) * L); c.stroke(); } c.restore();
        c.save(); c.rotate(-t * 0.1); [0, Math.PI / 2].forEach(function (a) { var g2 = c.createLinearGradient(-s * 1.1, 0, s * 1.1, 0); g2.addColorStop(0, 'rgba(255,255,255,0)'); g2.addColorStop(0.5, 'rgba(255,255,255,.9)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.save(); c.rotate(a); c.fillStyle = g2; c.fillRect(-s * 1.1, -Math.max(0.6, s / 60), s * 2.2, Math.max(1.2, s / 30)); c.restore(); }); c.restore();
        var fl = (t * 0.35) % 1; c.strokeStyle = A(0.6 * (1 - fl)); c.lineWidth = Math.max(1, s / 25); c.beginPath(); c.arc(s * 0.22, -s * 0.22, s * (0.1 + fl * 0.35), Math.PI * 0.9, Math.PI * 2.1); c.stroke();
        dot(c, 0, 0, s * 0.2 * pul, 'rgba(255,255,255,.95)');
        for (var p = 0; p < 5; p++) { var pa = p * 1.9 + t * 0.2, pr = s * (0.75 + 0.15 * Math.sin(t + p)), tw = Math.max(0, Math.sin(t * 3 + p * 2)); dot(c, Math.cos(pa) * pr, Math.sin(pa) * pr, Math.max(0.6, s / 40) * (1 + tw), 'rgba(255,255,255,' + (0.3 + 0.7 * tw) + ')'); }
      }
    };
    // ---- v29: interiors that read at a glance, each in its own true colors, inside clear glass
    GLD.cell = function (c, s, t, A, nt) {
      c.save(); c.rotate(t * 0.05);
      var mem = function (sc) { c.beginPath(); for (var a = 0; a <= 6.3; a += 0.15) { var rr = s * sc * (1 + 0.04 * Math.sin(a * 5 + t * 1.3) + 0.03 * Math.sin(a * 3 - t)); c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.92); } c.closePath(); };
      var gr = c.createRadialGradient(-s * 0.3, -s * 0.3, s * 0.1, 0, 0, s * 1.05); gr.addColorStop(0, 'rgba(236,253,245,.85)'); gr.addColorStop(1, 'rgba(167,243,208,.55)'); mem(1); c.fillStyle = gr; c.fill(); c.strokeStyle = '#059669'; c.lineWidth = Math.max(1.6, s / 14); c.stroke(); mem(0.92); c.strokeStyle = 'rgba(16,185,129,.35)'; c.lineWidth = 1; c.stroke();
      c.strokeStyle = 'rgba(59,130,246,.55)'; c.lineWidth = Math.max(0.8, s / 40); for (var e = 0; e < 4; e++) { c.beginPath(); for (var a2 = -0.9; a2 <= 0.9; a2 += 0.08) { var rr2 = s * (0.48 + e * 0.07) + Math.sin(a2 * 14 + t * 2 + e) * s * 0.02; c.lineTo(Math.cos(a2 + 2.2) * rr2, Math.sin(a2 + 2.2) * rr2); } c.stroke(); }
      [[0.55, -0.55, '#f59e0b'], [-0.35, 0.6, '#f59e0b']].forEach(function (g) { c.save(); c.translate(g[0] * s, g[1] * s); c.rotate(0.6 + Math.sin(t) * 0.1); c.fillStyle = 'rgba(253,224,71,.85)'; c.strokeStyle = '#ca8a04'; c.lineWidth = 1; for (var k = 0; k < 4; k++) { c.beginPath(); c.ellipse(0, (k - 1.5) * s * 0.05, s * 0.13, s * 0.025, 0, 0, 6.283); c.fill(); c.stroke(); } c.restore(); });
      var ng = c.createRadialGradient(s * 0.06, -s * 0.12, 0, s * 0.12, -s * 0.05, s * 0.36); ng.addColorStop(0, '#c4b5fd'); ng.addColorStop(1, '#7c3aed'); c.fillStyle = ng; c.beginPath(); c.ellipse(s * 0.12, -s * 0.05, s * 0.34, s * 0.3, 0.3, 0, 6.283); c.fill(); c.strokeStyle = '#5b21b6'; c.lineWidth = 1.2; c.stroke();
      dot(c, s * 0.2, -s * 0.08, s * 0.1, '#ec4899');
      for (var m = 0; m < 4; m++) { var ma = m * 1.57 + t * 0.25, mx = Math.cos(ma) * s * 0.62, my = Math.sin(ma) * s * 0.55; c.save(); c.translate(mx, my); c.rotate(ma + 1.2); c.fillStyle = '#fb923c'; c.strokeStyle = '#c2410c'; c.lineWidth = Math.max(0.8, s / 40); c.beginPath(); c.ellipse(0, 0, s * 0.16, s * 0.07, 0, 0, 6.283); c.fill(); c.stroke(); c.strokeStyle = '#fed7aa'; c.beginPath(); for (var z = -0.12; z <= 0.12; z += 0.03) c.lineTo(z * s, (Math.round(z / 0.03) % 2 ? 1 : -1) * s * 0.035); c.stroke(); c.restore(); }
      for (var r2 = 0; r2 < 14; r2++) dot(c, Math.cos(r2 * 2.1 + t * 0.2) * s * (0.3 + (r2 % 4) * 0.13), Math.sin(r2 * 2.1 + t * 0.2) * s * (0.3 + (r2 % 4) * 0.12), Math.max(0.7, s / 55), '#1d4ed8');
      for (var v = 0; v < 9; v++) { var vp = (t * 0.25 + v / 9) % 1, va = v * 2.4, vr = s * (0.38 + vp * 0.5); dot(c, Math.cos(va) * vr, Math.sin(va) * vr, Math.max(0.8, s * 0.045 * (1 - vp * 0.5)), 'rgba(234,179,8,' + (0.95 * (1 - vp)) + ')'); }
      c.restore();
    };
    GLD.atom = function (c, s, t, A, nt) {
      var cols = ['#ef4444', '#22c55e', '#3b82f6'];
      for (var o = 0; o < 3; o++) { c.save(); c.rotate(o * Math.PI / 3 + t * 0.05); c.strokeStyle = cols[o]; c.globalAlpha = 0.75; c.lineWidth = Math.max(1.2, s / 26); c.beginPath(); c.ellipse(0, 0, s, s * 0.34, 0, 0, 6.283); c.stroke(); c.globalAlpha = 1; for (var tr = 0; tr < 6; tr++) { var ea = t * 2.2 + o * 2 - tr * 0.09; dot(c, Math.cos(ea) * s, Math.sin(ea) * s * 0.34, s * (0.09 - tr * 0.012), tr ? 'rgba(255,255,255,' + (0.5 - tr * 0.08) + ')' : cols[o]); } c.restore(); }
      for (var p = 0; p < 9; p++) { var pa = p * 2.4 + t * 0.6, pr = s * 0.11 * Math.sqrt(p); var g = c.createRadialGradient(Math.cos(pa) * pr - s * 0.03, Math.sin(pa) * pr - s * 0.03, 0, Math.cos(pa) * pr, Math.sin(pa) * pr, s * 0.11); g.addColorStop(0, '#fff'); g.addColorStop(1, p % 2 ? '#dc2626' : '#64748b'); c.fillStyle = g; c.beginPath(); c.arc(Math.cos(pa) * pr, Math.sin(pa) * pr, s * 0.1, 0, 6.283); c.fill(); }
    };
    GLD.planet = function (c, s, t, A, nt) {
      var pr = s * 0.6, tilt = -0.38, ma = t * 0.6, mx = Math.cos(ma) * s * 1.15, my = Math.sin(ma) * s * 0.3, mBack = Math.sin(ma) < 0, RC = ['rgba(214,194,153,.55)', 'rgba(190,165,120,.8)', 'rgba(120,100,70,.35)', 'rgba(226,208,170,.9)', 'rgba(200,180,140,.6)'];
      var ring = function (back) { c.save(); c.rotate(tilt); RC.forEach(function (col, k) { c.strokeStyle = col; c.lineWidth = Math.max(1, s / 26) * (k === 3 ? 2.4 : 1.3); c.beginPath(); c.ellipse(0, 0, s * (0.85 + k * 0.075), s * (0.2 + k * 0.018), 0, back ? Math.PI : 0, back ? 2 * Math.PI : Math.PI); c.stroke(); }); c.restore(); };
      var moon = function () { var mg = c.createRadialGradient(mx - s * 0.04, my - s * 0.04, 0, mx, my, s * 0.12); mg.addColorStop(0, '#fff'); mg.addColorStop(1, '#94a3b8'); c.fillStyle = mg; c.beginPath(); c.arc(mx, my, s * 0.09, 0, 6.283); c.fill(); };
      if (mBack) moon(); ring(true);
      c.save(); c.beginPath(); c.arc(0, 0, pr, 0, 6.283); c.clip(); c.fillStyle = '#e8cf9a'; c.fillRect(-pr, -pr, pr * 2, pr * 2); c.rotate(tilt * 0.6);
      var BC = ['#f3e2b8', '#d9b77a', '#c99b5c', '#ecd29b', '#b8874f', '#f0dcae', '#d1a96b', '#e6c88f', '#c49558'];
      for (var b = -4; b <= 4; b++) { var by = b * pr * 0.22; c.fillStyle = BC[b + 4]; c.beginPath(); c.moveTo(-pr * 1.2, by - pr * 0.11); for (var xx = -pr * 1.2; xx <= pr * 1.2; xx += pr / 8) c.lineTo(xx, by - pr * 0.11 + Math.sin(xx / pr * 4 + t * 0.5 + b) * pr * 0.025); c.lineTo(pr * 1.2, by + pr * 0.12); c.lineTo(-pr * 1.2, by + pr * 0.12); c.closePath(); c.fill(); }
      c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(((t * 0.08) % 1) * pr * 2.6 - pr * 1.3, -pr * 0.5, pr * 0.14, pr * 0.06, 0, 0, 6.283); c.fill();
      var sh = c.createRadialGradient(-pr * 0.45, -pr * 0.45, pr * 0.1, 0, 0, pr * 1.05); sh.addColorStop(0, 'rgba(255,255,255,.35)'); sh.addColorStop(0.6, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(60,40,10,.45)'); c.fillStyle = sh; c.fillRect(-pr * 1.3, -pr * 1.3, pr * 2.6, pr * 2.6); c.restore();
      c.save(); c.rotate(tilt); c.fillStyle = 'rgba(40,30,10,.25)'; c.beginPath(); c.ellipse(0, pr * 0.05, pr * 0.98, pr * 0.1, 0, 0, Math.PI); c.fill(); c.restore();
      ring(false); if (!mBack) moon();
    };
    GLD.brain = function (c, s, t, A, nt) {
      // a brain seen from the side: frontal lobe left, cerebellum and brain stem low right, folds on the surface, signals firing
      var cer = function () { c.beginPath(); c.moveTo(-s * 0.9, s * 0.05); c.bezierCurveTo(-s * 1.0, -s * 0.5, -s * 0.5, -s * 0.82, s * 0.05, -s * 0.78); c.bezierCurveTo(s * 0.6, -s * 0.76, s * 0.98, -s * 0.4, s * 0.9, s * 0.08); c.bezierCurveTo(s * 0.86, s * 0.3, s * 0.6, s * 0.32, s * 0.42, s * 0.3); c.bezierCurveTo(s * 0.2, s * 0.42, -s * 0.05, s * 0.5, -s * 0.3, s * 0.42); c.bezierCurveTo(-s * 0.55, s * 0.4, -s * 0.85, s * 0.35, -s * 0.9, s * 0.05); c.closePath(); };
      c.save(); c.fillStyle = '#e8a0a8'; c.strokeStyle = '#9f4a5a'; c.lineWidth = Math.max(1, s / 22); c.beginPath(); c.moveTo(s * 0.2, s * 0.35); c.quadraticCurveTo(s * 0.25, s * 0.7, s * 0.18, s * 0.95); c.lineTo(s * 0.32, s * 0.95); c.quadraticCurveTo(s * 0.38, s * 0.65, s * 0.42, s * 0.36); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#d98a96'; c.beginPath(); c.ellipse(s * 0.58, s * 0.42, s * 0.3, s * 0.2, -0.15, 0, 6.283); c.fill(); c.stroke(); c.save(); c.beginPath(); c.ellipse(s * 0.58, s * 0.42, s * 0.3, s * 0.2, -0.15, 0, 6.283); c.clip(); c.strokeStyle = 'rgba(159,74,90,.7)'; c.lineWidth = 0.8; for (var f = -4; f <= 4; f++) { c.beginPath(); c.ellipse(s * 0.58, s * 0.42 + f * s * 0.045, s * 0.3, s * 0.04, -0.15, 0, Math.PI); c.stroke(); } c.restore();
      var gr = c.createRadialGradient(-s * 0.3, -s * 0.45, s * 0.05, 0, -s * 0.1, s); gr.addColorStop(0, '#fde4e8'); gr.addColorStop(0.6, '#f2b6bf'); gr.addColorStop(1, '#d98a96'); cer(); c.fillStyle = gr; c.fill(); c.strokeStyle = '#9f4a5a'; c.lineWidth = Math.max(1.2, s / 18); c.stroke();
      c.save(); cer(); c.clip(); c.strokeStyle = 'rgba(159,74,90,.55)'; c.lineWidth = Math.max(0.8, s / 34);
      for (var g = 0; g < 26; g++) { var gx = -s * 0.85 + (g % 7) * s * 0.28 + ((g / 7) | 0) % 2 * s * 0.14, gy = -s * 0.7 + ((g / 7) | 0) * s * 0.32; c.beginPath(); c.moveTo(gx, gy); for (var q = 1; q <= 5; q++) c.quadraticCurveTo(gx + q * s * 0.05 - s * 0.03, gy + (q % 2 ? -1 : 1) * s * 0.09, gx + q * s * 0.05, gy + q * s * 0.025); c.stroke(); }
      c.strokeStyle = 'rgba(127,29,29,.55)'; c.lineWidth = Math.max(1.2, s / 20); c.beginPath(); c.moveTo(-s * 0.15, -s * 0.78); c.bezierCurveTo(-s * 0.05, -s * 0.45, s * 0.08, -s * 0.2, s * 0.0, s * 0.1); c.stroke();
      c.beginPath(); c.moveTo(-s * 0.75, s * 0.05); c.bezierCurveTo(-s * 0.45, -s * 0.05, -s * 0.15, s * 0.05, s * 0.3, s * 0.12); c.stroke();
      var N = [[-0.6, -0.3], [-0.3, -0.55], [0.1, -0.5], [0.45, -0.35], [0.65, -0.05], [-0.4, 0.15], [0.05, -0.1], [0.3, 0.1], [-0.7, -0.05]];
      for (var k = 0; k < N.length; k++) for (var j = k + 1; j < N.length; j++) { var d = Math.hypot(N[k][0] - N[j][0], N[k][1] - N[j][1]); if (d > 0.5) continue; var ph = (t * 0.8 + k * 0.31 + j * 0.17) % 2; if (ph > 1) continue; c.shadowColor = '#facc15'; c.shadowBlur = s * 0.2; dot(c, (N[k][0] + (N[j][0] - N[k][0]) * ph) * s, (N[k][1] + (N[j][1] - N[k][1]) * ph) * s, Math.max(1, s / 22), '#fef08a'); c.shadowBlur = 0; }
      c.restore(); c.restore();
    };
    GLD.galaxy = function (c, s, t, A, nt) {
      // The galaxy uses drawGlass's shared transparent shell, with no background fill of its own.
      var R = s * 1.25, rot = t * 0.12;
      for (var st = 0; st < 30; st++) dot(c, Math.sin(st * 91.7) * s * 1.5, Math.cos(st * 47.3) * s * 1.5, Math.max(0.5, s / 70), 'rgba(255,255,255,' + (0.3 + 0.5 * Math.abs(Math.sin(t * 2 + st))) + ')');
      c.save(); c.scale(1, 0.62); for (var arm2 = 0; arm2 < 2; arm2++) { c.beginPath(); for (var q2 = 0; q2 <= 60; q2++) { var u2 = q2 / 60, a2 = rot + arm2 * Math.PI + u2 * 5.2, r2 = Math.pow(u2, 0.9) * R * 0.95; c.lineTo(Math.cos(a2) * r2, Math.sin(a2) * r2); } c.strokeStyle = nt ? 'rgba(165,180,252,.40)' : 'rgba(99,102,241,.32)'; c.lineWidth = s * 0.16; c.stroke(); c.strokeStyle = nt ? 'rgba(224,231,255,.62)' : 'rgba(67,56,202,.82)'; c.lineWidth = s * 0.05; c.stroke(); } c.restore();
      var halo = c.createRadialGradient(0, 0, 0, 0, 0, R); halo.addColorStop(0, 'rgba(255,237,213,.9)'); halo.addColorStop(0.15, 'rgba(253,186,116,.45)'); halo.addColorStop(0.45, 'rgba(129,140,248,.18)'); halo.addColorStop(1, 'rgba(15,23,42,0)'); c.fillStyle = halo; c.save(); c.scale(1, 0.62); c.beginPath(); c.arc(0, 0, R, 0, 6.283); c.fill(); c.restore();
      c.save(); c.scale(1, 0.62);
      for (var arm = 0; arm < 2; arm++) for (var k = 0; k < 150; k++) { var u = k / 150, a = rot + arm * Math.PI + u * 5.2 + Math.sin(k * 12.9898) * 0.18, rr = Math.pow(u, 0.9) * R * 0.95 + Math.sin(k * 78.233) * s * 0.05, x = Math.cos(a) * rr, y = Math.sin(a) * rr, tw = 0.6 + 0.4 * Math.sin(t * 3 + k); var col = u < 0.2 ? 'rgba(255,237,213,' : u < 0.5 ? 'rgba(199,210,254,' : 'rgba(147,197,253,'; dot(c, x, y, Math.max(0.8, s / 38) * (1.6 - u) * (k % 9 === 0 ? 2 : 1), col + (0.85 * tw * (1 - u * 0.5)) + ')'); }
      for (var h = 0; h < 6; h++) { var ha = rot + h * 1.05 + 0.6, hr = R * (0.35 + (h % 3) * 0.18); dot(c, Math.cos(ha) * hr, Math.sin(ha) * hr, Math.max(1, s / 30), 'rgba(244,114,182,.75)'); }
      c.restore();
      var core = c.createRadialGradient(0, 0, 0, 0, 0, s * 0.28); core.addColorStop(0, '#fff'); core.addColorStop(0.4, 'rgba(254,215,170,.9)'); core.addColorStop(1, 'rgba(254,215,170,0)'); c.fillStyle = core; c.beginPath(); c.arc(0, 0, s * 0.28, 0, 6.283); c.fill();
    };
    // v30: shared glass shell; each host gets a content-led icon deck.
    // Portfolio categories are sourced from data/domains.json, not inferred from visitor data.
    var GATE_HOST_THEMES = {"65plus.help":"parents","65plus.online":"parents","adulting.pro":"work","agentbank.ing":"ai","agentbrew.beer":"food","agentbrows.ing":"ai","agentbuilt.website":"ai","agentmarket.ing":"ai","agentmonitor.ing":"ai","agentmonitor.tech":"ai","agentorchestrat.ing":"ai","agentshopp.ing":"ai","agentstaff.ing":"ai","agentwhisperer.pro":"ai","agewell.help":"parents","agingwell.help":"parents","aiaccount.ing":"ai","aiadjuster.tech":"ai","aianimator.pro":"ai","aiapproved.loan":"finance","aiathome.help":"parents","aiathome.online":"parents","aiauditor.tech":"ai","aiautomat.ing":"ai","aibartender.beer":"food","aibasics.help":"parents","aibookkeep.ing":"ai","aibookkeeper.tech":"ai","aibrew.beer":"food","aibrewery.beer":"food","aibudget.ing":"ai","aiclaims.tech":"ai","aiclos.ing":"ai","aicomedy.live":"fun","aicontractor.tech":"ai","aicorner.help":"parents","aidog.dog":"dogs","aielectrician.tech":"ai","aiestimat.ing":"ai","aiestimator.tech":"ai","aifollowup.tech":"ai","aiforboomers.help":"parents","aiforboomers.online":"parents","aiforecast.ing":"ai","aiforelders.help":"parents","aiforgrandma.help":"parents","aiforgrandpa.help":"parents","aiforgrandpa.online":"parents","aiforgrandparents.help":"parents","aiformyparents.com":"parents","aiforoldtimers.com":"parents","aigameshow.live":"fun","aigrantwrit.ing":"ai","aigrantwriter.tech":"ai","aihir.ing":"ai","aiillustrat.ing":"ai","aiillustrator.pro":"ai","aiintake.tech":"ai","aiintern.tech":"ai","aiinvoic.ing":"ai","aiisfriendly.help":"parents","aiissafe.help":"parents","aileasing.tech":"ai","ailoan.loan":"finance","aimadesafe.help":"parents","aimadesimple.help":"parents","aimentor.ing":"ai","aiparalegal.tech":"ai","aiparlor.help":"parents","aiphotoedit.ing":"ai","aiplann.ing":"ai","aiplumber.tech":"ai","aiplumber.website":"ai","aiporch.help":"parents","aipropertymanager.tech":"ai","aiproposal.tech":"ai","aiquot.ing":"ai","airoofer.tech":"ai","aisalesrep.tech":"ai","aisetter.tech":"ai","aistorytell.ing":"ai","aistoryteller.pro":"ai","aistrategist.pro":"ai","aitamer.pro":"ai","aitaxfil.ing":"ai","aitaxprep.tech":"ai","aitranslat.ing":"ai","aiunderwriter.loan":"finance","aivideoedit.ing":"ai","aivoiceact.ing":"ai","aiwebhost.ing":"ai","aiwebsite.click":"ai","aiwithgrandma.help":"parents","aiwithgrandma.online":"parents","aiwithgrandpa.help":"parents","aiwithnana.help":"parents","aiwrangler.pro":"ai","allinoneai.help":"ai","allinoneai.online":"parents","allinonehelp.help":"howto","almostpro.pro":"work","armchairexpert.pro":"work","askbox.help":"howto","askgrandma.fun":"parents","askgrandma.help":"parents","askgrandpa.help":"parents","askgrandpa.online":"parents","askgranny.help":"parents","askmeai.help":"ai","askmeai.online":"parents","asknana.help":"parents","askpapa.help":"parents","askthenurse.help":"howto","aurafarm.monster":"fun","backseatdriver.pro":"work","backyardchef.pro":"work","bedtime.monster":"calm","billhelper.help":"howto","bingewatch.pro":"work","bodyworker.pro":"science","boomerai.help":"parents","boomerhelper.help":"parents","boomershelper.help":"parents","botbattle.live":"fun","botlender.loan":"finance","bottrainer.pro":"ai","breathcoach.pro":"science","brewagent.beer":"food","brewbot.beer":"food","budtend.ing":"howto","bugslayer.pro":"work","buildmysite.click":"ai","builtbyai.website":"ai","buttonmasher.pro":"work","callgrandma.help":"parents","callgrandpa.help":"parents","captionwriter.pro":"ai","caregiverai.help":"parents","caregiverhelp.help":"parents","caregiverhub.help":"parents","caregivers.help":"parents","carenotes.help":"parents","celebrationoflife.help":"parents","certified.charity":"community","cheapdate.live":"fun","cheaperthan.coffee":"fun","chee.to":"fun","christmas2026.app":"fun","churchfamily.help":"parents","claudebomb.ai":"community","claudebomb.app":"community","claudebomb.art":"community","claudebomb.com":"ai","claudebomb.life":"community","claudebomb.net":"community","claudebomb.online":"community","claudebomb.org":"community","claudebomb.pro":"community","claudebomb.shop":"community","claudebomb.space":"community","claudebomb.store":"community","claudebomb.xyz":"community","clipeditor.pro":"ai","coffeeaddict.pro":"work","comfortai.help":"parents","complainer.pro":"work","connectivetissue.pro":"science","corrupt.charity":"community","cosmicjoke.lol":"fun","cosmicru.sh":"fun","couchadvice.com":"fun","couchadvice.pro":"fun","couchadvice.xyz":"fun","couchpotato.pro":"work","coursecreator.pro":"ai","cozyai.help":"parents","craftai.beer":"food","createjoy.art":"art","crowdsource.charity":"community","cuddle.monster":"fun","dadjoke.pro":"work","dadlife.pro":"work","dailydevotional.help":"howto","dashboarddesigner.pro":"ai","definitelyreal.charity":"community","delulu.monster":"fun","digitalartist.pro":"work","discombobulat.ing":"fun","doctornotes.help":"howto","dogtrainer.pro":"dogs","doomscroll.monster":"fun","doomscroll.pro":"fun","downsizing.help":"parents","dragonrid.ing":"fun","dragonrider.quest":"fun","dreamsite.website":"ai","dreamweav.ing":"fun","easyai.help":"parents","elderhelp.help":"parents","eldersai.help":"parents","elevat.ing":"glass","elevatehumanity.life":"community","elevatehumanity.uk":"community","elevatehumanity.us":"community","elevatinghumanity.world":"community","eli5.college":"howto","eli5.consulting":"howto","eli5.dating":"howto","eli5.design":"howto","eli5.diy":"howto","eli5.fitness":"howto","eli5.living":"howto","eli5.lol":"howto","eli5.online":"howto","eli5.pics":"howto","eli5.pro":"howto","eli5.science":"howto","eli5.tips":"howto","eli5.website":"howto","eli5.world":"howto","eli5.wtf":"howto","elv8.art":"community","elv8.baby":"community","elv8.blog":"community","elv8.charity":"community","elv8.dad":"community","elv8.date":"community","elv8.dating":"community","elv8.dog":"community","elv8.fitness":"community","elv8.fun":"community","elv8.gives":"community","elv8.giving":"community","elv8.help":"community","elv8.ing":"community","elv8.kids":"community","elv8.live":"community","elv8.locker":"community","elv8.lol":"community","elv8.love":"community","elv8.men":"community","elv8.mom":"community","elv8.monster":"community","elv8.now":"community","elv8.party":"community","elv8.rent":"community","elv8.run":"community","elv8.shop":"community","elv8.singles":"community","elv8.skin":"community","elv8.social":"community","elv8.today":"community","elv8.vip":"community","elv8.website":"community","endgame.life":"science","endoflifeplan.help":"parents","ethicalhacker.pro":"work","excelwizard.pro":"work","excusegenerator.pro":"fun","excusemaker.pro":"fun","excuses.pro":"fun","existential.help":"calm","familyalbum.help":"parents","familycall.help":"parents","familychat.help":"parents","familyhistory.help":"parents","familyrecipes.help":"parents","familystories.help":"parents","familytableai.help":"parents","fasciacoach.pro":"science","fennsma.sh":"fun","finalwishes.help":"parents","firststepai.help":"parents","firststepsai.help":"parents","fixedincome.help":"howto","fraudcheck.help":"parents","freeforever.pro":"community","friendlyai.help":"parents","frontporchai.help":"parents","funsies.fun":"fun","gentleai.help":"parents","gentleai.pro":"parents","glitterbomb.monster":"fun","goldenhelper.help":"parents","goldensingles.help":"parents","goldenyearsai.help":"parents","goodbyeletters.help":"parents","goodestboy.dog":"dogs","goodguys.charity":"community","gramps.help":"parents","gramps.life":"parents","grandkids.life":"parents","grandkids.tech":"parents","grandmas.life":"parents","grandpa.pro":"work","grandpajokes.pro":"work","gravitydefy.ing":"fun","grillsergeant.pro":"work","growoldwithai.com":"parents","grubbing.money":"fun","hallucinate.pro":"work","hallucination.pro":"work","hallucinations.pro":"work","holy.charity":"community","honorable.charity":"community","hornswoggl.ing":"fun","humanity.baby":"community","humanity.beauty":"community","humanity.careers":"careers","humanity.doctor":"community","humanity.dog":"community","humanity.feedback":"community","humanity.gifts":"community","humanity.hair":"community","humanity.rest":"community","humanity.support":"community","idealbody.pro":"science","idontwanna.today":"fun","ilovedogs.app":"dogs","ilovedogs.art":"dogs","ilovedogs.cloud":"dogs","ilovedogs.dog":"dogs","ilovedogs.live":"dogs","ilovedogs.pet":"dogs","ilovedogs.space":"dogs","ilovedogs.tech":"dogs","indiehacker.pro":"ai","internetexpert.pro":"work","itworkedonmymachine.pro":"work","kindapro.pro":"work","landingpagepro.pro":"ai","laughsmith.pro":"work","lifeaffirm.ing":"parents","linkedinwriter.pro":"ai","llmwhisperer.pro":"ai","madebyai.website":"ai","maincharacter.pro":"work","maincharacter.quest":"fun","mansbestfriend.dog":"dogs","mcpstore.tech":"ai","medicalcannabis.care":"howto","memelord.pro":"work","microsaas.ing":"ai","mindbend.ing":"fun","mindboggl.ing":"fun","mindru.sh":"ai","mobilitycoach.pro":"science","modeltrainer.pro":"ai","momlife.pro":"work","moneygrubbing.money":"community","movementcoach.pro":"science","multitasker.pro":"work","mygrandma.life":"parents","nailbit.ing":"fun","newsletterwriter.pro":"ai","nopeno.today":"fun","notapro.pro":"work","notascam.charity":"community","notdoingit.today":"fun","oneclicksite.click":"ai","onepersonstartup.pro":"ai","overreact.ing":"fun","overthinker.pro":"work","personaldash.life":"work","personaldash.pro":"community","philanthropic.charity":"community","pitchcoach.pro":"ai","pixelpusher.pro":"work","pontificat.ing":"fun","posturecoach.pro":"science","prankster.pro":"work","prettymuchpro.pro":"work","procrastinate.pro":"work","professionalgrandma.pro":"work","professionaloverthinker.pro":"work","promptartist.pro":"ai","promptbomb.pro":"community","promptdesigner.pro":"ai","promptsmith.pro":"ai","promptwhisperer.pro":"ai","promptwizard.pro":"ai","punmaster.pro":"work","punslinger.pro":"work","rabblerous.ing":"fun","ragequitter.pro":"work","reactionapp.life":"art","reallyamateur.pro":"work","rekindl.ing":"parents","remotecontrol.pro":"work","renegade.charity":"community","renegade.monster":"fun","replyall.pro":"work","retiredpro.pro":"parents","robobrew.beer":"food","rulebreak.ing":"fun","screenaddict.pro":"work","selfproclaimed.pro":"work","semipro.pro":"work","sendcoffee.help":"howto","sendsnacks.help":"howto","shortseditor.pro":"ai","showstopp.ing":"fun","sidecharacter.pro":"work","silvertongue.pro":"work","sitebuild.ing":"ai","sitefactory.tech":"ai","sitelaunch.ing":"ai","sortapro.pro":"work","startupbuild.ing":"ai","stretchcoach.pro":"science","techwhisperer.pro":"ai","thefinalcountdown.app":"fun","thefinalcountdown.live":"fun","thumbnailartist.pro":"ai","timehacker.pro":"work","toddler.hair":"fun","tokenburner.pro":"ai","totalamateur.pro":"work","totallylegit.charity":"community","trustme.charity":"community","underthebed.monster":"fun","unpaidintern.club":"fun","vibebrew.beer":"food","vibecheck.monster":"fun","vibeengineer.pro":"ai","virtuous.charity":"community","voiceactor.pro":"work","webbuild.ing":"ai","whatis67.fyi":"fun","whatis67.wtf":"fun","whatisreality.wtf":"fun","whine.pro":"work","wholebody.pro":"science","wonderful.charity":"community","workdash.app":"community","workdash.life":"work","workflowwizard.pro":"ai","worrier.pro":"work","youraidash.online":"community","compensation.best":"work","compensation.monster":"work","globaleconomy.pro":"work","globalwelfare.pro":"work","neverendingstory.dad":"story","neverendingstory.dog":"story","neverendingstory.fun":"story","neverendingstory.life":"story","neverendingstory.live":"story","neverendingstory.lol":"story","neverendingstory.mom":"story","neverendingstory.monster":"story","neverendingstory.quest":"story","neverendingstory.world":"story","neverendingstory.xyz":"story","storyneverends.com":"story","theneverendingstory.dad":"story","theneverendingstory.live":"story","theneverendingstory.me":"story","theneverendingstory.mom":"story","theneverendingstory.world":"story","vibecode.gripe":"ai","vibecode.kids":"ai","vibecode.nexus":"ai","honeybadger.monster":"fun","honeybadger.design":"ai","aisite.design":"ai","couchhuddle.com":"fun","spacetime.monster":"fun","checkmate.monster":"fun","bogeyman.monster":"fun","3dprint.monster":"fun","3dprinting.monster":"fun","acureforpsychosis.com":"calm","acureforindia.com":"community","acureforstarvation.com":"community","thecureforadd.com":"community","acureforadd.com":"community","acureforhumanity.com":"community","acureforsadness.com":"community","acurefordepression.com":"community","acureforboredom.com":"community","acurefortheusa.com":"community","acureforpoverty.com":"community","universemodel.ai":"science","chronomath.ai":"science","hmrfamily.life":"science","hmr.family":"science"};
    var GATE_SITE_DECKS = {"dogs":["paw","bone","collar","dog","ball","house","bowl","leash","tag","fence","heart","people"],"careers":["bag","resume","chat","calendar","check","target","compass","chart","people","clock","link","lamp"],"parents":["house","robot","phone","book","chat","keyboard","help","people","heart","lamp","mic","gift"],"story":["door","key","castle","dragon","moon","mountain","crown","feather","star","compass","book","planet"],"art":["palette","brush","camera","feather","music","spark","cube","kite","star","flower","lamp","window"],"fun":["controller","dice","trophy","kite","puzzle","ball","flag","star","spark","cube","bolt","music"],"calm":["leaf","sun","moon","flower","wave","cup","cloud","heart","shield","lamp","people","book"],"science":["flask","planet","gear","globe","chart","cube","bolt","compass","target","leaf","wave","fingerprint"],"work":["calendar","clock","check","bag","chart","keyboard","gear","target","link","resume","tools","window"],"ai":["robot","keyboard","chat","mic","bolt","gear","target","link","window","tools","flask","fingerprint"],"finance":["coin","chart","shield","check","resume","bag","target","clock","gift","calendar","people","key"],"food":["cup","bowl","leaf","flask","gear","sun","clock","recycle","flower","cloud","gift","tag"],"community":["people","chat","mic","globe","house","heart","flag","gift","link","shield","recycle","door"],"howto":["book","help","lamp","puzzle","tools","check","target","compass","window","spark","calendar","gear"]};
    var GATE_SITE_INK = {"dogs":"174,83,41","careers":"29,78,216","parents":"162,28,84","story":"109,40,217","art":"163,39,114","fun":"8,116,139","calm":"15,118,110","science":"67,56,202","work":"51,65,85","ai":"29,78,166","finance":"111,77,32","food":"136,67,31","community":"19,103,77","howto":"51,87,130"};
    var GATE_ICON_PATHS = {"paw":"M5 14Q8 10 12 14Q16 10 19 14Q22 21 14 19Q12 18 10 19Q2 21 5 14ZM5 11a2 2 0 1 0 0-4a2 2 0 1 0 0 4ZM10 8a2 2 0 1 0 0-4a2 2 0 1 0 0 4ZM15 8a2 2 0 1 0 0-4a2 2 0 1 0 0 4ZM20 11a2 2 0 1 0 0-4a2 2 0 1 0 0 4Z","bone":"M7 8L17 16Q20 13 22 16Q23 19 20 19Q20 23 17 21Q15 20 16 18L7 11Q4 13 2 10Q1 7 4 7Q4 3 7 4Q10 6 7 8Z","collar":"M4 9Q12 5 20 9L21 14Q12 18 3 14ZM10 9H14V14H10ZM12 14V19M10 19H14","dog":"M6 7L3 4L2 13L6 12M18 7L21 4L22 13L18 12M6 7Q12 3 18 7V13Q18 21 12 21Q6 21 6 13ZM9 11h.2M15 11h.2M10 15h4l-2 2z","ball":"M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0ZM5 6Q12 9 12 12T19 18M6 19Q9 12 12 12T18 5","house":"M2 11L12 3L22 11M5 10V21H19V10M10 21V15H14V21","bowl":"M3 14H21L18 20H6ZM7 8V11M12 5V10M17 8V11","leash":"M6 4Q2 4 2 8Q2 12 6 12Q10 12 10 8Q10 4 6 4ZM9 10Q16 14 16 18V20H21V17H18","tag":"M3 3H11L21 13L13 21L3 11ZM7 7h.1","fence":"M4 21V8L7 4L10 8V21M14 21V8L17 4L20 8V21M2 12H22M2 17H22","heart":"M12 20L4 12Q0 7 5 4Q9 2 12 7Q15 2 19 4Q24 7 20 12Z","bag":"M3 9H21V21H3ZM8 9V5H16V9M3 13L12 16L21 13M11 13H13V16H11Z","resume":"M5 3H16L20 7V21H5ZM15 3V8H20M8 12H17M8 16H17","chat":"M3 4H21V16H10L5 21V16H3ZM7 9H17M7 12H14","calendar":"M3 5H21V21H3ZM7 2V8M17 2V8M3 10H21M7 14H10M14 14H17M7 17H10","check":"M20 10V21H3V4H16M7 11L11 15L21 5","target":"M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0ZM17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0ZM12 12h.1","compass":"M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0ZM16 7L14 14L7 17L10 10Z","lamp":"M4 14L8 4H16L20 14ZM12 14V21M7 21H17","keyboard":"M2 6H22V18H2ZM6 10H7M10 10H11M14 10H15M18 10H19M6 14H7M10 14H16M18 14H19","book":"M12 7Q8 3 2 4V18Q8 17 12 21Q16 17 22 18V4Q16 3 12 7ZM12 7V21","robot":"M4 8H20V20H4ZM12 8V4M10 4H14M8 12h.1M16 12h.1M9 16H15M2 10V16M22 10V16","phone":"M7 2H17V22H7ZM10 5H14M11 18H13","people":"M15 6a3 3 0 1 0-6 0a3 3 0 1 0 6 0ZM5 21V17Q6 12 12 12Q18 12 19 17V21ZM6 5a2 2 0 1 0-4 0a2 2 0 1 0 4 0ZM22 5a2 2 0 1 0-4 0a2 2 0 1 0 4 0Z","help":"M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0ZM9 8Q10 5 14 7Q17 9 12 13V15M12 18h.1","key":"M13 8a5 5 0 1 0-10 0a5 5 0 1 0 10 0ZM11 12L21 22M16 17L19 14M19 20L22 17","door":"M4 22H21M6 22V3H17V22M13 12h.1","castle":"M3 21V8H7V4H10V8H14V4H17V8H21V21ZM9 21V15Q12 11 15 15V21","moon":"M17 3Q7 3 4 12Q4 21 13 21Q19 21 21 15Q12 18 11 10Q11 5 17 3Z","dragon":"M3 20Q4 11 11 11L8 5L14 8L20 4L19 9L22 12L17 15L12 14Q9 17 12 21ZM16 11h.1","mountain":"M2 20L9 6L13 13L17 5L22 20ZM7 10L9 12L11 10M15 9L17 11L19 9","crown":"M3 7L8 12L12 4L16 12L21 7L19 19H5ZM6 16H18","feather":"M3 21L17 7M7 17Q4 8 12 4Q17 1 21 3Q23 10 16 16Q12 19 7 17ZM11 13L10 8M15 10H20","star":"M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z","planet":"M18 12a6 6 0 1 1-12 0a6 6 0 1 1 12 0ZM3 17Q-1 13 10 9Q21 5 22 10Q22 13 14 16Q6 20 3 17Z","palette":"M21 11Q21 20 15 17Q12 16 12 20Q3 21 3 12Q3 3 12 3Q21 3 21 11ZM8 7h.1M14 7h.1M17 11h.1M7 13h.1","brush":"M4 20Q2 17 7 15L10 15L20 3L22 5L12 17Q11 22 4 20Z","camera":"M3 7H8L10 4H16L18 7H21V20H3ZM16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0Z","music":"M8 18V5L20 3V16M8 9L20 7M8 18c0 4-6 4-6 1c0-3 6-4 6-1ZM20 16c0 4-6 4-6 1c0-3 6-4 6-1Z","spark":"M12 2Q12 12 22 12Q12 12 12 22Q12 12 2 12Q12 12 12 2Z","cube":"M12 2L22 7V17L12 22L2 17V7ZM2 7L12 12L22 7M12 12V22","controller":"M5 8H19Q22 8 22 17Q22 21 18 19L15 16H9L6 19Q2 21 2 17Q2 8 5 8ZM5 12H10M7.5 9.5V14.5M15 12h.1M18 14h.1","dice":"M4 4H20V20H4ZM8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1","trophy":"M7 4H17V12Q17 16 12 16Q7 16 7 12ZM7 6H3V9Q3 13 7 13M17 6H21V9Q21 13 17 13M12 16V21M7 21H17","kite":"M12 3L20 11L12 20L4 11ZM12 3V20Q9 23 7 21M4 11H20","puzzle":"M3 3H10Q8 8 12 8Q16 8 14 3H21V10Q16 8 16 12Q16 16 21 14V21H14Q16 16 12 16Q8 16 10 21H3V14Q8 16 8 12Q8 8 3 10Z","flag":"M5 22V3M5 4H20L16 9L20 14H5","sun":"M17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0ZM12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4","leaf":"M3 20L16 7M7 17Q2 12 7 7Q12 2 21 3Q21 13 17 17Q12 22 7 17Z","flower":"M12 8Q9 2 12 2Q15 2 12 8Q18 3 20 7Q22 10 15 11Q22 13 20 17Q18 21 13 16Q14 22 12 22Q10 22 11 16Q6 21 4 17Q2 13 9 11Q2 10 4 7Q6 3 12 8Z","wave":"M2 8Q6 4 10 8T18 8T22 8M2 12Q6 8 10 12T18 12T22 12M2 16Q6 12 10 16T18 16T22 16","cup":"M4 7H17V16Q17 21 10 21Q4 21 4 16ZM17 9H20Q24 9 21 14Q20 16 17 16M8 4L9 2M13 4L14 2","cloud":"M5 18Q1 18 1 14Q1 10 6 10Q7 5 12 5Q17 5 18 10Q23 10 23 14Q23 18 19 18Z","shield":"M12 2L21 6V12Q21 18 12 22Q3 18 3 12V6ZM7 12L10 15L17 8","mic":"M9 5Q9 2 12 2Q15 2 15 5V12Q15 15 12 15Q9 15 9 12ZM5 10V12Q5 19 12 19Q19 19 19 12V10M12 19V22M9 22H15","coin":"M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0ZM15 8H11Q8 8 8 10Q8 12 11 12H13Q16 12 16 14Q16 16 13 16H9M12 5V19","chart":"M3 3V21H22M6 16L11 11L15 14L21 7M17 7H21V11","gear":"M10 2H14L15 6L18 7L21 6L23 10L20 13L20 16L21 19L17 21L14 19H10L7 21L3 19L4 16V13L1 10L3 6L6 7L9 6ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0Z","globe":"M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0ZM16 12a4 9 0 1 1-8 0a4 9 0 1 1 8 0ZM3 12H21M5 7H19M5 17H19","link":"M10 15L14 11M9 16L7 18Q4 21 2 18Q0 16 3 13L7 9Q10 6 13 9M11 15Q14 18 17 15L21 11Q24 8 22 6Q20 3 17 6L15 8","clock":"M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0ZM12 6V12L16 15","tools":"M4 20L14 10L17 13L7 23ZM12 7L17 2L22 7L17 12Z","bolt":"M14 2L4 14H11L10 22L20 10H13Z","flask":"M9 3H15M10 3V10L4 19Q3 22 7 22H17Q21 22 20 19L14 10V3M7 16H17","recycle":"M10 3L13 2L16 7L19 5V10H14M21 12L23 15L20 20H15V23L11 19L15 15V18M9 20H4L2 16L5 11L2 9H8V15","gift":"M3 9H21V13H3ZM5 13H19V22H5ZM12 9V22M12 9Q5 9 5 5Q5 1 9 4ZM12 9Q19 9 19 5Q19 1 15 4Z","fingerprint":"M4 11a8 8 0 0 1 16 0M7 13V11a5 5 0 0 1 10 0v5M10 19v-8a2 2 0 0 1 4 0v8M4 15v4M7 17v5M17 19l1 3M20 14v4","window":"M2 4H22V21H2ZM2 9H22M5 6h.1M8 6h.1M7 14L5 16L7 18M17 14L19 16L17 18M13 13L11 19"};
    function gateDeck(host) {
      host = host.toLowerCase().replace(/^www\./, '');
      var theme = Object.prototype.hasOwnProperty.call(GATE_HOST_THEMES, host) ? GATE_HOST_THEMES[host] : '';
      if (!theme) {
        if (/dog|pup|canine|pet/.test(host)) theme = 'dogs';
        else if (/career|recruit|hiring|talent/.test(host)) theme = 'careers';
        else if (/story|dragon|book|novel/.test(host)) theme = 'story';
        else if (/play|game|funsie|smash/.test(host)) theme = 'fun';
        else if (/kids|senior|parents|grand/.test(host)) theme = 'parents';
        else if (/art|design|craft|paint/.test(host)) theme = 'art';
        else if (/physics|science|math|universe/.test(host)) theme = 'science';
        else if (/ai|prompt|code|agent/.test(host)) theme = 'ai';
        else if (/job|dash|work|time/.test(host)) theme = 'work';
        else if (/sleep|rest|quiet|calm/.test(host)) theme = 'calm';
        else theme = 'community';
      }
      if (theme === 'glass') return { theme: theme, icons: GLI.slice(), ink: '' };
      // Keep the lead motif first and arrange the rest deterministically per hostname.
      var deck = GATE_SITE_DECKS[theme].slice(), seed = 2166136261;
      for (var n = 0; n < host.length; n++) seed = Math.imul(seed ^ host.charCodeAt(n), 16777619) >>> 0;
      for (var k = deck.length - 1; k > 1; k--) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        var m = 1 + seed % k, tmp = deck[k]; deck[k] = deck[m]; deck[m] = tmp;
      }
      return { theme: theme, icons: deck, ink: GATE_SITE_INK[theme] };
    }
    var SITE_GLASS = gateDeck(here), ICON_CACHE = Object.create(null);
    function siteGlassIcon(c, kind, s, rgb, nt) {
      var p = ICON_CACHE[kind] || (ICON_CACHE[kind] = new Path2D(GATE_ICON_PATHS[kind]));
      c.save(); c.scale(s / 13, s / 13); c.translate(-12, -12);
      c.fillStyle = 'rgba(' + rgb + ',.09)'; c.strokeStyle = nt ? 'rgba(240,249,255,.95)' : 'rgb(' + rgb + ')';
      c.lineWidth = 1.65; c.fill(p); c.stroke(p); c.restore();
    }
    function drawGlass(c, i, r, now) {
      if (r < 6) return; var ready = SITE_GLASS.ink && typeof Path2D === 'function', icons = ready ? SITE_GLASS.icons : GLI, kind = icons[i % icons.length], rgb = ready ? SITE_GLASS.ink : GLC[kind], R = r * 0.92, cy = -r + Math.sin(now / 1400 + i) * 3, nt = DARK();
      c.save();
      c.fillStyle = nt ? 'rgba(0,0,0,.25)' : 'rgba(15,23,42,.07)'; c.beginPath(); c.ellipse(0, -2, R * 0.75, R * 0.12, 0, 0, 6.283); c.fill();
      var g1 = c.createRadialGradient(-R * 0.35, cy - R * 0.45, R * 0.1, 0, cy, R); g1.addColorStop(0, nt ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.55)'); g1.addColorStop(0.6, 'rgba(255,255,255,' + (nt ? 0.03 : 0.06) + ')'); g1.addColorStop(0.92, nt ? 'rgba(148,163,184,.12)' : 'rgba(148,163,184,.14)'); g1.addColorStop(1, nt ? 'rgba(203,213,225,.3)' : 'rgba(100,116,139,.28)');
      c.fillStyle = g1; c.beginPath(); c.arc(0, cy, R, 0, 6.283); c.fill();
      c.lineWidth = 1.2; c.strokeStyle = nt ? 'rgba(226,232,240,.4)' : 'rgba(100,116,139,.4)'; c.stroke(); c.save(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.5; c.beginPath(); c.arc(0, cy, R - 4, Math.PI * 0.15, Math.PI * 0.55); c.stroke(); c.restore(); c.lineWidth = 2; c.strokeStyle = nt ? 'rgba(255,255,255,.35)' : 'rgba(255,255,255,.95)'; c.beginPath(); c.arc(0, cy, R - 2, Math.PI * 1.05, Math.PI * 1.75); c.stroke();
      c.beginPath(); c.arc(0, cy, R, 0, 6.283); c.clip();
      c.translate(0, cy); var col = 'rgb(' + rgb + ')', s = R * 0.55; c.strokeStyle = col; c.fillStyle = 'rgba(' + rgb + ',.16)'; c.lineWidth = Math.max(1.4, R / 26); c.lineCap = 'round'; c.lineJoin = 'round'; var t = now / 1000 + i;
      if (ready) siteGlassIcon(c, kind, s * 1.23, rgb, nt);
      else if (GLD[kind]) GLD[kind](c, s * 1.12, t, function (al) { return 'rgba(' + rgb + ',' + al + ')'; }, nt);
      else if (kind === 'heart') { var b = 1 + 0.06 * Math.max(0, Math.sin(t * 7)); c.save(); c.scale(b, b); c.beginPath(); c.moveTo(0, s * 0.75); c.bezierCurveTo(-s * 1.1, 0, -s * 0.7, -s * 0.85, 0, -s * 0.35); c.bezierCurveTo(s * 0.7, -s * 0.85, s * 1.1, 0, 0, s * 0.75); c.fill(); c.stroke(); c.restore(); }
      else if (kind === 'brain') { [-1, 1].forEach(function (sd) { c.beginPath(); c.ellipse(sd * s * 0.42, 0, s * 0.45, s * 0.62, 0, 0, 6.283); c.fill(); c.stroke(); for (var q = 0; q < 3; q++) { c.beginPath(); c.moveTo(sd * s * 0.1, -s * 0.35 + q * s * 0.3); c.quadraticCurveTo(sd * s * 0.5, -s * 0.5 + q * s * 0.3, sd * s * 0.75, -s * 0.2 + q * s * 0.3); c.stroke(); } }); }
      else if (kind === 'lungs') { c.beginPath(); c.moveTo(0, -s * 0.9); c.lineTo(0, -s * 0.2); c.moveTo(0, -s * 0.2); c.lineTo(-s * 0.3, s * 0.05); c.moveTo(0, -s * 0.2); c.lineTo(s * 0.3, s * 0.05); c.stroke(); var br = 1 + 0.05 * Math.sin(t * 2); [-1, 1].forEach(function (sd) { c.beginPath(); c.ellipse(sd * s * 0.5, s * 0.15, s * 0.38 * br, s * 0.7 * br, sd * 0.15, 0, 6.283); c.fill(); c.stroke(); }); }
      else if (kind === 'eye') { c.beginPath(); c.moveTo(-s, 0); c.quadraticCurveTo(0, -s * 0.8, s, 0); c.quadraticCurveTo(0, s * 0.8, -s, 0); c.closePath(); c.fill(); c.stroke(); var lk = Math.sin(t * 0.8) * s * 0.2; c.beginPath(); c.arc(lk, 0, s * 0.38, 0, 6.283); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(lk, 0, s * 0.16, 0, 6.283); c.fill(); }
      else if (kind === 'dna') { for (var k = 0; k <= 16; k++) { var y = -s + k * s / 8, a = t * 2 + k * 0.5, x1 = Math.sin(a) * s * 0.5, x2 = -x1; c.globalAlpha = 0.5 + 0.5 * Math.cos(a) * 0.5 + 0.25; if (k % 2 === 0) { c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke(); } c.globalAlpha = 1; dot(c, x1, y, s * 0.07, col); dot(c, x2, y, s * 0.07, 'rgba(' + rgb + ',.5)'); } }
      else if (kind === 'cell') { c.beginPath(); for (var a2 = 0; a2 <= 6.3; a2 += 0.3) { var rr = s * (0.95 + 0.05 * Math.sin(a2 * 5 + t)); c.lineTo(Math.cos(a2) * rr, Math.sin(a2) * rr); } c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(s * 0.15, -s * 0.1, s * 0.3, 0, 6.283); c.stroke(); dot(c, s * 0.15, -s * 0.1, s * 0.1, col); [[-0.5, 0.35], [-0.35, -0.5], [0.55, 0.45]].forEach(function (p) { c.beginPath(); c.ellipse(p[0] * s, p[1] * s, s * 0.17, s * 0.08, p[0] + t * 0.3, 0, 6.283); c.stroke(); }); }
      else if (kind === 'leaf') { c.save(); c.rotate(-0.5 + Math.sin(t) * 0.05); c.beginPath(); c.moveTo(0, s); c.quadraticCurveTo(-s * 0.95, 0, 0, -s); c.quadraticCurveTo(s * 0.95, 0, 0, s); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0, s * 1.1); c.lineTo(0, -s * 0.85); for (var v = -0.5; v < 0.8; v += 0.35) { c.moveTo(0, v * s); c.lineTo(-s * 0.4, (v - 0.3) * s); c.moveTo(0, v * s); c.lineTo(s * 0.4, (v - 0.3) * s); } c.stroke(); c.restore(); }
      else if (kind === 'tree') { c.beginPath(); c.moveTo(0, s); c.lineTo(0, -s * 0.1); c.moveTo(0, s * 0.2); c.lineTo(-s * 0.45, -s * 0.35); c.moveTo(0, s * 0.05); c.lineTo(s * 0.45, -s * 0.4); c.stroke(); [[0, -0.6, 0.42], [-0.5, -0.4, 0.3], [0.5, -0.45, 0.3]].forEach(function (p) { c.beginPath(); c.arc(p[0] * s, p[1] * s, p[2] * s, 0, 6.283); c.fill(); c.stroke(); }); c.beginPath(); c.moveTo(-s * 0.7, s); c.lineTo(s * 0.7, s); c.stroke(); }
      else if (kind === 'galaxy') { for (var arm = 0; arm < 2; arm++) for (var k2 = 0; k2 < 40; k2++) { var a3 = k2 * 0.18 + arm * Math.PI + t * 0.4, rr2 = k2 / 40 * s; dot(c, Math.cos(a3) * rr2, Math.sin(a3) * rr2 * 0.65, Math.max(1.2, s * 0.09 * (1 - k2 / 55)), 'rgba(' + rgb + ',' + (1 - k2 / 50) + ')'); } dot(c, 0, 0, s * 0.14, '#fff'); }
      else if (kind === 'planet') { c.beginPath(); c.arc(0, 0, s * 0.6, 0, 6.283); c.fill(); c.stroke(); c.save(); c.rotate(-0.35); c.beginPath(); c.ellipse(0, 0, s, s * 0.28, 0, 0, Math.PI); c.stroke(); c.restore(); c.beginPath(); c.moveTo(-s * 0.55, -s * 0.15); c.quadraticCurveTo(0, -s * 0.05, s * 0.55, -s * 0.2); c.stroke(); var mo = t * 0.9; dot(c, Math.cos(mo) * s * 0.95, Math.sin(mo) * s * 0.5, s * 0.08, col); }
      else if (kind === 'atom') { for (var o = 0; o < 3; o++) { c.save(); c.rotate(o * Math.PI / 3); c.beginPath(); c.ellipse(0, 0, s, s * 0.35, 0, 0, 6.283); c.stroke(); var ea = t * 2 + o * 2; dot(c, Math.cos(ea) * s, Math.sin(ea) * s * 0.35, s * 0.08, col); c.restore(); } dot(c, 0, 0, s * 0.15, col); }
      else { c.save(); c.rotate(t * 0.2); c.beginPath(); for (var p2 = 0; p2 < 10; p2++) { var rr3 = p2 % 2 ? s * 0.42 : s, a4 = p2 / 10 * 6.283 - Math.PI / 2; c.lineTo(Math.cos(a4) * rr3, Math.sin(a4) * rr3); } c.closePath(); c.fill(); c.stroke(); c.restore(); }
      c.restore();
      var hl = c.createLinearGradient(0, cy - R, 0, cy - R * 0.3); hl.addColorStop(0, nt ? 'rgba(255,255,255,.35)' : 'rgba(255,255,255,.9)'); hl.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = hl; c.beginPath(); c.ellipse(-R * 0.2, cy - R * 0.58, R * 0.55, R * 0.28, -0.25, 0, 6.283); c.fill();
    }
    // ---- v24: Skyline, the clean default: quiet modern buildings in slate and blue, drawn with thin lines
    function drawPro(c, i, r, now) {
      var v = (i * 7 + 3) % 5, nt = DARK(), line = nt ? 'rgba(203,213,225,.9)' : '#475569', glass = c.createLinearGradient(-r, -2 * r, r, 0);
      glass.addColorStop(0, nt ? '#1e293b' : '#f1f5f9'); glass.addColorStop(1, nt ? '#334155' : '#dbe4ef');
      var lit = function (x, y, w, h, k) { if (!nt) return; if (srnd(i, k) < 0.45) { c.fillStyle = 'rgba(253,230,138,.55)'; c.fillRect(x, y, w, h); } };
      c.lineWidth = 1.3; c.strokeStyle = line; c.lineJoin = 'miter';
      function tower(x, w, h, step, k0) { c.fillStyle = glass; c.fillRect(x, -h, w, h); c.strokeRect(x, -h, w, h); c.strokeStyle = nt ? 'rgba(148,163,184,.35)' : 'rgba(71,85,105,.22)'; c.lineWidth = 0.8; for (var y = -h + step; y < -2; y += step) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke(); } for (var xx = x + w / 4; xx < x + w - 1; xx += w / 4) { c.beginPath(); c.moveTo(xx, -h); c.lineTo(xx, 0); c.stroke(); } var k = k0; for (var y2 = -h + 3; y2 < -step; y2 += step) for (var x2 = x + 2; x2 < x + w - 3; x2 += w / 4) lit(x2, y2, w / 4 - 3, step - 4, k++); c.strokeStyle = line; c.lineWidth = 1.3; c.strokeRect(x, -h, w, h); }
      if (v === 0) { tower(-r * 0.42, r * 0.84, r * 1.95, 9, 1); c.beginPath(); c.moveTo(0, -r * 1.95); c.lineTo(0, -r * 2.15); c.stroke(); }
      else if (v === 1) { tower(-r * 0.55, r * 1.1, r * 1.15, 9, 1); tower(-r * 0.4, r * 0.8, r * 1.6, 9, 40); tower(-r * 0.25, r * 0.5, r * 1.95, 9, 80); }
      else if (v === 2) { c.fillStyle = glass; c.beginPath(); c.moveTo(-r * 0.5, 0); c.lineTo(-r * 0.3, -r * 2); c.lineTo(r * 0.3, -r * 2); c.lineTo(r * 0.5, 0); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = nt ? 'rgba(148,163,184,.35)' : 'rgba(71,85,105,.22)'; c.lineWidth = 0.8; for (var f = 1; f < 18; f++) { var yy = -r * 2 * f / 18, hw = r * 0.5 - (r * 0.2) * f / 18; c.beginPath(); c.moveTo(-hw, yy); c.lineTo(hw, yy); c.stroke(); } c.beginPath(); c.moveTo(-r * 0.4, 0); c.quadraticCurveTo(0, -r, r * 0.3, -r * 2); c.stroke(); }
      else if (v === 3) { c.fillStyle = glass; c.fillRect(-r * 0.85, -r * 0.75, r * 1.7, r * 0.75); c.strokeRect(-r * 0.85, -r * 0.75, r * 1.7, r * 0.75); c.fillStyle = nt ? '#334155' : '#e2e8f0'; c.beginPath(); c.moveTo(-r * 0.95, -r * 0.75); c.lineTo(0, -r * 1.05); c.lineTo(r * 0.95, -r * 0.75); c.closePath(); c.fill(); c.stroke(); for (var cl = -3; cl <= 3; cl++) { c.beginPath(); c.moveTo(cl * r * 0.22, -r * 0.7); c.lineTo(cl * r * 0.22, -r * 0.08); c.stroke(); } c.beginPath(); c.moveTo(-r * 0.9, -r * 0.06); c.lineTo(r * 0.9, -r * 0.06); c.stroke(); }
      else { tower(-r * 0.36, r * 0.72, r * 1.7, 9, 1); c.fillStyle = glass; c.beginPath(); c.arc(0, -r * 1.7, r * 0.36, Math.PI, 0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0, -r * 2.06); c.lineTo(0, -r * 2.35); c.stroke(); var bl = (Math.sin(now / 600 + i) + 1) / 2; dot(c, 0, -r * 2.35, 2, 'rgba(239,68,68,' + (0.35 + 0.65 * bl) + ')'); }
      c.strokeStyle = nt ? 'rgba(148,163,184,.5)' : 'rgba(100,116,139,.45)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-r * 1.1, 0); c.lineTo(r * 1.1, 0); c.stroke();
    }
    // ---- the worlds
    var OBJC = ['#fca5a5', '#fdba74', '#fde68a', '#86efac', '#93c5fd', '#c4b5fd', '#f9a8d4', '#5eead4'];
    function drawObj(c, w, U, i, k, now) {
      var s = sphereScr(U), r = s.r;
      if (U.smash) { var ts = (now - U.smash) / 1000; if (ts < 4) return; if (ts < 4.8) k *= ease((ts - 4) / 0.8); else U.smash = 0; }
      k *= 0.9;
      if (U.cut) { var tc = (now - U.cut.t) / 1000; if (tc > 5.2) U.cut = null; else {
        var sep = (tc < 0.35 ? tc / 0.35 : tc < 4.4 ? 1 : Math.max(0, 1 - (tc - 4.4) / 0.8)) * r * 0.45, a = U.cut.a, ca = Math.cos(a), sa = Math.sin(a), nx = -sa, ny = ca, L = r * 4;
        [-1, 1].forEach(function (sd) { c.save(); c.beginPath(); c.moveTo(s.x + ca * L, s.y + sa * L); c.lineTo(s.x - ca * L, s.y - sa * L); c.lineTo(s.x - ca * L + nx * sd * L, s.y - sa * L + ny * sd * L); c.lineTo(s.x + ca * L + nx * sd * L, s.y + sa * L + ny * sd * L); c.closePath(); c.clip(); c.translate(nx * sd * sep, ny * sd * sep + sep * 0.25); drawObj0(c, w, U, i, k, now); c.restore(); });
        return; } }
      if (U.regrow) { var tg = (now - U.regrow) / 600; if (tg >= 1) U.regrow = 0; else k *= ease(tg); }
      if (U.keep && U.keep.length) { var sk = sphereScr(U); c.save(); U.keep.forEach(function (L) { clipHalf(c, sk.x, sk.y, L); }); drawObj0(c, w, U, i, k, now); c.restore(); return; }
      drawObj0(c, w, U, i, k, now);
    }
    var OVR = null;
    function drawObjBody(c, w, U, i, r, now) { OVR = { r: r }; drawObj0(c, w, U, i, 1, now); OVR = null; }
    function drawObj0(c, w, U, i, k, now) {
      var s = OVR ? { x: 0, y: -OVR.r, r: OVR.r } : sphereScr(U), r = s.r, ink = INK(); if (k <= 0.01) return;
      c.save(); c.translate(s.x, s.y + r); c.scale(k, k); c.strokeStyle = ink; c.lineWidth = 2; c.lineJoin = 'round'; c.lineCap = 'round';
      var col = OBJC[(i * 3) % OBJC.length];
      if (w === 'glass') { drawGlass(c, i, r, now); }
      else if (w === 'pro') { drawPro(c, i, r, now); }
      else if (w === 'theme') { drawThemeObj(c, i, r, now); }
      else if (w === 'city') {
        c.rotate(U.tilt || 0); drawCityObj(c, U, i, r, now);
      } else if (w === 'city-old') {
        var bw = r * (1.05 + (i % 3) * 0.18), H2 = 2 * r;
        blob(c, col, function () { rr(c, -bw / 2, -H2, bw, H2, 3); });
        var lit = DARK(); for (var yy = -H2 + 8; yy < -14; yy += 12) for (var xx = -bw / 2 + 7; xx < bw / 2 - 6; xx += 11) { c.fillStyle = lit ? ((xx * 7 + yy * 3 + i) % 5 > 1 ? '#fde68a' : '#475569') : '#f8fafc'; c.fillRect(xx, yy, 6, 7); c.strokeRect(xx, yy, 6, 7); }
        blob(c, '#94a3b8', function () { rr(c, -5, -12, 10, 12, 1.5); });
        if (i % 3 === 0) { c.beginPath(); c.moveTo(0, -H2); c.lineTo(0, -H2 - 12); c.stroke(); dot(c, 0, -H2 - 13, 2, '#ef4444'); }
        if (i % 3 === 1) blob(c, '#cbd5e1', function () { rr(c, bw * 0.12, -H2 - 9, 10, 9, 2); });
      } else if (w === 'jungle') {
        tube(c, 1, 7, '#a16207', function () { c.moveTo(0, 0); c.lineTo(0, -r * 1.1); });
        var G = ['#4ade80', '#22c55e', '#86efac'];
        [[-0.55, -1.35, 0.6], [0.55, -1.35, 0.6], [0, -1.55, 0.62]].forEach(function (p, q) { blob(c, G[(q + i) % 3], function () { c.arc(p[0] * r, p[1] * r, p[2] * r, 0, 6.283); }); });
        c.strokeStyle = '#15803d'; c.beginPath(); c.moveTo(-r * 0.7, -r * 1.2); c.quadraticCurveTo(-r * 0.8, -r * 0.6, -r * 0.65, -r * 0.3 + Math.sin(now / 700 + i) * 3); c.stroke(); c.strokeStyle = ink;
        if (i % 2) { dot(c, r * 0.3, -r * 1.4, 3.2, '#f472b6'); dot(c, -r * 0.2, -r * 1.7, 2.6, '#facc15'); } else { dot(c, r * 0.45, -r * 1.25, 3.2, '#f97316'); }
      } else if (w === 'space') { drawPlanet(c, i, r, now);
      } else if (w === 'space-old') {
        var pc = OBJC[(i * 5) % OBJC.length];
        blob(c, pc, function () { c.arc(0, -r, r * 0.92, 0, 6.283); });
        c.fillStyle = 'rgba(15,23,42,.12)'; [[-0.3, -1.25, 0.18], [0.35, -0.8, 0.13], [0.1, -1.45, 0.09]].forEach(function (p) { c.beginPath(); c.arc(p[0] * r, p[1] * r, p[2] * r, 0, 6.283); c.fill(); });
        if (i % 3 === 0) { c.strokeStyle = '#fde68a'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, -r, r * 1.35, r * 0.3, -0.3, 0.1, Math.PI - 0.1); c.stroke(); c.strokeStyle = ink; }
        if (i % 4 === 1) { var ma = now / 1200 + i; blob(c, '#e2e8f0', function () { c.arc(Math.cos(ma) * r * 1.25, -r + Math.sin(ma) * r * 0.5, r * 0.16, 0, 6.283); }); }
      } else if (w === 'cave') { drawTreasure(c, i, r, now);
      } else if (w === 'cave-old') {
        blob(c, '#a8a29e', function () { c.moveTo(-r * 0.9, 0); c.quadraticCurveTo(-r, -r * 0.9, -r * 0.4, -r * 0.95); c.lineTo(r * 0.5, -r * 0.95); c.quadraticCurveTo(r, -r * 0.8, r * 0.9, 0); c.closePath(); });
        if (i % 3 === 0) { blob(c, '#b45309', function () { rr(c, -r * 0.6, -r * 1.65, r * 1.2, r * 0.72, 3); }); blob(c, '#d97706', function () { c.moveTo(-r * 0.62, -r * 1.65); c.quadraticCurveTo(0, -r * 2.05, r * 0.62, -r * 1.65); c.closePath(); }); blob(c, '#facc15', function () { rr(c, -4, -r * 1.55, 8, 9, 2); }); for (var cn = 0; cn < 4; cn++) dot(c, -r * 0.4 + cn * r * 0.27, -r * 2.02 + Math.sin(now / 300 + cn) * 1.5, 3, '#fde047'); }
        else { var gc = i % 3 === 1 ? ['#a78bfa', '#c4b5fd'] : ['#22d3ee', '#a5f3fc']; [[-0.35, 0.55], [0.3, 0.7], [0, 1.05]].forEach(function (p) { blob(c, gc[0], function () { c.moveTo(p[0] * r - 7, -r * 0.95); c.lineTo(p[0] * r - 7, -r * 0.95 - p[1] * r * 0.8); c.lineTo(p[0] * r, -r * 0.95 - p[1] * r); c.lineTo(p[0] * r + 7, -r * 0.95 - p[1] * r * 0.8); c.lineTo(p[0] * r + 7, -r * 0.95); c.closePath(); }); }); var gl = 0.3 + 0.3 * Math.sin(now / 400 + i); var gg = c.createRadialGradient(0, -r * 1.5, 0, 0, -r * 1.5, r); gg.addColorStop(0, 'rgba(255,255,255,' + gl.toFixed(2) + ')'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.beginPath(); c.arc(0, -r * 1.5, r, 0, 6.283); c.fill(); }
      }
      c.restore();
    }
    function drawEnv(c, w, k, now, W, H) {
      if (k <= 0.01) return; var ink = INK();
      c.save(); c.globalAlpha = Math.min(1, k);
      if (w === 'jungle') drawMonkeys(c, now, W, k);
      if (w === 'jungle') { for (var x = -10; x < W + 20; x += 34) { c.strokeStyle = '#15803d'; c.lineWidth = 2; var len = 30 + (x * 7 % 50); c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + 6 + Math.sin(now / 900 + x) * 4, len / 2, x, len * k); c.stroke(); c.fillStyle = '#4ade80'; c.strokeStyle = ink; c.lineWidth = 1.2; c.beginPath(); c.ellipse(x + 4, len * k, 5, 2.6, 0.5, 0, 6.283); c.fill(); c.stroke(); } }
      if (w === 'cave') drawCaveTop(c, now, W, k);
      if (w === 'space') drawSky(c, now, W, H);
      if (w === 'space-old') { var sh2 = (now / 2400) % 3; if (sh2 < 0.4) { var sx = W * (0.2 + sh2 * 1.6), sy = H * 0.15 + sh2 * 140; c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx - 60, sy - 24); c.stroke(); } }
      if (w === 'kart') {
        var pts = []; for (var q = 0; q < 400; q++) { var pt = trackPt(q / 400, 0); if (!pt.hidden) pts.push(pt); }
        function path(off) { c.beginPath(); pts.forEach(function (p, n) { var nx = -Math.sin(p.ang), ny = Math.cos(p.ang), x3 = p.x - nx * off, y3 = p.y - ny * off; if (n) c.lineTo(x3, y3); else c.moveTo(x3, y3); }); }
        c.lineJoin = 'round'; c.lineCap = 'butt'; path(0); c.strokeStyle = ink; c.lineWidth = 50 * k; c.stroke(); c.strokeStyle = DARK() ? '#334155' : '#e2e8f0'; c.lineWidth = 46 * k; c.stroke();
        [-23, 23].forEach(function (o) { path(o * k); c.strokeStyle = '#fff'; c.lineWidth = 4; c.setLineDash([]); c.stroke(); c.strokeStyle = '#ef4444'; c.setLineDash([10, 10]); c.stroke(); });
        path(0); c.setLineDash([12, 12]); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke(); c.setLineDash([]);
        var p0 = trackPt(0.03, 0); for (var cy = -3; cy < 3; cy++) for (var cx = 0; cx < 2; cx++) { c.fillStyle = (cy + cx) % 2 ? '#0f172a' : '#fff'; c.fillRect(p0.x + cx * 7.5, p0.y + cy * 7.5, 7.5, 7.5); }
      }
      c.restore();
    }
    function drawWorld(c, now) {
      var W = innerWidth, H = innerHeight;
      [worldFrom, WORLD].forEach(function (w, n) { if (w === 'tens' || (n === 0 && w === WORLD)) return; var k = objF(w, now); drawEnv(c, w, k, now, W, H); if (w !== 'kart') units.forEach(function (U, i) { drawObj(c, w, U, i, k, now); drawGraf(c, U, k); }); });
      if (WORLD === 'tens') units.forEach(function (U) { drawGraf(c, U, 1); });
      drawFalling(c, now);
    }
    function drawWater(c, now, W, H) {
      var on = sprinkleT && now - sprinkleT < 3600;
      if (on) sprinkHeads().forEach(function (hx, i) { var sweep = Math.sin(now / 420 + i * 1.7) * 0.95; c.save(); c.translate(hx, 10); c.fillStyle = '#94a3b8'; c.strokeStyle = INK(); c.lineWidth = 1.5; c.fillRect(-2, -10, 4, 10); c.rotate(-sweep); c.beginPath(); c.ellipse(0, 3, 7, 4, 0, 0, 6.283); c.fill(); c.stroke(); c.fillStyle = '#475569'; c.fillRect(-2, 3, 4, 5); c.restore(); });
      if (drops.length) {
        c.lineCap = 'round'; c.strokeStyle = 'rgba(37,99,235,.8)';
        for (var i = 0; i < drops.length; i++) { var d = drops[i], sp = Math.hypot(d.vx, d.vy) || 1, L = Math.min(9, sp * 0.012) + 0.5; c.lineWidth = d.r * 1.7; c.beginPath(); c.moveTo(d.x, d.y); c.lineTo(d.x - d.vx / sp * L, d.y - d.vy / sp * L); c.stroke(); }
        c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); for (var j = 0; j < drops.length; j += 2) { var d2 = drops[j]; c.moveTo(d2.x, d2.y); c.arc(d2.x - 0.4, d2.y - 0.4, d2.r * 0.35, 0, 6.283); } c.fill();
      }
      if (waveT && now - waveT < 1500) {
        var tw = (now - waveT) / 1500, front = (waveDir > 0 ? -0.25 + tw * 1.5 : 1.25 - tw * 1.5) * W, body = W * 0.55, back = front - waveDir * body;
        var gw2 = c.createLinearGradient(back, 0, front, 0); gw2.addColorStop(0, 'rgba(59,130,246,0)'); gw2.addColorStop(0.55, 'rgba(59,130,246,.30)'); gw2.addColorStop(0.92, 'rgba(147,197,253,.55)'); gw2.addColorStop(1, 'rgba(255,255,255,.75)');
        c.fillStyle = gw2; c.beginPath(); c.moveTo(back, H);
        for (var yy = H; yy >= -10; yy -= 14) c.lineTo(front + Math.sin(yy / 34 + now / 110) * 16 * waveDir + Math.sin(yy / 90 - now / 300) * 10, yy);
        c.lineTo(back, -10); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 4; c.beginPath();
        for (var y2 = H; y2 >= -10; y2 -= 14) { var fxp = front + Math.sin(y2 / 34 + now / 110) * 16 * waveDir + Math.sin(y2 / 90 - now / 300) * 10; if (y2 === H) c.moveTo(fxp, y2); else c.lineTo(fxp, y2); } c.stroke();
      }
    }
    function drawFx(c, now, W, H) {
      if (DARK()) {
        STARS.forEach(function (s) { var tw = 0.45 + 0.55 * Math.abs(Math.sin(now / 900 + s[2])); c.fillStyle = 'rgba(255,255,255,' + (tw * 0.8).toFixed(2) + ')'; c.beginPath(); c.arc(s[0] * W, s[1] * H, s[3], 0, 6.283); c.fill(); });
        if (NIGHT) for (var ff = 0; ff < 16; ff++) { var fxp = W * (0.5 + 0.45 * Math.sin(now / (3100 + ff * 170) + ff * 2.1)), fyp = H * (0.5 + 0.4 * Math.sin(now / (2300 + ff * 230) + ff)), gl = 0.4 + 0.6 * Math.abs(Math.sin(now / 400 + ff)); var gf = c.createRadialGradient(fxp, fyp, 0, fxp, fyp, 10); gf.addColorStop(0, 'rgba(253,224,71,' + gl.toFixed(2) + ')'); gf.addColorStop(1, 'rgba(253,224,71,0)'); c.fillStyle = gf; c.beginPath(); c.arc(fxp, fyp, 10, 0, 6.283); c.fill(); }
      }
      if (FREEZE && WORLD === 'tens') {
        var fo = FREEZE > 1e14 ? 1 : Math.min(1, (FREEZE - now) / 1000, (now - (FREEZE - 12000)) / 400);
        units.forEach(function (U) { if (!U.rig.visible) return; var s = sphereScr(U); var gi = c.createRadialGradient(s.x - s.r * 0.3, s.y - s.r * 0.3, s.r * 0.1, s.x, s.y, s.r); gi.addColorStop(0, 'rgba(240,249,255,' + (0.35 * fo).toFixed(2) + ')'); gi.addColorStop(0.75, 'rgba(186,230,253,' + (0.3 * fo).toFixed(2) + ')'); gi.addColorStop(1, 'rgba(125,211,252,' + (0.55 * fo).toFixed(2) + ')'); c.fillStyle = gi; c.beginPath(); c.arc(s.x, s.y, s.r, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(255,255,255,' + (0.9 * fo).toFixed(2) + ')'; c.lineWidth = 2; c.stroke(); });
      }
      units.forEach(function (U) { if (U.snow > 0.03 && U.rig.visible) { var s = sphereScr(U); c.fillStyle = '#fff'; c.strokeStyle = 'rgba(148,163,184,.8)'; c.lineWidth = 1; c.beginPath(); c.ellipse(s.x, s.y - s.r * 0.86, s.r * 0.55, 3 + 5 * U.snow, 0, Math.PI, 0); c.fill(); c.stroke(); }
 });
      SN.forEach(function (it) { if (it.vis && it.snow > 0.03) { c.fillStyle = '#fff'; c.strokeStyle = 'rgba(148,163,184,.7)'; c.lineWidth = 1; c.beginPath(); var y = it.yb - 13, hh = 1.5 + it.snow * 4; c.moveTo(it.x0, y); for (var x = it.x0; x <= it.x1; x += 6) c.quadraticCurveTo(x + 3, y - hh - Math.sin(x) * 1.2, x + 6, y); c.closePath(); c.fill(); c.stroke(); } });
      flakes.forEach(function (f) { c.fillStyle = 'rgba(255,255,255,.95)'; c.strokeStyle = 'rgba(148,163,184,.6)'; c.lineWidth = 0.6; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 6.283); c.fill(); c.stroke(); });
      if (WIND) {
        var wa = WIND > 1e14 ? 1 : Math.min(1, (WIND - now) / 800, (now - (WIND - 4500)) / 400);
        c.lineCap = 'round';
        for (var i = 0; i < 34; i++) {
          var sp = 500 + (i * 53) % 400, len = 60 + (i * 31) % 90, y2 = ((i * 97.3) % 1) * H + ((i * 61) % H), x2 = (((now / 1000) * sp * windDir + i * 211) % (W + 400) + (W + 400)) % (W + 400) - 200;
          c.strokeStyle = DARK() ? 'rgba(226,232,240,' + (0.35 * wa).toFixed(2) + ')' : 'rgba(100,116,139,' + (0.28 * wa).toFixed(2) + ')'; c.lineWidth = 1.5;
          c.beginPath(); c.moveTo(x2, y2); c.quadraticCurveTo(x2 - windDir * len / 2, y2 - 6 * Math.sin(now / 200 + i), x2 - windDir * len, y2); c.stroke();
          if (i % 6 === 0) { c.save(); c.translate(x2, y2 + 10); c.rotate(now / 150 + i); c.fillStyle = 'rgba(34,197,94,' + (0.7 * wa).toFixed(2) + ')'; c.beginPath(); c.ellipse(0, 0, 6, 3, 0, 0, 6.283); c.fill(); c.restore(); }
        }
      }
      confetti.forEach(function (p) { c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.fillStyle = p.c; c.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2 * Math.abs(Math.cos(p.r * 1.7)) + 1); c.restore(); });
      bubbles.forEach(function (b) {
        var gb = c.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.1, b.x, b.y, b.r); gb.addColorStop(0, 'rgba(255,255,255,.25)'); gb.addColorStop(0.8, 'rgba(186,230,253,.12)'); gb.addColorStop(1, 'rgba(147,197,253,.45)');
        c.fillStyle = gb; c.beginPath(); c.arc(b.x, b.y, b.r, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(96,165,250,.55)'; c.lineWidth = 1.2; c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2; c.beginPath(); c.arc(b.x, b.y, b.r * 0.72, 3.6, 4.4); c.stroke();
      });
    }
    function drawTop(c, now) { // snowballs, tool effects and bursts sit above everyone
      snowballs.forEach(function (b) { c.fillStyle = '#fff'; c.strokeStyle = 'rgba(100,116,139,.9)'; c.lineWidth = 1.2; c.beginPath(); c.arc(b.x, b.y, b.big ? 9 : 3.6, 0, 6.283); c.fill(); c.stroke(); });
      if (magnet && magnet.on) { var mx = magnet.x, my = magnet.y; c.save(); c.translate(mx, my - 26); c.lineCap = 'butt'; c.strokeStyle = '#ef4444'; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 10, Math.PI, 0); c.stroke(); c.strokeStyle = '#e2e8f0'; c.beginPath(); c.moveTo(-10, 0); c.lineTo(-10, 6); c.moveTo(10, 0); c.lineTo(10, 6); c.stroke(); c.restore(); c.strokeStyle = 'rgba(239,68,68,.35)'; c.lineWidth = 1.5; for (var k = 1; k < 4; k++) { c.beginPath(); c.arc(mx, my - 20, 20 + k * 16 + (now / 20) % 16, 0.3, Math.PI - 0.3); c.stroke(); } }
      toolFx.forEach(function (f) {
        var t = (now - f.t) / 700; c.save(); c.translate(f.x, f.y); c.globalAlpha = 1 - t;
        if (f.k === 'hammer') { c.rotate(-0.9 + Math.min(1, t * 4) * 1.3); c.strokeStyle = '#92400e'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -30); c.stroke(); c.fillStyle = '#64748b'; c.strokeStyle = INK(); c.lineWidth = 2; c.beginPath(); rr(c, -11, -38, 22, 10, 2); c.fill(); c.stroke(); }
        if (f.k === 'paint') { c.fillStyle = f.c; for (var q = 0; q < 9; q++) { var an = q * 0.7, rr2 = 6 + t * 22 * ((q % 3) / 2 + 0.5); c.beginPath(); c.arc(Math.cos(an) * rr2, Math.sin(an) * rr2, 3 - t * 2, 0, 6.283); c.fill(); } }
        if (f.k === 'feather') { c.rotate(Math.sin(now / 60) * 0.6); c.fillStyle = '#fef3c7'; c.strokeStyle = INK(); c.lineWidth = 1.5; c.beginPath(); c.ellipse(0, -12, 4, 12, 0.3, 0, 6.283); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-3, 2); c.lineTo(3, -24); c.stroke(); }
        c.restore();
      });
      drawHearts(c, now);
      pows.forEach(function (p) { var t = (now - p.t) / 450, r = 8 + t * 14; c.save(); c.translate(p.x, p.y); c.globalAlpha = 1 - t; c.fillStyle = p.c || '#fde047'; c.strokeStyle = p.c ? 'rgba(148,163,184,.9)' : '#f97316'; c.lineWidth = 1.5; c.beginPath(); for (var k2 = 0; k2 < 16; k2++) { var rr3 = k2 % 2 ? r * 0.45 : r, an2 = k2 / 16 * 6.283; c.lineTo(Math.cos(an2) * rr3, Math.sin(an2) * rr3); } c.closePath(); c.fill(); c.stroke(); c.restore(); });
    }
    function tube(c, sc, w, col, build) { var ink = INK(); c.lineWidth = (w + 2.2) / sc; c.strokeStyle = ink; c.beginPath(); build(); c.stroke(); c.lineWidth = w / sc; c.strokeStyle = col; c.beginPath(); build(); c.stroke(); c.strokeStyle = ink; c.lineWidth = 2.1 / sc; }
    function blob(c, col, build) { c.fillStyle = col; c.beginPath(); build(); c.fill(); c.stroke(); }
    function dot(c, x, y, r, col) { c.fillStyle = col || INK(); c.beginPath(); c.arc(x, y, r || 0.9, 0, 6.283); c.fill(); }
    function dogShape(c, ph, m, carried, ballIn, wagFast, now, ink, sc) { // in the T-Rex's style: pastel body, dark outline
      sc = sc || 1.4; var a1 = m ? Math.sin(ph) * 3.5 : 0, a2 = -a1, TAN = '#fcd9a8', EAR = '#c2814a';
      c.strokeStyle = ink; c.lineWidth = 2.1 / sc;
      c.beginPath();
      if (carried) { c.moveTo(-5, -8); c.lineTo(-4, -4); c.moveTo(-2, -8); c.lineTo(-1, -4); c.moveTo(3, -8); c.lineTo(4, -4); c.moveTo(6, -8); c.lineTo(7, -4); }
      else { c.moveTo(-5, -8); c.lineTo(-5 + a1, 0); c.moveTo(-2, -8); c.lineTo(-2 + a2, 0); c.moveTo(3, -8); c.lineTo(3 + a2, 0); c.moveTo(6, -8); c.lineTo(6 + a1, 0); }
      c.stroke();
      var wag = Math.sin(now / (wagFast ? 60 : 110)) * 0.6;
      tube(c, sc, 2.4, TAN, function () { c.moveTo(-7, -10); c.lineTo(-7 - Math.cos(0.9 + wag) * 7, -10 - Math.sin(0.9 + wag) * 7); });
      blob(c, TAN, function () { c.ellipse(0, -10, 8.5, 4.8, 0, 0, 6.283); });
      blob(c, TAN, function () { c.arc(10, -15.5, 4.6, 0, 6.283); });
      blob(c, TAN, function () { c.ellipse(14.2, -14.2, 3.4, 2.3, 0.1, 0, 6.283); });
      dot(c, 17.4, -14.8, 1.2, ink); dot(c, 11, -17, 0.9, ink);
      blob(c, EAR, function () { c.moveTo(8, -19); c.quadraticCurveTo(5, -18, 5.6, -12.5); c.quadraticCurveTo(8.5, -14, 9, -18); c.closePath(); });
      c.strokeStyle = '#ef4444'; c.lineWidth = 1.6 / sc; c.beginPath(); c.moveTo(6.5, -12.3); c.lineTo(8.6, -11); c.stroke(); c.strokeStyle = ink; c.lineWidth = 2.1 / sc;
      if (ballIn) dot(c, 17.5, -11.3, 2.4, '#f59e0b');
    }
    var PCOL = ['#f472b6', '#60a5fa', '#34d399', '#fbbf24', '#a78bfa', '#fb923c'];
    function drawCrit(c, a, now) {
      var x = a.x, y = a.y, d = a.dir, m = a.moving && a.state !== 'onSphere', ph = a.ph, sw = m ? Math.sin(ph) : 0, sc = a.sc * 1.3, ink = INK();
      c.save(); c.translate(x, y);
      if (a.kind === 'bunny' && m && a.state === 'walk') c.translate(0, -Math.abs(Math.sin(ph * 0.7)) * 6);
      if (a.state === 'fly' && (FIGHT || WIND || QUAKE) && Math.abs(a.vx) > 200) { c.translate(0, -12 * sc); c.rotate((now / 110) * (a.vx > 0 ? 1 : -1)); c.translate(0, 12 * sc); }
      c.scale(sc * d, sc); c.strokeStyle = ink; c.lineWidth = 2.1 / sc; c.lineCap = 'round'; c.lineJoin = 'round';
      var K = a.kind;
      if (K === 'dog') dogShape(c, ph, m, false, a.ball, !!FIGHT || !!PARTY, now, ink, sc);
      else if (K === 'dino') {
        c.beginPath(); c.moveTo(-2, -10); c.lineTo(-3 + sw * 3, 0); c.lineTo(-1 + sw * 3, 0); c.moveTo(3, -10); c.lineTo(4 - sw * 3, 0); c.lineTo(6 - sw * 3, 0); c.stroke();
        c.beginPath(); c.moveTo(-7, -14); c.quadraticCurveTo(-16, -13, -23, -6 + Math.sin(now / 280) * 2); c.lineWidth = 3 / sc; c.stroke(); c.lineWidth = 2.1 / sc;
        blob(c, '#bbf7d0', function () { c.ellipse(0, -15, 8.5, 6, -0.35, 0, 6.283); });
        c.beginPath(); c.moveTo(4, -19); c.lineTo(7, -24); c.stroke();
        var jaw = FIGHT || PARTY ? Math.abs(Math.sin(now / 120)) * 2 : 0;
        blob(c, '#bbf7d0', function () { c.moveTo(5, -23); c.lineTo(6, -29); c.lineTo(17, -29); c.lineTo(18, -25); c.lineTo(10, -24); c.lineTo(17, -24 + jaw); c.lineTo(17, -22 + jaw); c.lineTo(7, -21); c.closePath(); });
        c.beginPath(); c.moveTo(6, -16); c.lineTo(9, -13); c.lineTo(10.5, -14); c.stroke();
        blob(c, '#86efac', function () { c.moveTo(-6, -19); c.lineTo(-4, -23); c.lineTo(-2, -20); c.lineTo(0, -24); c.lineTo(2, -21); c.closePath(); });
        dot(c, 9.5, -27, 0.9, ink);
      } else if (K === 'octopus') {
        for (var k = 0; k < 6; k++) { (function (k) { var sx = -5 + k * 2, ex = sx + (k - 2.5) * 2.8 + Math.sin(ph * 0.6 + k) * 3; tube(c, sc, 2.6, '#fbcfe8', function () { c.moveTo(sx, -10); c.quadraticCurveTo(sx + Math.sin(ph * 0.6 + k + 1) * 4, -5, ex, -0.5); }); })(k); }
        blob(c, '#fbcfe8', function () { c.ellipse(0, -16, 7.5, 8, 0, 0, 6.283); });
        dot(c, -3.5, -20, 1.1, '#f9a8d4'); dot(c, 2.5, -22, 0.9, '#f9a8d4'); dot(c, 4.5, -18.5, 0.8, '#f9a8d4');
        blob(c, '#fff', function () { c.arc(-2.4, -15.5, 1.9, 0, 6.283); }); blob(c, '#fff', function () { c.arc(2.6, -15.5, 1.9, 0, 6.283); });
        dot(c, -1.9, -15.5, 0.9, ink); dot(c, 3.1, -15.5, 0.9, ink);
        c.beginPath(); c.arc(0.3, -12.8, 1.6, 0.3, 2.8); c.stroke();
      } else if (K === 'elephant') {
        [[-10, 1], [-5.5, -1], [3, -1], [7.5, 1]].forEach(function (L) { blob(c, '#cbd5e1', function () { c.rect(L[0] + sw * L[1] * 1.5, -9, 4, 9); }); });
        c.beginPath(); c.moveTo(-12, -14); c.lineTo(-15, -9); c.stroke();
        blob(c, '#cbd5e1', function () { c.ellipse(0, -14, 12.5, 7.5, 0, 0, 6.283); });
        tube(c, sc, 3.4, '#cbd5e1', function () { c.moveTo(15, -15); c.quadraticCurveTo(20, -9 + Math.sin(now / 300) * 1.5, 17 + Math.sin(now / 250) * 1.5, -3); });
        blob(c, '#cbd5e1', function () { c.arc(11.5, -17, 5.8, 0, 6.283); });
        blob(c, '#94a3b8', function () { c.ellipse(8.3, -16, 3.8, 5.4, -0.2, 0, 6.283); });
        blob(c, '#fff', function () { c.moveTo(14.5, -13); c.quadraticCurveTo(17.5, -12, 18.5, -14.5); c.lineTo(17, -12.5); c.closePath(); });
        dot(c, 13.2, -18.5, 0.9, ink);
      } else if (K === 'cat') {
        c.beginPath(); c.moveTo(-5, -7); c.lineTo(-5 + sw * 3, 0); c.moveTo(-2, -7); c.lineTo(-2 - sw * 3, 0); c.moveTo(3, -7); c.lineTo(3 - sw * 3, 0); c.moveTo(6, -7); c.lineTo(6 + sw * 3, 0); c.stroke();
        tube(c, sc, 2.4, '#fdba74', function () { c.moveTo(-7, -9); c.quadraticCurveTo(-13, -10, -11 + Math.sin(now / 300) * 2, -18); });
        blob(c, '#fdba74', function () { c.ellipse(0, -9.5, 8, 4.6, 0, 0, 6.283); });
        c.strokeStyle = '#ea580c'; c.lineWidth = 1.4 / sc; c.beginPath(); c.moveTo(-3, -13.5); c.lineTo(-2, -10); c.moveTo(0, -14); c.lineTo(1, -10.5); c.moveTo(3, -13.6); c.lineTo(3.8, -10.6); c.stroke(); c.strokeStyle = ink; c.lineWidth = 2.1 / sc;
        blob(c, '#fdba74', function () { c.moveTo(6.5, -15); c.lineTo(7, -19.5); c.lineTo(9.5, -16.5); c.closePath(); });
        blob(c, '#fdba74', function () { c.moveTo(10.5, -16.8); c.lineTo(13, -19.5); c.lineTo(13.2, -14.8); c.closePath(); });
        blob(c, '#fdba74', function () { c.arc(9.8, -13, 4.3, 0, 6.283); });
        dot(c, 11.4, -14, 0.8, ink); dot(c, 13.9, -12.4, 0.7, '#f472b6');
        c.lineWidth = 0.8 / sc; c.beginPath(); c.moveTo(13, -12); c.lineTo(17, -13); c.moveTo(13, -11.4); c.lineTo(17, -11); c.stroke(); c.lineWidth = 2.1 / sc;
      } else if (K === 'bird') {
        var air = a.state === 'soar' || a.state === 'fly' || a.state === 'jump' || a.state === 'grab', fl = Math.sin(ph * 1.4);
        if (!air) { c.beginPath(); c.moveTo(-1, -4); c.lineTo(-1 - sw, 0); c.moveTo(2, -4); c.lineTo(2 + sw, 0); c.stroke(); }
        blob(c, '#60a5fa', function () { c.moveTo(-5, -9); c.lineTo(-12, -6); c.lineTo(-11, -10.5); c.closePath(); });
        blob(c, '#93c5fd', function () { c.ellipse(0, -8.5, 7, 4.6, -0.1, 0, 6.283); });
        c.fillStyle = '#eff6ff'; c.beginPath(); c.ellipse(1.5, -7, 4, 2.4, -0.1, 0, 6.283); c.fill();
        blob(c, '#93c5fd', function () { c.arc(6.2, -12.2, 3.4, 0, 6.283); });
        blob(c, '#3b82f6', function () { c.moveTo(5, -15.2); c.lineTo(4, -18); c.lineTo(6.5, -15.6); c.lineTo(7, -18.5); c.lineTo(7.8, -15.2); c.closePath(); });
        blob(c, '#f59e0b', function () { c.moveTo(9.2, -13); c.lineTo(13, -12); c.lineTo(9.2, -10.8); c.closePath(); });
        dot(c, 7, -13, 0.8, ink);
        blob(c, '#60a5fa', function () { c.moveTo(-2, -9.5); c.lineTo(-6, -9.5 - (air ? 9 * fl : 2.5)); c.lineTo(3, -9); c.closePath(); });
      } else if (K === 'giraffe') {
        c.beginPath(); [-6, -3, 4, 7].forEach(function (lx, i) { var o = (i % 2 ? -1 : 1) * sw * 2.5; c.moveTo(lx, -12); c.lineTo(lx + o, 0); }); c.stroke();
        c.beginPath(); c.moveTo(-8, -15); c.lineTo(-11, -10); c.stroke();
        blob(c, '#fde68a', function () { c.ellipse(0, -15, 9, 5, 0, 0, 6.283); });
        tube(c, sc, 3.6, '#fde68a', function () { c.moveTo(6, -17); c.lineTo(10 + Math.sin(now / 500) * 1, -32); });
        blob(c, '#fde68a', function () { c.ellipse(12.5, -33.5, 4.6, 2.8, 0.15, 0, 6.283); });
        c.beginPath(); c.moveTo(10, -35.5); c.lineTo(9.5, -39); c.moveTo(12, -35.8); c.lineTo(12.4, -39.2); c.stroke(); dot(c, 9.5, -39, 1, '#b45309'); dot(c, 12.4, -39.2, 1, '#b45309');
        [[-4, -16, 1.8], [1, -14, 1.6], [4.5, -17, 1.3], [-1, -18.2, 1.1]].forEach(function (s) { dot(c, s[0], s[1], s[2], '#d97706'); });
        dot(c, 13.5, -34.3, 0.8, ink);
      } else if (K === 'penguin') {
        dot(c, -2, -0.6, 2, '#fb923c'); dot(c, 3, -0.6, 2, '#fb923c');
        var tilt = m ? Math.sin(ph) * 0.12 : 0; c.rotate(tilt);
        blob(c, '#334155', function () { c.ellipse(0, -10, 6.5, 10, 0, 0, 6.283); });
        c.fillStyle = '#fff'; c.beginPath(); c.ellipse(1.8, -8.5, 4.2, 7.6, 0, 0, 6.283); c.fill();
        blob(c, '#334155', function () { c.moveTo(-3, -12); c.lineTo(-8, -5 + Math.sin(ph * 1.5) * 2); c.lineTo(-4, -7); c.closePath(); });
        blob(c, '#fb923c', function () { c.moveTo(5.5, -16); c.lineTo(9.5, -15); c.lineTo(5.5, -14); c.closePath(); });
        dot(c, 3.3, -16.5, 1.2, '#fff'); dot(c, 3.6, -16.5, 0.6, '#0f172a');
      } else if (K === 'turtle') {
        [-6, -2, 3, 7].forEach(function (lx, i) { blob(c, '#bbf7d0', function () { c.ellipse(lx + (i % 2 ? -1 : 1) * sw * 1.5, -1.5, 1.8, 2.2, 0, 0, 6.283); }); });
        blob(c, '#bbf7d0', function () { c.arc(10.5, -5.5, 3.3, 0, 6.283); });
        blob(c, '#4ade80', function () { c.moveTo(-9.5, -3); c.quadraticCurveTo(-9, -14, 0, -14); c.quadraticCurveTo(9, -14, 9.5, -3); c.closePath(); });
        c.strokeStyle = '#15803d'; c.lineWidth = 1.2 / sc; c.beginPath(); c.moveTo(-3, -13.5); c.lineTo(-4.5, -3); c.moveTo(3, -13.5); c.lineTo(4.5, -3); c.moveTo(-8.5, -8); c.lineTo(8.5, -8); c.stroke(); c.strokeStyle = ink; c.lineWidth = 2.1 / sc;
        dot(c, 11.6, -6.3, 0.8, ink);
      } else if (K === 'bunny') {
        dot(c, -2, -1, 1.8, '#f5f5f4'); dot(c, 3, -1, 1.8, '#f5f5f4');
        blob(c, '#f5f5f4', function () { c.ellipse(0, -7, 7, 5.4, 0, 0, 6.283); });
        blob(c, '#fff', function () { c.arc(-7, -8, 2.2, 0, 6.283); });
        blob(c, '#f5f5f4', function () { c.ellipse(4.6, -19, 1.8, 5, -0.15, 0, 6.283); }); blob(c, '#f5f5f4', function () { c.ellipse(8, -19, 1.8, 5, 0.2, 0, 6.283); });
        c.fillStyle = '#fbcfe8'; c.beginPath(); c.ellipse(4.6, -19, 0.8, 3.5, -0.15, 0, 6.283); c.ellipse(8, -19, 0.8, 3.5, 0.2, 0, 6.283); c.fill();
        blob(c, '#f5f5f4', function () { c.arc(6.6, -12, 4, 0, 6.283); });
        dot(c, 7.9, -13, 0.8, ink); dot(c, 10.4, -11.6, 0.8, '#f472b6');
      } else if (drawMore(c, a, K, ph, sw, m, now, sc, ink)) {
      } else if (K === 'person') {
        var col = PCOL[a.pc || 0], air2 = a.state === 'fly' || a.state === 'jump' || a.state === 'grab', s2 = air2 ? Math.sin(ph * 2) * 0.5 : sw * 0.6;
        c.scale(d, 1); // people face the viewer
        c.beginPath(); c.moveTo(0, -8); c.lineTo(Math.sin(s2) * 6.5 + 1, 0); c.moveTo(0, -8); c.lineTo(-Math.sin(s2) * 6.5 - 1, 0);
        if (air2) { c.moveTo(0, -14); c.lineTo(-6.5, -19); c.moveTo(0, -14); c.lineTo(6.5, -19); } else { c.moveTo(0, -14); c.lineTo(-Math.sin(s2) * 5, -7); c.moveTo(0, -14); c.lineTo(Math.sin(s2) * 5, -7); }
        c.stroke();
        tube(c, sc, 3.2, col, function () { c.moveTo(0, -8); c.lineTo(0, -14.5); });
        blob(c, '#fff', function () { c.arc(0, -18.5, 4, 0, 6.283); });
        dot(c, -1.3, -18.8, 0.7, ink); dot(c, 1.3, -18.8, 0.7, ink);
        blob(c, col, function () { c.moveTo(-4, -20); c.quadraticCurveTo(0, -25, 4, -20); c.closePath(); });
      }
      c.restore();
    }
    function drawHole(c, now) {
      if (!bh) return;
      var e2 = (now - bh.t) / 1000, ctr = scr(new T.Vector3(0, 0, 0)), r;
      if (e2 < 1.6) r = 3 + 8 * ease(e2 / 1.6); else if (e2 < 6.6) r = 11 + 30 * ease((e2 - 1.6) / 5); else if (e2 < 8.6) r = 41 + Math.sin(now / 90) * 2; else r = 41 * (1 - ease(Math.min(1, (e2 - 8.6) / 0.6)));
      if (r <= 0.5) return;
      var halo = c.createRadialGradient(ctr[0], ctr[1], r * 0.8, ctr[0], ctr[1], r * 3.4);
      halo.addColorStop(0, 'rgba(15,23,42,.35)'); halo.addColorStop(0.4, 'rgba(30,58,138,.12)'); halo.addColorStop(1, 'rgba(30,58,138,0)');
      c.fillStyle = halo; c.beginPath(); c.arc(ctr[0], ctr[1], r * 3.4, 0, 6.283); c.fill();
      c.save(); c.translate(ctr[0], ctr[1]); c.rotate(now / 260);
      c.strokeStyle = 'rgba(251,146,60,.85)'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, r * 1.9, r * 0.55, 0, 0, 6.283); c.stroke();
      c.strokeStyle = 'rgba(96,165,250,.6)'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(0, 0, r * 2.4, r * 0.75, 0.3, 0, 6.283); c.stroke();
      c.restore();
      c.fillStyle = '#020617'; c.beginPath(); c.arc(ctr[0], ctr[1], r, 0, 6.283); c.fill();
      c.strokeStyle = 'rgba(255,237,213,.9)'; c.lineWidth = 1.2; c.beginPath(); c.arc(ctr[0], ctr[1], r + 1.5, 0, 6.283); c.stroke();
    }
    // the black hole: slow pull and squeeze (physics on), then the collapse, a pause, and the release
    var snakeT0 = 0; addEventListener('resize', function () { clearTimeout(snakeT0); snakeT0 = setTimeout(buildSnake, 200); }); buildSnake(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildSnake);
    loadScene(); WORLD = worldFrom = DEFW(); markWorlds(); g.classList.toggle('w-glass', WORLD === 'glass'); setInterval(function () { if (!done) saveScene(); }, 3000);

    var last = performance.now(), alive = true;
    function frame0(now) {
      if (!alive) return;
      var dt = Math.max(0, Math.min(/[?&]fast\b/.test(location.search) && /[?&]gatetest/.test(location.search) ? 0.2 : 0.033, (now - last) / 1000)); last = now;
      var e = done ? (now - unlockT) / 1000 : 0;
      var holeOn = updateHole(now); updateSnake(dt); updateAll(now, dt);
      if (drag && drag.kind === 'node') {
        var off = tmp2.subVectors(drag.U.P[drag.n], P0[drag.n]).clone();
        units.forEach(function (O) { if (O === drag.U || O.dead) return; var hp = hops(O, drag.U); if (hp > 1) return; O.P[drag.n].lerp(P0[drag.n].clone().addScaledVector(off, -0.25), 0.06); });
      }
      if (!done && !holeOn) {
        units.forEach(function (U) {
          if (drag && drag.kind === 'move' && drag.U === U) return;
          var F = GRAV ? new T.Vector3(0, -9 * U.k * 3, 0) : tmp.subVectors(U.home, U.rig.position).multiplyScalar(10).clone();
          if (pullAmt) F.addScaledVector(U.rig.position, -pullAmt * 14);
          if (!GRAV) U.links.forEach(function (L) { var O = other(L, U), d = tmp2.subVectors(O.rig.position, U.rig.position), len = d.length() || 1e-6; F.addScaledVector(d, (len - L.rest) / len * 9); });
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
          var sa = spinOf(L.a), sb = spinOf(L.b), rate = (L.diag ? 5 : 11) * dt, drv, fol;
          if (Math.abs(sa) >= Math.abs(sb)) { drv = L.a; fol = L.b; } else { drv = L.b; fol = L.a; }
          if (drag && drag.kind === 'spin' && drag.U === fol) return;
          var tgt = -0.97 * spinOf(drv); fol.spinV += (tgt - fol.spinV) * Math.min(1, rate);
          fol.spinX += (-0.95 * drv.spinX - fol.spinX) * Math.min(1, rate * 0.8);
        });
      }
      units.forEach(function (U, n) {
        for (var s = 0; s < 3; s++) step(U, dt / 3, boomed);
        U.dragW *= Math.pow(0.15, dt);
        var w = Math.max(Math.abs(U.spinV) + Math.abs(U.spinX), U.dragW);
        U.heat = 0; // fire only from the Torch (or the little friend's mischief)
        if (U.wet && now - U.wet < 2600 && Math.random() < dt * 12) puff(3, U.rig.position.clone().add(new T.Vector3((Math.random() - 0.5) * rad(U) * 1.2, -rad(U) * 0.85, 0.4)), new T.Vector3(0, -rad(U) * 0.6, 0), 0.8, rad(U) * 0.08, rad(U) * 0.12);
        var bt = U.burn ? (now - U.burn) / 1000 : 0, R0 = rad(U), inten = U.burn ? Math.min(1, bt * 1.4) * (bt > 13 ? Math.max(0, 14 - bt) : 1) : 0;
        if (U.burn && !done) {
          var rate = 40 * inten;
          for (var f = 0; f < rate * dt * 3 || (Math.random() < rate * dt * 3 - f); f++) {
            var ang = Math.random() * 6.283, rr = R0 * (0.15 + Math.random() * 0.55);
            puff(0, U.rig.position.clone().add(new T.Vector3(Math.cos(ang) * rr, -R0 * 0.35 + Math.random() * R0 * 0.5, Math.sin(ang) * rr * 0.3)),
              new T.Vector3((Math.random() - 0.5) * R0 * 0.2, R0 * (1 + Math.random() * 0.9), 0), 0.4 + Math.random() * 0.4, R0 * (0.2 + Math.random() * 0.16), R0 * (0.55 + Math.random() * 0.45));
            if (Math.random() < 0.18) puff(1, U.rig.position.clone().add(new T.Vector3((Math.random() - 0.5) * R0 * 0.6, R0 * 0.5, 0)), new T.Vector3((Math.random() - 0.5) * R0 * 0.2, R0 * 0.7, 0), 1.6 + Math.random() * 1.2, R0 * 0.8, R0 * 0.8);
          }
          if (Math.random() < dt * 0.9) { var lv = liveCables(U); if (lv.length) snap(U, U.cables.indexOf(lv[(Math.random() * lv.length) | 0]), false); }
          if (bt > 3) U.links.forEach(function (L) { var O = other(L, U); if (O.home.y < U.home.y - 0.01) return; /* fire spreads sideways and up, never down */ if (!O.burn && Math.random() < dt * (L.diag ? 0.05 : 0.12)) ignite(O); });
          if (bt > 14) rebuild(U);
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
          U.spinV *= Math.pow(done ? 1 : 0.72, dt); U.spinX *= Math.pow(done ? 1 : 0.72, dt);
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
          U.cmat.color.copy(U.paint || BLUE).lerp(FIRE, hot); if (U.burn) U.cmat.color.lerp(CHAR, Math.min(0.85, bt / 12));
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
      if (!done && !bh) { var mt = tensF(now); units.forEach(function (U) { if (FREEZE && U.fz) { U.rig.position.copy(U.fz); U.rig.rotation.copy(U.frot); } U.rig.scale.setScalar(U.k * Math.max(0.0001, mt)); U.glass.visible = U.inner.visible = mt > 0.02; }); lattice.visible = mt > 0.05; lattice.material.opacity *= mt; }
      // 2D layer: sword trail and blast waves
      var dpr = fx.width / innerWidth; fxc.setTransform(dpr, 0, 0, dpr, 0, 0); fxc.clearRect(0, 0, innerWidth, innerHeight); bgc.setTransform(dpr, 0, 0, dpr, 0, 0); bgc.clearRect(0, 0, innerWidth, innerHeight);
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
      drawWeatherBack(bgc, now, innerWidth, innerHeight); drawWeather2Back(bgc, now, innerWidth, innerHeight); drawWorld(bgc, now); drawKiosks(bgc, now); drawHospital(bgc, now); drawSportBack(bgc, now); drawFx(fxc, now, innerWidth, innerHeight); drawHole(fxc, now); drawRescueLinks(fxc, now); drawBalloonsU(fxc, now); drawSea(fxc, now); drawPools(fxc, now); drawPuddles(fxc, now); drawAgents(fxc, now); drawDragons(fxc, now); drawWater(fxc, now, innerWidth, innerHeight); drawTop(fxc, now); drawWeatherFront(fxc, now, innerWidth, innerHeight); drawWeather2Front(fxc, now, innerWidth, innerHeight); drawDeepSnow(fxc, now); drawUfos(fxc, now); drawSportFront(fxc, now);
      if (done) {
        var dk = e < 1.55 ? ease((e - 1.0) / 0.55) : 1 - ease((e - 2.4) / 0.8);
        R.setClearColor(bg.copy(white).lerp(night, dk), Math.max(0, Math.min(1, dk * 1.5)));
        if (stack) { stack.style.opacity = Math.max(0, 1 - e * 2); stack.style.pointerEvents = 'none'; }
        if (snake) { snake.style.opacity = Math.max(0, 1 - e * 2); snake.style.pointerEvents = 'none'; }
        g.querySelectorAll('.g-cw').forEach(function (b2) { b2.style.opacity = Math.max(0, 1 - e * 2); b2.style.pointerEvents = 'none'; });
      }
      if (done && e > 3.0) cv.style.opacity = Math.max(0, 1 - (e - 3.0) / 0.5);
      if (done && e > 3.55) { alive = false; R.dispose(); removeEventListener('resize', resize); tutorial(0); return; }
      R.render(S, C); requestAnimationFrame(frame);
    }
    function frame(now) { try { frame0(now); } catch (err) { if (!frame.n) { frame.n = 1; if (window.console) console.error(err); } if (alive) requestAnimationFrame(frame); } }
    requestAnimationFrame(frame);
    if (/[?&]gatetest\b/.test(q)) window.__elv8gate = { sport: function () { return SPORT; }, snakeT: function () { return snakeT; }, token: token, buf: function () { return buf.slice(); }, units: units, ignite: function (n) { ignite(units[n]); }, scr: scr, tool: function (t) { TOOL = t; }, sprinkle: function () { sprinkle(); }, hole: function () { blackhole(); }, wave: function () { waterWave(1); }, fig: fig, dog: dog, crit: crit, dragons: dragons, all: all, world: setWorld, mode: setMode, party: party, freeze: freeze, useTool: useTool, douse: function (n) { douse(units[n]); }, grav: function (v) { GRAV = v; }, add: addAnimal, fight: startFight, snakeFill: function () { return snakeFill; }, snakeInfo: function () { return SN.map(function (it) { return [it.el.textContent, it.w, it.el.offsetWidth, it.off]; }); } };
  }

  function close() {
    g.remove(); doc.classList.remove('gate-on'); if (main) main.removeAttribute('aria-hidden');
    window.dispatchEvent(new Event('elv8:gate-done'));
  }

  var STEPS = [
    ['What this is', '<p><b>elevat.ing</b> is an ecosystem of free websites. Every domain we own is a doorway into it, and you just came through one.</p>'],
    ['Our mission', '<p>We&rsquo;re building free sites, tools, and games for fun. Free forever. No ads, no in-app purchases.</p><p>On any page you can press the microphone and talk. We hear you, and your voice shapes what we build next.</p>'],
    ['Our flagship sites', '<p>The names in gold are our flagships:</p><ul><li><b>ilovedogs.dog</b></li><li><b>humanity.careers</b></li><li><b>aiformyparents.com</b></li><li><b>theneverendingstory.world</b></li><li><b>createjoy.art</b></li><li><b>funsies.fun</b></li><li><b>existential.help</b></li><li><b>acureforpsychosis.com</b></li></ul><p class="g-small">Every site is under construction.</p>']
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
      '<h2 id="g-title" tabindex="-1">Get a login</h2>' +
      '<p style="text-align:center">One free account for tools, games, and ways to take part as they open. No login needed to browse.</p>' +
      '<div class="g-capsules"><a class="g-cap yes" href="https://elevat.ing/account/">Get a login</a><button class="g-cap no" data-c="no">Not now</button></div></div></div>';
    g.querySelector('h2').focus();
    g.querySelector('[data-c="no"]').addEventListener('click', function () { done('no'); });
    g.querySelector('.g-cap.yes').addEventListener('click', function () { put({ unlocked: true, entry: entry, choice: 'account', at: new Date().toISOString() }); });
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
