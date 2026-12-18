// OTTER site script. Edit SUBSCRIBE_URL to change where "join the mailing list" goes.
const SUBSCRIBE_URL = "https://forms.gle/JmU5eTyKLfTXMYbt7";
document.querySelectorAll("[data-subscribe]").forEach(function (el) {
  el.href = SUBSCRIBE_URL; el.target = "_blank"; el.rel = "noopener";
});
var y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();

// Method cards: show Previous / Next only when the row overflows.
(function () {
  var track = document.querySelector(".track"), nav = document.querySelector(".track-nav");
  if (!track || !nav) return;
  var btns = nav.querySelectorAll("button");
  function update() {
    var over = track.scrollWidth - track.clientWidth > 4;
    nav.hidden = !over;
    btns[0].disabled = track.scrollLeft < 4;
    btns[1].disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 4;
  }
  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      var card = track.querySelector(".method");
      var step = card ? card.getBoundingClientRect().width + 24 : track.clientWidth;
      var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollBy({ left: step * Number(b.dataset.dir), behavior: calm ? "auto" : "smooth" });
    });
  });
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
