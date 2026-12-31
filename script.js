// Kanakanjali portfolio: all behaviour lives here.
document.documentElement.classList.add("js");
var $ = function (s) { return document.querySelector(s); };
var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 0. Paste your LinkedIn profile address between the quotes. While it is empty, LinkedIn links stay hidden.
var LINKEDIN_URL = "";
$$("[data-needs-linkedin]").forEach(function (el) { el.hidden = !LINKEDIN_URL; });
$$("a[data-linkedin]").forEach(function (a) { if (LINKEDIN_URL) a.href = LINKEDIN_URL; });

/* ---------- 1. DATA: edit your content here ---------- */
var SKILLS = [
  ["Programming and development", ["Python", "HTML", "CSS", "JavaScript", "SQL"]],
  ["Electronics and engineering", ["Basic electronics", "Circuit design", "Embedded systems", "Microprocessors", "Communication systems"]],
  ["Emerging technologies", ["IoT", "Robotics", "Physical AI", "Artificial intelligence", "Machine learning", "Cybersecurity"]],
  ["Tools and platforms", ["GitHub", "VS Code", "MATLAB", "ESP32 development tools"]]
];
// A project card only shows the fields that exist. Add problem, contribution, learning or future when you want them to appear.
var PROJECTS = [
  { id: "iresq", title: "iResQ-Evidence", cat: "IoT and embedded", status: "In development",
    overview: "An accident-detection and evidence-oriented IoT project.",
    problem: "Help can be delayed after a road accident, and records of what happened can be incomplete.",
    objective: "Detect an accident, identify the event and keep evidence of it using connected hardware.",
    note: "The complete system is not claimed to be working. The features below are the planned design.",
    features: { "Planned features": ["Accident-state classification", "Location information", "Event identification", "Evidence storage", "Communication"],
                "Implemented and tested": "Not yet confirmed on this page." },
    tech: ["ESP32", "ADXL335", "MPU6050", "NEO-6M GPS", "SIM800L", "ESP32-CAM", "LCD", "Buzzer", "L298N"] },
  { id: "hydrohawks", title: "HydroHawks: antenna design", cat: "RF and antenna", status: "Selected",
    overview: "A team project for the IEEE AP/MTT-S Kolkata Student Design Contest 2026 on a miniaturised microstrip patch antenna for 2.4–2.5 GHz.",
    problem: "Wireless devices need antennas that are small but still work well in the 2.4–2.5 GHz band.",
    objective: "Design a miniaturised microstrip patch antenna for 2.4–2.5 GHz.",
    note: "Team HydroHawks has been selected for the contest. No simulation or measured results are claimed here.",
    tech: ["Microstrip patch antenna", "RF and microwave", "FR4 substrate", "Miniaturisation", "CST simulation"] },
  { id: "ber", title: "BER simulation", cat: "Communication systems", status: "Prototype, ongoing",
    overview: "A simulation of ASK, FSK, BPSK and QPSK digital communication.",
    problem: "Different modulation schemes behave differently in noise.",
    objective: "Compare the schemes by their bit error rate (BER).",
    tech: ["Python", "ASK", "FSK", "BPSK", "QPSK", "BER"] },
  { id: "weather", title: "WeatherNow", cat: "Web apps", status: "Live",
    overview: "A weather application that gets its data from an external weather API (Open-Meteo). I built the app, not the API.",
    problem: "People want a quick, simple view of the weather.",
    objective: "Show weather forecasts in a clean web page.",
    tech: ["HTML", "CSS", "JavaScript", "Open-Meteo API", "GitHub Pages"],
    demo: "https://kanakanjalichatterjee05-ui.github.io/WeatherNow-Smart-Weather-Forecast-Application/" },
  { id: "calc", title: "Scientific calculator", cat: "Web apps", status: "EdBytes milestone",
    overview: "A scientific calculator built with plain HTML, CSS and JavaScript.",
    objective: "Practise input validation and calculator logic with vanilla JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"] },
  { id: "quiz", title: "Three-question quiz", cat: "Web apps", status: "Live",
    overview: "A three-question quiz that shows a final score.",
    objective: "Practise HTML, CSS and JavaScript by building an interactive quiz.",
    tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    demo: "https://kanakanjalichatterjee05-ui.github.io/Three-Question-Quiz/" },
  { id: "bill", title: "Canteen bill splitter", cat: "Web apps", status: "",
    overview: "A small app for splitting a canteen bill between friends.",
    problem: "Splitting a shared bill by hand is slow and easy to get wrong.",
    objective: "Split a total bill fairly between people.", tech: [] }
];
// Badge text for undated items. Dated items (start/end) get Upcoming, Ongoing or Completed from today's date.
var EXPERIENCE = [
  { title: "IBM SkillsBuild AI Robotics & Motion Intelligence Internship 2026", badge: "Selected", text: "Selected for the programme. Completion is not claimed." },
  { title: "IEEE AP/MTT-S Kolkata Student Design Contest 2026", badge: "Selected", text: "Team HydroHawks selected." },
  { title: "JU Python in Mechanical Engineering course", badge: "Course", text: "Course. Completion status is not confirmed here." },
  { title: "Ethical Hacking internship", start: "2026-10-14", end: "2026-12-13", text: "14 October 2026 – 13 December 2026" },
  { title: "EdBytes: Full Stack Development internship", start: "2026-11-16", end: "2026-12-16", text: "16 November 2026 – 16 December 2026" },
  { title: "CWIL: Cyber Security internship", start: "2026-12-16", end: "", text: "Starts 16 December 2026. End date to be confirmed." },
  { title: "SPIE membership", badge: "Membership", text: "Student member." },
  { title: "NSS volunteering", badge: "Volunteering", text: "National Service Scheme volunteer." }
];
var ACHIEVEMENTS = [
  { title: "IEEE AP/MTT-S Kolkata Student Design Contest 2026", text: "Team HydroHawks selected.", badge: "Selected" },
  { title: "Smart India Hackathon 2026: Smart Farming Assistant", text: "Selected for the hackathon.", badge: "Selected" }
];
var ROADMAP = {
  "Completed learning": { list: [], note: "Nothing is marked complete yet, because I am still learning each area." },
  "Currently learning": { list: ["Embedded systems and IoT", "Electronics and communication (coursework)", "AI and machine learning", "Cybersecurity"] },
  "Planned learning": { list: ["Robotics and Physical AI", "VLSI and electronics", "Engineering research"] }
};
var CERTS = [["dQTETXYy"], ["dX78s2u3"], ["dbJb36ri", "d67fw2ZK"], ["dDRnZENW"], ["dHDzMri2"], ["d4KWJRMx"], ["dzTUuvb5"], ["dnukeugZ"], ["dpETCzQj"], ["dR_VdnK2"], ["dym-vRqx"], ["ds72sitQ"], ["dDfqMPCz"], ["dFknRmCe"], ["dkR5-TGi", "dKGpCsH4"], ["deSS725C"], ["dSd-nigh"], ["dYZA9eTb", "dswqucYU"], ["dVyTWzHX"], ["djsAtunp"], ["d9TUTchk"]];

/* ---------- 2. RENDER THE DATA INTO THE PAGE ---------- */
function tagsHtml(list) { return list.length ? '<div class="tags">' + list.map(function (t) { return "<span>" + t + "</span>"; }).join("") + "</div>" : ""; }
function statusOf(item) {
  if (!item.start) return item.badge || "Activity";
  var now = new Date(), s = new Date(item.start), e = item.end ? new Date(item.end + "T23:59:59") : null;
  return now < s ? "Upcoming" : (e && now > e ? "Completed" : "Ongoing");
}
$("#skills-grid").innerHTML = SKILLS.map(function (g) { return '<article class="card"><h3>' + g[0] + "</h3>" + tagsHtml(g[1]) + "</article>"; }).join("");
$("#projects-grid").innerHTML = PROJECTS.map(function (p) {
  return '<article class="card lab-card" data-cat="' + p.cat + '">' + (p.status ? '<span class="badge">' + p.status + "</span>" : "") +
    "<h3>" + p.title + '</h3><p class="lab-cat">' + p.cat + "</p><p>" + p.overview + "</p>" +
    tagsHtml(p.tech.slice(0, 4)) + '<button type="button" class="link" data-project="' + p.id + '">View details</button></article>';
}).join("");
// Category filter buttons, built from the project data
(function () {
  var cats = ["All"]; PROJECTS.forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
  var box = $("#lab-filters");
  box.innerHTML = cats.map(function (c, i) { return '<button type="button" class="lab-chip" aria-pressed="' + (i === 0) + '" data-cat="' + c + '">' + c + "</button>"; }).join("");
  box.addEventListener("click", function (e) {
    var b = e.target.closest(".lab-chip"); if (!b) return;
    $$(".lab-chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b); });
    $$(".lab-card").forEach(function (card) { card.hidden = b.dataset.cat !== "All" && card.dataset.cat !== b.dataset.cat; });
  });
})();
$("#timeline").innerHTML = EXPERIENCE.map(function (x) {
  return '<li><span class="badge">' + statusOf(x) + "</span><h3>" + x.title + "</h3><p>" + x.text + "</p></li>";
}).join("");
$("#ach-grid").innerHTML = ACHIEVEMENTS.map(function (a) {
  return '<article class="card"><span class="badge">' + a.badge + "</span><h3>" + a.title + "</h3><p>" + a.text + "</p></article>";
}).join("");
$("#roadmap").innerHTML = Object.keys(ROADMAP).map(function (name, i) {
  var lane = ROADMAP[name], cls = ["done", "now", "plan"][i];
  return '<div class="lane-col lane-col--' + cls + '"><h3>' + name + "</h3>" +
    (lane.list.length ? '<ul class="plain">' + lane.list.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>" : '<p class="lane-note">' + lane.note + "</p>") + "</div>";
}).join("");
$("#certs").innerHTML = CERTS.map(function (ids, i) {
  var links = ids.map(function (id, j) { return '<a href="https://lnkd.in/p/' + id + '" target="_blank" rel="noopener noreferrer">' + (ids.length > 1 ? "Part " + (j + 1) : "View") + "</a>"; }).join("");
  return "<li>Certificate " + (i + 1) + (ids.length > 1 ? "<span>" + links + "</span>" : links) + "</li>";
}).join("");
$("#stats").innerHTML = [[PROJECTS.length, "Projects"], [CERTS.length, "Certificates"], [ACHIEVEMENTS.length, "Selections"]]
  .map(function (s) { return '<div class="card stat"><b>' + s[0] + "</b><span>" + s[1] + "</span></div>"; }).join("");

/* ---------- 3. NAVIGATION, PROGRESS, REVEAL ---------- */
var menu = $("#menu"), toggle = $("#menu-toggle");
toggle.addEventListener("click", function () { var o = menu.classList.toggle("open"); toggle.setAttribute("aria-expanded", o); });
menu.addEventListener("click", function (e) { if (e.target.tagName === "A") { menu.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); } });
var navLinks = $$("#menu a");
var sectionObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (en) {
    if (en.isIntersecting) navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section").forEach(function (s) { sectionObserver.observe(s); });
var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); revealObserver.unobserve(en.target); } });
}, { threshold: 0.08 });
$$(".reveal").forEach(function (el) { revealObserver.observe(el); });
var toTop = $("#to-top"), bar = $("#progress"), ticking = false;
window.addEventListener("scroll", function () {
  if (ticking) return; ticking = true;
  requestAnimationFrame(function () {
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
    toTop.hidden = scrollY < 600; ticking = false;
  });
}, { passive: true });
toTop.addEventListener("click", function () { scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });

// Typed words in the hero
var words = ["Embedded Systems", "Robotics", "IoT", "Physical AI"], wi = 0, ci = 0, del = false, typed = $("#typed");
if (!reduce) (function type() {
  var w = words[wi]; ci += del ? -1 : 1; typed.textContent = w.slice(0, ci);
  var wait = 90;
  if (!del && ci === w.length) { del = true; wait = 1400; } else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; wait = 350; }
  setTimeout(type, wait);
})();

/* ---------- 4. PROJECT DETAILS WINDOW ---------- */
var modal = $("#modal");
function openProject(id) {
  var p = PROJECTS.filter(function (x) { return x.id === id; })[0]; if (!p) return;
  var h = (p.status ? '<span class="badge">' + p.status + "</span>" : "") + '<h3 id="m-title">' + p.title + '</h3><p class="lab-cat">' + p.cat + "</p><p>" + p.overview + "</p>";
  if (p.problem) h += "<h4>Problem</h4><p>" + p.problem + "</p>";
  h += "<h4>Objective</h4><p>" + p.objective + "</p>";
  if (p.contribution) h += "<h4>My contribution</h4><p>" + p.contribution + "</p>";
  if (p.note) h += "<h4>Status note</h4><p>" + p.note + "</p>";
  if (p.features) Object.keys(p.features).forEach(function (k) {
    var f = p.features[k];
    h += "<h4>" + k + "</h4>" + (Array.isArray(f) ? '<ul class="lab-list">' + f.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>" : "<p>" + f + "</p>");
  });
  if (p.tech.length) h += "<h4>Technologies and components</h4>" + tagsHtml(p.tech);
  if (p.learning) h += "<h4>Challenges and learning</h4><p>" + p.learning + "</p>";
  if (p.future) h += "<h4>Future improvements</h4><p>" + p.future + "</p>";
  if (p.repo) h += '<p class="lab-linkrow"><a href="' + p.repo + '" target="_blank" rel="noopener noreferrer">View on GitHub</a></p>';
  if (p.demo) h += '<p class="lab-linkrow"><a href="' + p.demo + '" target="_blank" rel="noopener noreferrer">Open live demo</a></p>';
  $("#m-body").innerHTML = h; modal.showModal();
}
$("#projects-grid").addEventListener("click", function (e) { var b = e.target.closest("[data-project]"); if (b) openProject(b.dataset.project); });
$("#m-close").addEventListener("click", function () { modal.close(); });
modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });

/* ---------- 5. SEARCH (Ctrl+K) ---------- */
var palette = $("#palette"), q = $("#q"), results = $("#results");
var ITEMS = [["home", "Home"], ["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["research", "Research & design"], ["creative", "Creative thinking & innovation"], ["experience", "Experience"], ["achievements", "Achievements"], ["journey", "Learning journey"], ["github", "GitHub"], ["contact", "Contact"]]
  .map(function (s) { return { label: s[1], type: "Section", go: s[0] }; })
  .concat(PROJECTS.map(function (p) { return { label: p.title, type: "Project", project: p.id, keys: p.tech.join(" ") + " " + p.cat }; }))
  .concat(SKILLS.reduce(function (all, g) { return all.concat(g[1].map(function (k) { return { label: k, type: "Skill", go: "skills" }; })); }, []));
function renderResults() {
  var t = q.value.trim().toLowerCase();
  var list = ITEMS.filter(function (i) { return !t || (i.label + " " + (i.keys || "")).toLowerCase().indexOf(t) > -1; });
  results.innerHTML = list.length ? list.map(function (i, n) { return '<li><button type="button" data-n="' + ITEMS.indexOf(i) + '"' + (n === 0 ? ' class="first"' : "") + ">" + i.label + "<small>" + i.type + "</small></button></li>"; }).join("") : "<li>No matches.</li>";
}
function choose(i) {
  palette.close();
  if (i.project) { openProject(i.project); } else { document.getElementById(i.go).scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
}
function openSearch() { q.value = ""; renderResults(); palette.showModal(); q.focus(); }
$("#open-search").addEventListener("click", openSearch);
document.addEventListener("keydown", function (e) { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (!palette.open) openSearch(); } });
q.addEventListener("input", renderResults);
q.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); var f = results.querySelector("button"); if (f) choose(ITEMS[f.dataset.n]); } });
results.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) choose(ITEMS[b.dataset.n]); });
palette.addEventListener("click", function (e) { if (e.target === palette) palette.close(); });

/* ---------- 6. CONTACT FORM WITH VALIDATION ---------- */
$("#form").addEventListener("submit", function (e) {
  e.preventDefault();
  var f = { name: $("#f-name"), email: $("#f-email"), msg: $("#f-msg") }, ok = true;
  function check(field, valid, id, text) { $("#" + id).textContent = valid ? "" : text; field.setAttribute("aria-invalid", !valid); if (!valid) ok = false; }
  check(f.name, f.name.value.trim().length >= 2, "e-name", "Please enter your name.");
  check(f.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim()), "e-email", "Please enter a valid email address.");
  check(f.msg, f.msg.value.trim().length >= 10, "e-msg", "Please write at least 10 characters.");
  if (!ok) { $("#form-status").textContent = ""; return; }
  $("#form-status").textContent = "Opening your email app…";
  location.href = "mailto:kanakanjalichatterjee.ece324065@bppimt.ac.in?subject=" + encodeURIComponent("Portfolio message from " + f.name.value.trim()) +
    "&body=" + encodeURIComponent(f.msg.value.trim() + "\n\nFrom: " + f.name.value.trim() + " (" + f.email.value.trim() + ")");
});

/* ---------- 7. GITHUB SECTION (real data from the public GitHub API) ---------- */
(function () {
  var user = "kanakanjalichatterjee05-ui", box = $("#gh");
  function fail() { box.innerHTML = '<p class="lead">GitHub data could not be loaded right now. <a href="https://github.com/' + user + '" target="_blank" rel="noopener noreferrer">Open my GitHub profile</a>.</p>'; }
  Promise.all([fetch("https://api.github.com/users/" + user), fetch("https://api.github.com/users/" + user + "/repos?per_page=100&sort=updated")])
    .then(function (r) { return Promise.all(r.map(function (x) { if (!x.ok) throw new Error("api"); return x.json(); })); })
    .then(function (d) {
      var p = d[0], repos = d[1].filter(function (r) { return !r.fork; }), langs = {};
      repos.forEach(function (r) { if (r.language) langs[r.language] = (langs[r.language] || 0) + 1; });
      var langHtml = Object.keys(langs).map(function (k) { return "<span>" + k + " · " + langs[k] + "</span>"; }).join("");
      var html = '<article class="card"><div class="gh-user"><img src="' + p.avatar_url + '" alt="" width="64" height="64" loading="lazy"><div><h3>' + (p.name || p.login) + '</h3><p>@' + p.login + "</p></div></div>" +
        '<p class="repo-meta">' + p.public_repos + " public repositories · " + p.followers + ' followers</p><div class="tags">' + langHtml + '</div>' +
        '<p class="repo-meta">Languages are counted from my repositories. Contribution activity is not shown because the public API does not provide it.</p>' +
        '<a class="link" href="' + p.html_url + '" target="_blank" rel="noopener noreferrer">Open profile</a></article>';
      repos.slice(0, 5).forEach(function (r) {
        html += '<article class="card"><h3><a href="' + r.html_url + '" target="_blank" rel="noopener noreferrer">' + r.name + "</a></h3><p>" + (r.description || "No description.") + '</p><p class="repo-meta">' + (r.language || "") + "</p></article>";
      });
      box.innerHTML = html;
    }).catch(fail);
})();

/* ---------- 8. CURSOR GLOW (desktop mouse only) ---------- */
if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  var dot = document.createElement("div");
  dot.style.cssText = "position:fixed;left:0;top:0;width:28px;height:28px;margin:-14px 0 0 -14px;border:1px solid rgba(34,211,238,.6);border-radius:50%;pointer-events:none;z-index:200;transition:transform .12s ease-out";
  document.body.appendChild(dot);
  document.addEventListener("mousemove", function (e) { dot.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)"; });
}

/* ---------- 9. GLASS-BREAKING INTRO ---------- */
(function () {
  var intro = $("#intro"), cv = $("#glass"), ctx = cv.getContext("2d");
  var W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), cracks = [], frags = [], dust = [], taps = 0, TAPS = 4, broken = false, tapX = 0, tapY = 0, last = 0, raf = 0;
  var soundOn = false, audio = null;
  var seen = false; try { seen = sessionStorage.getItem("introSeen") === "1"; } catch (e) { /* storage may be blocked */ }
  function finish() { cancelAnimationFrame(raf); intro.hidden = true; document.body.classList.remove("intro-open"); try { sessionStorage.setItem("introSeen", "1"); } catch (e) { /* ignore */ } }
  if (reduce || location.hash.length > 1 || seen) { finish(); return; }   // skip if reduced motion, a direct link, or already seen this visit
  function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size(); window.addEventListener("resize", size);
  for (var i = 0; i < 40; i++) dust.push({ x: Math.random(), y: Math.random(), s: .3 + Math.random() * .7, r: 1 + Math.random() * 1.6 });

  function sound(big) {
    if (!soundOn) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      var len = Math.floor(audio.sampleRate * (big ? .9 : .12)), buf = audio.createBuffer(1, len, audio.sampleRate), d = buf.getChannelData(0);
      for (var k = 0; k < len; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, big ? 3 : 6);
      var src = audio.createBufferSource(), hp = audio.createBiquadFilter(), g = audio.createGain();
      src.buffer = buf; hp.type = "highpass"; hp.frequency.value = big ? 1500 : 3500; g.gain.value = big ? .5 : .25;
      src.connect(hp); hp.connect(g); g.connect(audio.destination); src.start();
    } catch (e) { /* sound is optional */ }
  }
  function addCracks(x, y) {
    var n = 5 + taps * 2;
    for (var a = 0; a < n; a++) {
      var ang = (a / n) * Math.PI * 2 + Math.random() * .6, len = (70 + taps * 70) * (.6 + Math.random() * .8), pts = [[x, y]], px = x, py = y, d = 0;
      while (d < len) { var step = 18 + Math.random() * 26; ang += (Math.random() - .5) * .7; px += Math.cos(ang) * step; py += Math.sin(ang) * step; pts.push([px, py]); d += step; }
      cracks.push({ pts: pts, born: performance.now() });
    }
  }
  function shatter() {
    broken = true; sound(true); intro.classList.add("broken");
    var cols = 8, rows = Math.max(6, Math.round(cols * H / W)), grid = [];
    for (var r = 0; r <= rows; r++) { grid[r] = []; for (var c = 0; c <= cols; c++) {
      var jx = (c === 0 || c === cols) ? 0 : (Math.random() - .5) * W / cols * .7, jy = (r === 0 || r === rows) ? 0 : (Math.random() - .5) * H / rows * .7;
      grid[r][c] = [c * W / cols + jx, r * H / rows + jy]; } }
    for (var r2 = 0; r2 < rows; r2++) for (var c2 = 0; c2 < cols; c2++) {
      var a = grid[r2][c2], b = grid[r2][c2 + 1], cc = grid[r2 + 1][c2 + 1], dd = grid[r2 + 1][c2];
      [[a, b, cc], [a, cc, dd]].forEach(function (t) {
        var cx = (t[0][0] + t[1][0] + t[2][0]) / 3, cy = (t[0][1] + t[1][1] + t[2][1]) / 3, dx = cx - tapX, dy = cy - tapY, dist = Math.sqrt(dx * dx + dy * dy) + 40;
        var power = 900 / (dist / 220 + 1);
        frags.push({ pts: t.map(function (p) { return [p[0] - cx, p[1] - cy]; }), x: cx, y: cy, vx: dx / dist * power * (.6 + Math.random() * .8), vy: dy / dist * power * .7 - 120 - Math.random() * 200,
          rot: 0, vr: (Math.random() - .5) * 6, delay: Math.min(dist / 1800, .4) });
      });
    }
    setTimeout(finish, 2600);
  }
  function frame(t) {
    var dt = Math.min((t - last) / 1000 || .016, .05); last = t;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "rgba(34,211,238,.55)";
    dust.forEach(function (p) { p.y -= dt * .02 * p.s; if (p.y < 0) p.y = 1; ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.r, 0, 7); ctx.fill(); });
    if (!broken) {
      ctx.strokeStyle = "rgba(200,235,255,.85)"; ctx.lineWidth = 1.2; ctx.shadowColor = "#3d8bff"; ctx.shadowBlur = 8;
      cracks.forEach(function (c) {
        var prog = Math.min((performance.now() - c.born) / 260, 1), n = Math.max(1, Math.ceil((c.pts.length - 1) * prog));
        ctx.beginPath(); ctx.moveTo(c.pts[0][0], c.pts[0][1]); for (var k = 1; k <= n; k++) ctx.lineTo(c.pts[k][0], c.pts[k][1]); ctx.stroke();
      });
      ctx.shadowBlur = 0;
    } else {
      frags.forEach(function (f) {
        if (f.delay > 0) { f.delay -= dt; return; }
        f.vy += 1900 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.rot += f.vr * dt;
        ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot); ctx.beginPath();
        f.pts.forEach(function (p, k) { k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
        ctx.fillStyle = "rgba(120,190,255,.16)"; ctx.fill(); ctx.strokeStyle = "rgba(200,235,255,.6)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      });
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  function tap(x, y) {
    if (broken) return;
    taps++; intro.dataset.stage = taps; tapX = x; tapY = y; addCracks(x, y); sound(false);
    if (taps >= TAPS) shatter();
  }
  intro.addEventListener("pointerdown", function (e) { if (e.target.closest(".intro-tools")) return; tap(e.clientX, e.clientY); });
  intro.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && !e.target.closest(".intro-tools")) { e.preventDefault(); tap(W / 2 + (Math.random() - .5) * 120, H / 2 + (Math.random() - .5) * 120); } });
  $("#skip").addEventListener("click", finish);
  $("#sound").addEventListener("click", function () {
    soundOn = !soundOn; this.textContent = "Sound: " + (soundOn ? "on" : "off"); this.setAttribute("aria-pressed", soundOn);
  });
  intro.focus();
})();

/* ---------- 10. REPLAY INTRO (footer button) ---------- */
(function () {
  var b = $("#replay-intro"); if (!b) return;
  b.addEventListener("click", function () {
    try { sessionStorage.removeItem("introSeen"); } catch (e) { /* ignore */ }
    location.replace(location.pathname);
  });
})();
