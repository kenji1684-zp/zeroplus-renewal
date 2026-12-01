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
