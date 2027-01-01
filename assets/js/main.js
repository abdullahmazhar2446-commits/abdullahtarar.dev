// Abdullah Tarar — abdullahtarar.dev
// Content is fully present in the HTML; this only adds menu and year.
(function () {
  var localRoot = window.portfolioLocalRoot || '';
  if (localRoot) {
    document.querySelectorAll('a[href^="/"]').forEach(function (link) {
      var destination = link.getAttribute('href');
      if (destination && destination.charAt(1) !== '/') link.setAttribute('href', localRoot + destination);
    });
  }
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('nav.main');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = 'Menu';
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = 'Menu';
        btn.focus();
      }
    });
  }
  var studyToggle = document.getElementById('study-toggle');
  if (studyToggle) {
    var studyWord = document.getElementById('study-word');
    var studyDetail = document.getElementById('study-detail');
    var studyExample = document.getElementById('study-example');
    var studyStatus = document.getElementById('study-status');
    var studyLabel = studyToggle.querySelector('.study-control-label');
    studyToggle.addEventListener('click', function () {
      var showEnglish = studyToggle.getAttribute('aria-pressed') !== 'true';
      studyToggle.setAttribute('aria-pressed', String(showEnglish));
      if (studyLabel) studyLabel.textContent = showEnglish ? 'Show German' : 'Reveal English';
      if (studyWord) studyWord.textContent = showEnglish ? 'the dog' : 'der Hund';
      if (studyDetail) studyDetail.textContent = showEnglish ? 'German · der Hund · masculine' : 'the dog · masculine';
      if (studyExample) studyExample.textContent = showEnglish
        ? 'German example: Der Hund läuft im Garten.'
        : 'Example: Der Hund läuft im Garten. — The dog is running in the garden.';
      if (studyStatus) studyStatus.textContent = showEnglish
        ? 'English translation shown: the dog. Activate Show German to flip back.'
        : 'German word shown: der Hund. Activate Reveal English to flip the card.';
      document.dispatchEvent(new CustomEvent('studycard:flip', { detail: { showEnglish: showEnglish } }));
    });
  }
  var sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -32px 0px', threshold: 0.06 });
    document.documentElement.classList.add('motion-ready');
    document.querySelectorAll('[data-reveal]').forEach(function (el) { revealObserver.observe(el); });
  }
  if ('IntersectionObserver' in window && nav) {
    var sectionLinks = new Map();
    nav.querySelectorAll('a[href*="#"]').forEach(function (link) {
      try {
        var sectionId = new URL(link.href).hash.slice(1);
        var section = document.getElementById(decodeURIComponent(sectionId));
        if (section) sectionLinks.set(section, link);
      } catch (error) {
        // An invalid optional navigation fragment should not affect page access.
      }
    });
    var activeSectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || !sectionLinks.has(entry.target)) return;
        sectionLinks.forEach(function (link) { link.removeAttribute('aria-current'); });
        sectionLinks.get(entry.target).setAttribute('aria-current', 'location');
      });
    }, { rootMargin: '-20% 0px -68% 0px', threshold: 0 });
    sectionLinks.forEach(function (_, section) { activeSectionObserver.observe(section); });
  }
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
