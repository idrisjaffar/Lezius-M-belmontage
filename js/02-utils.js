/* =====================================================================
   02 · UTILITIES, THEME, LANGUAGE, MENU, DROPDOWNS, SCROLL FX & MOTION
   Shared namespace: window.RaphisApp
   Depends on: js/01-config.js
   Load order: 2 of 4
   ===================================================================== */
(function (window, document) {
  'use strict';

  var App = window.RaphisApp = window.RaphisApp || {};
  var root = document.documentElement;

  App.lang = 'de';

  /* ═══════════════════════════════════════════════════════════════
     02.01 · DOM, STORAGE & OBJECT UTILITIES
     ═══════════════════════════════════════════════════════════════ */
  function $(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }

  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  function hasOwn(obj, key) {
    return !!obj && Object.prototype.hasOwnProperty.call(obj, key);
  }

  function safeGet(key) {
    if (!key) return null;
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function safeSet(key, val) {
    if (!key) return;
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  function safeRemove(key) {
    if (!key) return;
    try { localStorage.removeItem(key); } catch (e) {}
  }

  function cloneFlat(obj) {
    var out = {};
    if (!obj || typeof obj !== 'object') return out;
    Object.keys(obj).forEach(function (k) {
      out[k] = obj[k];
    });
    return out;
  }

  function prefersReduced() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
    catch (e) { return false; }
  }

  function isTouch() {
    try { return !!(window.matchMedia && window.matchMedia('(hover: none)').matches); }
    catch (e) { return false; }
  }

  function debounce(fn, ms) {
    var timer;
    return function () {
      var ctx = this;
      var args = arguments;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(ctx, args); }, ms || 120);
    };
  }

  function getFocusable(container) {
    if (!container) return [];
    return $$('a[href]:not([hidden]), button:not([disabled]):not([hidden]), input:not([disabled]):not([hidden]), select:not([disabled]):not([hidden]), textarea:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"]):not([hidden])', container)
      .filter(function (el) {
        return el.offsetParent !== null || el === document.activeElement;
      });
  }

  /* ═══════════════════════════════════════════════════════════════
     02.02 · FORMATTING, I18N HELPERS, CLIPBOARD & TOAST
     ═══════════════════════════════════════════════════════════════ */
  function t(key, vars) {
    var i18n = App.I18N || {};
    var dict = i18n[App.lang] || i18n.de || {};
    var fallback = i18n.de || {};
    var s = hasOwn(dict, key) ? dict[key] : (hasOwn(fallback, key) ? fallback[key] : key);
    if (vars && typeof vars === 'object') {
      Object.keys(vars).forEach(function (k) {
        s = String(s).split('{' + k + '}').join(String(vars[k]));
      });
    }
    return s;
  }

  function tItem(item, field) {
    if (!item) return '';
    var d = item[App.lang] || item.de;
    return (d && d[field]) || '';
  }

  function fmtEur(n) {
    var val = Math.round(Number(n) || 0);
    return val.toLocaleString(App.lang === 'de' ? 'de-DE' : 'en-GB') + ' €';
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function waLink(msg) {
    var phone = (App.CONFIG && App.CONFIG.phoneIntl) || '491608194018';
    return 'https://wa.me/' + phone + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }

  function closeAllNavDropdowns(restoreTriggerFocus) {
    var restored = null;
    $$('.nav-dd.open').forEach(function (dd) {
      var btn = dd.querySelector('.nav-dd-btn');
      if (restoreTriggerFocus && dd.contains(document.activeElement) && btn) {
        restored = btn;
      }
      dd.classList.remove('open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
    if (restored && typeof restored.focus === 'function') {
      restored.focus();
    }
  }

  function closeMobileSheetQuietly() {
    var receipt = $('#mkReceipt');
    if (!receipt || !receipt.classList.contains('sheet-open')) return;
    receipt.classList.remove('sheet-open');
    var mb = $('#mkMobBar');
    var sb = $('#mkSheetBackdrop');
    if (mb) mb.setAttribute('aria-expanded', 'false');
    if (sb) {
      sb.classList.remove('open');
      sb.setAttribute('aria-hidden', 'true');
    }
    syncBodyLock();
  }

  function scrollToEl(id) {
    /* Close overlays BEFORE computing scroll target */
    closeAllNavDropdowns(false);
    if ($('#mobileMenu') && $('#mobileMenu').classList.contains('open')) {
      closeMenu(false);
    }
    closeMobileSheetQuietly();

    if (id === 'top') {
      requestAnimationFrame(function () {
        root.classList.remove('no-smooth-scroll');
        window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
      });
      return;
    }

    var el = id ? document.getElementById(id) : null;
    if (!el) return;

    requestAnimationFrame(function () {
      root.classList.remove('no-smooth-scroll');
      var offset = (App.CONFIG && App.CONFIG.navOffset) || 80;
      var top = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: prefersReduced() ? 'auto' : 'smooth' });
    });
  }

  function toast(msg) {
    var el = $('#toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.setAttribute('aria-atomic', 'true');
      document.body.appendChild(el);
    }
    el.textContent = String(msg || '');
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function () {
      el.classList.remove('show');
    }, 2400);
  }

  function copyText(text, msg) {
    if (text == null) return;
    var str = String(text);

    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = str;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '-9999px';
      ta.style.opacity = '0';
      ta.style.pointerEvents = 'none';
      document.body.appendChild(ta);
      if (typeof ta.focus === 'function') {
        try { ta.focus({ preventScroll: true }); } catch (e) {}
      }
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      if (ok && msg) toast(msg);
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(str).then(function () {
        if (msg) toast(msg);
      }, fallback);
    } else {
      fallback();
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     02.03 · THEME MANAGEMENT
     ═══════════════════════════════════════════════════════════════ */
  function setSvgUseHref(svgEl, href) {
    if (!svgEl) return;
    var useEl = svgEl.querySelector('use');
    if (useEl) {
      useEl.setAttribute('href', href);
    } else {
      svgEl.innerHTML = '<use href="' + href + '"/>';
    }
  }

  function syncTheme() {
    var dark = (root.getAttribute('data-theme') || 'light') === 'dark';
    var href = '#i-' + (dark ? 'sun' : 'moon');
    var isEn = App.lang === 'en';

    setSvgUseHref($('#themeIcon'), href);
    setSvgUseHref($('#footerThemeIcon'), href);

    var m = $('#themeColor');
    if (m) {
      var cssPaper = '';
      try { cssPaper = window.getComputedStyle(root).getPropertyValue('--paper').trim(); } catch (e) {}
      var validHex = /^#[0-9a-f]{3,8}$/i.test(cssPaper);
      m.setAttribute('content', validHex ? cssPaper : (dark ? '#0C0B09' : '#F8F6F1'));
    }

    var lbl = $('#footerThemeLbl');
    if (lbl) {
      lbl.textContent = dark ? (isEn ? 'Light' : 'Hell') : (isEn ? 'Dark' : 'Dunkel');
    }

    var aria = dark
      ? (isEn ? 'Switch to light mode' : 'Hellen Modus aktivieren')
      : (isEn ? 'Switch to dark mode' : 'Dunklen Modus aktivieren');
    ['#themeToggle', '#footerThemeBtn', '#footerThemeToggle'].forEach(function (sel) {
      var btn = $(sel);
      if (btn) btn.setAttribute('aria-label', aria);
    });
  }

  function applyTheme(theme, persist) {
    var next = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    if (persist !== false && App.CONFIG && App.CONFIG.themeKey) {
      safeSet(App.CONFIG.themeKey, next);
    }
    syncTheme();
  }

  function toggleTheme() {
    var cur = root.getAttribute('data-theme') || 'light';
    applyTheme(cur === 'dark' ? 'light' : 'dark', true);
  }

  function initTheme() {
    syncTheme();
    document.body.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('#themeToggle, #footerThemeBtn, #footerThemeToggle') : null;
      if (b) toggleTheme();
    });
  }

  /* ═══════════════════════════════════════════════════════════════
     02.04 · LIVE BILINGUAL LANGUAGE SWITCHER (DE / EN)
     ═══════════════════════════════════════════════════════════════ */
  function snapshotGermanI18n() {
    $$('[data-i18n]').forEach(function (el) {
      if (el.getAttribute('data-i18n-orig') === null) {
        el.setAttribute('data-i18n-orig', el.innerHTML);
      }
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      if (el.getAttribute('data-i18n-ph-orig') === null) {
        el.setAttribute('data-i18n-ph-orig', el.getAttribute('placeholder') || '');
      }
    });
  }

  function applyLang(next, persist) {
    if (!App.I18N || !App.I18N[next]) return;
    App.lang = next;
    root.lang = next;
    var dict = App.I18N[next];

    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (hasOwn(dict, k)) {
        el.innerHTML = dict[k];
      } else if (next === 'de' && el.getAttribute('data-i18n-orig') !== null) {
        el.innerHTML = el.getAttribute('data-i18n-orig');
      }
    });

    $$('[data-i18n-ph]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph');
      if (hasOwn(dict, k)) {
        el.setAttribute('placeholder', dict[k]);
      } else if (next === 'de' && el.getAttribute('data-i18n-ph-orig') !== null) {
        el.setAttribute('placeholder', el.getAttribute('data-i18n-ph-orig'));
      }
    });

    $$('.lang-switch button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === next;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    if (persist !== false && App.CONFIG && App.CONFIG.langKey) {
      safeSet(App.CONFIG.langKey, next);
    }

    /* Preserve dedicated <title> on legal subpages */
    if (document.body.getAttribute('data-page') !== 'legal') {
      document.title = next === 'en'
        ? 'Raphis Furniture Assembly — Kitchen & Furniture Assembly Augsburg & Munich'
        : 'Raphis Möbelmontage — Küchen & Möbelmontage Augsburg & München';
    }

    if (window.RaphisConfigurator && typeof window.RaphisConfigurator.rerender === 'function') {
      window.RaphisConfigurator.rerender();
    }
    if (window.RaphisSections && typeof window.RaphisSections.rerender === 'function') {
      window.RaphisSections.rerender();
    } else if (typeof App.updateFooterLiveStatus === 'function') {
      App.updateFooterLiveStatus();
    }
    syncTheme();
  }

  function initLang() {
    snapshotGermanI18n();
    document.body.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.lang-switch button[data-lang]') : null;
      if (b) applyLang(b.getAttribute('data-lang'), true);
    });
    var saved = App.CONFIG ? safeGet(App.CONFIG.langKey) : null;
    applyLang(saved && App.I18N && App.I18N[saved] ? saved : 'de', false);
  }

  /* ═══════════════════════════════════════════════════════════════
     02.05 · ZERO-JUMP BODY SCROLL LOCK, MOBILE MENU & NAV DROPDOWNS
     ═══════════════════════════════════════════════════════════════ */
  var savedScrollY = 0;
  var isBodyLocked = false;
  var menuLastFocus = null;
  var lastScrollSyncCb = null;

  function syncBackgroundInert() {
    var modalOpen =
      !!($('#svcModalBackdrop') && $('#svcModalBackdrop').classList.contains('open')) ||
      !!($('#mkPreviewBackdrop') && $('#mkPreviewBackdrop').classList.contains('open')) ||
      !!($('#galleryLightbox') && $('#galleryLightbox').classList.contains('open'));
    var menuOpen = !!($('#mobileMenu') && $('#mobileMenu').classList.contains('open'));

    var nav = $('#nav');
    var main = $('#main');
    var footer = $('#siteFooter');

    if (modalOpen) {
      if (nav && 'inert' in nav) nav.inert = true;
      if (main && 'inert' in main) main.inert = true;
      if (footer && 'inert' in footer) footer.inert = true;
    } else if (menuOpen) {
      /* Keep #nav interactive so #menuToggle (z-index: 900) stays reachable */
      if (nav && 'inert' in nav) nav.inert = false;
      if (main && 'inert' in main) main.inert = true;
      if (footer && 'inert' in footer) footer.inert = true;
    } else {
      if (nav && 'inert' in nav) nav.inert = false;
      if (main && 'inert' in main) main.inert = false;
      if (footer && 'inert' in footer) footer.inert = false;
    }
  }

  function syncBodyLock() {
    var sheetOpen = !!($('#mkReceipt') && $('#mkReceipt').classList.contains('sheet-open'));
    var shouldLock =
      !!($('#mobileMenu') && $('#mobileMenu').classList.contains('open')) ||
      sheetOpen ||
      !!($('#svcModalBackdrop') && $('#svcModalBackdrop').classList.contains('open')) ||
      !!($('#mkPreviewBackdrop') && $('#mkPreviewBackdrop').classList.contains('open')) ||
      !!($('#galleryLightbox') && $('#galleryLightbox').classList.contains('open'));

    document.body.classList.toggle('sheet-open', sheetOpen);
    syncBackgroundInert();

    if (shouldLock && !isBodyLocked) {
      savedScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      isBodyLocked = true;
      document.body.style.top = '-' + savedScrollY + 'px';
      document.body.classList.add('locked');
    } else if (!shouldLock && isBodyLocked) {
      isBodyLocked = false;
      root.classList.add('no-smooth-scroll');
      document.body.classList.remove('locked');
      document.body.style.top = '';
      window.scrollTo(0, savedScrollY);
      if (typeof lastScrollSyncCb === 'function') lastScrollSyncCb();
      requestAnimationFrame(function () {
        root.classList.remove('no-smooth-scroll');
      });
    }
  }

  function openMenu() {
    var m = $('#mobileMenu');
    var b = $('#navBackdrop');
    var tg = $('#menuToggle');
    if (!m) return;
    closeAllNavDropdowns(false);
    menuLastFocus = document.activeElement;
    m.classList.add('open');
    m.setAttribute('aria-hidden', 'false');
    if (b) b.classList.add('open');
    if (tg) tg.setAttribute('aria-expanded', 'true');
    syncBodyLock();

    requestAnimationFrame(function () {
      var items = getFocusable(m);
      if (items.length && typeof items[0].focus === 'function') {
        items[0].focus();
      }
    });
  }

  function closeMenu(restoreFocus) {
    var m = $('#mobileMenu');
    var b = $('#navBackdrop');
    var tg = $('#menuToggle');
    if (!m) return;
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
    if (b) b.classList.remove('open');
    if (tg) tg.setAttribute('aria-expanded', 'false');
    syncBodyLock();

    if (restoreFocus !== false) {
      var target = (menuLastFocus && document.contains(menuLastFocus)) ? menuLastFocus : tg;
      if (target && typeof target.focus === 'function') {
        try { target.focus(); } catch (e) {}
      }
    }
    menuLastFocus = null;
  }

  function initMenu() {
    document.body.addEventListener('click', function (e) {
      /* Desktop Services & Legal dropdown buttons */
      var ddBtn = e.target.closest ? e.target.closest('.nav-dd-btn') : null;
      if (ddBtn) {
        e.preventDefault();
        var dd = ddBtn.closest('.nav-dd');
        if (!dd) return;
        var willOpen = !dd.classList.contains('open');
        closeAllNavDropdowns(false);
        if (willOpen) {
          dd.classList.add('open');
          ddBtn.setAttribute('aria-expanded', 'true');
        }
        return;
      }

      /* Clicking any item inside a desktop dropdown closes it cleanly */
      var ddLink = e.target.closest ? e.target.closest('.nav-dd-menu a') : null;
      if (ddLink) {
        closeAllNavDropdowns(false);
        return;
      }

      /* Clicking outside closes desktop dropdowns */
      if (!e.target.closest || !e.target.closest('.nav-dd')) {
        closeAllNavDropdowns(false);
      }

      /* Mobile menu expandable accordions (Services & Legal) */
      var mAccBtn = e.target.closest ? e.target.closest('.m-acc-btn') : null;
      if (mAccBtn) {
        var mAcc = mAccBtn.closest('.m-acc');
        if (mAcc) {
          var isOpen = mAcc.classList.toggle('open');
          mAccBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
        return;
      }

      /* Hamburger toggle */
      var tg = e.target.closest ? e.target.closest('#menuToggle') : null;
      if (tg) {
        var m = $('#mobileMenu');
        if (m && m.classList.contains('open')) closeMenu(true);
        else openMenu();
        return;
      }

      /* Backdrop click */
      var bd = e.target.closest ? e.target.closest('#navBackdrop') : null;
      if (bd) { closeMenu(true); return; }

      /* Non-hash links inside mobile menu (e.g. legal pages / tel) close cleanly */
      var mDirect = e.target.closest ? e.target.closest('#mobileMenu a:not([href^="#"])') : null;
      if (mDirect) { closeMenu(false); }
    });

    /* Close desktop dropdowns when keyboard focus leaves them */
    document.addEventListener('focusout', function (e) {
      var dd = e.target && e.target.closest ? e.target.closest('.nav-dd.open') : null;
      if (!dd) return;
      if (!e.relatedTarget || !dd.contains(e.relatedTarget)) {
        dd.classList.remove('open');
        var btn = dd.querySelector('.nav-dd-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });

    /* Keyboard support for desktop dropdowns & mobile menu focus trap */
    document.addEventListener('keydown', function (e) {
      var m = $('#mobileMenu');
      if (e.key === 'Escape') {
        if ($('.nav-dd.open')) {
          closeAllNavDropdowns(true);
          return;
        }
        if (m && m.classList.contains('open')) {
          e.preventDefault();
          closeMenu(true);
        }
        return;
      }

      /* Arrow / Home / End navigation inside desktop nav dropdowns */
      var ddBtn = e.target.closest ? e.target.closest('.nav-dd-btn') : null;
      if (ddBtn && e.key === 'ArrowDown') {
        var parentDd = ddBtn.closest('.nav-dd');
        if (!parentDd) return;
        e.preventDefault();
        closeAllNavDropdowns(false);
        parentDd.classList.add('open');
        ddBtn.setAttribute('aria-expanded', 'true');
        var firstItem = parentDd.querySelector('.nav-dd-menu [role="menuitem"]');
        if (firstItem) firstItem.focus();
        return;
      }

      var menuItem = e.target.closest ? e.target.closest('.nav-dd-menu [role="menuitem"]') : null;
      if (menuItem && ['ArrowDown', 'ArrowUp', 'Home', 'End'].indexOf(e.key) !== -1) {
        var openMenuEl = menuItem.closest('.nav-dd-menu');
        if (!openMenuEl) return;
        var menuItems = $$('[role="menuitem"]', openMenuEl);
        var idx = menuItems.indexOf(menuItem);
        if (idx === -1 || !menuItems.length) return;
        e.preventDefault();
        var nextIdx = idx;
        if (e.key === 'ArrowDown') nextIdx = (idx + 1) % menuItems.length;
        else if (e.key === 'ArrowUp') nextIdx = (idx - 1 + menuItems.length) % menuItems.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = menuItems.length - 1;
        menuItems[nextIdx].focus();
        return;
      }

      /* Tab focus trap spanning #menuToggle + #mobileMenu when open */
      if (e.key === 'Tab' && m && m.classList.contains('open')) {
        var modalOpen =
          !!($('#svcModalBackdrop') && $('#svcModalBackdrop').classList.contains('open')) ||
          !!($('#mkPreviewBackdrop') && $('#mkPreviewBackdrop').classList.contains('open')) ||
          !!($('#galleryLightbox') && $('#galleryLightbox').classList.contains('open'));
        if (modalOpen) return;

        var tgBtn = $('#menuToggle');
        var stops = getFocusable(m);
        if (tgBtn && tgBtn.offsetParent !== null) stops.unshift(tgBtn);
        if (!stops.length) return;

        var first = stops[0];
        var last = stops[stops.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    /* Auto-close overlays on tablet/orientation resize */
    window.addEventListener('resize', debounce(function () {
      closeAllNavDropdowns(false);
      if (window.innerWidth > 1080 && $('#mobileMenu') && $('#mobileMenu').classList.contains('open')) {
        closeMenu(false);
      }
      if (window.innerWidth > 960) {
        closeMobileSheetQuietly();
      }
    }, 150));
  }

  /* ═══════════════════════════════════════════════════════════════
     02.06 · SCROLL PROGRESS, JITTER-FREE NAV & INTERSECTION SPY
     ═══════════════════════════════════════════════════════════════ */
  function initScrollFX() {
    var nav = $('#nav');
    var prog = $('#scrollProgress');
    var topBtn = $('#toTop');
    var navLinks = $$('.nav-link[href^="#"]');
    var lastY = Math.max(0, window.pageYOffset);
    var ticking = false;
    var DELTA = 12;
    var cssScrollTimeline = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline', 'scroll()'));

    lastScrollSyncCb = function () {
      lastY = Math.max(0, window.pageYOffset);
    };

    function update() {
      ticking = false;
      if (isBodyLocked) return;

      var y = Math.max(0, window.pageYOffset);
      var h = document.documentElement.scrollHeight - window.innerHeight;

      if (prog && !cssScrollTimeline) {
        prog.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
      }
      if (topBtn) {
        topBtn.classList.toggle('show', y > 500);
      }
      if (nav) {
        nav.classList.toggle('scrolled', y > 8);
        if (y <= 120) {
          nav.classList.remove('hidden');
          lastY = y;
        } else if (Math.abs(y - lastY) >= DELTA) {
          if (y > lastY && y > 300) {
            nav.classList.add('hidden');
            closeAllNavDropdowns(false);
          } else {
            nav.classList.remove('hidden');
          }
          lastY = y;
        }
      }
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();

    if ('IntersectionObserver' in window && navLinks.length) {
      var sections = navLinks.map(function (link) {
        return document.getElementById((link.getAttribute('href') || '').slice(1));
      }).filter(Boolean);

      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var activeHref = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            var active = link.getAttribute('href') === activeHref;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-28% 0px -60% 0px', threshold: 0 });

      sections.forEach(function (sec) { spy.observe(sec); });
    }

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     02.07 · REVEAL, ANIMATED COUNTERS, MAGNETIC & SPOTLIGHT FX
     ═══════════════════════════════════════════════════════════════ */
  function animateCounter(el) {
    if (el.getAttribute('data-counted') === 'true') return;
    el.setAttribute('data-counted', 'true');
    var target = parseInt(el.getAttribute('data-target'), 10);
    if (isNaN(target)) return;
    if (prefersReduced() || target === 0) {
      el.textContent = String(target);
      return;
    }
    var dur = 900;
    var t0 = null;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = String(target);
    }
    requestAnimationFrame(step);
  }

  function initReveal() {
    var items = $$('.reveal, .reveal-stagger');
    var counters = $$('.counter[data-target]');

    if (prefersReduced() || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('revealed'); });
      counters.forEach(animateCounter);
      return;
    }

    if (items.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('revealed');
            io.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px 40px 0px', threshold: 0 });
      items.forEach(function (el) { io.observe(el); });
    }

    if (counters.length) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            animateCounter(e.target);
            cio.unobserve(e.target);
          }
        });
      }, { threshold: 0.2 });
      counters.forEach(function (el) { cio.observe(el); });
    }
  }

  function initMagnetic() {
    if (prefersReduced() || isTouch()) return;
    $$('.btn-magnetic').forEach(function (btn) {
      var raf = 0;
      var lastEv = null;
      btn.addEventListener('mousemove', function (e) {
        lastEv = e;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          if (!lastEv) return;
          var r = btn.getBoundingClientRect();
          if (!r.width || !r.height) return;
          var mx = (lastEv.clientX - r.left - r.width / 2) * 0.15;
          var my = (lastEv.clientY - r.top - r.height / 2) * 0.15 - 1.5;
          btn.style.transform = 'translate(' + mx.toFixed(1) + 'px,' + my.toFixed(1) + 'px)';
        });
      });
      btn.addEventListener('mouseleave', function () {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        lastEv = null;
        btn.style.transform = '';
      });
    });
  }

  function initSpotlight() {
    if (prefersReduced() || isTouch()) return;
    var raf = 0;
    var lastEv = null;
    document.body.addEventListener('mousemove', function (e) {
      lastEv = e;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        if (!lastEv || !lastEv.target || !lastEv.target.closest) return;
        var card = lastEv.target.closest('.svc, .cb-card');
        if (!card) return;
        var r = card.getBoundingClientRect();
        if (!r.width || !r.height) return;
        card.style.setProperty('--mx', (((lastEv.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (((lastEv.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
      });
    });
  }

  /* ═══════════════════════════════════════════════════════════════
     02.08 · SMOOTH ANCHORS & DRAWER SHORTCUTS
     ═══════════════════════════════════════════════════════════════ */
  function initAnchors() {
    document.body.addEventListener('click', function (e) {
      var openBtn = e.target.closest ? e.target.closest('[data-open-drawer]:not([data-open-aisle])') : null;
      if (openBtn) {
        e.preventDefault();
        var presetCity = openBtn.getAttribute('data-preset-city');
        if (presetCity && window.RaphisConfigurator && typeof window.RaphisConfigurator.setTravelZone === 'function') {
          window.RaphisConfigurator.setTravelZone(presetCity, true);
        }
        scrollToEl('konfigurator');
        return;
      }

      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      if (a.hasAttribute('data-open-aisle')) return;
      var href = a.getAttribute('href');
      if (!href || href.length < 2) return;
      if (href.indexOf('#konfigurator?') === 0) return;
      var id = href.slice(1);
      if (id !== 'top' && !document.getElementById(id)) return;
      e.preventDefault();
      scrollToEl(id);
    });
  }

  /* ═══════════════════════════════════════════════════════════════
     02.09 · EXPORTS ON window.RaphisApp
     ═══════════════════════════════════════════════════════════════ */
  App.$ = $;
  App.$$ = $$;
  App.safeGet = safeGet;
  App.safeSet = safeSet;
  App.safeRemove = safeRemove;
  App.cloneFlat = cloneFlat;
  App.prefersReduced = prefersReduced;
  App.isTouch = isTouch;
  App.debounce = debounce;
  App.t = t;
  App.tItem = tItem;
  App.fmtEur = fmtEur;
  App.esc = esc;
  App.waLink = waLink;
  App.scrollToEl = scrollToEl;
  App.toast = toast;
  App.copyText = copyText;
  App.syncTheme = syncTheme;
  App.applyTheme = applyTheme;
  App.toggleTheme = toggleTheme;
  App.applyLang = applyLang;
  App.syncBodyLock = syncBodyLock;
  App.openMenu = openMenu;
  App.closeMenu = closeMenu;
  App.closeAllNavDropdowns = closeAllNavDropdowns;

  App.initTheme = initTheme;
  App.initLang = initLang;
  App.initMenu = initMenu;
  App.initScrollFX = initScrollFX;
  App.initReveal = initReveal;
  App.initMagnetic = initMagnetic;
  App.initSpotlight = initSpotlight;
  App.initAnchors = initAnchors;

  window.toast = toast;

})(window, document);