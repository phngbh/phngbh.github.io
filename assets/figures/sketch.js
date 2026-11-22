/* Shared helpers for hand-drawn figures: seeded random numbers, SVG building, and
   reporting the figure's height to the post so its frame fits. */
(function () {
  window.SK = {
    INK: '#2F2A44',
    rng: function (seed) {
      return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    },
    gauss: function (r) { var u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); },
    el: function (tag, attrs, parent) {
      var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    },
    text: function (parent, x, y, str, attrs) {
      var a = Object.assign({ x: x, y: y }, attrs || {});
      var t = SK.el('text', a, parent); t.textContent = str; return t;
    },
    reduced: window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches
  };
  function report() { parent.postMessage({ figH: Math.ceil(document.documentElement.getBoundingClientRect().height) }, '*'); }
  addEventListener('load', report);
  if (window.ResizeObserver) new ResizeObserver(report).observe(document.body);
  setTimeout(report, 300);
})();
