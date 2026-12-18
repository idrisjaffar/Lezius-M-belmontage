/* =====================================================================
   01 · CONFIG, FULL BILINGUAL I18N (DE/EN), CATALOG SCHEMA, PRESETS
        & PORTFOLIO GALLERY DATA
   Shared namespace: window.RaphisApp
   Load order:       1 of 4 (must load before 02-utils, 03-configurator, 04-sections)
   ===================================================================== */
(function (window) {
  'use strict';

  var App = window.RaphisApp = window.RaphisApp || {};

  /* ═══════════════════════════════════════════════════════════════
     01.01 · CORE CONFIGURATION (Single Source of Truth)
     ═══════════════════════════════════════════════════════════════ */
  App.CONFIG = {
    siteUrl: 'https://raphis-moebelmontage.de/',
    phoneIntl: '491608194018',
    phoneDisplay: '+49 160 8194018',
    email: 'r.lezius@gmail.com',
    themeKey: 'raphis-theme',
    langKey: 'raphis-lang',
    basketKey: 'raphis-basket-v7',
    navOffset: 80,
    profiles: {
      myhammer: 'https://www.my-hammer.de/auftragnehmer/raphael-lezius',
      check24: 'https://handwerk.check24.de/craftsmen/cs/profile/sp_JQWAr'
    },
    hours: {
      timeZone: 'Europe/Berlin',
      days: [1, 2, 3, 4, 5],
      openHour: 18,
      closeHour: 20
    }
  };

  /* ═══════════════════════════════════════════════════════════════
     01.02 · COMPLETE INTERNATIONALIZATION (DE / EN)
     Note: Icons sit outside data-i18n spans in index.html so switching
           languages preserves SVG icons without duplicating markup.
     ═══════════════════════════════════════════════════════════════ */
  App.I18N = {
    de: {
      /* Accessibility & Navigation */
      'a11y.skip': 'Zum Hauptinhalt springen',
      'nav.services': 'Leistungen',
      'nav.allServices': 'Alle 12 Leistungen',
      'nav.calc': 'Festpreis',
      'nav.coverage': 'Gebiet',
      'nav.gallery': 'Projekte',
      'nav.reviews': 'Bewertungen',
      'nav.standard': 'Standard',
      'nav.process': 'Ablauf',
      'nav.faq': 'FAQ',
      'nav.legal': 'Rechtliches',
      'nav.cta': 'Festpreis',
      'nav.ctaLong': 'Festpreis berechnen',
      'bar.call': 'Anrufen',
      'bar.book': 'Angebot',

      /* Hero */
      'hero.badge': 'Augsburg · Umland · München',
      'hero.badgeSlot': 'Termine frei',
      'hero.h1': 'Küchen &amp; Möbel.<br />Sauber <span class="accent-word">aufgebaut</span>.',
      'hero.lead': 'Sie bestellen – ich kümmere mich um den Aufbau. Verlässliche Küchen-, Arbeitsplatten- und Möbelmontage zum klaren Festpreis, direkt von mir persönlich.',
      'hero.cta1': 'Auftragsbon zusammenstellen',
      'hero.cta2': 'Plan per WhatsApp senden',
      'hero.quickLink': 'Oder in 30 Sek. zur Schnellanfrage',
      'hero.proof1': '0 € Anfahrt in Augsburg',
      'hero.proofWater': 'Zertifizierter Wasseranschluss',
      'hero.proof2': 'Bargeldlos (Rechnung, Karte, PayPal)',
      'hero.proof3': '20 % Steuerbonus (§ 35a EStG)',
      'hero.chatSub': 'Persönlicher Kontakt · Kein Callcenter',
      'hero.msgIn': 'Hi Raphael, nächste Woche kommen unsere neue IKEA-Küche und ein PAX-Schrank in Augsburg. Hast du da noch Zeit?',
      'hero.msgFile': 'kuechenplan_foto.jpg',
      'hero.msgOut': 'Hi! Klar, danke fürs Foto – ich rechne es kurz durch und schicke dir heute noch den Festpreis. Donnerstag passt super.',
      'hero.f1': 'Plan / Foto senden',
      'hero.f2': 'Festpreis fix',
      'hero.f3': 'Fertig montiert',
      'hero.r1k': 'Küche',
      'hero.r1s': 'Festpreis-Meter',
      'hero.r2k': 'Möbel &amp; PAX',
      'hero.r2s': 'IKEA, OTTO, JYSK',
      'hero.r3k': 'Wasser',
      'hero.r3v': 'Zertifiziert',
      'hero.r3s': 'Inkl. Dicht-Test',

      /* Founder */
      'founder.name': 'Raphael · Gründer &amp; Monteur',
      'founder.role': 'Augsburg &amp; München',
      'founder.text': 'Ein Ansprechpartner von der ersten Nachricht bis zur Übergabe. Kein Callcenter, keine Subunternehmer – ich montiere persönlich vor Ort und Sie wissen genau, wer vor Ihrer Tür steht.',
      'founder.p1': 'Profi-Werkzeug &amp; Dübel dabei',
      'founder.p2': '0 € Vorkasse',
      'founder.p3': 'Bargeldlos auf Rechnung',
      'founder.badge': '1:1 · direkt',
      'founder.btn': 'Direkt schreiben',

      /* Services Grid */
      'svc.eyebrow': 'Leistungen',
      'svc.title': 'Was ich für Sie montiere – komplett oder einzeln',
      'svc.lead': 'Vom kompletten Küchenaufbau nach Metern über Sonderzuschnitte bis zu einzelnen Restarbeiten für Selbstaufbauer. Tippen Sie auf einen Bereich, um direkt zu den passenden Optionen &amp; Preisen zu springen.',
      'filter.all': 'Alle',
      'filter.kueche': 'Küche, Platte &amp; Wasser',
      'filter.moebel': 'Möbel &amp; PAX',
      'filter.wand': 'Wand &amp; Bad',
      'filter.service': 'Reparatur &amp; Abbau',
      'filter.gewerbe': 'Büro &amp; Garten',
      'svc.badgeMeter': 'Meterpreis',
      'svc.badgeNewUsed': 'Neu &amp; Gebraucht',
      'svc.badgeSwap': 'Alt → Neu',
      'svc.badgeWater': 'Wasser zertifiziert',
      'svc.badgeDiy': 'Für Selbstaufbauer',
      'svc.badgeModular': 'Ohne Pflichtpaket',
      'svc.badgeFlex': 'Privat &amp; Objekt',
      'svc.tag.moebel': 'Möbel',
      'svc.tag.wand': 'Wand &amp; Bohren',
      'svc.tag.bad': 'Bad &amp; Wasser',
      'svc.tag.service': 'Kleinauftrag',
      'svc.tag.abbau': 'Nur Abbau',
      'svc.tag.gewerbe': 'Büro &amp; Gewerbe',
      'svc.tag.aussen': 'Garten &amp; Balkon',
      'svc.from': 'ab',
      'svc.min1h': 'ab 1 Std.',
      'svc.openOpt': 'Optionen wählen',

      'svc1.title': 'Komplette Küchenmontage',
      'svc1.text': 'Einbauküchen von IKEA METOD, Nobilia, Nolte, Pino oder gebrauchte Kleinanzeigen-Küchen – transparent pro laufendem Meter berechnet statt offenem Stundenlohn.',
      'svc1.c1': 'Korpusse, Fronten, Griffe &amp; Sockel',
      'svc1.c2': 'Insel, Hochschränke &amp; LeMans-Ecken',
      'svc1.c3': 'Wasser, Geräte &amp; Zuschnitte kombinierbar',
      'svc1.c4': 'Kein 400V-Starkstromanschluss',
      'svc1.dur': 'ab 1 Laufmeter',

      'svc2.title': 'Arbeitsplatten-Tausch &amp; Sonderzuschnitte',
      'svc2.text': 'Alte Platte raus, neue Laminat- oder Massivholzplatte rein: Fensterbank-Einlauf, Rohrkasten-Ausklinkung, Eckverbindung, Bora &amp; 35 mm Hahnloch.',
      'svc2.p1': 'Fensterbank / Rohrkasten',
      'svc2.p2': 'Spüle, Kochfeld &amp; Bora',
      'svc2.p3': 'Kein Stein/Granit',

      'svc3.title': 'Wasser, Silikon &amp; Nischenrückwand',
      'svc3.text': 'Dichtheitsgeprüfter Anschluss für Spüle, Armatur, Niederdruck-Boiler, Siphon, Geschirrspüler &amp; Waschmaschine plus Silikonfugen &amp; Rückwände.',
      'svc3.p1': 'Spüle, Boiler &amp; GS',
      'svc3.p2': 'Silikon &amp; Wandleiste',
      'svc3.p3': 'Rückwand + Steckdose',

      'svc4.title': 'Hängeschränke, Dunstabzug, Geräte &amp; Finish',
      'svc4.text': 'Unterschränke schon selbst aufgebaut? Wählen Sie gezielt nur die kniffligen Restarbeiten – nach Schrankbreite, Wandtyp, Haube &amp; Einbaugerät.',
      'svc4.c1': 'Hängeschränke 40–100 cm &amp; Klappenschränke',
      'svc4.c2': 'Dunstabzugshaube (Umluft / Abluft-Kanal)',
      'svc4.c3': 'Kühlschrank (Fest-/Schlepptür) &amp; VÅGLIG-GS',
      'svc4.c4': 'Griffe bohren, Passblenden &amp; 230V-LED',
      'svc4.dur': 'Nur was noch fehlt',

      'svc5.title': 'IKEA &amp; Systemmöbel',
      'svc5.text': 'PAX-Kleiderschränke inkl. Schiebetüren, KOMPLEMENT-Innenausbau &amp; Stehend-Aufbau, BESTÅ, MALM, PLATSA, HEMNES &amp; KALLAX.',
      'svc5.p1': 'PAX &amp; Schiebetüren',
      'svc5.p2': 'ÖVERSIDAN LED',
      'svc5.p3': 'Wandanker inkl.',

      'svc6.title': 'Betten, Kinder- &amp; Wohnzimmer',
      'svc6.text': 'Boxspring- &amp; Stauraumbetten (Gasdruckfeder), Schwebetürenschränke, Hochbetten, Sofas &amp; Wohnwände von XXXLutz, Segmüller, Höffner &amp; Home24.',
      'svc6.p1': 'Boxspring &amp; Bettkasten',
      'svc6.p2': 'Wohnwand &amp; Sofa',
      'svc6.p3': 'Alle Möbelhäuser',

      'svc7.title': 'TV, Akustikpaneele, Gardinen &amp; Regale',
      'svc7.text': 'Schwenkbare TV-Halterungen, Akustik-Holzpaneele inkl. Steckdosenausschnitt, Betondecken-Gardinen, Plissees, Spiegel &amp; Treppenschutzgitter.',
      'svc7.p1': 'Akustikpaneele',
      'svc7.p2': 'TV &amp; Soundbar',
      'svc7.p3': 'Kippschutz &amp; Gitter',

      'svc8.title': 'Badmöbel &amp; Spiegelschränke',
      'svc8.text': 'Waschtischunterschränke, Hochschränke, Spiegelschränke und Raumsparsiphons – sauber gebohrt in Fliesen oder bohrfrei geklebt für Mietwohnungen.',
      'svc8.p1': 'Waschtisch &amp; Spiegel',
      'svc8.p2': 'Kleben statt Bohren',
      'svc8.p3': 'Raumsparsiphon',

      'svc9.title': 'Reparatur &amp; Nachjustierung',
      'svc9.text': 'Hängende PAX- oder Küchentüren einstellen, ausgerissene Topfbänder mit Metall-Reparaturplatte retten, Schubladenschienen &amp; wackelnde Betten fixen.',
      'svc9.p1': 'Scharnier-Rettung',
      'svc9.p2': 'Türen ausrichten',
      'svc9.p3': 'Griffe-Update',

      'svc10.title': 'Möbel- &amp; Küchen-Demontage',
      'svc10.text': 'Schonender Abbau vor Ort für Umzug, Kleinanzeigen-Verkauf oder Sperrmüll-Vorbereitung – alle Schrauben sauber sortiert &amp; beschriftet.',
      'svc10.p1': 'Ohne Transport',
      'svc10.p2': 'Schrauben beschriftet',
      'svc10.p3': 'Küche &amp; PAX',

      'svc11.title': 'Büro, Homeoffice &amp; Arbeitsplätze',
      'svc11.text': 'Elektrische Steh-Sitz-Schreibtische (auch mit Fremd-Tischplatte), Monitorarme, sauberes Kabelmanagement, Kabeldurchlass &amp; Aktenschränke.',
      'svc11.c1': 'Elektrische Steh-Sitz-Tische',
      'svc11.c2': 'Kabelwannen &amp; Monitorarme',
      'svc11.c3': 'Aktenschränke &amp; Whiteboards',
      'svc11.c4': 'Auch abends oder samstags möglich',

      'svc12.title': 'Garten, Gasgrill &amp; Outdoor',
      'svc12.text': 'Weber/Napoleon Gasgrills, Terrassen-Lounges, Gerätehäuser, Pavillons, Hochbeete, Balkon-Sichtschutz und Ampelschirme – stabil aufgebaut.',
      'svc12.p1': 'Gasgrill-Aufbau',
      'svc12.p2': 'Gerätehäuser &amp; Pavillon',
      'svc12.p3': 'Lounge &amp; Hochbeet',

      'svc.certTitle': 'Zertifizierter Wasseranschluss mit Dichtheitstest',
      'svc.certText': 'Anschluss von Spülen, Armaturen, Niederdruck-Boilern, Siphons, Geschirrspülern und Waschmaschinen an vorhandene Eckventile – fachgerecht, dichtheitsgeprüft und auch einzeln für Selbstaufbauer buchbar.',
      'svc.limitTitle': 'Klare Grenzen: Kein Starkstrom, kein Stein, kein Transport',
      'svc.limitText': 'Steckerfertige 230V-Geräte schließe ich an. 400V-Starkstrom (Herd/Backofen), Gasleitungen, Granit-/Steinplatten, Kernbohrungen sowie Möbeltransporte bleiben beim jeweiligen Fachbetrieb.',
      'svc.customTitle': 'Kombination aus mehreren Räumen oder Spezialwunsch?',
      'svc.customText': 'Schicken Sie kurz ein Foto, den IKEA-Plan oder Ihren Warenkorb per WhatsApp – Sie bekommen schnell einen fairen Festpreis.',
      'svc.customWa': 'Foto per WhatsApp senden',
      'svc.customBtn': 'Unten selbst zusammenstellen',

      /* Configurator & Receipt (plain labels where icons live outside data-i18n) */
      'mk.eyebrow': 'Auftragsrechner · Einkaufsliste',
      'mk.title': 'Wählen Sie nur das, was Sie wirklich brauchen',
      'mk.lead': 'Wie im Supermarkt: Nichts ist vorgegeben. Öffnen Sie nur die Schubladen, die zu Ihrem Projekt passen, haken Sie einzelne Aufgaben ab und senden Sie Ihren Auftragsbon direkt per WhatsApp.',
      'mk.searchPh': 'Aufgabe sofort finden … (z. B. Fensterbank, Hahnloch, Bora, VÅGLIG, Akustik, PAX, Boiler)',
      'mk.presetLbl': 'Schnellstart:',
      'mk.pre1': 'Arbeitsplatte Alt → Neu',
      'mk.pre2': 'Selbstaufbauer-Finish',
      'mk.pre3': 'Küche 3 m + Wasser',
      'mk.pre4': 'Einzug: PAX + Bett + TV',
      'mk.pre5': 'Akustikwand + Bad',
      'mk.flTitle': 'IKEA-Plan, Küchenzeichnung oder Fotos schon fertig?',
      'mk.flText': 'Sie müssen nicht jedes Einzelteil anklicken – schicken Sie den Plan direkt per WhatsApp für Ihren schnellen Festpreis.',
      'mk.flBtn': 'Plan senden',
      'mk.aisleLbl': '01 · Bereich wählen (frei kombinierbar)',
      'mk.a.kueche': 'Küche komplett',
      'mk.a.platte': 'Arbeitsplatte &amp; Zuschnitt',
      'mk.as.platte': 'Alt → Neu · Sonderform',
      'mk.a.wasser': 'Wasser, Silikon &amp; Wand',
      'mk.as.wasser': 'Zertifiziert · Boiler · GS',
      'mk.a.diy': 'Schränke, Geräte &amp; DIY',
      'mk.as.diy': 'Abzug · Kühlschrank · LED',
      'mk.a.moebel': 'Möbel, PAX, Büro &amp; Garten',
      'mk.a.wand': 'TV, Wand, Bad, Rep. &amp; Abbau',
      'mk.as.wand': '75–95 € · o. Transport',
      'mk.stageLbl': '02 · Schubladen öffnen &amp; Aufgaben abhaken',
      'mk.expandAll': 'Alle öffnen',
      'mk.collapseAll': 'Alle schließen',
      'mk.searchResults': 'Treffer für',
      'mk.conflictText': '<strong>Tipp (kein Doppelzahlen):</strong> Standard-Hängeschränke, Griffe &amp; Sockel sind bei Ihrer kompletten Küchenmontage (200 €/lfm) schon dabei – wählen Sie hier nur echte Zusatzleistungen wie Geräte, Dunstabzug, Wasser oder Sonderzuschnitte.',
      'mk.receiptSub': 'AUFTRAGSBON · RM-2026',
      'mk.clear': 'Leeren',
      'mk.empty': 'Noch nichts im Bon – öffnen Sie links eine Schublade und tippen Sie bei den gewünschten Aufgaben auf <strong>+</strong>.',
      'mk.minTitle': 'Mindestauftrag 95 €:',
      'mk.minText': 'Unter 95 € Arbeitswert gilt die Mindestpauschale von 95 € (zzgl. Anfahrt) – kombinieren Sie gern eine zweite Kleinigkeit dazu.',
      'mk.zoneLbl': 'Anfahrtszone (Hin- &amp; Rückfahrt)',
      'mk.z.umland': 'Umland',
      'mk.z.muc': 'München',
      'mk.extraLbl': 'Optionale Extras',
      'mk.ex.trash': 'Verpackungsentsorgung',
      'mk.ex.sat': 'Samstagstermin',
      'mk.detToggle': 'Projekt-Details ergänzen (optional)',
      'mk.det.plan': 'Plan / Fotos vorhanden?',
      'mk.det.p1': 'IKEA-Plan / PDF',
      'mk.det.p2': 'Fotos bereit',
      'mk.det.p3': 'Noch offen',
      'mk.det.floor': 'Etage &amp; Zugang',
      'mk.det.elev': 'Aufzug vorhanden?',
      'mk.det.yes': 'Ja',
      'mk.det.no': 'Nein',
      'mk.det.time': 'Wunschzeitraum',
      'mk.det.t1': 'Diese Woche',
      'mk.det.t2': 'Nächste Woche',
      'mk.det.t3': 'Flexibel',
      'mk.det.brand': 'Marke / Hersteller',
      'mk.det.other': 'Andere',
      'mk.det.city': 'PLZ / Ort',
      'mk.det.cityPh': 'z. B. 86150 Augsburg',
      'mk.det.note': 'Kurzer Hinweis',
      'mk.det.notePh': 'z. B. Dienstag ab 18 Uhr, Altbau mit schiefer Wand',
      'mk.totalLbl': 'Richtpreis',
      'mk.note': 'Unverbindlicher Richtwert · Verbindlicher Festpreis nach kurzer Abstimmung · Keine Vorkasse · Rechnung (§ 35a EStG)',
      'mk.sendWa': 'Anfrage per WhatsApp senden',
      'mk.btnPreview': 'Ansehen',
      'mk.btnCopy': 'Kopieren',
      'mk.previewTitle': 'Nachrichten-Vorschau',
      'mk.item.add': 'Hinzufügen',
      'mk.item.added': 'Gewählt',

      /* Coverage Area (0–10 / 10–40 / 40–80 km) */
      'cov.eyebrow': 'Einsatzgebiet &amp; Anfahrt',
      'cov.title': 'Ab Augsburg in alle Richtungen – bis München',
      'cov.lead': 'In Augsburg und dem direkten Nahbereich (0–10 km) ist die Anfahrt kostenlos. Für das Umland in alle Himmelsrichtungen sowie München gelten faire, feste Pauschalen für Hin- und Rückfahrt.',
      'cov.checkLabel': 'PLZ- &amp; Orts-Check',
      'cov.baseTag': 'Standort: Augsburg',
      'cov.checkPh': 'PLZ oder Ort eingeben (z. B. 86150, München, Landsberg)',
      'cov.checkBtn': 'Prüfen',
      'cov.examples': 'Beispiele:',
      'cov.resBook': 'Festpreis starten',
      'cov.resCalc': 'In Rechner übernehmen',
      'cov.resWa': 'Per WhatsApp anfragen',
      'cov.leg1': '0–10 km · 0 €',
      'cov.leg2': '10–40 km · +25 €',
      'cov.leg3': '40–80 km · +45 €',
      'cov.tab1.name': 'Augsburg',
      'cov.tab1.km': '0 – 10 km',
      'cov.tab2.name': 'Umland (alle R.)',
      'cov.tab2.km': '10 – 40 km',
      'cov.tab3.name': 'München &amp; Reg.',
      'cov.tab3.km': '40 – 80 km',
      'cov.feeLbl': 'Anfahrt',
      'cov.roundTrip': 'Hin &amp; Rückfahrt',
      'cov.response': 'Antwort in 24 h',
      'cov.toCalc': 'Im Rechner wählen',
      'cov.select': 'Auftrag starten',
      'cov.dirN': 'Norden',
      'cov.dirE': 'Osten (Richtung A8)',
      'cov.dirS': 'Süden',
      'cov.dirW': 'Westen',

      'cov.p1.title': 'Augsburg &amp; direkter Nahbereich (0 – 10 km)',
      'cov.p1.desc': 'Unser Heimatgebiet – Anfahrt, Werkzeug-Transport und Parkplatzsuche sind komplett im Festpreis enthalten.',
      'cov.p1.sub': 'Inklusive',
      'cov.p1.d1t': 'Augsburg Stadt',
      'cov.p1.d1': 'Innenstadt, Lechhausen, Göggingen, Haunstetten, Pfersee, Kriegshaber, Oberhausen, Hochzoll',
      'cov.p1.d2t': 'Nord &amp; West',
      'cov.p1.d2': 'Gersthofen, Neusäß, Stadtbergen, Diedorf, Gessertshausen, Täfertingen',
      'cov.p1.d3t': 'Ost',
      'cov.p1.d3': 'Friedberg, Kissing, Affing, Dasing (Nahbereich)',
      'cov.p1.d4t': 'Süd',
      'cov.p1.d4': 'Königsbrunn, Bobingen, Inningen, Bergheim',
      'cov.p1.note': '<strong>Schnellste Verfügbarkeit:</strong> Kleinere Montagen (PAX, TV-Wandhalterung, Badmöbel) klappen in Augsburg oft kurzfristig noch in derselben Woche.',

      'cov.p2.title': 'Umland · Alle Himmelsrichtungen (10 – 40 km)',
      'cov.p2.desc': 'Ob Richtung Norden, Süden, Osten oder Westen ab Augsburg – ein fairer Pauschalbetrag für Hin- und Rückfahrt.',
      'cov.p2.d1': 'Meitingen, Wertingen, Donauwörth, Mertingen, Aichach, Schrobenhausen (Süd)',
      'cov.p2.d2': 'Mering, Adelzhausen, Odelzhausen, Fürstenfeldbruck (FFB), Olching, Dachau',
      'cov.p2.d3': 'Schwabmünchen, Untermeitingen, Kaufering, Landsberg am Lech, Buchloe',
      'cov.p2.d4': 'Zusmarshausen, Dinkelscherben, Burgau, Jettingen-Scheppach, Krumbach',
      'cov.p2.note': '<strong>Festpauschale statt Kilometerzähler:</strong> Die +25 € gelten einmalig pro Einsatz – unabhängig von Verkehr oder Auftragsdauer.',

      'cov.p3.title': 'München &amp; Metropolregion (40 – 80 km)',
      'cov.p3.desc': 'Regelmäßig auf der A8 in ganz München sowie Richtung Ulm, Ingolstadt und Starnberg – kalkulierbar mit fester Transportpauschale.',
      'cov.p3.d1t': 'München Stadt',
      'cov.p3.d1': 'Alle Stadtteile: Pasing, Laim, Schwabing, Neuhausen, Sendling, Bogenhausen, Trudering',
      'cov.p3.d2t': 'München Umland',
      'cov.p3.d2': 'Germering, Puchheim, Starnberg, Gauting, Unterhaching, Taufkirchen, Garching, Haar',
      'cov.p3.d3t': 'West &amp; Nord',
      'cov.p3.d3': 'Günzburg, Neu-Ulm, Ulm, Ingolstadt, Neuburg a. d. Donau',
      'cov.p3.d4t': 'Süd &amp; über 80 km',
      'cov.p3.d4': 'Kaufbeuren, Weilheim, Mindelheim · Größere Küchenprojekte über 80 km auf Anfrage',
      'cov.p3.note': '<strong>Fair kalkuliert:</strong> Die +45 € decken die komplette Hin- &amp; Rückfahrt ab Augsburg inklusive Werkzeug-Transporter – kein Stundenzuschlag bei Stau.',

      'cov.pol1t': 'Pauschale = Hin- &amp; Rückfahrt',
      'cov.pol1': 'Kein Kilometerzähler, kein Stauzuschlag. Der Anfahrtspreis steht vorab fest auf Ihrem Angebot.',
      'cov.pol2t': 'Nur Augsburg komplett 0 €',
      'cov.pol2': 'Im Stadtgebiet Augsburg &amp; direkten Nahbereich (0–10 km) berechnen wir keinerlei Transportkosten.',
      'cov.pol3t': 'Steuerlich absetzbar (§ 35a EStG)',
      'cov.pol3': 'Anfahrtskosten werden auf der Rechnung separat ausgewiesen – 20 % bei Überweisung absetzbar.',

      /* Craft Architecture */
      'craft.eyebrow': 'Arbeitsweise',
      'craft.title': 'Durchdacht vorbereitet, sauber übergeben',
      'craft.lead': 'Fünf Dinge, die bei meinem Einsatz selbstverständlich dazugehören – realistisch, transparent und ohne böse Überraschungen.',
      'craft.c1k': '01 · Ausrüstung',
      'craft.c1b': 'Alles an Bord',
      'craft.s1': 'Profi-Bits &amp; Bohrer',
      'craft.s2': 'Beton- &amp; Ziegeldübel',
      'craft.s3': 'Rigips- &amp; Hohlraum',
      'craft.s4': 'Platten-Zuschnitt',
      'craft.c1t': 'Komplett ausgerüstet – ohne Baumarkt-Pause',
      'craft.c1d': 'Ein fehlender Spezialbohrer oder zu schwache Standard-Dübel legen viele Montagen lahm. Ich komme mit komplettem Profi-Werkzeug, Führungsschiene für Laminat- &amp; Massivholzplatten und abgestimmten Marken-Dübeln direkt zu Ihnen.',
      'craft.c2k': '02 · Zertifiziert',
      'craft.c2h': 'Geprüft',
      'craft.c2s': 'Dichtheitstest inkl.',
      'craft.c2t': 'Wasseranschluss aus einer Hand',
      'craft.c2d': 'Spüle, Armatur, Niederdruck-Boiler, Siphon, Geschirrspüler und Waschmaschine schließe ich fachgerecht an vorhandene Eckventile an und prüfe direkt auf Dichtheit.',
      'craft.c3k': '03 · Mechanik',
      'craft.c3b': 'Soft-Close',
      'craft.c3t': 'Türen &amp; Auszüge eingestellt',
      'craft.c3d': 'Zum Schluss stelle ich Scharniere, Fronten und Schubladen ruhig und gleichmäßig ein – damit alles leicht gleitet und nichts klemmt oder schleift.',
      'craft.c4k': '04 · Wand-Check',
      'craft.c4b': 'Leitungssucher',
      'craft.c4s': 'Bohrpunkt geprüft',
      'craft.c4t': 'Leitungen prüfen, sicher befestigen',
      'craft.c4d': 'Vor jedem Loch für Hängeschränke, PAX oder TV-Halterungen scanne ich die Wand nach Strom- und Wasserleitungen – für sicheren Halt im Alltag.',
      'craft.c5k': '05 · Ordnung',
      'craft.c5b': 'Besenrein',
      'craft.c5t': 'Staub abgesaugt &amp; Kartons gefaltet',
      'craft.c5d': 'Bohrstaub sauge ich direkt beim Arbeiten ab. Alle Kartonagen falte ich ordentlich zusammen und übergebe Ihren Raum sauber und bereit zum Einräumen.',
      'craft.b1': 'Laminat &amp; Massivholz',
      'craft.b2': 'Zertifiziertes Wasser &amp; 230V',
      'craft.b3': 'Kein 400V-Starkstrom · Kein Stein/Granit · Keine Kernbohrung · Kein Transport',
      'craft.cta': 'Zum Auftragsrechner',

      /* Project Gallery (Section 10-B) */
      'gal.eyebrow': 'Einblicke &amp; Projekte',
      'gal.title': 'Echte Montagen aus Augsburg &amp; Umgebung',
      'gal.lead': 'Saubere Fugen, präzise Zuschnitte und ausgerichtete Fronten – ein Auszug aus fertigen Küchen-, Möbel-, Wand- und Outdoor-Projekten.',
      'gal.f.all': 'Alle',
      'gal.f.kueche': 'Küchen',
      'gal.f.moebel': 'PAX &amp; Möbel',
      'gal.f.wand': 'Wand &amp; Büro',
      'gal.f.garten': 'Garten &amp; Outdoor',
      'gal.swipeHint': 'Tippen zum Vergrößern',
      'gal.showing': '{shown} von {total} Projekten',
      'gal.showMore': 'Weitere {n} Projekte anzeigen',
      'gal.showLess': 'Weniger anzeigen',
      'gal.photosCount': '{n} Fotos',
      'gal.emptyTitle': 'Noch keine Projekte in dieser Kategorie',
      'gal.emptyText': 'Schauen Sie bald wieder vorbei oder fragen Sie Ihr Projekt direkt per WhatsApp an.',
      'gal.ctaTitle': 'Ähnliches Projekt geplant?',
      'gal.ctaText': 'Schicken Sie kurz Ihren Plan oder ein Foto – Sie bekommen schnell einen klaren Festpreis vorab.',
      'gal.ctaBtn': 'Eigenes Projekt anfragen',
      'gal.askSimilar': 'Ähnliches Projekt anfragen',

      /* Process & Prep Checklist */
      'process.eyebrow': 'Ablauf',
      'process.title': 'In drei Schritten zur fertigen Montage',
      'process.lead': 'Klar, persönlich und planbar – von Ihrer ersten Nachricht bis zur gemeinsamen Abnahme.',
      'process1.time': '~2 Min. Aufwand',
      'process1.title': 'Auftragsbon oder Foto senden',
      'process1.text': 'Stellen Sie oben Ihre Aufgaben zusammen oder schicken Sie einfach den IKEA-Plan bzw. Fotos per WhatsApp. Sie erhalten schnell ein klares Festpreis-Angebot.',
      'process1.foot': 'Verbindlicher Festpreis vorab',
      'process2.time': 'Am Wunschtermin',
      'process2.title': 'Saubere Montage vor Ort',
      'process2.text': 'Ich komme pünktlich mit komplettem Profi-Werkzeug, bohre staubarm mit Absaugung, justiere alle Türen &amp; Auszüge und prüfe Wasseranschlüsse auf Dichtheit.',
      'process2.foot': '1:1 persönlich vom Gründer',
      'process3.time': '0 € Vorkasse',
      'process3.title': 'Abnahme &amp; Rechnung',
      'process3.text': 'Wir prüfen gemeinsam alle Türen, Auszüge und Anschlüsse. Erst wenn alles sitzt, erhalten Sie Ihre ordentliche Rechnung (§ 35a EStG) – ohne Anzahlung.',
      'process3.foot': 'Kostenlose Nachjustierung bei Bedarf',

      'prep.title': 'Kurz-Check vor dem Termin (optional abhaken)',
      'prep.i1t': 'Freie Arbeitsfläche',
      'prep.i1d': 'Raum zugänglich &amp; Platz zum Auslegen der Pakete.',
      'prep.i2t': '230V Strom &amp; Licht',
      'prep.i2d': 'Steckdose für Säge, Sauger &amp; Ladegerät vorhanden.',
      'prep.i3t': 'Pakete &amp; Plan da',
      'prep.i3d': 'Lieferung komplett im Raum (IKEA-Plan griffbereit).',
      'prep.i4t': 'Eckventile erreichbar',
      'prep.i4d': 'Bei Wasseranschluss: Eckventile &amp; Abfluss frei.',

      /* Quality & § 35a Tax Calculator */
      'qual.eyebrow': 'Qualitätsversprechen',
      'qual.title': 'Worauf Sie sich verlassen können',
      'qual.lead': 'Vier verbindliche Zusagen und echte Steuerersparnis auf jeder Rechnung – ergänzt durch verifizierte Kundenstimmen auf MyHammer &amp; CHECK24.',
      'qual1.title': 'Festpreis vorab',
      'qual1.text': 'Angebot = Endpreis. Keine Nachforderungen bei korrekt beschriebener Leistung.',
      'qual2.title': 'Keine Vorkasse',
      'qual2.text': 'Rechnung erst nach gemeinsamer Abnahme. Keine Anzahlung, kein Risiko.',
      'qual3.title': 'Schnelle Antwort',
      'qual3.text': 'In der Regel melde ich mich am selben Tag mit einem konkreten Vorschlag.',
      'qual4.title': 'Ein Ansprechpartner',
      'qual4.text': 'Von Ihrer WhatsApp-Nachricht bis zur fertigen Montage – kein Callcenter.',
      'tax.title': '20 % direkt über die Steuer zurück',
      'tax.text': 'Als Privatperson können Sie 20 % der Arbeits- &amp; Anfahrtskosten von der Einkommensteuer absetzen – ganz einfach mit meiner ordentlichen Rechnung per Überweisung.',
      'tax.inputLbl': 'Beispiel-Auftrag (Arbeit + Anfahrt)',
      'tax.resLbl': 'Möglicher Steuervorteil (20 %)',
      'tax.effLbl': 'Effektiv nur ca.',
      'tax.note': 'Gilt für Privathaushalte in Deutschland bei unbarer Zahlung (Überweisung) bis max. 1.200 € Steuerermäßigung/Jahr. Keine Steuerberatung.',

      /* Verified Profiles & Reviews Hub (Section 12-B) */
      'rev.eyebrow': 'Kundenstimmen &amp; Profile',
      'rev.title': 'Unabhängig bewertet auf MyHammer &amp; CHECK24',
      'rev.lead': 'Alle öffentlichen Kundenbewertungen finden Sie direkt auf meinen verifizierten Handwerkerprofilen – transparent und ohne Selbstzensur.',
      'rev.mhSub': 'Handwerkerprofil · Raphael Lezius',
      'rev.mhDesc': 'Sehen Sie echte Bewertungen, abgeschlossene Aufträge und meine Leistungen direkt auf meinem offiziellen MyHammer-Profil.',
      'rev.c24Sub': 'Fachbetrieb-Profil · Raphis Möbelmontage',
      'rev.c24Desc': 'Unabhängige Kundenstimmen, Serviceübersicht und direkte Kontaktmöglichkeit auf meinem CHECK24 Handwerkerprofil.',
      'rev.viewProfile': 'Profil &amp; Bewertungen ansehen',
      'rev.f.all': 'Alle Stimmen',
      'rev.legalNote': '<strong>Transparenz-Hinweis:</strong> Hier gezeigte Auszüge stammen von unseren externen Plattform-Profilen bei MyHammer und CHECK24. Die Echtheitsprüfung der Kundenbewertungen erfolgt über die jeweilige Plattform (sofern dort entsprechend gekennzeichnet) – über die Links oben gelangen Sie direkt zur vollständigen Originalansicht.',
      'rev.hubKicker': 'Bereits bei Ihnen montiert?',
      'rev.hubTitle': 'Teilen Sie Ihre Erfahrung – hilft mir enorm weiter',
      'rev.hubText': 'Eine kurze, ehrliche Bewertung auf MyHammer oder CHECK24 dauert unter einer Minute und hilft anderen Kunden in Augsburg &amp; München. Oder schicken Sie mir Feedback &amp; Fotos direkt per WhatsApp.',
      'rev.btnMh': 'Auf MyHammer bewerten',
      'rev.btnC24': 'Auf CHECK24 bewerten',
      'rev.btnWa': 'Direkt-Feedback',
      'rev.emptyTitle': 'Alle Kundenstimmen direkt auf den Profilen',
      'rev.emptyText': 'Nutzen Sie die Links oben, um aktuelle Bewertungen direkt bei MyHammer und CHECK24 zu lesen.',

      /* FAQ */
      'faq.eyebrow': 'Häufige Fragen',
      'faq.title': 'Klare Antworten vor dem Start',
      'faq.lead': 'Alles zu Festpreis, Arbeitsplatten, zertifiziertem Wasseranschluss, IKEA-Systemen und Rechnung – ohne Kleingedrucktes.',
      'faq.cardTitle': 'Ihre Frage ist nicht dabei?',
      'faq.cardSpeed': 'Antwort meist in 2–4 Std.',
      'faq.cardText': 'Schicken Sie mir kurz ein Foto vom Raum, vom Möbelstück oder Ihren IKEA-Plan – ich sage Ihnen direkt, was möglich ist und was es kostet.',
      'faq.cardWa': 'Kurz per WhatsApp fragen',
      'faq.cardCalc': 'Zum Auftragsrechner',
      'faq.meta1': 'Unverbindlich',
      'faq.meta2': 'Direkt mit Raphael',
      'faq.search': 'Stichwort suchen … (z. B. Arbeitsplatte, Wasser, VÅGLIG, Steuer, Abbau)',
      'faq.popular': 'Beliebt:',
      'faq.hint2': 'Arbeitsplatte',
      'faq.hintWater': 'Wasseranschluss',
      'faq.hint3': 'Steuer § 35a',
      'faq.hint4': 'Staubarm',
      'faq.cat.all': 'Alle',
      'faq.cat.preise': 'Preise &amp; Rechnung',
      'faq.cat.montage': 'Küche &amp; Montage',
      'faq.cat.ablauf': 'Termin &amp; Ablauf',
      'faq.cat.garantie': 'Sicherheit &amp; Garantie',
      'faq.expandAll': 'Alle öffnen',

      'faq.q1': 'Wie entsteht der Festpreis – und was kostet die Anfahrt?',
      'faq.a1': 'Komplette Küchen rechne ich transparent nach Laufmetern (<strong>200 € / lfm</strong>), Möbel &amp; Wandmontagen nach klarem Richtwert (<strong>95 € / Std.</strong>, Reparatur <strong>75 € / Std.</strong>, reiner Abbau <strong>85 € / Std.</strong>; Mindestauftrag 95 €). Nach Ihrem Auftragsbon oder Foto erhalten Sie einen <strong>verbindlichen Festpreis vorab</strong>. Die Anfahrt (Hin- &amp; Rückfahrt) beträgt in <strong>Augsburg 0 €</strong>, im <strong>Umland (10–40 km) +25 €</strong> und in <strong>München &amp; Region +45 €</strong>.',
      'faq.a1Link': 'Jetzt im Auftragsrechner zusammenstellen',
      'faq.q2': 'Wann und wie zahle ich – kann ich die Montage von der Steuer absetzen?',
      'faq.a2': 'Bezahlt wird <strong>erst nach gemeinsamer Abnahme</strong> – keine Vorkasse, keine Anzahlung. Sie erhalten eine ordentliche Rechnung und zahlen bequem <strong>bargeldlos per Überweisung, Kreditkarte oder PayPal</strong> (keine Barzahlung).',
      'faq.a2Note': '<strong>Steuer-Tipp (§ 35a EStG):</strong> Bei unbarer Zahlung auf Rechnung können Privatpersonen 20 % der Arbeits- und Anfahrtskosten als haushaltsnahe Handwerkerleistung in der Einkommensteuererklärung geltend machen.',
      'faq.q3': 'Sind Profi-Werkzeug, Wand-Scan und Dübel im Preis enthalten?',
      'faq.a3': 'Ja. Ich bringe mein komplettes Profi-Werkzeug, Leitungssucher, Laser und Marken-Dübel für Beton &amp; Ziegel mit. Die sichere Wandverankerung bei PAX, Hängeschränken und TV-Halterungen ist direkt dabei. Nur bei Rigips/Trockenbau-Hohlraumdübeln (bei Hängeschränken +15 € Pauschale) oder sehr bröckeligem Altbau-Putz stimmen wir das Spezialmaterial vorab transparent ab.',
      'faq.q4': 'Welche Marken montieren Sie – auch IKEA METOD mit Fremd-Geschirrspüler?',
      'faq.a4': 'Herstellerunabhängig: <strong>IKEA</strong> (METOD, PAX inkl. Schiebetüren &amp; Stehend-Aufbau, BESTÅ, PLATSA, MALM, HEMNES), Küchen von <strong>Nobilia, Nolte, Pino</strong> sowie Möbel von <strong>XXXLutz, Segmüller, Höffner, Home24 &amp; Westwing</strong>. Auch knifflige Kombinationen wie ein <strong>Fremd-Geschirrspüler in IKEA METOD (VÅGLIG / Gleitscharnier)</strong> oder ungebohrte IKEA-Griffe setze ich sauber um.',
      'faq.q5': 'Schneiden Sie Arbeitsplatten zu &amp; schließen Wasser und Geräte an?',
      'faq.a5': 'Ja – ich übernehme den Zuschnitt von <strong>Laminat- &amp; Massivholzplatten</strong> (Alt → Neu, Fensterbank-Einlauf, Ausklinkungen, Spüle, Kochfeld, Bora, 35 mm Hahnloch), den <strong>zertifizierten Wasseranschluss mit Dichtheitstest</strong> (Spüle, Armatur, Niederdruck-Boiler, Siphon, Geschirrspüler, Waschmaschine) sowie <strong>steckerfertige 230V-Geräte</strong>.',
      'faq.a5Note': '<strong>Klare Grenzen:</strong> 400V-Starkstrom (Herd/Backofen), Gasleitungen, feste Unterputz-Wasserumbauten, Granit-/Stein-/Keramikplatten, Mauer-Kernbohrungen sowie Möbeltransporte bleiben beim jeweiligen Fachbetrieb.',
      'faq.a5Link': 'Alle Arbeitsplatten- &amp; Wasseroptionen ansehen',
      'faq.q6': 'Wie sauber arbeiten Sie – und nehmen Sie Kartons oder Altmöbel mit?',
      'faq.a6': 'Beim Bohren und Sägen arbeite ich mit <strong>direkter Staubabsaugung (staubarm)</strong> und übergebe Ihren Raum besenrein. Alle Kartonagen falte ich ordentlich zusammen. Auf Wunsch können Sie die <strong>Verpackungs- &amp; Kartonentsorgung (+90 €)</strong> direkt im Auftragsrechner dazubuchen. <strong>Hinweis:</strong> Reiner Möbel-/Küchen-Abbau (85 € / Std.) erfolgt immer ohne Altmöbel-Abfuhr und ohne Umzugstransport.',
      'faq.q7': 'Wie schnell bekomme ich einen Termin – auch abends oder samstags?',
      'faq.a7': 'Sie erhalten meist innerhalb von 24 Stunden ein Angebot mit konkreten Terminvorschlägen – kleinere Montagen klappen in Augsburg oft noch <strong>in derselben Woche</strong>. Regulär montiere ich Mo–Fr von 18:00 bis 20:00 Uhr; <strong>Samstagstermine</strong> sind auf Wunsch mit Wochenend-Pauschale (<strong>+60 €</strong>) möglich.',
      'faq.q8': 'Was muss ich vorbereiten – und was, wenn meine Lieferung sich verspätet?',
      'faq.a8': 'Bitte sorgen Sie für freien Zugang, ausreichend Fläche zum Auslegen der Pakete, eine 230V-Steckdose und idealerweise eine Parkmöglichkeit in der Nähe. <strong>Lieferung verzögert sich?</strong> Kein Problem – bis 24 Stunden vor dem Termin verschieben wir kostenlos auf ein neues Datum.',
      'faq.q9': 'Was passiert, wenn beim Auspacken ein Herstellerteil fehlt oder beschädigt ist?',
      'faq.a9': 'Ich dokumentiere den Mangel sofort per Foto für Ihre Reklamation beim Händler und baue alles auf, was ohne das Fehlteil sicher möglich ist. Sobald das Ersatzteil geliefert wurde, vereinbaren wir unkompliziert einen kurzen Nachtermin zur Fertigstellung.',
      'faq.q10': 'Wie läuft die Abnahme – und was gilt bei berechtigter Beanstandung?',
      'faq.a10': 'Am Ende prüfen wir gemeinsam alle Türen, Auszüge, Befestigungen und Wasseranschlüsse. Sollte sich danach bei meiner Montageleistung noch etwas setzen oder klemmen, komme ich <strong>kostenlos nach und justiere nach</strong>. Die Gewährleistung gilt für die Montageleistung, nicht für Material- oder Herstellerfehler.',
      'faq.emptyTitle': 'Keine passende Antwort gefunden',
      'faq.empty': 'Schicken Sie Ihre Frage direkt per WhatsApp – ich antworte persönlich.',
      'faq.emptyBtn': 'Diese Frage per WhatsApp stellen',

      /* Closing CTA */
      'cta.kicker': 'Augsburg · Umland · München · Termine frei',
      'cta.title': 'Bereit für eine Montage, die sitzt?',
      'cta.text': 'Stellen Sie Ihre Aufgaben wie auf einer Einkaufsliste zusammen oder schicken Sie einfach Ihren IKEA-Plan per WhatsApp – schnell, fair und ohne Vorkasse.',
      'cta.btn1': 'Auftragsbon zusammenstellen',
      'cta.btn2': 'Plan per WhatsApp senden',
      'cta.t1': 'Festpreis vorab',
      'cta.t2': 'Keine Vorkasse',
      'cta.t3': 'Rechnung (§ 35a EStG)',
      'cta.t4': 'Direkt mit Raphael',

      /* Footer (icons sit outside data-i18n spans) */
      'footer.brandsKicker': 'Herstellerunabhängige Montage · Erfahrung mit allen gängigen Marken',
      'footer.brandsCount': '25+ Möbel- &amp; Küchensysteme',
      'footer.brandsDisclaimer': 'Unabhängiger Montageservice: Alle genannten Marken- und Herstellernamen sind Eigentum der jeweiligen Rechteinhaber und dienen ausschließlich der Beschreibung unserer herstellerunabhängigen Montageleistungen.',
      'footer.statusOpen': 'Jetzt erreichbar',
      'footer.statusAway': 'Aktuell außer Haus · WhatsApp 24/7',
      'footer.desc': 'Küchen- und Möbelmontage ab Augsburg in alle Richtungen bis München. Festpreis vorab, zertifizierter Wasseranschluss, staubarm und 1:1 persönlich montiert.',
      'footer.payTitle': 'Bezahlung nach Abnahme',
      'footer.noCash': 'Keine Barzahlung',
      'footer.payBill': 'Rechnung (Überweisung)',
      'footer.payCard': 'Kreditkarte',
      'footer.payTax': '100 % bargeldlos &amp; mit ordentlicher Rechnung – direkt steuerlich absetzbar (§ 35a EStG).',
      'footer.col4': 'Direktkontakt',
      'footer.reply24': 'Antwort &lt; 24 h',
      'footer.waSub': 'Schnellster Weg · Fotos &amp; IKEA-Plan senden',
      'footer.phoneSub': 'Anrufen · Rückruf möglich',
      'footer.mailSub': 'Für PDF-Pläne, Angebote &amp; Anfragen',
      'footer.hours': 'Mo – Fr · 18:00 – 20:00 Uhr',
      'footer.hoursSub': 'Samstagstermine auf Anfrage (+60 €) · Keine Vorkasse',
      'footer.colArea': 'Einsatzgebiet',
      'footer.baseShort': 'Standort Augsburg',
      'footer.z1Label': 'Augsburg &amp; Nahbereich',
      'footer.freeTravel': '0 € Anfahrt',
      'footer.z2Label': 'Umland (10–40 km · alle R.)',
      'footer.z3Label': 'München &amp; Region',
      'footer.areaNote': 'Tippen Sie eine Zone an, um sie direkt in den Auftragsrechner zu übernehmen. Pauschale gilt immer für Hin- &amp; Rückfahrt.',
      'footer.col1': 'Leistungen &amp; Preise',
      'footer.link.kueche': 'Küchenmontage komplett',
      'footer.link.platte': 'Arbeitsplatten &amp; Zuschnitte',
      'footer.link.bad': 'Wasser, Silikon &amp; Rückwand',
      'footer.link.diy': 'Hängeschränke, Haube &amp; DIY',
      'footer.link.pax': 'IKEA PAX, OTTO, JYSK &amp; Möbel',
      'footer.link.wand': 'TV, Akustikwand &amp; Bad',
      'footer.link.repair': 'Reparatur &amp; Nachjustierung',
      'footer.link.demontage': 'Nur Demontage (o. Transport)',
      'footer.col2': 'Übersicht',
      'footer.link.calc': 'Auftragsrechner',
      'footer.link.coverage': 'Einsatzgebiet &amp; Anfahrt',
      'footer.link.ba': 'Arbeitsweise &amp; Standard',
      'footer.link.process': 'Ablauf &amp; Vorbereitung',
      'footer.link.quality': 'Qualität &amp; § 35a Steuer-Tipp',
      'footer.link.faq': 'Häufige Fragen (FAQ)',
      'footer.colScope': 'Klare Grenzen &amp; Datenschutz',
      'footer.boundsTitle': 'Leistungsgrenzen',
      'footer.boundsText': 'Kein 400V-Starkstrom, kein Gas, kein Naturstein/Granit, keine Kernbohrungen und kein Möbeltransport.',
      'footer.privTitle': 'Kein Tracking · 100 % lokal',
      'footer.privText': 'Diese Website setzt keine Werbe-Cookies. Ihr Auftragsbon wird nur lokal auf Ihrem Gerät gespeichert.',
      'footer.resetLocal': 'Lokale Browser-Daten löschen',
      'footer.colLegal': 'Rechtliches (DE)',
      'footer.link.impressum': 'Impressum',
      'footer.link.datenschutz': 'Datenschutzerklärung',
      'footer.link.agb': 'AGB &amp; Montagebedingungen',
      'footer.link.widerruf': 'Widerrufsbelehrung',
      'footer.link.agbShort': 'AGB',
      'footer.link.widerrufShort': 'Widerruf',
      'footer.priceLegal': 'Preisangaben sind unverbindliche Endpreise (Richtwerte) inkl. gesetzlicher MwSt. bzw. ohne Ausweis der Umsatzsteuer gemäß § 19 UStG (Kleinunternehmerregelung) – maßgeblich ist das individuelle Festpreis-Angebot.',
      'footer.cashlessLegal': 'Abrechnung ausschließlich bargeldlos (Rechnung/Überweisung, Kreditkarte oder PayPal).',
      'footer.bottomNote': 'Augsburg, Umland &amp; München',

      /* Modals, Toasts & Floating Pill */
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
      'float.label': 'Positionen'
    },

    en: {
      /* Accessibility & Navigation */
      'a11y.skip': 'Skip to main content',
      'nav.services': 'Services',
      'nav.allServices': 'All 12 services',
      'nav.calc': 'Pricing',
      'nav.coverage': 'Coverage',
      'nav.gallery': 'Projects',
      'nav.reviews': 'Reviews',
      'nav.standard': 'How I work',
      'nav.process': 'Process',
      'nav.faq': 'FAQ',
      'nav.legal': 'Legal',
      'nav.cta': 'Get quote',
      'nav.ctaLong': 'Calculate price',
      'bar.call': 'Call',
      'bar.book': 'Quote',

      /* Hero */
      'hero.badge': 'Augsburg · Surrounding Area · Munich',
      'hero.badgeSlot': 'Slots available',
      'hero.h1': 'Kitchens &amp; Furniture.<br />Cleanly <span class="accent-word">assembled</span>.',
      'hero.lead': 'You order — I handle the installation. Reliable kitchen, countertop, and furniture assembly at a transparent fixed price, done personally by me.',
      'hero.cta1': 'Build order sheet',
      'hero.cta2': 'Send plan via WhatsApp',
      'hero.quickLink': 'Or jump straight to a quick quote',
      'hero.proof1': '0 € travel in Augsburg',
      'hero.proofWater': 'Certified water hookup',
      'hero.proof2': 'Cashless (Invoice, Card, PayPal)',
      'hero.proof3': '20% tax deduction (§ 35a EStG)',
      'hero.chatSub': 'Direct contact · No call center',
      'hero.msgIn': 'Hi Raphael, our new IKEA kitchen and a PAX wardrobe arrive in Augsburg next week. Do you still have availability?',
      'hero.msgFile': 'kitchen_plan_photo.jpg',
      'hero.msgOut': 'Hi! Sure, thanks for the photo — I will calculate it shortly and send your fixed quote today. Thursday works great.',
      'hero.f1': 'Send plan / photo',
      'hero.f2': 'Fixed price locked',
      'hero.f3': 'Cleanly installed',
      'hero.r1k': 'Kitchen',
      'hero.r1s': 'Fixed meter rate',
      'hero.r2k': 'Furniture &amp; PAX',
      'hero.r2s': 'IKEA, OTTO, JYSK',
      'hero.r3k': 'Water',
      'hero.r3v': 'Certified',
      'hero.r3s': 'Incl. leak test',

      /* Founder */
      'founder.name': 'Raphael · Founder &amp; Installer',
      'founder.role': 'Augsburg &amp; Munich',
      'founder.text': 'One point of contact from your first message to final handover. No call center, no subcontractors — I assemble personally on site so you know exactly who is at your door.',
      'founder.p1': 'Pro tools &amp; wall anchors included',
      'founder.p2': '0 € upfront',
      'founder.p3': 'Cashless invoice',
      'founder.badge': '1:1 · direct',
      'founder.btn': 'Message directly',

      /* Services Grid */
      'svc.eyebrow': 'Services',
      'svc.title': 'What I assemble for you — complete or single tasks',
      'svc.lead': 'From full fitted kitchen builds by the meter and custom worktop cuts to individual finishing tasks for DIY builders. Tap any category to inspect options &amp; prices.',
      'filter.all': 'All',
      'filter.kueche': 'Kitchen, Worktop &amp; Water',
      'filter.moebel': 'Furniture &amp; PAX',
      'filter.wand': 'Wall &amp; Bath',
      'filter.service': 'Repair &amp; Teardown',
      'filter.gewerbe': 'Office &amp; Garden',
      'svc.badgeMeter': 'Per meter',
      'svc.badgeNewUsed': 'New &amp; Pre-owned',
      'svc.badgeSwap': 'Old → New',
      'svc.badgeWater': 'Water certified',
      'svc.badgeDiy': 'For DIY builders',
      'svc.badgeModular': 'No forced bundle',
      'svc.badgeFlex': 'Home &amp; Commercial',
      'svc.tag.moebel': 'Furniture',
      'svc.tag.wand': 'Wall &amp; Drilling',
      'svc.tag.bad': 'Bath &amp; Water',
      'svc.tag.service': 'Small job',
      'svc.tag.abbau': 'Teardown only',
      'svc.tag.gewerbe': 'Office &amp; Commercial',
      'svc.tag.aussen': 'Garden &amp; Balcony',
      'svc.from': 'from',
      'svc.min1h': 'from 1 hr',
      'svc.openOpt': 'Pick options',

      'svc1.title': 'Complete Kitchen Installation',
      'svc1.text': 'Fitted kitchens from IKEA METOD, Nobilia, Nolte, Pino, or pre-owned kitchens — transparently priced per running meter instead of open-ended hourly billing.',
      'svc1.c1': 'Cabinets, fronts, handles &amp; plinths',
      'svc1.c2': 'Islands, tall towers &amp; LeMans corners',
      'svc1.c3': 'Combine water, appliances &amp; custom cuts',
      'svc1.c4': 'No 400V high-voltage electrical hookups',
      'svc1.dur': 'from 1 running meter',

      'svc2.title': 'Countertop Swap &amp; Custom Cutouts',
      'svc2.text': 'Old worktop out, new laminate or solid-wood top in: window-sill integration, pipe-box notches, corner joints, Bora &amp; 35 mm tap holes.',
      'svc2.p1': 'Window sill / pipe box',
      'svc2.p2': 'Sink, hob &amp; Bora',
      'svc2.p3': 'No stone / granite',

      'svc3.title': 'Water Hookup, Silicone &amp; Backsplash',
      'svc3.text': 'Leak-tested connections for sinks, faucets, low-pressure water heaters, siphons, dishwashers &amp; washing machines plus silicone seals &amp; backsplash panels.',
      'svc3.p1': 'Sink, boiler &amp; dishwasher',
      'svc3.p2': 'Silicone &amp; wall trim',
      'svc3.p3': 'Backsplash + outlets',

      'svc4.title': 'Wall Cabinets, Range Hood, Appliances &amp; Finish',
      'svc4.text': 'Already built your base cabinets yourself? Pick only the tricky finishing tasks — by cabinet width, wall type, extractor hood &amp; built-in appliance.',
      'svc4.c1': 'Wall cabinets 40–100 cm &amp; lift-up units',
      'svc4.c2': 'Range hood (recirculating / ducted)',
      'svc4.c3': 'Built-in fridge &amp; VÅGLIG dishwasher front',
      'svc4.c4': 'Handle drilling, filler strips &amp; 230V LED',
      'svc4.dur': 'Only what is left',

      'svc5.title': 'IKEA &amp; System Furniture',
      'svc5.text': 'PAX wardrobes incl. sliding doors, KOMPLEMENT interior organizers &amp; upright builds, BESTÅ, MALM, PLATSA, HEMNES &amp; KALLAX.',
      'svc5.p1': 'PAX &amp; sliding doors',
      'svc5.p2': 'ÖVERSIDAN LED',
      'svc5.p3': 'Wall anchors incl.',

      'svc6.title': 'Beds, Kids &amp; Living Room',
      'svc6.text': 'Box-spring &amp; gas-lift storage beds, sliding-door wardrobes, loft beds, sectionals &amp; living walls from XXXLutz, Segmüller, Höffner &amp; Home24.',
      'svc6.p1': 'Box-spring &amp; storage beds',
      'svc6.p2': 'Living wall &amp; sofa',
      'svc6.p3': 'All furniture stores',

      'svc7.title': 'TV Mounts, Acoustic Panels, Curtains &amp; Shelves',
      'svc7.text': 'Full-motion TV mounts, wood slat acoustic panels incl. socket cutouts, concrete-ceiling curtain rails, pleated blinds, mirrors &amp; baby safety gates.',
      'svc7.p1': 'Acoustic panels',
      'svc7.p2': 'TV &amp; soundbar',
      'svc7.p3': 'Anti-tip &amp; safety gates',

      'svc8.title': 'Bathroom Furniture &amp; Mirror Cabinets',
      'svc8.text': 'Vanity cabinets, tall bath units, mirror cabinets &amp; space-saving siphons — crack-free tile drilling or renter-friendly no-drill adhesive mounting.',
      'svc8.p1': 'Vanity &amp; mirror cabinet',
      'svc8.p2': 'No-drill adhesive option',
      'svc8.p3': 'Space-saving siphon',

      'svc9.title': 'Repair &amp; Fine Adjustment',
      'svc9.text': 'Realign sagging PAX or kitchen doors, rescue ripped-out hinges with steel repair plates, replace drawer runners &amp; stabilize wobbly beds.',
      'svc9.p1': 'Hinge plate rescue',
      'svc9.p2': 'Door alignment',
      'svc9.p3': 'Handle refresh',

      'svc10.title': 'Furniture &amp; Kitchen Disassembly',
      'svc10.text': 'Careful on-site teardown for moves, second-hand resale, or bulky-waste prep — all screws &amp; hardware neatly bagged and labeled.',
      'svc10.p1': 'No transport / haul-away',
      'svc10.p2': 'Labeled hardware',
      'svc10.p3': 'Kitchen &amp; PAX',

      'svc11.title': 'Office, Home Office &amp; Workstations',
      'svc11.text': 'Electric sit-stand desks (incl. custom tabletops), monitor arms, clean under-desk cable management, cable grommets &amp; filing cabinets.',
      'svc11.c1': 'Electric sit-stand desks',
      'svc11.c2': 'Cable trays &amp; monitor arms',
      'svc11.c3': 'Filing cabinets &amp; whiteboards',
      'svc11.c4': 'Evening or Saturday slots available',

      'svc12.title': 'Garden, Gas Grill &amp; Outdoor',
      'svc12.text': 'Weber/Napoleon gas grills, patio lounges, garden sheds, gazebos, raised beds, balcony privacy screens &amp; cantilever umbrellas — built solid.',
      'svc12.p1': 'Gas grill assembly',
      'svc12.p2': 'Sheds &amp; gazebos',
      'svc12.p3': 'Lounge &amp; raised beds',

      'svc.certTitle': 'Certified Water Hookup with Leak Test',
      'svc.certText': 'Professional connection of sinks, faucets, low-pressure water heaters, siphons, dishwashers, and washing machines to existing shut-off valves — leak-tested and also bookable standalone for DIY builders.',
      'svc.limitTitle': 'Clear Boundaries: No High-Voltage, No Stone, No Transport',
      'svc.limitText': 'I connect plug-in 230V appliances. 400V three-phase wiring (ovens/hobs), gas lines, granite/stone worktops, masonry core drilling, and furniture transport remain with licensed specialists.',
      'svc.customTitle': 'Multi-room combination or custom request?',
      'svc.customText': 'Send a quick photo, your IKEA plan, or shopping list via WhatsApp — you will receive a fair fixed price promptly.',
      'svc.customWa': 'Send photo via WhatsApp',
      'svc.customBtn': 'Build your own list below',

      /* Configurator & Receipt (plain labels where icons live outside data-i18n) */
      'mk.eyebrow': 'Order Calculator · Shopping List',
      'mk.title': 'Pick only what you truly need',
      'mk.lead': 'Just like a grocery list: nothing is pre-selected. Open only the drawers that match your project, check off individual tasks, and send your order sheet directly via WhatsApp.',
      'mk.searchPh': 'Find any task instantly … (e.g. window sill, tap hole, Bora, VÅGLIG, acoustic, PAX, boiler)',
      'mk.presetLbl': 'Quick start:',
      'mk.pre1': 'Countertop Old → New',
      'mk.pre2': 'DIY Builder Finish',
      'mk.pre3': '3 m Kitchen + Water',
      'mk.pre4': 'Move-in: PAX + Bed + TV',
      'mk.pre5': 'Acoustic Wall + Bath',
      'mk.flTitle': 'IKEA plan, kitchen drawing, or photos already ready?',
      'mk.flText': 'No need to click every single item — send your plan directly via WhatsApp for a fast fixed quote.',
      'mk.flBtn': 'Send plan',
      'mk.aisleLbl': '01 · Choose area (freely combinable)',
      'mk.a.kueche': 'Full kitchen',
      'mk.a.platte': 'Countertop &amp; cuts',
      'mk.as.platte': 'Old → New · Custom shapes',
      'mk.a.wasser': 'Water, silicone &amp; wall',
      'mk.as.wasser': 'Certified · Boiler · Dishwasher',
      'mk.a.diy': 'Cabinets, appliances &amp; DIY',
      'mk.as.diy': 'Hood · Fridge · LED',
      'mk.a.moebel': 'Furniture, PAX, office &amp; garden',
      'mk.a.wand': 'TV, wall, bath, repair &amp; teardown',
      'mk.as.wand': '75–95 € · no transport',
      'mk.stageLbl': '02 · Open drawers &amp; check off tasks',
      'mk.expandAll': 'Expand all',
      'mk.collapseAll': 'Collapse all',
      'mk.searchResults': 'results for',
      'mk.conflictText': '<strong>Tip (avoid double-paying):</strong> Standard wall cabinets, handles &amp; plinths are already included in your full kitchen installation (200 €/m) — only add extras like appliances, range hood, water hookup, or custom cuts here.',
      'mk.receiptSub': 'ORDER SHEET · RM-2026',
      'mk.clear': 'Clear',
      'mk.empty': 'Nothing in your sheet yet — open a drawer on the left and tap <strong>+</strong> on the tasks you need.',
      'mk.minTitle': 'Minimum order 95 €:',
      'mk.minText': 'A 95 € minimum labor charge applies below 95 € (plus travel) — feel free to combine a second small task.',
      'mk.zoneLbl': 'Travel zone (round trip)',
      'mk.z.umland': 'Surrounding',
      'mk.z.muc': 'Munich',
      'mk.extraLbl': 'Optional extras',
      'mk.ex.trash': 'Packaging disposal',
      'mk.ex.sat': 'Saturday slot',
      'mk.detToggle': 'Add project details (optional)',
      'mk.det.plan': 'Plan / photos ready?',
      'mk.det.p1': 'IKEA plan / PDF',
      'mk.det.p2': 'Photos ready',
      'mk.det.p3': 'Not yet',
      'mk.det.floor': 'Floor &amp; access',
      'mk.det.elev': 'Elevator available?',
      'mk.det.yes': 'Yes',
      'mk.det.no': 'No',
      'mk.det.time': 'Preferred timeframe',
      'mk.det.t1': 'This week',
      'mk.det.t2': 'Next week',
      'mk.det.t3': 'Flexible',
      'mk.det.brand': 'Brand / manufacturer',
      'mk.det.other': 'Other',
      'mk.det.city': 'ZIP / City',
      'mk.det.cityPh': 'e.g. 86150 Augsburg',
      'mk.det.note': 'Short note',
      'mk.det.notePh': 'e.g. Tuesday from 6 PM, older building with uneven wall',
      'mk.totalLbl': 'Estimate',
      'mk.note': 'Non-binding estimate · Binding fixed quote after brief review · 0 € upfront · Invoice (§ 35a EStG)',
      'mk.sendWa': 'Send request via WhatsApp',
      'mk.btnPreview': 'Preview',
      'mk.btnCopy': 'Copy',
      'mk.previewTitle': 'Message preview',
      'mk.item.add': 'Add',
      'mk.item.added': 'Selected',

      /* Coverage Area (0–10 / 10–40 / 40–80 km) */
      'cov.eyebrow': 'Coverage Area &amp; Travel',
      'cov.title': 'From Augsburg in all directions — up to Munich',
      'cov.lead': 'In Augsburg and the immediate area (0–10 km), travel is completely free. For surrounding towns in all directions as well as Munich, fair flat round-trip travel fees apply.',
      'cov.checkLabel': 'ZIP &amp; City Checker',
      'cov.baseTag': 'Base: Augsburg',
      'cov.checkPh': 'Enter ZIP or town (e.g. 86150, Munich, Landsberg)',
      'cov.checkBtn': 'Check',
      'cov.examples': 'Examples:',
      'cov.resBook': 'Start fixed quote',
      'cov.resCalc': 'Apply to calculator',
      'cov.resWa': 'Ask via WhatsApp',
      'cov.leg1': '0–10 km · 0 €',
      'cov.leg2': '10–40 km · +25 €',
      'cov.leg3': '40–80 km · +45 €',
      'cov.tab1.name': 'Augsburg',
      'cov.tab1.km': '0 – 10 km',
      'cov.tab2.name': 'Surrounding (all dir.)',
      'cov.tab2.km': '10 – 40 km',
      'cov.tab3.name': 'Munich &amp; Region',
      'cov.tab3.km': '40 – 80 km',
      'cov.feeLbl': 'Travel',
      'cov.roundTrip': 'Round trip',
      'cov.response': 'Reply within 24 h',
      'cov.toCalc': 'Select in calculator',
      'cov.select': 'Start request',
      'cov.dirN': 'North',
      'cov.dirE': 'East (toward A8)',
      'cov.dirS': 'South',
      'cov.dirW': 'West',

      'cov.p1.title': 'Augsburg &amp; immediate area (0 – 10 km)',
      'cov.p1.desc': 'Our home base — travel, tool transport, and parking are 100% included in your fixed quote.',
      'cov.p1.sub': 'Included',
      'cov.p1.d1t': 'Augsburg City',
      'cov.p1.d1': 'Innenstadt, Lechhausen, Göggingen, Haunstetten, Pfersee, Kriegshaber, Oberhausen, Hochzoll',
      'cov.p1.d2t': 'North &amp; West',
      'cov.p1.d2': 'Gersthofen, Neusäß, Stadtbergen, Diedorf, Gessertshausen, Täfertingen',
      'cov.p1.d3t': 'East',
      'cov.p1.d3': 'Friedberg, Kissing, Affing, Dasing (close range)',
      'cov.p1.d4t': 'South',
      'cov.p1.d4': 'Königsbrunn, Bobingen, Inningen, Bergheim',
      'cov.p1.note': '<strong>Fastest availability:</strong> Smaller builds (PAX, TV wall mounts, bath cabinets) can often be scheduled in Augsburg within the same week.',

      'cov.p2.title': 'Surrounding Area · All Directions (10 – 40 km)',
      'cov.p2.desc': 'Whether north, south, east, or west of Augsburg — one fair flat fee covers the entire round trip.',
      'cov.p2.d1': 'Meitingen, Wertingen, Donauwörth, Mertingen, Aichach, Schrobenhausen (South)',
      'cov.p2.d2': 'Mering, Adelzhausen, Odelzhausen, Fürstenfeldbruck (FFB), Olching, Dachau',
      'cov.p2.d3': 'Schwabmünchen, Untermeitingen, Kaufering, Landsberg am Lech, Buchloe',
      'cov.p2.d4': 'Zusmarshausen, Dinkelscherben, Burgau, Jettingen-Scheppach, Krumbach',
      'cov.p2.note': '<strong>Flat fee instead of a mileage meter:</strong> The +25 € applies once per visit — regardless of traffic or job duration.',

      'cov.p3.title': 'Munich &amp; Metro Region (40 – 80 km)',
      'cov.p3.desc': 'Regularly on the A8 across all of Munich as well as Ulm, Ingolstadt, and Starnberg — predictable with a fixed travel fee.',
      'cov.p3.d1t': 'Munich City',
      'cov.p3.d1': 'All districts: Pasing, Laim, Schwabing, Neuhausen, Sendling, Bogenhausen, Trudering',
      'cov.p3.d2t': 'Munich Suburbs',
      'cov.p3.d2': 'Germering, Puchheim, Starnberg, Gauting, Unterhaching, Taufkirchen, Garching, Haar',
      'cov.p3.d3t': 'West &amp; North',
      'cov.p3.d3': 'Günzburg, Neu-Ulm, Ulm, Ingolstadt, Neuburg a. d. Donau',
      'cov.p3.d4t': 'South &amp; over 80 km',
      'cov.p3.d4': 'Kaufbeuren, Weilheim, Mindelheim · Larger kitchen projects over 80 km on request',
      'cov.p3.note': '<strong>Fairly priced:</strong> The +45 € covers the full round trip from Augsburg with the tool van — no hourly traffic surcharge.',

      'cov.pol1t': 'Flat fee = Round trip',
      'cov.pol1': 'No mileage meter, no traffic surcharge. Your travel fee is locked upfront in your quote.',
      'cov.pol2t': 'Augsburg completely 0 €',
      'cov.pol2': 'Within Augsburg city &amp; immediate area (0–10 km) we charge zero transport fees.',
      'cov.pol3t': 'Tax-deductible (§ 35a EStG)',
      'cov.pol3': 'Travel costs are itemized separately on your invoice — 20% deductible when paid by bank transfer.',

      /* Craft Architecture */
      'craft.eyebrow': 'How I Work',
      'craft.title': 'Thoughtfully prepared, cleanly handed over',
      'craft.lead': 'Five standards that come included on every job — realistic, transparent, and with zero unpleasant surprises.',
      'craft.c1k': '01 · Equipment',
      'craft.c1b': 'Everything on board',
      'craft.s1': 'Pro bits &amp; drills',
      'craft.s2': 'Concrete &amp; brick anchors',
      'craft.s3': 'Drywall &amp; cavity anchors',
      'craft.s4': 'Worktop track-saw',
      'craft.c1t': 'Fully equipped — no hardware-store delays',
      'craft.c1d': 'A missing drill bit or weak stock anchors stall many builds. I arrive with full professional tools, a track-saw rail for laminate &amp; solid wood tops, and matched brand-name wall anchors.',
      'craft.c2k': '02 · Certified',
      'craft.c2h': 'Tested',
      'craft.c2s': 'Leak test incl.',
      'craft.c2t': 'Water hookup from one source',
      'craft.c2d': 'I connect sinks, faucets, low-pressure water heaters, siphons, dishwashers, and washing machines to existing shut-off valves and perform a full leak test on site.',
      'craft.c3k': '03 · Mechanics',
      'craft.c3b': 'Soft-Close',
      'craft.c3t': 'Doors &amp; drawers precision-tuned',
      'craft.c3d': 'At the end I align every hinge, front, and drawer runner evenly so everything glides smoothly and nothing rubs or sticks.',
      'craft.c4k': '04 · Wall Scan',
      'craft.c4b': 'Stud &amp; pipe finder',
      'craft.c4s': 'Drill point verified',
      'craft.c4t': 'Scan walls first, anchor safely',
      'craft.c4d': 'Before drilling a single hole for wall cabinets, PAX wardrobes, or TV mounts, I scan the wall for live wires and water pipes.',
      'craft.c5k': '05 · Cleanliness',
      'craft.c5b': 'Broom-clean',
      'craft.c5t': 'Dust extracted &amp; boxes folded',
      'craft.c5d': 'I extract drilling dust directly while working, fold all cardboard neatly, and hand over your room clean and ready to move into.',
      'craft.b1': 'Laminate &amp; solid wood',
      'craft.b2': 'Certified water &amp; 230V',
      'craft.b3': 'No 400V high-voltage · No stone/granite · No core drilling · No transport',
      'craft.cta': 'Open order calculator',

      /* Project Gallery (Section 10-B) */
      'gal.eyebrow': 'Gallery &amp; Projects',
      'gal.title': 'Real Installations Around Augsburg',
      'gal.lead': 'Clean seams, precise cuts, and aligned fronts — a selection of completed kitchen, furniture, wall, and outdoor builds.',
      'gal.f.all': 'All',
      'gal.f.kueche': 'Kitchens',
      'gal.f.moebel': 'PAX &amp; Furniture',
      'gal.f.wand': 'Wall &amp; Office',
      'gal.f.garten': 'Garden &amp; Outdoor',
      'gal.swipeHint': 'Tap to enlarge',
      'gal.showing': 'Showing {shown} of {total} projects',
      'gal.showMore': 'Show {n} more projects',
      'gal.showLess': 'Show less',
      'gal.photosCount': '{n} photos',
      'gal.emptyTitle': 'No projects in this category yet',
      'gal.emptyText': 'Check back soon or ask about your project directly via WhatsApp.',
      'gal.ctaTitle': 'Planning a similar project?',
      'gal.ctaText': 'Send your plan or a quick photo — you will get a clear fixed price upfront.',
      'gal.ctaBtn': 'Ask about your project',
      'gal.askSimilar': 'Request a similar project',

      /* Process & Prep Checklist */
      'process.eyebrow': 'Process',
      'process.title': 'Three simple steps to a finished build',
      'process.lead': 'Clear, personal, and predictable — from your first message to final inspection.',
      'process1.time': '~2 min effort',
      'process1.title': 'Send order sheet or photo',
      'process1.text': 'Build your task list above or simply send your IKEA plan or photos via WhatsApp. You will receive a clear fixed-price quote promptly.',
      'process1.foot': 'Binding fixed price upfront',
      'process2.time': 'On your date',
      'process2.title': 'Clean assembly on site',
      'process2.text': 'I arrive on time with full pro tools, drill with dust extraction, align all doors &amp; drawers, and leak-test water connections.',
      'process2.foot': '1:1 personally by the founder',
      'process3.time': '0 € upfront',
      'process3.title': 'Inspection &amp; invoice',
      'process3.text': 'Together we check every door, drawer, and hookup. Only once everything fits do you receive your itemized invoice (§ 35a EStG) — zero deposit.',
      'process3.foot': 'Free readjustment if needed',

      'prep.title': 'Quick pre-appointment checklist (optional)',
      'prep.i1t': 'Clear workspace',
      'prep.i1d': 'Room accessible with space to lay out flat-pack boxes.',
      'prep.i2t': '230V power &amp; light',
      'prep.i2d': 'Working power outlet available for saws, vacuum &amp; chargers.',
      'prep.i3t': 'Boxes &amp; plan on site',
      'prep.i3d': 'Delivery complete inside the room (IKEA plan handy).',
      'prep.i4t': 'Shut-off valves accessible',
      'prep.i4d': 'For water hookups: angle valves &amp; drain pipe unobstructed.',

      /* Quality & § 35a Tax Calculator */
      'qual.eyebrow': 'Quality Promise',
      'qual.title': 'What you can count on',
      'qual.lead': 'Four binding commitments and real tax savings on every invoice — complemented by verified customer reviews on MyHammer &amp; CHECK24.',
      'qual1.title': 'Fixed price upfront',
      'qual1.text': 'Quote = final price. No surprise add-ons when the scope matches your description.',
      'qual2.title': 'Zero deposit',
      'qual2.text': 'Invoice only after joint inspection. No upfront payment, zero risk.',
      'qual3.title': 'Fast response',
      'qual3.text': 'I usually reply the very same day with a concrete quote and date options.',
      'qual4.title': 'One contact person',
      'qual4.text': 'From your WhatsApp message to the finished build — no call center.',
      'tax.title': 'Get 20% back on your income tax',
      'tax.text': 'Private households in Germany can deduct 20% of labor &amp; travel costs from income tax — simply submit my itemized invoice paid via bank transfer.',
      'tax.inputLbl': 'Sample order (labor + travel)',
      'tax.resLbl': 'Potential tax credit (20%)',
      'tax.effLbl': 'Effective net cost approx.',
      'tax.note': 'Applies to private households in Germany paying cashlessly by bank transfer, up to 1,200 € tax credit/year. Not tax advice.',

      /* Verified Profiles & Reviews Hub (Section 12-B) */
      'rev.eyebrow': 'Customer Reviews &amp; Profiles',
      'rev.title': 'Independently Reviewed on MyHammer &amp; CHECK24',
      'rev.lead': 'All public customer reviews can be found directly on my verified tradesperson profiles — transparent and unfiltered.',
      'rev.mhSub': 'Tradesperson Profile · Raphael Lezius',
      'rev.mhDesc': 'See real reviews, completed jobs, and services directly on my official MyHammer profile.',
      'rev.c24Sub': 'Specialist Profile · Raphis Möbelmontage',
      'rev.c24Desc': 'Independent customer feedback, service overview, and direct contact on my CHECK24 profile.',
      'rev.viewProfile': 'View profile &amp; reviews',
      'rev.f.all': 'All reviews',
      'rev.legalNote': '<strong>Transparency note:</strong> Excerpts shown here come from our external profiles on MyHammer and CHECK24. Review authenticity checks are performed by the respective platform (where labeled accordingly) — use the links above to view the full original listings.',
      'rev.hubKicker': 'Already worked together?',
      'rev.hubTitle': 'Share your experience — it helps enormously',
      'rev.hubText': 'A short, honest review on MyHammer or CHECK24 takes under a minute and helps other customers in Augsburg &amp; Munich. Or send feedback &amp; photos directly via WhatsApp.',
      'rev.btnMh': 'Review on MyHammer',
      'rev.btnC24': 'Review on CHECK24',
      'rev.btnWa': 'Direct feedback',
      'rev.emptyTitle': 'All reviews available on the profiles',
      'rev.emptyText': 'Use the links above to read current reviews directly on MyHammer and CHECK24.',

      /* FAQ */
      'faq.eyebrow': 'FAQ',
      'faq.title': 'Clear answers before you book',
      'faq.lead': 'Everything about fixed pricing, countertops, certified water hookups, IKEA systems, and invoicing — no fine print.',
      'faq.cardTitle': 'Question not listed?',
      'faq.cardSpeed': 'Reply usually in 2–4 hrs',
      'faq.cardText': 'Send a quick photo of your room, furniture, or IKEA plan — I will tell you right away what is possible and what it costs.',
      'faq.cardWa': 'Ask quickly via WhatsApp',
      'faq.cardCalc': 'Open order calculator',
      'faq.meta1': 'Non-binding',
      'faq.meta2': 'Direct with Raphael',
      'faq.search': 'Search keyword … (e.g. countertop, water, VÅGLIG, tax, teardown)',
      'faq.popular': 'Popular:',
      'faq.hint2': 'Countertop',
      'faq.hintWater': 'Water hookup',
      'faq.hint3': 'Tax § 35a',
      'faq.hint4': 'Dust-free',
      'faq.cat.all': 'All',
      'faq.cat.preise': 'Pricing &amp; Invoice',
      'faq.cat.montage': 'Kitchen &amp; Assembly',
      'faq.cat.ablauf': 'Dates &amp; Process',
      'faq.cat.garantie': 'Safety &amp; Warranty',
      'faq.expandAll': 'Expand all',

      'faq.q1': 'How is the fixed price calculated — and what does travel cost?',
      'faq.a1': 'Complete kitchens are transparently priced by the running meter (<strong>200 € / m</strong>), while furniture &amp; wall mounts follow clear base rates (<strong>95 € / hr</strong>, repairs <strong>75 € / hr</strong>, disassembly only <strong>85 € / hr</strong>; 95 € minimum order). Once you send your order sheet or photos, you get a <strong>binding fixed price upfront</strong>. Round-trip travel is <strong>0 € in Augsburg</strong>, <strong>+25 € in the surrounding area (10–40 km)</strong>, and <strong>+45 € in Munich &amp; region</strong>.',
      'faq.a1Link': 'Build your order list in the calculator now',
      'faq.q2': 'When and how do I pay — is the installation tax-deductible?',
      'faq.a2': 'Payment is due <strong>only after joint final inspection</strong> — zero deposit, zero upfront payment. You receive an itemized invoice and pay conveniently <strong>cashlessly via bank transfer, credit card, or PayPal</strong> (no cash accepted).',
      'faq.a2Note': '<strong>Tax tip (§ 35a EStG):</strong> When paying an invoice by bank transfer, private households in Germany can claim 20% of labor and travel costs as household-related tradesperson services on their tax return.',
      'faq.q3': 'Are pro tools, wall scanning, and wall anchors included?',
      'faq.a3': 'Yes. I bring full professional tools, electronic pipe/wire detectors, laser levels, and brand-name anchors for concrete &amp; brick. Wall anchoring for PAX wardrobes, upper cabinets, and TV mounts is included. Only specialty drywall cavity anchors (+15 € flat for wall cabinets) or crumbling old plaster are coordinated transparently beforehand.',
      'faq.q4': 'Which brands do you assemble — including IKEA METOD with third-party dishwashers?',
      'faq.a4': 'Brand-independent: <strong>IKEA</strong> (METOD, PAX incl. sliding doors &amp; upright builds, BESTÅ, PLATSA, MALM, HEMNES), fitted kitchens from <strong>Nobilia, Nolte, Pino</strong>, and furniture from <strong>XXXLutz, Segmüller, Höffner, Home24 &amp; Westwing</strong>. Tricky setups like <strong>third-party dishwashers in IKEA METOD (VÅGLIG / slide hinge)</strong> or undrilled IKEA fronts are handled cleanly.',
      'faq.q5': 'Do you cut countertops &amp; connect water and appliances?',
      'faq.a5': 'Yes — I handle custom cuts on <strong>laminate &amp; solid-wood worktops</strong> (Old → New, window-sill integration, pipe notches, sink, hob, Bora, 35 mm tap holes), <strong>certified leak-tested water hookups</strong> (sink, faucet, low-pressure boiler, siphon, dishwasher, washer), and <strong>plug-in 230V appliances</strong>.',
      'faq.a5Note': '<strong>Clear boundaries:</strong> 400V high-voltage wiring (ovens/hobs), gas lines, in-wall plumbing changes, granite/stone/ceramic tops, masonry core drilling, and furniture transport remain with licensed specialists.',
      'faq.a5Link': 'View all countertop &amp; water options',
      'faq.q6': 'How clean do you work — and do you haul away boxes or old furniture?',
      'faq.a6': 'I drill and saw with <strong>active dust extraction (low-dust)</strong> and leave your space broom-clean. All cardboard boxes are neatly folded. You can optionally add <strong>packaging &amp; cardboard disposal (+90 €)</strong> in the calculator. <strong>Note:</strong> Disassembly-only service (85 € / hr) never includes old-furniture haul-away or moving transport.',
      'faq.q7': 'How fast can I get an appointment — including evenings or Saturdays?',
      'faq.a7': 'You usually receive a quote with concrete dates within 24 hours — smaller jobs in Augsburg often fit in <strong>the very same week</strong>. Regular hours are Mon–Fri 18:00 to 20:00; <strong>Saturday appointments</strong> are available on request with a weekend flat fee (<strong>+60 €</strong>).',
      'faq.q8': 'What do I need to prepare — and what if my delivery is delayed?',
      'faq.a8': 'Please ensure clear access, enough floor space to lay out packages, a 230V power outlet, and nearby parking if possible. <strong>Delivery delayed?</strong> No problem — you can reschedule free of charge up to 24 hours before your appointment.',
      'faq.q9': 'What happens if a manufacturer part is missing or damaged on arrival?',
      'faq.a9': 'I immediately document the defect with photos for your retailer claim and assemble everything that can be safely built without the missing part. Once the replacement arrives, we schedule a brief follow-up visit to finish up.',
      'faq.q10': 'How does handover work — and what if something needs adjusting later?',
      'faq.a10': 'At completion we inspect every door, drawer, anchor, and water connection together. If any door or runner settles afterward, I return and <strong>readjust it free of charge</strong>. Warranty covers workmanship, not manufacturer or material defects.',
      'faq.emptyTitle': 'No matching answer found',
      'faq.empty': 'Send your question directly via WhatsApp — I will reply personally.',
      'faq.emptyBtn': 'Ask this question via WhatsApp',

      /* Closing CTA */
      'cta.kicker': 'Augsburg · Surrounding Area · Munich · Slots available',
      'cta.title': 'Ready for an installation that fits right?',
      'cta.text': 'Build your task list like a shopping receipt or simply send your IKEA plan via WhatsApp — fast, fair, and 0 € upfront.',
      'cta.btn1': 'Build order sheet',
      'cta.btn2': 'Send plan via WhatsApp',
      'cta.t1': 'Fixed price upfront',
      'cta.t2': 'Zero deposit',
      'cta.t3': 'Invoice (§ 35a EStG)',
      'cta.t4': 'Direct with Raphael',

      /* Footer (icons sit outside data-i18n spans) */
      'footer.brandsKicker': 'Brand-independent assembly · Experienced with all major brands',
      'footer.brandsCount': '25+ Furniture &amp; Kitchen Systems',
      'footer.brandsDisclaimer': 'Independent assembly service: All brand and manufacturer names listed belong to their respective trademark owners and are used solely to describe our brand-independent installation services.',
      'footer.statusOpen': 'Available now',
      'footer.statusAway': 'Currently away · WhatsApp 24/7',
      'footer.desc': 'Kitchen and furniture assembly from Augsburg in all directions up to Munich. Fixed price upfront, certified water hookup, low-dust, and assembled 1:1 personally.',
      'footer.payTitle': 'Payment after inspection',
      'footer.noCash': 'No cash payments',
      'footer.payBill': 'Invoice (Bank transfer)',
      'footer.payCard': 'Credit card',
      'footer.payTax': '100% cashless with itemized invoice — directly tax-deductible in Germany (§ 35a EStG).',
      'footer.col4': 'Direct Contact',
      'footer.reply24': 'Reply &lt; 24 h',
      'footer.waSub': 'Fastest way · Send photos &amp; IKEA plan',
      'footer.phoneSub': 'Call · Callback available',
      'footer.mailSub': 'For PDF plans, quotes &amp; inquiries',
      'footer.hours': 'Mon – Fri · 18:00 – 20:00',
      'footer.hoursSub': 'Saturday slots on request (+60 €) · 0 € upfront',
      'footer.colArea': 'Coverage Area',
      'footer.baseShort': 'Base: Augsburg',
      'footer.z1Label': 'Augsburg &amp; close range',
      'footer.freeTravel': '0 € travel',
      'footer.z2Label': 'Surrounding area (10–40 km · all dir.)',
      'footer.z3Label': 'Munich &amp; region',
      'footer.areaNote': 'Tap any zone to apply it straight to the order calculator. Flat fee always covers the full round trip.',
      'footer.col1': 'Services &amp; Rates',
      'footer.link.kueche': 'Complete kitchen installation',
      'footer.link.platte': 'Countertops &amp; custom cuts',
      'footer.link.bad': 'Water, silicone &amp; backsplash',
      'footer.link.diy': 'Wall cabinets, hood &amp; DIY',
      'footer.link.pax': 'IKEA PAX, OTTO, JYSK &amp; furniture',
      'footer.link.wand': 'TV, acoustic wall &amp; bath',
      'footer.link.repair': 'Repair &amp; fine adjustment',
      'footer.link.demontage': 'Disassembly only (no transport)',
      'footer.col2': 'Overview',
      'footer.link.calc': 'Order calculator',
      'footer.link.coverage': 'Coverage area &amp; travel',
      'footer.link.ba': 'How I work &amp; standards',
      'footer.link.process': 'Process &amp; preparation',
      'footer.link.quality': 'Quality &amp; § 35a tax tip',
      'footer.link.faq': 'Frequently asked questions (FAQ)',
      'footer.colScope': 'Clear Boundaries &amp; Privacy',
      'footer.boundsTitle': 'Service boundaries',
      'footer.boundsText': 'No 400V high-voltage wiring, no gas, no natural stone/granite, no core drilling, and no furniture transport.',
      'footer.privTitle': 'Zero Tracking · 100% Local',
      'footer.privText': 'This website sets no advertising cookies. Your order sheet is stored strictly locally on your device.',
      'footer.resetLocal': 'Clear local browser data',
      'footer.colLegal': 'Legal (Germany)',
      'footer.link.impressum': 'Legal Notice (Impressum)',
      'footer.link.datenschutz': 'Privacy Policy (DSGVO)',
      'footer.link.agb': 'Terms &amp; Conditions (AGB)',
      'footer.link.widerruf': 'Right of Withdrawal',
      'footer.link.agbShort': 'Terms (AGB)',
      'footer.link.widerrufShort': 'Withdrawal',
      'footer.priceLegal': 'Prices shown are non-binding estimates incl. statutory VAT or VAT-exempt under § 19 UStG (small-business rule) — the individual fixed-price quote governs.',
      'footer.cashlessLegal': 'Billing is exclusively cashless (invoice/bank transfer, credit card, or PayPal).',
      'footer.bottomNote': 'Augsburg, Surrounding Area &amp; Munich',

      /* Modals, Toasts & Floating Pill */
      'toast.copied': 'Copied',
      'toast.listCopied': 'Order list copied',
      'toast.zoneApplied': 'Travel zone applied',
      'toast.preset': 'Quick-start preset loaded',
      'toast.cleared': 'Order sheet cleared',
      'toast.modalAdded': 'Added to order sheet',
      'toast.noResults': 'No results',
      'toast.removed': 'Item removed',
      'toast.storageCleared': 'Local browser data cleared',
      'modal.desc': 'Pick the tasks you want to add to your order sheet.',
      'modal.hint': 'Nothing is forced — click only what you truly need.',
      'modal.subtotal': 'Subtotal',
      'modal.addLbl': 'Add to order sheet',
      'modal.calc': 'Open calculator',
      'modal.close': 'Close',
      'float.label': 'items'
    }
  };

  /* ═══════════════════════════════════════════════════════════════
     01.03 · SERVICE CATALOG SCHEMA (6 AISLES · 18 GROUPS)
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
                kw: 'küche einbauküche küchenzeile metod nobilia nolte pino schüller häcker burger küchenmontage kitchen fitted',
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
                kw: 'gebrauchte küche kleinanzeigen umzugsküche wiederaufbau used secondhand kitchen',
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
                kw: 'insel halbinsel kochinsel island peninsula',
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
                kw: 'hochschrank geräteturm vorratsschrank besenschrank tall unit tower'
              },
              {
                id: 'k_corner_mech', type: 'quantity', priceModel: 'perUnit', price: 45,
                unit: { de: 'Stk.', en: 'x' }, min: 1, max: 4, step: 1, icon: 'i-angle',
                de: { title: 'Eck-Karussell, LeMans & Apothekerschrank', desc: 'Montage & Feinjustierung komplexer Schwenk- und Vollauszugs-Beschläge.' },
                en: { title: 'Corner carousel, LeMans & pull-out pantry', desc: 'Assembly & tuning of complex corner or larder pull-out hardware.' },
                kw: 'karussell lemans apotheker apothekerschrank eckschrank corner pantry'
              },
              {
                id: 'k_trash_sys', type: 'toggle', priceModel: 'fixed', price: 40, icon: 'i-recycle',
                de: { title: 'Einbau-Müllsystem', desc: 'Blanco, Hailo, Naber oder IKEA HÅLLBAR sauber im Spülenauszug montiert.' },
                en: { title: 'Built-in waste sorting system', desc: 'Blanco, Hailo, Naber or IKEA HÅLLBAR fitted in sink drawer.' },
                kw: 'müllsystem mülleimer trennsystem blanco hailo naber hallbar hållbar waste'
              },
              {
                id: 'k_handles_drill', type: 'toggle', priceModel: 'fixed', price: 45, icon: 'i-screw',
                de: { title: 'Griffe & Knöpfe bohren (ungebohrte Fronten)', desc: 'Millimetergenau mit Bohrschablone (typisch bei IKEA METOD Fronten).' },
                en: { title: 'Drill handles & knobs (undrilled fronts)', desc: 'Precision jig drilling (standard for IKEA METOD fronts).' },
                kw: 'griffe bohren knöpfe schablone fronten griffleiste handles knobs',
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
                kw: 'innenschublade maximera softclose dämpfer besteckeinsatz inner drawer'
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
                kw: 'deckseite sichtwange wange förbattra forbattra cover panel'
              },
              {
                id: 'k_fillers', type: 'quantity', priceModel: 'perUnit', price: 30,
                unit: { de: 'Stk.', en: 'x' }, min: 1, max: 6, step: 1, icon: 'i-wood',
                de: { title: 'Passblenden an schiefe Wand anpassen', desc: 'Exaktes Anreißen, Zuschneiden & Versiegeln für volle Tür-Öffnungsfreiheit.' },
                en: { title: 'Scribe & fit wall filler strips', desc: 'Precision scribing to crooked walls so doors open freely.' },
                kw: 'passblende passleiste blende wandabschluss schiefe wand filler'
              },
              {
                id: 'k_crown', type: 'meter', priceModel: 'perMeter', price: 30,
                unit: { de: 'lfm', en: 'm' }, min: 1, max: 10, step: 0.5, icon: 'i-sparkle',
                de: { title: 'Kranzprofil & Dekor-/Lichtleiste (auf Gehrung)', desc: 'Obere Kranzleisten & untere Lichtblenden an Hängeschränken sauber auf Gehrung.' },
                en: { title: 'Crown & under-cabinet light molding', desc: 'Mitred top cornices & bottom light valances on wall cabinets.' },
                kw: 'kranzprofil kranzleiste dekorleiste lichtleiste lichtblende gehrung molding'
              },
              {
                id: 'k_steam', type: 'toggle', priceModel: 'fixed', price: 20, icon: 'i-shield',
                de: { title: 'Dampfsperrblech (über Geschirrspüler)', desc: 'Feuchtigkeitsschutz unter der Arbeitsplatte gegen Aufquellen (FIXA).' },
                en: { title: 'Steam barrier plate (above dishwasher)', desc: 'Protects underside of worktop from moisture swelling.' },
                kw: 'dampfsperre dampfsperrblech fixa schutz spülmaschine steam'
              },
              {
                id: 'k_vent_grid', type: 'toggle', priceModel: 'fixed', price: 25, icon: 'i-fan',
                de: { title: 'Sockel-Lüftungsgitter ausschneiden', desc: 'Belüftungsausschnitt im Sockel für Einbau-Kühlschrank oder Muldenlüfter.' },
                en: { title: 'Plinth ventilation grille cutout', desc: 'Airflow vent cutout in plinth for built-in fridge or downdraft hob.' },
                kw: 'lüftungsgitter sockelgitter sockel belüftung kühlschrank vent'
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
                kw: 'alte arbeitsplatte ausbauen tausch demontage remove old worktop',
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
                kw: 'neue arbeitsplatte zuschnitt sägen laminat massivholz echtholz new countertop worktop',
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
                kw: 'eckverbindung arbeitsplattenverbindung fräsung verbinder gehrung ecke joint',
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
                kw: 'umleimer kante kantenumleimer schnittkante edge banding'
              },
              {
                id: 'p_oil', type: 'toggle', priceModel: 'fixed', price: 45, icon: 'i-sparkle',
                de: { title: 'Massivholzplatte feinschleifen & ölen', desc: 'Erstölung für Feuchtigkeitsschutz auf Echtholzplatten (Öl bauseits).' },
                en: { title: 'Sand & oil solid-wood worktop', desc: 'Initial protective oiling on solid wood tops.' },
                kw: 'massivholz ölen schleifen echtholz oil wood'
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
                kw: 'spülenausschnitt spüle ausschnitt spülbecken sink cutout',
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
                kw: 'kochfeldausschnitt kochfeld induktion ceran herdplatte hob cutout',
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
                kw: 'hahnloch 35mm seifenspender exzenter wasserhahn loch bohren faucet hole',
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
                kw: 'steckdose versenkbar kabeldurchlass arbeitsplatte socket grommet'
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
                kw: 'fensterbank fensternische fenster window sill bay',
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
                kw: 'ausklinkung rohrkasten säule schacht vorsprung notch'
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
                kw: 'theke überstand frühstücksbar stützfuß bar overhang'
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
                kw: 'spüle spülbecken armatur wasserhahn siphon boiler niederdruck wasser sink tap',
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
                kw: 'armatur tauschen wasserhahn mischbatterie brause faucet',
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
                kw: 'geschirrspüler spülmaschine geschirrspülmaschine aquastop vaglig våglig dishwasher',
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
                kw: 'waschmaschine trockner waschtrockner zwischenbaurahmen washer dryer',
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
                kw: 'verteiler y-stück doppelanschluss eckventil abfluss splitter'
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
                kw: 'wandabschlussleiste wal abschlussleiste leiste'
              },
              {
                id: 'w_silicone', type: 'toggle', priceModel: 'fixed', price: 45, icon: 'i-bubble',
                de: { title: 'Sanitär-Silikonfuge (Arbeitsplatte / Spüle)', desc: 'Schimmelresistente, saubere Abschlussfuge gegen Feuchtigkeit.' },
                en: { title: 'Waterproof silicone sealing', desc: 'Mold-resistant clean bead along worktop and sink.' },
                kw: 'silikonfuge silikon verfugen abdichten fuge silicone',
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
                kw: 'steckdose ausschnitt rückwand 68mm lochsäge socket cutout'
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
                kw: 'hängeschrank oberschrank wandschrank aufhängen dübel rigips altbau cabinet',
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
                kw: 'aufhängeschiene metod schiene wandschiene rail'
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
                kw: 'unterbauhaube dunstabzug dunstabzugshaube hood'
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
                kw: 'einbaukühlschrank kühlschrank gefrierkombi schlepptür festtür fridge freezer',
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
                kw: 'backofen mikrowelle wärmeschublade 230v steckerfertig oven microwave'
              },
              {
                id: 'd_vaglig_only', type: 'toggle', priceModel: 'fixed', price: 65, icon: 'i-swap',
                de: { title: 'Fremd-Geschirrspüler-Front in IKEA METOD (VÅGLIG)', desc: 'Mehrteilige Fronten mit VÅGLIG-Schiene oder Gleitscharnier exakt montieren.' },
                en: { title: 'Third-party dishwasher front in IKEA METOD (VÅGLIG)', desc: 'Align multi-panel fronts with VÅGLIG rail or slide hinge.' },
                kw: 'vaglig våglig behjälplig fremdgeschirrspüler bosch siemens miele front'
              },
              {
                id: 'd_panels', type: 'toggle', priceModel: 'fixed', price: 85, icon: 'i-wood',
                de: { title: 'Passblenden, Deckseiten & Sockel fertigstellen', desc: 'Alle restlichen Blenden und Sockelleisten sauber auf Maß schneiden.' },
                en: { title: 'Cut & finish fillers, panels & plinths', desc: 'Trim and mount all remaining fillers and toe-kicks.' },
                kw: 'passblenden sockelleiste sockel deckseiten finish plinth'
              },
              {
                id: 'd_led', type: 'toggle', priceModel: 'fixed', price: 45, icon: 'i-bulb',
                de: { title: 'Unterbau-LED / MITTLED Arbeitsplattenlicht (230V)', desc: 'Steckerfertige LED-Leisten, TRÅDFRI-Treiber & unsichtbare Kabelführung.' },
                en: { title: 'Under-cabinet LED / MITTLED lighting (230V)', desc: 'Plug-in LED bars, driver & clean concealed cabling.' },
                kw: 'unterbau led mittled tradfri licht beleuchtung lampe led strip'
              },
              {
                id: 'd_fronts', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 12, step: 0.5, icon: 'i-sparkle',
                de: { title: 'Küchen-Makeover (Fronten & Griffe tauschen)', desc: 'Alte Fronten gegen neue tauschen, Griffe bohren & alles neu ausrichten.' },
                en: { title: 'Kitchen makeover (swap fronts & handles)', desc: 'Replace old doors/drawers, drill handles & realign.' },
                kw: 'fronten tauschen makeover griffe küchenfronten fronts'
              },
              {
                id: 'd_tune', type: 'toggle', priceModel: 'fixed', price: 65, icon: 'i-tool',
                de: { title: 'Alle Küchentüren & Schubladen nachjustieren', desc: 'Fugenbild begradigen, Soft-Close & hängende Fronten komplett einstellen.' },
                en: { title: 'Full kitchen door & drawer tune-up', desc: 'Even out gaps, soft-close dampers & sagging fronts.' },
                kw: 'türen scharniere schubladen fugenbild justieren einstellen adjust'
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
                kw: 'ikea pax kleiderschrank schiebetüren stehend schrank wardrobe sliding',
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
                kw: 'komplement pax schubladen innenausbau kleiderstange'
              },
              {
                id: 'm_ikea_led', type: 'toggle', priceModel: 'fixed', price: 55, icon: 'i-bulb',
                de: { title: 'ÖVERSIDAN / MITTLED Schranklicht (230V)', desc: 'Steckerfertige IKEA-LED-Leisten, TRÅDFRI-Treiber & saubere Kabelführung.' },
                en: { title: 'ÖVERSIDAN / MITTLED lighting (230V)', desc: 'Plug-in IKEA LED strips, TRÅDFRI driver & clean cable routing.' },
                kw: 'översidan mittled tradfri led licht beleuchtung pax'
              },
              {
                id: 'm_ikea_besta', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 10, step: 0.5, icon: 'i-tv',
                de: { title: 'BESTÅ TV-Bank & Wandkombination', desc: 'Korpusse, Drucktüröffner, Soft-Close, Fronten ausrichten & Aufhängeschienen.' },
                en: { title: 'BESTÅ TV unit & wall combo', desc: 'Frames, push-openers, soft-close, aligned fronts & wall rails.' },
                kw: 'besta bestå tv bank lowboard hängeschrank schrankwand'
              },
              {
                id: 'm_ikea_classics', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 10, step: 0.5, icon: 'i-box',
                de: { title: 'MALM, HEMNES, KALLAX & BILLY', desc: 'Kommoden, Bücherregale, Vitrinentüren, Schubladenschränke & Kippschutz.' },
                en: { title: 'MALM, HEMNES, KALLAX & BILLY', desc: 'Dressers, bookcases, glass doors, drawers & anti-tip anchor.' },
                kw: 'malm hemnes kallax billy alex kommode bücherregal regal dresser bookcase'
              },
              {
                id: 'm_ikea_platsa', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 10, step: 0.5, icon: 'i-door',
                de: { title: 'PLATSA, IVAR & SKYTTA Schiebetüren', desc: 'Modulare Stauraumsysteme für Dachschrägen, Flur, Abstellraum & Raumteiler.' },
                en: { title: 'PLATSA, IVAR & SKYTTA systems', desc: 'Modular storage for sloped ceilings, hallways & room dividers.' },
                kw: 'platsa ivar skytta dachschräge schiebetür raumteiler'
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
                kw: 'bett boxspring boxspringbett stauraumbett gasdruckfeder bettkasten lattenrost bed'
              },
              {
                id: 'm_sliding_wardrobe', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 2, max: 12, step: 0.5, icon: 'i-door',
                de: { title: 'Schwebetüren- & Marken-Kleiderschrank', desc: 'XXXLutz, Segmüller, Höffner, Rauch & Nolte – inkl. Türdämpfer & Ausrichtung.' },
                en: { title: 'Sliding-door & branded wardrobe', desc: 'XXXLutz, Segmüller, Höffner, Rauch & Nolte – incl. dampers & alignment.' },
                kw: 'schwebetürenschrank schwebetür kleiderschrank xxxlutz segmüller höffner rauch'
              },
              {
                id: 'm_kids', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 10, step: 0.5, icon: 'i-baby',
                de: { title: 'Kinderzimmer, Hochbett & Wickelkommode', desc: 'Etagen-, Haus- & Hochbetten, Babybetten, Wickelaufsatz & sichere Wandanker.' },
                en: { title: 'Kids room, loft bed & changing table', desc: 'Bunk/loft/house beds, cribs, changing units & wall safety anchors.' },
                kw: 'kinderzimmer kinderbett hochbett etagenbett wickelkommode wickeltisch babybett kids'
              },
              {
                id: 'm_sofa', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-sofa',
                de: { title: 'Sofa, Wohnlandschaft & Schlafsofa', desc: 'Verbindungsbeschläge, Füße, Armlehnen, Bettfunktion & Auspacken.' },
                en: { title: 'Sofa, sectional & sleeper couch', desc: 'Connector brackets, legs, armrests & fold-out mechanisms.' },
                kw: 'sofa couch wohnlandschaft schlafsofa ecksofa sessel'
              },
              {
                id: 'm_living_wall', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 10, step: 0.5, icon: 'i-box',
                de: { title: 'Wohnwand, Sideboard & Vitrine', desc: 'Home24, Westwing, OTTO, JYSK – inkl. Wandhängung, Glasböden & 230V-LED.' },
                en: { title: 'Living wall, sideboard & display cabinet', desc: 'Home24, Westwing, OTTO, JYSK – incl. wall mounting & plug-in LED.' },
                kw: 'wohnwand schrankwand sideboard vitrine kommode home24 westwing otto jysk'
              },
              {
                id: 'm_dining', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-wood',
                de: { title: 'Esstisch (auch Auszug) & Stuhl-Set', desc: 'Massivholz-, Keramik- oder Ausziehtisch sauber nivelliert plus Stühle.' },
                en: { title: 'Dining table (extendable) & chair set', desc: 'Solid wood or extendable table leveled plus chair assembly.' },
                kw: 'esstisch tisch ausziehtisch stühle esszimmer dining table chairs'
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
                kw: 'schreibtisch steh sitz höhenverstellbar elektrisch flexispot ergotopia büro office desk'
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
                kw: 'kabelmanagement kabelwanne kabelkanal steckdosenleiste homeoffice cable'
              },
              {
                id: 'm_office_monitor', type: 'quantity', priceModel: 'perUnit', price: 35,
                unit: { de: 'Arm', en: 'arm' }, min: 1, max: 6, step: 1, icon: 'i-monitor',
                de: { title: 'Monitorarm (Einzel / Dual) & PC-Halter', desc: 'Tischklemme oder Durchtisch-Montage, Gasfeder-Einstellung & VESA-Ausrichtung.' },
                en: { title: 'Monitor arm (single/dual) & CPU mount', desc: 'Clamp or grommet mount, gas-spring tension & VESA alignment.' },
                kw: 'monitorarm bildschirm halterung vesa pc halterung monitor arm'
              },
              {
                id: 'm_office_storage', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 12, step: 0.5, icon: 'i-folder',
                de: { title: 'Aktenschränke, Rollcontainer & Bürostühle', desc: 'Stahl-/Holz-Aktenschränke, Regalsysteme & ergonomische Drehstühle.' },
                en: { title: 'Filing cabinets, pedestals & office chairs', desc: 'Steel/wood cabinets, shelving units & ergonomic task chairs.' },
                kw: 'aktenschrank rollcontainer bürostuhl drehstuhl ergonomisch regal office chair'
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
                kw: 'gartenmöbel lounge terrasse polyrattan kissenbox tisch stühle patio'
              },
              {
                id: 'm_garden_shed', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 3, max: 16, step: 0.5, icon: 'i-house',
                de: { title: 'Gerätehaus & Metall-/Holzschuppen', desc: 'Biohort, Keter & Baumarkt-Gerätehäuser auf vorbereitetem Fundament aufbauen.' },
                en: { title: 'Garden shed (metal / resin / wood)', desc: 'Biohort, Keter & DIY sheds assembled on a prepared base.' },
                kw: 'gerätehaus gartenhaus schuppen biohort keter fahrradgarage shed'
              },
              {
                id: 'm_garden_pavilion', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 2, max: 12, step: 0.5, icon: 'i-house',
                de: { title: 'Pavillon & Alu-Pergola (inkl. Verschraubung)', desc: 'Lamellen-Pergola oder Gartenpavillon montieren & auf Terrasse/Fundament dübeln.' },
                en: { title: 'Gazebo & aluminum pergola', desc: 'Louvered pergola or gazebo assembly & terrace anchoring.' },
                kw: 'pavillon pergola lamellen überdachung garten gazebo'
              },
              {
                id: 'm_garden_beds', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-tree',
                de: { title: 'Hochbeete, Komposter & Gewächshaus', desc: 'Metall-/Holz-Hochbeete inkl. Wühlmausgitter & Noppenfolie sowie kleine Gewächshäuser.' },
                en: { title: 'Raised beds, composter & greenhouse', desc: 'Metal/wood raised beds with liner & small garden greenhouses.' },
                kw: 'hochbeet gewächshaus komposter pflanzkübel garten raised bed'
              },
              {
                id: 'm_garden_balcony', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 6, step: 0.5, icon: 'i-window',
                de: { title: 'Balkon-Sichtschutz, Klemmmarkise & Möbel', desc: 'Bohrfreie Klemmmarkise, Seitenmarkise, Sichtschutzmatten & Balkon-Klapptische.' },
                en: { title: 'Balcony privacy screen, clamp awning & set', desc: 'No-drill clamp awning, side screen, privacy panels & balcony sets.' },
                kw: 'balkon sichtschutz klemmmarkise seitenmarkise markise balkonmöbel balcony'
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
                kw: 'tv fernseher wandhalterung wandmontage schwenkbar dübel wall mount',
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
                kw: 'akustik akustikpaneele akustikwand holzpaneele lamellen steckdose acoustic'
              },
              {
                id: 'b_curtain', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 8, step: 0.5, icon: 'i-window',
                de: { title: 'Gardinenstangen & Betondecken-Schienen', desc: 'Auch harte Betondecken (Bohrhammer mit Absaugung), Vorhangschienen & Seilsysteme.' },
                en: { title: 'Curtain rods & concrete ceiling rails', desc: 'Incl. hard concrete ceilings (dust-extracted hammer drill) & track rails.' },
                kw: 'gardinen gardinenstange betondecke decke bohren schiene vorhang curtains'
              },
              {
                id: 'b_blinds', type: 'quantity', priceModel: 'perUnit', price: 35,
                unit: { de: 'Fenster', en: 'window' }, min: 1, max: 12, step: 1, icon: 'i-window',
                de: { title: 'Plissees, Rollos & Jalousien', desc: 'Geklemmt am Fensterflügel oder sauber in Laibung/Wand verschraubt.' },
                en: { title: 'Pleated shades, roller & Venetian blinds', desc: 'Clamp-on frame fit or clean reveal/wall mounting.' },
                kw: 'plissee plissees rollo jalousie sonnenschutz fenster blinds'
              },
              {
                id: 'b_shelves', type: 'hour', priceModel: 'perHour', price: 95,
                unit: { de: 'Std.', en: 'hr' }, min: 1, max: 8, step: 0.5, icon: 'i-hook',
                de: { title: 'Wandregale, Spiegel & Galeriewand', desc: 'Schweberegale (LACK), schwere Wandspiegel, Bilderleisten & Garderobenhaken.' },
                en: { title: 'Wall shelves, mirrors & gallery wall', desc: 'Floating shelves, heavy mirrors, picture ledges & coat racks.' },
                kw: 'regale wandregal spiegel bilder galeriewand garderobe bohren shelves mirror'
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
                kw: 'waschtisch unterschrank waschbecken badblock badmöbel ikea ängsjön bath'
              },
              {
                id: 'b_bath_mirror', type: 'toggle', priceModel: 'fixed', price: 75, icon: 'i-mirror',
                de: { title: 'Spiegelschrank / Badspiegel (Fliesenbohrung)', desc: 'Rissfreies Bohren in Fliesen/Fugen, exakt ausgerichtet (ohne 230V-Festverdrahtung).' },
                en: { title: 'Mirror cabinet / bath mirror (tile drill)', desc: 'Crack-free tile/grout drilling, leveled (no hardwired electrical).' },
                kw: 'spiegelschrank badspiegel spiegel fliesen bohren mirror'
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
                kw: 'türen ausrichten einstellen hängend klemmt pax küche'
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

  /* ═══════════════════════════════════════════════════════════════
     01.05 · VERIFIED PLATFORM STATS & REVIEWS (populate with real data)
     ═══════════════════════════════════════════════════════════════ */
  App.PLATFORM_STATS = {
    myhammer: null, /* e.g. { rating: '5.0', count: 12 } */
    check24: null
  };

  App.REVIEWS = [];
  /* Example entry:
  {
    platform: 'myhammer', // 'myhammer' | 'check24'
    rating: 5,
    author: 'M. Weber',
    location: 'Augsburg',
    date: '2026-10',
    published: true,
    service: { de: 'Küchenmontage', en: 'Kitchen assembly' },
    text: { de: '...', en: '...' }
  }
  */

  /* ═══════════════════════════════════════════════════════════════
     01.06 · PROJECT GALLERY DATA (31 Live Projects · 35 Photos)
     Synced 1:1 to all 35 clean .webp files in /images/projekte/
     Category breakdown: 11 Küchen · 11 PAX & Möbel · 6 Wand & Büro · 3 Garten
     ═══════════════════════════════════════════════════════════════ */
  App.PORTFOLIO = [
    /* ── FEATURED TOP-8 BENTO MOSAIC (exact alternating 12-col rhythm)
          Portrait slots: #2 & #4 · Wide landscape slots: #1, #3, #5, #6, #7, #8 ── */
    {
      id: 'kueche_insel_weiss',
      category: 'kueche',
      layout: 'wide',
      focal: '48% 58%',
      src: 'images/projekte/kueche-insel-weiss-01.webp',
      alt: {
        de: 'Große weiße Einbauküche mit Kochinsel, dunkler Holzarbeitsplatte, Dunstabzug und Hochschrank',
        en: 'Large white fitted kitchen with island, dark wood-look worktop, chimney hood and tall appliance cabinet'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Küche · Insel',
        title: 'Große Einbauküche mit Kochinsel',
        desc: 'Komplettaufbau inkl. zentraler Kochinsel, Backofen-/Mikrowellen-Hochschrank, Nischenrückwand, Dunstabzug sowie Spülen- & Waschmaschinenanschluss.'
      },
      en: {
        tag: 'Kitchen · Island',
        title: 'Large Fitted Kitchen with Island',
        desc: 'Full build incl. central island, oven/microwave tower, matching backsplash, chimney hood, sink & washing machine hookup.'
      }
    },
    {
      id: 'kueche_dachschraege_grau',
      category: 'kueche',
      layout: 'tall',
      focal: '45% 48%',
      src: 'images/projekte/kueche-dachschraege-grau-01.webp',
      photos: [
        {
          src: 'images/projekte/kueche-dachschraege-grau-01.webp',
          alt: {
            de: 'Dachschrägen-Einbauküche in Graugrün mit Messinggriffen, schwarzem Dunstabzug und Holzarbeitsplatte',
            en: 'Sloped-ceiling grey-green kitchen with brass handles, black hood and wood-look worktop'
          }
        },
        {
          src: 'images/projekte/kueche-dachschraege-grau-02.webp',
          alt: {
            de: 'Zweite Perspektive der Dachschrägen-Küche mit schwarzer Spüle und Fensterfront',
            en: 'Second angle of the sloped-ceiling kitchen showing the black sink and window'
          }
        }
      ],
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Küche · Dachschräge',
        title: 'Dachschrägen-Küche in Graugrün & Holz',
        desc: 'Maßgenaue Montage unter der Dachschräge inkl. schwarzer Haube, Kochfeld, Backofen, Rückwand und dichtheitsgeprüfter schwarzer Spüle.'
      },
      en: {
        tag: 'Kitchen · Sloped Roof',
        title: 'Sloped-Ceiling Kitchen in Grey-Green',
        desc: 'Precision fit under the eaves incl. black hood, hob, built-in oven, backsplash, and leak-tested black inset sink.'
      }
    },
    {
      id: 'pax_glas_weiss',
      category: 'moebel',
      layout: 'std',
      focal: '45% 45%',
      src: 'images/projekte/pax-glas-weiss-01.webp',
      alt: {
        de: 'Siebentüriger weißer IKEA PAX Kleiderschrank mit zwei Glastüren in der Mitte',
        en: 'Seven-door white IKEA PAX wardrobe featuring two center glass-panel doors'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'IKEA PAX',
        title: '7-türiger PAX-Schrank mit Glastüren',
        desc: 'Raumbreite Schrankwand mit mittleren Glas-Kassettentüren, schwarzen Griffen, Innenausbau, Wandverankerung und exaktem Fugenbild.'
      },
      en: {
        tag: 'IKEA PAX',
        title: '7-Door White Wardrobe with Glass Panels',
        desc: 'Wall-wide wardrobe with central glass-front doors, black handles, interior fittings, wall anchoring, and razor-even gaps.'
      }
    },
    {
      id: 'kueche_holz_schwarz',
      category: 'kueche',
      layout: 'tall',
      focal: '50% 42%',
      src: 'images/projekte/kueche-holz-schwarz-02.webp',
      photos: [
        {
          src: 'images/projekte/kueche-holz-schwarz-02.webp',
          alt: {
            de: 'Einbauküche mit schwarzer Kopffreihaube, Holz-Nischenrückwand, Doppelsteckdose und LED-Beleuchtung',
            en: 'Fitted kitchen with angled black hood, wood-look backsplash, double socket cutout and LED strip'
          }
        },
        {
          src: 'images/projekte/kueche-holz-schwarz-01.webp',
          alt: {
            de: 'Gesamtansicht der Einbauküche mit Essplatz und Kühl-Gefrierkombination',
            en: 'Wide view of the fitted kitchen showing dining area and freestanding fridge'
          }
        }
      ],
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Küche & Rückwand',
        title: 'Einbauküche mit Kopffreihaube & LED',
        desc: 'Laminat-Arbeitsplatte, Holz-Nischenrückwand mit Doppel-Steckdosenausschnitt, schwarze Schräghaube, Unterbau-LED, Spüle & Geräte.'
      },
      en: {
        tag: 'Kitchen & Backsplash',
        title: 'Fitted Kitchen with Angled Hood & LED',
        desc: 'Laminate worktop, wood backsplash with double-socket cutout, angled black hood, under-cabinet LED, sink, and built-in appliances.'
      }
    },
    {
      id: 'geraetehaus_metall',
      category: 'garten',
      layout: 'wide',
      focal: '55% 50%',
      src: 'images/projekte/geraetehaus-metall-01.webp',
      alt: {
        de: 'Anthrazitfarbenes Metall-Gerätehaus mit Doppeltür und angebauter Terrassen-Überdachung',
        en: 'Anthracite metal garden shed with double doors and attached flat roof overhang'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Garten & Outdoor',
        title: 'Metall-Gerätehaus mit Überdachung',
        desc: 'Stabiler Aufbau eines doppelten Gerätehauses in Anthrazit inkl. seitlichem Dachanbau und sauber schließender Doppeltür.'
      },
      en: {
        tag: 'Garden & Outdoor',
        title: 'Anthracite Metal Shed & Roof Overhang',
        desc: 'Rigid assembly of a double-door metal shed including attached side shelter and evenly aligned double doors.'
      }
    },
    {
      id: 'wohnwand_lamellen',
      category: 'moebel',
      layout: 'std',
      focal: '52% 50%',
      src: 'images/projekte/wohnwand-lamellen-01.webp',
      alt: {
        de: 'Moderne Wohnwand in Eiche-Lamellenoptik mit TV-Lowboard und zwei Glasvitrinen',
        en: 'Modern oak slatted living room set with TV sideboard and two glass display cabinets'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Wohnzimmer',
        title: 'Eiche-Lamellen-Wohnwand & Glasvitrinen',
        desc: 'Aufbau und präzise Fronten-Justierung von TV-Lowboard mit drei Schubladen sowie zwei hohen, symmetrischen Glasvitrinen.'
      },
      en: {
        tag: 'Living Room',
        title: 'Oak Slatted Living Wall & Glass Cabinets',
        desc: 'Assembly and front alignment for a 3-drawer TV sideboard flanked symmetrically by two tall glass display cabinets.'
      }
    },
    {
      id: 'stufenschrank_dachschraege_weiss',
      category: 'moebel',
      layout: 'std',
      focal: '46% 48%',
      src: 'images/projekte/stufenschrank-dachschraege-weiss-01.webp',
      alt: {
        de: 'Weißer Stufenschrank passgenau unter einer Dachschräge mit grifflosen Türen montiert',
        en: 'White stepped modular storage cabinet fitted neatly under a sloped ceiling with handleless doors'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Dachschräge · Schrank',
        title: 'Stufenschrank passgenau unter Dachschräge',
        desc: 'Fünfteilige modulare Schrankkombination exakt an den Schrägenverlauf angepasst, sicher verankert und mit gleichmäßigem Fugenbild ausgerichtet.'
      },
      en: {
        tag: 'Sloped Ceiling',
        title: 'Stepped Wardrobe Under Sloped Ceiling',
        desc: 'Five-column modular cabinet build stepped cleanly beneath the eaves, securely anchored, and aligned with uniform door seams.'
      }
    },
    {
      id: 'kuechenzeile_grau_kassettenfront',
      category: 'kueche',
      layout: 'std',
      focal: '46% 52%',
      src: 'images/projekte/kuechenzeile-grau-kassettenfront-01.webp',
      alt: {
        de: 'Graue Küchenzeile mit Kassettenfronten, heller Arbeitsplatte, Edelstahl-Dunstabzug und Beko-Backofen',
        en: 'Grey shaker-front kitchen line with light marbled worktop, stainless chimney hood and Beko oven'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Küche · Landhaus',
        title: 'Graue Küchenzeile mit Kassettenfronten',
        desc: 'Aufbau inkl. heller Arbeitsplatte, Edelstahlspüle mit Armatur, Kaminhaube, Kochfeld, Backofen und offenen Abschlussregalen.'
      },
      en: {
        tag: 'Kitchen · Shaker',
        title: 'Grey Shaker-Front Kitchen Line',
        desc: 'Full assembly with light worktop, stainless sink and tap, chimney hood, hob, built-in oven, and open end shelving.'
      }
    },

    /* ── KÜCHEN (Additional Kitchen Builds · shown via "Weitere anzeigen" or filter) ── */
    {
      id: 'kueche_l_form',
      category: 'kueche',
      focal: '50% 55%',
      src: 'images/projekte/kueche-l-form-01.webp',
      alt: {
        de: 'L-förmige Einbauküche mit Holz-Arbeitsplatte, Edelstahlhaube, Backofen, Geschirrspüler und Rundspüle',
        en: 'L-shaped fitted kitchen with wood-look worktop, stainless hood, oven, dishwasher and round sink'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Küche · L-Form',
        title: 'L-Küche mit Holz-Arbeitsplatte & Geräten',
        desc: 'Komplettaufbau inkl. Wandhaube, Kochfeld- & Backofen-Ausschnitt, Geschirrspüler und dichtheitsgeprüftem Spülenanschluss.'
      },
      en: {
        tag: 'Kitchen · L-Shape',
        title: 'L-Shaped Kitchen with Wood Worktop',
        desc: 'Complete build incl. chimney hood, hob & oven cutout, under-counter dishwasher, and leak-tested sink hookup.'
      }
    },
    {
      id: 'kuechenzeile_waschmaschine',
      category: 'kueche',
      focal: '48% 50%',
      src: 'images/projekte/kuechenzeile-waschmaschine-01.webp',
      alt: {
        de: 'Weiße Küchenzeile mit schwarzer Arbeitsplatte, integrierter Waschmaschine, weißer Spüle und Backofen',
        en: 'White single-wall kitchen with dark worktop, integrated washing machine, white sink and built-in oven'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Küche & Waschmaschine',
        title: 'Küchenzeile mit integrierter Waschmaschine',
        desc: 'Kompaktküche mit dunkler Arbeitsplatte, weißer Einbauspüle, Armatur, untergebauter Waschmaschine, Backofen, Kochfeld und Dunstabzug.'
      },
      en: {
        tag: 'Kitchen & Washer',
        title: 'Single-Wall Kitchen with Integrated Washer',
        desc: 'Compact kitchen featuring dark worktop, white inset sink, mixer tap, under-counter washer, oven, hob, and extractor hood.'
      }
    },
    {
      id: 'kueche_kompakt',
      category: 'kueche',
      focal: '50% 42%',
      src: 'images/projekte/kueche-kompakt-01.webp',
      alt: {
        de: 'Kompakte Einbauküche mit schwarzer Schräghaube, Holzrückwand und abgeschrägtem Eckregal',
        en: 'Compact fitted kitchen with angled black hood, wood backsplash and beveled open end shelf'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Küche · Kompakt',
        title: 'Kompaktküche mit Kopffreihaube & Eckregal',
        desc: 'Schmaler Küchenraum optimal genutzt inkl. 3fach-Steckdosenausschnitt, abgeschrägtem Eckregal und Kühl-Hochschrank.'
      },
      en: {
        tag: 'Kitchen · Compact',
        title: 'Compact Kitchen & Beveled End Shelf',
        desc: 'Narrow layout fitted cleanly incl. triple-socket backsplash cutout, beveled open shelf, and fridge tower.'
      }
    },
    {
      id: 'kuechenzeile_betonoptik',
      category: 'kueche',
      focal: '50% 50%',
      src: 'images/projekte/kuechenzeile-betonoptik-01.webp',
      alt: {
        de: 'Kompakte Küchenzeile in Betonoptik und Weiß mit Herd, Spüle und Hochschrank',
        en: 'Compact concrete-grey and white kitchen block with oven, hob, sink and tall cabinet'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Küchenzeile',
        title: 'Kompakte Küchenzeile in Betonoptik',
        desc: 'Ideal für Apartments: Unterschränke, Hängeschränke, Hochschrank, Herd-/Spülenausschnitt inkl. dichtheitsgeprüftem Wasseranschluss.'
      },
      en: {
        tag: 'Kitchenette',
        title: 'Compact Concrete-Look Kitchen Unit',
        desc: 'Apartment-friendly block: base/wall units, tall cabinet, hob & sink cutouts, plus leak-tested water hookup.'
      }
    },
    {
      id: 'spuelenzeile_weiss',
      category: 'kueche',
      focal: '45% 52%',
      src: 'images/projekte/spuelenzeile-weiss-01.webp',
      alt: {
        de: 'Weiße Spülenzeile mit Kassettenfronten, Nussbaum-Arbeitsplatte, Glas-Hängeschrank und Chromarmatur',
        en: 'White paneled sink unit with walnut-look worktop, glass wall cabinet and chrome tap'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Spüle & Wasser',
        title: 'Kompakte Spülenzeile & Hängeschrank',
        desc: 'Kassettenfronten, Holzarbeitsplatte, Einbauspüle, Chromarmatur und zertifizierter, dichtheitsgeprüfter Wasseranschluss.'
      },
      en: {
        tag: 'Sink & Water',
        title: 'Compact Sink Unit & Wall Cabinet',
        desc: 'Paneled fronts, wood-look worktop, stainless sink, chrome tap, and certified leak-tested water connection.'
      }
    },
    {
      id: 'kueche_l_form_beton_weiss',
      category: 'kueche',
      focal: '48% 54%',
      src: 'images/projekte/kueche-l-form-beton-weiss-01.webp',
      alt: {
        de: 'Weiße L-förmige Einbauküche mit dunkler Arbeitsplatte, grauer Rückwand in Betonoptik, Backofen und Kochfeld',
        en: 'White L-shaped fitted kitchen with dark worktop, concrete-look grey backsplash, oven and hob'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Küche · L-Form',
        title: 'Weiße L-Küche mit Betonoptik-Rückwand',
        desc: 'Präzise Korpus-, Arbeitsplatten- und Nischenrückwand-Montage inkl. Hochschrank, Backofen, Kochfeld- und Spülenausschnitt.'
      },
      en: {
        tag: 'Kitchen · L-Shape',
        title: 'White L-Kitchen & Concrete-Look Backsplash',
        desc: 'Precision cabinet, dark worktop, and concrete-look backsplash install incl. tall housing, built-in oven, hob, and sink cutouts.'
      }
    },
    {
      id: 'kuechenzeile_hellblau_hochglanz',
      category: 'kueche',
      focal: '48% 52%',
      src: 'images/projekte/kuechenzeile-hellblau-hochglanz-01.webp',
      alt: {
        de: 'Hellblaue grifflose Hochglanz-Küchenzeile mit dunkler Arbeitsplatte, Rückwand, schwarzem Backofen und Spüle',
        en: 'Light-blue glossy handleless kitchen with dark worktop, matching backsplash, black oven and sink'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Küche · Hochglanz',
        title: 'Hellblaue grifflose Hochglanz-Küchenzeile',
        desc: 'Aufbau einer grifflosen Küchenzeile mit Hochschrank, dunkler Arbeitsplatte, passender Rückwand, Backofen, Kochfeld und schwarzer Spüle.'
      },
      en: {
        tag: 'Kitchen · Gloss',
        title: 'Light-Blue Glossy Handleless Kitchen',
        desc: 'Assembly of a handleless kitchen line with tall unit, dark worktop, matching backsplash, built-in oven, hob, and black inset sink.'
      }
    },

    /* ── PAX & MÖBEL (Wardrobes, Beds, Living Room & Kids) ── */
    {
      id: 'kleiderschrank_anthrazit',
      category: 'moebel',
      focal: '50% 45%',
      src: 'images/projekte/kleiderschrank-anthrazit-01.webp',
      alt: {
        de: 'Sechstüriger mattanthrazitfarbener Kleiderschrank wandbündig aufgebaut',
        en: 'Six-door matte anthracite wardrobe fitted flush against the wall'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Kleiderschrank',
        title: '6-türiger Kleiderschrank in Anthrazit',
        desc: 'Wandbündige Dreifach-Kombination mit exakt ausgerichteten Fugenbildern, stabiler Verankerung und schwarzen Bügelgriffen.'
      },
      en: {
        tag: 'Wardrobe',
        title: '6-Door Anthracite Wardrobe',
        desc: 'Flush wall-to-wall triple unit with laser-even door seams, secure anchoring, and matte black bar handles.'
      }
    },
    {
      id: 'pax_eckschrank',
      category: 'moebel',
      focal: '40% 48%',
      src: 'images/projekte/pax-eckschrank-01.webp',
      alt: {
        de: 'Weißer IKEA PAX Eck-Kleiderschrank mit Kassettentüren und Eiche-Seitenwand',
        en: 'White IKEA PAX L-shaped corner wardrobe with paneled doors and oak side panel'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'IKEA PAX · L-Form',
        title: 'PAX Eck-Kleiderschrank raumhoch montiert',
        desc: 'Mehrteilige Eck-Kombination mit ausgerichteten Kassettentüren, Knöpfen und sicherer Wandverankerung.'
      },
      en: {
        tag: 'IKEA PAX · Corner',
        title: 'Floor-to-Ceiling PAX Corner Wardrobe',
        desc: 'Multi-unit L-shaped wardrobe with evenly aligned paneled doors, knobs, and secure wall anchoring.'
      }
    },
    {
      id: 'hausbett_kinder_weiss',
      category: 'moebel',
      focal: '50% 52%',
      src: 'images/projekte/hausbett-kinder-weiss-01.webp',
      alt: {
        de: 'Weißes Kinder-Hausbett aus Holz mit Rausfallschutz, Matratze und großer Schublade',
        en: 'White wooden kids house bed with safety rails, mattress and large pull-out storage drawer'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Kinderzimmer',
        title: 'Weißes Kinder-Hausbett mit Schublade',
        desc: 'Stabiler Aufbau des Holz-Hausbetts inkl. Rausfallschutz, Einstiegsöffnung und sauber laufender Bettkastenschublade.'
      },
      en: {
        tag: 'Kids Room',
        title: 'White Kids House Bed with Storage Drawer',
        desc: 'Solid assembly of a timber house bed including safety guard rails, side entry opening, and smooth pull-out drawer.'
      }
    },
    {
      id: 'wohnwand_eiche_hell',
      category: 'moebel',
      focal: '50% 45%',
      src: 'images/projekte/wohnwand-eiche-hell-01.webp',
      alt: {
        de: 'Modulare Wohnwand in heller Eiche mit Lowboard, offenen Regalen und Glasvitrine',
        en: 'Modular light-oak living room wall with TV unit, open shelving and glass cabinet'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Wohnzimmer',
        title: 'Modulare Wohnwand in Eiche hell',
        desc: 'Komplettaufbau aus Lowboard, offenen Regalelementen und Glasvitrine inkl. Tür- & Schubladenjustierung.'
      },
      en: {
        tag: 'Living Room',
        title: 'Modular Light-Oak Living Wall',
        desc: 'Full assembly of lowboard, open cubbies, and glass tower with aligned doors and drawers.'
      }
    },
    {
      id: 'tagesbett_weiss',
      category: 'moebel',
      focal: '50% 52%',
      src: 'images/projekte/tagesbett-weiss-01.webp',
      alt: {
        de: 'Weißes Auszieh-Tagesbett mit Lattenrosten und drei Schubladen',
        en: 'White pull-out daybed with wooden slats and three storage drawers'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Bett & Stauraum',
        title: 'Weißes Auszieh-Tagesbett mit 3 Schubladen',
        desc: 'Komplettaufbau inkl. Auszugmechanik, Lattenrosten und sauber laufenden Schubladenfronten.'
      },
      en: {
        tag: 'Bed & Storage',
        title: 'White Pull-Out Daybed with 3 Drawers',
        desc: 'Complete build incl. pull-out frame, slatted bases, and smooth-gliding storage drawers.'
      }
    },
    {
      id: 'tagesbett_grau',
      category: 'moebel',
      focal: '48% 55%',
      src: 'images/projekte/tagesbett-grau-01.webp',
      alt: {
        de: 'Graues Tagesbett mit drei geöffneten Schubladen und Holzlattenrost',
        en: 'Dark grey daybed with three open drawers and wooden slatted base'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Bett & Stauraum',
        title: 'Graues Tagesbett inkl. Lattenrost',
        desc: 'Stabiler Aufbau mit drei geräumigen Schubladen, exakter Auszugführung und montierten Knöpfen.'
      },
      en: {
        tag: 'Bed & Storage',
        title: 'Grey Daybed with Storage Drawers',
        desc: 'Solid assembly featuring three spacious drawers, smooth runners, and aligned knobs.'
      }
    },
    {
      id: 'kommode_weiss',
      category: 'moebel',
      focal: '50% 50%',
      src: 'images/projekte/kommode-weiss-01.webp',
      alt: {
        de: 'Weiße Kommode mit acht Schubladen und schwarzen Rundknöpfen',
        en: 'White eight-drawer chest with matte black round knobs'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Kommode',
        title: 'Weiße 8-Schubladen-Kommode',
        desc: 'Präzise Montage und gleichmäßige Ausrichtung aller Schubladenfronten und Möbelknöpfe.'
      },
      en: {
        tag: 'Dresser',
        title: 'White 8-Drawer Chest',
        desc: 'Clean assembly with flush drawer gaps and evenly mounted round knobs.'
      }
    },
    {
      id: 'ecksofa_grau',
      category: 'moebel',
      focal: '50% 50%',
      src: 'images/projekte/ecksofa-grau-01.webp',
      alt: {
        de: 'Graues Ecksofa mit Schlaffunktion und Kissen im Wohnzimmer',
        en: 'Grey L-shaped sleeper corner sofa with cushions in living room'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Wohnzimmer',
        title: 'Graues Ecksofa / Schlafsofa',
        desc: 'Schneller, sauberer Aufbau inkl. Verbindungsbeschlägen, Bettkasten-Mechanik und Schlaffunktion.'
      },
      en: {
        tag: 'Living Room',
        title: 'Grey Sleeper Corner Sofa',
        desc: 'Clean assembly incl. connector brackets, pull-out bed mechanism, and storage box.'
      }
    },

    /* ── WAND, BAD & BÜRO (Wall Mounts, Bath & Commercial) ── */
    {
      id: 'badmoebel_set_hochglanz_weiss',
      category: 'wand',
      focal: '50% 52%',
      src: 'images/projekte/badmoebel-set-hochglanz-weiss-01.webp',
      alt: {
        de: 'Weißes geschwungenes Hochglanz-Badmöbel-Set mit Waschtisch, Glasablage, Spiegel und zwei Hängeschränken',
        en: 'White glossy curved bathroom furniture set with vanity, glass shelf, mirror and two floating side cabinets'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Badmöbel',
        title: 'Hochglanz-Badmöbel-Set mit zwei Hängeschränken',
        desc: 'Rissfreie Fliesenbohrung und Wandmontage von geschwungenem Waschtisch, Armatur, Glasablage, Spiegel und beiden Seitenschränken.'
      },
      en: {
        tag: 'Bathroom',
        title: 'Glossy White Bathroom Set & Wall Cabinets',
        desc: 'Crack-free tile drilling and wall mounting of curved floating vanity, basin tap, glass shelf, mirror, and twin side cabinets.'
      }
    },
    {
      id: 'duschkabine_glas',
      category: 'wand',
      focal: '50% 48%',
      src: 'images/projekte/duschkabine-glas-01.webp',
      alt: {
        de: 'Eck-Duschkabine aus Klarglas mit Aluminiumprofilen montiert',
        en: 'Corner glass shower enclosure with aluminum frame'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Bad & Dusche',
        title: 'Eck-Duschkabine aus Glas',
        desc: 'Lotrechte Ausrichtung, sichere Befestigung an der Fliesenwand und saubere Abdichtung der Profile.'
      },
      en: {
        tag: 'Bath & Shower',
        title: 'Glass Corner Shower Cabin',
        desc: 'Plumb alignment, tile-safe wall anchoring, and clean profile sealing.'
      }
    },
    {
      id: 'schliessfachschrank_holz',
      category: 'wand',
      focal: '35% 50%',
      src: 'images/projekte/schliessfachschrank-holz-01.webp',
      alt: {
        de: 'Lange Schließfach- und Spindanlage aus hellem Holz mit 30 abschließbaren Fächern',
        en: 'Long light-wood locker wall with 30 lockable compartments'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Büro & Gewerbe',
        title: 'Schließfach- & Spindanlage (30 Fächer)',
        desc: 'Reihenmontage und saubere Türenausrichtung für Gewerberäume, Studios, Büros oder Vereine.'
      },
      en: {
        tag: 'Commercial',
        title: '30-Door Wooden Locker Wall',
        desc: 'Row installation and precise door alignment for offices, gyms, clinics, or clubs.'
      }
    },
    {
      id: 'schreibtisch_hoehenverstellbar',
      category: 'wand',
      focal: '50% 48%',
      src: 'images/projekte/schreibtisch-hoehenverstellbar-01.webp',
      alt: {
        de: 'Weißer elektrisch höhenverstellbarer Steh-Sitz-Schreibtisch',
        en: 'White electric sit-stand desk'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Homeoffice',
        title: 'Elektrischer Steh-Sitz-Schreibtisch (Weiß)',
        desc: 'Stabiles Gestell, präzise zentrierte Tischplatte, Nivellierung und aufgeräumte Kabelführung.'
      },
      en: {
        tag: 'Home Office',
        title: 'Electric Sit-Stand Desk (White)',
        desc: 'Solid motorized frame, centered tabletop, leveling, and tidy cable setup.'
      }
    },
    {
      id: 'schreibtisch_holz_hoehenverstellbar',
      category: 'wand',
      focal: '50% 50%',
      src: 'images/projekte/schreibtisch-holzplatte-01.webp',
      alt: {
        de: 'Höhenverstellbarer Schreibtisch mit heller Holz-Tischplatte und silbernem Metallgestell',
        en: 'Height-adjustable desk with light wood tabletop and silver metal frame'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Homeoffice',
        title: 'Steh-Sitz-Schreibtisch mit Holz-Tischplatte',
        desc: 'Montage eines stabilen Metallgestells inkl. exakt ausgerichteter Holz-Tischplatte und sauberer Nivellierung.'
      },
      en: {
        tag: 'Home Office',
        title: 'Sit-Stand Desk with Wood Tabletop',
        desc: 'Assembly of a sturdy metal desk frame with centered wood tabletop and level alignment.'
      }
    },
    {
      id: 'tv_halterung_schwenkbar',
      category: 'wand',
      focal: '50% 45%',
      src: 'images/projekte/tv-halterung-schwenkbar-01.webp',
      alt: {
        de: 'Seitenansicht einer schwarz schwenkbaren TV-Wandhalterung hinter einem Flachbildfernseher',
        en: 'Side profile of a black articulating TV wall mount secured behind a flat-screen TV'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Wand & TV',
        title: 'Schwenkbare TV-Wandhalterung',
        desc: 'Sichere Wandbefestigung mit Leitungssucher, Laser-Ausrichtung und auf den Wandtyp abgestimmten Marken-Dübeln.'
      },
      en: {
        tag: 'Wall & TV',
        title: 'Articulating TV Wall Mount',
        desc: 'Wall-scanned, laser-leveled mount anchored with heavy-duty brand plugs matched to the wall type.'
      }
    },

    /* ── GARTEN & OUTDOOR (Sheds & Terrace Privacy) ── */
    {
      id: 'gartenhaus_holz',
      category: 'garten',
      focal: '50% 48%',
      src: 'images/projekte/gartenhaus-holz-01.webp',
      photos: [
        {
          src: 'images/projekte/gartenhaus-holz-01.webp',
          alt: {
            de: 'Helles Holz-Gartenhaus mit Doppeltür auf Plattenfundament in Frontalansicht',
            en: 'Front view of a light timber garden shed with double doors on patio pavers'
          }
        },
        {
          src: 'images/projekte/gartenhaus-holz-02.webp',
          alt: {
            de: 'Seitenansicht des fertig aufgebauten Holz-Gartenhauses mit Dachüberstand',
            en: 'Angled side view of the finished wooden garden shed with roof overhang'
          }
        },
        {
          src: 'images/projekte/gartenhaus-holz-aufbau-01.webp',
          alt: {
            de: 'Aufbauphase des Holz-Gartenhauses mit Bodenrahmen und unteren Wandbohlen auf Plattenfundament',
            en: 'Assembly stage of the wooden garden shed showing base frame and lower wall planks on pavers'
          }
        }
      ],
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Gartenhaus',
        title: 'Holz-Gartenhaus & Doppeltür',
        desc: 'Passgenauer Aufbau vom Bodenrahmen über die Wandbohlen bis zur Dachpappe und sauber schließender Doppeltür (inkl. Aufbauphase).'
      },
      en: {
        tag: 'Garden Shed',
        title: 'Wooden Garden Shed Build',
        desc: 'Level timber assembly from base frame and wall planks to roof felt and aligned double doors (incl. build progress).'
      }
    },
    {
      id: 'seitenmarkise_terrasse',
      category: 'garten',
      focal: '50% 50%',
      src: 'images/projekte/seitenmarkise-terrasse-01.webp',
      alt: {
        de: 'Anthrazitfarbene ausziehbare Seitenmarkise als Sichtschutz auf einer Terrasse',
        en: 'Retractable anthracite patio side awning installed on stone terrace tiles'
      },
      published: true,
      location: 'Augsburg & Umland',
      de: {
        tag: 'Terrasse & Balkon',
        title: 'Seitenmarkise / Terrassen-Sichtschutz',
        desc: 'Feste Boden- & Wandbefestigung mit geradem, straffem Auszug für zuverlässigen Wind- und Sichtschutz.'
      },
      en: {
        tag: 'Patio & Balcony',
        title: 'Retractable Patio Side Awning',
        desc: 'Rigid wall and floor anchoring with straight tensioned screen for reliable wind and privacy protection.'
      }
    }
  ];

})(window);