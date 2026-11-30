(function () {
  var root = document.documentElement;

  // Theme toggle (remembers choice; falls back to OS preference)
  var btn = document.querySelector('.theme-toggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Header border once scrolled
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Blog topic filter
  var filters = document.querySelectorAll('[data-filter]');
  if (filters.length) {
    var apply = function (f) {
      filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === f)); });
      document.querySelectorAll('.year-group').forEach(function (g) {
        var visible = 0;
        g.querySelectorAll('.post-item').forEach(function (li) {
          var show = f === 'all' || (' ' + li.dataset.cats + ' ').indexOf(' ' + f + ' ') > -1;
          li.hidden = !show;
          if (show) visible++;
        });
        g.hidden = visible === 0;
      });
    };
    filters.forEach(function (b) { b.addEventListener('click', function () { apply(b.dataset.filter); }); });
  }

  // Copy buttons on code blocks
  document.querySelectorAll('.prose div.highlighter-rouge').forEach(function (block) {
    var code = block.querySelector('pre');
    if (!code || !navigator.clipboard) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'copy-btn';
    b.textContent = 'copy';
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(code.innerText.replace(/\n$/, '')).then(function () {
        b.textContent = 'copied';
        setTimeout(function () { b.textContent = 'copy'; }, 1400);
      });
    });
    block.appendChild(b);
  });

  // Résumé "Download PDF"
  var print = document.querySelector('[data-print]');
  if (print) print.addEventListener('click', function () { window.print(); });
})();
