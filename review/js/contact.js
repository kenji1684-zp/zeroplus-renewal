/* contact.html 専用スクリプト（元: page-contact.php 内の <script>） */
(function(){
  // chips
  document.querySelectorAll('.chip-group').forEach(function(g){
    var multi = g.dataset.multi === '1';
    var hidden = document.getElementById(g.dataset.target);
    g.querySelectorAll('.chip').forEach(function(c){
      c.addEventListener('click', function(){
        if (multi) { c.classList.toggle('sel'); }
        else { g.querySelectorAll('.chip').forEach(function(x){ x.classList.remove('sel'); }); c.classList.add('sel'); }
        var vals = [].map.call(g.querySelectorAll('.chip.sel'), function(x){ return x.textContent.trim(); });
        if (hidden) hidden.value = vals.join('、');
        g.closest('.field-block').classList.remove('has-err');
      });
    });
  });
  // step nav
  var s1 = document.getElementById('step1'), s2 = document.getElementById('step2');
  var inds = document.querySelectorAll('.wiz-step');
  var to2 = document.getElementById('toStep2');
  if (to2) to2.addEventListener('click', function(){
    var ok = true;
    ['zpCategory','zpServices','zpTiming'].forEach(function(id){
      var el = document.getElementById(id);
      var fb = document.querySelector('.chip-group[data-target="'+id+'"]').closest('.field-block');
      if (!el.value) { fb.classList.add('has-err'); ok = false; }
    });
    if (!ok) return;
    s1.classList.remove('on-step'); s2.classList.add('on-step');
    inds[0].classList.remove('is-active'); inds[1] && inds[1].classList.add('is-active');
    window.scrollTo({top:0, behavior:'smooth'});
  });
  var back = document.getElementById('backStep1');
  if (back) back.addEventListener('click', function(){
    s2.classList.remove('on-step'); s1.classList.add('on-step');
    inds[1] && inds[1].classList.remove('is-active'); inds[0].classList.add('is-active');
  });
  // submit validation
  var form = document.getElementById('zpContactForm');
  if (form) form.addEventListener('submit', function(e){
    var ok = true;
    form.querySelectorAll('[data-required]').forEach(function(inp){
      var row = inp.closest('.form-row');
      var bad = !inp.value.trim();
      if (inp.type === 'email' && !bad) bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value);
      if (inp.type === 'tel' && !bad) bad = !/^[0-9０-９+()\-\s]{9,}$/.test(inp.value);
      row.classList.toggle('has-err', bad);
      if (bad) ok = false;
    });
    var pv = document.getElementById('privacy');
    document.getElementById('privacyRow').classList.toggle('has-err', !pv.checked);
    if (!pv.checked) ok = false;
    if (!ok) e.preventDefault();
  });
})();

// 送信完了表示（?sent=1）
(function(){
  if (new URLSearchParams(location.search).get('sent') === '1') {
    var t = document.getElementById('formThanks'), w = document.getElementById('formWrap');
    if (t) t.hidden = false;
    if (w) w.hidden = true;
  }
})();
