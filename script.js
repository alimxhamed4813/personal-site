// Theme toggle
document.getElementById("theme").addEventListener("click", function () {
  var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
});

// Typewriter for the name (skipped if the user prefers reduced motion)
(function () {
  var el = document.getElementById("typed");
  var text = el.dataset.text;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = text;
    return;
  }
  var i = 0;
  (function tick() {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(tick, 140);
  })();
})();
