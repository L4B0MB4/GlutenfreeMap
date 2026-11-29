"use strict";

/* ---------- i18n ---------- */
const I18N = {
  de: {
    search: "Stadt, Ort oder Restaurant", clearSearch: "Suche löschen", locate: "Mein Standort", about: "Info & Legende",
    mapLabel: "Karte", filters: "Filter", listLabel: "Liste der Orte", suggestions: "Vorschläge", toggleSheet: "Liste ein-/ausklappen",
    sortLabel: "Sortierung", sortCeliac: "Sicherste zuerst", sortDistance: "Nächste zuerst",
    places: n => n === 1 ? "1 Ort im Kartenausschnitt" : `${n} Orte im Kartenausschnitt`,
    matches: n => n === 1 ? "1 Treffer im Ausschnitt" : `${n} Treffer im Ausschnitt`,
    loading: "Lade Orte …", loadError: "Die Daten konnten nicht geladen werden.", retry: "Erneut versuchen",
    none: "Keine Orte im Kartenausschnitt.", noneFiltered: "Keine Orte im Ausschnitt für diese Filter.",
    noMatch: q => `Keine Treffer für „${q}“.`, matchesElsewhere: n => `${n} Treffer außerhalb des Ausschnitts.`,
    showAll: n => n === 1 ? "Treffer zeigen" : `Alle ${n} Treffer zeigen`,
    zoomOut: "Nächste Orte zeigen", resetFilters: "Filter zurücksetzen",
    more: n => `… und ${n} weitere. Karte vergrößern, um sie zu sehen.`,
    whereTitle: "Wo möchtest du glutenfrei essen?", nearMe: "Orte in meiner Nähe",
    cityCount: n => n === 1 ? "1 Ort" : `${n} Orte`, city: "Stadt", noneNearby: "In der Nähe sind noch keine Orte bekannt.",
    geoDenied: "Standortzugriff wurde abgelehnt. Du kannst ihn in den Browser-Einstellungen erlauben oder oben eine Stadt suchen.",
    geoFail: "Standort konnte nicht ermittelt werden.", geoUnsupported: "Dein Browser kann den Standort nicht ermitteln.",
    you: "Dein Standort",
    f_safe: "Zöliakie ≥ 70 %", f_open: "Jetzt geöffnet", f_dedicated: "100 % glutenfrei", f_options: "Glutenfreie Optionen", f_mentioned: "Erwähnt", f_warn: "Warnungen",
    lvl_dedicated: "100 % glutenfrei", lvl_options: "Glutenfreie Optionen", lvl_mentioned: "Glutenfrei erwähnt",
    celiac: "Zöliakie-Sicherheit", strength_low: "Datenlage: gering", strength_medium: "Datenlage: mittel", strength_high: "Datenlage: gut",
    warnBadge: "Warnhinweise", ringLabel: p => `Zöliakie-Sicherheit ${p} %`,
    why: p => `Warum ${p} %?`, whyText: "Die Einschätzung kombiniert alle gefundenen Hinweise aus Rezensionen, Websites und OpenStreetMap.",
    grpUp: "Spricht dafür", grpDown: "Spricht dagegen", grpNeutral: "Weitere Hinweise",
    effUp: "erhöht die Sicherheit", effDown: "senkt die Sicherheit", effNeutral: "ohne Einfluss",
    owner: "Antwort des Betriebs:", onSite: "Auf der Website ansehen ↗", quoteFrom: "Von der Website", fromOsm: "Aus OpenStreetMap", onOsm: "In OpenStreetMap ansehen ↗",
    refFrom: { "google-reviews": n => `Aus ${n === 1 ? "1 Google-Rezension" : n + " Google-Rezensionen"} – auf Google Maps ansehen ↗`,
      "google-maps": () => "Aus dem Google-Maps-Eintrag – ansehen ↗", "apple-maps": () => "Aus dem Apple-Karten-Eintrag – ansehen ↗",
      "bing-maps": () => "Aus dem Bing-Maps-Eintrag – ansehen ↗" },
    baseText: (b, l) => `Startwert ${b} % für „${l}“. Die Hinweise unten verschieben ihn nach oben oder unten.`,
    days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], ohTitle: "Öffnungszeiten", ohNote: "Laut OpenStreetMap – kann veraltet sein.",
    ohClosedDay: "geschlossen", ohUnknown: "Unbekanntes Format, Originalangabe:",
    openUntil: t => `Geöffnet · bis ${t} Uhr`, open247: "Rund um die Uhr geöffnet", closed: "Geschlossen",
    opensAt: t => `Geschlossen · öffnet um ${t} Uhr`, opensTomorrow: t => `Geschlossen · öffnet morgen ${t} Uhr`,
    opensDay: (d, t) => `Geschlossen · öffnet ${d} ${t} Uhr`,
    openShort: t => `geöffnet bis ${t}`, closedShort: "geschlossen",
    shopsBtn: "Online-Shops & Geschäfte", shopsTitle: "Online-Shops & Geschäfte", shopsSearch: "Shop, Ort oder Kategorie",
    shopsNote: "Diese Liste beruht auf Empfehlungen von Mitgliedern der Community „Zöliakie Austausch“. Sie ist keine Sicherheitsprüfung – bitte Zertifizierung und Kennzeichnung (z. B. das Glutenfrei-Symbol) selbst prüfen.",
    sf_online: "Online", sf_local: "Vor Ort", sf_bw: "Baden-Württemberg",
    shopsCount: n => n === 1 ? "1 Shop" : `${n} Shops`, shopsNone: "Keine Shops für diese Auswahl.",
    toShop: "Zum Onlineshop ↗", shopWeb: "Website ↗", shopSrc: "Empfehlung auf zoeliakie-austausch.de ↗",
    sf_gf_only: "100 % glutenfrei", pgFilter: "Glutenfreie Produkte", pgLabel: "Glutenfrei laut Website:",
    gfOnly: "100 % glutenfrei laut Shop ↗", gfOnlyTitle: "Steht so auf der Website des Shops – Seite öffnen",
    certLabel: c => `Nennt Zertifizierung: ${c} ↗`, certTitle: "Steht so auf der Website des Shops – Seite öffnen",
    shopGone: "Website zuletzt nicht erreichbar", shopChecked: d => `Links geprüft am ${d}`,
    pg: { brot: "Brot & Brötchen", kuchen: "Kuchen & Gebäck", kekse: "Kekse & Snacks", nudeln: "Nudeln",
      mehl: "Mehl & Backmischungen", muesli: "Müsli & Frühstück", pizza: "Pizza & Fertiggerichte", getraenke: "Bier & Getränke",
      suesses: "Süßes & Schokolade", tiefkuehl: "Tiefkühl", sonstiges: "Sonstiges" },
    certNames: { "Durchgestrichene Ähre": "Glutenfrei-Symbol (durchgestrichene Ähre)", "Zertifiziert glutenfrei": "Glutenfrei-Zertifikat",
      DZG: "DZG-Lizenz" },
    shopTags: {
      "eigener-webshop": "Onlineshop", onlineshop: "Onlineshop", "baeckerei-konditorei": "Bäckerei/Konditorei",
      "geschaeft-lagerverkauf": "Geschäft/Lagerverkauf", hersteller: "Hersteller", brauerei: "Brauerei", "cafe-bistro": "Café/Bistro",
    },
    countries: {},
    summaryTitle: "Was Rezensionen sagen", aiTag: "KI-Zusammenfassung",
    summaryNote: "Zusammenfassung von Gästebewertungen – kann Fehler enthalten.",
    consentTitle: "Bitte kurz lesen", consentOk: "Verstanden",
    consentText: "Diese Karte wertet Rezensionen, Speisekarten und OpenStreetMap automatisch aus. Die Prozentzahlen und Texte beruhen auf Erfahrungen anderer Gäste und sind keine Garantie in irgendeiner Form – weder dafür, dass ein Lokal glutenfrei kocht, noch dass es für Zöliakie sicher ist.",
    consentAi: "Die Zusammenfassungen der Rezensionen schreibt ein kleines KI-Modell, das lokal läuft. Es kann sich irren oder Dinge falsch gewichten.",
    consentAsk: "Bei Zöliakie bitte immer vor Ort nach Zubereitung und Kontamination fragen.",
    back: "Zurück zur Liste", route: "Route", call: "Anrufen", website: "Website", updated: "Stand",
    aboutTitle: "Glutenfrei Karte", close: "Schließen", legend: "Farben = Zöliakie-Sicherheit", legendMore: "Was bedeuten die Farben?",
    legendWarn: "Gemeldete Risiken (Beschwerden, Kontamination, „nicht für Zöliakie“)", legendBig: "Großer Punkt = 100 % glutenfrei",
    aboutText: "Restaurants, Cafés und Bäckereien mit glutenfreiem Angebot – automatisch ausgewertet aus OpenStreetMap, Google Maps (Rezensionen) und den Speisekarten auf den Websites der Betriebe.",
    howTitle: "Wie entsteht die Prozentzahl?",
    howText: "Jeder Text (Rezension, Speisekarte, Beschreibung) wird nach Hinweisen durchsucht: zertifiziert (z. B. DZG), 100 % glutenfrei, getrennte Zubereitung, Erfahrungen von Zöliakie-Betroffenen, geschultes Personal – oder Warnungen wie Kontamination und Beschwerden. Jeder Hinweis verschiebt die Sicherheit nach oben oder unten; mehrfach gleiche Hinweise zählen abnehmend. Die Datenlage zeigt, wie viele unabhängige Hinweise es gibt.",
    disclaimer: "Automatische Auswertung ohne Gewähr. Bei Zöliakie bitte immer vor Ort nach Zubereitung und Kontamination fragen.",
    coverage: c => `Geprüft: ${c.total.toLocaleString("de")} Gastro-Betriebe · davon ${c.google_checked.toLocaleString("de")} auf Google Maps und ${c.web_checked.toLocaleString("de")} Websites durchsucht · ${c.with_evidence.toLocaleString("de")} mit Hinweisen auf glutenfrei.`,
    generated: d => `Daten vom ${new Date(d).toLocaleDateString("de")}`,
    language: "Sprache",
    sig: {
      certified: "Zertifiziert (z. B. DZG)", dedicated: "Komplett glutenfrei", separate_prep: "Getrennte Zubereitung / eigene Fritteuse",
      celiac_ok: "Zöliakie-Betroffene: gut vertragen", staff_aware: "Personal kennt sich aus", positive: "Glutenfreie Gerichte erwähnt",
      topic: "Rezensionsthema „glutenfrei“", cross_contam: "Kontaminationsrisiko erwähnt", sick: "Beschwerden nach dem Essen berichtet",
      not_celiac: "„Nicht für Zöliakie geeignet“", no_gf: "Kein glutenfreies Angebot", osm_only: "OpenStreetMap: nur glutenfrei",
      osm_yes: "OpenStreetMap: glutenfreie Optionen", osm_limited: "OpenStreetMap: eingeschränkt glutenfrei", osm_no: "OpenStreetMap: nicht glutenfrei",
      name_gf: "„glutenfrei“ im Namen", temporary: "Nur zeitweise (z. B. „glutenfreie Woche“)",
      partner_gf: "Bezieht Glutenfreies von einem 100 %-glutenfreien Hersteller",
      community: "Erwähnt bei Zöliakie Austausch (Community)",
    },
    src: { "google-maps": "Google Maps", "google-places": "Google Maps", osm: "OpenStreetMap" },
    times: n => n === 1 ? "1 Hinweis" : `${n} Hinweise`,
    cat: {
      regional: "Regional", local: "Regional", swabian: "Schwäbisch", german: "Deutsch", cafe: "Café", coffee_shop: "Café",
      italian: "Italienisch", italian_pizza: "Pizza", pizza: "Pizza", pasta: "Pasta", restaurant: "Restaurant", bakery: "Bäckerei",
      pastry: "Konditorei", confectionery: "Konditorei", cake: "Kuchen", fast_food: "Imbiss", burger: "Burger", ice_cream: "Eiscafé",
      kebab: "Döner", asian: "Asiatisch", greek: "Griechisch", indian: "Indisch", vietnamese: "Vietnamesisch", pub: "Kneipe",
      bar: "Bar", biergarten: "Biergarten", turkish: "Türkisch", steak_house: "Steakhaus", chinese: "Chinesisch", mexican: "Mexikanisch",
      sushi: "Sushi", thai: "Thailändisch", japanese: "Japanisch", korean: "Koreanisch", breakfast: "Frühstück", fish: "Fisch",
      seafood: "Meeresfrüchte", noodle: "Nudeln", american: "Amerikanisch", french: "Französisch", spanish: "Spanisch",
      tapas: "Tapas", mediterranean: "Mediterran", vegan: "Vegan", vegetarian: "Vegetarisch", international: "International",
      sandwich: "Sandwiches", crepe: "Crêpes", chicken: "Hähnchen", falafel: "Falafel", lebanese: "Libanesisch",
      persian: "Persisch", balkan: "Balkan", croatian: "Kroatisch", portuguese: "Portugiesisch", ethiopian: "Äthiopisch",
      bubble_tea: "Bubble Tea", donut: "Donuts", waffle: "Waffeln", fine_dining: "Gehobene Küche", deli: "Feinkost",
      juice: "Säfte", wine: "Wein", beer: "Bier", brunch: "Brunch",
    },
  },
  en: {
    search: "City, place or restaurant", clearSearch: "Clear search", locate: "My location", about: "Info & legend",
    mapLabel: "Map", filters: "Filters", listLabel: "List of places", suggestions: "Suggestions", toggleSheet: "Expand/collapse list",
    sortLabel: "Sort by", sortCeliac: "Safest first", sortDistance: "Nearest first",
    places: n => n === 1 ? "1 place in view" : `${n} places in view`,
    matches: n => n === 1 ? "1 match in view" : `${n} matches in view`,
    loading: "Loading places …", loadError: "The data could not be loaded.", retry: "Try again",
    none: "No places in this part of the map.", noneFiltered: "No places in view for these filters.",
    noMatch: q => `No matches for “${q}”.`, matchesElsewhere: n => `${n} matches outside the visible map.`,
    showAll: n => n === 1 ? "Show match" : `Show all ${n} matches`,
    zoomOut: "Show nearest places", resetFilters: "Reset filters",
    more: n => `… and ${n} more. Zoom in to see them.`,
    whereTitle: "Where do you want to eat gluten-free?", nearMe: "Places near me",
    cityCount: n => n === 1 ? "1 place" : `${n} places`, city: "City", noneNearby: "No places known near you yet.",
    geoDenied: "Location access was denied. You can allow it in your browser settings or search for a city above.",
    geoFail: "Could not determine your location.", geoUnsupported: "Your browser cannot determine your location.",
    you: "Your location",
    f_safe: "Celiac ≥ 70 %", f_open: "Open now", f_dedicated: "100 % gluten-free", f_options: "Gluten-free options", f_mentioned: "Mentioned", f_warn: "Warnings",
    lvl_dedicated: "100 % gluten-free", lvl_options: "Gluten-free options", lvl_mentioned: "Gluten-free mentioned",
    celiac: "Celiac safety", strength_low: "Evidence: thin", strength_medium: "Evidence: moderate", strength_high: "Evidence: strong",
    warnBadge: "Warnings", ringLabel: p => `Celiac safety ${p} %`,
    why: p => `Why ${p} %?`, whyText: "The estimate combines every signal found in reviews, websites and OpenStreetMap.",
    grpUp: "In favour", grpDown: "Against", grpNeutral: "Other signals",
    effUp: "raises the safety", effDown: "lowers the safety", effNeutral: "no effect",
    owner: "Reply from the business:", onSite: "See it on the website ↗", quoteFrom: "From the website", fromOsm: "From OpenStreetMap", onOsm: "See it on OpenStreetMap ↗",
    refFrom: { "google-reviews": n => n === 1 ? "From 1 Google review – see it on Google Maps ↗" : `From ${n} Google reviews – see them on Google Maps ↗`,
      "google-maps": () => "From the Google Maps listing – see it ↗", "apple-maps": () => "From the Apple Maps listing – see it ↗",
      "bing-maps": () => "From the Bing Maps listing – see it ↗" },
    baseText: (b, l) => `Starting value ${b} % for “${l}”. The signals below move it up or down.`,
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], ohTitle: "Opening hours", ohNote: "According to OpenStreetMap – may be out of date.",
    ohClosedDay: "closed", ohUnknown: "Unrecognised format, original entry:",
    openUntil: t => `Open · until ${t}`, open247: "Open 24/7", closed: "Closed",
    opensAt: t => `Closed · opens at ${t}`, opensTomorrow: t => `Closed · opens tomorrow ${t}`,
    opensDay: (d, t) => `Closed · opens ${d} ${t}`,
    openShort: t => `open until ${t}`, closedShort: "closed",
    shopsBtn: "Online shops & stores", shopsTitle: "Online shops & stores", shopsSearch: "Shop, town or category",
    shopsNote: "This list is based on recommendations from members of the “Zöliakie Austausch” community. It is not a safety check – please check certification and labelling (e.g. the gluten-free symbol) yourself.",
    sf_online: "Online", sf_local: "In store", sf_bw: "Baden-Württemberg",
    shopsCount: n => n === 1 ? "1 shop" : `${n} shops`, shopsNone: "No shops for this selection.",
    toShop: "Go to online shop ↗", shopWeb: "Website ↗", shopSrc: "Recommendation on zoeliakie-austausch.de ↗",
    sf_gf_only: "100 % gluten-free", pgFilter: "Gluten-free products", pgLabel: "Gluten-free per website:",
    gfOnly: "100 % gluten-free per the shop ↗", gfOnlyTitle: "Stated on the shop's own website – open the page",
    certLabel: c => `Names a certification: ${c} ↗`, certTitle: "Stated on the shop's own website – open the page",
    shopGone: "Website not reachable at last check", shopChecked: d => `Links checked on ${d}`,
    pg: { brot: "Bread & rolls", kuchen: "Cakes & pastries", kekse: "Biscuits & snacks", nudeln: "Pasta",
      mehl: "Flour & baking mixes", muesli: "Cereals & breakfast", pizza: "Pizza & ready meals", getraenke: "Beer & drinks",
      suesses: "Sweets & chocolate", tiefkuehl: "Frozen", sonstiges: "Other" },
    certNames: { "Durchgestrichene Ähre": "Crossed grain symbol", "Zertifiziert glutenfrei": "Gluten-free certificate",
      DZG: "DZG licence", "Zöliakie Austria": "Coeliac Austria" },
    shopTags: {
      "eigener-webshop": "Online shop", onlineshop: "Online shop", "baeckerei-konditorei": "Bakery/Pastry shop",
      "geschaeft-lagerverkauf": "Store/Factory outlet", hersteller: "Manufacturer", brauerei: "Brewery", "cafe-bistro": "Café/Bistro",
    },
    countries: { Deutschland: "Germany", "Österreich": "Austria", Niederlande: "Netherlands", Schweiz: "Switzerland",
      Tschechien: "Czechia", Italien: "Italy", Frankreich: "France", Belgien: "Belgium", Luxemburg: "Luxembourg", Polen: "Poland",
      "Dänemark": "Denmark", Spanien: "Spain", Ungarn: "Hungary", Slowenien: "Slovenia", Kroatien: "Croatia" },
    summaryTitle: "What reviews say", aiTag: "AI summary",
    summaryNote: "Summary of guest reviews – may contain mistakes.",
    consentTitle: "Please read first", consentOk: "Understood",
    consentText: "This map analyses reviews, menus and OpenStreetMap automatically. The percentages and texts are based on other guests' experiences and are not a guarantee of any kind – neither that a place cooks gluten-free nor that it is safe for celiac disease.",
    consentAi: "The review summaries are written by a small AI model running locally. It can be wrong or weigh things incorrectly.",
    consentAsk: "With celiac disease always ask on site about preparation and cross-contamination.",
    back: "Back to list", route: "Directions", call: "Call", website: "Website", updated: "Updated",
    aboutTitle: "Gluten-free map", close: "Close", legend: "Colours = celiac safety", legendMore: "What do the colours mean?",
    legendWarn: "Reported risks (reactions, cross-contamination, “not for celiacs”)", legendBig: "Large dot = 100 % gluten-free",
    aboutText: "Restaurants, cafés and bakeries with gluten-free food – automatically analysed from OpenStreetMap, Google Maps reviews and the menus on the places' own websites.",
    howTitle: "Where does the percentage come from?",
    howText: "Every text (review, menu, description) is checked for signals: certified, 100 % gluten-free, separate preparation, experiences of people with celiac disease, trained staff – or warnings like cross-contamination and reactions. Each signal moves the safety up or down; repeated signals count with diminishing weight. The evidence level shows how many independent signals exist.",
    disclaimer: "Automated analysis without guarantee. With celiac disease always ask on site about preparation and cross-contamination.",
    coverage: c => `Checked: ${c.total.toLocaleString("en")} food places · ${c.google_checked.toLocaleString("en")} on Google Maps and ${c.web_checked.toLocaleString("en")} websites scanned · ${c.with_evidence.toLocaleString("en")} with gluten-free signals.`,
    generated: d => `Data from ${new Date(d).toLocaleDateString("en")}`,
    language: "Language",
    sig: {
      certified: "Certified (e.g. DZG)", dedicated: "Fully gluten-free", separate_prep: "Separate preparation / fryer",
      celiac_ok: "Celiacs report no issues", staff_aware: "Staff is knowledgeable", positive: "Gluten-free dishes mentioned",
      topic: "Review topic “gluten-free”", cross_contam: "Cross-contamination risk mentioned", sick: "Reactions reported",
      not_celiac: "“Not suitable for celiacs”", no_gf: "No gluten-free offer", osm_only: "OpenStreetMap: gluten-free only",
      osm_yes: "OpenStreetMap: gluten-free options", osm_limited: "OpenStreetMap: limited", osm_no: "OpenStreetMap: no gluten-free",
      name_gf: "“gluten-free” in the name", temporary: "Only at times (e.g. “gluten-free week”)",
      partner_gf: "Serves products of a 100 % gluten-free producer",
      community: "Mentioned by Zöliakie Austausch (celiac community)",
    },
    src: { "google-maps": "Google Maps", "google-places": "Google Maps", osm: "OpenStreetMap" },
    times: n => n === 1 ? "1 mention" : `${n} mentions`,
    cat: {
      regional: "Regional", local: "Regional", swabian: "Swabian", german: "German", cafe: "Café", coffee_shop: "Café",
      italian: "Italian", italian_pizza: "Pizza", pizza: "Pizza", pasta: "Pasta", restaurant: "Restaurant", bakery: "Bakery",
      pastry: "Pastry shop", confectionery: "Pastry shop", cake: "Cake", fast_food: "Fast food", burger: "Burger", ice_cream: "Ice cream",
      kebab: "Kebab", asian: "Asian", greek: "Greek", indian: "Indian", vietnamese: "Vietnamese", pub: "Pub",
      bar: "Bar", biergarten: "Beer garden", turkish: "Turkish", steak_house: "Steak house", chinese: "Chinese", mexican: "Mexican",
      sushi: "Sushi", thai: "Thai", japanese: "Japanese", korean: "Korean", breakfast: "Breakfast", fish: "Fish",
      seafood: "Seafood", noodle: "Noodles", american: "American", french: "French", spanish: "Spanish",
      tapas: "Tapas", mediterranean: "Mediterranean", vegan: "Vegan", vegetarian: "Vegetarian", international: "International",
      sandwich: "Sandwiches", crepe: "Crêpes", chicken: "Chicken", falafel: "Falafel", lebanese: "Lebanese",
      persian: "Persian", balkan: "Balkan", croatian: "Croatian", portuguese: "Portuguese", ethiopian: "Ethiopian",
      bubble_tea: "Bubble tea", donut: "Donuts", waffle: "Waffles", fine_dining: "Fine dining", deli: "Deli",
      juice: "Juice", wine: "Wine", beer: "Beer", brunch: "Brunch",
    },
  },
};
const LANG = (() => {
  const forced = new URLSearchParams(location.search).get("lang") || localStorage.getItem("gf-lang");
  if (forced && I18N[forced]) return forced;
  return (navigator.language || "de").toLowerCase().startsWith("de") ? "de" : "en";
})();
const T = I18N[LANG];
document.documentElement.lang = LANG;
document.title = T.aboutTitle;
document.querySelectorAll("[data-i18n]").forEach(el => (el.textContent = T[el.dataset.i18n]));
document.querySelectorAll("[data-i18n-ph]").forEach(el => (el.placeholder = T[el.dataset.i18nPh]));
document.querySelectorAll("[data-i18n-label]").forEach(el => el.setAttribute("aria-label", T[el.dataset.i18nLabel]));
document.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = T[el.dataset.i18nTitle]; el.setAttribute("aria-label", el.title); });

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => String(s ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss");
// `risk` is set by the pipeline only for reported risks (reactions, cross-contamination, "not for celiacs")
const hasRisk = p => p.risk === true;
const STRENGTH = { low: 1, medium: 2, high: 3 };
const mobile = () => !matchMedia("(min-width: 900px)").matches;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
function color(p) {
  if (hasRisk(p)) return "var(--c-bad)";
  if (p.cel >= 70) return "var(--c-high)";
  if (p.cel >= 40) return "var(--c-mid)";
  if (p.cel >= 15) return "var(--c-low)";
  return "var(--c-none)";
}
const cssVar = v => getComputedStyle(document.documentElement).getPropertyValue(v.slice(4, -1)).trim();
function distKm(a, b) {
  const R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLng = (b.lng - a.lng) * Math.PI / 180;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
const fmtDist = km => km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(km < 10 ? 1 : 0)} km`;
const ring = (p, big) => `<div class="ring${big ? " big" : ""}" role="img" aria-label="${esc(T.ringLabel(p.cel))}" style="--p:${p.cel};--c:${color(p)}"><b aria-hidden="true">${p.cel}%</b></div>`;
// "Neckarstraße 9, 71083 Herrenberg" -> "Herrenberg"; addresses without letters (e.g. a price range) are dropped
const addr = p => /\p{L}{2}/u.test(p.a || "") ? p.a : "";
const cityOf = p => p.city || (addr(p).match(/\b\d{5}\s+([^,]+)$/) || [])[1]?.trim() || "";
function catLabel(c) {
  if (!c) return "";
  const parts = c.split(/[;,]/).map(x => x.trim()).filter(Boolean)
    .map(x => T.cat[x] || x.replace(/_/g, " ").replace(/^./, s => s.toUpperCase()));
  return [...new Set(parts)].slice(0, 3).join(", ");
}
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 6000);
}
$("#toast").addEventListener("click", () => ($("#toast").hidden = true));

/* ---------- map ---------- */
const BW = [48.66, 9.0];
const GERMANY = [51.1, 10.4];
let MULTI_REGION = false;
const map = L.map("map", { zoomControl: false, attributionControl: true, zoomSnap: 0.5 }).setView(BW, 7.5);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);
L.control.zoom({ position: "bottomright" }).addTo(map);
// canvas is much faster than SVG with thousands of points; tolerance enlarges the tap area of the small dots
const canvas = L.canvas({ padding: 0.5, tolerance: 8 });
const cluster = L.markerClusterGroup({
  showCoverageOnHover: false, maxClusterRadius: 45, disableClusteringAtZoom: 15, chunkedLoading: true,
  animate: !reduceMotion,
});
map.addLayer(cluster);
let selMarker = null, meMarker = null, meCircle = null;

// layout-aware view changes: keep the target visible above the bottom sheet (mobile) / beside the panel (desktop)
function viewPadding() {
  const top = ($("#chips").getBoundingClientRect().bottom || 100) + 8;
  if (!mobile()) return { tl: [30, 30], br: [30, 30] };
  return { tl: [20, top], br: [20, window.innerHeight - sheetTopFor("peek") + 10] };
}
function focusPoint(latlng, zoom) {
  const z = zoom ?? map.getZoom();
  const size = map.getSize();
  const { tl, br } = viewPadding();
  // desired screen position: centre of the unobstructed area
  const want = L.point((tl[0] + size.x - br[0]) / 2, (tl[1] + size.y - br[1]) / 2);
  const offset = L.point(size.x / 2, size.y / 2).subtract(want);
  const center = map.unproject(map.project(latlng, z).add(offset), z);
  map.setView(center, z, { animate: !reduceMotion });
}
function fitTo(bounds, maxZoom = 15) {
  const { tl, br } = viewPadding();
  map.fitBounds(bounds, { paddingTopLeft: tl, paddingBottomRight: br, maxZoom, animate: !reduceMotion });
}

/* ---------- opening hours: the common subset of OSM opening_hours; anything else counts as unknown ---------- */
const DAY_RE = "(?:Mo|Tu|We|Th|Fr|Sa|Su)";
const SPAN_RE = "\\d{1,2}:\\d{2}(?:\\s*-\\s*\\d{1,2}:\\d{2}\\+?|\\+)";
const OH_PAIR = new RegExp(`((?:${DAY_RE}(?:\\s*-\\s*${DAY_RE})?\\s*,?\\s*)*)\\s*((?:${SPAN_RE})(?:\\s*,\\s*${SPAN_RE})*|off|closed)`, "gi");
const DAY_IDX = { mo: 0, tu: 1, we: 2, th: 3, fr: 4, sa: 5, su: 6 };
function ohDays(str) {
  const toks = str.split(",").map(t => t.trim()).filter(Boolean);
  if (!toks.length) return [0, 1, 2, 3, 4, 5, 6];  // a rule without weekdays applies to every day
  const out = new Set();
  for (const t of toks) {
    const [a, b] = t.split("-").map(x => DAY_IDX[x.trim().toLowerCase()]);
    if (b === undefined) out.add(a);
    else for (let d = a; ; d = (d + 1) % 7) { out.add(d); if (d === b) break; }  // also wraps, e.g. Fr-Tu
  }
  return [...out];
}
function ohSpan(t) {
  const m = t.trim().match(/^(\d{1,2}):(\d{2})(?:\s*-\s*(\d{1,2}):(\d{2})\+?|\+)$/);
  if (!m) return null;
  const s = +m[1] * 60 + +m[2];
  let e = m[3] === undefined ? 1440 : +m[3] * 60 + +m[4];
  if (e <= s) e += 1440;  // runs past midnight
  return [s, e];
}
// -> 7 weekdays (Mo..Su), each a list of [startMin, endMin]; null when the format is not understood
function parseOH(oh) {
  if (!oh) return null;
  const src = oh.split("||")[0].trim();
  if (src === "24/7") return Array.from({ length: 7 }, () => [[0, 1440]]);
  const week = Array.from({ length: 7 }, () => []);
  for (let chunk of src.split(";")) {
    chunk = chunk.trim();
    if (!chunk) continue;
    const hadPH = /\bPH\b/.test(chunk);
    chunk = chunk.replace(/\bPH\b/g, "").replace(new RegExp(`(${DAY_RE})\\s*\\+\\s*(?=${DAY_RE})`, "g"), "$1,");
    if (hadPH && !new RegExp(DAY_RE).test(chunk)) continue;  // public-holiday-only rule: ignored
    if (/\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|week|easter|sunrise|sunset|dawn|dusk|unknown|open)\b|[\["]/i.test(chunk)) return null;
    const touched = new Map();
    let rest = chunk;
    for (const m of chunk.matchAll(OH_PAIR)) {
      rest = rest.replace(m[0], " ");
      const spans = /^(off|closed)$/i.test(m[2]) ? [] : m[2].split(",").map(ohSpan);
      if (spans.includes(null)) return null;
      for (const d of ohDays(m[1])) touched.set(d, (touched.get(d) || []).concat(spans));
    }
    if (/[\p{L}\d]/u.test(rest)) return null;
    touched.forEach((spans, d) => (week[d] = spans));  // a later rule replaces earlier ones for its days
  }
  return week.map(spans => spans.sort((a, b) => a[0] - b[0]).reduce((out, sp) => {  // merge overlaps
    const last = out[out.length - 1];
    if (last && sp[0] <= last[1]) last[1] = Math.max(last[1], sp[1]); else out.push([...sp]);
    return out;
  }, []));
}
const hhmm = m => m === 1440 ? "24:00" : `${String(Math.floor(m % 1440 / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
let nowCache = null;
function berlinNow() {  // the places are in Germany, so their hours are evaluated in German time
  const k = Math.floor(Date.now() / 60000);
  if (nowCache?.k === k) return nowCache;
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Berlin", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return (nowCache = { k, d: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(parts.weekday), m: +parts.hour * 60 + +parts.minute });
}
function openStatus(p) {
  if (p._oh === undefined) p._oh = parseOH(p.oh);
  const week = p._oh;
  if (!week) return null;
  const { d, m } = berlinNow();
  if (week.every(day => day.length === 1 && day[0][0] === 0 && day[0][1] >= 1440)) return { open: true, always: true };
  for (const [s, e] of week[d]) if (m >= s && m < e) return { open: true, until: e };
  for (const [, e] of week[(d + 6) % 7]) if (e > 1440 && m < e - 1440) return { open: true, until: e - 1440 };
  for (let i = 0; i < 7; i++) {
    const day = (d + i) % 7;
    const starts = week[day].map(([s]) => s).filter(s => i > 0 || s > m);
    if (starts.length) return { open: false, next: Math.min(...starts), inDays: i, day };
  }
  return { open: false };
}
function statusText(st) {
  if (st.open) return st.always ? T.open247 : T.openUntil(hhmm(st.until));
  if (st.next === undefined) return T.closed;
  if (st.inDays === 0) return T.opensAt(hhmm(st.next));
  if (st.inDays === 1) return T.opensTomorrow(hhmm(st.next));
  return T.opensDay(T.days[st.day], hhmm(st.next));
}
function hoursHtml(p) {
  if (!p.oh) return "";
  const st = openStatus(p);
  const today = berlinNow().d;
  const body = p._oh
    ? `<table class="oh-table">${p._oh.map((spans, i) => `<tr${i === today ? ' class="today"' : ""}><th scope="row">${esc(T.days[i])}</th><td>${
        spans.length ? spans.map(([s, e]) => `${hhmm(s)}–${hhmm(e)}`).join(", ") : esc(T.ohClosedDay)}</td></tr>`).join("")}</table>`
    : `<p class="muted">${esc(T.ohUnknown)}</p><p class="oh-raw">${esc(p.oh)}</p>`;
  return `<details class="oh">
      <summary>${st ? `<span class="oh-status ${st.open ? "open" : "closed"}">${esc(statusText(st))}</span>` : `<span>${esc(T.ohTitle)}</span>`}</summary>
      ${body}<p class="muted">${esc(T.ohNote)}</p></details>`;
}

/* ---------- state ---------- */
let PLACES = [], BY_ID = new Map(), META = {}, CITIES = [], me = null, loaded = false;
const FILTERS = [
  { id: "safe", dot: "var(--c-high)", test: p => p.cel >= 70 },
  { id: "open", and: true, test: p => openStatus(p)?.open === true },  // combines with the others (AND)
  { id: "dedicated", test: p => p.lvl === "dedicated" },
  { id: "options", test: p => p.lvl === "options" },
  { id: "mentioned", test: p => p.lvl === "mentioned" },
  { id: "warn", dot: "var(--c-bad)", test: p => hasRisk(p) },
];
const active = new Set();
const markers = new Map();
const query = () => norm($("#q").value.trim());

// every typed word must be the start of a word in the text ("tüb" finds Tübingen, not "Luisenstube")
const words = s => norm(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const prefixMatch = (hayWords, q) => words(q).every(t => hayWords.some(w => w.startsWith(t)));
function matchesQuery(p, q) {
  return !q || prefixMatch(p._hay ??= words(`${p.n} ${addr(p)} ${catLabel(p.c)} ${(p.c || "").replace(/_/g, " ")}`), q);
}
function passesFilters(p) {
  const fs = FILTERS.filter(f => active.has(f.id));
  if (fs.some(f => f.and && !f.test(p))) return false;
  const ors = fs.filter(f => !f.and);
  return !ors.length || ors.some(f => f.test(p));
}
const visible = (p, q = query()) => passesFilters(p) && matchesQuery(p, q);

/* ---------- chips ---------- */
const chips = $("#chips");
FILTERS.forEach(f => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "chip"; b.dataset.id = f.id; b.setAttribute("aria-pressed", "false");
  b.innerHTML = `${f.dot ? `<span class="dot" style="background:${f.dot}"></span>` : ""}<span>${esc(T["f_" + f.id])}</span><span class="n"></span>`;
  b.onclick = () => {
    active.has(f.id) ? active.delete(f.id) : active.add(f.id);
    b.setAttribute("aria-pressed", active.has(f.id));
    render();
  };
  chips.appendChild(b);
});
function updateChipCounts() {
  chips.querySelectorAll(".chip").forEach(b => {
    const f = FILTERS.find(x => x.id === b.dataset.id);
    b.querySelector(".n").textContent = PLACES.filter(f.test).length;
  });
}
function resetFilters() {
  active.clear();
  chips.querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", "false"));
}
// the desktop panel starts below the (possibly wrapping) chip row
new ResizeObserver(() => document.documentElement.style.setProperty("--chips-bottom", `${chips.getBoundingClientRect().bottom}px`)).observe(chips);

/* ---------- legend ---------- */
const LEGEND = [
  ["var(--c-high)", "≥ 70 %"], ["var(--c-mid)", "40–69 %"], ["var(--c-low)", "15–39 %"], ["var(--c-none)", "< 15 %"],
];
$("#legend-row").innerHTML = LEGEND.concat([["var(--c-bad)", T.f_warn]])
  .map(([c, l]) => `<span><span class="dot" style="background:${c}"></span>${esc(l)}</span>`).join("");
$("#legend-row").onclick = () => $("#info").showModal();
$("#legend").innerHTML = LEGEND.concat([["var(--c-bad)", T.legendWarn]])
  .map(([c, l]) => `<li><span class="dot" style="background:${c}"></span>${esc(l)}</li>`).join("")
  + `<li><span class="dot big" style="background:var(--c-high)"></span>${esc(T.legendBig)}</li>`;

/* ---------- render ---------- */
function makeMarker(p) {
  const m = L.circleMarker([p.lat, p.lng], {
    renderer: canvas, radius: p.lvl === "dedicated" ? 10 : 7, weight: 2, color: "#fff",
    fillColor: cssVar(color(p)), fillOpacity: 0.95, bubblingMouseEvents: false,
  });
  m.on("click", () => openDetail(p, { pan: true }));
  return m;
}
function render() {
  const q = query();
  cluster.clearLayers();
  cluster.addLayers(PLACES.filter(p => visible(p, q)).map(p => markers.get(p.id)));
  renderList();
}

let listLimit = 200;
function renderList() {
  if (!loaded) return;
  const q = query();
  const b = map.getBounds();
  const center = me || map.getCenter();
  const matching = PLACES.filter(p => visible(p, q));
  let items = matching.filter(p => b.contains([p.lat, p.lng]));
  items.forEach(p => (p._d = distKm(center, p)));
  items.sort($("#sort").value === "distance"
    ? (a, c) => a._d - c._d
    : (a, c) => c.cel - a.cel || STRENGTH[c.str] - STRENGTH[a.str] || a._d - c._d);
  $("#count").textContent = q ? T.matches(items.length) : T.places(items.length);
  $("#where").hidden = !!(q || me || active.size || map.getZoom() > 9);
  const list = $("#list");
  if (!items.length) {
    const actions = [];
    let msg;
    if (q && matching.length) {
      msg = T.matchesElsewhere(matching.length);
      actions.push(`<button type="button" class="btn primary" data-act="fit">${esc(T.showAll(matching.length))}</button>`);
    } else if (q) {
      msg = T.noMatch($("#q").value.trim());
      actions.push(`<button type="button" class="btn" data-act="clear">${esc(T.clearSearch)}</button>`);
    } else {
      msg = active.size ? T.noneFiltered : T.none;
      if (matching.length) actions.push(`<button type="button" class="btn primary" data-act="zoomout">${esc(T.zoomOut)}</button>`);
      if (active.size) actions.push(`<button type="button" class="btn" data-act="reset">${esc(T.resetFilters)}</button>`);
    }
    list.innerHTML = `<li class="empty"><p>${esc(msg)}</p><div class="actions">${actions.join("")}</div></li>`;
    return;
  }
  const showDist = !!me;
  list.innerHTML = items.slice(0, listLimit).map(p => `
    <li><button type="button" class="item" data-id="${p.id}">
      ${ring(p)}
      <span class="item-body">
        <span class="item-name">${esc(p.n)}</span>
        <span class="sub"><span class="badge lvl-${p.lvl}">${esc(T["lvl_" + p.lvl])}</span>${hasRisk(p) ? `<span class="badge warn-badge">⚠ ${esc(T.warnBadge)}</span>` : ""}${esc(catLabel(p.c))}</span>
        <span class="sub">${[esc(cityOf(p) || addr(p)), showDist ? `<b>${fmtDist(p._d)}</b>` : "", listStatus(p)].filter(Boolean).join(" · ")}</span>
      </span>
    </button></li>`).join("")
    + (items.length > listLimit ? `<li class="empty">${esc(T.more(items.length - listLimit))}</li>` : "");
}
function listStatus(p) {
  const st = openStatus(p);
  if (!st) return "";
  return st.open ? `<span class="st-open">${esc(st.always ? T.open247 : T.openShort(hhmm(st.until)))}</span>` : esc(T.closedShort);
}
$("#list").addEventListener("click", e => {
  const act = e.target.closest("[data-act]")?.dataset.act;
  if (act === "fit") {
    const m = PLACES.filter(p => visible(p));
    fitTo(L.latLngBounds(m.map(p => [p.lat, p.lng])), 14);
  } else if (act === "clear") { setQuery(""); render(); }
  else if (act === "zoomout") {  // widen the view just enough to include the closest matching places
    const c = map.getCenter();
    const near = PLACES.filter(p => visible(p)).map(p => [distKm(c, p), p]).sort((a, b) => a[0] - b[0]).slice(0, 3);
    if (near.length) fitTo(L.latLngBounds([c, ...near.map(([, p]) => [p.lat, p.lng])]), 15);
  }
  else if (act === "reset") { resetFilters(); render(); }
  const li = e.target.closest(".item");
  if (li) openDetail(BY_ID.get(+li.dataset.id), { fly: true });
});

/* ---------- detail ---------- */
function reasonHtml(r, p) {
  const cls = r.effect > 0 ? "up" : r.effect < 0 ? "down" : "neutral";
  const eff = { up: "▲", down: "▼", neutral: "•" }[cls];
  const effText = { up: T.effUp, down: T.effDown, neutral: T.effNeutral }[cls];
  // OSM tags and the place's own name are already said by the label; website quotes come with a deep link
  // every reason links to its source: quotes (website, OSM, partner lists) to the page, Google/Apple/Bing
  // texts (never quoted) to the place's listing there, with how many texts back the reason
  const showQuotes = !/^osm_|^name_gf$/.test(r.signal);
  const a = (u, label) => `<a class="src-link" target="_blank" rel="noopener" href="${esc(u)}">${esc(label)}</a>`;
  const osmUrl = (p.links || []).find(l => l.src === "osm")?.url;
  const linkFor = (u, src) => u ? a(u, src === "osm" ? T.onOsm : T.onSite)
    : src === "osm" ? (osmUrl ? a(osmUrl, T.onOsm) : `<span class="src">${esc(T.fromOsm)}</span>`)
    : src === "website" ? `<span class="src">${esc(T.quoteFrom)}</span>` : "";
  const quotes = showQuotes ? (r.examples || []).map((q, i) => {
    const text = q.startsWith("[Betrieb] ") ? `<span class="muted">${esc(T.owner)}</span> ${esc(q.slice(10))}` : esc(q);
    return `<blockquote><p>„${text}“</p>${linkFor((r.urls || [])[i], (r.srcs || [])[i])}</blockquote>`;
  }).join("") : [...new Set((r.srcs || []).map((s, i) => linkFor((r.urls || [])[i], s)))].map(l => `<div>${l}</div>`).join("");
  const refs = (r.refs || []).map(f => `<div>${a(f.url, (T.refFrom[f.src] || T.refFrom["google-maps"])(f.n))}</div>`).join("");
  return `<li class="${cls}"><div class="sig">
      <span class="eff" title="${esc(effText)}"><span aria-hidden="true">${eff}</span><span class="sr">${esc(effText)}:</span></span>
      <span class="lbl">${esc(T.sig[r.signal] || r.signal)}</span>
      <span class="cnt">${esc(T.times(r.count))}</span>
    </div>${quotes}${refs}</li>`;
}
function detailHtml(p) {
  const links = [];
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  links.push(`<a class="btn primary" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}">${icon("M21.7 11.3 12.7 2.3a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4ZM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5-3.5 3.5Z")}${esc(T.route)}</a>`);
  if (p.tel) links.push(`<a class="btn" href="tel:${esc(p.tel.replace(/[^\d+]/g, ""))}">${icon("M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.3c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.3 1l-2.2 2.2Z")}${esc(T.call)}</a>`);
  if (p.w) links.push(`<a class="btn" target="_blank" rel="noopener" href="${esc(/^https?:/.test(p.w) ? p.w : "https://" + p.w)}">${icon("M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8ZM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4ZM4.3 14a8 8 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4H4.3Zm.8 2h3a15.7 15.7 0 0 0 1.4 3.6A8 8 0 0 1 5.1 16Zm3-8h-3a8 8 0 0 1 4.4-3.6C8.9 5.5 8.4 6.7 8.1 8ZM12 20c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4Zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4Zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h3a8 8 0 0 1-4.4 3.6Zm1.7-5.6a16.5 16.5 0 0 0 0-4h3.4a8 8 0 0 1 0 4h-3.4Z")}${esc(T.website)}</a>`);
  if (p.g) links.push(`<a class="btn" target="_blank" rel="noopener" href="${esc(p.g)}">Google Maps</a>`);
  p.links.forEach(l => links.push(`<a class="btn" target="_blank" rel="noopener" href="${esc(l.url)}">${esc(T.src[l.src] || l.src)}</a>`));

  const groups = [["up", T.grpUp, r => r.effect > 0], ["down", T.grpDown, r => r.effect < 0], ["neutral", T.grpNeutral, r => !r.effect]]
    .map(([cls, title, test]) => {
      const rs = p.why.filter(test).sort((a, b) => Math.abs(b.effect) - Math.abs(a.effect));
      return rs.length ? `<h4 class="grp ${cls}">${esc(title)}</h4><ul class="why">${rs.map(r => reasonHtml(r, p)).join("")}</ul>` : "";
    }).join("");
  const meta = [catLabel(p.c), addr(p), me ? fmtDist(distKm(me, p)) : ""].filter(Boolean).join(" · ");
  const upd = isNaN(new Date(p.upd)) ? p.upd : new Date(p.upd).toLocaleDateString(LANG);
  return `
    <div class="d-top drag-zone"><button type="button" class="back" id="back">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12Z"/></svg>${esc(T.back)}</button></div>
    <h2 id="d-title" tabindex="-1">${esc(p.n)}</h2>
    ${meta ? `<p class="d-meta">${esc(meta)}</p>` : ""}
    ${hoursHtml(p)}
    <section class="score">
      ${ring(p, true)}
      <div class="score-text">
        <div class="score-label">${esc(T.celiac)}</div>
        <div><span class="badge lvl-${p.lvl}">${esc(T["lvl_" + p.lvl])}</span>${hasRisk(p) ? `<span class="badge warn-badge">⚠ ${esc(T.warnBadge)}</span>` : ""}</div>
        <div class="strength"><span class="bars s${STRENGTH[p.str] || 1}" aria-hidden="true"><i></i><i></i><i></i></span>${esc(T["strength_" + p.str])}</div>
      </div>
    </section>
    <div class="actions">${links.join("")}</div>
    ${p.sum ? `<section class="ai">
      <h3>${esc(T.summaryTitle)} <span class="ai-tag">${esc(T.aiTag)}</span></h3>
      <p class="summary">${esc(p.sum)}</p>
      <p class="muted">${esc(T.summaryNote)}</p></section>` : ""}
    <h3>${esc(T.why(p.cel))}</h3>
    <p class="muted">${esc(T.whyText)}</p>
    ${p.base != null ? `<p class="base-row"><b>${p.base} %</b><span>${esc(T.baseText(p.base, T["lvl_" + p.lvl]))}</span></p>` : ""}
    ${groups}
    <p class="warn">${esc(T.disclaimer)}</p>
    <p class="muted">${esc(T.updated)}: ${esc(upd)}</p>`;
}

let listScroll = 0, sheetBeforeDetail = "peek", currentId = null;
function showDetail(p, { fly, pan } = {}) {
  if (!p) return;
  const d = $("#detail");
  if (!currentId) { listScroll = $("#list-view").scrollTop; sheetBeforeDetail = sheet.dataset.state; }
  currentId = p.id;
  d.innerHTML = detailHtml(p);
  $("#list-view").hidden = true;
  d.hidden = false;
  d.scrollTop = 0;
  $("#back").onclick = closeDetail;
  if (sheet.dataset.state === "min") setSheet("peek");
  if (fly) focusPoint([p.lat, p.lng], Math.max(map.getZoom(), 16));
  else if (pan && mobile()) focusPoint([p.lat, p.lng]);
  if (selMarker) selMarker.setLatLng([p.lat, p.lng]);
  else selMarker = L.circleMarker([p.lat, p.lng], { renderer: canvas, radius: 15, color: cssVar("--fg"), weight: 3, fill: false, interactive: false }).addTo(map);
  document.title = `${p.n} – ${T.aboutTitle}`;
  $("#d-title").focus({ preventScroll: true });
}
function hideDetail() {
  if (!currentId) return;
  const id = currentId;
  currentId = null;
  $("#detail").hidden = true;
  $("#detail").innerHTML = "";
  $("#list-view").hidden = false;
  $("#list-view").scrollTop = listScroll;
  if (selMarker) { selMarker.remove(); selMarker = null; }
  document.title = T.aboutTitle;
  setSheet(sheetBeforeDetail === "min" ? "peek" : sheetBeforeDetail);
  renderList();
  $(`.item[data-id="${id}"]`)?.focus({ preventScroll: true });
}
// detail views are history entries, so the phone's back button / back swipe closes them
function openDetail(p, opts) {
  if (!p) return;
  const url = `${location.pathname}${location.search}#p=${p.id}`;
  if (history.state?.place) history.replaceState({ place: p.id }, "", url);
  else history.pushState({ place: p.id }, "", url);
  showDetail(p, opts);
}
function closeDetail() {
  if (history.state?.place) history.back();
  else { history.replaceState(null, "", location.pathname + location.search); hideDetail(); }
}
window.addEventListener("popstate", e => {
  if (shopsPop(e)) return;
  let p = BY_ID.get(e.state?.place);
  const m = !p && location.hash.match(/p=(\d+)/);  // a #p= link followed inside the page
  if (m && (p = BY_ID.get(+m[1]))) {
    history.replaceState({ place: p.id }, "", location.href);
    return showDetail(p, { fly: true });
  }
  if (p) showDetail(p, { pan: true }); else hideDetail();
});

/* ---------- bottom sheet ---------- */
const sheet = $("#sheet");
const STATES = ["min", "peek", "full"];
function setSheet(s) {
  sheet.dataset.state = s;
  document.body.dataset.sheet = s;
  $("#handle").setAttribute("aria-expanded", s === "full");
}
// translateY of the sheet's top edge for a state, in px from the sheet's own full position
function sheetTopFor(s) {
  const h = sheet.offsetHeight, vh = window.innerHeight;
  if (s === "full") return vh - h;
  if (s === "min") return vh - 76;
  return vh - vh * 0.38;
}
let dragJustEnded = false;
$("#handle").addEventListener("click", () => {
  if (dragJustEnded) return;
  setSheet(sheet.dataset.state === "full" ? "peek" : "full");
});
(() => {  // drag the handle / header between min, peek and full; follows the finger and snaps
  let start = null;
  sheet.addEventListener("pointerdown", e => {
    if (!mobile() || e.button > 0) return;
    const zone = e.target.closest(".grab, .drag-zone");
    if (!zone || (e.target.closest("select, a, input, .back") && !e.target.closest(".handle"))) return;
    const y0 = sheet.getBoundingClientRect().top;
    start = { y: e.clientY, y0, t: e.timeStamp, last: e.clientY, lastT: e.timeStamp, v: 0, moved: false, id: e.pointerId, el: e.target };
  });
  sheet.addEventListener("pointermove", e => {
    if (!start || e.pointerId !== start.id) return;
    const dy = e.clientY - start.y;
    if (!start.moved && Math.abs(dy) < 6) return;
    if (!start.moved) { start.moved = true; start.el.setPointerCapture?.(e.pointerId); sheet.classList.add("dragging"); }
    const minTop = sheetTopFor("full"), maxTop = sheetTopFor("min");
    const top = Math.max(minTop - 20, Math.min(maxTop + 20, start.y0 + dy));
    sheet.style.transform = `translateY(${top - minTop}px)`;
    const dt = e.timeStamp - start.lastT;
    if (dt > 0) start.v = (e.clientY - start.last) / dt;
    start.last = e.clientY; start.lastT = e.timeStamp;
  });
  const end = e => {
    if (!start || e.pointerId !== start.id) return;
    const s = start; start = null;
    if (!s.moved) return;
    sheet.classList.remove("dragging");
    sheet.style.transform = "";
    const projected = s.y0 + (e.clientY - s.y) + s.v * 180;
    let best = "peek", bestD = Infinity;
    for (const st of STATES) {
      const d = Math.abs(sheetTopFor(st) - projected);
      if (d < bestD) { best = st; bestD = d; }
    }
    setSheet(best);
    dragJustEnded = true;
    setTimeout(() => (dragJustEnded = false), 50);
  };
  sheet.addEventListener("pointerup", end);
  sheet.addEventListener("pointercancel", end);
})();

/* ---------- search with city / place suggestions ---------- */
const KNOWN_CITIES = [  // Baden-Württemberg's larger towns, so a city jump works even where no place is known yet
  ["Stuttgart", 48.7758, 9.1829], ["Karlsruhe", 49.0069, 8.4037], ["Mannheim", 49.4875, 8.466], ["Freiburg im Breisgau", 47.999, 7.8421],
  ["Heidelberg", 49.3988, 8.6724], ["Ulm", 48.4011, 9.9876], ["Heilbronn", 49.1427, 9.2109], ["Pforzheim", 48.8922, 8.6946],
  ["Reutlingen", 48.4914, 9.2043], ["Esslingen am Neckar", 48.7406, 9.3108], ["Ludwigsburg", 48.8974, 9.1916], ["Tübingen", 48.5216, 9.0576],
  ["Villingen-Schwenningen", 48.0626, 8.4936], ["Konstanz", 47.6603, 9.1758], ["Aalen", 48.8378, 10.0933], ["Sindelfingen", 48.7133, 9.0028],
  ["Schwäbisch Gmünd", 48.7996, 9.7977], ["Friedrichshafen", 47.6542, 9.4794], ["Offenburg", 48.4732, 7.9442], ["Göppingen", 48.7025, 9.6522],
  ["Waiblingen", 48.8303, 9.3166], ["Baden-Baden", 48.7606, 8.2398], ["Böblingen", 48.6856, 9.0153], ["Ravensburg", 47.781, 9.6122],
  ["Heidenheim an der Brenz", 48.6769, 10.1528], ["Rastatt", 48.858, 8.2034], ["Leonberg", 48.8003, 9.0136], ["Lörrach", 47.6156, 7.6614],
  ["Kehl", 48.5727, 7.8159], ["Singen (Hohentwiel)", 47.7594, 8.8403], ["Schwäbisch Hall", 49.1122, 9.7375], ["Weinheim", 49.545, 8.6714],
  ["Bruchsal", 49.1247, 8.5979], ["Nürtingen", 48.6267, 9.3353], ["Kirchheim unter Teck", 48.6483, 9.4517], ["Fellbach", 48.8095, 9.2758],
  ["Ettlingen", 48.9408, 8.4078], ["Biberach an der Riß", 48.0985, 9.79], ["Lahr", 48.339, 7.8728], ["Rottenburg am Neckar", 48.4772, 8.9342],
  ["Bietigheim-Bissingen", 48.9476, 9.1316], ["Filderstadt", 48.665, 9.2196], ["Ostfildern", 48.727, 9.249], ["Emmendingen", 48.121, 7.8492],
  ["Calw", 48.7146, 8.74], ["Freudenstadt", 48.4635, 8.4111], ["Tuttlingen", 47.985, 8.823], ["Balingen", 48.2753, 8.8547],
  ["Backnang", 48.9474, 9.4302], ["Rottweil", 48.168, 8.6247], ["Sinsheim", 49.253, 8.879], ["Mosbach", 49.353, 9.145],
  ["Überlingen", 47.7676, 9.1592], ["Meersburg", 47.6939, 9.2711], ["Herrenberg", 48.596, 8.87], ["Ehingen (Donau)", 48.2833, 9.7236],
  ["Crailsheim", 49.1347, 10.0706], ["Wertheim", 49.759, 9.517], ["Bad Mergentheim", 49.492, 9.773], ["Titisee-Neustadt", 47.905, 8.206],
  ["Schwetzingen", 49.3833, 8.5667], ["Waldkirch", 48.094, 7.962], ["Albstadt", 48.212, 9.023], ["Kornwestheim", 48.861, 9.185],
  ["Metzingen", 48.537, 9.286], ["Bad Urach", 48.492, 9.399], ["Achern", 48.631, 8.076], ["Bühl", 48.695, 8.135], ["Weil am Rhein", 47.593, 7.62],
];
function buildCities() {
  const out = new Map();
  for (const [name, lat, lng] of KNOWN_CITIES) out.set(norm(name), { name, lat, lng, n: 0, sumLat: 0, sumLng: 0 });
  for (const p of PLACES) {
    const c = cityOf(p);
    if (!c) continue;
    const k = norm(c);
    const e = out.get(k) || out.set(k, { name: c, n: 0, sumLat: 0, sumLng: 0 }).get(k);
    e.n++; e.sumLat += p.lat; e.sumLng += p.lng;
  }
  CITIES = [...out.values()].map(e => ({ name: e.name, n: e.n, lat: e.lat ?? e.sumLat / e.n, lng: e.lng ?? e.sumLng / e.n }));
  CITIES.forEach(c => (c.key = norm(c.name)));
  const top = CITIES.filter(c => c.n >= 2).sort((a, b) => b.n - a.n).slice(0, 8);
  $("#cities").innerHTML = top.map(c => `<button type="button" class="chip city" data-city="${esc(c.key)}">${esc(c.name.replace(/ im Breisgau| am Neckar/, ""))} <span class="n">${c.n}</span></button>`).join("");
}
$("#cities").addEventListener("click", e => {
  const b = e.target.closest("[data-city]");
  if (b) goCity(CITIES.find(c => c.key === b.dataset.city));
});
$("#near-btn").onclick = () => locate({ fly: true });

function goCity(c) {
  if (!c) return;
  setQuery("");
  render();
  const inCity = PLACES.filter(p => norm(cityOf(p)) === c.key);
  if (inCity.length >= 2) fitTo(L.latLngBounds(inCity.map(p => [p.lat, p.lng])), 14);
  else focusPoint([c.lat, c.lng], 13);
  if (sheet.dataset.state === "min") setSheet("peek");
}

const sug = $("#suggest"), qIn = $("#q");
let sugItems = [], sugActive = -1;
function setQuery(v) { qIn.value = v; $("#q-clear").hidden = !v; }
function suggestions() {
  const q = query();
  if (!q) {
    return [{ kind: "near" }, ...CITIES.filter(c => c.n >= 2).sort((a, b) => b.n - a.n).slice(0, 5).map(c => ({ kind: "city", c }))];
  }
  const cityScore = c => (c.key.startsWith(q) ? 0 : c.key.split(/[\s-]/).some(w => w.startsWith(q)) ? 1 : c.key.includes(q) ? 2 : 9);
  const cities = CITIES.map(c => [cityScore(c), c]).filter(([s]) => s < 9)
    .sort((a, b) => a[0] - b[0] || b[1].n - a[1].n).slice(0, 4).map(([, c]) => ({ kind: "city", c }));
  const places = PLACES.filter(p => prefixMatch(p._nameWords ??= words(p.n), q))
    .sort((a, b) => (norm(b.n).startsWith(q) - norm(a.n).startsWith(q)) || b.cel - a.cel).slice(0, 6).map(p => ({ kind: "place", p }));
  return [...cities, ...places];
}
function renderSuggest() {
  if (document.activeElement !== qIn || !loaded) return closeSuggest();
  sugItems = suggestions();
  sugActive = -1;
  if (!sugItems.length) return closeSuggest();
  sug.innerHTML = sugItems.map((s, i) => {
    if (s.kind === "near") return `<li role="option" id="sug-${i}" class="near"><span class="ico">◎</span><span>${esc(T.nearMe)}</span></li>`;
    if (s.kind === "city") return `<li role="option" id="sug-${i}"><span class="ico">⌖</span><span>${esc(s.c.name)}</span><small>${s.c.n ? esc(T.cityCount(s.c.n)) : esc(T.city)}</small></li>`;
    const p = s.p;
    return `<li role="option" id="sug-${i}"><span class="dot" style="background:${color(p)}"></span><span>${esc(p.n)}</span><small>${esc([cityOf(p), `${p.cel} %`].filter(Boolean).join(" · "))}</small></li>`;
  }).join("");
  sug.hidden = false;
  qIn.setAttribute("aria-expanded", "true");
  qIn.removeAttribute("aria-activedescendant");
}
function closeSuggest() {
  sug.hidden = true; sugActive = -1;
  qIn.setAttribute("aria-expanded", "false");
  qIn.removeAttribute("aria-activedescendant");
}
function pickSuggestion(i) {
  const s = sugItems[i];
  if (!s) return;
  closeSuggest();
  qIn.blur();
  if (s.kind === "near") { setQuery(""); render(); locate({ fly: true }); }
  else if (s.kind === "city") goCity(s.c);
  else { setQuery(""); render(); openDetail(s.p, { fly: true }); }
}
function moveActive(d) {
  if (sug.hidden) return;
  sugActive = (sugActive + d + sugItems.length) % sugItems.length;
  sug.querySelectorAll("li").forEach((li, i) => li.setAttribute("aria-selected", i === sugActive));
  qIn.setAttribute("aria-activedescendant", `sug-${sugActive}`);
  sug.querySelector(`#sug-${sugActive}`)?.scrollIntoView({ block: "nearest" });
}
sug.addEventListener("pointerdown", e => e.preventDefault());  // keep focus in the input
sug.addEventListener("click", e => {
  const li = e.target.closest("li[id]");
  if (li) pickSuggestion(+li.id.slice(4));
});
let qTimer;
qIn.addEventListener("input", () => {
  $("#q-clear").hidden = !qIn.value;
  renderSuggest();
  clearTimeout(qTimer);
  qTimer = setTimeout(render, 200);
});
qIn.addEventListener("focus", renderSuggest);
qIn.addEventListener("blur", () => setTimeout(closeSuggest, 100));
qIn.addEventListener("keydown", e => {
  if (e.key === "ArrowDown") { e.preventDefault(); moveActive(1); }
  else if (e.key === "ArrowUp") { e.preventDefault(); moveActive(-1); }
  else if (e.key === "Enter") {
    e.preventDefault();
    if (sugActive >= 0) pickSuggestion(sugActive);
    else if (query() && sugItems[0]?.kind === "city" && sugItems[0].c.key.startsWith(query())) pickSuggestion(0);
    else { closeSuggest(); qIn.blur(); clearTimeout(qTimer); render(); }
  } else if (e.key === "Escape") {
    if (!sug.hidden) closeSuggest(); else if (qIn.value) { setQuery(""); render(); }
  }
});
$("#q-clear").onclick = () => { setQuery(""); render(); qIn.focus(); };

/* ---------- geolocation ---------- */
function locate({ fly = true, quiet = false } = {}) {
  if (!navigator.geolocation) { if (!quiet) toast(T.geoUnsupported); return; }
  const btn = $("#locate");
  btn.classList.add("busy");
  navigator.geolocation.getCurrentPosition(pos => {
    btn.classList.remove("busy");
    btn.classList.add("on");
    me = { lat: pos.coords.latitude, lng: pos.coords.longitude };
    const ll = [me.lat, me.lng];
    if (!meMarker) {
      meCircle = L.circle(ll, { radius: pos.coords.accuracy, color: "#2a7de1", weight: 1, fillOpacity: 0.08, interactive: false }).addTo(map);
      meMarker = L.circleMarker(ll, { radius: 8, color: "#fff", weight: 3, fillColor: "#2a7de1", fillOpacity: 1, interactive: false }).addTo(map);
    } else { meMarker.setLatLng(ll); meCircle.setLatLng(ll).setRadius(pos.coords.accuracy); }
    $("#sort").value = "distance";
    if (fly) {
      // show me plus the closest few places, instead of an arbitrary zoom level
      const near = PLACES.filter(p => visible(p)).map(p => [distKm(me, p), p]).sort((a, b) => a[0] - b[0]).slice(0, 4).filter(([d]) => d < 40);
      if (near.length) fitTo(L.latLngBounds([ll, ...near.map(([, p]) => [p.lat, p.lng])]), 15);
      else { focusPoint(ll, 12); toast(T.noneNearby); }
      if (sheet.dataset.state === "min") setSheet("peek");
    }
    renderList();
  }, err => {
    btn.classList.remove("busy");
    if (!quiet) toast(err.code === 1 ? T.geoDenied : T.geoFail);
  }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 120000 });
}
$("#locate").onclick = () => locate({ fly: true });

/* ---------- other controls ---------- */
$("#sort").addEventListener("change", renderList);
let userMoved = false;
map.on("movestart", () => (userMoved = true));
map.on("moveend", () => {
  renderList();
  if (loaded) localStorage.setItem("gf-view", JSON.stringify({ c: map.getCenter(), z: map.getZoom() }));
});
map.on("click", () => {
  if (currentId) closeDetail();
  else if (sheet.dataset.state === "full" && mobile()) setSheet("peek");
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && currentId && !document.querySelector("dialog[open]") && document.activeElement !== qIn) closeDetail();
});
// disclaimer on opening the site, once per browser session; it can only be closed with the button
const consent = $("#consent");
if (!sessionStorage.getItem("gf-consent")) {
  consent.addEventListener("cancel", e => e.preventDefault());
  consent.addEventListener("close", () => {
    if (consent.returnValue === "ok") sessionStorage.setItem("gf-consent", "1");
    else consent.showModal();
  });
  consent.showModal();
}
$("#info-btn").onclick = () => $("#info").showModal();
document.querySelectorAll("[data-lang]").forEach(b => {
  b.setAttribute("aria-pressed", b.dataset.lang === LANG);
  b.onclick = () => {
    localStorage.setItem("gf-lang", b.dataset.lang);
    const u = new URL(location.href); u.searchParams.delete("lang");
    location.replace(u);
  };
});

/* ---------- online shops & stores (member recommendations from zoeliakie-austausch.de) ---------- */
const shopsDlg = $("#shops");
let SHOPS = null, SHOPS_META = {}, shopsLoading = null, ignoreShopPop = false, shopsClosingByNav = false;
const shopActive = new Set();
let shopPg = null;  // the product filter: one group key or null
const countryName = c => (c && T.countries[c]) || c || "";
const httpUrl = u => /^https?:\/\//i.test(u || "") ? u : null;
// "100 % glutenfrei" and a certification are shown only with the page that says so (from the shop check)
const shopGfOnly = s => s.gf_only === true && httpUrl(s.gf_only_url);
const shopCert = s => s.cert && httpUrl(s.cert_url) ? s.cert : null;
const shopPgs = s => (s.products || []).filter(k => T.pg[k]);
const SHOP_FILTERS = [{ id: "online", test: s => s.online }, { id: "local", test: s => s.local }, { id: "bw", test: s => s.bw },
  { id: "gf_only", test: s => !!shopGfOnly(s) }];
const shopTagLabels = s => [...new Set((s.tags || []).map(t => T.shopTags[t]).filter(Boolean))];
function loadShops() {
  shopsLoading ??= fetch("data/shops.json", { cache: "no-cache" })
    .then(r => { if (!r.ok) throw r; return r.json(); })
    .then(d => {
      SHOPS_META = d;
      SHOPS = (d.shops || []).slice().sort((a, b) => a.n.localeCompare(b.n, LANG));
      $("#shops-n").textContent = SHOPS.length;
      renderShopPgs();
    })
    .catch(e => { shopsLoading = null; throw e; });
  return shopsLoading;
}
function shopHtml(s) {
  const primary = s.online ? (httpUrl(s.shop) || httpUrl(s.web)) : null;
  const web = httpUrl(s.web) && httpUrl(s.web) !== primary ? httpUrl(s.web) : (!primary ? httpUrl(s.shop) : null);
  const place = [[s.zip, s.city].filter(Boolean).join(" "), s.country && s.country !== "Deutschland" ? countryName(s.country) : ""]
    .filter(Boolean).join(", ");
  const links = [
    primary ? `<a class="btn primary small" target="_blank" rel="noopener" href="${esc(primary)}">${esc(T.toShop)}</a>` : "",
    web ? `<a class="btn small" target="_blank" rel="noopener" href="${esc(web)}">${esc(T.shopWeb)}</a>` : "",
  ].join("");
  const pgs = shopPgs(s), cert = shopCert(s);
  const claims = [
    shopGfOnly(s) ? `<a class="badge gf-only" target="_blank" rel="noopener" href="${esc(s.gf_only_url)}" title="${esc(T.gfOnlyTitle)}">${esc(T.gfOnly)}</a>` : "",
    cert ? `<a class="badge cert" target="_blank" rel="noopener" href="${esc(s.cert_url)}" title="${esc(T.certTitle)}">${esc(T.certLabel(
      cert.split(", ").map(c => T.certNames[c] || c).join(", ")))}</a>` : "",
  ].join("");
  const checked = s.checked && !isNaN(new Date(s.checked)) ? new Date(s.checked).toLocaleDateString(LANG) : "";
  return `<li class="shop">
    <h3>${esc(s.n)}</h3>
    ${place ? `<p class="shop-place">${esc(place)}</p>` : ""}
    <div class="tags">${shopTagLabels(s).map(l => `<span class="badge">${esc(l)}</span>`).join("")}</div>
    ${claims ? `<div class="claims">${claims}</div>` : ""}
    ${pgs.length ? `<p class="pgs"><span class="pgs-label">${esc(T.pgLabel)}</span> ${pgs.map(k =>
      `<span class="pg${k === shopPg ? " on" : ""}">${esc(T.pg[k])}</span>`).join("")}</p>` : ""}
    ${links ? `<div class="actions">${links}</div>` : ""}
    ${s.gone ? `<p class="shop-gone">${esc(T.shopGone)}${checked ? ` · ${esc(T.shopChecked(checked))}` : ""}</p>` : ""}
    ${httpUrl(s.src) ? `<a class="src-link" target="_blank" rel="noopener" href="${esc(s.src)}">${esc(T.shopSrc)}</a>` : ""}
  </li>`;
}
// product filter: one chip per group that at least one shop has, with its count; tap again to clear
function renderShopPgs() {
  const box = $("#shop-pgs");
  const n = k => SHOPS.filter(s => shopPgs(s).includes(k)).length;
  const keys = Object.keys(T.pg).filter(k => n(k));
  box.hidden = !keys.length;
  box.innerHTML = keys.map(k => `<button type="button" class="chip" data-pg="${k}" aria-pressed="${k === shopPg}">${esc(T.pg[k])}<span class="n">${n(k)}</span></button>`).join("");
}
$("#shop-pgs").addEventListener("click", e => {
  const b = e.target.closest("[data-pg]");
  if (!b) return;
  shopPg = shopPg === b.dataset.pg ? null : b.dataset.pg;
  $("#shop-pgs").querySelectorAll("[data-pg]").forEach(x => x.setAttribute("aria-pressed", x.dataset.pg === shopPg));
  renderShops();
});
function renderShops() {
  const list = $("#shop-list");
  if (!SHOPS) { list.innerHTML = `<li class="skeleton" aria-hidden="true"><span></span><span></span></li>`.repeat(3); return; }
  const q = norm($("#sq").value.trim());
  const fs = SHOP_FILTERS.filter(f => shopActive.has(f.id));
  const items = SHOPS.filter(s => fs.every(f => f.test(s)) && (!shopPg || shopPgs(s).includes(shopPg)) && (!q || prefixMatch(
    s._hay ??= words(`${s.n} ${s.zip || ""} ${s.city || ""} ${countryName(s.country)} ${s.country || ""} ${shopTagLabels(s).join(" ")} ${shopPgs(s).map(k => T.pg[k]).join(" ")}`), q)));
  const upd = SHOPS_META.updated && !isNaN(new Date(SHOPS_META.updated)) ? ` · ${T.updated}: ${new Date(SHOPS_META.updated).toLocaleDateString(LANG)}` : "";
  $("#shops-count").textContent = T.shopsCount(items.length) + upd;
  list.innerHTML = items.length ? items.map(shopHtml).join("")
    : `<li class="empty"><p>${esc(T.shopsNone)}</p><button type="button" class="btn" id="shops-reset">${esc(T.resetFilters)}</button></li>`;
  $("#shops-reset")?.addEventListener("click", () => {
    shopActive.clear();
    shopPg = null;
    $("#shop-filters").querySelectorAll("[data-sf]").forEach(b => b.setAttribute("aria-pressed", "false"));
    $("#shop-pgs").querySelectorAll("[data-pg]").forEach(b => b.setAttribute("aria-pressed", "false"));
    $("#sq").value = "";
    renderShops();
  });
}
function shopsFailed() {
  $("#shops-count").textContent = T.loadError;
  $("#shop-list").innerHTML = `<li class="empty"><button type="button" class="btn primary" id="shops-retry">${esc(T.retry)}</button></li>`;
  $("#shops-retry").onclick = () => { renderShops(); loadShops().then(renderShops, shopsFailed); };
}
// the shop list is a history entry too, so back / back swipe closes it
function openShops(push = true) {
  if (push && !history.state?.shops) history.pushState({ shops: true }, "", `${location.pathname}${location.search}#shops`);
  if (!shopsDlg.open) { shopsDlg.showModal(); shopsDlg.scrollTop = 0; }
  renderShops();
  loadShops().then(renderShops, shopsFailed);
}
shopsDlg.addEventListener("close", () => {
  if (shopsClosingByNav) { shopsClosingByNav = false; return; }
  if (history.state?.shops) { ignoreShopPop = true; history.back(); }
});
// called first by the popstate handler; true when the event was about the shop list
function shopsPop(e) {
  if (ignoreShopPop) { ignoreShopPop = false; return true; }
  if (e.state?.shops || (!e.state && location.hash === "#shops")) {
    if (!e.state) history.replaceState({ shops: true }, "", location.href);
    openShops(false);
    return true;
  }
  if (shopsDlg.open) { shopsClosingByNav = true; shopsDlg.close(); return true; }
  return false;
}
$("#shops-btn").onclick = () => openShops();
$("#shops-close").onclick = () => shopsDlg.close();
$("#shop-filters").innerHTML = SHOP_FILTERS.map(f =>
  `<button type="button" class="chip" data-sf="${f.id}" aria-pressed="false">${esc(T["sf_" + f.id])}</button>`).join("");
$("#shop-filters").addEventListener("click", e => {
  const b = e.target.closest("[data-sf]");
  if (!b) return;
  shopActive.has(b.dataset.sf) ? shopActive.delete(b.dataset.sf) : shopActive.add(b.dataset.sf);
  b.setAttribute("aria-pressed", shopActive.has(b.dataset.sf));
  renderShops();
});
let sqTimer;
$("#sq").addEventListener("input", () => { clearTimeout(sqTimer); sqTimer = setTimeout(renderShops, 150); });
$("#sq").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); e.target.blur(); } });
setTimeout(() => loadShops().catch(() => {}), 1200);  // fills in the count on the button
if (location.hash === "#shops") {  // deep link; after the disclaimer if that is showing
  history.replaceState(null, "", location.pathname + location.search);
  const consentDlg = $("#consent");
  if (consentDlg.open) consentDlg.addEventListener("close", function h() {
    if (!consentDlg.open) { consentDlg.removeEventListener("close", h); openShops(); }
  });
  else openShops();
}

/* ---------- data ---------- */
function showLoading() {
  $("#count").textContent = T.loading;
  $("#list").innerHTML = Array.from({ length: 4 }, () => `<li class="skeleton" aria-hidden="true"><span></span><span></span></li>`).join("");
}
async function load() {
  showLoading();
  try {
    const regions = await fetch("data/regions.json", { cache: "no-cache" }).then(r => { if (!r.ok) throw r; return r.json(); });
    const files = await Promise.all(Object.keys(regions).map(k => fetch(`data/${k}.json`, { cache: "no-cache" }).then(r => { if (!r.ok) throw r; return r.json(); })));
    PLACES = files.flatMap(f => f.places);
    MULTI_REGION = Object.values(regions).filter(r => r.count > 0).length > 1;
    META = files[0] || {};
    const cov = files.reduce((acc, f) => {
      for (const [k, v] of Object.entries(f.coverage || {})) acc[k] = (acc[k] || 0) + v;
      return acc;
    }, {});
    if (cov.total) $("#coverage").textContent = `${T.coverage(cov)} ${META.generated ? T.generated(META.generated) : ""}`;
  } catch (e) {
    $("#count").textContent = T.loadError;
    $("#list").innerHTML = `<li class="empty"><div class="actions"><button type="button" class="btn primary" id="retry">${esc(T.retry)}</button></div></li>`;
    $("#retry").onclick = load;
    return;
  }
  BY_ID = new Map(PLACES.map(p => [p.id, p]));
  PLACES.forEach(p => markers.set(p.id, makeMarker(p)));
  loaded = true;
  buildCities();
  updateChipCounts();
  render();
  const m = location.hash.match(/p=(\d+)/);
  const deep = m && BY_ID.get(+m[1]);
  if (MULTI_REGION && !deep) map.setView(GERMANY, 6);  // more than Baden-Württemberg on the map
  if (deep) {
    history.replaceState(null, "", location.pathname + location.search);
    openDetail(deep, { fly: true });
    return;
  }
  try {
    const v = JSON.parse(localStorage.getItem("gf-view") || "null");
    if (v?.c && v.z) map.setView(v.c, v.z, { animate: false });
  } catch { /* ignore */ }
  userMoved = false;
  // returning visitors who already allowed location see their surroundings right away
  navigator.permissions?.query({ name: "geolocation" }).then(s => {
    if (s.state === "granted") locate({ fly: !userMoved && !currentId, quiet: true });
  }).catch(() => {});
}
load();

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
