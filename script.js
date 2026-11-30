// Kanakanjali portfolio: all behaviour lives here.
// 0. Paste your LinkedIn profile address between the quotes. While it is empty, LinkedIn buttons stay hidden.
var LINKEDIN_URL = "";
document.querySelectorAll("[data-needs-linkedin]").forEach(function (el) { el.hidden = !LINKEDIN_URL; });
document.querySelectorAll("a[data-linkedin]").forEach(function (a) { if (LINKEDIN_URL) a.href = LINKEDIN_URL; });

// Phone menu button: open and close the menu.
var toggle = document.querySelector(".menu-toggle");
var menu = document.getElementById("menu");
function setMenu(open) { menu.classList.toggle("open", open); toggle.setAttribute("aria-expanded", open); }
toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

// A. Show only the section named in the address (#about, #skills, ...).
var views = Array.prototype.slice.call(document.querySelectorAll(".view"));
var links = document.querySelectorAll(".menu a");
function show() {
  var id = location.hash.slice(1);
  if (!views.some(function (v) { return v.id === id; })) id = "home";
  views.forEach(function (v) { v.hidden = v.id !== id; });
  links.forEach(function (a) {
    if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  setMenu(false);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", show);
show();

// B. Internship status from dates: before start = Upcoming, after end = Completed, otherwise Ongoing.
document.querySelectorAll("[data-start]").forEach(function (card) {
  var now = new Date();
  var start = new Date(card.dataset.start);
  var end = card.dataset.end ? new Date(card.dataset.end + "T23:59:59") : null;
  card.querySelector(".status").textContent =
    now < start ? "Upcoming" : (end && now > end ? "Completed" : "Ongoing");
});

// C. Respect people who prefer no motion.
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  var svg = document.querySelector(".track svg");
  if (svg && svg.pauseAnimations) svg.pauseAnimations();
}
