/* split link labels into letters for the roll-up hover */
(function () {
  document.querySelectorAll(".flinks a").forEach(function (a) {
    var t = a.textContent, w = document.createElement("span");
    w.className = "roll"; w.setAttribute("aria-hidden", "true");
    a.setAttribute("aria-label", t);
    t.split("").forEach(function (ch, i) {
      var s = document.createElement("span"); s.className = "rl"; s.style.setProperty("--i", i);
      var c = ch === " " ? " " : ch;
      s.innerHTML = "<i></i><i></i>"; s.children[0].textContent = c; s.children[1].textContent = c;
      w.appendChild(s);
    });
    a.textContent = ""; a.appendChild(w);
  });
})();
