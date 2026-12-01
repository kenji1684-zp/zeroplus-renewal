/**
 * ZERO PLUS - Main JavaScript
 * 株式会社ZERO PLUS | https://zero-plus.co.jp
 * ============================================
 * WordPress展開時は wp_enqueue_script() で読み込んでください
 * 例: wp_enqueue_script('zeroplus-js', get_template_directory_uri().'/assets/js/main.js', [], false, true);
 */

// カスタムカーソル（マウス操作の端末のみ）
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
if (cursor && ring && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let mx=0, my=0, rx=0, ry=0;
  document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; });
  (function animRing() {
    rx += (mx-rx)*0.15; ry += (my-ry)*0.15;
    cursor.style.left = mx+'px'; cursor.style.top = my+'px';
    ring.style.left = rx+'px'; ring.style.top = ry+'px';
    requestAnimationFrame(animRing);
  })();
}

  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  reveals.forEach(el => obs.observe(el));

  // About画像フワッと（スクロール連動）
  const aboutImg = document.querySelector('.about-img');
  if (aboutImg) {
    const imgObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('img-visible'); imgObs.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    imgObs.observe(aboutImg);
  }


// ===== Mobile hamburger menu =====
const navToggle = document.getElementById('navToggle');
const siteNav = document.querySelector('header nav');
if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const open = siteNav.classList.toggle('open');
    navToggle.classList.toggle('open', open);
    navToggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  siteNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    siteNav.classList.remove('open');
    navToggle.classList.remove('open');
    document.body.style.overflow = '';
  }));
  // 画面幅がPCサイズに戻ったらメニューを閉じる
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && siteNav.classList.contains('open')) {
      siteNav.classList.remove('open'); navToggle.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}
