/* Keeps the last two words of every text block together, so no paragraph ends with a single word on its own line. */
(function () {
  var sel = "p, h1, h2, h3, h4, li, .cta__next";
  function fix(el) {
    if (el.closest(".marquee, .mmenu")) return;
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, last = null;
    while ((n = w.nextNode())) if (n.nodeValue.trim()) last = n;
    if (!last) return;
    var m = last.nodeValue.match(/^([\s\S]*\S)[ \t\r\n]+(\S+)([ \t\r\n]*)$/);
    if (m) last.nodeValue = m[1] + " " + m[2] + m[3];
  }
  function run() { Array.prototype.forEach.call(document.querySelectorAll(sel), fix); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
