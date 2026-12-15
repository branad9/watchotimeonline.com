/*
 * Shared site behaviour: theme switch, sticky navigation, back-to-top,
 * client-side search and the Google Forms contact form.
 */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;

  function ready(fn) {
    if (doc.readyState !== 'loading') fn();
    else doc.addEventListener('DOMContentLoaded', fn);
  }

  function meta(name) {
    var el = doc.querySelector('meta[name="' + name + '"]');
    return el ? el.getAttribute('content') : '';
  }

  /* --- Light / dark theme ------------------------------------------------ */

  function initTheme() {
    var key = meta('theme-storage-key') || 'site-theme';
    var toggles = doc.querySelectorAll('[data-theme-toggle]');
    if (!toggles.length) return;

    function apply(theme) {
      var dark = theme === 'dark';
      if (dark) root.setAttribute('data-theme', 'dark');
      else root.removeAttribute('data-theme');

      Array.prototype.forEach.call(toggles, function (btn) {
        btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
        btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
        btn.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
      });

      var themeMeta = doc.querySelector('meta[name="theme-color"]');
      if (themeMeta) {
        var colour = dark ? themeMeta.getAttribute('data-dark') : themeMeta.getAttribute('data-light');
        if (colour) themeMeta.setAttribute('content', colour);
      }
    }

    var stored = '';
    try { stored = localStorage.getItem(key) || ''; } catch (e) {}
    if (stored === 'dark' || stored === 'light') {
      apply(stored);
    } else {
      apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
    }

    Array.prototype.forEach.call(toggles, function (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        apply(next);
        try { localStorage.setItem(key, next); } catch (e) {}
      });
    });
  }

  /* --- Sticky navigation ------------------------------------------------- */

  function initNav() {
    var nav = doc.querySelector('[data-sticky-nav]');
    if (!nav) return;

    function onScroll() {
      nav.classList.toggle('is-scrolled', window.scrollY > 8);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    Array.prototype.forEach.call(nav.querySelectorAll('.nav-link, .page-link, .dropdown-item'), function (link) {
      link.addEventListener('click', function () {
        var open = nav.querySelector('.navbar-collapse.show');
        if (!open) return;
        if (window.jQuery) window.jQuery(open).collapse('hide');
        else open.classList.remove('show');
      });
    });
  }

  /* --- Back to top ------------------------------------------------------- */

  function initTop() {
    var btn = doc.getElementById('toTop');
    if (!btn) return;

    function onScroll() {
      var visible = window.scrollY > 420;
      btn.hidden = !visible;
      btn.classList.toggle('is-visible', visible);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --- Search ------------------------------------------------------------ */

  function initSearch() {
    var input = doc.getElementById('search-input');
    var results = doc.getElementById('search-results');
    var status = doc.getElementById('search-status');
    var form = doc.querySelector('.search-page-form');
    if (!input || !results) return;

    var indexUrl = meta('search-index');
    if (!indexUrl) return;

    var items = null;
    var loading = null;

    function load() {
      if (!loading) {
        loading = fetch(indexUrl).then(function (response) {
          if (!response.ok) throw new Error('Search index could not be loaded');
          return response.json();
        }).then(function (data) {
          items = data.filter(function (item) {
            return item && item.title && item.url;
          });
        });
      }
      return loading;
    }

    function normalise(value) {
      return (value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function makeSnippet(text, terms) {
      var clean = (text || '').replace(/\s+/g, ' ').trim();
      var lower = normalise(clean);
      var position = -1;

      terms.forEach(function (term) {
        var found = lower.indexOf(term);
        if (found !== -1 && (position === -1 || found < position)) position = found;
      });

      if (position === -1) position = 0;
      var start = Math.max(0, position - 60);
      var end = Math.min(clean.length, start + 200);
      return (start > 0 ? '…' : '') + clean.slice(start, end) + (end < clean.length ? '…' : '');
    }

    function render(query) {
      var q = normalise(query).trim();
      results.textContent = '';

      if (!q) {
        if (status) status.textContent = 'Type a word or phrase to search the site.';
        return;
      }

      var terms = q.split(/\s+/).filter(Boolean);
      var matches = items.map(function (item) {
        var title = normalise(item.title);
        var description = normalise(item.description);
        var content = normalise(item.content);
        var haystack = title + ' ' + description + ' ' + content;
        var score = 0;
        var all = true;

        terms.forEach(function (term) {
          if (haystack.indexOf(term) === -1) all = false;
          if (title.indexOf(term) !== -1) score += 12;
          if (description.indexOf(term) !== -1) score += 5;
          score += Math.min(content.split(term).length - 1, 6);
        });

        return all ? { item: item, score: score } : null;
      }).filter(Boolean).sort(function (a, b) {
        return b.score - a.score || a.item.title.localeCompare(b.item.title);
      }).slice(0, 24);

      if (!matches.length) {
        if (status) status.textContent = 'No results for “' + query.trim() + '”. Try a broader word.';
        return;
      }

      if (status) {
        status.textContent = matches.length + (matches.length === 1 ? ' result' : ' results') + ' for “' + query.trim() + '”.';
      }

      matches.forEach(function (match) {
        var li = doc.createElement('li');
        li.className = 'search-result';

        var link = doc.createElement('a');
        link.className = 'search-result-link';
        link.href = match.item.url;
        link.textContent = match.item.title;

        var kind = doc.createElement('span');
        kind.className = 'search-result-kind';
        kind.textContent = match.item.kind || 'Page';

        var snippet = doc.createElement('p');
        snippet.className = 'search-result-snippet';
        snippet.textContent = makeSnippet(match.item.description || match.item.content, terms);

        li.appendChild(link);
        li.appendChild(kind);
        li.appendChild(snippet);
        results.appendChild(li);
      });
    }

    function search(value) {
      load().then(function () { render(value); }).catch(function () {
        if (status) status.textContent = 'Search is unavailable right now. Please try again.';
      });
    }

    input.addEventListener('input', function () { search(input.value); });

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var value = input.value.trim();
        if (!value) return;
        history.replaceState(null, '', '?q=' + encodeURIComponent(value));
        search(value);
      });
    }

    var initial = '';
    try { initial = new URLSearchParams(window.location.search).get('q') || ''; } catch (e) {}
    input.value = initial;
    search(initial);
    input.focus();
  }

  /* --- Contact form ------------------------------------------------------ */

  function initContact() {
    var form = doc.getElementById('contact-form');
    if (!form) return;

    var frame = doc.getElementById('hidden_iframe');
    var status = doc.getElementById('form-status');
    var submitted = false;

    var rules = [
      {
        name: 'entry.634887006',
        test: function (value) { return /^\p{L}[\p{L} .'’\-]{1,59}$/u.test(value); },
        message: 'Please enter your name (2–60 letters; spaces, . \' and - allowed).'
      },
      {
        name: 'entry.2128444486',
        test: function (value) {
          return value.length <= 254 &&
            /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9\-]+(\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}$/.test(value);
        },
        message: 'Please enter a valid email address, like name@example.com.'
      },
      {
        name: 'entry.301719180',
        test: function (value) { return /^\+?[0-9][0-9 ()\-]{5,18}[0-9]$/.test(value); },
        message: 'Please enter a valid phone number.'
      },
      {
        name: 'entry.730635147',
        test: function (value) {
          return value.length >= 10 && value.length <= 2000 && !/(https?:\/\/|www\.)/i.test(value);
        },
        message: 'Please write 10–2000 characters, without links.'
      }
    ];

    rules.forEach(function (rule) {
      var field = form.elements[rule.name];
      if (!field) return;
      field.addEventListener('input', function () { this.setCustomValidity(''); });
    });

    form.addEventListener('submit', function (event) {
      if (form.elements.website && form.elements.website.value) {
        event.preventDefault();
        return;
      }

      var firstBad = null;

      rules.forEach(function (rule) {
        var field = form.elements[rule.name];
        if (!field) return;
        field.value = field.value.trim();
        var ok = field.value !== '' && rule.test(field.value);
        field.setCustomValidity(ok ? '' : rule.message);
        if (!ok && !firstBad) firstBad = field;
      });

      if (firstBad) {
        event.preventDefault();
        firstBad.reportValidity();
        return;
      }

      submitted = true;
    });

    if (frame && status) {
      frame.addEventListener('load', function () {
        if (!submitted) return;
        form.reset();
        form.hidden = true;
        status.hidden = false;
        submitted = false;
        status.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }

  ready(function () {
    initTheme();
    initNav();
    initTop();
    initSearch();
    initContact();
  });
})();
