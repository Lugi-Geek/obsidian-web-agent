(function () {
  var html = document.documentElement;
  var root = html.getAttribute('data-root') || '';
  var page = html.getAttribute('data-page') || 'index.html';
  var aktuell = html.getAttribute('lang') || 'de';
  var sprachen = ['de', 'en', 'fr', 'it', 'es', 'ro'];

  function merken(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lesen(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  // Erster Besuch auf der deutschen Startseite: Browsersprache verwenden
  if (aktuell === 'de' && !lesen('oa-sprache')) {
    var b = (navigator.languages && navigator.languages[0]) || navigator.language || 'de';
    b = b.slice(0, 2).toLowerCase();
    merken('oa-sprache', sprachen.indexOf(b) >= 0 ? b : 'de');
    if (b !== 'de' && sprachen.indexOf(b) >= 0) {
      location.replace(root + b + '/' + page + location.hash);
      return;
    }
  }

  var sel = document.getElementById('sprache');
  if (sel) {
    sel.addEventListener('change', function () {
      var z = sel.value;
      merken('oa-sprache', z);
      location.href = root + (z === 'de' ? '' : z + '/') + page + location.hash;
    });
  }

  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var offen = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', offen ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') menu.classList.remove('open');
    });
  }

  // Inhaltsverzeichnis im Wiki: aktuellen Abschnitt markieren
  var links = document.querySelectorAll('.toc a');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var obs = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          links.forEach(function (a) { a.classList.remove('on'); });
          map[e.target.id].classList.add('on');
        }
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    document.querySelectorAll('.article h2[id], .article h3[id]').forEach(function (h) { obs.observe(h); });
  }
})();
