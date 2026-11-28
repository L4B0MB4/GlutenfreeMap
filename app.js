"use strict";

/* ---------- i18n ---------- */
const I18N = {
  de: {
    search: "Ort oder Restaurant suchen", locate: "Mein Standort",
    places: n => `${n} Orte im Kartenausschnitt`, none: "Keine Orte im Ausschnitt. Karte verschieben oder Filter ändern.",
    sortCeliac: "Zöliakie-Sicherheit", sortDistance: "Entfernung",
    f_safe: "Zöliakie ≥ 70 %", f_dedicated: "100 % glutenfrei", f_options: "Glutenfreie Optionen", f_mentioned: "Erwähnt", f_warn: "Warnungen",
    lvl_dedicated: "100 % glutenfrei", lvl_options: "Glutenfreie Optionen", lvl_mentioned: "Glutenfrei erwähnt", lvl_none: "Kein Angebot bekannt",
    celiac: "Zöliakie-Sicherheit", strength_low: "Datenlage: gering", strength_medium: "Datenlage: mittel", strength_high: "Datenlage: gut",
    why: p => `Warum ${p} %?`, whyText: "Die Einschätzung kombiniert alle gefundenen Hinweise. Grün erhöht, rot senkt die Sicherheit.",
    owner: "Antwort des Betriebs:", onSite: "Auf der Website ansehen ↗",
    summaryTitle: "Was Rezensionen sagen", summaryNote: "Google-Rezensionen, automatisch von einer lokalen KI (Qwen3) in eigenen Worten zusammengefasst – kann Fehler enthalten.",
    consentTitle: "Bitte kurz lesen", consentOk: "Verstanden",
    consentText: "Diese Karte wertet Rezensionen, Speisekarten und OpenStreetMap automatisch aus. Die Prozentzahlen und Texte beruhen auf Erfahrungen anderer Gäste und sind keine Garantie in irgendeiner Form – weder dafür, dass ein Lokal glutenfrei kocht, noch dass es für Zöliakie sicher ist.",
    consentAi: "Die Zusammenfassungen der Rezensionen schreibt ein kleines KI-Modell, das lokal läuft. Es kann sich irren oder Dinge falsch gewichten.",
    consentAsk: "Bei Zöliakie bitte immer vor Ort nach Zubereitung und Kontamination fragen.",
    back: "‹ Zurück zur Liste", route: "Route", call: "Anrufen", website: "Website", updated: "Stand",
    aboutTitle: "Glutenfrei Karte", close: "Schließen", legend: "Farben = Zöliakie-Sicherheit",
    aboutText: "Restaurants, Cafés und Bäckereien mit glutenfreiem Angebot – automatisch ausgewertet aus OpenStreetMap, Google Maps (Rezensionen) und den Speisekarten auf den Websites der Betriebe.",
    howTitle: "Wie entsteht die Prozentzahl?",
    howText: "Jeder Text (Rezension, Speisekarte, Beschreibung) wird nach Hinweisen durchsucht: zertifiziert (z. B. DZG), 100 % glutenfrei, getrennte Zubereitung, Erfahrungen von Zöliakie-Betroffenen, geschultes Personal – oder Warnungen wie Kontamination und Beschwerden. Jeder Hinweis verschiebt die Sicherheit nach oben oder unten; mehrfach gleiche Hinweise zählen abnehmend. Die Datenlage zeigt, wie viele unabhängige Hinweise es gibt.",
    disclaimer: "Automatische Auswertung ohne Gewähr. Bei Zöliakie bitte immer vor Ort nach Zubereitung und Kontamination fragen.",
    coverage: c => `Geprüft: ${c.total.toLocaleString("de")} Gastro-Betriebe · davon ${c.google_checked.toLocaleString("de")} auf Google Maps und ${c.web_checked.toLocaleString("de")} Websites durchsucht · ${c.with_evidence.toLocaleString("de")} mit Hinweisen auf glutenfrei.`,
    generated: d => `Daten vom ${new Date(d).toLocaleDateString("de")}`,
    sig: {
      certified: "Zertifiziert (z. B. DZG)", dedicated: "Komplett glutenfrei", separate_prep: "Getrennte Zubereitung / eigene Fritteuse",
      celiac_ok: "Zöliakie-Betroffene: gut vertragen", staff_aware: "Personal kennt sich aus", positive: "Glutenfreie Gerichte erwähnt",
      topic: "Rezensionsthema „glutenfrei“", cross_contam: "Kontaminationsrisiko erwähnt", sick: "Beschwerden nach dem Essen berichtet",
      not_celiac: "„Nicht für Zöliakie geeignet“", no_gf: "Kein glutenfreies Angebot", osm_only: "OpenStreetMap: nur glutenfrei",
      osm_yes: "OpenStreetMap: glutenfreie Optionen", osm_limited: "OpenStreetMap: eingeschränkt glutenfrei", osm_no: "OpenStreetMap: nicht glutenfrei",
      name_gf: "„glutenfrei“ im Namen", temporary: "Nur zeitweise (z. B. „glutenfreie Woche“)",
    },
    src: { "google-maps": "Google Maps", "google-places": "Google Maps", osm: "OpenStreetMap" },
    times: n => `${n}×`,
  },
  en: {
    search: "Search place or restaurant", locate: "My location",
    places: n => `${n} places in view`, none: "No places in view. Move the map or change filters.",
    sortCeliac: "Celiac safety", sortDistance: "Distance",
    f_safe: "Celiac ≥ 70 %", f_dedicated: "100 % gluten-free", f_options: "Gluten-free options", f_mentioned: "Mentioned", f_warn: "Warnings",
    lvl_dedicated: "100 % gluten-free", lvl_options: "Gluten-free options", lvl_mentioned: "Gluten-free mentioned", lvl_none: "No known offer",
    celiac: "Celiac safety", strength_low: "Evidence: thin", strength_medium: "Evidence: moderate", strength_high: "Evidence: strong",
    why: p => `Why ${p} %?`, whyText: "The estimate combines every signal found. Green raises, red lowers the safety.",
    owner: "Reply from the business:", onSite: "See it on the website ↗",
    summaryTitle: "What reviews say", summaryNote: "Google reviews, summarized automatically by a local AI model (Qwen3) in its own words – may contain mistakes.",
    consentTitle: "Please read first", consentOk: "Understood",
    consentText: "This map analyses reviews, menus and OpenStreetMap automatically. The percentages and texts are based on other guests' experiences and are not a guarantee of any kind – neither that a place cooks gluten-free nor that it is safe for celiac disease.",
    consentAi: "The review summaries are written by a small AI model running locally. It can be wrong or weigh things incorrectly.",
    consentAsk: "With celiac disease always ask on site about preparation and cross-contamination.",
    back: "‹ Back to list", route: "Directions", call: "Call", website: "Website", updated: "Updated",
    aboutTitle: "Gluten-free map", close: "Close", legend: "Colours = celiac safety",
    aboutText: "Restaurants, cafés and bakeries with gluten-free food – automatically analysed from OpenStreetMap, Google Maps reviews and the menus on the places' own websites.",
    howTitle: "Where does the percentage come from?",
    howText: "Every text (review, menu, description) is checked for signals: certified, 100 % gluten-free, separate preparation, experiences of people with celiac disease, trained staff – or warnings like cross-contamination and reactions. Each signal moves the safety up or down; repeated signals count with diminishing weight. The evidence level shows how many independent signals exist.",
    disclaimer: "Automated analysis without guarantee. With celiac disease always ask on site about preparation and cross-contamination.",
    coverage: c => `Checked: ${c.total.toLocaleString("en")} food places · ${c.google_checked.toLocaleString("en")} on Google Maps and ${c.web_checked.toLocaleString("en")} websites scanned · ${c.with_evidence.toLocaleString("en")} with gluten-free signals.`,
    generated: d => `Data from ${new Date(d).toLocaleDateString("en")}`,
    sig: {
      certified: "Certified (e.g. DZG)", dedicated: "Fully gluten-free", separate_prep: "Separate preparation / fryer",
      celiac_ok: "Celiacs report no issues", staff_aware: "Staff is knowledgeable", positive: "Gluten-free dishes mentioned",
      topic: "Review topic “gluten-free”", cross_contam: "Cross-contamination risk mentioned", sick: "Reactions reported",
      not_celiac: "“Not suitable for celiacs”", no_gf: "No gluten-free offer", osm_only: "OpenStreetMap: gluten-free only",
      osm_yes: "OpenStreetMap: gluten-free options", osm_limited: "OpenStreetMap: limited", osm_no: "OpenStreetMap: no gluten-free",
      name_gf: "“gluten-free” in the name", temporary: "Only at times (e.g. “gluten-free week”)",
    },
    src: { "google-maps": "Google Maps", "google-places": "Google Maps", osm: "OpenStreetMap" },
    times: n => `${n}×`,
  },
};
const LANG = (navigator.language || "de").toLowerCase().startsWith("de") ? "de" : "en";
const T = I18N[LANG];
document.documentElement.lang = LANG;
document.querySelectorAll("[data-i18n]").forEach(el => (el.textContent = T[el.dataset.i18n]));
document.querySelectorAll("[data-i18n-ph]").forEach(el => (el.placeholder = T[el.dataset.i18nPh]));
document.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = T[el.dataset.i18nTitle]; el.setAttribute("aria-label", el.title); });

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const RISK = new Set(["sick", "not_celiac", "cross_contam", "osm_no", "no_gf"]);
const hasRisk = p => p.why.some(r => r.effect < -0.4 && RISK.has(r.signal));
function color(p) {
  if (hasRisk(p) && p.cel < 25) return "var(--c-bad)";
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
const ring = (p, big) => `<div class="ring${big ? " big" : ""}" style="--p:${p.cel};--c:${color(p)}"><b>${p.cel}%</b></div>`;

/* ---------- map ---------- */
const map = L.map("map", { zoomControl: false, attributionControl: true }).setView([48.66, 9.0], 8);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);
L.control.zoom({ position: "bottomright" }).addTo(map);
const cluster = L.markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 45, disableClusteringAtZoom: 15 });
map.addLayer(cluster);

/* ---------- state ---------- */
let PLACES = [], META = {}, me = null;
const FILTERS = [
  { id: "safe", dot: "var(--c-high)", test: p => p.cel >= 70 },
  { id: "dedicated", dot: "var(--c-high)", test: p => p.lvl === "dedicated" },
  { id: "options", dot: "var(--c-mid)", test: p => p.lvl === "options" },
  { id: "mentioned", dot: "var(--c-low)", test: p => p.lvl === "mentioned" },
  { id: "warn", dot: "var(--c-bad)", test: p => hasRisk(p) },
];
const active = new Set();
const markers = new Map();

function visible(p) {
  const q = $("#q").value.trim().toLowerCase();
  if (q && !(`${p.n} ${p.a || ""} ${p.c || ""}`.toLowerCase().includes(q))) return false;
  if (!active.size) return p.lvl !== "none" || hasRisk(p);
  return [...active].some(id => FILTERS.find(f => f.id === id).test(p));
}

/* ---------- chips ---------- */
const chips = $("#chips");
FILTERS.forEach(f => {
  const b = document.createElement("button");
  b.className = "chip"; b.setAttribute("aria-pressed", "false");
  b.innerHTML = `<span class="dot" style="background:${f.dot}"></span>${esc(T["f_" + f.id])}`;
  b.onclick = () => {
    active.has(f.id) ? active.delete(f.id) : active.add(f.id);
    b.setAttribute("aria-pressed", active.has(f.id));
    render();
  };
  chips.appendChild(b);
});

/* ---------- render ---------- */
function render() {
  cluster.clearLayers();
  markers.clear();
  const shown = PLACES.filter(visible);
  const layers = shown.map(p => {
    const m = L.circleMarker([p.lat, p.lng], {
      radius: p.lvl === "dedicated" ? 10 : 7, weight: 2, color: "#fff", fillColor: cssVar(color(p)), fillOpacity: 0.95,
    });
    m.on("click", () => openDetail(p));
    markers.set(p.id, m);
    return m;
  });
  cluster.addLayers(layers);
  renderList();
}

function renderList() {
  const b = map.getBounds();
  const center = me || map.getCenter();
  let items = PLACES.filter(p => visible(p) && b.contains([p.lat, p.lng]));
  items.forEach(p => (p._d = distKm(center, p)));
  items.sort($("#sort").value === "distance" ? (a, c) => a._d - c._d : (a, c) => c.cel - a.cel || a._d - c._d);
  $("#count").textContent = T.places(items.length);
  const list = $("#list");
  if (!items.length) { list.innerHTML = `<li class="empty">${esc(T.none)}</li>`; return; }
  list.innerHTML = items.slice(0, 200).map(p => `
    <li class="item" data-id="${p.id}">
      ${ring(p)}
      <div>
        <h2>${esc(p.n)}</h2>
        <div class="sub"><span class="badge">${esc(T["lvl_" + p.lvl])}</span>${esc(p.c || "")}</div>
        <div class="sub">${esc(p.a || "")} · ${fmtDist(p._d)}</div>
      </div>
    </li>`).join("");
}
$("#list").addEventListener("click", e => {
  const li = e.target.closest(".item");
  if (li) openDetail(PLACES.find(p => p.id === +li.dataset.id), true);
});

function openDetail(p, fly) {
  if (!p) return;
  if (fly) map.setView([p.lat, p.lng], Math.max(map.getZoom(), 16));
  history.replaceState(null, "", `#p=${p.id}`);
  const links = [];
  links.push(`<a class="btn primary" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}">${esc(T.route)}</a>`);
  if (p.g) links.push(`<a class="btn" target="_blank" rel="noopener" href="${esc(p.g)}">Google Maps</a>`);
  if (p.tel) links.push(`<a class="btn" href="tel:${esc(p.tel.replace(/\s/g, ""))}">${esc(T.call)}</a>`);
  if (p.w) links.push(`<a class="btn" target="_blank" rel="noopener" href="${esc(/^https?:/.test(p.w) ? p.w : "https://" + p.w)}">${esc(T.website)}</a>`);
  p.links.forEach(l => links.push(`<a class="btn" target="_blank" rel="noopener" href="${esc(l.url)}">${esc(T.src[l.src] || l.src)}</a>`));
  const why = p.why.map(r => {
    const cls = r.effect > 0 ? "up" : r.effect < 0 ? "down" : "neutral";
    const eff = r.effect > 0 ? "▲" : r.effect < 0 ? "▼" : "•";
    const quotes = (r.examples || []).map((q, i) => {
      const u = (r.urls || [])[i];
      const link = u ? ` <a class="src-link" target="_blank" rel="noopener" href="${esc(u)}">${esc(T.onSite)}</a>` : "";
      return q.startsWith("[Betrieb] ")
        ? `<q><span class="muted">${esc(T.owner)}</span> ${esc(q.slice(10))}</q>${link}`
        : `<q>${esc(q)}</q>${link}`;
    }).join("");
    return `<li><div class="sig"><span>${esc(T.sig[r.signal] || r.signal)} <span class="muted">${T.times(r.count)}</span></span>
      <span class="eff ${cls}">${eff}</span></div>${quotes}</li>`;
  }).join("");
  const d = $("#detail");
  d.innerHTML = `
    <button class="back" id="back">${esc(T.back)}</button>
    <div class="d-head">${ring(p, true)}
      <div><h2>${esc(p.n)}</h2>
        <div><span class="badge">${esc(T["lvl_" + p.lvl])}</span></div>
        <div class="strength">${esc(T.celiac)} · ${esc(T["strength_" + p.str])}</div>
      </div>
    </div>
    <p class="muted">${esc([p.c, p.a].filter(Boolean).join(" · "))}</p>
    <div class="actions">${links.join("")}</div>
    ${p.sum ? `<h3>${esc(T.summaryTitle)}</h3><p class="summary">${esc(p.sum)}</p><p class="muted">${esc(T.summaryNote)}</p>` : ""}
    <h3>${esc(T.why(p.cel))}</h3>
    <p class="muted">${esc(T.whyText)}</p>
    <ul class="why">${why}</ul>
    <p class="warn">${esc(T.disclaimer)}</p>
    <p class="muted">${esc(T.updated)}: ${esc(p.upd)}</p>`;
  $("#list-view").hidden = true;
  d.hidden = false;
  d.scrollTop = 0;
  $("#back").onclick = closeDetail;
  setSheet("full");
}
function closeDetail() {
  $("#detail").hidden = true;
  $("#list-view").hidden = false;
  history.replaceState(null, "", location.pathname);
  setSheet("peek");
}

/* ---------- bottom sheet ---------- */
const sheet = $("#sheet");
const STATES = ["min", "peek", "full"];
function setSheet(s) { sheet.dataset.state = s; }
$("#handle").addEventListener("click", () => setSheet(sheet.dataset.state === "full" ? "peek" : "full"));
(() => {  // drag the handle to move between min / peek / full
  let startY = null, startState;
  const h = $("#handle");
  h.addEventListener("pointerdown", e => { startY = e.clientY; startState = sheet.dataset.state; h.setPointerCapture(e.pointerId); });
  h.addEventListener("pointerup", e => {
    if (startY === null) return;
    const dy = e.clientY - startY; startY = null;
    if (Math.abs(dy) < 30) return;
    const i = STATES.indexOf(startState) + (dy < 0 ? 1 : -1);
    setSheet(STATES[Math.max(0, Math.min(2, i))]);
  });
})();

/* ---------- controls ---------- */
let qTimer;
$("#q").addEventListener("input", () => { clearTimeout(qTimer); qTimer = setTimeout(render, 200); });
$("#sort").addEventListener("change", renderList);
map.on("moveend", renderList);
map.on("click", () => { if (sheet.dataset.state === "full" && $("#detail").hidden) setSheet("peek"); });
$("#locate").onclick = () => {
  navigator.geolocation?.getCurrentPosition(pos => {
    me = { lat: pos.coords.latitude, lng: pos.coords.longitude };
    L.circleMarker([me.lat, me.lng], { radius: 8, color: "#fff", weight: 3, fillColor: "#2a7de1", fillOpacity: 1 }).addTo(map);
    map.setView([me.lat, me.lng], 14);
    $("#sort").value = "distance";
    renderList();
  });
};
// disclaimer on opening the site, once per browser session
const consent = $("#consent");
if (!sessionStorage.getItem("gf-consent")) {
  consent.addEventListener("close", () => sessionStorage.setItem("gf-consent", "1"));
  consent.addEventListener("cancel", e => e.preventDefault());  // Esc does not skip it
  consent.showModal();
}
$("#info-btn").onclick = () => $("#info").showModal();
$("#legend").innerHTML = [
  ["var(--c-high)", "≥ 70 %"], ["var(--c-mid)", "40–69 %"], ["var(--c-low)", "15–39 %"], ["var(--c-none)", "< 15 %"],
  ["var(--c-bad)", T.f_warn],
].map(([c, l]) => `<li><span class="dot" style="background:${c}"></span>${esc(l)}</li>`).join("");

/* ---------- data ---------- */
(async function load() {
  const regions = await fetch("data/regions.json", { cache: "no-cache" }).then(r => r.json());
  const files = await Promise.all(Object.keys(regions).map(k => fetch(`data/${k}.json`, { cache: "no-cache" }).then(r => r.json())));
  PLACES = files.flatMap(f => f.places);
  META = files[0] || {};
  const cov = files.reduce((acc, f) => {
    for (const [k, v] of Object.entries(f.coverage || {})) acc[k] = (acc[k] || 0) + v;
    return acc;
  }, {});
  if (cov.total) $("#coverage").textContent = `${T.coverage(cov)} ${META.generated ? T.generated(META.generated) : ""}`;
  render();
  const m = location.hash.match(/p=(\d+)/);
  if (m) openDetail(PLACES.find(p => p.id === +m[1]), true);
})();

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
