(function () {
  var STORAGE_KEY = 'resume_lang';
  var docLang = document.documentElement.lang === 'en' ? 'en' : 'ko';

  function readPref() {
    try {
      var val = window.localStorage.getItem(STORAGE_KEY);
      return val === 'ko' || val === 'en' ? val : null;
    } catch (_) {
      return null;
    }
  }

  function savePref(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors (e.g., restricted private browsing).
    }
  }

  function detectBrowserLang() {
    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'ko'];
    var primary = String(list[0] || 'ko').toLowerCase();
    return primary.indexOf('ko') === 0 ? 'ko' : 'en';
  }

  function shouldAutoRedirectToEn() {
    if (docLang !== 'ko') return false;
    if (/bot|crawl|spider|slurp|mediapartners/i.test(navigator.userAgent || '')) return false;

    // Avoid bouncing back when a user switches from /en/ to KO with storage blocked.
    if (document.referrer) {
      try {
        var ref = new URL(document.referrer);
        if (ref.origin === window.location.origin && /^\/en(\/|$)/.test(ref.pathname)) {
          return false;
        }
      } catch (_) {
        // Ignore invalid referrer values.
      }
    }

    var saved = readPref();
    if (saved) return saved === 'en';
    return detectBrowserLang() === 'en';
  }

  if (shouldAutoRedirectToEn()) {
    var file = /\/details\.html$/i.test(window.location.pathname) ? 'details.html' : 'index.html';
    window.location.replace('en/' + file + window.location.search + window.location.hash);
    return;
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[data-lang-choice]');
    if (!link) return;
    var choice = link.getAttribute('data-lang-choice');
    if (choice === 'ko' || choice === 'en') {
      savePref(choice);
    }
  });
})();
