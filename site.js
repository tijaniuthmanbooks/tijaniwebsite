(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var mb = $('.menu'), nav = $('.nav');
  if (mb) {
    mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
    $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); }); });
  }

  /* work filter */
  $$('[data-filter-group]').forEach(function (group) {
    var tabs = $$('.tab', group), target = $(group.getAttribute('data-filter-group'));
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x) { x.setAttribute('aria-pressed', x === t ? 'true' : 'false'); });
        var f = t.dataset.filter;
        $$('[data-cat]', target).forEach(function (c) { c.hidden = !(f === 'all' || c.dataset.cat.split(' ').indexOf(f) > -1); });
      });
    });
  });

  /* demo tabs */
  $$('[data-demo]').forEach(function (demo) {
    var tabs = $$('.tab', demo), panels = $$('.panel', demo);
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x) { x.setAttribute('aria-pressed', x === t ? 'true' : 'false'); });
        panels.forEach(function (p, j) { p.hidden = j !== i; });
      });
    });
  });

  /* formatting portfolio: show the first cards, reveal the rest on request */
  var grid = $('#pfGrid'), more = $('#pfMore');
  if (grid && more) {
    var limit = parseInt(grid.getAttribute('data-limit') || '8', 10), cards = $$('.pf-card', grid);
    if (cards.length > limit) {
      cards.forEach(function (c, i) { if (i >= limit) { c.hidden = true; } });
      $('#pfMoreWrap').hidden = false;
      more.addEventListener('click', function () { cards.forEach(function (c) { c.hidden = false; }); $('#pfMoreWrap').hidden = true; });
    }
  }

  /* marquee pause / play */
  var mq = $('.mq'), mqb = $('#mqToggle');
  if (mq && mqb) {
    mqb.addEventListener('click', function () {
      var p = mq.classList.toggle('paused');
      mqb.textContent = p ? 'Play the samples' : 'Pause the samples';
      mqb.setAttribute('aria-pressed', p ? 'true' : 'false');
    });
  }
})();

/* multi-step enquiry form */
document.querySelectorAll('form[data-steps]').forEach(function (f) {
  var steps = f.querySelectorAll('.step'), bars = f.querySelectorAll('.bars i'), cur = 0;
  function show(n) {
    cur = n;
    steps.forEach(function (s, i) { s.hidden = i !== n; });
    bars.forEach(function (b, i) { b.className = i <= n ? 'on' : ''; });
  }
  f.querySelectorAll('.next').forEach(function (b) {
    b.addEventListener('click', function () {
      var ok = true;
      steps[cur].querySelectorAll('input,select,textarea').forEach(function (el) { if (!el.checkValidity()) { el.reportValidity(); ok = false; } });
      if (ok) show(cur + 1);
    });
  });
  f.querySelectorAll('.back').forEach(function (b) { b.addEventListener('click', function () { show(cur - 1); }); });
});
