/* elevat.ing gate loader: every site loads this one file; it brings in the current gate. Bump V and C here on each release. */
(function () {
  var V = '29', C = '31';
  if (window.__elv8gateLoad || document.querySelector('script[src*="/js/gate-v"]')) return; window.__elv8gateLoad = 1;
  var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://elevat.ing/css/gate.css?v=' + C; (document.head || document.documentElement).appendChild(l);
  function go() { var s = document.createElement('script'); s.src = 'https://elevat.ing/js/gate-v' + V + '.js?v=1'; document.body.appendChild(s); }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
