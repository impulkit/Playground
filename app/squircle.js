/* G2 corners where CSS corner-shape is missing (Safari, Firefox).
   Chromium draws them natively from the @supports companions that tools/g2_corners.py adds to style.css.
   Same rule here: a corner between 8px and 60px becomes a squircle (superellipse, exponent 4) of twice
   that radius, which meets the edge with zero curvature, drawn with clip-path. clip-path also cuts the
   element's box-shadow, so in these browsers G2 cards lose their (faint) shadow; there is no clean way
   to keep both. */
(function () {
  var C = window.CSS;
  if (!C || !C.supports || C.supports('corner-shape', 'squircle')) return;
  if (!C.supports('clip-path', 'path("M0 0H1V1Z")')) return;
  if (!window.ResizeObserver || !window.MutationObserver) return;

  var MIN = 8, MAX = 60, STEPS = 24;
  var STATE = /:(hover|active|focus|focus-visible|focus-within|visited|checked|disabled)\b/g;

  function px(v) {
    if (!v || v.indexOf('%') >= 0) return NaN;
    return parseFloat(v);
  }

  function ruleQualifies(v) {
    if (!v) return false;
    if (/var\(|calc\(/.test(v)) return true;
    var parts = v.split('/')[0].trim().split(/\s+/);
    for (var i = 0; i < parts.length; i++) {
      var n = px(parts[i]);
      if (n >= MIN && n <= MAX) return true;
    }
    return false;
  }

  // Selectors of every rule that sets a qualifying radius (media rules included, corner-shape companions skipped).
  function collect(rules, out) {
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i];
      if (r.conditionText && r.conditionText.indexOf('corner-shape') >= 0) continue;
      if (r.cssRules && !r.selectorText) { collect(r.cssRules, out); continue; }
      if (!r.selectorText || !r.style) continue;
      var s = r.style;
      if (!ruleQualifies(s.borderRadius || s.borderTopLeftRadius || s.borderTopRightRadius ||
                         s.borderBottomRightRadius || s.borderBottomLeftRadius)) continue;
      r.selectorText.split(',').forEach(function (p) {
        p = p.trim();
        if (!p || p.indexOf('::') >= 0 || /:(before|after)\b/.test(p)) return;
        p = p.replace(STATE, '').trim();
        if (!p) return;
        try { document.querySelector(p); out.push(p); } catch (e) {}
      });
    }
  }

  var sels = [];
  for (var i = 0; i < document.styleSheets.length; i++) {
    try { collect(document.styleSheets[i].cssRules, sels); } catch (e) {}
  }
  if (!sels.length) return;
  var SEL = sels.filter(function (s, i) { return sels.indexOf(s) === i; }).join(',');

  function f2(n) { return Math.round(n * 100) / 100; }

  // Full outline: straight edges joined by superellipse (exponent 4) corners of radius R[i].
  function outline(R, w, h) {
    var pts = [];
    function corner(cx, cy, sx, sy, r, from) {
      // from = 0: start on the vertical edge, end on the horizontal one; 1: the reverse.
      for (var k = 0; k <= STEPS; k++) {
        var t = ((from ? STEPS - k : k) / STEPS) * Math.PI / 2;
        var a = r * Math.sqrt(Math.cos(t)), b = r * Math.sqrt(Math.sin(t));
        pts.push([cx + sx * (r - a), cy + sy * (r - b)]);
      }
    }
    corner(0, 0, 1, 1, R[0], 0);          // top-left: (0,R) -> (R,0)
    corner(w, 0, -1, 1, R[1], 1);         // top-right: (w-R,0) -> (w,R)
    corner(w, h, -1, -1, R[2], 0);        // bottom-right: (w,h-R) -> (w-R,h)
    corner(0, h, 1, -1, R[3], 1);         // bottom-left: (R,h) -> (0,h-R)
    return 'M' + pts.map(function (p) { return f2(p[0]) + ' ' + f2(p[1]); }).join('L') + 'Z';
  }

  function measure(el) {
    var cs = getComputedStyle(el);
    var r = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(px);
    var ok = false;
    for (var i = 0; i < 4; i++) {
      if (isNaN(r[i]) || r[i] > MAX) return null;
      if (r[i] >= MIN) ok = true;
    }
    var w = el.offsetWidth, h = el.offsetHeight;
    if (!ok || !w || !h) return null;
    var R = r.map(function (x) { return 2 * x; });
    // Scale down overlapping corners the way CSS does.
    var f = 1, sides = [[R[0] + R[1], w], [R[3] + R[2], w], [R[0] + R[3], h], [R[1] + R[2], h]];
    sides.forEach(function (s) { if (s[0] > s[1]) f = Math.min(f, s[1] / s[0]); });
    return { R: R.map(function (x) { return x * f; }), w: w, h: h };
  }

  function paint(el, m) {
    var st = el.style;
    if (!m) return;
    st.webkitClipPath = st.clipPath = 'path("' + outline(m.R, m.w, m.h) + '")';
  }

  var done = new WeakSet();

  function run(els) {
    els.forEach(function (el) { el.style.webkitClipPath = el.style.clipPath = ''; });
    var ms = els.map(measure);              // read all, then write all: one layout pass
    els.forEach(function (el, i) { paint(el, ms[i]); });
  }

  var ro = new ResizeObserver(function (entries) {
    run(entries.map(function (e) { return e.target; }));
  });

  function watch(el) { if (!done.has(el)) { done.add(el); ro.observe(el); } }

  var queued = false, full = false, touched = [];
  function flush() {
    queued = false;
    if (full) {
      full = false;
      var list = document.querySelectorAll(SEL);
      for (var i = 0; i < list.length; i++) watch(list[i]);
    }
    // A class change can change a radius without changing the size: redo those elements now.
    var again = [];
    touched.forEach(function (el) {
      if (done.has(el)) again.push(el);
      else if (el.matches && el.matches(SEL)) watch(el);
    });
    touched = [];
    if (again.length) run(again);
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(flush); } }

  new MutationObserver(function (muts) {
    for (var i = 0; i < muts.length; i++) {
      if (muts[i].type === 'childList') full = true;
      else if (touched.indexOf(muts[i].target) < 0) touched.push(muts[i].target);
    }
    queue();
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  full = true;
  queue();
})();
