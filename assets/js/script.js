// OTTER site script. Edit SUBSCRIBE_URL to change where "join the mailing list" goes.
const SUBSCRIBE_URL = "https://forms.gle/JmU5eTyKLfTXMYbt7";
document.querySelectorAll("[data-subscribe]").forEach(function (el) {
  el.href = SUBSCRIBE_URL; el.target = "_blank"; el.rel = "noopener";
});
var y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();
