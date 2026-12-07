/* works.html 専用スクリプト（元: page-works.php 内の <script>） */
document.addEventListener("DOMContentLoaded", function () {
  var tabs = document.getElementById("zpw-tabs");
  if (tabs) {
  tabs.addEventListener("click", function (e) {
    var b = e.target.closest(".zpw-tab");
    if (!b) return;
    document.querySelectorAll(".zp-works .zpw-tab").forEach(function (t) { t.classList.remove("zpw-on"); });
    b.classList.add("zpw-on");
    var f = b.dataset.f;
    document.querySelectorAll("#zpw-p-meo .zpw-card").forEach(function (c) {
      c.style.display = (f === "all" || c.dataset.c === f) ? "flex" : "none";
    });
  });
  }
});
/* CLIENT-LIST-JS:START */
document.addEventListener("DOMContentLoaded", function () {
  var wall = document.querySelector(".zp-works .zpw-wall");
  if (!wall) return;
  var cells = Array.prototype.slice.call(wall.querySelectorAll(".zpw-cell"));
  var open = null;
  function place(panel, cell) {
    // クリックした業種と同じ行の最後のセルの直後に一覧を差し込む
    var top = cell.offsetTop, last = cell;
    cells.forEach(function (c) { if (c.offsetTop === top) last = c; });
    last.parentNode.insertBefore(panel, last.nextSibling);
  }
  function close() {
    if (!open) return;
    open.cell.setAttribute("aria-expanded", "false");
    open.panel.hidden = true;
    open = null;
  }
  cells.forEach(function (cell) {
    cell.addEventListener("click", function () {
      var panel = document.getElementById(cell.getAttribute("aria-controls"));
      if (!panel) return;
      var same = open && open.cell === cell;
      close();
      if (same) return;
      place(panel, cell);
      panel.hidden = false;
      cell.setAttribute("aria-expanded", "true");
      open = { cell: cell, panel: panel };
      var r = panel.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.8) {
        window.scrollTo({ top: window.pageYOffset + cell.getBoundingClientRect().top - 90, behavior: "smooth" });
      }
    });
  });
  wall.addEventListener("click", function (e) {
    if (e.target.closest(".zpw-ind-close")) { var c = open && open.cell; close(); if (c) c.focus(); }
  });
  var w = window.innerWidth;
  window.addEventListener("resize", function () {
    if (open && window.innerWidth !== w) { place(open.panel, open.cell); }
    w = window.innerWidth;
  });
});
/* CLIENT-LIST-JS:END */
/* WORKS-TABS-JS:START */
document.addEventListener("DOMContentLoaded", function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".zp-works .zpw-mtab"));
  if (!tabs.length) return;
  function show(key, push) {
    var found = false;
    tabs.forEach(function (t) {
      var on = t.dataset.key === key;
      if (on) found = true;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute("aria-controls"));
      if (p) p.hidden = !on;
    });
    if (!found) return show("meo", false);
    if (push && history.replaceState) history.replaceState(null, "", "#" + key);
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { show(t.dataset.key, true); });
    t.addEventListener("keydown", function (e) {
      var n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!n) return;
      var x = tabs[(i + n + tabs.length) % tabs.length];
      x.focus(); show(x.dataset.key, true);
    });
  });
  var h = (location.hash || "").replace("#", "");
  show(["meo", "web", "ads"].indexOf(h) >= 0 ? h : "meo", false);
  window.addEventListener("hashchange", function () {
    var k = location.hash.replace("#", "");
    if (["meo", "web", "ads"].indexOf(k) >= 0) show(k, false);
  });
});
/* WORKS-TABS-JS:END */
