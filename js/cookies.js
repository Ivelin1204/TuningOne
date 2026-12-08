/* TuningOne — cookie consent
   Stores the visitor's choice in localStorage ("tuningone-consent").
   To load analytics/marketing scripts only after consent, use:
     onConsent('analytics', function () { ...load Google Analytics... });
*/
(function () {
  var KEY = 'tuningone-consent';
  var VERSION = 1;
  var listeners = [];

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      return c && c.v === VERSION ? c : null;
    } catch (e) { return null; }
  }
  function save(analytics, marketing) {
    var c = { v: VERSION, necessary: true, analytics: !!analytics, marketing: !!marketing, date: new Date().toISOString() };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    consent = c;
    fire();
    hideBanner();
    closeSettings();
  }
  function fire() {
    listeners.forEach(function (l) {
      if (!l.done && consent && consent[l.cat]) { l.done = true; l.fn(); }
    });
  }

  var consent = read();

  window.onConsent = function (cat, fn) { listeners.push({ cat: cat, fn: fn, done: false }); fire(); };
  window.getCookieConsent = function () { return consent; };

  var banner = document.createElement('div');
  banner.className = 'cookie-banner';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-label', 'Бисквитки');
  banner.innerHTML =
    '<div class="cookie-text">' +
      '<strong>Този сайт използва бисквитки</strong>' +
      '<p>Използваме необходими бисквитки, за да работи сайтът, и по избор аналитични и маркетингови, за да го подобряваме. ' +
      '<a href="cookies.html">Научи повече</a></p>' +
    '</div>' +
    '<div class="cookie-actions">' +
      '<button type="button" class="cookie-btn ghost" data-act="settings">Настройки</button>' +
      '<button type="button" class="cookie-btn outline" data-act="necessary">Само необходимите</button>' +
      '<button type="button" class="cookie-btn primary" data-act="all">Приемам всички</button>' +
    '</div>';

  var modal = document.createElement('div');
  modal.className = 'cookie-modal';
  modal.innerHTML =
    '<div class="cookie-modal-box" role="dialog" aria-modal="true" aria-labelledby="cookieModalTitle">' +
      '<button type="button" class="cookie-close" data-act="close" aria-label="Затвори">✕</button>' +
      '<h3 id="cookieModalTitle">Настройки на бисквитките</h3>' +
      '<p class="cookie-intro">Избери кои бисквитки да използваме. Можеш да промениш избора си по всяко време от линка в долната част на сайта.</p>' +
      row('necessary', 'Необходими', 'Нужни са, за да работи сайтът – запомнят избора ти за бисквитките и формите. Не могат да се изключат.', true) +
      row('analytics', 'Аналитични', 'Помагат ни да разберем кои страници и услуги се разглеждат най-много, за да подобряваме сайта.', false) +
      row('marketing', 'Маркетингови', 'Използват се за показване на подходящи реклами във Facebook, Google и други платформи.', false) +
      '<div class="cookie-modal-actions">' +
        '<button type="button" class="cookie-btn outline" data-act="save">Запази избора</button>' +
        '<button type="button" class="cookie-btn primary" data-act="all">Приемам всички</button>' +
      '</div>' +
    '</div>';

  function row(id, title, text, locked) {
    return '<label class="cookie-row">' +
      '<span class="cookie-row-text"><strong>' + title + '</strong><span>' + text + '</span></span>' +
      '<span class="cookie-switch"><input type="checkbox" id="ck-' + id + '"' + (locked ? ' checked disabled' : '') + '><span></span></span>' +
    '</label>';
  }

  function showBanner() { document.body.appendChild(banner); requestAnimationFrame(function () { banner.classList.add('show'); }); }
  function hideBanner() { banner.classList.remove('show'); setTimeout(function () { if (banner.parentNode) banner.remove(); }, 400); }
  function openSettings() {
    if (!modal.parentNode) document.body.appendChild(modal);
    document.getElementById('ck-analytics').checked = !!(consent && consent.analytics);
    document.getElementById('ck-marketing').checked = !!(consent && consent.marketing);
    requestAnimationFrame(function () { modal.classList.add('open'); });
  }
  function closeSettings() { modal.classList.remove('open'); }

  function handle(e) {
    var act = e.target.closest('[data-act]');
    if (!act) { if (e.target === modal) closeSettings(); return; }
    switch (act.getAttribute('data-act')) {
      case 'all': save(true, true); break;
      case 'necessary': save(false, false); break;
      case 'settings': openSettings(); break;
      case 'close': closeSettings(); break;
      case 'save': save(document.getElementById('ck-analytics').checked, document.getElementById('ck-marketing').checked); break;
    }
  }
  banner.addEventListener('click', handle);
  modal.addEventListener('click', handle);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSettings(); });

  window.openCookieSettings = openSettings;

  function init() { if (!consent) showBanner(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
