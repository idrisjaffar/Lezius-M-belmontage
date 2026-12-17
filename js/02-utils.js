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

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function safeSet(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch (e) {}
  }

  function cloneFlat(obj) {
    var out = {};
    if (!obj || typeof obj !== 'object') return out;
    for (var k in obj) {
      if (obj.hasOwnProperty(k)) out[k] = obj[k];
    }
    return out;
  }

  function prefersReduced() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
    catch (e) { return false; }
  }

  function isTouch() {
    try { return window.matchMedia('(hover: none)').matches; }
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

  /* ═══════════════════════════════════════════════════════════════
     02.02 · FORMATTING, I18N HELPERS, CLIPBOARD & TOAST
     ═══════════════════════════════════════════════════════════════ */
  function t(key, vars) {
    var dict = (App.I18N && App.I18N[App.lang]) || (App.I18N && App.I18N.de) || {};
    var fallback = (App.I18N && App.I18N.de) || {};
    var s = dict[key] !== undefined ? dict[key] : (fallback[key] !== undefined ? fallback[key] : key);
    if (vars) {
      for (var k in vars) {
        if (vars.hasOwnProperty(k)) {
          s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
        }
      }
    }
    return s;
  }

  function tItem(item, field) {
    var d = item[App.lang] || item.de;
    return (d && d[field]) || '';
  }

  function fmtEur(n) {
    return Math.round(n).toLocaleString(App.lang === 'de' ? 'de-DE' : 'en-GB') + ' €';
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function waLink(msg) {
    var phone = (App.CONFIG && App.CONFIG.phoneIntl) || '491608194018';
    return 'https://wa.me/' + phone + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }

  function closeAllNavDropdowns() {
    $$('.nav-dd.open').forEach(function (dd) {
      dd.classList.remove('open');
      var btn = dd.querySelector('.nav-dd-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  function scrollToEl(id) {
    /* Close mobile menu, receipt sheet & desktop dropdowns BEFORE computing scroll target */
    closeAllNavDropdowns();
    if ($('#mobileMenu') && $('#mobileMenu').classList.contains('open')) {
      closeMenu();
    }
    if ($('#mkReceipt') && $('#mkReceipt').classList.contains('sheet-open')) {
      $('#mkReceipt').classList.remove('sheet-open');
      var mb = $('#mkMobBar');
      var sb = $('#mkSheetBackdrop');
      if (mb) mb.setAttribute('aria-expanded', 'false');
      if (sb) {
        sb.classList.remove('open');
        sb.setAttribute('aria-hidden', 'true');
      }
      syncBodyLock();
    }

    var el = document.getElementById(id);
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
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function () {
      el.classList.remove('show');
    }, 2400);
  }

  function copyText(text, msg) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      if (ok && msg) toast(msg);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        if (msg) toast(msg);
      }, fallback);
    } else {
      fallback();
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     02.03 · THEME MANAGEMENT
     ═══════════════════════════════════════════════════════════════ */
  function syncTheme() {
    var dark = (root.getAttribute('data-theme') || 'light') === 'dark';
    var tag = '<use href="#i-' + (dark ? 'sun' : 'moon') + '"/>';
    var h = $('#themeIcon');
    if (h) h.innerHTML = tag;
    var f = $('#footerThemeIcon');
    if (f) f.innerHTML = tag;
    var m = $('#themeColor');
    if (m) m.setAttribute('content', dark ? '#0C0B09' : '#F8F6F1');
    var lbl = $('#footerThemeLbl');
    if (lbl) {
      lbl.textContent = dark
        ? (App.lang === 'en' ? 'Light' : 'Hell')
        : (App.lang === 'en' ? 'Dark' : 'Dunkel');
    }
  }

  function toggleTheme() {
    var cur = root.getAttribute('data-theme') || 'light';
    var next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    safeSet(App.CONFIG.themeKey, next);
    syncTheme();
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

  function applyLang(next) {
    if (!App.I18N || !App.I18N[next]) return;
    App.lang = next;
    root.lang = next;
    var dict = App.I18N[next];

    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) {
        el.innerHTML = dict[k];
      } else if (next === 'de' && el.getAttribute('data-i18n-orig') !== null) {
        el.innerHTML = el.getAttribute('data-i18n-orig');
      }
    });

    $$('[data-i18n-ph]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph');
      if (dict[k] !== undefined) {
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

    safeSet(App.CONFIG.langKey, next);

    /* Preserve dedicated <title> on legal subpages */
    if (document.body.getAttribute('data-page') !== 'legal') {
      document.title = next === 'en'
        ? 'Raphis Furniture Assembly — Augsburg & Munich'
        : 'Raphis Möbelmontage — Küchen & Möbelmontage Augsburg & München';
    }

    if (window.RaphisConfigurator && typeof window.RaphisConfigurator.rerender === 'function') {
      window.RaphisConfigurator.rerender();
    }
    if (window.RaphisSections && typeof window.RaphisSections.rerender === 'function') {
      window.RaphisSections.rerender();
    }
    syncTheme();
    if (typeof App.updateFooterLiveStatus === 'function') {
      App.updateFooterLiveStatus();
    }
  }

  function initLang() {
    snapshotGermanI18n();
    document.body.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.lang-switch button[data-lang]') : null;
      if (b) applyLang(b.getAttribute('data-lang'));
    });
    var saved = safeGet(App.CONFIG.langKey);
    applyLang(saved && App.I18N && App.I18N[saved] ? saved : 'de');
  }

  /* ═══════════════════════════════════════════════════════════════
     02.05 · ZERO-JUMP BODY SCROLL LOCK, MOBILE MENU & NAV DROPDOWNS
     ═══════════════════════════════════════════════════════════════ */
  var savedScrollY = 0;
  var isBodyLocked = false;

  function syncBodyLock() {
    var sheetOpen = !!($('#mkReceipt') && $('#mkReceipt').classList.contains('sheet-open'));
    var shouldLock =
      ($('#mobileMenu') && $('#mobileMenu').classList.contains('open')) ||
      sheetOpen ||
      ($('#svcModalBackdrop') && $('#svcModalBackdrop').classList.contains('open')) ||
      ($('#mkPreviewBackdrop') && $('#mkPreviewBackdrop').classList.contains('open')) ||
      ($('#galleryLightbox') && $('#galleryLightbox').classList.contains('open'));

    document.body.classList.toggle('sheet-open', sheetOpen);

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
      window.scrollTo({ top: savedScrollY, behavior: 'instant' });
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
    closeAllNavDropdowns();
    m.classList.add('open');
    m.setAttribute('aria-hidden', 'false');
    if (b) b.classList.add('open');
    if (tg) tg.setAttribute('aria-expanded', 'true');
    syncBodyLock();
  }

  function closeMenu() {
    var m = $('#mobileMenu');
    var b = $('#navBackdrop');
    var tg = $('#menuToggle');
    if (!m) return;
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
    if (b) b.classList.remove('open');
    if (tg) tg.setAttribute('aria-expanded', 'false');
    syncBodyLock();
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
        closeAllNavDropdowns();
        if (willOpen) {
          dd.classList.add('open');
          ddBtn.setAttribute('aria-expanded', 'true');
        }
        return;
      }

      /* Clicking any item inside a desktop dropdown closes it cleanly */
      var ddLink = e.target.closest ? e.target.closest('.nav-dd-menu a') : null;
      if (ddLink) {
        closeAllNavDropdowns();
        return;
      }

      /* Clicking outside closes desktop dropdowns */
      if (!e.target.closest || !e.target.closest('.nav-dd')) {
        closeAllNavDropdowns();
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
        if (m && m.classList.contains('open')) closeMenu();
        else openMenu();
        return;
      }

      /* Backdrop click */
      var bd = e.target.closest ? e.target.closest('#navBackdrop') : null;
      if (bd) { closeMenu(); return; }

      /* Non-hash links inside mobile menu (e.g. legal pages / tel) close cleanly */
      var mDirect = e.target.closest ? e.target.closest('#mobileMenu a:not([href^="#"])') : null;
      if (mDirect) { closeMenu(); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllNavDropdowns();
        if ($('#mobileMenu') && $('#mobileMenu').classList.contains('open')) {
          closeMenu();
        }
      }
    });

    /* Auto-close mobile overlays on tablet/orientation resize */
    window.addEventListener('resize', debounce(function () {
      closeAllNavDropdowns();
      if (window.innerWidth > 1080 && $('#mobileMenu') && $('#mobileMenu').classList.contains('open')) {
        closeMenu();
      }
      if (window.innerWidth > 960 && $('#mkReceipt') && $('#mkReceipt').classList.contains('sheet-open')) {
        $('#mkReceipt').classList.remove('sheet-open');
        var mobBar = $('#mkMobBar');
        var sb = $('#mkSheetBackdrop');
        if (mobBar) mobBar.setAttribute('aria-expanded', 'false');
        if (sb) {
          sb.classList.remove('open');
          sb.setAttribute('aria-hidden', 'true');
        }
        syncBodyLock();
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
    var lastY = window.pageYOffset;
    var ticking = false;
    var DELTA = 12;
    var cssScrollTimeline = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline', 'scroll()'));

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
        if (Math.abs(y - lastY) >= DELTA) {
          if (y > lastY && y > 300) {
            nav.classList.add('hidden');
            closeAllNavDropdowns();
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
            link.classList.toggle('active', link.getAttribute('href') === activeHref);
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
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var mx = (e.clientX - r.left - r.width / 2) * 0.15;
        var my = (e.clientY - r.top - r.height / 2) * 0.15 - 1.5;
        btn.style.transform = 'translate(' + mx.toFixed(1) + 'px,' + my.toFixed(1) + 'px)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
      });
    });
  }

  function initSpotlight() {
    if (prefersReduced() || isTouch()) return;
    document.body.addEventListener('mousemove', function (e) {
      var card = e.target.closest ? e.target.closest('.svc, .cb-card') : null;
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100) + '%');
      card.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100) + '%');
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
      var target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      scrollToEl(href.slice(1));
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