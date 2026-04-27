(function () {
  // Mobile nav toggle
  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.querySelector('[data-nav]');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('nav--open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('nav--open') ? 'true' : 'false');
    });
  }

  // Quote form (mailto fallback)
  var form = document.querySelector('[data-quote-form]');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var honeypot = form.querySelector('[name="website"]');
      if (honeypot && honeypot.value) { return; }

      var data = new FormData(form);
      var lines = [];
      data.forEach(function (value, key) {
        if (key === 'website') { return; }
        lines.push(key.toUpperCase() + ': ' + value);
      });
      var subject = encodeURIComponent('Website enquiry — ' + (data.get('name') || 'GAS quote request'));
      var body = encodeURIComponent(lines.join('\n\n'));
      var mailto = 'mailto:reception@gasworx.bloem.co.za?subject=' + subject + '&body=' + body;

      window.location.href = mailto;
      form.classList.add('is-success');
    });
  }

  // Fix #9 — Fade-up on scroll (Intersection Observer + safety fallback)
  var fadeNodes = document.querySelectorAll('[data-fade]');
  if (fadeNodes.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    fadeNodes.forEach(function (node) { io.observe(node); });
    // Safety: reveal everything if not triggered within 4s (covers print, screenshots, headless)
    setTimeout(function () {
      fadeNodes.forEach(function (node) { node.classList.add('is-visible'); });
    }, 4000);
  } else {
    fadeNodes.forEach(function (node) { node.classList.add('is-visible'); });
  }
})();
