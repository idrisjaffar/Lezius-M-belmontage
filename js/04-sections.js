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
      }
    }
    el._raf = requestAnimationFrame(step);
  }

  /* ═══════════════════════════════════════════════════════════════
     04.01 · SERVICES CATEGORY FILTER (Section 07)
     ═══════════════════════════════════════════════════════════════ */
  var activeServiceFilter = 'all';

  function applyServiceFilter(filter, animate) {
    activeServiceFilter = filter || activeServiceFilter || 'all';
    var chips = $$('.filter-bar .filter-chip[data-filter]');
    var cards = $$('#serviceGrid .svc[data-category]');
    var countEl = $('#servicesCount');
    var shown = 0;

    chips.forEach(function (chip) {
      var on = chip.getAttribute('data-filter') === activeServiceFilter;
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    cards.forEach(function (card) {
      var match = activeServiceFilter === 'all' || card.getAttribute('data-category') === activeServiceFilter;
      card.style.display = match ? '' : 'none';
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

  function detectZone(raw) {
    var clean = String(raw || '').trim().toLowerCase();
    if (!clean) return 'augsburg';

    var digits = clean.replace(/\D/g, '');
    var zones = ['augsburg', 'umland', 'muenchen'];

    if (digits.length >= 2) {
      for (var i = 0; i < zones.length; i++) {
        var prefixes = ZONE_DATA[zones[i]].plzPrefixes;
        for (var p = 0; p < prefixes.length; p++) {
          if (digits.indexOf(prefixes[p]) === 0) return zones[i];
        }
      }
    }

    for (var j = 0; j < zones.length; j++) {
      var list = ZONE_DATA[zones[j]].cities;
      for (var c = 0; c < list.length; c++) {
        if (clean.indexOf(list[c]) !== -1) return zones[j];
      }
    }

    return 'unknown';
  }

  function selectCoverageZone(zone) {
    if (!ZONE_DATA[zone]) return;
    activeZone = zone;

    $$('.coverage-tab[data-region]').forEach(function (tab) {
      tab.setAttribute('aria-selected', tab.getAttribute('data-region') === zone ? 'true' : 'false');
    });

    $$('.coverage-panel[data-panel]').forEach(function (panel) {
      var isOn = panel.getAttribute('data-panel') === zone;
      panel.classList.toggle('active', isOn);
    });

    $$('[data-radar-zone]').forEach(function (node) {
      node.classList.toggle('active', node.getAttribute('data-radar-zone') === zone);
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
        ? 'For "' + query + '" please send a short WhatsApp message with your project size — larger kitchen builds over 80 km are happily arranged.'
        : 'Für „' + query + '“ fragen Sie bitte kurz per WhatsApp an – größere Küchenprojekte über 80 km klären wir gerne individuell.';
      if (resBook) resBook.style.display = 'none';
      if (resCalc) resCalc.style.display = 'none';
      if (resWa) {
        resWa.style.display = '';
        resWa.setAttribute('href', waLink(isEn
          ? 'Hi Raphael, do you also cover ' + query + ' for an assembly project?'
          : 'Hallo Raphael, fährst du für eine Montage auch nach ' + query + '?'));
      }
      return;
    }

    selectCoverageZone(zone);
    if (resBook) resBook.style.display = '';
    if (resCalc) resCalc.style.display = '';
    if (resWa) resWa.style.display = 'none';

    if (zone === 'augsburg') {
      resTitle.textContent = isEn ? 'Zone 1 · Augsburg & nearby (0–10 km)' : 'Zone 1 · Augsburg & Nahbereich (0–10 km)';
      resFee.textContent = isEn ? '0 € travel' : '0 € Anfahrt';
      resDesc.textContent = isEn
        ? 'Great news! Travel to "' + query + '" is completely free (0 €).'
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

    var save = Math.round(val * 0.2);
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
      btn.classList.toggle('active', Number(btn.getAttribute('data-tax-val')) === val);
    });
  }

  function initTaxCalculator() {
    var range = $('#taxRange');
    if (!range) return;

    range.addEventListener('input', function () {
      updateTaxCalculator(range.value, false);
    });

    document.body.addEventListener('click', function (e) {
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
      item.style.display = show ? '' : 'none';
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
    if (emptyWa && q) {
      emptyWa.setAttribute('href', waLink(curLang() === 'en'
        ? 'Hi Raphael, I have a quick question: ' + activeFaqQuery
        : 'Hallo Raphael, ich habe eine kurze Frage: ' + activeFaqQuery));
    }

    syncFaqExpandBtn();
  }

  function syncFaqExpandBtn() {
    var toggleAll = $('#faqToggleAll');
    var list = $('#faqList');
    if (!toggleAll || !list) return;
    var visibleItems = $$('.faq-item', list).filter(function (el) { return el.style.display !== 'none'; });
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
        var visibleItems = $$('.faq-item', list).filter(function (el) { return el.style.display !== 'none'; });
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
     04.06 · EDITORIAL BENTO PROJECT GALLERY & LIGHTBOX (Section 10-B)
     ═══════════════════════════════════════════════════════════════ */
  var activeGalFilter = 'all';
  var visibleGallery = [];
  var lbIndex = 0;
  var lbLastFocus = null;

  function renderGallery(animate) {
    var grid = $('#galleryGrid');
    if (!grid) return;
    var l = curLang();
    var all = (App.PORTFOLIO || []).filter(function (p) { return p.published; });
    visibleGallery = all.filter(function (p) {
      return activeGalFilter === 'all' || p.category === activeGalFilter;
    });

    grid.classList.toggle('is-compact', visibleGallery.length <= 2);

    if (!visibleGallery.length) {
      grid.innerHTML = '<div class="gal-empty">'
        + '<h3>' + t('gal.emptyTitle') + '</h3>'
        + '<p>' + t('gal.emptyText') + '</p>'
        + '</div>';
      return;
    }

    grid.innerHTML = visibleGallery.map(function (item, idx) {
      var copy = item[l] || item.de;
      var alt = (item.alt && (item.alt[l] || item.alt.de)) || copy.title;
      var layoutClass = item.layout ? ' gal-card--' + esc(item.layout) : '';
      var animClass = animate && !prefersReduced() ? ' fx-card-in' : '';
      var focalStyle = item.focal ? ' style="--focal:' + esc(item.focal) + '"' : '';
      var staggerStyle = ' style="--stagger:' + Math.min(idx, 8) + '"';
      var locHtml = item.location
        ? '<span class="gal-loc"><svg class="ico" aria-hidden="true"><use href="#i-pin"/></svg>' + esc(item.location) + '</span>'
        : '';

      return '<button type="button" class="gal-card' + layoutClass + animClass + '"' + staggerStyle + ' data-gal-idx="' + idx + '" aria-label="' + esc(copy.title) + '">'
        + '<div class="gal-media"' + focalStyle + '>'
        + '<img src="' + esc(item.src) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'is-broken\')" />'
        + '<div class="gal-top-badges"><span class="gal-chip">' + esc(copy.tag) + '</span>' + locHtml + '</div>'
        + '<span class="gal-zoom" aria-hidden="true"><svg class="ico"><use href="#i-zoom"/></svg></span>'
        + '</div>'
        + '<div class="gal-body">'
        + '<h3>' + esc(copy.title) + '</h3>'
        + '<p>' + esc(copy.desc) + '</p>'
        + '</div></button>';
    }).join('');
  }

  function updateLightbox() {
    var item = visibleGallery[lbIndex];
    if (!item) return;
    var l = curLang();
    var copy = item[l] || item.de;
    var img = $('#lbImg');
    var tag = $('#lbTag');
    var cnt = $('#lbCounter');
    var ttl = $('#lbTitle');
    var desc = $('#lbDesc');
    var prev = $('#lbPrev');
    var next = $('#lbNext');

    if (img) {
      img.src = item.src;
      img.alt = (item.alt && (item.alt[l] || item.alt.de)) || copy.title;
    }
    if (tag) tag.textContent = copy.tag + (item.location ? ' · ' + item.location : '');
    if (cnt) cnt.textContent = (lbIndex + 1) + ' / ' + visibleGallery.length;
    if (ttl) ttl.textContent = copy.title;
    if (desc) desc.textContent = copy.desc;

    var single = visibleGallery.length <= 1;
    if (prev) prev.hidden = single;
    if (next) next.hidden = single;
  }

  function openLightbox(idx) {
    var lb = $('#galleryLightbox');
    if (!lb || !visibleGallery.length) return;
    lbLastFocus = document.activeElement;
    lbIndex = (idx + visibleGallery.length) % visibleGallery.length;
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
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    setTimeout(function () {
      if (!lb.classList.contains('open')) lb.hidden = true;
      if (typeof App.syncBodyLock === 'function') App.syncBodyLock();
      if (lbLastFocus && typeof lbLastFocus.focus === 'function') {
        try { lbLastFocus.focus(); } catch (e) {}
      }
      lbLastFocus = null;
    }, 260);
  }

  function initPortfolio() {
    var section = $('#projekte');
    if (!section) return;

    section.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('[data-gal-filter]') : null;
      if (chip) {
        activeGalFilter = chip.getAttribute('data-gal-filter') || 'all';
        $$('[data-gal-filter]', section).forEach(function (b) {
          b.setAttribute('aria-pressed', b === chip ? 'true' : 'false');
        });
        renderGallery(true);
        return;
      }

      var card = e.target.closest ? e.target.closest('.gal-card[data-gal-idx]') : null;
      if (card) openLightbox(parseInt(card.getAttribute('data-gal-idx'), 10) || 0);
    });

    var lb = $('#galleryLightbox');
    if (lb) {
      var touchX = 0;
      lb.addEventListener('click', function (e) {
        if (e.target === lb || (e.target.closest && e.target.closest('#lbClose'))) {
          closeLightbox();
        } else if (e.target.closest && e.target.closest('#lbPrev')) {
          lbIndex = (lbIndex - 1 + visibleGallery.length) % visibleGallery.length;
          updateLightbox();
        } else if (e.target.closest && e.target.closest('#lbNext')) {
          lbIndex = (lbIndex + 1) % visibleGallery.length;
          updateLightbox();
        }
      });

      lb.addEventListener('touchstart', function (e) {
        if (e.touches && e.touches.length === 1) touchX = e.touches[0].clientX;
      }, { passive: true });
      lb.addEventListener('touchend', function (e) {
        if (!touchX || !e.changedTouches || !e.changedTouches.length || visibleGallery.length <= 1) return;
        var dx = e.changedTouches[0].clientX - touchX;
        touchX = 0;
        if (Math.abs(dx) > 48) {
          lbIndex = (lbIndex + (dx < 0 ? 1 : -1) + visibleGallery.length) % visibleGallery.length;
          updateLightbox();
        }
      }, { passive: true });

      document.addEventListener('keydown', function (e) {
        if (lb.hidden || !lb.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft' && visibleGallery.length > 1) {
          lbIndex = (lbIndex - 1 + visibleGallery.length) % visibleGallery.length;
          updateLightbox();
        } else if (e.key === 'ArrowRight' && visibleGallery.length > 1) {
          lbIndex = (lbIndex + 1) % visibleGallery.length;
          updateLightbox();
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
        + '<h3>' + t('rev.emptyTitle') + '</h3>'
        + '<p>' + t('rev.emptyText') + '</p>'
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
      var profileUrl = (App.CONFIG && App.CONFIG.profiles && App.CONFIG.profiles[r.platform]) || '#';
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
  function updateFooterLiveStatus() {
    var badge = $('#footerLiveStatus');
    var label = $('#footerLiveLabel');
    if (!badge || !label) return;

    var now = new Date();
    var day = now.getDay();
    var hour = now.getHours();
    var h = (App.CONFIG && App.CONFIG.hours) || { days: [1, 2, 3, 4, 5], openHour: 18, closeHour: 20 };
    var isOpen = h.days.indexOf(day) !== -1 && hour >= h.openHour && hour < h.closeHour;

    badge.classList.toggle('is-away', !isOpen);
    label.textContent = isOpen ? t('footer.statusOpen') : t('footer.statusAway');
  }

  function initFooter() {
    var yearEl = $('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    updateFooterLiveStatus();
    setInterval(updateFooterLiveStatus, 60000);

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
        document.documentElement.setAttribute('data-theme', 'light');
        if (typeof App.applyLang === 'function') App.applyLang('de');
        toast(t('toast.storageCleared'));
      }
    });
  }

  /* ═══════════════════════════════════════════════════════════════
     04.09 · LIVING UI & TACTILE MOTION ENGINE
     (Hero chat choreography, 3D tilt, extended spotlight, cart pop)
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

    /* 3. Desktop-Only Subtle 3D Tilt + Cursor Light Sheen */
    if (!isTouch()) {
      var tiltTargets = $$('.hq-card, .prof-card, .tax-card');
      tiltTargets.forEach(function (card) {
        var maxDeg = card.classList.contains('hq-card') ? 4.5 : 3;
        card.addEventListener('mousemove', function (e) {
          var r = card.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width;
          var py = (e.clientY - r.top) / r.height;
          var rx = (0.5 - py) * (maxDeg * 2);
          var ry = (px - 0.5) * (maxDeg * 2);
          card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
          card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
          card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-2px)';
        });
        card.addEventListener('mouseleave', function () {
          card.style.transform = '';
        });
      });

      /* Extended spotlight for steps, gallery & quality cards */
      document.body.addEventListener('mousemove', function (e) {
        var card = e.target.closest ? e.target.closest('.step, .quality-card, .gal-card') : null;
        if (!card) return;
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100) + '%');
        card.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100) + '%');
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     04.10 · DEEP-LINK HASH SUPPORT & MASTER BOOT SEQUENCE
     ═══════════════════════════════════════════════════════════════ */
  function handleInitialHash() {
    var hash = window.location.hash || '';
    if (hash.indexOf('#konfigurator?') !== 0) return;

    var query = hash.slice('#konfigurator?'.length);
    var params = {};
    query.split('&').forEach(function (pair) {
      var idx = pair.indexOf('=');
      if (idx > 0) {
        params[decodeURIComponent(pair.slice(0, idx))] = decodeURIComponent(pair.slice(idx + 1));
      }
    });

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
    handleInitialHash();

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