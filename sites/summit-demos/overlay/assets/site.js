(function () {
  var live = document.getElementById('live');
  function say(t) { if (live) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); } }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacy(text); });
    }
    return legacy(text);
  }
  function legacy(text) {
    return new Promise(function (ok, no) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(ta); ta.select();
      var done = false;
      try { done = document.execCommand('copy'); } catch (e) {}
      ta.remove();
      done ? ok() : no();
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy]');
    if (!btn) return;
    var box = btn.closest('.prompt, .code');
    var code = box && box.querySelector('pre');
    if (!code) return;
    var label = btn.querySelector('.copy-label');
    clearTimeout(btn._t);
    copyText(code.textContent).then(function () {
      btn.dataset.state = 'copied'; label.textContent = 'Copied'; say('Copied to clipboard');
    }, function () {
      var r = document.createRange(); r.selectNodeContents(code);
      var s = getSelection(); s.removeAllRanges(); s.addRange(r);
      btn.dataset.state = 'failed'; label.textContent = 'Selected. Press ⌘C'; say('Text selected. Press Command C to copy.');
    }).then(function () {
      btn._t = setTimeout(function () { delete btn.dataset.state; label.textContent = 'Copy'; }, 1800);
    });
  });

  // The "?/10" meter: click a pip to set the score. It stays in this browser.
  document.querySelectorAll('[data-ask]').forEach(function (m) {
    var key = 'wit-score-' + m.dataset.ask;
    var out = m.querySelector('[data-score]');
    function paint(n) {
      m.querySelectorAll('.pip').forEach(function (p) {
        var on = n && +p.dataset.n <= n;
        p.classList.toggle('on', !!on);
        p.setAttribute('aria-pressed', String(+p.dataset.n === n));
      });
      out.textContent = n || '?';
      m.classList.toggle('set', !!n);
    }
    var saved = 0;
    try { saved = +localStorage.getItem(key) || 0; } catch (e) {}
    paint(saved);
    m.addEventListener('click', function (e) {
      var p = e.target.closest('.pip');
      if (!p) return;
      var n = +p.dataset.n;
      if (n === saved) n = 0;
      saved = n;
      try { n ? localStorage.setItem(key, n) : localStorage.removeItem(key); } catch (e2) {}
      paint(n);
      say(n ? 'Novelty set to ' + n + ' out of 10' : 'Novelty score cleared');
    });
  });
})();
