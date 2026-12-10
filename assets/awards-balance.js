// Awards page: pack cards into 2-3 columns of equal total height.
// Finds the shortest column height that fits all cards (in order), then lets
// cards in each column stretch so every column ends at the same line.
(function () {
  var GAP = 14, raf = 0;
  function cols() {
    return matchMedia("(min-width:1200px)").matches ? 3 : matchMedia("(min-width:768px)").matches ? 2 : 1;
  }
  function count(hs, H) {
    var n = 1, cur = 0;
    for (var i = 0; i < hs.length; i++) {
      if (!cur) cur = hs[i];
      else if (cur + GAP + hs[i] <= H) cur += GAP + hs[i];
      else { n++; cur = hs[i]; }
    }
    return n;
  }
  function layout() {
    raf = 0;
    var w = document.querySelector(".awards-window");
    if (!w) return;
    var n = cols();
    if (n === 1) { w.classList.remove("aw-flex", "aw-measure"); w.style.height = ""; return; }
    var colW = (w.clientWidth - GAP * (n - 1)) / n;
    w.style.setProperty("--aw-col", colW + "px");
    w.classList.add("aw-flex", "aw-measure");
    var hs = [].map.call(w.children, function (c) { return c.getBoundingClientRect().height; });
    w.classList.remove("aw-measure");
    var lo = Math.max.apply(null, hs), hi = hs.reduce(function (a, b) { return a + b + GAP; }, 0);
    while (hi - lo > 1) { var mid = (lo + hi) / 2; if (count(hs, mid) <= n) hi = mid; else lo = mid; }
    if (count(hs, lo) <= n) hi = lo;
    w.style.height = Math.ceil(hi) + 1 + "px";
  }
  function schedule() { if (!raf) raf = requestAnimationFrame(layout); }
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener("resize", schedule);
  if (document.fonts) document.fonts.ready.then(schedule);
  schedule();
})();
