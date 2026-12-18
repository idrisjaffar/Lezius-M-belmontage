/* =====================================================================
   04 · SECTIONS CONTROLLER, GALLERY, REVIEWS, LIVING UI & MASTER BOOT
   Shared namespace: window.RaphisApp
   Public API:       window.RaphisSections
   Depends on:       js/01-config.js, js/02-utils.js, js/03-configurator.js
   Load order:       4 of 4
   ===================================================================== */
(function (window, document) {
  'use strict';

  var App = window.RaphisApp = window.RaphisApp || {};

  var $ = App.$;
  var $$ = App.$$;
  var t = App.t;
  var esc = App.esc;
  var fmtEur = App.fmtEur;
  var waLink = App.waLink;
  var scrollToEl = App.scrollToEl;
  var toast = App.toast;
  var copyText = App.copyText;
  var debounce = App.debounce;
  var prefersReduced = App.prefersReduced || function () { return false; };
  var isTouch = App.isTouch || function () { return false; };

  function curLang() {
    return App.lang || 'de';
  }

  function safeHref(url) {
    var s = String(url || '').trim();
    if (!s || s === '#' || s.charAt(0) === '/') return s || '#';
    return /^https?:\/\//i.test(s) ? s : '#';
  }

  function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /* Smooth number tween helper for prices & tax savings */
  function tweenEur(el, targetVal) {
    if (!el) return;
    var target = Math.round(Number(targetVal) || 0);
    if (prefersReduced()) {
      el.textContent = fmtEur(target);
      el._numVal = target;
      return;
    }
    var start = typeof el._numVal === 'number' ? el._numVal : target;
    if (start === target) {
      el.textContent = fmtEur(target);
      return;
    }
    if (el._raf) cancelAnimationFrame(el._raf);
    var t0 = null;
    var dur = 260;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      var cur = Math.round(start + (target - start) * eased);
      el.textContent = fmtEur(cur);
      el._numVal = cur;
      if (p < 1) {
        el._raf = requestAnimationFrame(step);
      } else {
        el.textContent = fmtEur(target);
        el._numVal = target;
        el._raf = 0;
      }
    }
    el._raf = requestAnimationFrame(step);
  }

  /* Sync helpers bridging js/02-utils.js (#themeColor) and js/03-configurator.js (#mkStage) */
  function syncThemeColor() {
    var meta = $('#themeColor');
    if (!meta) return;
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var nextColor = isDark ? '#0F1115' : '#F8F6F1';
    if (meta.getAttribute('content') !== nextColor) {
      meta.setAttribute('content', nextColor);
    }
  }

  function syncStageLabelledBy() {
    var stage = $('#mkStage');
    var activeTab = $('.mk-aisles .mk-aisle-btn[aria-selected="true"]');
    if (!stage || !activeTab || !activeTab.id) return;
    if (stage.getAttribute('aria-labelledby') !== activeTab.id) {
      stage.setAttribute('aria-labelledby', activeTab.id);
    }
  }

  function initDocumentSyncObservers() {
    syncThemeColor();
    syncStageLabelledBy();

    if (!('MutationObserver' in window)) return;

    var themeObs = new MutationObserver(syncThemeColor);
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    var aisles = $('.mk-aisles');
    if (aisles) {
      var tabObs = new MutationObserver(syncStageLabelledBy);
      tabObs.observe(aisles, {
        attributes: true,
        subtree: true,
        attributeFilter: ['aria-selected']
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     04.01 · SERVICES CATEGORY FILTER (Section 07)
     ═══════════════════════════════════════════════════════════════ */
  var activeServiceFilter = 'all';

  function applyServiceFilter(filter, animate) {
    activeServiceFilter = filter || activeServiceFilter || 'all';
    var chips = $$('#leistungen .filter-bar .filter-chip[data-filter]');
    var cards = $$('#serviceGrid .svc[data-category]');
    var countEl = $('#servicesCount');
    var shown = 0;

    chips.forEach(function (chip) {
      var on = chip.getAttribute('data-filter') === activeServiceFilter;
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    cards.forEach(function (card) {
      var match = activeServiceFilter === 'all' || card.getAttribute('data-category') === activeServiceFilter;
      card.hidden = !match;
      if (match) {
        if (animate && !prefersReduced()) {
          card.classList.remove('fx-card-in');
          card.style.setProperty('--stagger', Math.min(shown, 8));
          void card.offsetWidth;
          card.classList.add('fx-card-in');
        }
        shown++;
      }
    });

    if (countEl) {
      var isEn = curLang() === 'en';
      countEl.textContent = shown + (isEn
        ? (shown === 1 ? ' service' : ' services')
        : (shown === 1 ? ' Leistung' : ' Leistungen'));
    }
  }

  function initServiceFilter() {
    var bar = $('#leistungen .filter-bar');
    if (!bar) return;

    bar.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('.filter-chip[data-filter]') : null;
      if (!chip) return;
      applyServiceFilter(chip.getAttribute('data-filter'), true);
    });

    applyServiceFilter('all', false);
  }

  /* ═══════════════════════════════════════════════════════════════
     04.02 · COVERAGE AREA: PLZ CHECKER, SVG RADAR & ZONE TABS (Section 09)
     ═══════════════════════════════════════════════════════════════ */
  var activeZone = 'augsburg';
  var lastLookupRaw = '';

  var ZONE_ORDER = ['augsburg', 'umland', 'muenchen'];

  var ZONE_DATA = {
    augsburg: {
      plzPrefixes: ['8615', '8616', '8617', '8619', '86316', '86343', '86356', '86368', '86391', '86399', '86420', '86438', '86444', '86453', '86459'],
      cities: [
        'augsburg', 'innenstadt', 'lechhausen', 'göggingen', 'goeggingen', 'haunstetten',
        'pfersee', 'kriegshaber', 'oberhausen', 'hochzoll', 'inningen', 'bergheim',
        'gersthofen', 'neusäß', 'neusaess', 'stadtbergen', 'diedorf', 'gessertshausen',
        'täfertingen', 'taefertingen', 'friedberg', 'kissing', 'affing', 'dasing',
        'königsbrunn', 'koenigsbrunn', 'bobingen'
      ]
    },
    umland: {
      plzPrefixes: ['86405', '86637', '86609', '86663', '86551', '86529', '86415', '86559', '82256', '82140', '85221', '86830', '86836', '86916', '86899', '86807', '86441', '86424', '89331', '89343', '86381'],
      cities: [
        'meitingen', 'wertingen', 'donauwörth', 'donauwoerth', 'mertingen', 'aichach',
        'schrobenhausen', 'mering', 'adelzhausen', 'odelzhausen', 'fürstenfeldbruck',
        'fuerstenfeldbruck', 'ffb', 'olching', 'dachau', 'schwabmünchen', 'schwabmuenchen',
        'untermeitingen', 'kaufering', 'landsberg', 'buchloe', 'zusmarshausen',
        'dinkelscherben', 'burgau', 'jettingen', 'krumbach'
      ]
    },
    muenchen: {
      plzPrefixes: ['80', '81', '82008', '82024', '82110', '82131', '82178', '82319', '82362', '85049', '85051', '85053', '85055', '85057', '85540', '85748', '86633', '87600', '87719', '89073', '89075', '89077', '89079', '89081', '89231', '89312'],
      cities: [
        'münchen', 'muenchen', 'munich', 'pasing', 'laim', 'schwabing', 'neuhausen',
        'sendling', 'bogenhausen', 'trudering', 'germering', 'puchheim', 'starnberg',
        'gauting', 'unterhaching', 'taufkirchen', 'garching', 'haar', 'günzburg',
        'guenzburg', 'neu-ulm', 'ulm', 'ingolstadt', 'neuburg', 'kaufbeuren',
        'weilheim', 'mindelheim'
      ]
    }
  };

  /* Precompile delimiter-aware regexes (safe for German umlauts & short codes like FFB/Ulm) */
  var ZONE_CITY_REGEX = {};
  ZONE_ORDER.forEach(function (key) {
    var escaped = ZONE_DATA[key].cities.map(escapeRegExp).join('|');
    ZONE_CITY_REGEX[key] = new RegExp('(?:^|[\\s,.;:/\\-()])(?:' + escaped + ')(?:$|[\\s,.;:/\\-()])', 'i');
  });

  function detectZone(raw) {
    var clean = String(raw || '').trim().toLowerCase();
    if (!clean) return 'augsburg';

    var digits = clean.replace(/\D/g, '');
    if (digits.length >= 2) {
      for (var i = 0; i < ZONE_ORDER.length; i++) {
        var zKey = ZONE_ORDER[i];
        var prefixes = ZONE_DATA[zKey].plzPrefixes;
        for (var p = 0; p < prefixes.length; p++) {
          if (digits.indexOf(prefixes[p]) === 0) return zKey;
        }
      }
    }

    for (var j = 0; j < ZONE_ORDER.length; j++) {
      var cityZone = ZONE_ORDER[j];
      if (ZONE_CITY_REGEX[cityZone].test(clean)) return cityZone;
    }

    return 'unknown';
  }

  function selectCoverageZone(zone) {
    if (!ZONE_DATA[zone]) return;
    activeZone = zone;

    $$('.coverage-tab[data-region]').forEach(function (tab) {
      var on = tab.getAttribute('data-region') === zone;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.setAttribute('tabindex', on ? '0' : '-1');
    });

    $$('.coverage-panel[data-panel]').forEach(function (panel) {
      panel.classList.toggle('active', panel.getAttribute('data-panel') === zone);
    });

    $$('[data-radar-zone]').forEach(function (node) {
      var on = node.getAttribute('data-radar-zone') === zone;
      node.classList.toggle('active', on);
      node.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function lookupLocation(raw) {
    var val = String(raw || '').trim();
    lastLookupRaw = val;
    var resBox = $('#covResult');
    var resTitle = $('#covResTitle');
    var resFee = $('#covResFee');
    var resDesc = $('#covResDesc');
    var resBook = $('#covResBook');
    var resCalc = $('#covResCalc');
    var resWa = $('#covResWa');
    if (!resBox || !resTitle || !resFee || !resDesc) return;

    var isEn = curLang() === 'en';
    var query = val || '86150 Augsburg';
    var zone = detectZone(query);

    resBox.classList.add('show');

    if (zone === 'unknown') {
      resTitle.textContent = isEn ? 'Custom distance (over 80 km)' : 'Individuelle Entfernung (über 80 km)';
      resFee.textContent = isEn ? 'On request' : 'Auf Anfrage';
      resDesc.textContent = isEn
        ? 'For "' + query + '" please send a short WhatsApp message with your project size — larger kitchen builds over 80 km can usually be arranged.'
        : 'Für „' + query + '“ fragen Sie bitte kurz per WhatsApp an – größere Küchenprojekte über 80 km klären wir gerne individuell.';
      if (resBook) resBook.hidden = true;
      if (resCalc) resCalc.hidden = true;
      if (resWa) {
        resWa.style.removeProperty('display');
        resWa.hidden = false;
        resWa.setAttribute('href', waLink(isEn
          ? 'Hi Raphael, do you also cover ' + query + ' for an assembly project?'
          : 'Hallo Raphael, fährst du für eine Montage auch nach ' + query + '?'));
      }
      return;
    }

    selectCoverageZone(zone);
    if (resBook) resBook.hidden = false;
    if (resCalc) resCalc.hidden = false;
    if (resWa) {
      resWa.style.removeProperty('display');
      resWa.hidden = true;
    }

    if (zone === 'augsburg') {
      resTitle.textContent = isEn ? 'Zone 1 · Augsburg & nearby (0–10 km)' : 'Zone 1 · Augsburg & Nahbereich (0–10 km)';
      resFee.textContent = isEn ? '0 € travel' : '0 € Anfahrt';
      resDesc.textContent = isEn
        ? 'Great news! Travel to "' + query + '" is free (0 €).'
        : 'Super! Für „' + query + '“ ist die Anfahrt komplett kostenlos (0 €).';
    } else if (zone === 'umland') {
      resTitle.textContent = isEn ? 'Zone 2 · Surrounding area (10–40 km)' : 'Zone 2 · Umland (10–40 km)';
      resFee.textContent = isEn ? '+25 € flat' : '+25 € Pauschale';
      resDesc.textContent = isEn
        ? 'For "' + query + '" our flat round-trip travel fee of +25 € applies.'
        : 'Für „' + query + '“ gilt die faire Hin- & Rückfahrtpauschale von +25 €.';
    } else {
      resTitle.textContent = isEn ? 'Zone 3 · Munich & region (40–80 km)' : 'Zone 3 · München & Region (40–80 km)';
      resFee.textContent = isEn ? '+45 € flat' : '+45 € Pauschale';
      resDesc.textContent = isEn
        ? 'For "' + query + '" our flat round-trip travel fee of +45 € applies.'
        : 'Für „' + query + '“ gilt die feste Hin- & Rückfahrtpauschale von +45 €.';
    }
  }

  function initCoverage() {
    var section = $('#gebiet');
    if (!section) return;

    section.addEventListener('click', function (e) {
      var tab = e.target.closest ? e.target.closest('.coverage-tab[data-region]') : null;
      if (tab) {
        selectCoverageZone(tab.getAttribute('data-region'));
        return;
      }

      var radar = e.target.closest ? e.target.closest('[data-radar-zone]') : null;
      if (radar) {
        selectCoverageZone(radar.getAttribute('data-radar-zone'));
        return;
      }

      var sample = e.target.closest ? e.target.closest('[data-cov-sample]') : null;
      if (sample) {
        var val = sample.getAttribute('data-cov-sample');
        var input = $('#covSearchInput');
        if (input) input.value = val;
        lookupLocation(val);
        return;
      }

      var toCalcBtn = e.target.closest ? e.target.closest('[data-select-calc-city]') : null;
      if (toCalcBtn) {
        var z = toCalcBtn.getAttribute('data-select-calc-city');
        if (window.RaphisConfigurator) {
          window.RaphisConfigurator.setTravelZone(z, false);
        }
        scrollToEl('konfigurator');
      }
    });

    section.addEventListener('keydown', function (e) {
      /* Roving tablist keyboard support for Zone tabs */
      var tab = e.target.closest ? e.target.closest('.coverage-tab[data-region]') : null;
      if (tab && (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Home' || e.key === 'End')) {
        var tabs = $$('.coverage-tab[data-region]', section);
        var idx = tabs.indexOf(tab);
        if (idx !== -1 && tabs.length) {
          e.preventDefault();
          var nextIdx = idx;
          if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
          else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
          else if (e.key === 'Home') nextIdx = 0;
          else if (e.key === 'End') nextIdx = tabs.length - 1;
          var nextTab = tabs[nextIdx];
          selectCoverageZone(nextTab.getAttribute('data-region'));
          nextTab.focus();
        }
        return;
      }

      /* Enter / Space activation for interactive SVG radar controls */
      if (e.key === 'Enter' || e.key === ' ') {
        var radar = e.target.closest ? e.target.closest('[data-radar-zone]') : null;
        if (radar) {
          e.preventDefault();
          selectCoverageZone(radar.getAttribute('data-radar-zone'));
        }
      }
    });

    var form = $('#covCheckForm');
    var input = $('#covSearchInput');
    if (form && input) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        lookupLocation(input.value);
      });
    }

    var resBook = $('#covResBook');
    if (resBook) {
      resBook.addEventListener('click', function () {
        if (window.RaphisConfigurator) {
          window.RaphisConfigurator.setTravelZone(activeZone, true);
          if (lastLookupRaw) window.RaphisConfigurator.setDetailCity(lastLookupRaw);
          window.RaphisConfigurator.openAisle('kueche');
        }
        scrollToEl('konfigurator');
      });
    }

    var resCalc = $('#covResCalc');
    if (resCalc) {
      resCalc.addEventListener('click', function () {
        if (window.RaphisConfigurator) {
          window.RaphisConfigurator.setTravelZone(activeZone, false);
          if (lastLookupRaw) window.RaphisConfigurator.setDetailCity(lastLookupRaw);
        }
        scrollToEl('konfigurator');
      });
    }

    selectCoverageZone('augsburg');
  }

  /* ═══════════════════════════════════════════════════════════════
     04.03 · PRE-APPOINTMENT PREPARATION CHECKLIST (Section 11)
     ═══════════════════════════════════════════════════════════════ */
  function updatePrepProgress() {
    var grid = $('#prepGrid');
    var prog = $('#prepProgress');
    if (!grid || !prog) return;
    var items = $$('.prep-item', grid);
    var checked = items.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).length;
    var isEn = curLang() === 'en';
    prog.textContent = checked + ' / ' + items.length + (isEn ? ' ready' : ' bereit');
    prog.classList.toggle('is-done', checked === items.length && items.length > 0);
  }

  function initPrepChecklist() {
    var grid = $('#prepGrid');
    if (!grid) return;

    grid.addEventListener('click', function (e) {
      var item = e.target.closest ? e.target.closest('.prep-item') : null;
      if (!item) return;
      var next = item.getAttribute('aria-pressed') !== 'true';
      item.setAttribute('aria-pressed', next ? 'true' : 'false');
      item.classList.toggle('is-checked', next);
      updatePrepProgress();
    });

    updatePrepProgress();
  }

  /* ═══════════════════════════════════════════════════════════════
     04.04 · LIVE § 35a EStG TAX-BACK CALCULATOR (Section 12)
     ═══════════════════════════════════════════════════════════════ */
  function updateTaxCalculator(rawAmount, smooth) {
    var range = $('#taxRange');
    var amountEl = $('#taxAmountVal');
    var saveEl = $('#taxSaveVal');
    var effEl = $('#taxEffVal');
    if (!range) return;

    var val = Number(rawAmount !== undefined ? rawAmount : range.value) || 500;
    val = Math.max(100, Math.min(2500, val));
    range.value = String(val);

    /* § 35a Abs. 3 EStG: 20% of labor & travel costs, capped at 1,200 €/year */
    var save = Math.min(1200, Math.round(val * 0.2));
    var eff = val - save;

    if (smooth) {
      tweenEur(amountEl, val);
      tweenEur(saveEl, save);
      tweenEur(effEl, eff);
    } else {
      if (amountEl) { amountEl.textContent = fmtEur(val); amountEl._numVal = val; }
      if (saveEl)   { saveEl.textContent = fmtEur(save);  saveEl._numVal = save; }
      if (effEl)    { effEl.textContent = fmtEur(eff);    effEl._numVal = eff; }
    }

    $$('.tax-preset[data-tax-val]').forEach(function (btn) {
      var on = Number(btn.getAttribute('data-tax-val')) === val;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function initTaxCalculator() {
    var range = $('#taxRange');
    var scope = $('#qualitaet') || document.body;
    if (!range) return;

    range.addEventListener('input', function () {
      updateTaxCalculator(range.value, false);
    });

    scope.addEventListener('click', function (e) {
      var preset = e.target.closest ? e.target.closest('.tax-preset[data-tax-val]') : null;
      if (!preset) return;
      updateTaxCalculator(preset.getAttribute('data-tax-val'), true);
    });

    updateTaxCalculator(range.value, false);
  }

  /* ═══════════════════════════════════════════════════════════════
     04.05 · FAQ HUB: SEARCH, CATEGORY TABS & ACCORDION (Section 13)
     ═══════════════════════════════════════════════════════════════ */
  var activeFaqCat = 'all';
  var activeFaqQuery = '';

  function filterFaq() {
    var list = $('#faqList');
    if (!list) return;

    var items = $$('.faq-item', list);
    var q = activeFaqQuery.trim().toLowerCase();
    var visible = 0;

    items.forEach(function (item) {
      var cat = item.getAttribute('data-cat') || '';
      var kw = (item.getAttribute('data-keywords') || '') + ' ' + (item.textContent || '');
      var catOk = activeFaqCat === 'all' || cat === activeFaqCat;
      var queryOk = !q || kw.toLowerCase().indexOf(q) !== -1;
      var show = catOk && queryOk;
      item.hidden = !show;
      if (show) {
        visible++;
        if (q) {
          item.classList.add('open');
          var btn = item.querySelector('.faq-q');
          if (btn) btn.setAttribute('aria-expanded', 'true');
        }
      }
    });

    var countEl = $('#faqCount');
    if (countEl) {
      var isEn = curLang() === 'en';
      countEl.textContent = visible + (isEn
        ? (visible === 1 ? ' answer' : ' answers')
        : (visible === 1 ? ' Antwort' : ' Antworten'));
    }

    var empty = $('#faqEmpty');
    var emptyWa = $('#faqEmptyWa');
    if (empty) empty.classList.toggle('show', visible === 0);
    if (emptyWa) {
      emptyWa.setAttribute('href', q
        ? waLink(curLang() === 'en'
            ? 'Hi Raphael, I have a quick question: ' + activeFaqQuery.trim()
            : 'Hallo Raphael, ich habe eine kurze Frage: ' + activeFaqQuery.trim())
        : waLink(curLang() === 'en'
            ? 'Hi Raphael, I have a quick question.'
            : 'Hallo Raphael, ich habe eine kurze Frage.'));
    }

    syncFaqExpandBtn();
  }

  function syncFaqExpandBtn() {
    var toggleAll = $('#faqToggleAll');
    var list = $('#faqList');
    if (!toggleAll || !list) return;
    var visibleItems = $$('.faq-item', list).filter(function (el) { return !el.hidden; });
    var anyClosed = visibleItems.some(function (el) { return !el.classList.contains('open'); });
    toggleAll.setAttribute('data-expanded', anyClosed ? 'false' : 'true');
    toggleAll.textContent = anyClosed
      ? t('faq.expandAll')
      : (curLang() === 'en' ? 'Collapse all' : 'Alle schließen');
  }

  function initFaq() {
    var section = $('#faq');
    var list = $('#faqList');
    if (!section || !list) return;

    section.addEventListener('click', function (e) {
      var qBtn = e.target.closest ? e.target.closest('.faq-q') : null;
      if (qBtn) {
        var item = qBtn.closest('.faq-item');
        if (item) {
          var isOpen = item.classList.toggle('open');
          qBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          syncFaqExpandBtn();
        }
        return;
      }

      var tab = e.target.closest ? e.target.closest('.faq-tab[data-faq-cat]') : null;
      if (tab) {
        activeFaqCat = tab.getAttribute('data-faq-cat') || 'all';
        $$('.faq-tab[data-faq-cat]', section).forEach(function (b) {
          b.setAttribute('aria-pressed', b === tab ? 'true' : 'false');
        });
        filterFaq();
        return;
      }

      var hint = e.target.closest ? e.target.closest('.faq-hint-btn[data-faq-hint]') : null;
      if (hint) {
        var sInput = $('#faqSearch');
        var sClear = $('#faqClear');
        activeFaqQuery = hint.getAttribute('data-faq-hint') || '';
        if (sInput) sInput.value = activeFaqQuery;
        if (sClear) sClear.classList.toggle('show', activeFaqQuery.length > 0);
        filterFaq();
      }
    });

    var searchInput = $('#faqSearch');
    var clearBtn = $('#faqClear');
    if (searchInput) {
      searchInput.addEventListener('input', debounce(function () {
        activeFaqQuery = searchInput.value;
        if (clearBtn) clearBtn.classList.toggle('show', activeFaqQuery.trim().length > 0);
        filterFaq();
      }, 120));
    }
    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', function () {
        searchInput.value = '';
        activeFaqQuery = '';
        clearBtn.classList.remove('show');
        filterFaq();
        searchInput.focus();
      });
    }

    var toggleAll = $('#faqToggleAll');
    if (toggleAll) {
      toggleAll.addEventListener('click', function () {
        var visibleItems = $$('.faq-item', list).filter(function (el) { return !el.hidden; });
        var anyClosed = visibleItems.some(function (el) { return !el.classList.contains('open'); });
        visibleItems.forEach(function (item) {
          item.classList.toggle('open', anyClosed);
          var btn = item.querySelector('.faq-q');
          if (btn) btn.setAttribute('aria-expanded', anyClosed ? 'true' : 'false');
        });
        syncFaqExpandBtn();
      });
    }

    filterFaq();
  }

  /* ═══════════════════════════════════════════════════════════════
     04.06 · MODERN BENTO GALLERY, ALBUMS, FILMSTRIP & LIGHTBOX
     ═══════════════════════════════════════════════════════════════ */
  var GAL_INITIAL_DESKTOP = 8;
  var activeGalFilter = 'all';
  var galExpanded = false;
  var flatSlides = [];
  var lbIndex = 0;
  var lbLastFocus = null;
  var lbSwapTimer = 0;
  var lbCloseTimer = 0;
  var lastIsMobileGal = window.innerWidth <= 680;

  function getPublishedPortfolio() {
    return (App.PORTFOLIO || []).filter(function (p) { return p.published; });
  }

  function updateGalleryCounts(all) {
    var counts = { all: all.length, kueche: 0, moebel: 0, wand: 0, garten: 0 };
    all.forEach(function (p) {
      if (counts[p.category] !== undefined) counts[p.category]++;
    });
    Object.keys(counts).forEach(function (key) {
      var badge = $('[data-gal-count="' + key + '"]');
      if (badge) badge.textContent = String(counts[key]);
    });
  }

  function buildFlatSlides(projects) {
    var out = [];
    projects.forEach(function (proj, pIdx) {
      var photos = Array.isArray(proj.photos) && proj.photos.length
        ? proj.photos
        : [{ src: proj.src, alt: proj.alt }];
      photos.forEach(function (ph, aIdx) {
        out.push({
          projIndex: pIdx,
          angleIndex: aIdx,
          angleTotal: photos.length,
          src: ph.src,
          alt: ph.alt || proj.alt,
          project: proj
        });
      });
    });
    return out;
  }

  function syncMobileGalleryNav() {
    var grid = $('#galleryGrid');
    var nav = $('#galMobNav');
    var bar = $('#galMobBar');
    var cnt = $('#galMobCounter');
    if (!grid || !nav || !bar || !cnt) return;

    var cards = $$('.gal-card', grid);
    var total = cards.length;
    if (total <= 1 || window.innerWidth > 680) {
      nav.hidden = true;
      return;
    }
    nav.hidden = false;
    var maxScroll = Math.max(1, grid.scrollWidth - grid.clientWidth);
    var ratio = Math.min(1, Math.max(0, grid.scrollLeft / maxScroll));
    var currentIdx = Math.min(total, Math.max(1, Math.round(ratio * (total - 1)) + 1));
    bar.style.width = Math.max(12, Math.round((currentIdx / total) * 100)) + '%';
    cnt.textContent = currentIdx + ' / ' + total;
  }

  function renderGallery(animate) {
    var grid = $('#galleryGrid');
    var statusEl = $('#galStatus');
    var moreWrap = $('#galMoreWrap');
    var moreBtn = $('#galMoreBtn');
    var moreLbl = $('#galMoreLbl');
    if (!grid) return;

    var l = curLang();
    var all = getPublishedPortfolio();
    updateGalleryCounts(all);

    var filtered = all.filter(function (p) {
      return activeGalFilter === 'all' || p.category === activeGalFilter;
    });

    var isMobile = window.innerWidth <= 680;
    lastIsMobileGal = isMobile;
    var canCollapse = activeGalFilter === 'all' && !isMobile && filtered.length > GAL_INITIAL_DESKTOP;
    var shown = (canCollapse && !galExpanded)
      ? filtered.slice(0, GAL_INITIAL_DESKTOP)
      : filtered;

    flatSlides = buildFlatSlides(filtered);

    var useMosaic = activeGalFilter === 'all' && !galExpanded && !isMobile && shown.length >= GAL_INITIAL_DESKTOP;
    grid.classList.toggle('is-mosaic', useMosaic);
    grid.classList.toggle('is-compact', !useMosaic && shown.length <= 2);

    if (statusEl) {
      statusEl.textContent = t('gal.showing', { shown: shown.length, total: filtered.length });
    }

    if (moreWrap && moreBtn && moreLbl) {
      if (canCollapse) {
        moreWrap.hidden = false;
        var remaining = filtered.length - GAL_INITIAL_DESKTOP;
        moreBtn.setAttribute('aria-expanded', galExpanded ? 'true' : 'false');
        moreLbl.textContent = galExpanded
          ? t('gal.showLess')
          : t('gal.showMore', { n: remaining });
      } else {
        moreWrap.hidden = true;
      }
    }

    if (!shown.length) {
      grid.innerHTML = '<div class="gal-empty">'
        + '<h3>' + esc(t('gal.emptyTitle')) + '</h3>'
        + '<p>' + esc(t('gal.emptyText')) + '</p>'
        + '</div>';
      syncMobileGalleryNav();
      return;
    }

    grid.innerHTML = shown.map(function (item, idx) {
      var copy = item[l] || item.de;
      var alt = (item.alt && (item.alt[l] || item.alt.de)) || copy.title;
      var photoTotal = (Array.isArray(item.photos) && item.photos.length > 1) ? item.photos.length : 0;
      var animClass = animate && !prefersReduced() ? ' fx-card-in' : '';
      var styleParts = ['--stagger:' + Math.min(idx, 10)];
      if (item.focal) styleParts.push('--focal:' + esc(item.focal));

      var albumHtml = photoTotal
        ? '<span class="gal-album-pill"><svg class="ico" aria-hidden="true"><use href="#i-camera"/></svg>' + esc(t('gal.photosCount', { n: photoTotal })) + '</span>'
        : '';
      var locHtml = item.location
        ? '<span class="gal-loc"><svg class="ico" aria-hidden="true"><use href="#i-pin"/></svg>' + esc(item.location) + '</span>'
        : '';

      return '<button type="button" class="gal-card' + animClass + '" style="' + styleParts.join(';') + '" data-gal-idx="' + idx + '" aria-label="' + esc(copy.title) + '">'
        + '<div class="gal-media">'
        + '<img src="' + esc(item.src) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async" />'
        + '<div class="gal-top-badges">'
        + '<span class="gal-chip">' + esc(copy.tag) + '</span>'
        + '<span class="gal-right-pills">' + albumHtml + locHtml + '</span>'
        + '</div>'
        + '<div class="gal-bottom-bar">'
        + '<span class="gal-num">' + (idx < 9 ? '0' : '') + (idx + 1) + '</span>'
        + '<span class="gal-zoom" aria-hidden="true"><svg class="ico"><use href="#i-zoom"/></svg></span>'
        + '</div>'
        + '</div>'
        + '<div class="gal-body">'
        + '<h3>' + esc(copy.title) + '</h3>'
        + '<p>' + esc(copy.desc) + '</p>'
        + '</div></button>';
    }).join('');

    if (animate) grid.scrollLeft = 0;
    syncMobileGalleryNav();
  }

  function renderLightboxThumbs() {
    var wrap = $('#lbThumbs');
    if (!wrap) return;
    if (flatSlides.length <= 1) {
      wrap.hidden = true;
      wrap.innerHTML = '';
      return;
    }
    var l = curLang();
    wrap.hidden = false;
    wrap.innerHTML = flatSlides.map(function (slide, idx) {
      var copy = slide.project[l] || slide.project.de;
      var active = idx === lbIndex;
      return '<button type="button" role="tab" aria-selected="' + (active ? 'true' : 'false') + '" class="lb-thumb' + (active ? ' active' : '') + '" data-lb-thumb="' + idx + '" aria-label="' + esc(copy.title + ' (' + (idx + 1) + '/' + flatSlides.length + ')') + '">'
        + '<img src="' + esc(slide.src) + '" alt="" loading="lazy" decoding="async" />'
        + '</button>';
    }).join('');
  }

  function updateLightbox() {
    var slide = flatSlides[lbIndex];
    if (!slide) return;
    var item = slide.project;
    var l = curLang();
    var copy = item[l] || item.de;
    var img = $('#lbImg');
    var tag = $('#lbTag');
    var cnt = $('#lbCounter');
    var ttl = $('#lbTitle');
    var desc = $('#lbDesc');
    var prev = $('#lbPrev');
    var next = $('#lbNext');
    var waBtn = $('#lbWaBtn');

    if (img) {
      if (lbSwapTimer) clearTimeout(lbSwapTimer);
      img.classList.add('is-swapping');
      img.onload = function () { img.classList.remove('is-swapping'); };
      img.onerror = function () { img.classList.remove('is-swapping'); };
      img.src = slide.src;
      img.alt = (slide.alt && (slide.alt[l] || slide.alt.de)) || copy.title;
      if (img.complete && img.naturalWidth > 0) {
        img.classList.remove('is-swapping');
      } else {
        lbSwapTimer = setTimeout(function () {
          img.classList.remove('is-swapping');
          lbSwapTimer = 0;
        }, 280);
      }
    }

    var angleSuffix = slide.angleTotal > 1 ? ' · ' + (slide.angleIndex + 1) + '/' + slide.angleTotal : '';
    if (tag) tag.textContent = copy.tag + (item.location ? ' · ' + item.location : '') + angleSuffix;
    if (cnt) cnt.textContent = (lbIndex + 1) + ' / ' + flatSlides.length;
    if (ttl) ttl.textContent = copy.title;
    if (desc) desc.textContent = copy.desc;

    if (waBtn) {
      var msg = l === 'en'
        ? 'Hi Raphael, I saw your project "' + copy.title + '" in your gallery and would like to ask about a similar build.'
        : 'Hallo Raphael, ich habe dein Projekt „' + copy.title + '“ in der Galerie gesehen und möchte gerne ein ähnliches Projekt anfragen.';
      waBtn.setAttribute('href', waLink(msg));
    }

    var single = flatSlides.length <= 1;
    if (prev) prev.hidden = single;
    if (next) next.hidden = single;

    var thumbs = $$('#lbThumbs .lb-thumb');
    thumbs.forEach(function (btn, idx) {
      var on = idx === lbIndex;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on && typeof btn.scrollIntoView === 'function') {
        try { btn.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', inline: 'center', block: 'nearest' }); } catch (e) {}
      }
    });
  }

  function openLightbox(projIdx) {
    var lb = $('#galleryLightbox');
    if (!lb || !flatSlides.length) return;
    if (lbCloseTimer) {
      clearTimeout(lbCloseTimer);
      lbCloseTimer = 0;
    }
    lbLastFocus = document.activeElement;

    var targetSlide = 0;
    for (var i = 0; i < flatSlides.length; i++) {
      if (flatSlides[i].projIndex === projIdx) {
        targetSlide = i;
        break;
      }
    }
    lbIndex = targetSlide;
    renderLightboxThumbs();
    updateLightbox();

    lb.hidden = false;
    lb.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(function () { lb.classList.add('open'); });
    if (typeof App.syncBodyLock === 'function') App.syncBodyLock();
    var closeBtn = $('#lbClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var lb = $('#galleryLightbox');
    if (!lb || lb.hidden) return;
    if (lbCloseTimer) clearTimeout(lbCloseTimer);
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    lbCloseTimer = setTimeout(function () {
      lbCloseTimer = 0;
      if (!lb.classList.contains('open')) lb.hidden = true;
      if (typeof App.syncBodyLock === 'function') App.syncBodyLock();
      if (lbLastFocus && typeof lbLastFocus.focus === 'function' && document.contains(lbLastFocus)) {
        try { lbLastFocus.focus(); } catch (e) {}
      }
      lbLastFocus = null;
    }, prefersReduced() ? 0 : 260);
  }

  function initPortfolio() {
    var section = $('#projekte');
    if (!section) return;

    section.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('[data-gal-filter]') : null;
      if (chip) {
        activeGalFilter = chip.getAttribute('data-gal-filter') || 'all';
        galExpanded = false;
        $$('[data-gal-filter]', section).forEach(function (b) {
          b.setAttribute('aria-pressed', b === chip ? 'true' : 'false');
        });
        renderGallery(true);
        return;
      }

      if (e.target.closest && e.target.closest('#galMoreBtn')) {
        galExpanded = !galExpanded;
        renderGallery(true);
        if (!galExpanded) scrollToEl('projekte');
        return;
      }

      var grid = $('#galleryGrid');
      if (grid && e.target.closest && e.target.closest('#galSlidePrev')) {
        grid.scrollBy({ left: -Math.round(grid.clientWidth * 0.85), behavior: prefersReduced() ? 'auto' : 'smooth' });
        return;
      }
      if (grid && e.target.closest && e.target.closest('#galSlideNext')) {
        grid.scrollBy({ left: Math.round(grid.clientWidth * 0.85), behavior: prefersReduced() ? 'auto' : 'smooth' });
        return;
      }

      var card = e.target.closest ? e.target.closest('.gal-card[data-gal-idx]') : null;
      if (card) openLightbox(parseInt(card.getAttribute('data-gal-idx'), 10) || 0);
    });

    var gridEl = $('#galleryGrid');
    if (gridEl) {
      /* CSP-safe capture-phase image error handler (replaces inline onerror) */
      gridEl.addEventListener('error', function (e) {
        var img = e.target;
        if (img && img.tagName === 'IMG' && img.parentNode) {
          img.parentNode.classList.add('is-broken');
        }
      }, true);

      gridEl.addEventListener('scroll', debounce(syncMobileGalleryNav, 40), { passive: true });
    }

    /* Only rebuild gallery DOM when crossing the 680px mobile/desktop threshold */
    window.addEventListener('resize', debounce(function () {
      var nowMobile = window.innerWidth <= 680;
      if (nowMobile !== lastIsMobileGal) {
        renderGallery(false);
      } else {
        syncMobileGalleryNav();
      }
    }, 180));

    var lb = $('#galleryLightbox');
    if (lb) {
      var touchX = 0;
      lb.addEventListener('click', function (e) {
        var thumb = e.target.closest ? e.target.closest('[data-lb-thumb]') : null;
        if (thumb) {
          lbIndex = parseInt(thumb.getAttribute('data-lb-thumb'), 10) || 0;
          updateLightbox();
        } else if (e.target === lb || (e.target.closest && e.target.closest('#lbClose'))) {
          closeLightbox();
        } else if (e.target.closest && e.target.closest('#lbPrev') && flatSlides.length > 1) {
          lbIndex = (lbIndex - 1 + flatSlides.length) % flatSlides.length;
          updateLightbox();
        } else if (e.target.closest && e.target.closest('#lbNext') && flatSlides.length > 1) {
          lbIndex = (lbIndex + 1) % flatSlides.length;
          updateLightbox();
        }
      });

      lb.addEventListener('touchstart', function (e) {
        if (e.touches && e.touches.length === 1) touchX = e.touches[0].clientX;
      }, { passive: true });
      lb.addEventListener('touchend', function (e) {
        if (!touchX || !e.changedTouches || !e.changedTouches.length || flatSlides.length <= 1) return;
        var dx = e.changedTouches[0].clientX - touchX;
        touchX = 0;
        if (Math.abs(dx) > 48) {
          lbIndex = (lbIndex + (dx < 0 ? 1 : -1) + flatSlides.length) % flatSlides.length;
          updateLightbox();
        }
      }, { passive: true });

      document.addEventListener('keydown', function (e) {
        if (lb.hidden || !lb.classList.contains('open')) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          closeLightbox();
        } else if (e.key === 'ArrowLeft' && flatSlides.length > 1) {
          lbIndex = (lbIndex - 1 + flatSlides.length) % flatSlides.length;
          updateLightbox();
        } else if (e.key === 'ArrowRight' && flatSlides.length > 1) {
          lbIndex = (lbIndex + 1) % flatSlides.length;
          updateLightbox();
        } else if (e.key === 'Tab') {
          var focusables = $$('button:not([hidden]):not([disabled]), a[href]:not([hidden])', lb);
          if (!focusables.length) return;
          var first = focusables[0];
          var last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });
    }

    renderGallery(false);
  }

  /* ═══════════════════════════════════════════════════════════════
     04.07 · VERIFIED PROFILES & REVIEWS HUB (Section 12-B)
     ═══════════════════════════════════════════════════════════════ */
  var activeRevFilter = 'all';

  function renderPlatformRatings() {
    var stats = App.PLATFORM_STATS || {};
    [
      { id: '#ratingMh', data: stats.myhammer },
      { id: '#ratingC24', data: stats.check24 }
    ].forEach(function (entry) {
      var el = $(entry.id);
      if (!el) return;
      if (entry.data && entry.data.rating) {
        el.hidden = false;
        el.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-star"/></svg>'
          + '<span>' + esc(entry.data.rating) + '/5</span>'
          + (entry.data.count ? '<small>(' + esc(entry.data.count) + ')</small>' : '');
      } else {
        el.hidden = true;
      }
    });
  }

  function renderReviews(animate) {
    var grid = $('#reviewsGrid');
    var toolbar = $('#revToolbar');
    if (!grid) return;

    renderPlatformRatings();

    var l = curLang();
    var all = (App.REVIEWS || []).filter(function (r) { return r.published; });
    if (toolbar) toolbar.hidden = all.length < 2;

    var items = all.filter(function (r) {
      return activeRevFilter === 'all' || r.platform === activeRevFilter;
    });

    if (!items.length) {
      grid.innerHTML = '<div class="rev-empty">'
        + '<h3>' + esc(t('rev.emptyTitle')) + '</h3>'
        + '<p>' + esc(t('rev.emptyText')) + '</p>'
        + '</div>';
      return;
    }

    grid.innerHTML = items.map(function (r, idx) {
      var isMh = r.platform === 'myhammer';
      var starsHtml = '';
      var score = Math.max(1, Math.min(5, Number(r.rating) || 5));
      for (var i = 1; i <= 5; i++) {
        starsHtml += '<svg class="ico' + (i > score ? ' is-empty' : '') + '" aria-hidden="true"><use href="#i-star"/></svg>';
      }
      var text = (r.text && (r.text[l] || r.text.de)) || '';
      var service = (r.service && (r.service[l] || r.service.de)) || '';
      var profileUrl = safeHref((App.CONFIG && App.CONFIG.profiles && App.CONFIG.profiles[r.platform]) || '#');
      var animClass = animate && !prefersReduced() ? ' fx-card-in' : '';

      return '<article class="rev-card' + animClass + '" style="--stagger:' + Math.min(idx, 8) + '">'
        + '<div class="rev-card-top">'
        + '<span class="rev-stars" role="img" aria-label="' + score + ' / 5">' + starsHtml + '</span>'
        + '<a href="' + esc(profileUrl) + '" target="_blank" rel="noopener noreferrer" class="rev-source rev-source--' + esc(r.platform) + '">'
        + (isMh ? 'MyHammer' : 'CHECK24')
        + '</a></div>'
        + '<p class="rev-quote">„' + esc(text) + '“</p>'
        + '<div class="rev-foot">'
        + '<div><strong>' + esc(r.author || 'Kunde') + '</strong><span>' + esc(service) + (r.location ? ' · ' + esc(r.location) : '') + '</span></div>'
        + '<span>' + esc(r.date || '') + '</span>'
        + '</div></article>';
    }).join('');
  }

  function initReviews() {
    var section = $('#bewertungen');
    if (!section) return;

    section.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('[data-rev-filter]') : null;
      if (!chip) return;
      activeRevFilter = chip.getAttribute('data-rev-filter') || 'all';
      $$('[data-rev-filter]', section).forEach(function (b) {
        b.setAttribute('aria-pressed', b === chip ? 'true' : 'false');
      });
      renderReviews(true);
    });

    renderReviews(false);
  }

  /* ═══════════════════════════════════════════════════════════════
     04.08 · FOOTER LIVE STATUS, COPY, ZONES & PRIVACY RESET (Section 15)
     ═══════════════════════════════════════════════════════════════ */
  function getBerlinDayAndHour() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Europe/Berlin',
        weekday: 'short',
        hour: 'numeric',
        hour12: false
      }).formatToParts(new Date());
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var weekday = '';
      var hourVal = 0;
      parts.forEach(function (p) {
        if (p.type === 'weekday') weekday = p.value;
        if (p.type === 'hour') hourVal = parseInt(p.value, 10);
      });
      if (hourVal === 24) hourVal = 0;
      if (map[weekday] !== undefined && !isNaN(hourVal)) {
        return { day: map[weekday], hour: hourVal };
      }
    } catch (e) {}
    var now = new Date();
    return { day: now.getDay(), hour: now.getHours() };
  }

  function updateFooterLiveStatus() {
    var badge = $('#footerLiveStatus');
    var label = $('#footerLiveLabel');
    if (!badge || !label) return;

    var clock = getBerlinDayAndHour();
    var h = (App.CONFIG && App.CONFIG.hours) || { days: [1, 2, 3, 4, 5], openHour: 18, closeHour: 20 };
    var isOpen = h.days.indexOf(clock.day) !== -1 && clock.hour >= h.openHour && clock.hour < h.closeHour;

    badge.classList.toggle('is-away', !isOpen);
    label.textContent = isOpen ? t('footer.statusOpen') : t('footer.statusAway');
  }

  function initFooter() {
    var yearEl = $('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    updateFooterLiveStatus();
    setInterval(updateFooterLiveStatus, 60000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) updateFooterLiveStatus();
    });

    document.body.addEventListener('click', function (e) {
      var copyBtn = e.target.closest ? e.target.closest('[data-copy]') : null;
      if (copyBtn) {
        copyText(copyBtn.getAttribute('data-copy'), t('toast.copied'));
        return;
      }

      var zonePill = e.target.closest ? e.target.closest('[data-select-zone]') : null;
      if (zonePill) {
        var z = zonePill.getAttribute('data-select-zone');
        if (window.RaphisConfigurator) {
          window.RaphisConfigurator.setTravelZone(z, false);
        }
        if (zonePill.hasAttribute('data-footer-zone-scroll')) {
          scrollToEl('konfigurator');
        }
        return;
      }

      var grpBtn = e.target.closest ? e.target.closest('.f-group-btn') : null;
      if (grpBtn) {
        var grp = grpBtn.closest('.f-group');
        if (grp) {
          var open = grp.classList.toggle('open');
          grpBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        }
        return;
      }

      var resetBtn = e.target.closest ? e.target.closest('#footerResetStorage, [data-reset-local]') : null;
      if (resetBtn) {
        if (App.CONFIG) {
          App.safeRemove(App.CONFIG.themeKey);
          App.safeRemove(App.CONFIG.langKey);
          App.safeRemove(App.CONFIG.basketKey);
        }
        if (window.RaphisConfigurator && typeof window.RaphisConfigurator.resetBasket === 'function') {
          window.RaphisConfigurator.resetBasket();
        }
        if (typeof App.applyLang === 'function') App.applyLang('de');
        if (typeof App.applyTheme === 'function') {
          App.applyTheme('light');
        } else {
          document.documentElement.setAttribute('data-theme', 'light');
          ['#themeIcon use', '#footerThemeIcon use'].forEach(function (sel) {
            var iconUse = $(sel);
            if (iconUse) iconUse.setAttribute('href', '#i-moon');
          });
          var lbl = $('#footerThemeLbl');
          if (lbl) lbl.textContent = 'Dunkel';
        }
        syncThemeColor();
        toast(t('toast.storageCleared'));
      }
    });
  }

  /* ═══════════════════════════════════════════════════════════════
     04.09 · LIVING UI & TACTILE MOTION ENGINE
     (Hero chat choreography, rAF-throttled 3D tilt, spotlight, cart pop)
     ═══════════════════════════════════════════════════════════════ */
  function initLivingUI() {
    if (prefersReduced()) {
      var heroCard = $('.hq-card');
      if (heroCard) heroCard.classList.add('is-live');
      return;
    }

    /* 1. Staggered Hero WhatsApp Chat Entrance */
    var hqCard = $('.hq-card');
    if (hqCard) {
      setTimeout(function () {
        hqCard.classList.add('is-live');
      }, 160);
    }

    /* 2. Tactile Cart-Add Pop on Mobile Bar & Desktop Floating Pill */
    var mobCount = $('#mkMobCount');
    var mobBar = $('#mkMobBar');
    var floatPill = $('#receiptFloat');
    if ('MutationObserver' in window && mobCount) {
      var prevCount = mobCount.textContent;
      var cartObs = new MutationObserver(function () {
        if (mobCount.textContent === prevCount) return;
        prevCount = mobCount.textContent;
        [mobBar, floatPill].forEach(function (el) {
          if (!el) return;
          el.classList.remove('fx-pop');
          void el.offsetWidth;
          el.classList.add('fx-pop');
        });
      });
      cartObs.observe(mobCount, { childList: true, characterData: true, subtree: true });
    }

    /* 3. Desktop-Only rAF-Throttled 3D Tilt + Cursor Light Sheen */
    if (!isTouch()) {
      $$('.hq-card, .prof-card, .tax-card').forEach(function (card) {
        var maxDeg = card.classList.contains('hq-card') ? 4.5 : 3;
        var tiltRaf = 0;
        var lastMove = null;

        card.addEventListener('mousemove', function (e) {
          lastMove = e;
          if (tiltRaf) return;
          tiltRaf = requestAnimationFrame(function () {
            tiltRaf = 0;
            if (!lastMove) return;
            var r = card.getBoundingClientRect();
            if (!r.width || !r.height) return;
            var px = (lastMove.clientX - r.left) / r.width;
            var py = (lastMove.clientY - r.top) / r.height;
            var rx = (0.5 - py) * (maxDeg * 2);
            var ry = (px - 0.5) * (maxDeg * 2);
            card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
            card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
            card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-2px)';
          });
        });

        card.addEventListener('mouseleave', function () {
          if (tiltRaf) {
            cancelAnimationFrame(tiltRaf);
            tiltRaf = 0;
          }
          lastMove = null;
          card.style.transform = '';
        });
      });

      /* Extended rAF-throttled spotlight for steps, gallery & quality cards */
      var spotRaf = 0;
      var spotEvent = null;
      document.body.addEventListener('mousemove', function (e) {
        spotEvent = e;
        if (spotRaf) return;
        spotRaf = requestAnimationFrame(function () {
          spotRaf = 0;
          if (!spotEvent || !spotEvent.target || !spotEvent.target.closest) return;
          var card = spotEvent.target.closest('.step, .quality-card, .gal-card');
          if (!card) return;
          var r = card.getBoundingClientRect();
          if (!r.width || !r.height) return;
          card.style.setProperty('--mx', (((spotEvent.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
          card.style.setProperty('--my', (((spotEvent.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
        });
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     04.10 · DEEP-LINK HASH SUPPORT & MASTER BOOT SEQUENCE
     ═══════════════════════════════════════════════════════════════ */
  function parseHashParams(query) {
    var params = {};
    if (!query) return params;
    if (typeof window.URLSearchParams === 'function') {
      new window.URLSearchParams(query).forEach(function (v, k) { params[k] = v; });
      return params;
    }
    query.split('&').forEach(function (pair) {
      var idx = pair.indexOf('=');
      if (idx <= 0) return;
      try {
        params[decodeURIComponent(pair.slice(0, idx))] = decodeURIComponent(pair.slice(idx + 1));
      } catch (e) {}
    });
    return params;
  }

  function handleDeepLinkHash() {
    var hash = window.location.hash || '';
    if (hash.indexOf('#konfigurator?') !== 0) return;

    var params = parseHashParams(hash.slice('#konfigurator?'.length));
    if (params.aisle && window.RaphisConfigurator) {
      window.RaphisConfigurator.openAisle(params.aisle, params.drawer || null, params.item || null);
      setTimeout(function () { scrollToEl('konfigurator'); }, 120);
    }
  }

  function rerenderSections() {
    applyServiceFilter(activeServiceFilter, false);
    updatePrepProgress();
    updateTaxCalculator(undefined, false);
    filterFaq();
    renderGallery(false);
    renderReviews(false);
    if (lastLookupRaw) lookupLocation(lastLookupRaw);
    updateFooterLiveStatus();
    syncThemeColor();
    syncStageLabelledBy();
  }

  function boot() {
    if (typeof App.initTheme === 'function') App.initTheme();
    if (typeof App.initLang === 'function') App.initLang();
    if (typeof App.initMenu === 'function') App.initMenu();
    if (typeof App.initScrollFX === 'function') App.initScrollFX();
    if (typeof App.initReveal === 'function') App.initReveal();
    if (typeof App.initMagnetic === 'function') App.initMagnetic();
    if (typeof App.initSpotlight === 'function') App.initSpotlight();
    if (typeof App.initAnchors === 'function') App.initAnchors();

    if (typeof App.initConfigurator === 'function') App.initConfigurator();
    if (typeof App.initServiceModal === 'function') App.initServiceModal();
    if (typeof App.initFloatingReceipt === 'function') App.initFloatingReceipt();

    initServiceFilter();
    initCoverage();
    initPrepChecklist();
    initTaxCalculator();
    initFaq();
    initPortfolio();
    initReviews();
    initFooter();
    initLivingUI();
    initDocumentSyncObservers();
    handleDeepLinkHash();

    window.addEventListener('hashchange', handleDeepLinkHash);

    if (window.console && console.info) {
      console.info('%cRaphis boot: ✓', 'color:#C2410C;font-weight:700');
    }
  }

  App.updateFooterLiveStatus = updateFooterLiveStatus;
  window.RaphisSections = {
    rerender: rerenderSections,
    selectCoverageZone: selectCoverageZone,
    lookupLocation: lookupLocation
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})(window, document);