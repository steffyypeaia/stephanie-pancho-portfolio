/* Portfolio script
   Flow: fetch data/portfolio.json -> check response.ok -> response.json() -> render into the page.
   Every repeating element is built with array methods, so adding an item to the JSON needs no code change. */
(function () {
  'use strict';

  var DATA_URL = 'data/portfolio.json'; /* relative path: works under a GitHub Pages repo subpath */
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Small DOM helper ---------- */
  function el(tag, opts, children) {
    var node = document.createElement(tag);
    opts = opts || {};
    if (opts.className) node.className = opts.className;
    if (opts.text != null) node.textContent = opts.text;
    if (opts.attrs) Object.keys(opts.attrs).forEach(function (k) { node.setAttribute(k, opts.attrs[k]); });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }
  function fill(parent, nodes) {
    parent.textContent = '';
    nodes.forEach(function (n) { parent.appendChild(n); });
  }

  /* ---------- Loading and error states ---------- */
  var statusBox = $('status');
  var statusText = $('statusText');
  function showLoading() {
    statusBox.hidden = false;
    statusBox.classList.remove('is-error');
    statusText.textContent = 'Loading portfolio…';
    var old = statusBox.querySelector('.retry');
    if (old) old.remove();
  }
  function showError(err) {
    statusBox.hidden = false;
    statusBox.classList.add('is-error');
    var hint = location.protocol === 'file:'
      ? ' Browsers block loading JSON from a file. Open the site through a local server or GitHub Pages.'
      : ' Check your connection and try again.';
    statusText.textContent = 'Sorry, the portfolio content could not be loaded.' + hint;
    if (!statusBox.querySelector('.retry')) {
      var btn = el('button', { className: 'btn btn-sm retry', text: 'Try again', attrs: { type: 'button' } });
      btn.addEventListener('click', init);
      statusBox.appendChild(btn);
    }
    if (window.console) console.error('Portfolio load failed:', err);
  }

  /* ---------- Fetch ---------- */
  async function loadData() {
    var response = await fetch(DATA_URL, { cache: 'no-cache' });
    if (!response.ok) throw new Error('HTTP ' + response.status + ' while loading ' + DATA_URL);
    return response.json();
  }

  /* ---------- Rendering ---------- */
  function renderSite(site, info) {
    document.title = site.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', site.description);
    $('brand').textContent = site.brand;
    $('footerText').textContent = site.copyright;
  }

  function renderHero(p) {
    $('heroGreeting').textContent = p.greeting;
    var h1 = $('heroTitle');
    var parts = p.name.split(' ');
    h1.textContent = '';
    h1.appendChild(document.createTextNode('Hi, I’m '));
    h1.appendChild(el('em', { text: (p.firstName || parts[0]) + '.' }));
    $('heroRole').textContent = p.role;
    $('heroTagline').textContent = p.tagline;
    fill($('heroChips'), (p.highlights || []).map(function (t) { return el('li', { text: t }); }));
    var actions = [];
    if (p.cta) actions.push(el('a', { className: 'btn btn-primary', text: p.cta.label, attrs: { href: p.cta.href } }));
    if (p.secondaryCta) actions.push(el('a', { className: 'btn', text: p.secondaryCta.label, attrs: { href: p.secondaryCta.href } }));
    fill($('heroActions'), actions);
    var img = $('heroImage');
    img.src = p.image; img.alt = p.imageAlt || 'Portrait of ' + p.name;
    var st = p.stickers || [];
    $('stickerA').textContent = st[0] || ''; $('stickerA').hidden = !st[0];
    $('stickerB').textContent = st[1] || ''; $('stickerB').hidden = !st[1];
  }

  function renderAbout(p) {
    fill($('aboutText'), p.about.map(function (t) { return el('p', { text: t }); }));
    fill($('interestList'), (p.interests || []).map(function (t) { return el('li', { text: t }); }));
    $('goalsText').textContent = p.goals;
    fill($('factList'), (p.facts || []).map(function (f) {
      return el('div', { className: 'fact' }, [el('dt', { text: f.label }), el('dd', { text: f.value })]);
    }));
  }

  function renderSkills(skills) {
    fill($('skillList'), skills.map(function (group) {
      return el('div', { className: 'skill-group' }, [
        el('h3', { text: group.category }),
        el('ul', { className: 'pills' }, group.items.map(function (i) { return el('li', { text: i }); }))
      ]);
    }));
  }

  function renderEducation(list) {
    fill($('educationList'), list.map(function (e) {
      return el('article', { className: 'edu' }, [
        el('p', { className: 'label', text: e.years }),
        el('h3', { text: e.program }),
        el('p', { className: 'edu-school', text: e.institution }),
        el('p', { text: e.description })
      ]);
    }));
  }

  function renderProjects(projects) {
    fill($('projectList'), projects.map(function (pr) {
      var img = el('img', { attrs: { src: pr.image, alt: pr.imageAlt || pr.title, width: '1200', height: '800' } });
      var link = el('a', { className: 'btn btn-sm project-link', text: 'View project', attrs: { href: pr.link, target: '_blank', rel: 'noopener' } });
      link.appendChild(el('span', { className: 'sr-only', text: ': ' + pr.title }));
      var card = el('article', { className: 'project' }, [
        el('div', { className: 'project-img' }, [img]),
        el('div', { className: 'project-top' }, [
          el('span', { className: 'label', text: pr.label || '' }),
          el('span', { className: 'label', text: pr.year || '' })
        ]),
        el('h3', { text: pr.title }),
        el('p', { text: pr.description }),
        el('ul', { className: 'tags' }, pr.technologies.map(function (t) { return el('li', { text: t }); })),
        link
      ]);
      card.dataset.cat = pr.category || '';
      card.dataset.search = [pr.title, pr.description, pr.label, pr.technologies.join(' ')].join(' ').toLowerCase();
      return card;
    }));
  }

  function renderContact(contact, links) {
    var a = $('emailLink');
    a.textContent = contact.email; a.href = 'mailto:' + contact.email;
    $('contactNote').textContent = contact.note;
    fill($('socialList'), links.map(function (l) {
      return el('li', {}, [el('a', { text: l.label, attrs: { href: l.url, target: '_blank', rel: 'noopener' } })]);
    }));
  }


  /* ---------- Interactions ---------- */

  /* 1. Dark / light theme (remembered) */
  function initTheme() {
    try {
      var saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved);
    } catch (e) {}
    $('themeBtn').addEventListener('click', function () {
      var cur = root.getAttribute('data-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = cur === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      if (window.__redrawDemo) window.__redrawDemo();
    });
  }

  /* 2. Mobile menu */
  function initMenu() {
    var btn = $('menuBtn'), nav = $('siteNav');
    function set(open) {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function () { set(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });
  }

  /* 3 + 4. Project filter (buttons built from the data) and search */
  function initProjects(projects, categories) {
    var filterBox = $('filters'), search = $('projectSearch'), none = $('noResults');
    var cards = Array.prototype.slice.call(document.querySelectorAll('#projectList .project'));
    var labels = {};
    (categories || []).forEach(function (c) { labels[c.id] = c.label; });
    var ids = [];
    projects.forEach(function (p) { if (p.category && ids.indexOf(p.category) === -1) ids.push(p.category); });
    var current = 'all';

    function apply() {
      var q = search.value.trim().toLowerCase(), shown = 0, palette = ['--lav', '--sky', '--mint', '--pink'];
      cards.forEach(function (card) {
        var ok = (current === 'all' || card.dataset.cat === current) && (!q || card.dataset.search.indexOf(q) !== -1);
        card.hidden = !ok;
        if (ok) { card.style.background = 'var(' + palette[shown % palette.length] + ')'; shown++; }
      });
      none.hidden = shown !== 0;
    }
    var buttons = ['all'].concat(ids).map(function (id) {
      var label = id === 'all' ? 'All' : (labels[id] || id.charAt(0).toUpperCase() + id.slice(1));
      var b = el('button', { text: label, attrs: { type: 'button', 'aria-pressed': id === 'all' ? 'true' : 'false' } });
      b.addEventListener('click', function () {
        current = id;
        buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        apply();
      });
      return b;
    });
    fill(filterBox, buttons);
    search.addEventListener('input', apply);
    apply();
  }

  /* 5. Active nav link while scrolling */
  function initActiveNav() {
    var links = document.querySelectorAll('[data-nav]');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.dataset.nav === en.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = $(a.dataset.nav); if (s) io.observe(s); });
  }

  /* 6. Back-to-top button */
  function initToTop() {
    var btn = $('toTop');
    function onScroll() { btn.hidden = window.scrollY < 600; }
    window.addEventListener('scroll', onScroll, { passive: true });
    btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });
    onScroll();
  }

  /* 7. Copy email */
  function initCopy(email) {
    var status = $('copyStatus');
    $('copyBtn').addEventListener('click', function () {
      function fallback() {
        var range = document.createRange();
        range.selectNodeContents($('emailLink'));
        var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
        status.textContent = 'Address selected. Copy it with your keyboard.';
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () { status.textContent = 'Copied to your clipboard.'; }, fallback);
      } else fallback();
    });
  }

  /* ---------- Start ---------- */
  var interactionsReady = false;
  async function init() {
    showLoading();
    try {
      var data = await loadData();
      renderSite(data.site, data.personalInfo);
      renderHero(data.personalInfo);
      renderAbout(data.personalInfo);
      renderProjects(data.projects);
      renderSkills(data.skills);
      renderEducation(data.education);
      renderContact(data.contact, data.socialLinks);
      document.querySelectorAll('main > section').forEach(function (s) { s.hidden = false; });
      statusBox.hidden = true;
      initProjects(data.projects, data.projectCategories);
      if (!interactionsReady) {
        interactionsReady = true;
        initMenu(); initActiveNav(); initToTop(); initCopy(data.contact.email);
      }
    } catch (err) {
      showError(err);
    }
  }
  initTheme();
  init();
})();
