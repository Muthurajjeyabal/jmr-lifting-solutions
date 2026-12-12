/* JMR Insights — listing search/filter + article share. No third-party scripts. */
(function () {
  'use strict';

  /* ---- Copy-link buttons (article pages) ---- */
  document.querySelectorAll('.ins-share__copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-copy') || location.href;
      var done = function () { var t = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = t; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, fallback);
      else fallback();
      function fallback() {
        var ta = document.createElement('textarea'); ta.value = url; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { window.prompt('Copy this link:', url); }
        document.body.removeChild(ta);
      }
    });
  });

  /* ---- Listing: category chips + search ---- */
  var grid = document.getElementById('insGrid');
  var input = document.getElementById('insSearch');
  if (!grid || !input) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.ins-card'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.ins-chip[data-cat]'));
  var count = document.getElementById('insCount');
  var empty = document.getElementById('insEmpty');
  var reset = document.getElementById('insReset');
  var bodies = {};                       // slug -> lowercase article text (from posts.json)
  var state = { cat: 'all', q: '' };

  function apply(pushUrl) {
    var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    cards.forEach(function (c) {
      var hay = (c.getAttribute('data-text') || '') + ' ' + (bodies[c.getAttribute('data-slug')] || '');
      var ok = (state.cat === 'all' || c.getAttribute('data-cat') === state.cat) &&
               terms.every(function (t) { return hay.indexOf(t) !== -1; });
      c.hidden = !ok; if (ok) shown++;
    });
    chips.forEach(function (ch) {
      var on = ch.getAttribute('data-cat') === state.cat;
      ch.classList.toggle('is-active', on); ch.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (count) count.textContent = shown + ' article' + (shown === 1 ? '' : 's');
    if (empty) empty.hidden = shown !== 0 || cards.length === 0;
    if (pushUrl && window.history && history.replaceState) {
      var p = [];
      if (state.cat !== 'all') p.push('category=' + encodeURIComponent(state.cat));
      if (state.q) p.push('q=' + encodeURIComponent(state.q));
      history.replaceState(null, '', location.pathname + (p.length ? '?' + p.join('&') : ''));
    }
  }

  chips.forEach(function (ch) {
    ch.addEventListener('click', function () { state.cat = ch.getAttribute('data-cat'); apply(true); });
  });
  var timer;
  input.addEventListener('input', function () {
    clearTimeout(timer); timer = setTimeout(function () { state.q = input.value.trim(); apply(true); }, 120);
  });
  if (reset) reset.addEventListener('click', function () { state = { cat: 'all', q: '' }; input.value = ''; apply(true); });

  // initial state from the URL (?category=...&q=...)
  var params = new URLSearchParams(location.search);
  var c0 = params.get('category');
  if (c0 && chips.some(function (ch) { return ch.getAttribute('data-cat') === c0; })) state.cat = c0;
  if (params.get('q')) { state.q = params.get('q'); input.value = state.q; }
  apply(false);

  // full-text search uses posts.json when it can be loaded; titles/excerpts always work without it
  if (window.fetch) {
    fetch('/insights/posts.json', { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || !d.posts) return;
      d.posts.forEach(function (p) { bodies[p.slug] = p.text || ''; });
      apply(false);
    }).catch(function () {});
  }
})();
