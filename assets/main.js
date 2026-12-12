(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }
  var form = document.querySelector('form[data-contact]');
  if (form) {
    var next = form.querySelector('input[name="_next"]');
    if (next) { next.value = new URL('thanks.html', location.href).href; }
    form.addEventListener('submit', function (e) {
      var err = form.querySelector('.form-err');
      var bad = null;
      form.querySelectorAll('[required]').forEach(function (el) {
        var ok = el.type === 'checkbox' ? el.checked : el.value.trim() !== '';
        if (el.type === 'email' && ok) { ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()); }
        el.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !bad) { bad = el; }
      });
      if (bad) {
        e.preventDefault();
        if (err) { err.classList.add('show'); }
        bad.focus();
      } else if (err) { err.classList.remove('show'); }
    });
  }
})();
