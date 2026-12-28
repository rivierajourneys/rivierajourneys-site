/* RIVIERA JOURNEYS - contact.js (2026-12-28)
 * Counts taps on WhatsApp, phone, e-mail and the enquiry form for /__ai-stats, and
 * marks each enquiry with the page and site it came from. It used to live in
 * cookie-consent.js, a file name that Brave and ad blockers refuse to load.
 * Loaded by nav.js on every page. No cookie, no storage, no identifier. */
(function () {
  if (window._rjContact) return;
  window._rjContact = true;

  // Anonymous contact counter (2026-12-24): tells /__ai-stats that a button was
  // tapped, on which page, and which site the visit came from. No cookie, no
  // storage, no identifier, so it runs whatever the consent choice.
  var VIA = (function () {
    var q = new URLSearchParams(location.search);
    if (q.get('via')) return q.get('via');
    var host = '';
    try { host = new URL(document.referrer).hostname; } catch (e) {}
    if (/(^|\.)rivierajourneys\.fr$/.test(host)) host = '';
    var hay = (host + ' ' + (q.get('utm_source') || '')).toLowerCase();
    var known = [['chatgpt', 'ChatGPT'], ['openai', 'ChatGPT'], ['perplexity', 'Perplexity'], ['gemini', 'Gemini'],
      ['copilot', 'Copilot'], ['claude', 'Claude'], ['mistral', 'Mistral'], ['meta.ai', 'Meta AI'], ['grok', 'Grok'],
      ['deepseek', 'DeepSeek'], ['google', 'Google'], ['bing', 'Bing'], ['duckduckgo', 'DuckDuckGo'], ['brave', 'Brave']];
    for (var i = 0; i < known.length; i++) if (hay.indexOf(known[i][0]) !== -1) return known[i][1];
    return host ? 'Other site' : '';
  })();
  function hit(kind) {
    try {
      var path = location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
      var body = kind + '|' + path + '|' + VIA;
      if (!(navigator.sendBeacon && navigator.sendBeacon('/__hit', body))) {
        fetch('/__hit', { method: 'POST', body: body, keepalive: true });
      }
    } catch (e) { /* counting must never break a page */ }
  }

  window.rjHit = hit;

  function setupContactTracking() {
    // The origin of the visit travels to the enquiry form in the link itself.
    if (VIA) document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[href^="/book"]');
      if (!a) return;
      var h = a.getAttribute('href');
      if (h.indexOf('via=') === -1) a.setAttribute('href', h + (h.indexOf('?') === -1 ? '?' : '&') + 'via=' + encodeURIComponent(VIA));
    }, true);
    if (/^\/book(\/|$)/.test(location.pathname)) hit('book');

    var pageId = window.location.pathname.replace(/\//g, '-').replace(/^-|-$/g, '') || 'home';

    // UTM-tag WhatsApp links so attribution survives the redirect.
    // Re-runs as nav.js injects the nav/footer, so dynamically added links are covered.
    function utmTag(a) {
      var href = a.getAttribute('href');
      if (href && href.indexOf('https://wa.me/') === 0 && href.indexOf('utm_') === -1) {
        var sep = href.indexOf('?') !== -1 ? '&' : '?';
        a.setAttribute('href', href + sep + 'utm_source=site&utm_medium=whatsapp&utm_campaign=' + pageId);
      }
    }
    function tagAll() { document.querySelectorAll('a[href^="https://wa.me/"]').forEach(utmTag); }
    tagAll();
    if (window.MutationObserver) {
      try {
        new MutationObserver(tagAll).observe(document.body, { childList: true, subtree: true });
      } catch (e) { /* noop */ }
    }

    // Delegated click tracking — catches current AND future contact links
    // (header/footer are injected by nav.js after this script boots).
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[href^="https://wa.me/"], a[href^="mailto:"], a[href^="tel:"]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      var linkType = href.indexOf('https://wa.me/') === 0 ? 'whatsapp'
                   : href.indexOf('mailto:') === 0 ? 'email'
                   : 'phone';
      hit(linkType);
      window.gtag && window.gtag('event', 'contact_click', {
        'contact_method': linkType,
        'page_path': window.location.pathname
      });
    }, true);
  }

  function setupFormTracking() {
    var bookForm = document.querySelector('form#form, form[action*="formspree"], form[action*="book"], form#book, form#enquiry, form#bookForm');
    if (bookForm) {
      // Capture the page a form was submitted from — Playbook v1.1 §8.4.
      // Hidden field rides along in the Formspree submission so each enquiry
      // shows its origin page (sharpens triage + which-page-converts insight).
      if (!bookForm.querySelector('input[name="Source page"]')) {
        var srcField = document.createElement('input');
        srcField.type = 'hidden';
        srcField.name = 'Source page';
        srcField.value = window.location.href;
        bookForm.appendChild(srcField);
      }

      // Referrer capture — Week-0 workplan, 2026-08-18. On /book the
      // "Source page" field only shows /book?service=..., which loses
      // the content page (or search engine) the visitor came from.
      if (!bookForm.querySelector('input[name="Came from"]')) {
        var refField = document.createElement('input');
        refField.type = 'hidden';
        refField.name = 'Came from';
        refField.value = document.referrer || 'direct / none';
        bookForm.appendChild(refField);
      }

      // Counted only when the form service has accepted the enquiry
      var okBox = document.getElementById('success');
      if (okBox && window.MutationObserver) {
        var mo = new MutationObserver(function () {
          if (okBox.style.display === 'flex' || okBox.style.display === 'block') { mo.disconnect(); hit('sent'); }
        });
        mo.observe(okBox, { attributes: true, attributeFilter: ['style'] });
      }

      bookForm.addEventListener('submit', function () {
        window.gtag && window.gtag('event', 'enquiry_submitted', {
          'page_path': window.location.pathname,
          'value': 1,
          'currency': 'EUR'
        });
      });
    }
  }

  function boot() { setupContactTracking(); setupFormTracking(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
