// モバイルメニュー
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");

if (navToggle && mobileNav) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    mobileNav.hidden = expanded;
  });

  // クリックで閉じる
  mobileNav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
}

// スクロールでふわっと表示
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("is-visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// フッター年
document.getElementById("year").textContent = new Date().getFullYear();

// デモ送信
function fakeSubmit(e){
  e.preventDefault();
  alert("送信（デモ）しました！WordPress化ではフォーム送信先（Contact Form 7等）を接続します。");
  return false;
}
window.fakeSubmit = fakeSubmit;
