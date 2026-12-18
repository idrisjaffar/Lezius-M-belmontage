/* =====================================================================
   03 · CONFIGURATOR, BASKET STATE, PRICING ENGINE & MODALS
   Shared namespace: window.RaphisApp
   Public API:       window.RaphisConfigurator
   Depends on:       js/01-config.js, js/02-utils.js
   Load order:       3 of 4
   ===================================================================== */
(function (window, document) {
  'use strict';

  var App = window.RaphisApp = window.RaphisApp || {};

  /* Shorthand references to shared helpers from 02-utils.js */
  var $ = App.$;
  var $$ = App.$$;
  var cloneFlat = App.cloneFlat;
  var prefersReduced = App.prefersReduced || function () { return false; };
  var debounce = App.debounce;
  var t = App.t;
  var tItem = App.tItem;
  var fmtEur = App.fmtEur;
  var esc = App.esc;
  var waLink = App.waLink;
  var scrollToEl = App.scrollToEl;
  var toast = App.toast;
  var copyText = App.copyText;
  var syncBodyLock = App.syncBodyLock || function () {};

  function curLang() {
    return App.lang || 'de';
  }

  function hasOwn(obj, key) {
    return !!obj && Object.prototype.hasOwnProperty.call(obj, key);
  }

  function cssEscape(val) {
    var s = String(val || '');
    if (window.CSS && typeof window.CSS.escape === 'function') {
      return window.CSS.escape(s);
    }
    return s.replace(/["\\]/g, '\\$&');
  }

  function getCategory(catId) {
    if (!App.SCHEMA || !Array.isArray(App.SCHEMA.categories)) return null;
    for (var i = 0; i < App.SCHEMA.categories.length; i++) {
      if (App.SCHEMA.categories[i].id === catId) return App.SCHEMA.categories[i];
    }
    return null;
  }

  function clearPresetActive() {
    $$('[data-mk-preset]').forEach(function (b) { b.classList.remove('active'); });
  }

  function trapFocus(e, container) {
    if (e.key !== 'Tab' || !container) return;
    var focusables = $$('button:not([disabled]):not([hidden]), a[href]:not([hidden]), input:not([disabled]):not([hidden]), [tabindex="0"]:not([hidden])', container)
      .filter(function (el) { return el.offsetParent !== null; });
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

  function bumpElement(el, ms) {
    if (!el || prefersReduced()) return;
    if (el._bumpTimer) clearTimeout(el._bumpTimer);
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
    el._bumpTimer = setTimeout(function () {
      el.classList.remove('bump');
      el._bumpTimer = 0;
    }, ms || 280);
  }

  function setBackgroundInert(flag) {
    ['#nav', '#main', '#siteFooter'].forEach(function (sel) {
      var el = $(sel);
      if (el && 'inert' in el) el.inert = !!flag;
    });
  }

  /* ═══════════════════════════════════════════════════════════════
     03.01 · BASKET STATE, LOOKUP & PERSISTENCE
     ═══════════════════════════════════════════════════════════════ */
  function defaultBasket() {
    return {
      items: {},
      travelZone: 'augsburg',
      extras: { entsorgung: false, weekend: false },
      details: { plan: '', floor: '', elevator: '', timing: '', brand: '', city: '' },
      note: ''
    };
  }

  var BASKET = defaultBasket();
  var ACTIVE_AISLE = 'kueche';
  var ACTIVE_SEARCH = '';
  var SEARCH_INDEX = [];
  var OPEN_DRAWERS = {}; /* groupId -> boolean (defaults to true until toggled) */

  function findItem(id) {
    if (!id || !App.SCHEMA || !Array.isArray(App.SCHEMA.categories)) return null;
    for (var ci = 0; ci < App.SCHEMA.categories.length; ci++) {
      var cat = App.SCHEMA.categories[ci];
      var groups = Array.isArray(cat.groups) ? cat.groups : [];
      for (var gi = 0; gi < groups.length; gi++) {
        var grp = groups[gi];
        var items = Array.isArray(grp.items) ? grp.items : [];
        for (var ii = 0; ii < items.length; ii++) {
          if (items[ii].id === id) {
            return { item: items[ii], category: cat, group: grp };
          }
        }
      }
    }
    return null;
  }

  function defaultSubOptions(item) {
    var out = {};
    if (item && Array.isArray(item.subOptions)) {
      item.subOptions.forEach(function (grp) {
        if (Array.isArray(grp.options) && grp.options.length) {
          out[grp.id] = grp.options[0].id;
        }
      });
    }
    return out;
  }

  function normalizeSubOptions(item, rawSubs) {
    var defaults = defaultSubOptions(item);
    if (!item || !Array.isArray(item.subOptions) || !rawSubs || typeof rawSubs !== 'object') {
      return defaults;
    }
    var out = cloneFlat(defaults);
    item.subOptions.forEach(function (grp) {
      var candidate = rawSubs[grp.id];
      if (!candidate || !Array.isArray(grp.options)) return;
      var valid = grp.options.some(function (opt) { return opt.id === candidate; });
      if (valid) out[grp.id] = candidate;
    });
    return out;
  }

  function normalizeQty(item, rawQty) {
    var min = item.min || 1;
    var max = item.max || 99;
    if (item.type === 'toggle') return 1;
    var q = Number(rawQty);
    if (isNaN(q) || q < min) q = min;
    if (q > max) q = max;
    return Math.round(q * 100) / 100;
  }

  function buildSearchIndex() {
    SEARCH_INDEX = [];
    if (!App.SCHEMA || !Array.isArray(App.SCHEMA.categories)) return;
    App.SCHEMA.categories.forEach(function (cat) {
      (cat.groups || []).forEach(function (grp) {
        (grp.items || []).forEach(function (it) {
          var de = it.de || {};
          var en = it.en || {};
          SEARCH_INDEX.push({
            id: it.id,
            categoryId: cat.id,
            groupId: grp.id,
            haystack: [
              it.id,
              de.title || '', de.desc || '',
              en.title || '', en.desc || '',
              it.kw || ''
            ].join(' ').toLowerCase()
          });
        });
      });
    });
  }

  function saveBasket() {
    try {
      localStorage.setItem(App.CONFIG.basketKey, JSON.stringify({
        schemaVersion: App.SCHEMA.version,
        updatedAt: new Date().toISOString(),
        basket: BASKET
      }));
    } catch (e) {}
  }

  function loadBasket() {
    try {
      var raw = localStorage.getItem(App.CONFIG.basketKey);
      if (!raw || !App.SCHEMA) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || parsed.schemaVersion !== App.SCHEMA.version || !parsed.basket) return null;

      var src = parsed.basket;
      var merged = defaultBasket();

      if (src.items && typeof src.items === 'object') {
        Object.keys(src.items).forEach(function (id) {
          var f = findItem(id);
          if (!f) return;
          var ent = src.items[id] || {};
          merged.items[id] = {
            qty: normalizeQty(f.item, ent.qty),
            subOptions: normalizeSubOptions(f.item, ent.subOptions)
          };
        });
      }

      if (src.travelZone && App.SCHEMA.minimums && hasOwn(App.SCHEMA.minimums.travel, src.travelZone)) {
        merged.travelZone = src.travelZone;
      }
      if (src.extras && typeof src.extras === 'object') {
        merged.extras.entsorgung = !!src.extras.entsorgung;
        merged.extras.weekend = !!src.extras.weekend;
      }
      if (src.details && typeof src.details === 'object') {
        Object.keys(merged.details).forEach(function (k) {
          if (typeof src.details[k] === 'string') {
            merged.details[k] = k === 'city' ? src.details[k].slice(0, 80) : src.details[k];
          }
        });
      }
      merged.note = typeof src.note === 'string' ? src.note.slice(0, 300) : '';
      return merged;
    } catch (e) {
      return null;
    }
  }

  function syncZoneRadios() {
    $$('[data-calc-city]').forEach(function (b) {
      var checked = b.getAttribute('data-calc-city') === BASKET.travelZone;
      b.setAttribute('aria-checked', checked ? 'true' : 'false');
      b.setAttribute('tabindex', checked ? '0' : '-1');
    });
  }

  function syncControlsFromBasket() {
    $$('[data-calc-extra]').forEach(function (input) {
      input.checked = !!BASKET.extras[input.getAttribute('data-calc-extra')];
    });
    syncZoneRadios();
    $$('.mk-det-chip[data-det-group]').forEach(function (c) {
      var grp = c.getAttribute('data-det-group');
      var val = c.getAttribute('data-det-val');
      var active = !!(BASKET.details && BASKET.details[grp] && BASKET.details[grp] === val);
      c.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    var detCity = $('#mkDetCity');
    if (detCity) detCity.value = (BASKET.details && BASKET.details.city) || '';
    var detNote = $('#mkDetNote');
    if (detNote) detNote.value = BASKET.note || '';
  }

  function resetBasket() {
    BASKET = defaultBasket();
    ACTIVE_SEARCH = '';
    OPEN_DRAWERS = {};
    var sIn = $('#mkSearch');
    var sCl = $('#mkSearchClear');
    if (sIn) sIn.value = '';
    if (sCl) sCl.classList.remove('show');
    clearPresetActive();
    syncControlsFromBasket();
    renderAll();
  }

  function setDetailCity(val) {
    BASKET.details.city = String(val || '').trim().slice(0, 80);
    var detCity = $('#mkDetCity');
    if (detCity) detCity.value = BASKET.details.city;
    saveBasket();
    renderReceipt();
  }

  /* ═══════════════════════════════════════════════════════════════
     03.02 · PRICING ENGINE & WHATSAPP / EMAIL MESSAGE BUILDER
     ═══════════════════════════════════════════════════════════════ */
  function calcLine(item, entry) {
    var l = curLang();
    var qty = (entry && entry.qty) ? Number(entry.qty) : (item.min || 1);
    var price = Number(item.price) || 0;
    var base = 0;

    switch (item.priceModel) {
      case 'fixed':    base = price; qty = 1; break;
      case 'perUnit':  base = price * qty; break;
      case 'perMeter': base = price * qty; break;
      case 'perHour':  base = price * Math.max(qty, item.min || 1); break;
      default:         base = price * qty; break;
    }

    var subDelta = 0;
    var subLabels = [];
    if (Array.isArray(item.subOptions) && entry && entry.subOptions) {
      item.subOptions.forEach(function (grp) {
        var chosen = entry.subOptions[grp.id];
        if (!chosen || !Array.isArray(grp.options)) return;
        grp.options.forEach(function (opt) {
          if (opt.id === chosen) {
            subDelta += (Number(opt.delta) || 0);
            var labelObj = opt[l] || opt.de;
            if (labelObj && labelObj.label) subLabels.push(labelObj.label);
          }
        });
      });
    }

    return {
      itemId: item.id,
      label: tItem(item, 'title'),
      qty: qty,
      unit: item.unit ? (item.unit[l] || item.unit.de || '') : '',
      base: base,
      subDelta: subDelta,
      subLabels: subLabels,
      total: base + subDelta
    };
  }

  function recalc() {
    var lines = [];
    var subtotal = 0;

    Object.keys(BASKET.items).forEach(function (id) {
      var f = findItem(id);
      if (!f) return;
      var line = calcLine(f.item, BASKET.items[id]);
      line.categoryId = f.category.id;
      lines.push(line);
      subtotal += line.total;
    });

    var hasItems = lines.length > 0;
    var minLabor = (App.SCHEMA && App.SCHEMA.minimums && Number(App.SCHEMA.minimums.labor)) || 95;
    var minApplied = hasItems && subtotal < minLabor;
    var labor = minApplied ? minLabor : subtotal;
    var travelMap = (App.SCHEMA && App.SCHEMA.minimums && App.SCHEMA.minimums.travel) || {};
    var travel = hasItems ? (Number(travelMap[BASKET.travelZone]) || 0) : 0;
    var extrasMap = (App.SCHEMA && App.SCHEMA.extras) || {};
    var extras = 0;
    if (hasItems) {
      if (BASKET.extras.entsorgung) extras += Number(extrasMap.entsorgung) || 0;
      if (BASKET.extras.weekend) extras += Number(extrasMap.weekend) || 0;
    }

    return {
      lines: lines,
      laborSubtotal: subtotal,
      laborCharged: labor,
      minApplied: minApplied,
      travel: travel,
      extras: extras,
      total: labor + travel + extras
    };
  }

  function buildMessage(receipt) {
    var isEn = curLang() === 'en';
    var lines = [
      isEn ? '*Raphis Furniture Assembly — Quote Request*' : '*Raphis Möbelmontage — Auftragsanfrage*',
      ''
    ];

    if (!receipt.lines.length) {
      lines.push(isEn
        ? 'Hi Raphael, I would like to request a non-binding assembly quote.'
        : 'Hallo Raphael, ich möchte gerne eine unverbindliche Montage anfragen.');
    } else {
      var grouped = {};
      receipt.lines.forEach(function (l) {
        if (!grouped[l.categoryId]) grouped[l.categoryId] = [];
        grouped[l.categoryId].push(l);
      });

      Object.keys(grouped).forEach(function (catId) {
        var cat = getCategory(catId);
        if (cat) lines.push('*' + tItem(cat, 'label') + '*');
        grouped[catId].forEach(function (l) {
          var det = l.subLabels.length ? ' (' + l.subLabels.join(', ') + ')' : '';
          var qty = l.unit ? ' · ' + l.qty + ' ' + l.unit : '';
          lines.push('· ' + l.label + qty + det + ' — ' + fmtEur(l.total));
        });
        lines.push('');
      });

      if (receipt.minApplied) {
        lines.push((isEn ? '*Minimum order:* ' : '*Mindestauftrag:* ') + fmtEur(receipt.laborCharged));
      }

      var zoneLabel;
      if (BASKET.travelZone === 'augsburg') zoneLabel = 'Augsburg (0 €)';
      else if (BASKET.travelZone === 'umland') zoneLabel = isEn ? 'Surrounding area (+25 €)' : 'Umland (+25 €)';
      else zoneLabel = isEn ? 'Munich & region (+45 €)' : 'München & Region (+45 €)';

      lines.push((isEn ? '*Travel:* ' : '*Anfahrt:* ') + zoneLabel);
      if (BASKET.extras.entsorgung) {
        lines.push(isEn ? '*Extra:* Packaging disposal (+90 €)' : '*Extra:* Verpackungsentsorgung (+90 €)');
      }
      if (BASKET.extras.weekend) {
        lines.push(isEn ? '*Extra:* Saturday appointment (+60 €)' : '*Extra:* Samstagstermin (+60 €)');
      }
    }

    var det = BASKET.details || {};
    var detLines = [];
    if (det.plan)     detLines.push((isEn ? 'Plan/Photos: ' : 'Plan/Fotos: ') + det.plan);
    if (det.floor)    detLines.push((isEn ? 'Floor: ' : 'Etage: ') + det.floor);
    if (det.elevator) detLines.push((isEn ? 'Elevator: ' : 'Aufzug: ') + det.elevator);
    if (det.timing)   detLines.push((isEn ? 'Timeframe: ' : 'Zeitraum: ') + det.timing);
    if (det.brand)    detLines.push((isEn ? 'Brand: ' : 'Marke: ') + det.brand);
    if (det.city)     detLines.push((isEn ? 'ZIP/City: ' : 'PLZ/Ort: ') + det.city);
    if (BASKET.note)  detLines.push((isEn ? 'Note: ' : 'Hinweis: ') + BASKET.note);

    if (detLines.length) {
      lines.push('');
      lines.push(isEn ? '*Project Details*' : '*Projekt-Details*');
      detLines.forEach(function (dl) { lines.push('· ' + dl); });
    }

    if (receipt.lines.length) {
      lines.push('');
      lines.push((isEn ? '*Estimate: ' : '*Richtpreis: ') + fmtEur(receipt.total) + '*');
    }
    return lines.join('\n');
  }

  /* ═══════════════════════════════════════════════════════════════
     03.03 · SERVICE PREVIEW MODAL (with Inline Stepper & Sub-Options)
     ═══════════════════════════════════════════════════════════════ */
  var MODAL = {
    isOpen: false,
    aisle: null,
    drawer: null,
    focusItem: null,
    selection: {},
    lastFocus: null,
    closeTimer: 0
  };

  function getModalScopedItems() {
    var cat = getCategory(MODAL.aisle);
    if (!cat) return { cat: null, items: [] };

    var groups = cat.groups || [];
    var drawerValid = MODAL.drawer && groups.some(function (g) { return g.id === MODAL.drawer; });
    var effectiveDrawer = drawerValid ? MODAL.drawer : null;

    var focusF = MODAL.focusItem ? findItem(MODAL.focusItem) : null;
    var effectiveFocus = (focusF && focusF.category.id === MODAL.aisle) ? MODAL.focusItem : null;

    var items = [];
    groups.forEach(function (grp) {
      if (effectiveDrawer && grp.id !== effectiveDrawer) return;
      (grp.items || []).forEach(function (item) {
        if (effectiveFocus && item.id !== effectiveFocus) return;
        items.push(item);
      });
    });

    if (!items.length && effectiveFocus) {
      groups.forEach(function (grp) {
        (grp.items || []).forEach(function (item) {
          if (item.id === effectiveFocus) items.push(item);
        });
      });
    }

    if (!items.length) {
      groups.forEach(function (grp) {
        (grp.items || []).forEach(function (item) { items.push(item); });
      });
    }

    return { cat: cat, items: items };
  }

  function updateModalTotal() {
    var total = 0;
    var count = 0;
    Object.keys(MODAL.selection).forEach(function (id) {
      var f = findItem(id);
      if (!f) return;
      total += calcLine(f.item, MODAL.selection[id]).total;
      count++;
    });

    var totalEl = $('#svcModalTotal');
    if (totalEl) {
      totalEl.textContent = fmtEur(total);
      bumpElement(totalEl, 240);
    }

    var addLbl = $('#svcModalAddLbl');
    if (addLbl) {
      addLbl.textContent = count > 0
        ? t('modal.addLbl') + ' (' + count + ')'
        : t('modal.addLbl');
    }
  }

  function modalToggleItem(id, refocusSelector) {
    var f = findItem(id);
    if (!f) return;
    if (MODAL.selection[id]) {
      delete MODAL.selection[id];
    } else {
      MODAL.selection[id] = {
        qty: f.item.min || 1,
        subOptions: defaultSubOptions(f.item)
      };
    }
    renderModalItems(refocusSelector || ('[data-modal-item="' + cssEscape(id) + '"]'));
  }

  function modalStepItem(id, dir, refocusSelector) {
    var f = findItem(id);
    if (!f) return;
    var step = f.item.step || 1;
    var min = f.item.min || 1;
    var max = f.item.max || 99;

    if (!MODAL.selection[id]) {
      if (dir > 0) {
        MODAL.selection[id] = { qty: min, subOptions: defaultSubOptions(f.item) };
      }
    } else {
      var nextQty = Math.round(((MODAL.selection[id].qty || min) + dir * step) * 100) / 100;
      if (nextQty < min) {
        delete MODAL.selection[id];
        refocusSelector = '[data-modal-item="' + cssEscape(id) + '"]';
      } else {
        MODAL.selection[id].qty = Math.min(max, nextQty);
      }
    }
    renderModalItems(refocusSelector);
  }

  function modalSelectSubOption(id, grpId, optId, refocusSelector) {
    var f = findItem(id);
    if (!f) return;
    if (!MODAL.selection[id]) {
      MODAL.selection[id] = { qty: f.item.min || 1, subOptions: defaultSubOptions(f.item) };
    }
    if (!MODAL.selection[id].subOptions) MODAL.selection[id].subOptions = defaultSubOptions(f.item);
    MODAL.selection[id].subOptions[grpId] = optId;
    renderModalItems(refocusSelector);
  }

  function modalClose() {
    var backdrop = $('#svcModalBackdrop');
    if (!backdrop) return;
    if (MODAL.closeTimer) clearTimeout(MODAL.closeTimer);

    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    MODAL.isOpen = false;
    setBackgroundInert(false);

    MODAL.closeTimer = setTimeout(function () {
      MODAL.closeTimer = 0;
      if (!MODAL.isOpen) backdrop.hidden = true;
      syncBodyLock();
      updateFloatingReceipt();
      if (MODAL.lastFocus && typeof MODAL.lastFocus.focus === 'function' && document.contains(MODAL.lastFocus)) {
        try { MODAL.lastFocus.focus(); } catch (e) {}
      }
      MODAL.lastFocus = null;
    }, prefersReduced() ? 0 : 300);
  }

  function commitModalSelection() {
    var scoped = getModalScopedItems();
    scoped.items.forEach(function (it) {
      if (MODAL.selection[it.id]) {
        BASKET.items[it.id] = {
          qty: normalizeQty(it, MODAL.selection[it.id].qty),
          subOptions: normalizeSubOptions(it, MODAL.selection[it.id].subOptions)
        };
      } else {
        delete BASKET.items[it.id];
      }
    });
    clearPresetActive();
    saveBasket();
    renderAll();
  }

  function modalAddToBasket() {
    commitModalSelection();
    modalClose();
    toast(t('toast.modalAdded'));
  }

  function modalAddAndOpenCalc() {
    var targetAisle = MODAL.aisle;
    var targetDrawer = MODAL.drawer;
    var targetFocus = MODAL.focusItem;
    commitModalSelection();
    MODAL.lastFocus = null;
    modalClose();
    openAisle(targetAisle, targetDrawer, targetFocus);
    scrollToEl('konfigurator');
  }

  function modalOpen(aisle, drawer, focusItem) {
    var backdrop = $('#svcModalBackdrop');
    var cat = getCategory(aisle);
    if (!backdrop || !cat) return;

    if (MODAL.closeTimer) {
      clearTimeout(MODAL.closeTimer);
      MODAL.closeTimer = 0;
    }

    MODAL.lastFocus = document.activeElement;
    MODAL.aisle = aisle;
    MODAL.drawer = drawer || null;
    MODAL.focusItem = focusItem || null;
    MODAL.selection = {};

    var scoped = getModalScopedItems();
    scoped.items.forEach(function (it) {
      if (BASKET.items[it.id]) {
        MODAL.selection[it.id] = {
          qty: BASKET.items[it.id].qty,
          subOptions: cloneFlat(BASKET.items[it.id].subOptions)
        };
      }
    });

    var modalIcon = backdrop.querySelector('.svc-modal-icon .ico use');
    if (modalIcon) modalIcon.setAttribute('href', '#' + (cat.icon || 'i-kitchen'));

    var eyebrow = $('#svcModalEyebrow');
    if (eyebrow) eyebrow.textContent = tItem(cat, 'label');

    var title = $('#svcModalTitle');
    if (title) {
      var focused = focusItem ? findItem(focusItem) : null;
      if (focused) {
        title.textContent = tItem(focused.item, 'title');
      } else if (drawer) {
        var grp = null;
        (cat.groups || []).forEach(function (g) { if (g.id === drawer) grp = g; });
        title.textContent = grp ? tItem(grp, 'label') : tItem(cat, 'label');
      } else {
        title.textContent = tItem(cat, 'label');
      }
    }

    var desc = $('#svcModalDesc');
    if (desc) desc.textContent = t('modal.desc');

    var subLbl = backdrop.querySelector('.svc-modal-total-lbl');
    if (subLbl) subLbl.textContent = t('modal.subtotal');

    var calcBtn = $('#svcModalCalc');
    if (calcBtn) calcBtn.textContent = t('modal.calc');

    var closeBtn = $('#svcModalClose');
    if (closeBtn) closeBtn.setAttribute('aria-label', t('modal.close'));

    var hint = $('#svcModalHint');
    var hintText = $('#svcModalHintText');
    if (hint && hintText) {
      if (cat.id === 'kueche' || cat.id === 'wasser' || cat.id === 'diy') {
        hint.hidden = false;
        hintText.textContent = t('modal.hint');
      } else {
        hint.hidden = true;
      }
    }

    renderModalItems();

    backdrop.hidden = false;
    backdrop.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(function () {
      backdrop.classList.add('open');
    });
    MODAL.isOpen = true;
    setBackgroundInert(true);
    syncBodyLock();
    updateFloatingReceipt();

    setTimeout(function () {
      var firstBtn = backdrop.querySelector('.svc-modal-item') || $('#svcModalClose');
      if (firstBtn && typeof firstBtn.focus === 'function') firstBtn.focus();
    }, prefersReduced() ? 0 : 100);
  }

  function renderModalItems(refocusSelector) {
    var list = $('#svcModalList');
    if (!list) return;
    var l = curLang();
    var scoped = getModalScopedItems();
    var cat = scoped.cat;
    var items = scoped.items;

    if (!cat || !items.length) {
      list.innerHTML = '<p style="color:var(--ink-3);font-size:.85rem;text-align:center;padding:20px;">'
        + esc(l === 'en' ? 'No options available.' : 'Keine Optionen verfügbar.') + '</p>';
      updateModalTotal();
      return;
    }

    var lessLbl = esc(l === 'en' ? 'Decrease quantity' : 'Weniger');
    var moreLbl = esc(l === 'en' ? 'Increase quantity' : 'Mehr');
    var html = '';

    items.forEach(function (item) {
      var entry = MODAL.selection[item.id];
      var picked = !!entry;
      var unitLabel = item.unit ? (item.unit[l] || item.unit.de || '') : '';
      var priceLabel = fmtEur(item.price);
      var qty = picked ? entry.qty : (item.min || 1);
      var needsQty = item.type !== 'toggle';
      var hasSub = Array.isArray(item.subOptions) && item.subOptions.length > 0;
      var themeClass = cat.theme === 'trust' ? ' svc-modal-item--trust' : '';
      var safeId = esc(item.id);

      html += '<div class="svc-modal-item'
        + (picked ? ' is-picked' : '')
        + (hasSub ? ' has-sub' : '')
        + themeClass
        + '" data-modal-item="' + safeId + '" role="checkbox" aria-checked="' + (picked ? 'true' : 'false') + '" tabindex="0">'
        + '<span class="svc-modal-item-chk" aria-hidden="true">'
        + '<svg class="ico"><use href="#i-check"/></svg>'
        + '</span>'
        + '<span class="svc-modal-item-copy">'
        + '<span class="svc-modal-item-title">' + esc(tItem(item, 'title')) + '</span>'
        + '<span class="svc-modal-item-desc">' + esc(tItem(item, 'desc')) + '</span>'
        + '</span>'
        + '<span class="svc-modal-item-price">' + esc(priceLabel)
        + (unitLabel && needsQty ? '<small>/ ' + esc(unitLabel) + '</small>' : '')
        + '</span>';

      if (needsQty) {
        html += '<div class="svc-modal-stepper" data-modal-stepper>'
          + '<button type="button" class="svc-modal-step-btn" data-modal-step="-1" aria-label="' + lessLbl + '">−</button>'
          + '<span class="svc-modal-step-val" data-modal-qty>' + esc(String(qty)) + ' ' + esc(unitLabel) + '</span>'
          + '<button type="button" class="svc-modal-step-btn" data-modal-step="1" aria-label="' + moreLbl + '">+</button>'
          + '</div>';
      }

      if (picked && hasSub) {
        html += '<div class="svc-modal-sub" data-modal-sub>';
        item.subOptions.forEach(function (grp) {
          var grpLabel = esc(tItem(grp, 'label'));
          var chosen = entry.subOptions ? entry.subOptions[grp.id] : null;
          html += '<span class="mk-sub-lbl">' + grpLabel + '</span>'
            + '<div class="mk-sub-chips" role="group" aria-label="' + grpLabel + '">';
          (grp.options || []).forEach(function (opt, idx) {
            var active = chosen ? (chosen === opt.id) : (idx === 0);
            var optLabel = (opt[l] || opt.de || {}).label || '';
            var showDelta = opt.delta > 0 && optLabel.indexOf('+') === -1;
            html += '<button type="button" class="mk-sub-chip svc-modal-sub-chip"'
              + ' data-modal-sub-group="' + esc(grp.id) + '"'
              + ' data-modal-sub-option="' + esc(opt.id) + '"'
              + ' aria-pressed="' + (active ? 'true' : 'false') + '">'
              + esc(optLabel)
              + (showDelta ? ' <small>+' + esc(String(opt.delta)) + ' €</small>' : '')
              + '</button>';
          });
          html += '</div>';
        });
        html += '</div>';
      }

      html += '</div>';
    });

    list.innerHTML = html;
    updateModalTotal();

    if (refocusSelector) {
      try {
        var target = list.querySelector(refocusSelector);
        if (target && typeof target.focus === 'function') target.focus();
      } catch (e) {}
    }
  }

  function initServiceModal() {
    var backdrop = $('#svcModalBackdrop');
    if (!backdrop) return;

    document.body.addEventListener('click', function (e) {
      var card = e.target.closest ? e.target.closest('[data-open-aisle]') : null;
      if (!card) return;
      e.preventDefault();
      var aisle = card.getAttribute('data-open-aisle') || 'kueche';
      var drawer = card.getAttribute('data-open-drawer');
      var focusItem = card.getAttribute('data-focus-item');

      if (card.classList.contains('svc')) {
        modalOpen(aisle, drawer, focusItem);
      } else {
        openAisle(aisle, drawer, focusItem);
        scrollToEl('konfigurator');
      }
    });

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) { modalClose(); return; }

      var closeBtn = e.target.closest ? e.target.closest('#svcModalClose') : null;
      if (closeBtn) { modalClose(); return; }

      var subChip = e.target.closest ? e.target.closest('.svc-modal-sub-chip') : null;
      if (subChip) {
        e.stopPropagation();
        var subRow = subChip.closest('.svc-modal-item');
        if (subRow) {
          var subItemId = subRow.getAttribute('data-modal-item');
          var grpId = subChip.getAttribute('data-modal-sub-group');
          var optId = subChip.getAttribute('data-modal-sub-option');
          modalSelectSubOption(
            subItemId,
            grpId,
            optId,
            '[data-modal-item="' + cssEscape(subItemId) + '"] [data-modal-sub-group="' + cssEscape(grpId) + '"][data-modal-sub-option="' + cssEscape(optId) + '"]'
          );
        }
        return;
      }

      if (e.target.closest && e.target.closest('[data-modal-sub]')) return;

      var stepBtn = e.target.closest ? e.target.closest('.svc-modal-step-btn') : null;
      if (stepBtn) {
        e.stopPropagation();
        var stepRow = stepBtn.closest('.svc-modal-item');
        if (stepRow) {
          var stepId = stepRow.getAttribute('data-modal-item');
          var dir = parseInt(stepBtn.getAttribute('data-modal-step'), 10) || 1;
          modalStepItem(stepId, dir, '[data-modal-item="' + cssEscape(stepId) + '"] [data-modal-step="' + dir + '"]');
        }
        return;
      }

      if (e.target.closest && e.target.closest('.svc-modal-stepper')) return;

      var row = e.target.closest ? e.target.closest('.svc-modal-item') : null;
      if (row) {
        var rowId = row.getAttribute('data-modal-item');
        modalToggleItem(rowId, '[data-modal-item="' + cssEscape(rowId) + '"]');
      }
    });

    backdrop.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        trapFocus(e, $('#svcModal') || backdrop);
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest && (e.target.closest('.svc-modal-stepper') || e.target.closest('[data-modal-sub]'))) {
          return;
        }
        var row = e.target.closest ? e.target.closest('.svc-modal-item') : null;
        if (row) {
          e.preventDefault();
          var rowId = row.getAttribute('data-modal-item');
          modalToggleItem(rowId, '[data-modal-item="' + cssEscape(rowId) + '"]');
        }
      }
    });

    var addBtn = $('#svcModalAdd');
    if (addBtn) addBtn.addEventListener('click', modalAddToBasket);

    var calcBtn = $('#svcModalCalc');
    if (calcBtn) calcBtn.addEventListener('click', modalAddAndOpenCalc);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && MODAL.isOpen) modalClose();
    });
  }

  /* ═══════════════════════════════════════════════════════════════
     03.04 · FLOATING RECEIPT PILL (DESKTOP)
     ═══════════════════════════════════════════════════════════════ */
  function updateFloatingReceipt() {
    var floatEl = $('#receiptFloat');
    if (!floatEl) return;

    var receipt = $('#mkReceipt');
    var itemCount = Object.keys(BASKET.items).length;
    var receiptTotal = recalc().total;

    var cnt = $('#receiptFloatCount');
    var tot = $('#receiptFloatTotal');
    var lbl = floatEl.querySelector('.receipt-float-label');
    if (cnt) cnt.textContent = String(itemCount);
    if (tot) tot.textContent = fmtEur(receiptTotal);
    if (lbl) lbl.textContent = t('float.label');

    if (itemCount === 0 || window.innerWidth <= 960 || MODAL.isOpen) {
      floatEl.classList.remove('show');
      return;
    }

    var rect = receipt ? receipt.getBoundingClientRect() : null;
    var inView = rect && rect.top < window.innerHeight - 100 && rect.bottom > 100;
    floatEl.classList.toggle('show', !inView);
  }

  function initFloatingReceipt() {
    var floatEl = $('#receiptFloat');
    if (!floatEl) return;

    floatEl.addEventListener('click', function (e) {
      e.preventDefault();
      var receipt = $('#mkReceipt');
      if (!receipt) {
        scrollToEl('konfigurator');
        return;
      }
      receipt.classList.remove('is-minimized');
      var minBtn = $('#receiptMinimize');
      if (minBtn) minBtn.setAttribute('aria-expanded', 'true');
      var offset = (App.CONFIG && App.CONFIG.navOffset) || 80;
      var top = receipt.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: prefersReduced() ? 'auto' : 'smooth' });
      receipt.classList.remove('is-highlighted');
      void receipt.offsetWidth;
      receipt.classList.add('is-highlighted');
    });

    window.addEventListener('scroll', debounce(updateFloatingReceipt, 80), { passive: true });
    window.addEventListener('resize', debounce(updateFloatingReceipt, 160));
  }

  /* ═══════════════════════════════════════════════════════════════
     03.05 · CONFIGURATOR STAGE, RECEIPT & BADGES RENDERING
     ═══════════════════════════════════════════════════════════════ */
  function renderItemCard(item, cat) {
    var l = curLang();
    var entry = BASKET.items[item.id];
    var selected = !!entry;
    var unitTxt = item.unit ? (item.unit[l] || item.unit.de || '') : '';
    var safeId = esc(item.id);
    var price = item.priceModel === 'fixed'
      ? esc(fmtEur(item.price))
      : esc(fmtEur(item.price)) + '<small>/ ' + esc(unitTxt) + '</small>';

    var ctrl;
    if (item.type === 'toggle') {
      ctrl = '<button class="mk-tick-btn" type="button" data-step-toggle aria-pressed="' + (selected ? 'true' : 'false') + '">'
        + '<svg class="ico ico-plus" aria-hidden="true"><use href="#i-plus"/></svg>'
        + '<svg class="ico ico-chk" aria-hidden="true"><use href="#i-check"/></svg>'
        + '<span>' + esc(selected ? t('mk.item.added') : t('mk.item.add')) + '</span></button>';
    } else {
      var qty = selected ? entry.qty : 0;
      var lessLbl = esc(l === 'en' ? 'Less' : 'Weniger');
      var moreLbl = esc(l === 'en' ? 'More' : 'Mehr');
      ctrl = '<div class="mk-stepper">'
        + '<button class="mk-step-btn" type="button" data-step="-1"' + (!selected ? ' disabled' : '') + ' aria-label="' + lessLbl + '">−</button>'
        + '<span class="mk-step-val">' + esc(String(qty)) + ' ' + esc(unitTxt) + '</span>'
        + '<button class="mk-step-btn" type="button" data-step="1" aria-label="' + moreLbl + '">+</button>'
        + '</div>';
    }

    var sub = '';
    if (Array.isArray(item.subOptions) && item.subOptions.length) {
      var inner = '';
      item.subOptions.forEach(function (grp) {
        var grpLabel = esc(tItem(grp, 'label'));
        var chosen = entry && entry.subOptions ? entry.subOptions[grp.id] : null;
        inner += '<span class="mk-sub-lbl">' + grpLabel + '</span>'
          + '<div class="mk-sub-chips" role="group" aria-label="' + grpLabel + '">';
        (grp.options || []).forEach(function (opt, idx) {
          var active = selected && (chosen ? (chosen === opt.id) : (idx === 0));
          var optLabel = (opt[l] || opt.de || {}).label || '';
          var showDelta = opt.delta > 0 && optLabel.indexOf('+') === -1;
          inner += '<button class="mk-sub-chip" type="button" data-sub-group="' + esc(grp.id) + '" data-sub-option="' + esc(opt.id) + '" aria-pressed="' + (active ? 'true' : 'false') + '">'
            + esc(optLabel)
            + (showDelta ? ' <small>+' + esc(String(opt.delta)) + ' €</small>' : '')
            + '</button>';
        });
        inner += '</div>';
      });
      sub = '<div class="mk-sub"><div><div class="mk-sub-inner">' + inner + '</div></div></div>';
    }

    return '<div class="mk-item' + (selected ? ' is-selected' : '') + (cat.theme === 'trust' ? ' mk-item--trust' : '') + '" data-item-id="' + safeId + '">'
      + '<div class="mk-item-top">'
      + '<div class="mk-item-left">'
      + '<span class="cut-thumb" aria-hidden="true"><svg><use href="#' + esc(item.icon || 'i-slab') + '"/></svg></span>'
      + '<div class="mk-item-copy">'
      + '<div class="mk-item-title-row"><span class="mk-item-title">' + esc(tItem(item, 'title')) + '</span></div>'
      + '<div class="mk-item-desc">' + esc(tItem(item, 'desc')) + '</div>'
      + '</div></div>'
      + '<div class="mk-item-ctrl"><div class="mk-price">' + price + '</div>' + ctrl + '</div>'
      + '</div>' + sub + '</div>';
  }

  function syncExpandButton() {
    var expandBtn = $('#mkExpandAllBtn');
    if (!expandBtn) return;
    var accs = $$('#mkStage .mk-acc');
    var anyClosed = accs.some(function (a) { return !a.classList.contains('is-open'); });
    expandBtn.textContent = anyClosed ? t('mk.expandAll') : t('mk.collapseAll');
  }

  function renderStage(refocusSelector) {
    var stage = $('#mkStage');
    if (!stage) return;
    var l = curLang();

    var conflict = $('#mkConflictHint');
    if (conflict) {
      var hasFullKitchen = !!(BASKET.items.k_new || BASKET.items.k_used);
      conflict.classList.toggle('show', hasFullKitchen && ACTIVE_AISLE === 'diy' && !ACTIVE_SEARCH);
    }

    if (ACTIVE_SEARCH) {
      var q = ACTIVE_SEARCH.toLowerCase();
      var matches = SEARCH_INDEX.filter(function (entry) {
        return entry.haystack.indexOf(q) !== -1;
      });
      if (!matches.length) {
        var waPrompt = l === 'en'
          ? 'Hi Raphael, question about: ' + ACTIVE_SEARCH
          : 'Hallo Raphael, Frage zu: ' + ACTIVE_SEARCH;
        stage.innerHTML = '<div class="mk-search-empty">'
          + '<strong>' + esc(t('toast.noResults')) + '</strong>'
          + '<p>' + (l === 'de'
            ? 'Keine Aufgabe für „' + esc(ACTIVE_SEARCH) + '“ gefunden. Schicken Sie uns einfach kurz ein Foto per WhatsApp.'
            : 'No task found for "' + esc(ACTIVE_SEARCH) + '". Send us a photo on WhatsApp instead.') + '</p>'
          + '<a href="' + esc(waLink(waPrompt)) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">'
          + '<svg class="ico" aria-hidden="true"><use href="#i-wa"/></svg> WhatsApp</a></div>';
        return;
      }
      var sHtml = '<div class="mk-aisle-view"><div class="mk-list">';
      matches.forEach(function (m) {
        var f = findItem(m.id);
        if (f) sHtml += renderItemCard(f.item, f.category);
      });
      sHtml += '</div></div>';
      stage.innerHTML = sHtml;
    } else {
      var cat = getCategory(ACTIVE_AISLE);
      if (!cat) return;

      var html = '<div class="mk-aisle-view">';

      if (cat.id === 'kueche') {
        html += '<div class="mk-aisle-banner">'
          + '<svg class="ico" aria-hidden="true"><use href="#i-ruler"/></svg>'
          + '<span>' + (l === 'en'
            ? '<strong>Per-meter rate (200 € / m):</strong> Transparent per running meter instead of open-ended hourly billing. Add cutouts, appliances &amp; water only if needed. <strong>No 400V high-voltage wiring.</strong>'
            : '<strong>Meterpreis (200 € / lfm):</strong> Transparent pro laufendem Meter statt offenem Stundenlohn. Ausschnitte, Geräte &amp; Wasser nur bei Bedarf dazuklicken. <strong>Kein 400V-Starkstrom.</strong>')
          + '</span></div>'
          + '<div class="mk-incl-box">'
          + '<div class="mk-incl-head"><svg class="ico" aria-hidden="true"><use href="#i-check"/></svg><span>'
          + (l === 'en' ? 'Already included in 200 € / m:' : 'Im Meterpreis (200 € / lfm) bereits enthalten:')
          + '</span></div>'
          + '<div class="mk-incl-pills">'
          + '<span class="mk-incl-pill"><svg class="ico" aria-hidden="true"><use href="#i-kitchen"/></svg> ' + (l === 'en' ? 'Base &amp; wall cabinets' : 'Unter- &amp; Hängeschränke') + '</span>'
          + '<span class="mk-incl-pill"><svg class="ico" aria-hidden="true"><use href="#i-ruler"/></svg> ' + (l === 'en' ? 'Laser leveling' : 'Laser-Ausrichtung') + '</span>'
          + '<span class="mk-incl-pill"><svg class="ico" aria-hidden="true"><use href="#i-door"/></svg> ' + (l === 'en' ? 'Fronts, drawers &amp; hinges' : 'Fronten, Schubladen &amp; Scharniere') + '</span>'
          + '<span class="mk-incl-pill"><svg class="ico" aria-hidden="true"><use href="#i-hook"/></svg> ' + (l === 'en' ? 'Suspension rail &amp; plinth' : 'Aufhängeschiene &amp; Sockel') + '</span>'
          + '</div></div>';
      }

      html += '<div class="mk-acc-stack">';
      (cat.groups || []).forEach(function (grp) {
        var isOpen = hasOwn(OPEN_DRAWERS, grp.id) ? !!OPEN_DRAWERS[grp.id] : true;
        var items = grp.items || [];
        var picked = items.filter(function (it) { return !!BASKET.items[it.id]; }).length;
        var safeGrpId = esc(grp.id);
        var headId = 'acc-head-' + safeGrpId;
        var bodyId = 'acc-body-' + safeGrpId;

        html += '<div class="mk-acc'
          + (isOpen ? ' is-open' : '')
          + (picked > 0 ? ' has-picks' : '')
          + (cat.theme === 'trust' ? ' mk-acc--trust' : '')
          + (cat.theme === 'ink' ? ' mk-acc--ink' : '')
          + '" data-acc-id="' + safeGrpId + '">'
          + '<button type="button" class="mk-acc-head" id="' + headId + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '" aria-controls="' + bodyId + '">'
          + '<span class="mk-acc-head-l">'
          + '<span class="mk-acc-ico" aria-hidden="true"><svg class="ico"><use href="#' + esc(cat.icon || 'i-kitchen') + '"/></svg></span>'
          + '<span class="mk-acc-copy">'
          + '<span class="mk-acc-title">' + esc(tItem(grp, 'label')) + '</span>'
          + '<span class="mk-acc-sub">' + items.length + ' ' + (l === 'de' ? 'Optionen' : 'options') + '</span>'
          + '</span></span>'
          + '<span class="mk-acc-head-r">'
          + '<span class="mk-acc-picked">' + picked + ' ' + (l === 'de' ? 'gewählt' : 'picked') + '</span>'
          + '<span class="mk-acc-total">' + items.length + ' ' + (l === 'de' ? 'Optionen' : 'options') + '</span>'
          + '<span class="mk-acc-chev" aria-hidden="true"><svg class="ico"><use href="#i-chev"/></svg></span>'
          + '</span></button>'
          + '<div class="mk-acc-body" id="' + bodyId + '" role="region" aria-labelledby="' + headId + '"><div><div class="mk-acc-inner"><div class="mk-list">';

        items.forEach(function (item) {
          html += renderItemCard(item, cat);
        });
        html += '</div></div></div></div></div>';
      });
      html += '</div></div>';

      stage.innerHTML = html;
      syncExpandButton();
    }

    if (refocusSelector) {
      try {
        var el = stage.querySelector(refocusSelector);
        if (el && !el.disabled && typeof el.focus === 'function') {
          el.focus({ preventScroll: true });
        }
      } catch (e) {}
    }
  }

  function renderReceipt() {
    var linesEl = $('#mkReceiptLines');
    var totalEl = $('#mkTotalVal');
    if (!linesEl) return;

    var l = curLang();
    var r = recalc();

    if (!r.lines.length) {
      linesEl.innerHTML = '<div class="receipt-empty">' + (l === 'de'
        ? 'Noch nichts im Bon – öffnen Sie links eine Schublade und tippen Sie bei den gewünschten Aufgaben auf <strong>+</strong>.'
        : 'Nothing in your sheet yet – open a drawer on the left and tap <strong>+</strong>.') + '</div>';
    } else {
      var grouped = {};
      r.lines.forEach(function (line) {
        if (!grouped[line.categoryId]) grouped[line.categoryId] = [];
        grouped[line.categoryId].push(line);
      });

      var removeLbl = esc(l === 'en' ? 'Remove' : 'Entfernen');
      var html = '';
      Object.keys(grouped).forEach(function (catId) {
        var cat = getCategory(catId);
        if (cat) html += '<div class="receipt-cat-lbl">' + esc(tItem(cat, 'label')) + '</div>';
        grouped[catId].forEach(function (line) {
          var det = line.subLabels.length ? ' · ' + line.subLabels.join(' · ') : '';
          var qty = line.unit ? ' (' + line.qty + ' ' + line.unit + ')' : '';
          html += '<div class="receipt-line anim-in">'
            + '<span class="lbl">' + esc(line.label + qty + det) + '</span>'
            + '<span class="dots"></span>'
            + '<span class="val">' + esc(fmtEur(line.total)) + '</span>'
            + '<button class="receipt-rm" type="button" data-remove="' + esc(line.itemId) + '" aria-label="' + removeLbl + ': ' + esc(line.label) + '">×</button>'
            + '</div>';
        });
      });

      if (r.travel > 0) {
        html += '<div class="receipt-line is-travel">'
          + '<span class="lbl">' + (l === 'de' ? 'Anfahrt' : 'Travel') + '</span>'
          + '<span class="dots"></span>'
          + '<span class="val">+' + esc(fmtEur(r.travel)) + '</span>'
          + '</div>';
      }
      if (BASKET.extras.entsorgung) {
        html += '<div class="receipt-line is-extra">'
          + '<span class="lbl">' + (l === 'de' ? 'Verpackungsentsorgung' : 'Packaging disposal') + '</span>'
          + '<span class="dots"></span>'
          + '<span class="val">+90 €</span>'
          + '</div>';
      }
      if (BASKET.extras.weekend) {
        html += '<div class="receipt-line is-extra">'
          + '<span class="lbl">' + (l === 'de' ? 'Samstagstermin' : 'Saturday slot') + '</span>'
          + '<span class="dots"></span>'
          + '<span class="val">+60 €</span>'
          + '</div>';
      }
      linesEl.innerHTML = html;
    }

    if (totalEl) {
      totalEl.textContent = fmtEur(r.total);
      bumpElement(totalEl, 300);
    }

    var minBox = $('#mkMinBox');
    if (minBox) minBox.classList.toggle('show', r.minApplied);

    var msg = buildMessage(r);
    var wa = $('#mkWaBtn');
    if (wa) wa.setAttribute('href', waLink(msg));
    var mail = $('#mkMailBtn');
    if (mail) {
      var subject = l === 'en'
        ? 'Assembly Request · Raphis Möbelmontage'
        : 'Montage-Anfrage · Raphis Möbelmontage';
      mail.setAttribute('href', 'mailto:' + App.CONFIG.email
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(msg.replace(/\*/g, '')));
    }

    var clearBtn = $('#mkClearBtn');
    if (clearBtn) clearBtn.classList.toggle('show', r.lines.length > 0);

    var mc = $('#mkMobCount');
    var mt = $('#mkMobTotal');
    if (mc) mc.textContent = String(r.lines.length);
    if (mt) mt.textContent = fmtEur(r.total);
  }

  function renderAisleCounts() {
    var l = curLang();
    var stage = $('#mkStage');
    var selectedTabId = null;

    $$('[data-mk-aisle]').forEach(function (btn) {
      var id = btn.getAttribute('data-mk-aisle');
      var selected = id === ACTIVE_AISLE;
      btn.setAttribute('aria-selected', selected ? 'true' : 'false');
      btn.setAttribute('tabindex', selected ? '0' : '-1');
      if (selected && btn.id) selectedTabId = btn.id;

      var count = 0;
      Object.keys(BASKET.items).forEach(function (itemId) {
        var f = findItem(itemId);
        if (f && f.category.id === id) count++;
      });
      var badge = btn.querySelector('[data-aisle-count="' + cssEscape(id) + '"]');
      if (badge) badge.textContent = String(count);
      btn.classList.toggle('has-picks', count > 0);
    });

    if (stage && selectedTabId) {
      stage.setAttribute('aria-labelledby', selectedTabId);
    }

    var stat = $('#mkAisleStat');
    if (stat) {
      var n = Object.keys(BASKET.items).length;
      stat.textContent = n + (l === 'de'
        ? (n === 1 ? ' Position im Bon' : ' Positionen im Bon')
        : (n === 1 ? ' item in sheet' : ' items in sheet'));
    }
  }

  function updateCartBadges() {
    var l = curLang();
    var aisleCounts = {};
    var groupCounts = {};
    Object.keys(BASKET.items).forEach(function (id) {
      var f = findItem(id);
      if (!f) return;
      aisleCounts[f.category.id] = (aisleCounts[f.category.id] || 0) + 1;
      groupCounts[f.group.id] = (groupCounts[f.group.id] || 0) + 1;
    });

    $$('#serviceGrid .svc').forEach(function (card) {
      var track = card.getAttribute('data-track') || '';
      var aisle = card.getAttribute('data-open-aisle');
      var drawer = card.getAttribute('data-open-drawer');
      var count = 0;

      if (track.indexOf('aisle:') === 0) {
        count = aisleCounts[track.slice(6)] || 0;
      } else if (track.indexOf('drawer:') === 0) {
        count = groupCounts[track.slice(7)] || 0;
      } else if (track.indexOf('items:') === 0) {
        track.slice(6).split(',').forEach(function (itemId) {
          if (BASKET.items[itemId.trim()]) count++;
        });
      } else if (drawer && groupCounts[drawer] !== undefined) {
        count = groupCounts[drawer] || 0;
      } else if (aisle) {
        count = aisleCounts[aisle] || 0;
      }

      var badge = card.querySelector('[data-cart-badge]');
      card.classList.toggle('has-in-cart', count > 0);
      if (badge) {
        badge.textContent = count > 0
          ? (count + (l === 'de' ? ' im Bon' : ' in sheet'))
          : '';
      }
    });
  }

  function setTravelZone(zone, silent) {
    if (!App.SCHEMA || !App.SCHEMA.minimums || !hasOwn(App.SCHEMA.minimums.travel, zone)) return;
    BASKET.travelZone = zone;
    syncZoneRadios();
    saveBasket();
    renderReceipt();
    updateFloatingReceipt();
    if (!silent) toast(t('toast.zoneApplied'));
  }

  function renderAll(refocusSelector) {
    renderStage(refocusSelector);
    renderReceipt();
    renderAisleCounts();
    updateCartBadges();
    updateFloatingReceipt();
  }

  function openAisle(id, drawer, focusItem) {
    if (!id || !getCategory(id)) return;
    ACTIVE_AISLE = id;
    ACTIVE_SEARCH = '';
    if (drawer) OPEN_DRAWERS[drawer] = true;

    var searchInput = $('#mkSearch');
    var searchClear = $('#mkSearchClear');
    if (searchInput) searchInput.value = '';
    if (searchClear) searchClear.classList.remove('show');

    renderStage();
    renderAisleCounts();

    if (drawer) {
      var acc = $('#mkStage .mk-acc[data-acc-id="' + cssEscape(drawer) + '"]');
      if (acc) {
        acc.classList.add('is-open', 'is-spotlight');
        var head = acc.querySelector('.mk-acc-head');
        if (head) head.setAttribute('aria-expanded', 'true');
        setTimeout(function () { acc.classList.remove('is-spotlight'); }, 1400);
      }
    }

    if (focusItem) {
      setTimeout(function () {
        var el = $('#mkStage [data-item-id="' + cssEscape(focusItem) + '"]');
        if (el) {
          el.classList.add('is-spotlight');
          el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'center' });
          setTimeout(function () { el.classList.remove('is-spotlight'); }, 1400);
        }
      }, 180);
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     03.06 · CONFIGURATOR EVENT BINDINGS & INIT
     ═══════════════════════════════════════════════════════════════ */
  function initConfigurator() {
    if (!$('#mkStage')) return;

    var saved = loadBasket();
    if (saved) BASKET = saved;
    buildSearchIndex();

    /* Delegated clicks for aisles, presets, accordions, items, receipt & detail chips */
    document.body.addEventListener('click', function (e) {
      var aisleBtn = e.target.closest ? e.target.closest('[data-mk-aisle]') : null;
      if (aisleBtn) {
        openAisle(aisleBtn.getAttribute('data-mk-aisle'));
        return;
      }

      var presetBtn = e.target.closest ? e.target.closest('[data-mk-preset]') : null;
      if (presetBtn) {
        var key = presetBtn.getAttribute('data-mk-preset');
        var p = App.PRESETS && App.PRESETS[key];
        if (!p || !p.items) return;

        var nextItems = {};
        Object.keys(p.items).forEach(function (itemId) {
          var f = findItem(itemId);
          if (!f) return;
          var ent = p.items[itemId] || {};
          nextItems[itemId] = {
            qty: normalizeQty(f.item, ent.qty),
            subOptions: normalizeSubOptions(f.item, ent.subOptions)
          };
        });
        BASKET.items = nextItems;
        ACTIVE_AISLE = getCategory(p.aisle) ? p.aisle : ACTIVE_AISLE;
        ACTIVE_SEARCH = '';

        var sIn = $('#mkSearch');
        var sCl = $('#mkSearchClear');
        if (sIn) sIn.value = '';
        if (sCl) sCl.classList.remove('show');
        $$('[data-mk-preset]').forEach(function (b) { b.classList.toggle('active', b === presetBtn); });
        saveBasket();
        renderAll();
        toast(t('toast.preset'));
        return;
      }

      var accHead = e.target.closest ? e.target.closest('.mk-acc-head') : null;
      if (accHead) {
        var acc = accHead.closest('.mk-acc');
        if (acc) {
          var open = acc.classList.toggle('is-open');
          var accId = acc.getAttribute('data-acc-id');
          if (accId) OPEN_DRAWERS[accId] = open;
          accHead.setAttribute('aria-expanded', open ? 'true' : 'false');
          syncExpandButton();
        }
        return;
      }

      var tick = e.target.closest ? e.target.closest('[data-step-toggle]') : null;
      if (tick) {
        var card = tick.closest('.mk-item');
        if (!card) return;
        var id = card.getAttribute('data-item-id');
        var f1 = findItem(id);
        if (!f1) return;
        if (BASKET.items[id]) delete BASKET.items[id];
        else BASKET.items[id] = { qty: 1, subOptions: defaultSubOptions(f1.item) };
        clearPresetActive();
        saveBasket();
        renderAll('[data-item-id="' + cssEscape(id) + '"] [data-step-toggle]');
        return;
      }

      var stepBtn = e.target.closest ? e.target.closest('[data-step]') : null;
      if (stepBtn) {
        var card2 = stepBtn.closest('.mk-item');
        if (!card2) return;
        var id2 = card2.getAttribute('data-item-id');
        var found = findItem(id2);
        if (!found) return;
        var dir = parseInt(stepBtn.getAttribute('data-step'), 10) || 1;
        var min = found.item.min || 1;
        var max = found.item.max || 99;
        var step = found.item.step || 1;
        var refocus = '[data-item-id="' + cssEscape(id2) + '"] [data-step="' + dir + '"]';

        if (!BASKET.items[id2]) {
          if (dir > 0) BASKET.items[id2] = { qty: min, subOptions: defaultSubOptions(found.item) };
        } else {
          var nextQty = Math.round(((BASKET.items[id2].qty || min) + dir * step) * 100) / 100;
          if (nextQty < min) {
            delete BASKET.items[id2];
            refocus = '[data-item-id="' + cssEscape(id2) + '"] [data-step="1"]';
          } else {
            BASKET.items[id2].qty = Math.min(max, nextQty);
          }
        }
        clearPresetActive();
        saveBasket();
        renderAll(refocus);
        return;
      }

      var chip = e.target.closest ? e.target.closest('[data-sub-group]') : null;
      if (chip) {
        var card3 = chip.closest('.mk-item');
        if (!card3) return;
        var id3 = card3.getAttribute('data-item-id');
        var f3 = findItem(id3);
        if (!f3) return;
        var subGrp = chip.getAttribute('data-sub-group');
        var subOpt = chip.getAttribute('data-sub-option');
        if (!BASKET.items[id3]) {
          BASKET.items[id3] = { qty: f3.item.min || 1, subOptions: defaultSubOptions(f3.item) };
        }
        if (!BASKET.items[id3].subOptions) BASKET.items[id3].subOptions = defaultSubOptions(f3.item);
        BASKET.items[id3].subOptions[subGrp] = subOpt;
        clearPresetActive();
        saveBasket();
        renderAll('[data-item-id="' + cssEscape(id3) + '"] [data-sub-group="' + cssEscape(subGrp) + '"][data-sub-option="' + cssEscape(subOpt) + '"]');
        return;
      }

      var rmBtn = e.target.closest ? e.target.closest('[data-remove]') : null;
      if (rmBtn) {
        delete BASKET.items[rmBtn.getAttribute('data-remove')];
        clearPresetActive();
        saveBasket();
        renderAll();
        toast(t('toast.removed'));
        return;
      }

      var detChip = e.target.closest ? e.target.closest('.mk-det-chip[data-det-group]') : null;
      if (detChip) {
        var grp = detChip.getAttribute('data-det-group');
        var val = detChip.getAttribute('data-det-val');
        var already = detChip.getAttribute('aria-pressed') === 'true';
        $$('.mk-det-chip[data-det-group="' + cssEscape(grp) + '"]').forEach(function (c) {
          c.setAttribute('aria-pressed', 'false');
        });
        BASKET.details[grp] = already ? '' : val;
        if (!already) detChip.setAttribute('aria-pressed', 'true');
        saveBasket();
        renderReceipt();
        return;
      }
    });

    /* Roving arrow-key navigation on aisle tabs (role="tablist") */
    var aislesEl = $('.mk-aisles');
    if (aislesEl) {
      aislesEl.addEventListener('keydown', function (e) {
        if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(e.key) === -1) return;
        var tabs = $$('[data-mk-aisle]', aislesEl);
        var idx = tabs.indexOf(e.target.closest ? e.target.closest('[data-mk-aisle]') : null);
        if (idx === -1 || !tabs.length) return;
        e.preventDefault();
        var nextIdx = idx;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabs.length - 1;
        var nextTab = tabs[nextIdx];
        openAisle(nextTab.getAttribute('data-mk-aisle'));
        nextTab.focus();
      });
    }

    /* Search */
    var searchInput = $('#mkSearch');
    var searchClear = $('#mkSearchClear');
    if (searchInput) {
      var onSearch = debounce(function () {
        ACTIVE_SEARCH = searchInput.value.trim();
        if (searchClear) searchClear.classList.toggle('show', ACTIVE_SEARCH.length > 0);
        renderStage();
      }, 120);
      searchInput.addEventListener('input', onSearch);
    }
    if (searchClear && searchInput) {
      searchClear.addEventListener('click', function () {
        searchInput.value = '';
        ACTIVE_SEARCH = '';
        searchClear.classList.remove('show');
        renderStage();
        searchInput.focus();
      });
    }

    /* Expand / collapse all drawers */
    var expandBtn = $('#mkExpandAllBtn');
    if (expandBtn) {
      expandBtn.addEventListener('click', function () {
        var accs = $$('#mkStage .mk-acc');
        var anyClosed = accs.some(function (a) { return !a.classList.contains('is-open'); });
        accs.forEach(function (a) {
          a.classList.toggle('is-open', anyClosed);
          var accId = a.getAttribute('data-acc-id');
          if (accId) OPEN_DRAWERS[accId] = anyClosed;
          var head = a.querySelector('.mk-acc-head');
          if (head) head.setAttribute('aria-expanded', anyClosed ? 'true' : 'false');
        });
        syncExpandButton();
      });
    }

    /* Travel zones (click + roving radio arrow keys) */
    var zonesEl = $('.mk-zones');
    $$('[data-calc-city]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setTravelZone(btn.getAttribute('data-calc-city'), true);
      });
    });
    if (zonesEl) {
      zonesEl.addEventListener('keydown', function (e) {
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].indexOf(e.key) === -1) return;
        var radios = $$('[data-calc-city]', zonesEl);
        var idx = radios.indexOf(e.target.closest ? e.target.closest('[data-calc-city]') : null);
        if (idx === -1 || !radios.length) return;
        e.preventDefault();
        var nextIdx = idx;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIdx = (idx + 1) % radios.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIdx = (idx - 1 + radios.length) % radios.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = radios.length - 1;
        var nextRadio = radios[nextIdx];
        setTravelZone(nextRadio.getAttribute('data-calc-city'), true);
        nextRadio.focus();
      });
    }

    /* Extras */
    $$('[data-calc-extra]').forEach(function (input) {
      input.addEventListener('change', function () {
        BASKET.extras[input.getAttribute('data-calc-extra')] = input.checked;
        saveBasket();
        renderReceipt();
        updateFloatingReceipt();
      });
    });

    /* Details accordion & text inputs */
    var detBtn = $('#mkDetailsBtn');
    var detBody = $('#mkDetailsBody');
    if (detBtn && detBody) {
      detBtn.addEventListener('click', function () {
        var open = detBody.classList.toggle('open');
        detBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
    var detCity = $('#mkDetCity');
    if (detCity) {
      detCity.addEventListener('input', debounce(function () {
        BASKET.details.city = detCity.value.trim().slice(0, 80);
        saveBasket();
        renderReceipt();
      }, 200));
    }
    var detNote = $('#mkDetNote');
    if (detNote) {
      detNote.addEventListener('input', debounce(function () {
        BASKET.note = detNote.value.trim().slice(0, 300);
        saveBasket();
        renderReceipt();
      }, 200));
    }

    /* Clear & Copy */
    var clearBtn = $('#mkClearBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        BASKET.items = {};
        clearPresetActive();
        saveBasket();
        renderAll();
        toast(t('toast.cleared'));
      });
    }
    var copyBtn = $('#mkCopyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(buildMessage(recalc()), t('toast.listCopied'));
      });
    }

    /* WhatsApp Message Preview Modal (with focus save/restore & trap) */
    var prevBtn = $('#mkPreviewBtn');
    var prevBackdrop = $('#mkPreviewBackdrop');
    var prevText = $('#mkPreviewText');
    var prevClose = $('#mkPreviewClose');
    var prevCopy = $('#mkPreviewCopy');
    var prevWa = $('#mkPreviewWa');
    var prevLastFocus = null;

    function closePreview() {
      if (!prevBackdrop || !prevBackdrop.classList.contains('open')) return;
      prevBackdrop.classList.remove('open');
      prevBackdrop.setAttribute('aria-hidden', 'true');
      setBackgroundInert(false);
      syncBodyLock();
      if (prevLastFocus && typeof prevLastFocus.focus === 'function' && document.contains(prevLastFocus)) {
        try { prevLastFocus.focus(); } catch (e) {}
      }
      prevLastFocus = null;
    }
    if (prevBtn && prevBackdrop) {
      prevBtn.addEventListener('click', function () {
        prevLastFocus = document.activeElement;
        var msg = buildMessage(recalc());
        if (prevText) prevText.textContent = msg;
        if (prevWa) prevWa.setAttribute('href', waLink(msg));
        prevBackdrop.classList.add('open');
        prevBackdrop.setAttribute('aria-hidden', 'false');
        setBackgroundInert(true);
        syncBodyLock();
        if (prevClose && typeof prevClose.focus === 'function') prevClose.focus();
      });
      prevBackdrop.addEventListener('click', function (e) {
        if (e.target === prevBackdrop) closePreview();
      });
      prevBackdrop.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') trapFocus(e, prevBackdrop);
      });
      if (prevClose) prevClose.addEventListener('click', closePreview);
      if (prevCopy) prevCopy.addEventListener('click', function () {
        copyText(buildMessage(recalc()), t('toast.listCopied'));
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && prevBackdrop.classList.contains('open')) closePreview();
      });
    }

    /* Desktop receipt minimize toggle */
    var minBtn = $('#receiptMinimize');
    var receipt = $('#mkReceipt');
    if (minBtn && receipt) {
      minBtn.setAttribute('aria-expanded', receipt.classList.contains('is-minimized') ? 'false' : 'true');
      minBtn.addEventListener('click', function () {
        var minimized = receipt.classList.toggle('is-minimized');
        minBtn.setAttribute('aria-expanded', minimized ? 'false' : 'true');
      });
    }

    /* Mobile bottom sheet (with focus management & resize guard) */
    var mobBar = $('#mkMobBar');
    var sheetBackdrop = $('#mkSheetBackdrop');
    var sheetClose = $('#mkSheetClose');
    var sheetHandle = $('#mkSheetHandle');
    var sheetLastFocus = null;

    function openSheet() {
      if (!receipt) return;
      sheetLastFocus = document.activeElement;
      receipt.classList.add('sheet-open');
      if (mobBar) mobBar.setAttribute('aria-expanded', 'true');
      if (sheetBackdrop) {
        sheetBackdrop.classList.add('open');
        sheetBackdrop.setAttribute('aria-hidden', 'false');
      }
      syncBodyLock();
      if (sheetClose && typeof sheetClose.focus === 'function') sheetClose.focus();
    }
    function closeSheet(restoreFocus) {
      if (!receipt || !receipt.classList.contains('sheet-open')) return;
      receipt.classList.remove('sheet-open');
      if (mobBar) mobBar.setAttribute('aria-expanded', 'false');
      if (sheetBackdrop) {
        sheetBackdrop.classList.remove('open');
        sheetBackdrop.setAttribute('aria-hidden', 'true');
      }
      syncBodyLock();
      if (restoreFocus !== false && sheetLastFocus && typeof sheetLastFocus.focus === 'function' && document.contains(sheetLastFocus)) {
        try { sheetLastFocus.focus(); } catch (e) {}
      }
      sheetLastFocus = null;
    }
    if (mobBar) mobBar.addEventListener('click', openSheet);
    if (sheetBackdrop) sheetBackdrop.addEventListener('click', function () { closeSheet(true); });
    if (sheetClose) sheetClose.addEventListener('click', function () { closeSheet(true); });
    if (sheetHandle) sheetHandle.addEventListener('click', function () { closeSheet(true); });
    if (receipt) {
      receipt.addEventListener('keydown', function (e) {
        if (receipt.classList.contains('sheet-open') && e.key === 'Tab') {
          trapFocus(e, receipt);
        }
      });
    }
    window.addEventListener('resize', debounce(function () {
      if (window.innerWidth > 960 && receipt && receipt.classList.contains('sheet-open')) {
        closeSheet(false);
      }
    }, 150));
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && receipt && receipt.classList.contains('sheet-open') && !MODAL.isOpen && !(prevBackdrop && prevBackdrop.classList.contains('open'))) {
        closeSheet(true);
      }
    });

    /* Restore persisted form controls & initial render */
    syncControlsFromBasket();
    renderAll();
  }

  /* ═══════════════════════════════════════════════════════════════
     03.07 · EXPORTS
     ═══════════════════════════════════════════════════════════════ */
  App.initConfigurator = initConfigurator;
  App.initServiceModal = initServiceModal;
  App.initFloatingReceipt = initFloatingReceipt;
  App.updateFloatingReceipt = updateFloatingReceipt;

  window.RaphisConfigurator = {
    rerender: renderAll,
    openAisle: openAisle,
    setTravelZone: setTravelZone,
    setDetailCity: setDetailCity,
    resetBasket: resetBasket,
    recalculate: recalc,
    findItem: findItem,
    getState: function () { return BASKET; }
  };

})(window, document);