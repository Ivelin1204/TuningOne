/* TuningOne — smooth scrolling with Lenis (https://github.com/darkroomengineering/lenis)
   - Wheel scrolling glides instead of jumping in steps.
   - Menu links, the scroll-down arrow and "back to top" glide to their target.
   - Modals, the order form, the AI chat and the cookie settings keep their own normal scroll.
   - Turned off for visitors with "reduce motion" enabled; falls back to native scroll if Lenis fails to load.
*/
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lenis = null;

  // Elements that scroll on their own: Lenis leaves them alone.
  var OWN_SCROLL = '.svc-modal, .order-modal, .ai-chat-panel, .cookie-modal, .cookie-banner, .mobile-menu';

  if (!reduceMotion && typeof window.Lenis === 'function') {
    lenis = new Lenis({
      autoRaf: true,
      duration: 1.1,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      wheelMultiplier: 1,
      prevent: function (node) { return !!(node.closest && node.closest(OWN_SCROLL)); }
    });
    window.lenis = lenis;

    // Pause the page while a modal locks scrolling (they set body overflow: hidden).
    new MutationObserver(function () {
      if (document.body.style.overflow === 'hidden') lenis.stop(); else lenis.start();
    }).observe(document.body, { attributes: true, attributeFilter: ['style'] });
  }

  function headerOffset() {
    var h = document.getElementById('header');
    return h ? h.offsetHeight : 0;
  }

  // Scroll to an element, a "#id" or a number (px). Used by buttons in index.html.
  window.smoothScrollTo = function (target) {
    var el = typeof target === 'string' ? document.querySelector(target) : target;
    if (typeof target === 'number') {
      if (lenis) lenis.scrollTo(target); else window.scrollTo({ top: target, behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }
    if (!el) return;
    var offset = el.id === 'hero' ? 0 : -headerOffset();
    if (lenis) {
      lenis.scrollTo(el, { offset: offset });
    } else {
      var top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  // Same-page links (#about, #services, ...) glide to the section, below the fixed header.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id.length < 2) return;            // href="#" — handled by its own onclick
    var el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    window.smoothScrollTo(el);
    if (history.replaceState) history.replaceState(null, '', id);
  });
})();
