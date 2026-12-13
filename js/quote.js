/* JMR Lifting — Request a Quote form (service landing pages + quote.html)
   Posts to the existing Formspree form (xblkaqzy) with fetch + JSON,
   validates only the essential fields, honours the _gotcha honeypot,
   and swaps the form for a "what happens next" thank-you panel. */
(function () {
  'use strict';
  var form = document.querySelector('form.lg-form');
  if (!form) return;

  var thanks = document.getElementById('lgThanks');
  var formError = document.getElementById('lgFormError');
  var submitBtn = form.querySelector('.lg-submit');
  var submitLabel = submitBtn ? submitBtn.textContent : '';

  // The optional fields live in <details id="lgMore">; open it when a link needs something inside it
  function openMore() { var d = document.getElementById('lgMore'); if (d) d.open = true; }

  // quote.html?topic=discussion ticks the free technical discussion box
  try {
    var topic = new URLSearchParams(location.search).get('topic');
    var free = document.getElementById('lg-free');
    if (topic === 'discussion' && free) { free.checked = true; openMore(); }
  } catch (e) { /* older browsers: leave default */ }
  // the in-page "Book a Free Technical Discussion" link on this page
  document.querySelectorAll('a[href="#quote"].btn-primary').forEach(function (a) {
    if (a.textContent.indexOf('Free Technical Discussion') !== -1) {
      a.addEventListener('click', function () { var f2 = document.getElementById('lg-free'); if (f2) f2.checked = true; openMore(); });
    }
  });

  // ---- Optional file upload: same Uploadcare widget the contact page already uses (lazy-loaded) ----
  var uploaded = [];
  var ucInput = form.querySelector('[role="uploadcare-uploader"]');
  var ucDisplay = document.getElementById('uploadedFiles');
  var ucLoading = false, ucInit = false;
  function initUc() {
    if (ucInit || !ucInput || !window.uploadcare) return;
    ucInit = true;
    var widget = window.uploadcare.MultipleWidget(ucInput);
    widget.onChange(function (group) {
      uploaded = []; if (ucDisplay) ucDisplay.innerHTML = '';
      if (!group) return;
      group.files().forEach(function (fp) {
        fp.done(function (info) {
          uploaded.push(info.name + ' — ' + info.cdnUrl);
          if (ucDisplay) { var d = document.createElement('div'); d.textContent = '✓ ' + info.name + ' (' + Math.round(info.size / 1024) + ' KB)'; ucDisplay.appendChild(d); }
        });
      });
    });
  }
  function loadUc() {
    if (ucLoading || !ucInput) return; ucLoading = true;
    var s = document.createElement('script');
    s.src = 'https://ucarecdn.com/libs/widget/3.x/uploadcare.full.min.js';
    s.async = true; s.onload = function () { window.UPLOADCARE_PUBLIC_KEY = '3fdf9877b625442661de'; initUc(); };
    document.head.appendChild(s);
  }
  if (ucInput) {
    window.UPLOADCARE_PUBLIC_KEY = '3fdf9877b625442661de'; window.UPLOADCARE_LOCALE = 'en';
    form.addEventListener('focusin', loadUc, { once: true });
    var more = document.getElementById('lgMore');
    if (more) more.addEventListener('toggle', function () { if (more.open) loadUc(); });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { loadUc(); io.disconnect(); } }, { rootMargin: '300px' });
      io.observe(form);
    } else { setTimeout(loadUc, 3000); }
  }

  function errEl(input) {
    var wrap = input.closest('.lg-field');
    return wrap ? wrap.querySelector('.lg-error') : null;
  }
  function setErr(input, msg) {
    input.setAttribute('aria-invalid', 'true');
    var el = errEl(input);
    if (el) { el.textContent = msg; el.classList.add('is-visible'); input.setAttribute('aria-describedby', el.id); }
  }
  function clearErr(input) {
    input.removeAttribute('aria-invalid');
    var el = errEl(input);
    if (el) { el.textContent = ''; el.classList.remove('is-visible'); }
  }
  function validate() {
    var ok = true, first = null;
    form.querySelectorAll('input[required], select[required], textarea[required], input[type="email"]').forEach(function (input) {
      clearErr(input);
      var v = (input.value || '').trim();
      if (input.required && !v) {
        setErr(input, 'Please fill this in.'); ok = false; if (!first) first = input; return;
      }
      if (input.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        setErr(input, 'Enter a valid email address.'); ok = false; if (!first) first = input;
      }
    });
    if (first) {
      first.focus({ preventScroll: true });
      first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return ok;
  }
  form.querySelectorAll('input, select, textarea').forEach(function (input) {
    ['input', 'change'].forEach(function (ev) {
      input.addEventListener(ev, function () { if ((input.value || '').trim()) clearErr(input); });
    });
  });

  function showThanks() {
    form.hidden = true;
    var intro = document.getElementById('lgFormIntro');
    if (intro) intro.hidden = true;
    if (thanks) {
      thanks.classList.add('is-visible');
      thanks.setAttribute('tabindex', '-1');
      thanks.focus({ preventScroll: true });
      thanks.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (formError) formError.classList.remove('is-visible');

    // Honeypot: bots fill _gotcha. Pretend success, send nothing.
    var hp = form.querySelector('[name="_gotcha"]');
    if (hp && hp.value) { showThanks(); return; }

    if (!validate()) {
      if (window.gtag) gtag('event', 'form_validation_error', { form: 'quote_request' });
      return;
    }
    submitBtn.disabled = true;
    submitBtn.setAttribute('aria-busy', 'true');
    submitBtn.textContent = 'Sending…';

    var fd = new FormData(form);
    if (uploaded.length) fd.set('attachments', uploaded.join('\n'));
    fetch(form.action, {
      method: 'POST',
      body: fd,
      headers: { 'Accept': 'application/json' }
    }).then(function (res) {
      if (!res.ok) throw new Error('Formspree ' + res.status);
      if (window.gtag) {
        var svc = form.querySelector('[name="service"]');
        gtag('event', 'form_submit', { form_id: 'jmr-quote-form', page_path: location.pathname });
        gtag('event', 'generate_lead', { value: 1, service: svc ? svc.value : '' });
      }
      showThanks();
    }).catch(function () {
      if (formError) formError.classList.add('is-visible');
      submitBtn.disabled = false;
      submitBtn.removeAttribute('aria-busy');
      submitBtn.textContent = submitLabel;
    });
  });
})();
