/* =====================================================================
   01 · CONFIG, I18N, CATALOG SCHEMA & PRESETS
   Shared namespace: window.RaphisApp
   Load order: 1 of 4 (must load before 02-utils, 03-configurator, 04-sections)
   ===================================================================== */
(function (window) {
  'use strict';

  var App = window.RaphisApp = window.RaphisApp || {};

  /* ═══════════════════════════════════════════════════════════════
     01.01 · CORE CONFIGURATION
     ═══════════════════════════════════════════════════════════════ */
  App.CONFIG = {
    phoneIntl: '491608194018',
    email: 'r.lezius@gmail.com',
    themeKey: 'raphis-theme',
    langKey: 'raphis-lang',
    basketKey: 'raphis-basket-v7',
    navOffset: 80
  };

  /* ═══════════════════════════════════════════════════════════════
     01.02 · INTERNATIONALIZATION (DE / EN)
     ═══════════════════════════════════════════════════════════════ */
  App.I18N = {
    de: {
      'a11y.skip': 'Zum Hauptinhalt springen',
      'nav.services': 'Leistungen',
      'nav.calc': 'Festpreis',
      'nav.coverage': 'Gebiet',
      'nav.standard': 'Standard',
      'nav.process': 'Ablauf',
      'nav.faq': 'FAQ',
      'nav.cta': 'Festpreis',
      'nav.ctaLong': 'Festpreis berechnen',
      'bar.call': 'Anrufen',
      'bar.book': 'Angebot',
      'hero.cta1': 'Auftragsbon zusammenstellen',
      'hero.cta2': 'Plan per WhatsApp senden',
      'mk.clear': 'Leeren',
      'mk.item.add': 'Hinzufügen',
      'mk.item.added': 'Gewählt',
      'mk.expandAll': 'Alle öffnen',
      'mk.collapseAll': 'Alle schließen',
      'mk.searchResults': 'Treffer für',
      'mk.sendWa': 'Anfrage per WhatsApp senden',
      'mk.btnCopy': 'Kopieren',
      'mk.btnPreview': 'Ansehen',
      'mk.previewTitle': 'Nachrichten-Vorschau',
      'faq.expandAll': 'Alle öffnen',
      'toast.copied': 'Kopiert',
      'toast.listCopied': 'Auftragsliste kopiert',
      'toast.zoneApplied': 'Anfahrtszone übernommen',
      'toast.preset': 'Schnellstart geladen',
      'toast.cleared': 'Bon geleert',
      'toast.modalAdded': 'Zum Bon hinzugefügt',
      'toast.noResults': 'Keine Treffer',
      'toast.removed': 'Position entfernt',
      'toast.storageCleared': 'Lokale Daten gelöscht',
      'modal.desc': 'Wählen Sie die Aufgaben aus, die Sie zu Ihrem Auftragsbon hinzufügen möchten.',
      'modal.hint': 'Nichts ist vorgegeben – klicken Sie nur, was Sie wirklich brauchen.',
      'modal.subtotal': 'Zwischensumme',
      'modal.addLbl': 'Zum Bon hinzufügen',
      'modal.calc': 'Zum Rechner',
      'modal.close': 'Schließen',
      'float.label': 'Positionen',
      'footer.statusOpen': 'Jetzt erreichbar',
      'footer.statusAway': 'Aktuell außer Haus · WhatsApp 24/7'
    },
    en: {
      'a11y.skip': 'Skip to main content',
      'nav.services': 'Services',
      'nav.calc': 'Pricing',
      'nav.coverage': 'Coverage',
      'nav.standard': 'How I work',
      'nav.process': 'Process',
      'nav.faq': 'FAQ',
      'nav.cta': 'Get quote',
      'nav.ctaLong': 'Calculate price',
      'bar.call': 'Call',
      'bar.book': 'Quote',
      'hero.cta1': 'Build order sheet',
      'hero.cta2': 'Send plan via WhatsApp',
      'mk.clear': 'Clear',
      'mk.item.add': 'Add',
      'mk.item.added': 'Selected',
      'mk.expandAll': 'Expand all',
      'mk.collapseAll': 'Collapse all',
      'mk.searchResults': 'results for',
      'mk.sendWa': 'Send via WhatsApp',
      'mk.btnCopy': 'Copy',
      'mk.btnPreview': 'Preview',
      'mk.previewTitle': 'Message preview',
      'faq.expandAll': 'Expand all',
      'toast.copied': 'Copied',
      'toast.listCopied': 'Order list copied',
      'toast.zoneApplied': 'Zone applied',
      'toast.preset': 'Preset loaded',
      'toast.cleared': 'Sheet cleared',
      'toast.modalAdded': 'Added to sheet',
      'toast.noResults': 'No results',
      'toast.removed': 'Item removed',
      'toast.storageCleared': 'Local data cleared',
      'modal.desc': 'Pick the tasks you want to add to your order sheet.',
      'modal.hint': 'Nothing is forced — click only what you truly need.',
      'modal.subtotal': 'Subtotal',
      'modal.addLbl': 'Add to sheet',
      'modal.calc': 'Open calculator',
      'modal.close': 'Close',
      'float.label': 'items',
      'footer.statusOpen': 'Available now',
      'footer.statusAway': 'Currently away · WhatsApp 24/7'
    }
  };

  /* ═══════════════════════════════════════════════════════════════
     01.03 · SERVICE CATALOG SCHEMA (6 AISLES)
     ═══════════════════════════════════════════════════════════════ */
  App.SCHEMA = {
    version: 7,
    minimums: {
      labor: 95,
      travel: { augsburg: 0, umland: 25, muenchen: 45 }
    },
    extras: {
      entsorgung: 90,
      weekend: 60
    },
    categories: [
      /* ── AISLE 1: KÜCHE KOMPLETT ──────────────────────────────── */
      {
        id: 'kueche',
        theme: 'accent',
        icon: 'i-kitchen',
        de: { label: 'Küche komplett', sub: 'Meterpreis · 200 €/lfm' },
        en: { label: 'Full kitchen', sub: 'Per meter · 200 €/m' },
        groups: [
          {
            id: 'k_main',
            de: { label: 'Komplettaufbau nach Laufmetern' },
            en: { label: 'Full installation by running meter' },
            items: [
              {
                id: 'k_new', type: 'meter', priceModel: 'perMeter', price: 200,
                unit: { de: 'lfm', en: 'm' }, min: 1, max: 12, step: 0.5, icon: 'i-kitchen',
                de: { title: 'Neue Einbauküche aufbauen', desc: 'IKEA METOD, Nobilia, Nolte, Pino – Korpusse, Laser-Ausrichtung, Fronten, Scharniere & Sockel.' },
                en: { title: 'Install new fitted kitchen', desc: 'IKEA METOD, Nobilia, Nolte, Pino – cabinets, laser leveling, fronts, hinges & plinths.' },
                kw: 'küche einbauküche metod nobilia nolte pino schüller häcker kitchen',
                subOptions: [
                  {
                    id: 'shape', type: 'radio',
                    de: { label: 'Küchenform (für Planung)' },
                    en: { label: 'Layout (for planning)' },
                    options: [
                      { id: 'line', de: { label: 'Einzeilig / Zweizeilig' }, en: { label: 'Single / Galley' }, delta: 0 },
                      { id: 'lshape', de: { label: 'L-Form' }, en: { label: 'L-shape' }, delta: 0 },
                      { id: 'ushape', de: { label: 'U- / G-Form' }, en: { label: 'U- / G-shape' }, delta: 0 }
                    ]
                  },
                  {
                    id: 'cabState', type: 'radio',
                    de: { label: 'Zustand der Schränke' },
                    en: { label: 'Cabinet delivery state' },
                    options: [
                      { id: 'flatpack', de: { label: 'Zerlegt (z. B. IKEA METOD)' }, en: { label: 'Flat-pack (e.g. IKEA)' }, delta: 0 },
                      { id: 'preassembled', de: { label: 'Vormontiert (Nobilia / Nolte)' }, en: { label: 'Pre-assembled (Nobilia)' }, delta: 0 }
                    ]
                  }
                ]
              },
              {
                id: 'k_used', type: 'meter', priceModel: 'perMeter', price: 200,
                unit: { de: 'lfm', en: 'm' }, min: 1, max: 12, step: 0.5, icon: 'i-kitchen',
                de: { title: 'Gebrauchte Küche anpassen & aufbauen', desc: 'Wiederaufbau von Umzugs- oder Kleinanzeigen-Küchen inkl. neuem Ausrichten.' },
                en: { title: 'Refit & rebuild pre-owned kitchen', desc: 'Re-assembly of moved or second-hand kitchens incl. leveling.' },
                kw: 'gebrauchte küche kleinanzeigen umzugsküche used',
                subOptions: [
                  {
                    id: 'wallCond', type: 'radio',
                    de: { label: 'Anpassungsaufwand' },
                    en: { label: 'Adaptation effort' },
                    options: [
                      { id: 'standard', de: { label: 'Passt in den Raum' }, en: { label: 'Fits room layout' }, delta: 0 },
                      { id: 'altbau', de: { label: 'Altbau / Umplanen (+45 €)' }, en: { label: 'Old walls / rework (+45 €)' }, delta: 45 }
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: 'k_extra',
            de: { label: 'Insel, Hochschränke, Eck-Karussell & Spezial-Ausbau' },
            en: { label: 'Island, tall units, corner mechanics & extras' },
            items: [
              {
                id: 'k_island', type: 'toggle', priceModel: 'fixed', price: 140, icon: 'i-island',
                de: { title: 'Kücheninsel / Halbinsel', desc: 'Rück- & Seitenwangen, präzise Flucht und sichere Bodenverankerung.' },
                en: { title: 'Kitchen island / peninsula', desc: 'Back/side panels, flush alignment & secure floor anchoring.' },
                kw: 'insel halbinsel island peninsula',
                subOptions: [
                  {
                    id: 'anchor', type: 'radio',
                    de: { label: 'Befestigung' },
                    en: { label: 'Anchoring' },
                    options: [
                      { id: 'floor', de: { label: 'Bodenverankerung / Winkel' }, en: { label: 'Floor bracket / anchor' }, delta: 0 },
                      { id: 'wall', de: { label: 'Halbinsel an Wand' }, en: { label: 'Peninsula to wall' }, delta: 0 }
                    ]
                  }
                ]
              },
              {
                id: 'k_tall', type: 'quantity', priceModel: 'perUnit', price: 45,
                unit: { de: 'Stk.', en: 'x' }, min: 1, max: 6, step: 1, icon: 'i-fridge',
                de: { title: 'Hochschrank / Geräteturm', desc: 'Hohe Kühl-, Backofen-, Besen- oder Vorratsschränke (über 200 cm).' },
                en: { title: 'Tall cabinet / appliance tower', desc: 'Tall fridge, oven, broom or pantry towers (over 200 cm).' },
                kw: 'hochschrank geräteturm vorratsschrank tall unit'
              },
              {
                id: 'k_corner_mech', type: 'quantity', priceModel: 'perUnit', price: 45,
                unit: { de: 'Stk.', en: 'x' }, min: 1, max: 4, step: 1, icon: 'i-angle',
                de: { title: 'Eck-Karussell, LeMans & Apothekerschrank', desc: 'Montage & Feinjustierung komplexer Schwenk- und Vollauszugs-Beschläge.' },
                en: { title: 'Corner carousel, LeMans & pull-out pantry', desc: 'Assembly & tuning of complex corner or larder pull-out hardware.' },
                kw: 'karussell lemans apotheker eckschrank corner pantry'
              },
              {
                id: 'k_trash_sys', type: 'toggle', priceModel: 'fixed', price: 40, icon: 'i-recycle',
                de: { title: 'Einbau-Müllsystem', desc: 'Blanco, Hailo, Naber oder IKEA HÅLLBAR sauber im Spülenauszug montiert.' },
                en: { title: 'Built-in waste sorting system', desc: 'Blanco, Hailo, Naber or IKEA HÅLLBAR fitted in sink drawer.' },
                kw: 'müllsystem trennsystem blanco hailo hallbar waste'
              },
              {
                id: 'k_handles_drill', type: 'toggle', priceModel: 'fixed', price: 45, icon: 'i-screw',
                de: { title: 'Griffe & Knöpfe bohren (ungebohrte Fronten)', desc: 'Millimetergenau mit Bohrschablone (typisch bei IKEA METOD Fronten).' },
                en: { title: 'Drill handles & knobs (undrilled fronts)', desc: 'Precision jig drilling (standard for IKEA METOD fronts).' },
                kw: 'griffe bohren knöpfe schablone fronten handles',
                subOptions: [
                  {
                    id: 'qtyBand', type: 'radio',
                    de: { label: 'Anzahl Griffe' },
                    en: { label: 'Handle count' },
                    options: [
                      { id: 's', de: { label: 'Bis 15 Stk.' }, en: { label: 'Up to 15' }, delta: 0 },
                      { id: 'm', de: { label: '16–30 Stk. (+30 €)' }, en: { label: '16–30 (+30 €)' }, delta: 30 },
                      { id: 'l', de: { label: 'Über 30 Stk. (+55 €)' }, en: { label: 'Over 30 (+55 €)' }, delta: 55 }
                    ]
                  }
                ]
              },
              {
                id: 'k_org', type: 'toggle', priceModel: 'fixed', price: 25, icon: 'i-box',
                de: { title: 'Innenschubladen & Soft-Close-Nachrüstung', desc: 'Zusätzliche MAXIMERA-Innenschubladen, Besteckeinsätze & Türdämpfer.' },
                en: { title: 'Inner drawers & soft-close add-on', desc: 'Extra inner drawers, cutlery organizers & door dampers.' },
                kw: 'innenschublade maximera softclose dämpfer inner drawer'
              }
            ]
          },
          {
            id: 'k_trim',
            de: { label: 'Blenden, Deckseiten, Lichtleisten & Schutz-Details' },
            en: { label: 'Cover panels, fillers, moldings & protection' },
            items: [
              {
                id: 'k_panels', type: 'quantity', priceModel: 'perUnit', price: 35,
                unit: { de: 'Stk.', en: 'x' }, min: 1, max: 8, step: 1, icon: 'i-ruler',
                de: { title: 'Deckseiten / Sichtwangen (FÖRBÄTTRA)', desc: 'Sichtbare Seiten- & Bodenwangen an Wandverlauf angepasst & verdeckt verschraubt.' },
                en: { title: 'Cover panels / side panels', desc: 'Exposed side panels scribed to wall & hidden-screwed.' },
                kw: 'deckseite sichtwange wange förbattra cover panel'
              },
              {
                id: 'k_fillers', type: 'quantity', priceModel: 'perUnit', price: 30,
                unit: { de: 'Stk.', en: 'x' }, min: 1, max: 6, step: 1, icon: 'i-wood',
                de: { title: 'Passblenden an schiefe Wand anpassen', desc: 'Exaktes Anreißen, Zuschneiden & Versiegeln für volle Tür-Öffnungsfreiheit.' },
                en: { title: 'Scribe & fit wall filler strips', desc: 'Precision scribing to crooked walls so doors open freely.' },
                kw: 'passblende passleiste wandabschluss schiefe wand filler'
              },
              {
                id: 'k_crown', type: 'meter', priceModel: 'perMeter', price: 30,
                unit: { de: 'lfm', en: 'm' }, min: 1, max: 10, step: 0.5, icon: 'i-sparkle',
                de: { title: 'Kranzprofil & Dekor-/Lichtleiste (auf Gehrung)', desc: 'Obere Kranzleisten & untere Lichtblenden an Hängeschränken sauber auf Gehrung.' },
                en: { title: 'Crown & under-cabinet light molding', desc: 'Mitred top cornices & bottom light valances on wall cabinets.' },
                kw: 'kranzprofil kranzleiste dekorleiste lichtleiste gehrung molding'
              },
              {
                id: 'k_steam', type: 'toggle', priceModel: 'fixed', price: 20, icon: 'i-shield',
                de: { title: 'Dampfsperrblech (über Geschirrspüler)', desc: 'Feuchtigkeitsschutz unter der Arbeitsplatte gegen Aufquellen (FIXA).' },
                en: { title: 'Steam barrier plate (above dishwasher)', desc: 'Protects underside of worktop from moisture swelling.' },
                kw: 'dampfsperre dampfsperrblech fixa schutz steam'
              },
              {
                id: 'k_vent_grid', type: 'toggle', priceModel: 'fixed', price: 25, icon: 'i-fan',
                de: { title: 'Sockel-Lüftungsgitter ausschneiden', desc: 'Belüftungsausschnitt im Sockel für Einbau-Kühlschrank oder Muldenlüfter.' },
                en: { title: 'Plinth ventilation grille cutout', desc: 'Airflow vent cutout in plinth for built-in fridge or downdraft hob.' },
                kw: 'lüftungsgitter sockelgitter belüftung kühlschrank vent'
              }
            ]
          }
        ]
      },

      /* ── AISLE 2: ARBEITSPLATTE & ZUSCHNITT ───────────────────── */
      {
        id: 'platte',
        theme: 'accent',
        icon: 'i-slab',
        de: { label: 'Arbeitsplatte & Zuschnitt', sub: 'Laminat & Massivholz' },
        en: { label: 'Countertop & cuts', sub: 'Laminate & solid wood' },
        groups: [
          {
            id: 'p_swap',
            de: { label: 'Tausch Alt → Neu & Plattenverbindung' },
            en: { label: 'Swap Old → New & corner joints' },
            items: [
              {
                id: 'p_remove', type: 'toggle', priceModel: 'fixed', price: 95, icon: 'i-slab',
                de: { title: 'Alte Arbeitsplatte ausbauen', desc: 'Silikon sauber lösen, Spüle/Platte demontieren (kein 400V, keine Entsorgung).' },
                en: { title: 'Remove old countertop', desc: 'Cut silicone, detach sink/top (no 400V, no disposal).' },
                kw: 'alte arbeitsplatte ausbauen tausch remove old',
                subOptions: [
                  {
                    id: 'shape', type: 'radio',
                    de: { label: 'Küchenform' },
                    en: { label: 'Shape' },
                    options: [
                      { id: 'straight', de: { label: 'Gerade' }, en: { label: 'Straight' }, delta: 0 },
                      { id: 'lshape', de: { label: 'L- / U-Form (+40 €)' }, en: { label: 'L- / U-shape (+40 €)' }, delta: 40 }
                    ]
                  }
                ]
              },
              {
                id: 'p_new', type: 'quantity', priceModel: 'perUnit', price: 95,
                unit: { de: 'Platte', en: 'slab' }, min: 1, max: 4, step: 1, icon: 'i-slab',
                de: { title: 'Neue Arbeitsplatte kürzen & montieren', desc: 'Sauberer Führungsschienen-Schnitt & Verschraubung (kein Granit/Stein/Keramik).' },
                en: { title: 'Cut & fit new countertop', desc: 'Track-saw precision cut & mounting (no stone/granite/ceramic).' },
                kw: 'neue arbeitsplatte zuschnitt laminat massivholz new countertop',
                subOptions: [
                  {
                    id: 'material', type: 'radio',
                    de: { label: 'Material' },
                    en: { label: 'Material' },
                    options: [
                      { id: 'laminate', de: { label: 'Laminat / Schichtstoff' }, en: { label: 'Laminate' }, delta: 0 },
                      { id: 'wood', de: { label: 'Massivholz / Echtholz (+25 €)' }, en: { label: 'Solid wood (+25 €)' }, delta: 25 }
                    ]
                  }
                ]
              },
              {
                id: 'p_corner_join', type: 'quantity', priceModel: 'perUnit', price: 75,
                unit: { de: 'Ecke', en: 'joint' }, min: 1, max: 2, step: 1, icon: 'i-angle',
                de: { title: 'Eckverbindung (L- oder U-Küche)', desc: 'Dichte Verbindung zweier Platten per Profil oder unsichtbarer Fräsung + Verbinder.' },
                en: { title: 'Corner worktop joint (L / U kitchen)', desc: 'Watertight join via aluminum trim or milled miter + tension bolts.' },
                kw: 'eckverbindung arbeitsplattenverbindung fräsung verbinder gehrung joint',
                subOptions: [
                  {
                    id: 'joinType', type: 'radio',
                    de: { label: 'Verbindungsart' },
                    en: { label: 'Joint type' },
                    options: [
                      { id: 'profile', de: { label: 'Alu-Verbindungsprofil' }, en: { label: 'Aluminum trim strip' }, delta: 0 },
                      { id: 'milled', de: { label: 'Unsichtbare Fräsung + Verbinder (+45 €)' }, en: { label: 'Milled invisible joint (+45 €)' }, delta: 45 }
                    ]
                  }
                ]
              },
              {
                id: 'p_edge', type: 'quantity', priceModel: 'perUnit', price: 15,
                unit: { de: 'Kante', en: 'edge' }, min: 1, max: 8, step: 1, icon: 'i-ruler',
                de: { title: 'Kantenumleimer aufbügeln & versäubern', desc: 'Offene Schnittkanten bündig verkleben & fein nacharbeiten.' },
                en: { title: 'Iron-on edge banding & trim', desc: 'Seal exposed cut edges flush and smooth.' },
                kw: 'umleimer kante kantenumleimer edge banding'
              },
              {
                id: 'p_oil', type: 'toggle', priceModel: 'fixed', price: 45, icon: 'i-sparkle',
                de: { title: 'Massivholzplatte feinschleifen & ölen', desc: 'Erstölung für Feuchtigkeitsschutz auf Echtholzplatten (Öl bauseits).' },
                en: { title: 'Sand & oil solid-wood worktop', desc: 'Initial protective oiling on solid wood tops.' },
                kw: 'massivholz ölen echtholz oil wood'
              }
            ]
          },
          {
            id: 'p_cuts',
            de: { label: 'Ausschnitte & Bohrungen' },
            en: { label: 'Cutouts & drill holes' },
            items: [
              {
                id: 'p_cut_sink', type: 'quantity', priceModel: 'perUnit', price: 45,
                unit: { de: 'Stk.', en: 'x' }, min: 1, max: 3, step: 1, icon: 'i-drop',
                de: { title: 'Spülenausschnitt inkl. Kantenversiegelung', desc: 'Exakter Ausschnitt nach Schablone plus wasserdichte Versiegelung der Schnittkante.' },
                en: { title: 'Sink cutout with moisture seal', desc: 'Template cutout plus waterproof edge sealing.' },
                kw: 'spülenausschnitt spüle ausschnitt sink cutout',
                subOptions: [
                  {
                    id: 'sinkMount', type: 'radio',
                    de: { label: 'Einbauart' },
                    en: { label: 'Mount type' },
                    options: [
                      { id: 'topmount', de: { label: 'Aufliegend (Standard)' }, en: { label: 'Top-mount (standard)' }, delta: 0 },
                      { id: 'flush', de: { label: 'Flächenbündig / Unterbau in Holz (+35 €)' }, en: { label: 'Flush / undermount in wood (+35 €)' }, delta: 35 }
                    ]
                  }
                ]
              },
              {
                id: 'p_cut_hob', type: 'quantity', priceModel: 'perUnit', price: 45,
                unit: { de: 'Stk.', en: 'x' }, min: 1, max: 2, step: 1, icon: 'i-fire',
                de: { title: 'Kochfeldausschnitt (Ceran / Induktion)', desc: 'Ausschnitt + Versiegelung + Dichtband (400V-Anschluss durch Elektriker).' },
                en: { title: 'Hob cutout (ceramic / induction)', desc: 'Cutout + edge seal + gasket (400V wiring by electrician).' },
                kw: 'kochfeldausschnitt kochfeld induktion ceran hob',
                subOptions: [
                  {
                    id: 'hobWidth', type: 'radio',
                    de: { label: 'Kochfeldbreite' },
                    en: { label: 'Hob width' },
                    options: [
                      { id: 'w60', de: { label: 'Standard 60 cm' }, en: { label: 'Standard 60 cm' }, delta: 0 },
                      { id: 'w80', de: { label: 'Breit 80–90 cm (+15 €)' }, en: { label: 'Wide 80–90 cm (+15 €)' }, delta: 15 }
                    ]
                  }
                ]
              },
              {
                id: 'p_cut_bora', type: 'quantity', priceModel: 'perUnit', price: 75,
                unit: { de: 'Stk.', en: 'x' }, min: 1, max: 2, step: 1, icon: 'i-fan',
                de: { title: 'Bora / Muldenlüfter-Ausschnitt', desc: 'Präzisionsausschnitt inkl. Schrank- & Rückwand-Ausschnitt für die Luftführung.' },
                en: { title: 'Bora / downdraft hob cutout', desc: 'Precision cutout incl. cabinet ducting clearance.' },
                kw: 'bora muldenlüfter kochfeldabzug downdraft'
              },
              {
                id: 'p_tap_hole', type: 'quantity', priceModel: 'perUnit', price: 30,
                unit: { de: 'Loch', en: 'hole' }, min: 1, max: 3, step: 1, icon: 'i-faucet',
                de: { title: '35 mm Hahnloch, Seifenspender oder Exzenter', desc: 'Saubere Bohrung in Arbeitsplatte, Edelstahl- oder vorgekörnter Granitspüle.' },
                en: { title: '35 mm tap, soap dispenser or pop-up hole', desc: 'Clean hole in worktop, stainless or pre-scored composite sink.' },
                kw: 'hahnloch 35mm seifenspender exzenter bohren faucet hole',
                subOptions: [
                  {
                    id: 'holeMat', type: 'radio',
                    de: { label: 'Untergrund' },
                    en: { label: 'Surface' },
                    options: [
                      { id: 'top', de: { label: 'Holz / Laminatplatte' }, en: { label: 'Wood / laminate' }, delta: 0 },
                      { id: 'sink', de: { label: 'Edelstahl / Blanco-Spüle (+10 €)' }, en: { label: 'Steel / composite sink (+10 €)' }, delta: 10 }
                    ]
                  }
                ]
              },
              {
                id: 'p_socket_pop', type: 'quantity', priceModel: 'perUnit', price: 35,
                unit: { de: 'Stk.', en: 'x' }, min: 1, max: 3, step: 1, icon: 'i-plug',
                de: { title: 'Versenkbare Steckdose / Kabeldurchlass (60–80 mm)', desc: 'Lochsägen-Ausschnitt & mechanisches Einsetzen (steckerfertig 230V).' },
                en: { title: 'Pop-up countertop socket / grommet (60–80 mm)', desc: 'Hole-saw cutout & mechanical fit (plug-in 230V).' },
                kw: 'steckdose versenkbar kabeldurchlass arbeitsplatte socket'
              }
            ]
          },
          {
            id: 'p_arch',
            de: { label: 'Sonderzuschnitte & Altbau-Anpassung' },
            en: { label: 'Special cuts & old-wall scribing' },
            items: [
              {
                id: 'p_window', type: 'toggle', priceModel: 'fixed', price: 85, icon: 'i-window',
                de: { title: 'Fensterbank-Einlauf', desc: 'Arbeitsplatte exakt in die Fensternische oder unter die Fensterbank einpassen.' },
                en: { title: 'Window-sill integration cut', desc: 'Fit countertop seamlessly into window bay or under sill.' },
                kw: 'fensterbank fensternische window sill',
                subOptions: [
                  {
                    id: 'style', type: 'radio',
                    de: { label: 'Lösung' },
                    en: { label: 'Style' },
                    options: [
                      { id: 'under', de: { label: 'Unter Fensterbank' }, en: { label: 'Under sill' }, delta: 0 },
                      { id: 'over', de: { label: 'Über Fensterbank (+10 €)' }, en: { label: 'Over sill (+10 €)' }, delta: 10 },
                      { id: 'bay', de: { label: 'Tief in Nische (+30 €)' }, en: { label: 'Deep into bay (+30 €)' }, delta: 30 }
                    ]
                  }
                ]
              },
              {
                id: 'p_notch', type: 'quantity', priceModel: 'perUnit', price: 55,
                unit: { de: 'Stk.', en: 'x' }, min: 1, max: 4, step: 1, icon: 'i-angle',
                de: { title: 'Ausklinkung (Rohrkasten, Vorsprung, Säule)', desc: 'Passgenaues Ausklinken an Heizungsrohren, Schächten oder Mauerpfeilern.' },
                en: { title: 'Notch cut (pipe box, pillar, recess)', desc: 'Custom notching around risers, pipe boxes or columns.' },
                kw: 'ausklinkung rohrkasten säule schacht notch'
              },
              {
                id: 'p_depth_cut', type: 'meter', priceModel: 'perMeter', price: 35,
                unit: { de: 'lfm', en: 'm' }, min: 1, max: 6, step: 0.5, icon: 'i-ruler',
                de: { title: 'Längsschnitt / an schiefe Altbauwand anreißen', desc: 'Tiefe einkürzen oder schrägen Wandverlauf über die volle Länge anpassen.' },
                en: { title: 'Lengthwise rip cut / uneven wall scribe', desc: 'Reduce worktop depth or scribe crooked wall along full length.' },
                kw: 'längsschnitt tiefe kürzen schiefe wand altbau rip cut'
              },
              {
                id: 'p_bar_overhang', type: 'toggle', priceModel: 'fixed', price: 45, icon: 'i-island',
                de: { title: 'Theken-Überstand & Stützfuß montieren', desc: 'Frühstückstheke abrunden/anpassen inkl. Wandkonsole oder Stützbein.' },
                en: { title: 'Breakfast bar overhang & support leg', desc: 'Fit seating overhang incl. wall bracket or support leg.' },
                kw: 'theke überstand frühstücksbar stützfuß bar'
              }
            ]
          }
        ]
      },

      /* ── AISLE 3: WASSER, SILIKON & RÜCKWAND ──────────────────── */
      {
        id: 'wasser',
        theme: 'trust',
        icon: 'i-drop',
        de: { label: 'Wasser, Silikon & Rückwand', sub: 'Zertifiziert · Dicht-Test' },
        en: { label: 'Water, silicone & backsplash', sub: 'Certified · Leak-tested' },
        groups: [
          {
            id: 'w_conn',
            de: { label: 'Zertifizierter Wasseranschluss (an Eckventile)' },
            en: { label: 'Certified water hookup (existing valves)' },
            items: [
              {
                id: 'w_sink', type: 'toggle', priceModel: 'fixed', price: 95, icon: 'i-faucet',
                de: { title: 'Spüle, Armatur & Siphon komplett', desc: 'Becken einsetzen, Armatur & Siphon dichtheitsgeprüft anschließen.' },
                en: { title: 'Sink, faucet & siphon complete', desc: 'Fit bowl, connect tap & trap with full leak test.' },
                kw: 'spüle armatur siphon boiler niederdruck wasser sink tap',
                subOptions: [
                  {
                    id: 'tapType', type: 'radio',
                    de: { label: 'Warmwasser-System' },
                    en: { label: 'Hot-water system' },
                    options: [
                      { id: 'high', de: { label: 'Standard (Hochdruck)' }, en: { label: 'Standard (high-pressure)' }, delta: 0 },
                      { id: 'boiler', de: { label: 'Niederdruck + 5L-Boiler (+35 €)' }, en: { label: 'Low-pressure + 5L boiler (+35 €)' }, delta: 35 }
                    ]
                  }
                ]
              },
              {
                id: 'w_tap', type: 'toggle', priceModel: 'fixed', price: 65, icon: 'i-faucet',
                de: { title: 'Nur Küchenarmatur tauschen', desc: 'Alte Mischbatterie raus, neue Armatur dichtheitsgeprüft montieren.' },
                en: { title: 'Replace kitchen faucet only', desc: 'Remove old mixer tap and fit new one with leak check.' },
                kw: 'armatur tauschen wasserhahn mischbatterie faucet',
                subOptions: [
                  {
                    id: 'tapKind', type: 'radio',
                    de: { label: 'Ausführung' },
                    en: { label: 'Tap style' },
                    options: [
                      { id: 'std', de: { label: 'Standard-Armatur' }, en: { label: 'Standard mixer' }, delta: 0 },
                      { id: 'pullout', de: { label: 'Ausziehbrause / Niederdruck (+15 €)' }, en: { label: 'Pull-out / low-pressure (+15 €)' }, delta: 15 }
                    ]
                  }
                ]
              },
              {
                id: 'w_boiler', type: 'toggle', priceModel: 'fixed', price: 75, icon: 'i-drop',
                de: { title: 'Untertischgerät / 5L-Boiler anschließen', desc: 'Montage im Spülenschrank an Kaltwasser-Eckventil, Niederdruck-Hahn & 230V-Steckdose.' },
                en: { title: 'Under-sink 5L water heater hookup', desc: 'Mount in sink cabinet to cold valve, low-pressure tap & 230V outlet.' },
                kw: 'boiler untertischgerät niederdruck warmwasser stiebel eltron'
              },
              {
                id: 'w_siphon', type: 'toggle', priceModel: 'fixed', price: 55, icon: 'i-faucet',
                de: { title: 'Siphon, Raumsparsiphon & Exzenter-Ablauf', desc: 'Geruchsverschluss & Dreh-Exzenter tauschen – inkl. Platzgewinn für Auszüge.' },
                en: { title: 'Siphon, space-saving trap & pop-up drain', desc: 'Swap trap & rotary waste for full sink-drawer clearance.' },
                kw: 'siphon raumsparsiphon geruchsverschluss exzenter ablauf trap'
              },
              {
                id: 'w_dish', type: 'toggle', priceModel: 'fixed', price: 85, icon: 'i-drop',
                de: { title: 'Geschirrspüler einbauen & anschließen', desc: 'Ausrichten, Zulauf/AquaStop, Abfluss, Möbelfront montieren & Probelauf.' },
                en: { title: 'Install & connect dishwasher', desc: 'Leveling, AquaStop intake, drain, door panel & leak test.' },
                kw: 'geschirrspüler spülmaschine aquastop vaglig våglig dishwasher',
                subOptions: [
                  {
                    id: 'dishFront', type: 'radio',
                    de: { label: 'Möbelfront' },
                    en: { label: 'Cabinet front' },
                    options: [
                      { id: 'single', de: { label: 'Vollintegriert (1 Front)' }, en: { label: 'Integrated (1 panel)' }, delta: 0 },
                      { id: 'vaglig', de: { label: 'IKEA VÅGLIG / Gleitscharnier (+35 €)' }, en: { label: 'IKEA VÅGLIG / slide hinge (+35 €)' }, delta: 35 },
                      { id: 'under', de: { label: 'Unterbau / ohne Front' }, en: { label: 'Under-counter / no panel' }, delta: 0 }
                    ]
                  }
                ]
              },
              {
                id: 'w_wash', type: 'toggle', priceModel: 'fixed', price: 65, icon: 'i-drop',
                de: { title: 'Waschmaschine / Waschtrockner anschließen', desc: 'Transportsicherung entfernen, Schläuche, Ausrichtung per Wasserwaage & Dicht-Test.' },
                en: { title: 'Washer / dryer hookup & leveling', desc: 'Remove transit bolts, connect hoses, level & leak-test.' },
                kw: 'waschmaschine waschtrockner zwischenbaurahmen washer',
                subOptions: [
                  {
                    id: 'stack', type: 'radio',
                    de: { label: 'Trockner-Zwischenbaurahmen?' },
                    en: { label: 'Dryer stacking kit?' },
                    options: [
                      { id: 'no', de: { label: 'Nein' }, en: { label: 'No' }, delta: 0 },
                      { id: 'yes', de: { label: 'Ja, Turm aufbauen (+35 €)' }, en: { label: 'Yes, stack dryer (+35 €)' }, delta: 35 }
                    ]
                  }
                ]
              },
              {
                id: 'w_filter', type: 'toggle', priceModel: 'fixed', price: 65, icon: 'i-shield',
                de: { title: 'Untertisch-Wasserfilter / Sprudel-System', desc: 'Brita, Grohe Blue oder Filterkartusche am Eckventil anschließen (230V steckerfertig).' },
                en: { title: 'Under-sink water filter / sparkling tap', desc: 'Connect Brita, Grohe Blue or cartridge system to existing valve.' },
                kw: 'wasserfilter brita grohe blue sprudel filter'
              },
              {
                id: 'w_valve_split', type: 'toggle', priceModel: 'fixed', price: 35, icon: 'i-swap',
                de: { title: 'Geräte-Y-Verteiler / Doppel-Abfluss nachrüsten', desc: 'Geschirrspüler und Waschmaschine sicher an einem Anschluss betreiben.' },
                en: { title: 'Dual appliance Y-splitter & twin drain', desc: 'Safely connect both dishwasher and washer to one outlet.' },
                kw: 'verteiler y-stück doppelanschluss eckventil abfluss'
              }
            ]
          },
          {
            id: 'w_finish',
            de: { label: 'Silikon, Wandabschluss & Nischenrückwand' },
            en: { label: 'Silicone, wall trim & backsplash' },
            items: [
              {
                id: 'w_wal', type: 'toggle', priceModel: 'fixed', price: 55, icon: 'i-wood',
                de: { title: 'Wandabschlussleisten (WAL)', desc: 'Sauber auf Gehrung schneiden, Eckstücke setzen & dicht montieren.' },
                en: { title: 'Worktop wall trim strips', desc: 'Mitred corners, end caps & clean flush fit.' },
                kw: 'wandabschlussleiste wal abschlussleiste'
              },
              {
                id: 'w_silicone', type: 'toggle', priceModel: 'fixed', price: 45, icon: 'i-bubble',
                de: { title: 'Sanitär-Silikonfuge (Arbeitsplatte / Spüle)', desc: 'Schimmelresistente, saubere Abschlussfuge gegen Feuchtigkeit.' },
                en: { title: 'Waterproof silicone sealing', desc: 'Mold-resistant clean bead along worktop and sink.' },
                kw: 'silikonfuge silikon verfugen abdichten silicone',
                subOptions: [
                  {
                    id: 'silScope', type: 'radio',
                    de: { label: 'Umfang' },
                    en: { label: 'Scope' },
                    options: [
                      { id: 'new', de: { label: 'Neue Fuge ziehen' }, en: { label: 'Fresh bead only' }, delta: 0 },
                      { id: 'renew', de: { label: 'Altes Silikon entfernen + neu (+25 €)' }, en: { label: 'Strip old + reseal (+25 €)' }, delta: 25 }
                    ]
                  }
                ]
              },
              {
                id: 'w_backsplash', type: 'meter', priceModel: 'perMeter', price: 45,
                unit: { de: 'lfm', en: 'm' }, min: 1, max: 6, step: 0.5, icon: 'i-wood',
                de: { title: 'Nischenrückwand / Spritzschutz montieren', desc: 'HPL-, Holz- oder Alu-Verbund-Rückwand zuschneiden, kleben & verfugen (kein Glasbohren).' },
                en: { title: 'Cut & mount kitchen backsplash', desc: 'HPL, wood or aluminum-composite panels cut, glued & sealed.' },
                kw: 'nischenrückwand spritzschutz rückwand alu verbund backsplash'
              },
              {
                id: 'w_backsplash_cut', type: 'quantity', priceModel: 'perUnit', price: 20,
                unit: { de: 'Stk.', en: 'x' }, min: 1, max: 10, step: 1, icon: 'i-plug',
                de: { title: 'Steckdosen-Ausschnitt in Rückwand (68 mm)', desc: 'Exakter Ausschnitt für Steckdosen & Schalter in der Nischenrückwand.' },
                en: { title: 'Socket cutout in backsplash (68 mm)', desc: 'Clean hole-saw cutout for wall outlets & switches.' },
                kw: 'steckdose ausschnitt rückwand 68mm lochsäge socket'
              }
            ]
          }
        ]
      },

      /* ── AISLE 4: SCHRÄNKE, GERÄTE & DIY ──────────────────────── */
      {
        id: 'diy',
        theme: 'trust',
        icon: 'i-ladder',
        de: { label: 'Schränke, Geräte & DIY', sub: 'Für Selbstaufbauer' },
        en: { label: 'Cabinets, appliances & DIY', sub: 'Self-builder finish' },
        groups: [
          {
            id: 'd_cabs',
            de: { label: 'Hängeschränke & Oberschrank-Systeme' },
            en: { label: 'Wall cabinets & upper units' },
            items: [
              {
                id: 'd_wallcab_std', type: 'quantity', priceModel: 'perUnit', price: 35,
                unit: { de: 'Schrank', en: 'cab' }, min: 1, max: 10, step: 1, icon: 'i-hook',
                de: { title: 'Standard-Hängeschrank (40–60 cm)', desc: 'Inkl. Leitungssucher-Scan, Laser-Ausrichtung & Marken-Dübel.' },
                en: { title: 'Standard wall cabinet (40–60 cm)', desc: 'Incl. stud/pipe scan, laser leveling & heavy-duty anchors.' },
                kw: 'hängeschrank oberschrank wandschrank cabinet',
                subOptions: [
                  {
                    id: 'wallType', type: 'radio',
                    de: { label: 'Wandtyp (Pauschale)' },
                    en: { label: 'Wall type (flat)' },
                    options: [
                      { id: 'beton', de: { label: 'Beton / Ziegel' }, en: { label: 'Concrete / brick' }, delta: 0 },
                      { id: 'rigips', de: { label: 'Rigips / Trockenbau (+15 €)' }, en: { label: 'Drywall (+15 €)' }, delta: 15 },
                      { id: 'altbau', de: { label: 'Altbau / Bröckelputz (+10 €)' }, en: { label: 'Old plaster (+10 €)' }, delta: 10 }
                    ]
                  }
                ]
              },
              {
                id: 'd_wallcab_wide', type: 'quantity', priceModel: 'perUnit', price: 45,
                unit: { de: 'Schrank', en: 'cab' }, min: 1, max: 8, step: 1, icon: 'i-hook',
                de: { title: 'Breiter Hängeschrank (80–100 cm) / Vitrine', desc: 'Schwere breite Oberschränke, Glastür-Vitrinen oder Hoch-Oberschränke.' },
                en: { title: 'Wide wall cabinet (80–100 cm) / glass unit', desc: 'Heavy wide uppers, glass display units or tall wall cabinets.' },
                kw: 'breiter hängeschrank vitrine 80cm 100cm wide cabinet',
                subOptions: [
                  {
                    id: 'wallType', type: 'radio',
                    de: { label: 'Wandtyp (Pauschale)' },
                    en: { label: 'Wall type (flat)' },
                    options: [
                      { id: 'beton', de: { label: 'Beton / Ziegel' }, en: { label: 'Concrete / brick' }, delta: 0 },
                      { id: 'rigips', de: { label: 'Rigips / Trockenbau (+15 €)' }, en: { label: 'Drywall (+15 €)' }, delta: 15 },
                      { id: 'altbau', de: { label: 'Altbau / Bröckelputz (+10 €)' }, en: { label: 'Old plaster (+10 €)' }, delta: 10 }
                    ]
                  }
                ]
              },
              {
                id: 'd_wallcab_flap', type: 'quantity', priceModel: 'perUnit', price: 50,
                unit: { de: 'Schrank', en: 'cab' }, min: 1, max: 6, step: 1, icon: 'i-door',
                de: { title: 'Klappenschrank / Faltlift-Beschlag', desc: 'IKEA UTRUSTA oder Blum Aventos Gasdruck-Beschlag montieren & Kraft justieren.' },
                en: { title: 'Lift-up / bi-fold flap cabinet', desc: 'Mount & tension-tune UTRUSTA or Blum Aventos lift hardware.' },
                kw: 'klappenschrank faltlift utrusta blum aventos klappe flap'
              },
              {
                id: 'd_rail', type: 'toggle', priceModel: 'fixed', price: 35, icon: 'i-hook',
                de: { title: 'Aufhängeschiene (IKEA METOD) montieren', desc: 'Schiene exakt ins Wasser setzen, kürzen & tragfähig verdübeln.' },
                en: { title: 'Mount IKEA METOD suspension rail', desc: 'Laser-level, cut to length & anchor securely.' },
                kw: 'aufhängeschiene metod schiene rail'
              }
            ]
          },
          {
            id: 'd_hood',
            de: { label: 'Dunstabzugshaube (230V · keine Kernbohrung)' },
            en: { label: 'Range hood (230V · no core drilling)' },
            items: [
              {
                id: 'd_hood_under', type: 'toggle', priceModel: 'fixed', price: 75, icon: 'i-fan',
                de: { title: 'Unterbauhaube montieren', desc: 'Sauber unter dem Oberschrank montiert & angeschlossen (230V).' },
                en: { title: 'Under-cabinet range hood', desc: 'Mounted cleanly beneath upper cabinet (230V plug-in).' },
                kw: 'unterbauhaube dunstabzug hood'
              },
              {
                id: 'd_hood_wall', type: 'toggle', priceModel: 'fixed', price: 95, icon: 'i-fan',
                de: { title: 'Wandhaube / Kopffreihaube inkl. Kamin', desc: 'Freihängende Wand- oder Schräghaube inkl. Kaminblende & Wandscan.' },
                en: { title: 'Wall / angled hood incl. chimney', desc: 'Wall-mounted chimney or angled hood with pipe scan.' },
                kw: 'wandhaube kopffreihaube schräghaube kamin dunstabzug wall hood',
                subOptions: [
                  {
                    id: 'hoodMode', type: 'radio',
                    de: { label: 'Betriebsart' },
                    en: { label: 'Vent mode' },
                    options: [
                      { id: 'recirc', de: { label: 'Umluft (Kohlefilter)' }, en: { label: 'Recirculating (carbon)' }, delta: 0 },
                      { id: 'exhaust', de: { label: 'Abluft an vorhandenen Schacht (+25 €)' }, en: { label: 'Duct to existing vent (+25 €)' }, delta: 25 }
                    ]
                  }
                ]
              },
              {
                id: 'd_hood_flat', type: 'toggle', priceModel: 'fixed', price: 95, icon: 'i-fan',
                de: { title: 'Flachschirmhaube / Lüfterbaustein', desc: 'Inkl. präzisem Ausschnitt im Gewürz-/Oberschrank & Kantenabdichtung.' },
                en: { title: 'Pull-out / integrated hood module', desc: 'Incl. precision cutout inside upper cabinet.' },
                kw: 'flachschirmhaube lüfterbaustein einbauhaube flat hood'
              },
              {
                id: 'd_hood_duct', type: 'toggle', priceModel: 'fixed', price: 45, icon: 'i-fan',
                de: { title: 'Abluft-Flachkanal / Flexrohr verlegen', desc: 'Anschluss an vorhandenen Wanddurchbruch (keine Mauer-Kernbohrung).' },
                en: { title: 'Route flat duct / flex hose to vent', desc: 'Connect to existing wall outlet (no masonry core drilling).' },
                kw: 'abluft flachkanal flexrohr kanal duct'
              }
            ]
          },
          {
            id: 'd_rest',
            de: { label: 'Einbaugeräte (230V), Fronten & Restarbeiten' },
            en: { label: 'Appliances (230V), fronts & finishing' },
            items: [
              {
                id: 'd_fridge', type: 'toggle', priceModel: 'fixed', price: 85, icon: 'i-fridge',
                de: { title: 'Einbau-Kühlschrank / Gefrierkombi einbauen', desc: 'Gerät ausrichten, Türanschlag prüfen & Möbelfront spaltfrei anpassen.' },
                en: { title: 'Install built-in fridge / freezer', desc: 'Level unit & align cabinet door flush.' },
                kw: 'einbaukühlschrank kühlschrank gefrierkombi schlepptür festtür fridge',
                subOptions: [
                  {
                    id: 'fridgeDoor', type: 'radio',
                    de: { label: 'Türtechnik' },
                    en: { label: 'Door hinge type' },
                    options: [
                      { id: 'slide', de: { label: 'Schlepptür (Standard)' }, en: { label: 'Sliding rail (standard)' }, delta: 0 },
                      { id: 'fixed', de: { label: 'Festtür / Flachscharnier (+15 €)' }, en: { label: 'Fixed door hinge (+15 €)' }, delta: 15 }
                    ]
                  }
                ]
              },
              {
                id: 'd_oven', type: 'toggle', priceModel: 'fixed', price: 55, icon: 'i-fire',
                de: { title: '230V-Backofen, Mikrowelle oder Wärmeschublade', desc: 'Mechanischer Einbau & steckerfertiger Anschluss (kein 400V-Starkstrom).' },
                en: { title: '230V oven, microwave or warming drawer', desc: 'Mechanical fit & 230V plug-in (no 400V hardwiring).' },
                kw: 'backofen mikrowelle wärmeschublade 230v oven'
              },
              {
                id: 'd_vaglig_only', type: 'toggle', priceModel: 'fixed', price: 65, icon: 'i-swap',
                de: { title: 'Fremd-Geschirrspüler-Front in IKEA METOD (VÅGLIG)', desc: 'Mehrteilige Fronten mit VÅGLIG-Schiene oder Gleitscharnier exakt montieren.' },
                en: { title: 'Third-party dishwasher front in IKEA METOD (VÅGLIG)', desc: 'Align multi-panel fronts with VÅGLIG rail or slide hinge.' },
                kw: 'vaglig våglig behjälplig fremdgeschirrspüler bosch siemens front'
              },
              {
                id: 'd_panels', type: 'toggle', priceModel: 'fixed', price: 85, icon: 'i-wood',
                de: { title: 'Passblenden, Deckseiten & Sockel fertigstellen', desc: 'Alle restlichen Blenden und Sockelleisten sauber auf Maß schneiden.' },
                en: { title: 'Cut & finish fillers, panels & plinths', desc: 'Trim and mount all remaining fillers and toe-kicks.' },
                kw: 'passblenden sockelleiste deckseiten finish plinth'
              },
              {
                id: 'd_led', type: 'toggle', priceModel: 'fixed', price: 45, icon: 'i-bulb',
                de: { title: 'Unterbau-LED / MITTLED Arbeitsplattenlicht (230V)', desc: 'Steckerfertige LED-Leisten, TRÅDFRI-Treiber & unsichtbare Kabelführung.' },
                en: { title: 'Under-cabinet LED / MITTLED lighting (230V)', desc: 'Plug-in LED bars, driver & clean concealed cabling.' },
                kw: 'unterbau led mittled tradfri licht beleuchtung led strip'
              },
              {
                id: 'd_fronts', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 12, step: 0.5, icon: 'i-sparkle',
                de: { title: 'Küchen-Makeover (Fronten & Griffe tauschen)', desc: 'Alte Fronten gegen neue tauschen, Griffe bohren & alles neu ausrichten.' },
                en: { title: 'Kitchen makeover (swap fronts & handles)', desc: 'Replace old doors/drawers, drill handles & realign.' },
                kw: 'fronten tauschen makeover griffe küchenfronten'
              },
              {
                id: 'd_tune', type: 'toggle', priceModel: 'fixed', price: 65, icon: 'i-tool',
                de: { title: 'Alle Küchentüren & Schubladen nachjustieren', desc: 'Fugenbild begradigen, Soft-Close & hängende Fronten komplett einstellen.' },
                en: { title: 'Full kitchen door & drawer tune-up', desc: 'Even out gaps, soft-close dampers & sagging fronts.' },
                kw: 'türen scharniere schubladen fugenbild justieren adjust'
              }
            ]
          }
        ]
      },

      /* ── AISLE 5: MÖBEL, BÜRO & GARTEN ────────────────────────── */
      {
        id: 'moebel',
        theme: 'accent',
        icon: 'i-sofa',
        de: { label: 'Möbel, Büro & Garten', sub: '95 € / Std.' },
        en: { label: 'Furniture, office & garden', sub: '95 € / hr' },
        groups: [
          {
            id: 'm_ikea_grp',
            de: { label: 'IKEA & Systemmöbel' },
            en: { label: 'IKEA & system furniture' },
            items: [
              {
                id: 'm_ikea', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 12, step: 0.5, icon: 'i-door',
                de: { title: 'PAX Kleiderschrank & Schiebetüren', desc: 'Korpusse (auch Stehend-Aufbau bei niedriger Decke), Schiebe-/Scharniertüren & Wandanker.' },
                en: { title: 'PAX wardrobe & sliding doors', desc: 'Frames (incl. upright build), sliding/hinged doors & wall anchoring.' },
                kw: 'ikea pax kleiderschrank schiebetüren stehend wardrobe',
                subOptions: [
                  {
                    id: 'upright', type: 'radio',
                    de: { label: 'Aufbauart' },
                    en: { label: 'Build type' },
                    options: [
                      { id: 'normal', de: { label: 'Standard' }, en: { label: 'Standard' }, delta: 0 },
                      { id: 'standing', de: { label: 'Stehend (Decke unter 2,45 m) (+25 €)' }, en: { label: 'Upright (low ceiling) (+25 €)' }, delta: 25 }
                    ]
                  }
                ]
              },
              {
                id: 'm_ikea_komplement', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 8, step: 0.5, icon: 'i-hanger',
                de: { title: 'KOMPLEMENT Innenausbau', desc: 'Schubladen, Netzdrahtkörbe, Hosenaufhängung, Glasböden & Kleiderstangen.' },
                en: { title: 'KOMPLEMENT interior build', desc: 'Drawers, mesh baskets, trouser hangers, glass shelves & rails.' },
                kw: 'komplement pax schubladen innenausbau'
              },
              {
                id: 'm_ikea_led', type: 'toggle', priceModel: 'fixed', price: 55, icon: 'i-bulb',
                de: { title: 'ÖVERSIDAN / MITTLED Schranklicht (230V)', desc: 'Steckerfertige IKEA-LED-Leisten, TRÅDFRI-Treiber & saubere Kabelführung.' },
                en: { title: 'ÖVERSIDAN / MITTLED lighting (230V)', desc: 'Plug-in IKEA LED strips, TRÅDFRI driver & clean cable routing.' },
                kw: 'översidan mittled tradfri led licht pax'
              },
              {
                id: 'm_ikea_besta', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 10, step: 0.5, icon: 'i-tv',
                de: { title: 'BESTÅ TV-Bank & Wandkombination', desc: 'Korpusse, Drucktüröffner, Soft-Close, Fronten ausrichten & Aufhängeschienen.' },
                en: { title: 'BESTÅ TV unit & wall combo', desc: 'Frames, push-openers, soft-close, aligned fronts & wall rails.' },
                kw: 'besta bestå tv bank lowboard hängeschrank'
              },
              {
                id: 'm_ikea_classics', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 10, step: 0.5, icon: 'i-box',
                de: { title: 'MALM, HEMNES, KALLAX & BILLY', desc: 'Kommoden, Bücherregale, Vitrinentüren, Schubladenschränke & Kippschutz.' },
                en: { title: 'MALM, HEMNES, KALLAX & BILLY', desc: 'Dressers, bookcases, glass doors, drawers & anti-tip anchor.' },
                kw: 'malm hemnes kallax billy alex kommode regal'
              },
              {
                id: 'm_ikea_platsa', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 10, step: 0.5, icon: 'i-door',
                de: { title: 'PLATSA, IVAR & SKYTTA Schiebetüren', desc: 'Modulare Stauraumsysteme für Dachschrägen, Flur, Abstellraum & Raumteiler.' },
                en: { title: 'PLATSA, IVAR & SKYTTA systems', desc: 'Modular storage for sloped ceilings, hallways & room dividers.' },
                kw: 'platsa ivar skytta dachschräge schiebetür'
              }
            ]
          },
          {
            id: 'm_living_grp',
            de: { label: 'Betten, Kinder- & Wohnzimmer' },
            en: { label: 'Beds, kids & living room' },
            items: [
              {
                id: 'm_beds', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 8, step: 0.5, icon: 'i-bed',
                de: { title: 'Boxspring- & Stauraumbett (Gasdruckfeder)', desc: 'Polster-, Holz- & Bettkastenbetten inkl. Lattenrost & Kopfteil-Fixierung.' },
                en: { title: 'Box-spring & storage bed (gas-lift)', desc: 'Upholstered, wood & lift-up beds incl. slatted base & headboard.' },
                kw: 'bett boxspring stauraumbett gasdruckfeder bettkasten bed'
              },
              {
                id: 'm_sliding_wardrobe', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 2, max: 12, step: 0.5, icon: 'i-door',
                de: { title: 'Schwebetüren- & Marken-Kleiderschrank', desc: 'XXXLutz, Segmüller, Höffner, Rauch & Nolte – inkl. Türdämpfer & Ausrichtung.' },
                en: { title: 'Sliding-door & branded wardrobe', desc: 'XXXLutz, Segmüller, Höffner, Rauch & Nolte – incl. dampers & alignment.' },
                kw: 'schwebetürenschrank kleiderschrank xxxlutz segmüller höffner rauch'
              },
              {
                id: 'm_kids', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 10, step: 0.5, icon: 'i-baby',
                de: { title: 'Kinderzimmer, Hochbett & Wickelkommode', desc: 'Etagen-, Haus- & Hochbetten, Babybetten, Wickelaufsatz & sichere Wandanker.' },
                en: { title: 'Kids room, loft bed & changing table', desc: 'Bunk/loft/house beds, cribs, changing units & wall safety anchors.' },
                kw: 'kinderzimmer hochbett etagenbett wickelkommode babybett kids'
              },
              {
                id: 'm_sofa', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-sofa',
                de: { title: 'Sofa, Wohnlandschaft & Schlafsofa', desc: 'Verbindungsbeschläge, Füße, Armlehnen, Bettfunktion & Auspacken.' },
                en: { title: 'Sofa, sectional & sleeper couch', desc: 'Connector brackets, legs, armrests & fold-out mechanisms.' },
                kw: 'sofa couch wohnlandschaft schlafsofa sessel'
              },
              {
                id: 'm_living_wall', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 10, step: 0.5, icon: 'i-box',
                de: { title: 'Wohnwand, Sideboard & Vitrine', desc: 'Home24, Westwing, OTTO, JYSK – inkl. Wandhängung, Glasböden & 230V-LED.' },
                en: { title: 'Living wall, sideboard & display cabinet', desc: 'Home24, Westwing, OTTO, JYSK – incl. wall mounting & plug-in LED.' },
                kw: 'wohnwand sideboard vitrine kommode home24 westwing otto jysk'
              },
              {
                id: 'm_dining', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-wood',
                de: { title: 'Esstisch (auch Auszug) & Stuhl-Set', desc: 'Massivholz-, Keramik- oder Ausziehtisch sauber nivelliert plus Stühle.' },
                en: { title: 'Dining table (extendable) & chair set', desc: 'Solid wood or extendable table leveled plus chair assembly.' },
                kw: 'esstisch ausziehtisch stühle esszimmer dining'
              }
            ]
          },
          {
            id: 'm_office_grp',
            de: { label: 'Büro, Homeoffice & Arbeitsplätze' },
            en: { label: 'Office, home office & workstations' },
            items: [
              {
                id: 'm_office', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 12, step: 0.5, icon: 'i-monitor',
                de: { title: 'Elektrischer Steh-Sitz-Schreibtisch', desc: 'FlexiSpot, Ergotopia, IKEA MITTZON/RODULF – Gestell, Motor-Reset & Ausrichtung.' },
                en: { title: 'Electric sit-stand desk', desc: 'FlexiSpot, Ergotopia, IKEA MITTZON/RODULF – frame, calibration & leveling.' },
                kw: 'schreibtisch steh sitz elektrisch flexispot ergotopia büro office desk'
              },
              {
                id: 'm_office_top', type: 'toggle', priceModel: 'fixed', price: 55, icon: 'i-ruler',
                de: { title: 'Fremd-Tischplatte & 80 mm Kabeldurchlass', desc: 'Baumarkt-/Küchenplatte exakt auf Gestell schrauben inkl. Lochbohrung für Kabeldose.' },
                en: { title: 'Custom desktop & 80 mm cable grommet', desc: 'Mount custom wood top onto frame incl. 80 mm cable hole cutout.' },
                kw: 'tischplatte kabeldurchlass bohrung 80mm grommet fremdplatte'
              },
              {
                id: 'm_office_cable', type: 'toggle', priceModel: 'fixed', price: 65, icon: 'i-plug',
                de: { title: 'Kabelmanagement & Untertisch-Wanne', desc: 'Kabelwanne, Steckdosenleiste unter Platte, Kabelschlauch & Netzteile unsichtbar verstaut.' },
                en: { title: 'Under-desk cable management', desc: 'Cable tray, power strip under desk, cable spine & hidden bricks.' },
                kw: 'kabelmanagement kabelwanne kabelkanal steckdosenleiste homeoffice'
              },
              {
                id: 'm_office_monitor', type: 'quantity', priceModel: 'perUnit', price: 35,
                unit: { de: 'Arm', en: 'arm' }, min: 1, max: 6, step: 1, icon: 'i-monitor',
                de: { title: 'Monitorarm (Einzel / Dual) & PC-Halter', desc: 'Tischklemme oder Durchtisch-Montage, Gasfeder-Einstellung & VESA-Ausrichtung.' },
                en: { title: 'Monitor arm (single/dual) & CPU mount', desc: 'Clamp or grommet mount, gas-spring tension & VESA alignment.' },
                kw: 'monitorarm bildschirm halterung vesa pc halterung'
              },
              {
                id: 'm_office_storage', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 12, step: 0.5, icon: 'i-folder',
                de: { title: 'Aktenschränke, Rollcontainer & Bürostühle', desc: 'Stahl-/Holz-Aktenschränke, Regalsysteme & ergonomische Drehstühle.' },
                en: { title: 'Filing cabinets, pedestals & office chairs', desc: 'Steel/wood cabinets, shelving units & ergonomic task chairs.' },
                kw: 'aktenschrank rollcontainer bürostuhl ergonomisch regal'
              },
              {
                id: 'm_office_boards', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 8, step: 0.5, icon: 'i-window',
                de: { title: 'Whiteboard, Akustik-Trennwand & Leinwand', desc: 'Glas-/Magnet-Whiteboards, Tisch-Trennwand oder Beamer-Leinwand sauber gedübelt.' },
                en: { title: 'Whiteboard, acoustic divider & screen', desc: 'Glass/magnetic whiteboards, desk dividers or projector screens.' },
                kw: 'whiteboard pinnwand trennwand akustik leinwand gewerbe'
              }
            ]
          },
          {
            id: 'm_garden_grp',
            de: { label: 'Garten, Gasgrill & Outdoor' },
            en: { label: 'Garden, gas grill & outdoor' },
            items: [
              {
                id: 'm_grill', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-fire',
                de: { title: 'Gasgrill & Outdoorküche (mechanischer Aufbau)', desc: 'Weber, Napoleon, Rösle, Burnhard – stabil montiert (ohne Hausgas-Installation).' },
                en: { title: 'Gas grill & outdoor kitchen (assembly)', desc: 'Weber, Napoleon, Rösle, Burnhard – mechanical build (no gas plumbing).' },
                kw: 'gasgrill grill weber napoleon rösle burnhard bbq outdoor'
              },
              {
                id: 'm_garden', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 8, step: 0.5, icon: 'i-sofa',
                de: { title: 'Terrassen-Lounge & Garten-Esstisch-Set', desc: 'Polyrattan-, Alu- & Teak-Lounges, Ausziehtische, Sonnenliegen & Kissenboxen.' },
                en: { title: 'Patio lounge & outdoor dining set', desc: 'Rattan, aluminum & teak lounges, tables, loungers & deck boxes.' },
                kw: 'gartenmöbel lounge terrasse polyrattan kissenbox tisch stühle'
              },
              {
                id: 'm_garden_shed', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 3, max: 16, step: 0.5, icon: 'i-house',
                de: { title: 'Gerätehaus & Metall-/Holzschuppen', desc: 'Biohort, Keter & Baumarkt-Gerätehäuser auf vorbereitetem Fundament aufbauen.' },
                en: { title: 'Garden shed (metal / resin / wood)', desc: 'Biohort, Keter & DIY sheds assembled on a prepared base.' },
                kw: 'gerätehaus gartenhaus schuppen biohort keter fahrradgarage'
              },
              {
                id: 'm_garden_pavilion', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 2, max: 12, step: 0.5, icon: 'i-house',
                de: { title: 'Pavillon & Alu-Pergola (inkl. Verschraubung)', desc: 'Lamellen-Pergola oder Gartenpavillon montieren & auf Terrasse/Fundament dübeln.' },
                en: { title: 'Gazebo & aluminum pergola', desc: 'Louvered pergola or gazebo assembly & terrace anchoring.' },
                kw: 'pavillon pergola lamellen überdachung garten'
              },
              {
                id: 'm_garden_beds', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-tree',
                de: { title: 'Hochbeete, Komposter & Gewächshaus', desc: 'Metall-/Holz-Hochbeete inkl. Wühlmausgitter & Noppenfolie sowie kleine Gewächshäuser.' },
                en: { title: 'Raised beds, composter & greenhouse', desc: 'Metal/wood raised beds with liner & small garden greenhouses.' },
                kw: 'hochbeet gewächshaus komposter pflanzkübel garten'
              },
              {
                id: 'm_garden_balcony', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-window',
                de: { title: 'Balkon-Sichtschutz, Klemmmarkise & Möbel', desc: 'Bohrfreie Klemmmarkise, Seitenmarkise, Sichtschutzmatten & Balkon-Klapptische.' },
                en: { title: 'Balcony privacy screen, clamp awning & set', desc: 'No-drill clamp awning, side screen, privacy panels & balcony sets.' },
                kw: 'balkon sichtschutz klemmmarkise seitenmarkise balkonmöbel'
              },
              {
                id: 'm_garden_play', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 8, step: 0.5, icon: 'i-shield',
                de: { title: 'Ampelschirm, Hollywoodschaukel & Trampolin', desc: 'Große Ampelschirme mit Plattenständer, Hollywoodschaukeln & Gartentrampoline.' },
                en: { title: 'Cantilever umbrella, porch swing & trampoline', desc: 'Large cantilever umbrellas, swings & backyard trampolines.' },
                kw: 'ampelschirm sonnenschirm hollywoodschaukel trampolin spielturm'
              }
            ]
          }
        ]
      },

      /* ── AISLE 6: WAND, BAD, REPARATUR & ABBAU ────────────────── */
      {
        id: 'wand',
        theme: 'ink',
        icon: 'i-tv',
        de: { label: 'Wand, Bad, Rep. & Abbau', sub: '75–95 € / Std.' },
        en: { label: 'Wall, bath, repair & removal', sub: '75–95 € / hr' },
        groups: [
          {
            id: 'b_wall',
            de: { label: 'TV, Akustikpaneele, Gardinen & Regale' },
            en: { label: 'TV, acoustic panels, curtains & shelves' },
            items: [
              {
                id: 'b_tv', type: 'quantity', priceModel: 'perUnit', price: 95,
                unit: { de: 'TV', en: 'TV' }, min: 1, max: 4, step: 1, icon: 'i-tv',
                de: { title: 'TV-Wandhalterung (starr / schwenkbar)', desc: 'Inkl. Wand-Scan, Laser-Ausrichtung & Marken-Dübel für Beton, Ziegel oder Rigips.' },
                en: { title: 'TV wall mount (fixed / full-motion)', desc: 'Incl. wall scan, laser leveling & heavy-duty anchors.' },
                kw: 'tv fernseher wandhalterung schwenkbar wall mount',
                subOptions: [
                  {
                    id: 'cable', type: 'radio',
                    de: { label: 'Kabelkanal?' },
                    en: { label: 'Cable channel?' },
                    options: [
                      { id: 'no', de: { label: 'Nein' }, en: { label: 'No' }, delta: 0 },
                      { id: 'yes', de: { label: 'Ja (+25 €)' }, en: { label: 'Yes (+25 €)' }, delta: 25 }
                    ]
                  }
                ]
              },
              {
                id: 'b_soundbar', type: 'toggle', priceModel: 'fixed', price: 45, icon: 'i-tv',
                de: { title: 'Soundbar-Halterung unter TV', desc: 'Sonos, Bose, Samsung – direkt an der Wand oder TV-Halterung ausgerichtet.' },
                en: { title: 'Soundbar mount below TV', desc: 'Sonos, Bose, Samsung – aligned on wall or TV bracket.' },
                kw: 'soundbar sonos bose heimkino halterung'
              },
              {
                id: 'b_acoustic', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 12, step: 0.5, icon: 'i-wood',
                de: { title: 'Akustik-Holzpaneele inkl. Ausschnitte', desc: 'Zuschnitt in Höhe/Breite, Montage mit Kleber oder Schrauben & Steckdosenausschnitte.' },
                en: { title: 'Acoustic wood panels & cutouts', desc: 'Cut to fit, glued or screwed incl. outlet cutouts.' },
                kw: 'akustik akustikpaneele akustikwand holzpaneele steckdose acoustic'
              },
              {
                id: 'b_curtain', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 8, step: 0.5, icon: 'i-window',
                de: { title: 'Gardinenstangen & Betondecken-Schienen', desc: 'Auch harte Betondecken (Bohrhammer mit Absaugung), Vorhangschienen & Seilsysteme.' },
                en: { title: 'Curtain rods & concrete ceiling rails', desc: 'Incl. hard concrete ceilings (dust-extracted hammer drill) & track rails.' },
                kw: 'gardinen gardinenstange betondecke schiene vorhang curtains'
              },
              {
                id: 'b_blinds', type: 'quantity', priceModel: 'perUnit', price: 35,
                unit: { de: 'Fenster', en: 'window' }, min: 1, max: 12, step: 1, icon: 'i-window',
                de: { title: 'Plissees, Rollos & Jalousien', desc: 'Geklemmt am Fensterflügel oder sauber in Laibung/Wand verschraubt.' },
                en: { title: 'Pleated shades, roller & Venetian blinds', desc: 'Clamp-on frame fit or clean reveal/wall mounting.' },
                kw: 'plissee rollo jalousie sonnenschutz fenster blinds'
              },
              {
                id: 'b_shelves', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 8, step: 0.5, icon: 'i-hook',
                de: { title: 'Wandregale, Spiegel & Galeriewand', desc: 'Schweberegale (LACK), schwere Wandspiegel, Bilderleisten & Garderobenhaken.' },
                en: { title: 'Wall shelves, mirrors & gallery wall', desc: 'Floating shelves, heavy mirrors, picture ledges & coat racks.' },
                kw: 'regale spiegel bilder galeriewand garderobe shelves'
              },
              {
                id: 'b_safety', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-baby',
                de: { title: 'Treppenschutzgitter & Möbel-Kippschutz', desc: 'Kindersichere Treppen-/Türgitter plus Wandverankerung für Kommoden & Schränke.' },
                en: { title: 'Baby safety gates & furniture anti-tip', desc: 'Stair/door safety gates plus wall anchoring for dressers & cabinets.' },
                kw: 'treppenschutzgitter kindersicherung kippschutz baby gitter safety'
              }
            ]
          },
          {
            id: 'b_bath_grp',
            de: { label: 'Badmöbel & Spiegelschränke' },
            en: { label: 'Bath furniture & mirror cabinets' },
            items: [
              {
                id: 'b_bath', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 10, step: 0.5, icon: 'i-bath',
                de: { title: 'Waschtischunterschrank & Badblock', desc: 'Hängend oder stehend (IKEA ÄNGSJÖN/HAVBÄCK, Pelipal, Baumarkt) inkl. Ausrichtung.' },
                en: { title: 'Vanity cabinet & bathroom unit', desc: 'Wall-hung or freestanding (IKEA, Pelipal, DIY) incl. leveling.' },
                kw: 'waschtisch unterschrank badblock badmöbel ikea ängsjön bath'
              },
              {
                id: 'b_bath_mirror', type: 'toggle', priceModel: 'fixed', price: 75, icon: 'i-mirror',
                de: { title: 'Spiegelschrank / Badspiegel (Fliesenbohrung)', desc: 'Rissfreies Bohren in Fliesen/Fugen, exakt ausgerichtet (ohne 230V-Festverdrahtung).' },
                en: { title: 'Mirror cabinet / bath mirror (tile drill)', desc: 'Crack-free tile/grout drilling, leveled (no hardwired electrical).' },
                kw: 'spiegelschrank badspiegel fliesen bohren mirror'
              },
              {
                id: 'b_bath_tall', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-door',
                de: { title: 'Bad-Hochschrank & Waschmaschinen-Umbau', desc: 'Hängende Hoch-/Midischränke & Überbauschränke über Waschmaschine oder WC.' },
                en: { title: 'Tall bath cabinet & washer tower unit', desc: 'Wall-mounted tall/midi cabinets & over-washer storage units.' },
                kw: 'hochschrank midischrank waschmaschinen umbauschrank bad'
              },
              {
                id: 'b_bath_siphon', type: 'toggle', priceModel: 'fixed', price: 55, icon: 'i-faucet',
                de: { title: 'Raumsparsiphon & Ablaufgarnitur (zertifiziert)', desc: 'Damit die obere Schublade sauber schließt – inkl. Dichtheitstest.' },
                en: { title: 'Space-saving siphon & drain kit (certified)', desc: 'Clears the top vanity drawer – incl. leak test.' },
                kw: 'raumsparsiphon siphon ablauf waschbecken wasser'
              },
              {
                id: 'b_bath_tap', type: 'toggle', priceModel: 'fixed', price: 65, icon: 'i-drop',
                de: { title: 'Waschtischarmatur anschließen & Silikonfuge', desc: 'Neue Mischbatterie am vorhandenen Eckventil anschließen & Waschbecken sauber verfugen.' },
                en: { title: 'Basin faucet hookup & silicone seal', desc: 'Connect new mixer tap to existing valves & waterproof silicone bead.' },
                kw: 'waschtischarmatur armatur silikon bad wasserhahn'
              },
              {
                id: 'b_bath_nodrill', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 4, step: 0.5, icon: 'i-hook',
                de: { title: 'Kleben statt Bohren, Accessoires & WC-Sitz', desc: 'Mietfreundliche Handtuchhalter, Duschregale, Duschvorhangstange & Soft-Close WC-Sitz.' },
                en: { title: 'No-drill accessories & toilet seat', desc: 'Renter-friendly glued towel bars, shower caddies, rods & toilet seat.' },
                kw: 'kleben statt bohren mietwohnung handtuchhalter duschstange wc sitz'
              }
            ]
          },
          {
            id: 'b_repair_grp',
            de: { label: 'Reparatur & Nachjustierung (75 € / Std.)' },
            en: { label: 'Repair & adjustment (75 € / hr)' },
            items: [
              {
                id: 'b_repair', type: 'hour', priceModel: 'perHour', price: 75,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 8, step: 0.5, icon: 'i-tool',
                de: { title: 'Scharnier-Rettung (ausgerissenes Topfband)', desc: 'Ausgebrochene Schrankwände dauerhaft mit Edelstahl-Reparaturplatte verstärken.' },
                en: { title: 'Hinge rescue (ripped-out cup hinge)', desc: 'Reinforce torn chipboard permanently with steel repair plates.' },
                kw: 'scharnier ausgerissen topfband reparaturplatte reparatur hinge'
              },
              {
                id: 'b_rep_doors', type: 'hour', priceModel: 'perHour', price: 75,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-door',
                de: { title: 'PAX- & Küchentüren ausrichten', desc: 'Hängende, schiefe oder schleifende Fronten exakt nachstellen.' },
                en: { title: 'Align PAX & kitchen doors', desc: 'Adjust sagging, crooked or rubbing cabinet fronts.' },
                kw: 'türen ausrichten einstellen hängend pax küche'
              },
              {
                id: 'b_rep_drawers', type: 'hour', priceModel: 'perHour', price: 75,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-box',
                de: { title: 'Schubladenschienen & Auszüge tauschen', desc: 'Klemmende oder durchhängende Schubladen & Vollauszüge reparieren oder ersetzen.' },
                en: { title: 'Replace drawer runners & slides', desc: 'Fix or swap stuck, sagging or broken drawer slides.' },
                kw: 'schublade schubladenschiene auszug klemmt drawer slide'
              },
              {
                id: 'b_rep_handles', type: 'hour', priceModel: 'perHour', price: 75,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-sparkle',
                de: { title: 'Griffe- & Knöpfe-Update (inkl. Bohrschablone)', desc: 'Neue Möbel- oder Küchengriffe millimeterexakt bohren & wechseln.' },
                en: { title: 'Handle & knob refresh (with jig)', desc: 'Drill & swap kitchen or furniture handles evenly.' },
                kw: 'griffe knöpfe update bohren schablone handles'
              },
              {
                id: 'b_rep_wobble', type: 'hour', priceModel: 'perHour', price: 75,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-screw',
                de: { title: 'Wackelnde Betten, Stühle & Schränke fixen', desc: 'Knarrgeräusche beseitigen, Rückwände stabilisieren & Winkelverstärkungen setzen.' },
                en: { title: 'Stabilize wobbly beds, chairs & frames', desc: 'Stop squeaks, reinforce back panels & add structural brackets.' },
                kw: 'wackelt knarrt bett stuhl schrank stabilisieren'
              },
              {
                id: 'b_rep_sliding', type: 'hour', priceModel: 'perHour', price: 75,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-swap',
                de: { title: 'Schiebetüren justieren & Soft-Close nachrüsten', desc: 'Entgleiste Schwebetüren einhängen, Laufrollen prüfen & Dämpfer nachrüsten.' },
                en: { title: 'Sliding door tune-up & soft-close retrofit', desc: 'Re-track sliding doors, check rollers & retrofit soft-close dampers.' },
                kw: 'schiebetür schwebetür softclose dämpfer nachrüsten'
              }
            ]
          },
          {
            id: 'b_disassemble_grp',
            de: { label: 'Möbel- & Küchen-Demontage (85 € / Std. · ohne Transport)' },
            en: { label: 'Furniture & kitchen disassembly (85 € / hr · no transport)' },
            items: [
              {
                id: 'b_disassemble', type: 'hour', priceModel: 'perHour', price: 85,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 12, step: 0.5, icon: 'i-box',
                de: { title: 'Allgemeine Möbel-Demontage (ohne Transport)', desc: 'Schonender Abbau für Umzug oder Kleinanzeigen – Schrauben sauber im Beutel beschriftet.' },
                en: { title: 'General furniture disassembly (no transport)', desc: 'Careful teardown for moves or resale – hardware bagged & labeled.' },
                kw: 'demontage abbau umzug kleinanzeigen ohne transport disassembly'
              },
              {
                id: 'b_dis_pax', type: 'hour', priceModel: 'perHour', price: 85,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 10, step: 0.5, icon: 'i-door',
                de: { title: 'PAX & Kleiderschrank-Abbau (umzugsfertig)', desc: 'Türen, Korpusse & Rückwand schonend trennen – Teile & Beschläge klar markiert.' },
                en: { title: 'PAX & wardrobe teardown (move-ready)', desc: 'Gentle separation of doors, frames & back panel with labeled parts.' },
                kw: 'pax abbau kleiderschrank demontage umzug'
              },
              {
                id: 'b_dis_kitchen', type: 'hour', priceModel: 'perHour', price: 85,
                unit: { de: 'Std.', en: 'hr' }, min: 2, max: 14, step: 0.5, icon: 'i-kitchen',
                de: { title: 'Küchen-Demontage (inkl. Wasser abklemmen)', desc: 'Schränke, Platte & Spüle abbauen (ohne 400V-Starkstrom & ohne Abtransport).' },
                en: { title: 'Kitchen disassembly (incl. water disconnect)', desc: 'Remove cabinets, worktop & sink (no 400V electrical, no haul-away).' },
                kw: 'küche abbau küchendemontage auszug altküche'
              },
              {
                id: 'b_dis_bed_office', type: 'hour', priceModel: 'perHour', price: 85,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 8, step: 0.5, icon: 'i-bed',
                de: { title: 'Betten-, Wohnwand- & Büro-Abbau', desc: 'Boxspring-, Hochbetten, Steh-Sitz-Tische & Regale für Umzug oder Sperrmüll zerlegen.' },
                en: { title: 'Bed, living wall & office teardown', desc: 'Disassemble beds, electric desks & wall units for moving or bulky waste.' },
                kw: 'bett abbau büro sperrmüll wohnwand demontage'
              },
              {
                id: 'b_dis_wall', type: 'hour', priceModel: 'perHour', price: 85,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-hook',
                de: { title: 'Wandhalterungen, Gardinen & Regale abbauen', desc: 'TV-Halter, Hängeschränke, Gardinenstangen & Spiegel bei Wohnungsübergabe demontieren.' },
                en: { title: 'Remove wall mounts, curtains & shelves', desc: 'Take down TV mounts, wall cabinets, curtain rods & mirrors for handover.' },
                kw: 'wandhalterung abbau wohnungsübergabe auszug regale gardinen'
              }
            ]
          }
        ]
      }
    ]
  };

  /* ═══════════════════════════════════════════════════════════════
     01.04 · QUICK-START PRESETS
     ═══════════════════════════════════════════════════════════════ */
  App.PRESETS = {
    worktop_swap: {
      aisle: 'platte',
      items: {
        p_remove: { qty: 1, subOptions: { shape: 'straight' } },
        p_new: { qty: 1, subOptions: { material: 'laminate' } },
        p_cut_sink: { qty: 1, subOptions: { sinkMount: 'topmount' } },
        p_cut_hob: { qty: 1, subOptions: { hobWidth: 'w60' } },
        w_silicone: { qty: 1, subOptions: { silScope: 'new' } }
      }
    },
    diy_finish: {
      aisle: 'diy',
      items: {
        d_wallcab_std: { qty: 3, subOptions: { wallType: 'beton' } },
        d_hood_wall: { qty: 1, subOptions: { hoodMode: 'recirc' } },
        w_sink: { qty: 1, subOptions: { tapType: 'high' } },
        w_dish: { qty: 1, subOptions: { dishFront: 'single' } }
      }
    },
    kitchen_3m: {
      aisle: 'kueche',
      items: {
        k_new: { qty: 3, subOptions: { shape: 'line', cabState: 'flatpack' } },
        p_cut_sink: { qty: 1, subOptions: { sinkMount: 'topmount' } },
        p_cut_hob: { qty: 1, subOptions: { hobWidth: 'w60' } },
        w_sink: { qty: 1, subOptions: { tapType: 'high' } },
        w_dish: { qty: 1, subOptions: { dishFront: 'single' } }
      }
    },
    move_in: {
      aisle: 'moebel',
      items: {
        m_ikea: { qty: 3, subOptions: { upright: 'normal' } },
        m_beds: { qty: 2, subOptions: {} },
        b_tv: { qty: 1, subOptions: { cable: 'no' } }
      }
    },
    wall_bath: {
      aisle: 'wand',
      items: {
        b_acoustic: { qty: 2, subOptions: {} },
        b_bath: { qty: 2, subOptions: {} }
      }
    }
  };

})(window);