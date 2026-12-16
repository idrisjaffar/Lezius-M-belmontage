/* =====================================================================
   04 · PAGE SECTIONS (SERVICES FILTER, COVERAGE, PREP, TAX, FAQ,
        FOOTER) & APPLICATION BOOT LOADER
   Shared namespace: window.RaphisApp
   Depends on:       js/01-config.js, js/02-utils.js, (optional) js/03-configurator.js
   Load order:       4 of 4
   ===================================================================== */
(function (window, document) {
  'use strict';

  var App = window.RaphisApp = window.RaphisApp || {};

  /* Shorthand references to shared helpers from 02-utils.js */
  var $ = App.$;
  var $$ = App.$$;
  var safeRemove = App.safeRemove;
  var debounce = App.debounce;
  var t = App.t;
  var fmtEur = App.fmtEur;
  var waLink = App.waLink;
  var scrollToEl = App.scrollToEl;
  var toast = App.toast;
  var copyText = App.copyText;

  function curLang() {
    return App.lang || 'de';
  }

  /* ═══════════════════════════════════════════════════════════════
     04.01 · SERVICES GRID FILTER
     ═══════════════════════════════════════════════════════════════ */
  function initServicesGrid() {
    var chips = $$('[data-filter]');
    if (!chips.length) return;

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var filter = chip.getAttribute('data-filter');
        chips.forEach(function (c) {
          c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
        });

        var visible = 0;
        $$('#serviceGrid .svc').forEach(function (card) {
          var hide = (filter !== 'all' && card.getAttribute('data-category') !== filter);
          card.hidden = hide;
          card.setAttribute('data-hidden', hide ? 'true' : 'false');
          if (!hide) visible++;
        });

        var cnt = $('#servicesCount');
        if (cnt) {
          cnt.textContent = visible + (curLang() === 'en'
            ? (visible === 1 ? ' service' : ' services')
            : (visible === 1 ? ' Leistung' : ' Leistungen'));
        }
      });
    });
  }

  /* ═══════════════════════════════════════════════════════════════
     04.02 · COVERAGE RADAR & PLZ / CITY CHECKER
     ═══════════════════════════════════════════════════════════════ */
  function initCoverage() {
    function selectRegion(zone) {
      if (!zone) return;
      $$('.coverage-tab[data-region]').forEach(function (tab) {
        tab.setAttribute('aria-selected', tab.getAttribute('data-region') === zone ? 'true' : 'false');
      });
      $$('.coverage-panel[data-panel]').forEach(function (panel) {
        panel.classList.toggle('active', panel.getAttribute('data-panel') === zone);
      });
      $$('[data-radar-zone]').forEach(function (el) {
        el.classList.toggle('active', el.getAttribute('data-radar-zone') === zone);
      });
    }

    function applyZoneToConfigurator(zone, silent) {
      if (window.RaphisConfigurator && typeof window.RaphisConfigurator.setTravelZone === 'function') {
        window.RaphisConfigurator.setTravelZone(zone, silent);
      }
    }

    $$('.coverage-tab[data-region]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        selectRegion(tab.getAttribute('data-region'));
      });
    });

    $$('[data-radar-zone]').forEach(function (el) {
      el.addEventListener('click', function () {
        selectRegion(el.getAttribute('data-radar-zone'));
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectRegion(el.getAttribute('data-radar-zone'));
        }
      });
    });

    $$('[data-select-calc-city]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyZoneToConfigurator(btn.getAttribute('data-select-calc-city'));
        scrollToEl('konfigurator');
      });
    });

    $$('[data-select-zone]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var z = btn.getAttribute('data-select-zone');
        selectRegion(z);
        applyZoneToConfigurator(z);
        if (btn.hasAttribute('data-footer-zone-scroll')) scrollToEl('konfigurator');
      });
    });

    /* PLZ / City Lookup */
    var form = $('#covCheckForm');
    var input = $('#covSearchInput');
    var resBox = $('#covResult');
    var resTitle = $('#covResTitle');
    var resFee = $('#covResFee');
    var resDesc = $('#covResDesc');
    var resBook = $('#covResBook');
    var resCalc = $('#covResCalc');
    var resWa = $('#covResWa');
    var matchedZone = 'augsburg';

    var Z1_KW = [
      'augsburg', 'gersthofen', 'neusäß', 'neusaess', 'stadtbergen', 'diedorf',
      'friedberg', 'kissing', 'königsbrunn', 'koenigsbrunn', 'bobingen', 'affing',
      'gessertshausen', 'inningen', 'lechhausen', 'göggingen', 'haunstetten',
      'pfersee', 'kriegshaber', 'oberhausen', 'hochzoll'
    ];
    var Z2_KW = [
      'landsberg', 'dachau', 'fürstenfeldbruck', 'fuerstenfeldbruck', 'ffb',
      'aichach', 'donauwörth', 'donauwoerth', 'meitingen', 'wertingen', 'mering',
      'olching', 'schwabmünchen', 'schwabmuenchen', 'kaufering', 'buchloe',
      'zusmarshausen', 'dinkelscherben', 'burgau', 'krumbach', 'odelzhausen',
      'dasing', 'schrobenhausen'
    ];
    var Z3_KW = [
      'münchen', 'muenchen', 'munich', 'germering', 'puchheim', 'starnberg',
      'gauting', 'unterhaching', 'taufkirchen', 'garching', 'haar', 'ulm',
      'neu-ulm', 'günzburg', 'guenzburg', 'ingolstadt', 'neuburg', 'kaufbeuren',
      'weilheim', 'mindelheim', 'pasing', 'schwabing', 'sendling', 'laim', 'trudering'
    ];

    function lookupLocation(raw) {
      var val = (raw || '').trim();
      if (!val || !resBox) return;

      var low = val.toLowerCase();
      var isEn = curLang() === 'en';
      var zone = null;

      if (/^861\d{2}$/.test(low) || /^863(16|43|56|68|91|99)$/.test(low) || /^86420$/.test(low)) zone = 'augsburg';
      else if (/^86[345689]\d{2}$/.test(low) || /^822\d{2}$/.test(low) || /^852\d{2}$/.test(low)) zone = 'umland';
      else if (/^8[0125]\d{3}$/.test(low) || /^89[02]\d{2}$/.test(low)) zone = 'muenchen';
      else if (Z1_KW.some(function (k) { return low.indexOf(k) !== -1; })) zone = 'augsburg';
      else if (Z2_KW.some(function (k) { return low.indexOf(k) !== -1; })) zone = 'umland';
      else if (Z3_KW.some(function (k) { return low.indexOf(k) !== -1; })) zone = 'muenchen';

      resBox.classList.add('show');

      if (zone) {
        matchedZone = zone;
        selectRegion(zone);
        resBox.classList.toggle('is-paid', zone !== 'augsburg');

      if (zone === 'augsburg') {
          resTitle.textContent = isEn ? 'Zone 1 · Augsburg & nearby (0–10 km)' : 'Zone 1 · Augsburg & Nahbereich (0–10 km)';
          resFee.textContent = isEn ? '0 € travel' : '0 € Anfahrt';
          resDesc.textContent = isEn
            ? 'Great news! Travel to "' + val + '" is completely free (0 €).'
            : 'Super! Für „' + val + '“ ist die Anfahrt komplett kostenlos (0 €).';
        } else if (zone === 'umland') {
          resTitle.textContent = isEn ? 'Zone 2 · Surrounding area (10–40 km)' : 'Zone 2 · Umland (10–40 km)';
          resFee.textContent = isEn ? '+25 € flat' : '+25 € Pauschale';
          resDesc.textContent = isEn
            ? 'For "' + val + '" our flat round-trip travel fee of +25 € applies.'
            : 'Für „' + val + '“ gilt die faire Hin- & Rückfahrtpauschale von +25 €.';
        } else {
          resTitle.textContent = isEn ? 'Zone 3 · Munich & region (40–80 km)' : 'Zone 3 · München & Region (40–80 km)';
          resFee.textContent = isEn ? '+45 € flat' : '+45 € Pauschale';
          resDesc.textContent = isEn
            ? 'For "' + val + '" our flat round-trip travel fee of +45 € applies.'
            : 'Für „' + val + '“ gilt die feste Hin- & Rückfahrtpauschale von +45 €.';
        }

        if (resBook) resBook.style.display = '';
        if (resCalc) resCalc.style.display = '';
        if (resWa) resWa.style.display = 'none';
      } else {
        matchedZone = 'muenchen';
        resBox.classList.add('is-paid');
        resTitle.textContent = (isEn ? 'Custom check · "' : 'Individuelle Prüfung · „') + val + (isEn ? '"' : '“');
        resFee.textContent = isEn ? 'On request' : 'Auf Anfrage';
        resDesc.textContent = isEn
          ? 'This location is outside our standard ZIP list. For larger projects we are happy to travel further after a quick check.'
          : 'Dieser Ort liegt außerhalb unserer Standard-PLZ-Liste. Für größere Projekte fahren wir nach kurzer Abstimmung gerne weiter.';
        if (resBook) resBook.style.display = 'none';
        if (resCalc) resCalc.style.display = 'none';
        if (resWa) {
          resWa.style.display = '';
          resWa.setAttribute('href', waLink('Hallo Raphael, fahren Sie auch nach ' + val + ' für eine Montage?'));
        }
      }
    }

    if (form && input) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        lookupLocation(input.value);
      });
    }

    $$('[data-cov-sample]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sample = btn.getAttribute('data-cov-sample');
        if (input) input.value = sample;
        lookupLocation(sample);
      });
    });

    if (resBook) {
      resBook.addEventListener('click', function () {
        applyZoneToConfigurator(matchedZone);
        if (input && input.value.trim() && window.RaphisConfigurator && typeof window.RaphisConfigurator.setDetailCity === 'function') {
          window.RaphisConfigurator.setDetailCity(input.value.trim());
        }
        scrollToEl('konfigurator');
      });
    }

    if (resCalc) {
      resCalc.addEventListener('click', function () {
        applyZoneToConfigurator(matchedZone);
        scrollToEl('konfigurator');
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     04.03 · PRE-APPOINTMENT PREP CHECKLIST
     ═══════════════════════════════════════════════════════════════ */
  function initPrepChecklist() {
    var grid = $('#prepGrid');
    var prog = $('#prepProgress');
    if (!grid) return;

    function updatePrep() {
      var items = $$('.prep-item', grid);
      var done = items.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).length;
      if (prog) {
        prog.textContent = done + ' / ' + items.length + (curLang() === 'en' ? ' ready' : ' bereit');
      }
    }

    grid.addEventListener('click', function (e) {
      var item = e.target.closest ? e.target.closest('.prep-item') : null;
      if (!item) return;
      var next = item.getAttribute('aria-pressed') !== 'true';
      item.setAttribute('aria-pressed', next ? 'true' : 'false');
      updatePrep();
    });

    updatePrep();
  }

  /* ═══════════════════════════════════════════════════════════════
     04.04 · § 35a EStG 20% TAX-BACK CALCULATOR
     ═══════════════════════════════════════════════════════════════ */
  function initTaxCalc() {
    var range = $('#taxRange');
    var amountEl = $('#taxAmountVal');
    var saveEl = $('#taxSaveVal');
    var effEl = $('#taxEffVal');
    var presets = $$('.tax-preset[data-tax-val]');
    if (!range) return;

    function update(val) {
      var amount = parseInt(val, 10) || 500;
      var save = Math.min(1200, Math.round(amount * 0.2));
      var eff = amount - save;
      if (amountEl) amountEl.textContent = fmtEur(amount);
      if (saveEl) saveEl.textContent = fmtEur(save);
      if (effEl) effEl.textContent = fmtEur(eff);
      presets.forEach(function (b) {
        b.classList.toggle('active', parseInt(b.getAttribute('data-tax-val'), 10) === amount);
      });
    }

    range.addEventListener('input', function () {
      update(range.value);
    });

    presets.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var v = btn.getAttribute('data-tax-val');
        range.value = v;
        update(v);
      });
    });

    update(range.value);
  }

  /* ═══════════════════════════════════════════════════════════════
     04.05 · FAQ HUB (SEARCH, FILTER TABS, HINTS & ACCORDION)
     ═══════════════════════════════════════════════════════════════ */
  function initFaq() {
    var list = $('#faqList');
    if (!list) return;

    var items = $$('.faq-item', list);
    var search = $('#faqSearch');
    var clearBtn = $('#faqClear');
    var tabs = $$('.faq-tab[data-faq-cat]');
    var hints = $$('.faq-hint-btn[data-faq-hint]');
    var countEl = $('#faqCount');
    var toggleAll = $('#faqToggleAll');
    var emptyBox = $('#faqEmpty');
    var emptyWa = $('#faqEmptyWa');
    var activeCat = 'all';

    function filterFaq() {
      var q = search ? search.value.trim().toLowerCase() : '';
      if (clearBtn) clearBtn.classList.toggle('show', q.length > 0);
      var shown = 0;

      items.forEach(function (item) {
        var catMatch = (activeCat === 'all' || item.getAttribute('data-cat') === activeCat);
        var hay = (item.textContent + ' ' + (item.getAttribute('data-keywords') || '')).toLowerCase();
        var qMatch = (!q || hay.indexOf(q) !== -1);
        var visible = catMatch && qMatch;
        item.classList.toggle('hidden', !visible);

        if (visible) {
          shown++;
          if (q) {
            item.classList.add('open');
            var btn = item.querySelector('.faq-q');
            if (btn) btn.setAttribute('aria-expanded', 'true');
          }
        }
      });

      if (countEl) {
        countEl.textContent = shown + (curLang() === 'en'
          ? (shown === 1 ? ' answer' : ' answers')
          : (shown === 1 ? ' Antwort' : ' Antworten'));
      }
      if (emptyBox) emptyBox.classList.toggle('show', shown === 0);
      if (emptyWa && q) {
        emptyWa.setAttribute('href', waLink('Hallo Raphael, ich habe eine Frage zu: ' + search.value.trim()));
      }
    }

    list.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.faq-q') : null;
      if (!btn) return;
      var item = btn.closest('.faq-item');
      if (!item) return;
      var open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    if (search) search.addEventListener('input', debounce(filterFaq, 120));
    if (clearBtn && search) {
      clearBtn.addEventListener('click', function () {
        search.value = '';
        filterFaq();
        search.focus();
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeCat = tab.getAttribute('data-faq-cat');
        tabs.forEach(function (tb) {
          tb.setAttribute('aria-pressed', tb === tab ? 'true' : 'false');
        });
        filterFaq();
      });
    });

    hints.forEach(function (hint) {
      hint.addEventListener('click', function () {
        if (!search) return;
        search.value = hint.getAttribute('data-faq-hint');
        activeCat = 'all';
        tabs.forEach(function (tb) {
          tb.setAttribute('aria-pressed', tb.getAttribute('data-faq-cat') === 'all' ? 'true' : 'false');
        });
        filterFaq();
      });
    });

    if (toggleAll) {
      toggleAll.addEventListener('click', function () {
        var expand = toggleAll.getAttribute('data-expanded') !== 'true';
        items.forEach(function (item) {
          if (item.classList.contains('hidden')) return;
          item.classList.toggle('open', expand);
          var btn = item.querySelector('.faq-q');
          if (btn) btn.setAttribute('aria-expanded', expand ? 'true' : 'false');
        });
        toggleAll.setAttribute('data-expanded', expand ? 'true' : 'false');
        toggleAll.textContent = expand ? t('mk.collapseAll') : t('mk.expandAll');
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     04.06 · FOOTER (LIVE STATUS, COPY, MOBILE ACCORDIONS, RESET)
     ═══════════════════════════════════════════════════════════════ */
  function updateFooterLiveStatus() {
    var badge = $('#footerLiveStatus');
    var label = $('#footerLiveLabel');
    if (!badge || !label) return;
    var now = new Date();
    var day = now.getDay();
    var hour = now.getHours();
    var isOpen = day >= 1 && day <= 5 && hour >= 18 && hour < 20;
    badge.classList.toggle('is-away', !isOpen);
    label.textContent = isOpen ? t('footer.statusOpen') : t('footer.statusAway');
  }

  function initFooter() {
    updateFooterLiveStatus();

    $$('.f-copy-btn[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-copy');
        copyText(val, t('toast.copied') + ': ' + val);
        btn.classList.add('copied');
        setTimeout(function () { btn.classList.remove('copied'); }, 1400);
      });
    });

    $$('.f-group-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (window.innerWidth > 680) return;
        var grp = btn.closest('.f-group');
        if (!grp) return;
        var open = grp.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });

    var resetBtn = $('#footerResetStorage');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (App.CONFIG) {
          safeRemove(App.CONFIG.basketKey);
          safeRemove(App.CONFIG.themeKey);
          safeRemove(App.CONFIG.langKey);
        }
        if (window.RaphisConfigurator && typeof window.RaphisConfigurator.resetBasket === 'function') {
          window.RaphisConfigurator.resetBasket();
        }
        toast(t('toast.storageCleared'));
      });
    }
  }

  App.updateFooterLiveStatus = updateFooterLiveStatus;

  /* ═══════════════════════════════════════════════════════════════
     04.07 · APPLICATION BOOT LOADER
     ═══════════════════════════════════════════════════════════════ */
  function handleInitialDeepLink() {
    if (!window.location.hash || window.location.hash.indexOf('#konfigurator?') !== 0) return;
    if (!window.RaphisConfigurator || typeof window.RaphisConfigurator.openAisle !== 'function') return;

    var qs = window.location.hash.split('?')[1] || '';
    var params = {};
    qs.split('&').forEach(function (pair) {
      var parts = pair.split('=');
      if (parts[0]) params[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1] || '');
    });

    if (params.aisle) {
      window.RaphisConfigurator.openAisle(params.aisle, params.drawer || null, params.item || null);
      setTimeout(function () { scrollToEl('konfigurator'); }, 150);
    }
  }

  function initCore() {
    var log = [];
    function safe(name, fn) {
      if (typeof fn !== 'function') return;
      try {
        fn();
        log.push('✓ ' + name);
      } catch (e) {
        log.push('✗ ' + name + ': ' + e.message);
        console.error('init ' + name, e);
      }
    }

    safe('Theme', App.initTheme);
    safe('Lang', App.initLang);
    safe('Menu', App.initMenu);
    safe('ScrollFX', App.initScrollFX);
    safe('Reveal', App.initReveal);
    safe('Magnetic', App.initMagnetic);
    safe('Spotlight', App.initSpotlight);
    safe('Anchors', App.initAnchors);
    safe('Configurator', App.initConfigurator);
    safe('ServiceModal', App.initServiceModal);
    safe('FloatingReceipt', App.initFloatingReceipt);
    safe('ServicesGrid', initServicesGrid);
    safe('Coverage', initCoverage);
    safe('PrepChecklist', initPrepChecklist);
    safe('TaxCalc', initTaxCalc);
    safe('FAQ', initFaq);
    safe('Footer', initFooter);
    safe('DeepLink', handleInitialDeepLink);

    var year = $('#year');
    if (year) year.textContent = new Date().getFullYear();

    console.log('%c Raphis boot: ' + log.join(' · '), 'color:#C2410C;font-weight:700');
    if (typeof App.updateFloatingReceipt === 'function') {
      setTimeout(function () { App.updateFloatingReceipt(); }, 120);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCore);
  } else {
    initCore();
  }

})(window, document);