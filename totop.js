/* back-to-top button: fixed bottom-right, appears after scrolling a bit */
(function () {
  var b = document.createElement("button");
  b.className = "to-top";
  b.type = "button";
  b.setAttribute("aria-label", "Back to top");
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(b);
  var shown = false;
  function update() {
    var on = window.scrollY > window.innerHeight * 0.6;
    if (on !== shown) { shown = on; b.classList.toggle("is-on", on); }
  }
  addEventListener("scroll", update, { passive: true });
  update();
  b.addEventListener("click", function () {
    var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  });
})();
