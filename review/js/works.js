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
    document.querySelectorAll(".zp-works .zpw-card").forEach(function (c) {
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
