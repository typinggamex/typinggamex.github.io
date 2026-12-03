/* ==========================================================================
   CYBERTYPER - Safe Navigation, Theme & Audio State Controller
   Uses safe DOM methods (no innerHTML) and validated localStorage reads.
   ========================================================================== */
(function () {
  var path = window.location.pathname.replace(/\\/g, '/');
  var isSubfolder = /\/(games|pages)\//i.test(path);
  var root = isSubfolder ? '..' : '.';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  function createSvgIcon(paths, cls) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', cls || 'icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    paths.forEach(function (d) {
      var el = document.createElementNS(SVG_NS, 'path');
      el.setAttribute('d', d);
      svg.appendChild(el);
    });
    return svg;
  }

  function buildLink(href, text, className, navKey) {
    var a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    if (className) a.className = className;
    if (navKey) a.setAttribute('data-nav', navKey);
    return a;
  }

  function safeReadStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {}
  }

  function applySavedTheme() {
    var saved = safeReadStorage('cyber_theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  }

  function getSavedMuted() {
    return safeReadStorage('cyber_muted') === 'true';
  }

  function mountHeader() {
    applySavedTheme();

    var header = document.querySelector('header.site-header');
    if (!header) {
      var container = document.querySelector('.wrap') || document.querySelector('.container') || document.body;
      header = document.createElement('header');
      header.className = 'site-header';
      container.insertBefore(header, container.firstChild);
    }

    if (!header.querySelector('#mainNav')) {
      header.textContent = '';

      var brand = document.createElement('a');
      brand.href = root + '/index.html';
      brand.className = 'brand';

      var logo = document.createElement('img');
      logo.src = root + '/image/logo.png';
      logo.alt = 'CYBERTYPER Logo';

      var brandText = document.createElement('div');
      var title = document.createElement('div');
      title.className = 'brand-name';
      title.textContent = 'CYBERTYPER';
      var sub = document.createElement('div');
      sub.className = 'brand-sub';
      sub.textContent = 'Typing & exam arcade';
      brandText.appendChild(title);
      brandText.appendChild(sub);

      brand.appendChild(logo);
      brand.appendChild(brandText);

      var nav = document.createElement('nav');
      nav.id = 'mainNav';
      nav.className = 'nav';
      nav.setAttribute('aria-label', 'Main Navigation');

      nav.appendChild(buildLink(root + '/index.html', 'Home', 'nav-link', 'home'));

      var dd = document.createElement('div');
      dd.className = 'dropdown';
      dd.id = 'gamesDropdown';

      var trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'nav-link';
      trigger.id = 'gamesTrigger';
      trigger.setAttribute('data-nav', 'games');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.appendChild(document.createTextNode('Games '));
      trigger.appendChild(createSvgIcon(['m6 9 6 6 6-6'], 'icon'));

      var menu = document.createElement('ul');
      menu.className = 'dropdown-menu';
      menu.setAttribute('aria-label', 'Games Submenu');

      var gameLinks = [
        ['Speed Typing Test', '/games/speed-test.html'],
        ['Clerk Desk Sprint', '/games/clerk-sprint.html'],
        ['Home-Row & Bigram Reflex', '/games/home-row-reflex.html'],
        ['Matra & Conjunct Blaster', '/games/hindi-matra-game.html'],
        ['Falling Words', '/games/falling-words.html'],
        ['Typing Race vs Bot', '/games/typing-race.html'],
        ['Falling Asteroids', '/games/asteroid-game.html']
      ];

      gameLinks.forEach(function (item) {
        var li = document.createElement('li');
        li.appendChild(buildLink(root + item[1], item[0], '', ''));
        menu.appendChild(li);
      });

      dd.appendChild(trigger);
      dd.appendChild(menu);
      nav.appendChild(dd);

      nav.appendChild(buildLink(root + '/pages/content.html', 'Guides', 'nav-link', 'news'));
      nav.appendChild(buildLink(root + '/pages/about.html', 'About', 'nav-link', 'about'));
      nav.appendChild(buildLink(root + '/pages/contact.html', 'Contact', 'nav-link', 'contact'));

      var actions = document.createElement('div');
      actions.className = 'actions';

      var themeBtn = document.createElement('button');
      themeBtn.type = 'button';
      themeBtn.id = 'themeToggleBtn';
      themeBtn.className = 'icon-btn theme-btn';
      themeBtn.setAttribute('aria-label', 'Toggle Theme');
      themeBtn.title = 'Toggle light or dark mode';
      themeBtn.appendChild(createSvgIcon([
        'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
        'M12 2v2', 'M12 20v2',
        'm4.93 4.93 1.41 1.41', 'm17.66 17.66 1.41 1.41',
        'M2 12h2', 'M20 12h2',
        'm6.34 17.66-1.41 1.41', 'm19.07 4.93-1.41 1.41'
      ], 'icon i-sun'));
      themeBtn.appendChild(createSvgIcon(['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'], 'icon i-moon'));

      var soundBtn = document.createElement('button');
      soundBtn.type = 'button';
      soundBtn.id = 'soundToggle';
      soundBtn.className = 'icon-btn sound-btn';
      soundBtn.setAttribute('aria-label', 'Toggle Sound');
      soundBtn.title = 'Mute or unmute sound';
      soundBtn.appendChild(createSvgIcon([
        'M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z',
        'M16 9a5 5 0 0 1 0 6',
        'M19.364 18.364a9 9 0 0 0 0-12.728'
      ], 'icon i-on'));
      soundBtn.appendChild(createSvgIcon([
        'M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z',
        'M22 9l-6 6',
        'M16 9l6 6'
      ], 'icon i-off'));

      var menuBtn = document.createElement('button');
      menuBtn.type = 'button';
      menuBtn.id = 'navToggle';
      menuBtn.className = 'icon-btn menu-btn';
      menuBtn.setAttribute('aria-label', 'Toggle Menu');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-controls', 'mainNav');
      menuBtn.appendChild(createSvgIcon(['M4 6h16', 'M4 12h16', 'M4 18h16'], 'icon'));

      actions.appendChild(themeBtn);
      actions.appendChild(soundBtn);
      actions.appendChild(menuBtn);

      header.appendChild(brand);
      header.appendChild(nav);
      header.appendChild(actions);
    }

    // Harden all external links automatically
    document.querySelectorAll('a[href]').forEach(function (link) {
      var href = link.getAttribute('href') || '';
      if (/^https?:\/\//i.test(href) && link.hostname !== window.location.hostname) {
        link.setAttribute('rel', 'noopener noreferrer');
      }
    });

    bindControls(header);
  }

  function bindControls(header) {
    var nav = header.querySelector('#mainNav');
    var navBtn = header.querySelector('#navToggle');
    var dd = header.querySelector('#gamesDropdown');
    var trigger = header.querySelector('#gamesTrigger');
    var themeBtn = header.querySelector('#themeToggleBtn');
    var soundBtn = header.querySelector('#soundToggle');

    if (navBtn && nav && !navBtn.dataset.bound) {
      navBtn.dataset.bound = '1';
      navBtn.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    if (trigger && dd && !trigger.dataset.bound) {
      trigger.dataset.bound = '1';
      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = dd.classList.toggle('open');
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('click', function (e) {
        if (!dd.contains(e.target)) {
          dd.classList.remove('open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
    }

    if (themeBtn && !themeBtn.dataset.bound) {
      themeBtn.dataset.bound = '1';
      themeBtn.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        safeWriteStorage('cyber_theme', next);
      });
    }

    if (soundBtn && !soundBtn.dataset.bound) {
      soundBtn.dataset.bound = '1';
      var muted = getSavedMuted();
      window.cyberMuted = muted;
      soundBtn.classList.toggle('muted', muted);
      soundBtn.addEventListener('click', function () {
        muted = !muted;
        window.cyberMuted = muted;
        safeWriteStorage('cyber_muted', String(muted));
        soundBtn.classList.toggle('muted', muted);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountHeader);
  } else {
    mountHeader();
  }
})();
