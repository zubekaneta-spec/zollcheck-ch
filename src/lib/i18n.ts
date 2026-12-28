export type Lang = 'de' | 'en'

export const copy = {
  de: {
    htmlLang: 'de-CH',
    documentTitle:
      'Zollrechner Schweiz 2026 | ZollCheck CH – MWST, Zoll & Verzollung',
    brandTag: 'Zoll, MWST & Verzollung 2026',
    langDe: 'DE',
    langEn: 'EN',
    heroKicker: 'Zollrechner Schweiz 2026',
    heroTitle: 'Zollgebühren Schweiz berechnen — bevor das Paket kommt.',
    heroLead:
      'Warenwert, Versand und Währung eingeben. ZollCheck CH zeigt MWST, die CHF-5-Freigrenze und die Verzollungsgebühren von Post, DHL und Kurieren.',
    formTitle: 'Sendung',
    goodsValue: 'Warenwert',
    shippingCost: 'Versandkosten',
    currency: 'Währung',
    ratesTitle: 'Wechselkurse in CHF (editierbar, Stand Dez. 2026)',
    rateFor: (code: string) => `1 ${code} =`,
    vatCategory: 'MWST-Satz',
    vatStandard: 'Normalsatz 8.1%',
    vatReduced: 'Reduziert 2.6% — Bücher, Lebensmittel, alkoholfreie Getränke, Medikamente',
    productType: 'Warenart',
    industrial: 'Industrieprodukt — Zoll CHF 0 seit 1. Jan. 2024',
    agricultural: 'Agrarprodukt — gewichtsabhängige Zolltarife',
    origin: 'Herkunft',
    originEu: 'EU',
    originNonEu: 'Nicht-EU',
    resultsTitle: 'Ergebnis',
    cifLabel: 'Warenwert inkl. Versand (CIF)',
    dutyLabel: 'Zoll',
    vatLabel: 'MWST',
    vatWaived: 'MWST erlassen',
    dutyFreeIndustrial: 'CHF 0.00',
    dutyAgricultural: 'nicht enthalten',
    freeBannerTitle: 'Dieses Paket ist zoll- und MWST-frei.',
    freeBannerBody:
      'Die berechnete MWST liegt unter CHF 5.00. Bei Industrieprodukten fallen weder Zoll noch Einfuhrsteuer an, und die üblichen Verzollungsgebühren entfallen in der Regel.',
    taxedBannerTitle: 'Einfuhrsteuer und Verzollung fallen an.',
    taxedBannerBody:
      'Die MWST liegt bei CHF 5.00 oder mehr. Zusätzlich zur Steuer verrechnet der Zusteller eine Verzollungsgebühr.',
    agriVatWaivedTitle: 'MWST erlassen — Agrarzoll kann trotzdem anfallen.',
    agriVatWaivedBody:
      'Die berechnete MWST liegt unter CHF 5.00. Bei Agrarprodukten können gewichtsabhängige Zollabgaben und damit auch Verzollungsgebühren trotzdem entstehen.',
    agriTitle: 'Agrarprodukte: gewichtsabhängiger Zoll',
    agriBody:
      'Für Lebensmittel, Pflanzen, Futtermittel und andere Agrarwaren gelten weiterhin Zolltarife nach Bruttogewicht. Dieser Rechner setzt den Zoll auf CHF 0 und zeigt nur MWST und Verzollung. Den effektiven Zollbetrag legt das BAZG anhand der Tarifnummer fest.',
    carriersTitle: 'Verzollungsgebühren im Vergleich',
    carriersLead:
      'Gesamtkosten inkl. Warenwert, Versand, MWST und Zustellergebühr. Der Aufschlag zeigt, wie viel teurer die Sendung gegenüber dem Warenwert wird.',
    postName: 'Die Post',
    postDetail: 'CHF 13 (EU) bzw. CHF 16 (übrige Länder) + 3% des Werts, max. CHF 70',
    dhlName: 'DHL Express CH',
    dhlDetail: 'CHF 19 oder 2% der MWST-/Zollauslage, mindestens CHF 19',
    courierName: 'DPD / UPS / FedEx',
    courierDetail: 'Schätzung ca. CHF 20–25, je nach Tarif und Service',
    estimateBadge: 'Schätzung',
    cheapestBadge: 'Günstigste Gebühr',
    feeLabel: 'Verzollung',
    landedLabel: 'Landed Cost',
    markupLabel: 'Aufschlag',
    feeRange: (min: string, max: string) => `${min} – ${max}`,
    savingsTitle: 'Spartipp',
    savingsBody:
      'Wenn die Verzollungsgebühr hoch ausfällt, kann eine Abholung in einem deutschen Grenz-Paketshop oder eine Sammelsendung über MeinEinkauf.ch günstiger sein als die direkte Zustellung in die Schweiz. Prüfen Sie Öffnungszeiten, Identitätsnachweis und die aktuellen Annahmebedingungen, bevor Sie umleiten.',
    proKicker: 'Für wiederkehrende Importe',
    proTitle: 'Pro Customs Breakdown & Dispute Kit (CHF 7)',
    proBody:
      'PDF- und CSV-Export der Berechnung plus Vorlagen, um eine unklare Verzollungsrechnung beim Zusteller nachzuvollziehen.',
    proCta: 'Pro-Kit öffnen',
    modalTitle: 'Pro PDF/CSV Export & Dispute Templates — Coming Soon',
    modalBody:
      'Der Export und die Einsprache-Vorlagen sind noch nicht freigeschaltet. Sobald der Checkout bereitsteht, führt diese Schaltfläche direkt zur Bezahlung. Die kostenlose Berechnung bleibt vollständig nutzbar.',
    modalClose: 'Schliessen',
    guideTitle: 'Praxisleitfaden: Paket in die Schweiz 2026',
    guide: [
      {
        title: 'Zollrechner Schweiz 2026: Was wirklich zählt',
        body: 'Seit dem 1. Januar 2024 sind Industrieprodukte zollfrei. Für die meisten Online-Bestellungen bleiben die Einfuhr-MWST und die Verzollungsgebühr des Zustellers. Massgebend ist der CIF-Wert: Warenwert plus Versand bis in die Schweiz, umgerechnet in Franken.',
      },
      {
        title: 'Freigrenze Schweiz Paket 62 Franken',
        body: 'Es gibt keine pauschale 150-Franken-Grenze für Postpakete. Die Reisefreigrenze gilt nur bei persönlicher Einreise. Für Sendungen gilt die CHF-5-Regel: Liegt die berechnete MWST unter CHF 5.00, wird sie nicht erhoben. Beim Satz von 8.1% entspricht das einem CIF-Wert bis CHF 61.72, oft gerundet als 62 Franken. Beim reduzierten Satz von 2.6% liegt die Grenze bei CHF 192.30.',
      },
      {
        title: 'Post Verzollungsgebühren Schweiz',
        body: 'Die Post verrechnet CHF 13.00 für Sendungen aus der EU und CHF 16.00 aus übrigen Ländern, plus 3% des Warenwerts inklusive Versand. Die Gebühr ist bei CHF 70.00 gedeckelt. Sie fällt an, wenn MWST oder Zoll erhoben werden. Preise der Post verstehen sich in der Regel zuzüglich MWST auf die Dienstleistung.',
      },
      {
        title: 'DHL Verzollungskosten Schweiz',
        body: 'DHL Express CH verrechnet für die vereinfachte Verzollung typischerweise CHF 19.00 oder 2% der vorgestreckten MWST- und Zollbeträge, mindestens CHF 19.00. Ohne Abgaben unter der Freigrenze entfällt die Gebühr in der Regel. Formelle Verzollungen und fehlende Unterlagen können teurer sein.',
      },
    ],
    faqTitle: 'Häufige Fragen',
    faq: [
      {
        q: 'Wie funktioniert der Zollrechner Schweiz 2026?',
        a: 'Geben Sie Warenwert, Versand, Währung, MWST-Satz, Warenart und Herkunft ein. ZollCheck CH rechnet in Franken um, prüft die CHF-5-Regel und vergleicht die Verzollungsgebühren von Post, DHL Express und Kurieren.',
      },
      {
        q: 'Wie kann ich Zollgebühren Schweiz berechnen?',
        a: 'Zuerst den CIF-Wert in CHF bilden. Darauf 8.1% oder 2.6% MWST rechnen. Liegt die Steuer unter CHF 5.00, entfällt sie. Danach die Zustellergebühr addieren. Industrieprodukte sind seit 2024 zollfrei; Agrarwaren können zusätzlich gewichtsabhängigen Zoll auslösen.',
      },
      {
        q: 'Was kosten die Post Verzollungsgebühren Schweiz?',
        a: 'CHF 13.00 aus der EU oder CHF 16.00 aus übrigen Ländern, plus 3% des Werts, höchstens CHF 70.00. Unter der MWST-Freigrenze verrechnet die Post in der Regel keine Verzollungsgebühr.',
      },
      {
        q: 'Wie hoch sind die DHL Verzollungskosten Schweiz?',
        a: 'Für Express-Sendungen gilt häufig CHF 19.00 oder 2% der Zoll- und MWST-Auslage, mindestens CHF 19.00, sobald eine Verzollung nötig ist.',
      },
      {
        q: 'Gilt die Freigrenze Schweiz Paket 62 Franken wirklich?',
        a: 'Die oft genannten 62 Franken sind ein Richtwert für den Normalsatz. Entscheidend ist, ob die MWST unter CHF 5.00 bleibt. Bei 8.1% ist das bis CHF 61.72 CIF der Fall. Versandkosten zählen mit.',
      },
      {
        q: 'Is there a Swiss customs calculator 2026 in English?',
        a: 'Yes. Switch ZollCheck CH to EN to calculate Swiss import VAT, the CHF 5 de minimis rule, and carrier clearance fees in English.',
      },
    ],
    disclaimer:
      'Unverbindliche Schätzung für private Orientierung. Massgebend sind die Veranlagung des BAZG und die Rechnung des Zustellers. Wechselkurse, Agrarzölle und Sonderfälle können abweichen.',
    footer: 'ZollCheck CH · Statischer Zollrechner für die Schweiz',
  },
  en: {
    htmlLang: 'en',
    documentTitle:
      'Swiss customs calculator 2026 | ZollCheck CH – VAT, duty & clearance',
    brandTag: 'Duty, VAT & clearance 2026',
    langDe: 'DE',
    langEn: 'EN',
    heroKicker: 'Swiss customs calculator 2026',
    heroTitle: 'Calculate Swiss customs charges before the parcel arrives.',
    heroLead:
      'Enter goods value, shipping, and currency. ZollCheck CH shows VAT, the CHF 5 de minimis rule, and clearance fees for Swiss Post, DHL, and couriers.',
    formTitle: 'Shipment',
    goodsValue: 'Goods value',
    shippingCost: 'Shipping cost',
    currency: 'Currency',
    ratesTitle: 'Exchange rates in CHF (editable, Dec 2026)',
    rateFor: (code: string) => `1 ${code} =`,
    vatCategory: 'VAT rate',
    vatStandard: 'Standard 8.1%',
    vatReduced: 'Reduced 2.6% — books, food, non-alcoholic drinks, medicines',
    productType: 'Product type',
    industrial: 'Industrial goods — CHF 0 duty since 1 Jan 2024',
    agricultural: 'Agricultural goods — weight-based tariffs apply',
    origin: 'Origin',
    originEu: 'EU',
    originNonEu: 'Non-EU',
    resultsTitle: 'Result',
    cifLabel: 'Goods plus shipping (CIF)',
    dutyLabel: 'Customs duty',
    vatLabel: 'VAT (MWST)',
    vatWaived: 'VAT waived',
    dutyFreeIndustrial: 'CHF 0.00',
    dutyAgricultural: 'not included',
    freeBannerTitle: 'This parcel is duty- and VAT-free.',
    freeBannerBody:
      'Calculated VAT is below CHF 5.00. Industrial goods attract neither duty nor import VAT, and standard clearance fees usually do not apply.',
    taxedBannerTitle: 'Import VAT and clearance apply.',
    taxedBannerBody:
      'VAT is CHF 5.00 or more. The carrier adds a clearance fee on top of the tax.',
    agriVatWaivedTitle: 'VAT waived — agricultural duty may still apply.',
    agriVatWaivedBody:
      'Calculated VAT is below CHF 5.00. Agricultural goods can still attract weight-based duty, and clearance fees may still be charged.',
    agriTitle: 'Agricultural goods: weight-based duty',
    agriBody:
      'Food, plants, feed, and other agricultural goods still attract customs duty by gross weight. This calculator sets duty to CHF 0 and shows VAT and clearance only. The actual duty is assessed by FOCBS/BAZG from the tariff number.',
    carriersTitle: 'Clearance fee comparison',
    carriersLead:
      'Landed cost includes goods, shipping, VAT, and the carrier fee. Markup shows how much more the parcel costs versus the goods value.',
    postName: 'Swiss Post',
    postDetail: 'CHF 13 (EU) or CHF 16 (other countries) + 3% of value, capped at CHF 70',
    dhlName: 'DHL Express CH',
    dhlDetail: 'CHF 19 or 2% of the VAT/duty outlay, minimum CHF 19',
    courierName: 'DPD / UPS / FedEx',
    courierDetail: 'Estimate about CHF 20–25, depending on tariff and service',
    estimateBadge: 'Estimate',
    cheapestBadge: 'Lowest fee',
    feeLabel: 'Clearance',
    landedLabel: 'Landed cost',
    markupLabel: 'Markup',
    feeRange: (min: string, max: string) => `${min} – ${max}`,
    savingsTitle: 'Savings tip',
    savingsBody:
      'When carrier fees are high, pickup at a German border parcel shop or a consolidated shipment via MeinEinkauf.ch can cost less than direct delivery into Switzerland. Check opening hours, ID requirements, and current acceptance rules before redirecting a parcel.',
    proKicker: 'For repeat imports',
    proTitle: 'Pro Customs Breakdown & Dispute Kit (CHF 7)',
    proBody:
      'PDF and CSV export of the calculation, plus templates to query an unclear carrier clearance invoice.',
    proCta: 'Open Pro kit',
    modalTitle: 'Pro PDF/CSV Export & Dispute Templates — Coming Soon',
    modalBody:
      'Export and dispute templates are not on sale yet. When checkout is ready, this button will open payment directly. The free calculator stays fully usable.',
    modalClose: 'Close',
    guideTitle: 'Practical guide: parcels into Switzerland in 2026',
    guide: [
      {
        title: 'Swiss customs calculator 2026: what actually matters',
        body: 'Since 1 January 2024, industrial goods are duty-free. For most online orders, import VAT and the carrier clearance fee remain. The taxable base is the CIF value: goods plus shipping to Switzerland, converted into francs.',
      },
      {
        title: 'The Swiss parcel threshold of about CHF 62',
        body: 'Postal parcels do not use the CHF 150 traveller allowance. That rule applies only when you enter Switzerland in person. Shipments use the CHF 5 rule: if calculated VAT is below CHF 5.00, it is not collected. At 8.1% that is a CIF value up to CHF 61.72, often rounded to 62 francs. At the reduced 2.6% rate the line is CHF 192.30.',
      },
      {
        title: 'Swiss Post clearance fees',
        body: 'Swiss Post charges CHF 13.00 for EU shipments and CHF 16.00 for other origins, plus 3% of goods value including shipping. The fee is capped at CHF 70.00. It applies when VAT or duty is collected. Post prices are usually quoted exclusive of VAT on the service itself.',
      },
      {
        title: 'DHL clearance costs in Switzerland',
        body: 'DHL Express CH typically charges CHF 19.00 for simplified clearance, or 2% of prepaid VAT and duty, with a CHF 19.00 minimum. Below the de minimis, the fee usually does not apply. Formal clearance and missing documents can cost more.',
      },
    ],
    faqTitle: 'FAQ',
    faq: [
      {
        q: 'How does the Swiss customs calculator 2026 work?',
        a: 'Enter goods value, shipping, currency, VAT rate, product type, and origin. ZollCheck CH converts to francs, applies the CHF 5 rule, and compares clearance fees for Swiss Post, DHL Express, and couriers.',
      },
      {
        q: 'How do I calculate Swiss customs charges?',
        a: 'Build the CIF value in CHF, apply 8.1% or 2.6% VAT, waive VAT below CHF 5.00, then add the carrier fee. Industrial goods have been duty-free since 2024; agricultural goods may still attract weight-based duty.',
      },
      {
        q: 'What are Swiss Post clearance fees?',
        a: 'CHF 13.00 from the EU or CHF 16.00 from other countries, plus 3% of value, capped at CHF 70.00. Below the VAT de minimis, Swiss Post usually charges no clearance fee.',
      },
      {
        q: 'What are DHL clearance costs in Switzerland?',
        a: 'Express shipments commonly cost CHF 19.00 or 2% of the duty and VAT outlay, with a CHF 19.00 minimum once clearance is required.',
      },
      {
        q: 'Does the Swiss parcel threshold of about CHF 62 apply?',
        a: 'The often-quoted CHF 62 is a guide for the standard VAT rate. What matters is whether VAT stays below CHF 5.00. At 8.1% that is true up to CHF 61.72 CIF. Shipping counts toward the total.',
      },
      {
        q: 'Can I use ZollCheck CH in German?',
        a: 'Yes. Switch to DE for the German interface, including queries such as Zollrechner Schweiz 2026 and Zollgebühren Schweiz berechnen.',
      },
    ],
    disclaimer:
      'Unofficial estimate for personal orientation. The FOCBS/BAZG assessment and the carrier invoice prevail. Exchange rates, agricultural duty, and special cases can differ.',
    footer: 'ZollCheck CH · Static customs calculator for Switzerland',
  },
} as const
