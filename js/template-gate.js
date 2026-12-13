/* JMR Lifting — template download gate (lift-plan-template.html)
   Visitors give name + email (+ optional company) and consent before the
   template download buttons are revealed. Details go to the existing
   Formspree form xblkaqzy. The device remembers the sign-up in localStorage. */
(function () {
  'use strict';
  var KEY = 'jmr_template_access';
  var root = document.documentElement;
  var form = document.getElementById('tgForm');
  var gate = document.getElementById('template-gate');
  var done = document.getElementById('tgDone');
  if (!form || !gate) return;

  var cards = Array.prototype.slice.call(document.querySelectorAll('a.tg-dl'));

  function remembered() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || 'null'); return !!(v && v.email); } catch (e) { return false; }
  }
  function remember(email) {
    try { localStorage.setItem(KEY, JSON.stringify({ email: email, at: new Date().toISOString() })); } catch (e) { /* private mode */ }
  }
  function unlock() {
    cards.forEach(function (a) {
      var file = a.getAttribute('data-file');
      var name = a.getAttribute('data-name') || '';
      a.setAttribute('href', file);
      if (/\.docx$/i.test(name)) { a.setAttribute('download', name); }
      else { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
    });
    cards.forEach(function (a) {
      a.setAttribute('aria-disabled', 'false');
      a.setAttribute('role', 'link');
      var c = a.querySelector('.dl-card__cta');
      if (c && c.getAttribute('data-label')) c.textContent = c.getAttribute('data-label');
    });
    root.classList.remove('tg-locked');
  }
  function startDownload(file, name) {
    if (!file) return;
    var a = document.createElement('a');
    a.href = file;
    if (/\.docx$/i.test(name)) a.setAttribute('download', name);
    else { a.target = '_blank'; a.rel = 'noopener'; }
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { a.remove(); }, 1000);
    if (window.gtag) gtag('event', 'file_download', { file_name: name, file_extension: (name.split('.').pop() || '') });
  }

  // Which template did the visitor come for? tools.html links to #simple, #method-statement, #offshore.
  var hashMap = { '#simple': 'JMR-Simple-Routine-Lift-Plan-v1', '#method-statement': 'JMR-Lifting-Method-Statement-v1', '#offshore': 'JMR-Offshore-Routine-Lift-Plan-v1' };
  var wanted = hashMap[location.hash] || 'JMR-Lift-Plan-Template-v1';
  var tplField = document.getElementById('tgTemplate');
  if (tplField) tplField.value = wanted;

  if (remembered()) {
    unlock();
    gate.hidden = true;
    if (done) { done.hidden = false; done.innerHTML = '<strong>Downloads unlocked.</strong> Tap a Word or PDF button to download.'; }
  } else {
    root.classList.add('tg-locked');
    cards.forEach(function (a) {
      var c = a.querySelector('.dl-card__cta');
      if (c) c.textContent = '\uD83D\uDD12 Enter email to unlock';
    });
  }

  // While locked, the download cards are visible but have no file link.
  // Tapping one takes the visitor to the form and shows a short hint.
  function goToForm() {
    var hint = document.getElementById('tgHint');
    if (hint) hint.hidden = false;
    gate.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { try { nameI.focus({ preventScroll: true }); } catch (e) { nameI.focus(); } }, 450);
  }
  cards.forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (a.getAttribute('href')) return; // unlocked: normal download
      e.preventDefault();
      goToForm();
    });
    a.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && !a.getAttribute('href')) { e.preventDefault(); goToForm(); }
    });
  });
  document.querySelectorAll('a.tg-unlock-link, #tgHeroBtn').forEach(function (l) {
    l.addEventListener('click', function (e) { e.preventDefault(); goToForm(); });
  });
  // Arrived from tools.html via #simple / #method-statement / #offshore while locked:
  // the browser jumps to that section, so offer the unlock link there (added in HTML).

  function setErr(input, errId, msg) {
    var el = document.getElementById(errId);
    if (msg) {
      input.setAttribute('aria-invalid', 'true');
      if (el) { el.textContent = msg; el.classList.add('is-visible'); }
    } else {
      input.removeAttribute('aria-invalid');
      if (el) { el.textContent = ''; el.classList.remove('is-visible'); }
    }
  }
  var nameI = document.getElementById('tg-name');
  var emailI = document.getElementById('tg-email');
  var consentI = document.getElementById('tg-consent');
  var consentWrap = document.getElementById('tgConsentWrap');
  var formError = document.getElementById('tgFormError');
  var btn = document.getElementById('tgSubmit');
  var btnLabel = btn ? btn.textContent : '';

  function validate() {
    var ok = true, first = null;
    var n = (nameI.value || '').trim();
    var e = (emailI.value || '').trim();
    setErr(nameI, 'tg-name-err', n ? '' : 'Please enter your name.');
    if (!n) { ok = false; first = first || nameI; }
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
    setErr(emailI, 'tg-email-err', emailOk ? '' : (e ? 'Enter a valid email address.' : 'Please enter your email.'));
    if (!emailOk) { ok = false; first = first || emailI; }
    var cErr = document.getElementById('tg-consent-err');
    if (!consentI.checked) {
      ok = false; first = first || consentI;
      consentWrap.classList.add('is-invalid');
      if (cErr) { cErr.textContent = 'Please tick the box to continue.'; cErr.classList.add('is-visible'); }
    } else {
      consentWrap.classList.remove('is-invalid');
      if (cErr) { cErr.textContent = ''; cErr.classList.remove('is-visible'); }
    }
    if (first) { first.focus({ preventScroll: true }); first.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    return ok;
  }
  [nameI, emailI, consentI].forEach(function (i) {
    i.addEventListener('input', function () { validate_clear(i); });
    i.addEventListener('change', function () { validate_clear(i); });
  });
  function validate_clear(i) {
    if (i === consentI) { if (i.checked) { consentWrap.classList.remove('is-invalid'); var c = document.getElementById('tg-consent-err'); if (c) { c.textContent = ''; c.classList.remove('is-visible'); } } return; }
    if ((i.value || '').trim()) setErr(i, i === nameI ? 'tg-name-err' : 'tg-email-err', '');
  }

  function success(email) {
    remember(email);
    unlock();
    gate.hidden = true;
    var heroCta = document.querySelector('.tg-hero-cta');
    if (heroCta) heroCta.style.display = 'none';
    if (done) {
      done.hidden = false;
      done.setAttribute('tabindex', '-1');
    }
    // Scroll so the "Your downloads are ready" message and the buttons are in view.
    var anchorEl = done || document.querySelector('.dl-grid');
    if (anchorEl) {
      var y = anchorEl.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      try { anchorEl.focus({ preventScroll: true }); } catch (e) {}
    }
    var grids = document.querySelectorAll('.dl-grid');
    grids.forEach(function (g) { g.classList.add('tg-highlight'); });
    setTimeout(function () { grids.forEach(function (g) { g.classList.remove('tg-highlight'); }); }, 4000);
    // No automatic download: mobile browsers often block programmatic downloads.
    // The revealed buttons are real <a href download> links the visitor taps.
  }

  // Lead delivery -------------------------------------------------------
  // 1) Try AJAX (fetch, Accept: application/json).
  // 2) If that fails for any reason (network, blocked request, HTTP error),
  //    send the same data again as a normal form POST into a hidden iframe.
  //    The visitor always gets the downloads after a valid submit.
  function postViaIframe(fd) {
    try {
      var ifr = document.createElement('iframe');
      ifr.name = 'tgLeadFrame';
      ifr.setAttribute('aria-hidden', 'true');
      ifr.style.display = 'none';
      document.body.appendChild(ifr);
      var f2 = document.createElement('form');
      f2.method = 'POST';
      f2.action = form.action;
      f2.target = 'tgLeadFrame';
      f2.style.display = 'none';
      fd.forEach(function (v, k) {
        if (typeof v !== 'string') return;
        var i = document.createElement('input');
        i.type = 'hidden'; i.name = k; i.value = v;
        f2.appendChild(i);
      });
      document.body.appendChild(f2);
      f2.submit();
      setTimeout(function () { f2.remove(); ifr.remove(); }, 20000);
      return true;
    } catch (e) {
      console.error('[template-gate] iframe fallback failed', e);
      return false;
    }
  }

  function finish(email, delivered) {
    // Only a total delivery failure (AJAX and the normal POST fallback both failed) shows the error note.
    if (delivered === 'none' && formError) formError.classList.add('is-visible');
    try {
      if (window.gtag) {
        gtag('event', 'generate_lead', { value: 1, form_id: 'template_download', template: tplField ? tplField.value : '', delivered: delivered });
        gtag('event', 'template_download', { template: tplField ? tplField.value : '', page_path: location.pathname });
      }
    } catch (e) { console.warn('[template-gate] analytics error', e); }
    try {
      success(email);
    } catch (e) {
      // Never show the "could not send" error for a UI problem: make sure downloads are unlocked.
      console.error('[template-gate] error while showing the downloads', e);
      try { remember(email); unlock(); gate.hidden = true; if (done) done.hidden = false; } catch (e2) { console.error('[template-gate] unlock failed', e2); }
    }
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (formError) formError.classList.remove('is-visible');
    var hp = form.querySelector('[name="_gotcha"]');
    var email = (emailI.value || '').trim();
    if (hp && hp.value) { success(email || 'bot'); return; }
    if (!validate()) {
      if (window.gtag) gtag('event', 'form_validation_error', { form: 'template_download' });
      return;
    }
    var subj = document.getElementById('tgSubject');
    if (subj) subj.value = 'Template download \u2013 ' + (nameI.value || '').trim();
    btn.disabled = true; btn.textContent = 'Sending\u2026';
    var fd = new FormData(form);

    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 15000) : null;
    var opts = { method: 'POST', body: fd, headers: { 'Accept': 'application/json' } };
    if (ctrl) opts.signal = ctrl.signal;

    fetch(form.action, opts)
      .then(function (res) {
        if (timer) clearTimeout(timer);
        if (res.ok) { finish(email, 'ajax'); return; }
        return res.text().catch(function () { return ''; }).then(function (body) {
          console.error('[template-gate] Formspree AJAX returned HTTP ' + res.status, body);
          var sent = postViaIframe(fd);
          console.warn('[template-gate] retried lead via normal form POST in hidden iframe:', sent);
          finish(email, sent ? 'iframe' : 'none');
        });
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        console.error('[template-gate] Formspree AJAX request failed', err);
        var sent = postViaIframe(fd);
        console.warn('[template-gate] retried lead via normal form POST in hidden iframe:', sent);
        finish(email, sent ? 'iframe' : 'none');
      });
  });

  // Keyboard: cards are anchors without href until unlocked
  cards.forEach(function (a) {
    a.addEventListener('keydown', function (e) { if (e.key === 'Enter' && a.getAttribute('href')) { /* default */ } });
  });
})();
