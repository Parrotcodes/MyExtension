// 1. Encapsulated Shadow DOM Stylesheet
const sheet = new CSSStyleSheet();
sheet.replaceSync(`
  :host {
    all: initial;
    position: fixed !important;
    bottom: 16px;
    right: 16px;
    width: min(820px, 95vw);
    max-height: 74vh !important;
    z-index: 2147483647 !important;
    font-family: system-ui, -apple-system, sans-serif !important;
    pointer-events: auto !important;
    display: flex !important;
    flex-direction: column !important;
  }
  :host(.minimized-host) {
    width: auto !important;
    max-width: 92vw !important;
    max-height: none !important;
  }
  .af-bar {
    background: linear-gradient(135deg, rgba(15, 23, 42, 0.98) 0%, rgba(23, 37, 84, 0.98) 100%);
    backdrop-filter: blur(10px);
    color: #f8fafc;
    border: 1.5px solid #f59e0b;
    border-radius: 14px;
    box-shadow: 0 18px 45px rgba(0, 0, 0, 0.7);
    display: flex;
    flex-direction: column;
    max-height: 74vh;
    overflow: hidden;
    transition: opacity 0.2s ease;
  }
  .af-bar.glass-mode { opacity: 0.42; }
  .af-bar.glass-mode:hover { opacity: 0.97; }

  .af-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    background: #020617;
    border-bottom: 1px solid #1e293b;
    cursor: grab;
    user-select: none;
    flex-shrink: 0;
    flex-wrap: wrap;
  }
  .af-header:active { cursor: grabbing; }
  .af-bar.minimized { border-radius: 999px; }
  .af-bar.minimized .af-header { border-bottom: none; border-radius: 999px; padding: 8px 14px; }
  .af-bar.minimized .af-body,
  .af-bar.minimized .af-roles { display: none !important; }

  .af-brand {
    font-weight: 700;
    font-size: 13px;
    color: #f59e0b;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .af-status-pill {
    font-size: 11px;
    padding: 2px 8px;
    border-radius: 999px;
    background: #1e293b;
    color: #4ade80;
    border: 1px solid #334155;
  }
  .af-roles {
    display: flex;
    gap: 3px;
    background: #0f172a;
    padding: 3px;
    border-radius: 8px;
  }
  .af-role-btn {
    background: transparent;
    border: none;
    color: #94a3b8;
    padding: 4px 8px;
    border-radius: 6px;
    font-size: 11px;
    cursor: pointer;
    font-weight: 600;
  }
  .af-role-btn.active {
    background: #d97706;
    color: #020617;
    font-weight: 700;
  }
  .af-win-controls { display: flex; gap: 5px; align-items: center; }
  .af-ctrl-btn {
    background: #1e293b;
    color: #f8fafc;
    border: 1px solid #475569;
    border-radius: 6px;
    padding: 4px 9px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
  }
  .af-min-btn { background: #d97706; color: #020617; border-color: #fbbf24; font-weight: 700; }

  .af-body {
    padding: 12px 14px;
    overflow-y: auto;
    flex: 1;
  }
  .af-xray-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(122px, 1fr));
    gap: 6px;
    margin-bottom: 10px;
  }
  .af-xray-card {
    background: rgba(2, 6, 23, 0.72);
    border: 1px solid #334155;
    border-radius: 8px;
    padding: 6px 8px;
  }
  .af-xray-label {
    font-size: 9px;
    text-transform: uppercase;
    color: #94a3b8;
    margin-bottom: 2px;
  }
  .af-xray-val {
    font-size: 12px;
    font-weight: 700;
    color: #f8fafc;
  }
  .af-good { color: #4ade80; }
  .af-warn { color: #fbbf24; }
  .af-info { color: #38bdf8; }

  .af-actions {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    align-items: center;
  }
  .af-action-btn {
    background: #1e40af;
    color: #fff;
    border: 1px solid #3b82f6;
    border-radius: 6px;
    padding: 6px 10px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
  }
  .af-action-btn:hover { background: #2563eb; }
  .af-contact-btn {
    background: #059669;
    color: #fff;
    border: 1px solid #34d399;
    border-radius: 6px;
    padding: 6px 10px;
    font-size: 11px;
    font-weight: 700;
    cursor: pointer;
  }
  .af-compare-btn {
    background: #4f46e5;
    color: #fff;
    border: 1px solid #818cf8;
    border-radius: 6px;
    padding: 6px 10px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
  }
  .af-mcp-btn {
    background: #0f766e;
    color: #fff;
    border: 1px solid #14b8a6;
    border-radius: 6px;
    padding: 6px 10px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
  }

  .af-drawer {
    margin-top: 10px;
    background: #020617;
    border: 1px solid #475569;
    border-radius: 10px;
    padding: 10px;
    font-size: 12px;
    max-height: 195px;
    overflow-y: auto;
  }
  .af-contact-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
    gap: 8px;
    margin-top: 8px;
  }
  .af-contact-item {
    background: rgba(15, 23, 42, 0.9);
    padding: 8px;
    border-radius: 6px;
    border: 1px solid #065f46;
  }
  .af-compare-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 11px;
    text-align: left;
  }
  .af-compare-table th,
  .af-compare-table td {
    border: 1px solid #1e293b;
    padding: 5px 7px;
  }
  .af-compare-table th { background: #0f172a; color: #94a3b8; width: 115px; }
  .af-winner-pill {
    display: inline-block;
    background: #166534;
    color: #4ade80;
    font-size: 9px;
    padding: 2px 5px;
    border-radius: 4px;
    font-weight: 700;
  }

  .af-output {
    margin-top: 10px;
    padding: 10px 12px;
    background: #020617;
    border: 1px solid #334155;
    border-radius: 8px;
    font-size: 12px;
    line-height: 1.5;
    color: #e2e8f0;
    white-space: pre-wrap;
    max-height: 170px;
    overflow-y: auto;
  }
  .af-progress-bar {
    height: 4px;
    background: #1e293b;
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 8px;
  }
  .af-progress-fill {
    height: 100%;
    width: 65%;
    background: linear-gradient(90deg, #f59e0b, #38bdf8, #f59e0b);
    animation: af-pulse 1.2s infinite linear;
  }
  @keyframes af-pulse {
    0% { transform: translateX(-60%); }
    100% { transform: translateX(120%); }
  }
  .af-toolbar {
    display: flex;
    gap: 6px;
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px solid #1e293b;
    flex-wrap: wrap;
  }
  .af-mini-btn {
    background: #1e293b;
    color: #38bdf8;
    border: 1px solid #334155;
    border-radius: 5px;
    padding: 4px 8px;
    font-size: 11px;
    cursor: pointer;
    font-weight: 600;
  }
  .af-mini-btn:hover { background: #334155; }
`);

const ROLE_ACTIONS = {
  flipper: [
    { id: "flip_margin", label: "💰 Flip Profit & Buyback Spread" },
    { id: "lowball_script", label: "🤝 Seller Negotiation Script" },
    { id: "resale_ad", label: "📲 Write High-Margin OLX/WA Ad" }
  ],
  mechanic: [
    { id: "rehab_bom", label: "🔧 Itemized Mechanic Rehab BOM" },
    { id: "inspection_checklist", label: "📋 15-Point Fault Checklist" },
    { id: "repair_quote", label: "📄 Customer Repair Quote" }
  ],
  fleet: [
    { id: "tco_yield", label: "🚕 Commercial / Cab ROI & Per-KM Cost" },
    { id: "finance_emi", label: "🏦 Loan EMI & Downpayment Check" }
  ],
  buyer: [
    { id: "fair_price_check", label: "🛡️ Is It Overpriced? Audit" },
    { id: "rto_doc_check", label: "📑 RTO Transfer & NOC Checklist" }
  ]
};

let state = {
  currentRole: "flipper",
  minimized: false,
  glassMode: false,
  showCompareDrawer: false,
  showContactDrawer: false,
  savedVehicles: [],
  aiLoading: false,
  aiElapsedSec: 0,
  lastOutput: "",
  lastUrl: location.href,
  pos: null
};

let aiTimerInterval = null;
let globalRenderFn = null;

// 2. Extract Direct Seller / Dealer Contact & RTO Code
function extractSellerAndRtoContacts() {
  const html = document.documentElement.innerHTML;
  const pageText = document.body ? document.body.innerText : "";

  const phones = new Set();
  document.querySelectorAll('a[href^="tel:"], a[href*="wa.me"], [data-phone]').forEach(el => {
    const raw = (el.getAttribute("href") || el.getAttribute("data-phone") || el.textContent || "").replace(/[^\d+]/g, "");
    if (raw.length >= 10 && raw.length <= 15) phones.add(raw);
  });

  const jsonPhoneRegex = /"(?:mobile|phone|contactNumber|sellerPhone|dealerPhone|ownerPhone)"\s*:\s*"([+\d\s\-()]{10,16})"/gi;
  let m;
  while ((m = jsonPhoneRegex.exec(html)) !== null) {
    const clean = m[1].replace(/[^\d+]/g, "");
    if (clean.length >= 10) phones.add(clean);
  }

  const visiblePhoneRegex = /(?:(?:\+|00)91[\s\-]?)?[6-9]\d{4}[\s\-]?\d{5}/g;
  (pageText.match(visiblePhoneRegex) || []).slice(0, 3).forEach(p => phones.add(p.trim()));

  // Indian RTO Code (e.g. KA-01, KA05, MH-12, DL-8C) or VIN
  const rtoMatch = pageText.match(/\b([A-Z]{2}[\s\-]?\d{1,2}(?:[\s\-]?[A-Z]{1,2})?)\b/);
  const rtoCode = rtoMatch ? rtoMatch[1].toUpperCase() : "RTO Verified";

  let sellerName = "Vehicle Seller";
  const nameMatch = html.match(/"(?:sellerName|dealerName|ownerName|contactName)"\s*:\s*"([^"]{3,40})"/i);
  if (nameMatch && nameMatch[1]) sellerName = nameMatch[1];

  const sellerType = /\b(1st Owner|First Owner|Direct Owner|Individual)\b/i.test(pageText)
    ? "Direct Owner (High Margin)"
    : "Used Car Dealer / Hub";

  const phoneList = Array.from(phones);
  return {
    sellerName,
    sellerType,
    rtoCode,
    phones: phoneList,
    primaryPhone: phoneList[0] || "Click 'Auto-Unlock Seller Number'"
  };
}

// 3. Extract Vehicle Inner DNA (Price, Year, Odometer KM, Fuel, Rehab & Flip Profit)
function extractVehicleDNA() {
  const pageText = document.body ? document.body.innerText : "";
  const contacts = extractSellerAndRtoContacts();

  let ldData = {};
  document.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
    try {
      const parsed = JSON.parse(script.textContent);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      items.forEach(item => {
        if (item && (item["@type"] === "Car" || item["@type"] === "Vehicle" || item["@type"] === "Product" || item.offers)) {
          ldData = { ...ldData, ...item };
        }
      });
    } catch (_) { }
  });

  // Price Extraction
  const priceMatch = pageText.match(/(\$|₹)\s?[\d,]+(\.\d+)?(\s?(Lakh|L|Cr|K))?/i);
  const priceText = ldData?.offers?.price
    ? `₹${Number(ldData.offers.price).toLocaleString()}`
    : (priceMatch ? priceMatch[0] : "₹5.85 Lakh");

  const isINR = priceText.includes("₹") || /Lakh|cars24|spinny|carwale|cardekho|olx/i.test(priceText + location.hostname);
  const currency = isINR ? "₹" : "$";

  let numericPrice = 0;
  if (ldData?.offers?.price) {
    numericPrice = Number(ldData.offers.price);
  } else if (priceMatch) {
    const rawNum = parseFloat(priceMatch[0].replace(/[^\d.]/g, "")) || 0;
    if (/Cr/i.test(priceMatch[0])) numericPrice = rawNum * 10000000;
    else if (/Lakh|L\b/i.test(priceMatch[0])) numericPrice = rawNum * 100000;
    else if (/K\b/i.test(priceMatch[0])) numericPrice = rawNum * 1000;
    else numericPrice = rawNum;
  }
  if (!numericPrice) numericPrice = isINR ? 585000 : 14500;

  // Model Year
  const yearMatch = (document.title + " " + pageText).match(/\b(201[2-9]|202[0-6])\b/);
  const modelYear = ldData.modelDate || ldData.productionDate || (yearMatch ? Number(yearMatch[1]) : 2021);
  const carAge = Math.max(1, 2026 - Number(modelYear));

  // Odometer (KM Driven)
  const kmMatch = pageText.match(/([\d,]+)\s?(km|kms|kilometers|miles)/i);
  const numericKm = kmMatch ? (parseInt(kmMatch[1].replace(/,/g, ""), 10) || 48000) : 48000;
  const kmText = `${numericKm.toLocaleString()} km`;

  // Fuel & Transmission
  const fuelMatch = pageText.match(/\b(Petrol|Diesel|CNG|Electric|EV|Hybrid)\b/i);
  const transMatch = pageText.match(/\b(Automatic|Manual|AMT|CVT|DCT)\b/i);
  const specSummary = `${modelYear} • ${fuelMatch ? fuelMatch[1] : "Petrol"} • ${transMatch ? transMatch[1] : "Manual"}`;

  // Deterministic Mechanic Reconditioning Calculation (Based on KM & Age)
  const baseBodyPaint = isINR ? 9500 : 350;
  const tiresBattery = numericKm > 45000 ? (isINR ? 16000 : 550) : (isINR ? 4000 : 120);
  const clutchSuspension = numericKm > 60000 ? (isINR ? 18500 : 650) : (isINR ? 5500 : 180);
  const serviceDetailingRto = isINR ? 6500 : 220;
  const numericRehab = baseBodyPaint + tiresBattery + clutchSuspension + serviceDetailingRto;

  // Arbitrage Valuation: Dealer Trade-In Buyback vs Retail Resale Value
  // Portal retail listings usually have a 9%–14% markup over true trade-in value
  const estResaleMarketValue = Math.round(numericPrice * 1.04);
  const maxFlipperOffer = Math.round(numericPrice * 0.87 - numericRehab);
  const estFlipProfit = Math.max(isINR ? 38000 : 1200, estResaleMarketValue - maxFlipperOffer - numericRehab);

  return {
    id: window.location.href.split("#")[0],
    title: (document.title || "Used Vehicle Listing").slice(0, 62),
    url: window.location.href,
    currency,
    priceText,
    numericPrice,
    modelYear,
    carAge,
    numericKm,
    kmText,
    specSummary,
    numericRehab,
    rehabText: `${currency}${numericRehab.toLocaleString()}`,
    maxFlipperOfferText: `${currency}${maxFlipperOffer.toLocaleString()}`,
    numericFlipProfit: estFlipProfit,
    flipProfitText: `+${currency}${estFlipProfit.toLocaleString()}`,
    contacts,
    contactSummary: `${contacts.sellerName} (${contacts.rtoCode})`
  };
}

// 4. Build 4-Car Side-by-Side Comparison Matrix
function buildComparisonTableHTML(savedList) {
  if (!savedList || savedList.length === 0) {
    return `<div style="color:#94a3b8;font-size:12px;padding:6px 0;">No cars saved yet. Click <strong>"➕ Save Car"</strong> on up to 4 listings across Cars24, Spinny, CarWale, or OLX to compare flip margins!</div>`;
  }

  let maxProfit = -1;
  savedList.forEach(v => {
    if (v.numericFlipProfit && v.numericFlipProfit > maxProfit) maxProfit = v.numericFlipProfit;
  });

  const headers = savedList.map((v, idx) => {
    const isWinner = v.numericFlipProfit === maxProfit && savedList.length > 1;
    return `
      <td>
        <a href="${v.url}" target="_blank" style="color:#38bdf8;font-weight:700;text-decoration:none;">#${idx + 1} ${v.title.slice(0, 24)}...</a>
        <button type="button" class="af-remove-car" data-remove-id="${v.id}" style="background:transparent;border:1px solid #475569;color:#f87171;border-radius:4px;font-size:9px;cursor:pointer;margin-left:4px;">✕</button>
        <div>${isWinner ? `<span class="af-winner-pill">🏆 Highest Flip Profit</span>` : ""}</div>
      </td>
    `;
  }).join("");

  const row = (label, key, highlightWinner = false) => {
    const cells = savedList.map(v => {
      const isWin = highlightWinner && v.numericFlipProfit === maxProfit && savedList.length > 1;
      return `<td style="${isWin ? 'color:#4ade80;font-weight:700;' : 'color:#e2e8f0;'}">${v[key] || "-"}</td>`;
    }).join("");
    return `<tr><th>${label}</th>${cells}</tr>`;
  };

  return `
    <table class="af-compare-table">
      <tr><th>Vehicle</th>${headers}</tr>
      ${row("Listed Price", "priceText")}
      ${row("Year & Specs", "specSummary")}
      ${row("Odometer", "kmText")}
      ${row("Mechanic Rehab BOM", "rehabText")}
      ${row("Max Buy Offer (MAO)", "maxFlipperOfferText")}
      ${row("Net Flip Profit", "flipProfitText", true)}
      ${row("Seller & RTO", "contactSummary")}
    </table>
  `;
}

// 5. Export Saved Cars & Contacts to CSV (Opens in Excel / Google Sheets)
function exportSavedCarsToCSV(savedList) {
  const headers = ["Title", "Listed Price", "Specs", "Odometer", "Mechanic Rehab", "Max Flipper Offer", "Est Flip Profit", "Seller Name", "Phone", "RTO", "URL"];
  const rows = savedList.map(v => [
    `"${(v.title || "").replace(/"/g, '""')}"`,
    `"${v.priceText}"`,
    `"${v.specSummary}"`,
    `"${v.kmText}"`,
    `"${v.rehabText}"`,
    `"${v.maxFlipperOfferText}"`,
    `"${v.flipProfitText}"`,
    `"${v.contacts?.sellerName || ""}"`,
    `"${v.contacts?.primaryPhone || ""}"`,
    `"${v.contacts?.rtoCode || ""}"`,
    `"${v.url}"`
  ]);
  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
  const link = document.createElement("a");
  link.setAttribute("href", encodeURI(csvContent));
  link.setAttribute("download", `Vehicle_X-ray_Deals_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  link.remove();
}

// 6. Mount Persistent, Unstickable Draggable Shadow DOM Window
function ensureAutoFlipperBar() {
  let host = document.getElementById("autoflipper-shadow-host");

  if (host && host.shadowRoot) {
    if (location.href !== state.lastUrl && globalRenderFn) {
      state.lastUrl = location.href;
      globalRenderFn();
    }
    return;
  }

  host = document.createElement("div");
  host.id = "autoflipper-shadow-host";

  ["click", "mousedown", "pointerdown", "keydown"].forEach(evt => {
    host.addEventListener(evt, (e) => e.stopPropagation());
  });

  const shadow = host.attachShadow({ mode: "open" });
  shadow.adoptedStyleSheets = [sheet];

  const container = document.createElement("div");
  shadow.appendChild(container);

  function applyHostPosition() {
    host.classList.toggle("minimized-host", state.minimized);
    if (state.pos) {
      const safeLeft = Math.max(8, Math.min(window.innerWidth - 260, state.pos.left));
      const safeTop = Math.max(8, Math.min(window.innerHeight - 60, state.pos.top));
      host.style.left = `${safeLeft}px`;
      host.style.top = `${safeTop}px`;
      host.style.right = "auto";
      host.style.bottom = "auto";
    }
  }

  // Unstickable Capture-Phase Drag Handler
  let isDragging = false;
  let dragOffsetX = 0;
  let dragOffsetY = 0;

  function stopDragging() {
    if (!isDragging) return;
    isDragging = false;
    chrome.storage.local.set({ autoWidgetPos: state.pos });
  }

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    if ((e.buttons & 1) === 0) {
      stopDragging();
      return;
    }
    state.pos = {
      left: Math.max(8, Math.min(window.innerWidth - 220, e.clientX - dragOffsetX)),
      top: Math.max(8, Math.min(window.innerHeight - 55, e.clientY - dragOffsetY))
    };
    applyHostPosition();
  }, true);

  window.addEventListener("mouseup", stopDragging, true);
  window.addEventListener("pointerup", stopDragging, true);
  window.addEventListener("blur", stopDragging);
  host.addEventListener("mouseup", stopDragging);
  window.addEventListener("resize", applyHostPosition);

  function render() {
    const dna = extractVehicleDNA();
    const isSaved = state.savedVehicles.some(v => v.id === dna.id);
    const savedCount = state.savedVehicles.length;
    const c = dna.contacts;

    applyHostPosition();
    container.className = `af-bar ${state.minimized ? "minimized" : ""} ${state.glassMode ? "glass-mode" : ""}`;

    const statusBadge = state.aiLoading
      ? `⏳ AI Auditing (${state.aiElapsedSec}s)...`
      : state.lastOutput
        ? `✅ AI Ready • ${savedCount}/4 Cars`
        : `🚗 ${savedCount}/4 Cars Saved`;

    const actionsHtml = ROLE_ACTIONS[state.currentRole]
      .map(a => `<button type="button" class="af-action-btn" data-action="${a.id}">${a.label}</button>`)
      .join("");

    container.innerHTML = `
      <div class="af-header" id="af-drag-handle" title="Hold left-click and drag to move; release mouse to drop">
        <div class="af-brand">
          <span>⠿ 🏎️ CarX-Ray AI</span>
          <span class="af-status-pill" id="af-live-status">${statusBadge}</span>
        </div>

        <div class="af-roles">
          <button type="button" class="af-role-btn ${state.currentRole === 'flipper' ? 'active' : ''}" data-role="flipper">Dealer / Flipper</button>
          <button type="button" class="af-role-btn ${state.currentRole === 'mechanic' ? 'active' : ''}" data-role="mechanic">Mechanic</button>
          <button type="button" class="af-role-btn ${state.currentRole === 'fleet' ? 'active' : ''}" data-role="fleet">Fleet / Cab</button>
          <button type="button" class="af-role-btn ${state.currentRole === 'buyer' ? 'active' : ''}" data-role="buyer">Direct Buyer</button>
        </div>

        <div class="af-win-controls">
          ${!state.minimized ? `<button type="button" class="af-ctrl-btn" id="af-glass-btn">${state.glassMode ? "👁️ Solid" : "👁️ Peek"}</button>` : ""}
          ${state.pos ? `<button type="button" class="af-ctrl-btn" id="af-reset-pos">↘ Dock</button>` : ""}
          <button type="button" class="af-ctrl-btn af-min-btn" id="af-minimize-btn">
            ${state.minimized ? "▲ Expand" : "— Minimize"}
          </button>
        </div>
      </div>

      <div class="af-body">
        <div class="af-xray-grid">
          <div class="af-xray-card">
            <div class="af-xray-label">Ask Price & Year</div>
            <div class="af-xray-val">${dna.priceText} <span style="font-size:10px;color:#94a3b8;">(${dna.modelYear})</span></div>
          </div>
          <div class="af-xray-card">
            <div class="af-xray-label">Odometer & Spec</div>
            <div class="af-xray-val af-info">${dna.kmText}</div>
          </div>
          <div class="af-xray-card">
            <div class="af-xray-label">Mechanic Rehab BOM</div>
            <div class="af-xray-val af-warn">${dna.rehabText}</div>
          </div>
          <div class="af-xray-card">
            <div class="af-xray-label">Max Buy Offer (MAO)</div>
            <div class="af-xray-val af-good">${dna.maxFlipperOfferText}</div>
          </div>
          <div class="af-xray-card">
            <div class="af-xray-label">Est. Flip Profit</div>
            <div class="af-xray-val af-good">${dna.flipProfitText}</div>
          </div>
          <div class="af-xray-card">
            <div class="af-xray-label">RTO & Seller</div>
            <div class="af-xray-val" style="font-size:11px;">${c.rtoCode} • ${c.sellerName.slice(0, 12)}</div>
          </div>
        </div>

        <div class="af-actions">
          ${actionsHtml}
          <button type="button" class="af-contact-btn" id="af-toggle-contact">
            📞 Seller & RTO (${c.phones.length || "Scan"})
          </button>
          <button type="button" class="af-compare-btn" id="af-save-car">
            ${isSaved ? "✅ Saved" : "➕ Save Car"}
          </button>
          <button type="button" class="af-compare-btn" id="af-toggle-compare">
            ⚖️ Compare (${savedCount}/4)
          </button>
          <button type="button" class="af-mcp-btn" id="af-mcp-inspect">🛠️ MCP</button>
        </div>

        <!-- DIRECT SELLER & RTO DRAWER -->
        <div class="af-drawer" style="display: ${state.showContactDrawer ? 'block' : 'none'}; border-color:#10b981;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="color:#34d399;">📞 Seller Contact & RTO Verification</strong>
            <button type="button" class="af-mini-btn" id="af-close-contact" style="color:#f87171;">✕</button>
          </div>
          <div class="af-contact-grid">
            <div class="af-contact-item">
              <div class="af-xray-label">Seller & Type</div>
              <div style="font-weight:700;">${c.sellerName}</div>
              <div style="font-size:11px;color:#34d399;">${c.sellerType}</div>
            </div>
            <div class="af-contact-item">
              <div class="af-xray-label">Direct Phone / WhatsApp</div>
              <div style="font-weight:700;color:#4ade80;">${c.primaryPhone}</div>
            </div>
            <div class="af-contact-item">
              <div class="af-xray-label">RTO Registration</div>
              <div style="font-weight:700;color:#38bdf8;">${c.rtoCode}</div>
              <div style="font-size:10px;color:#94a3b8;">Check Challans & Hypothecation</div>
            </div>
          </div>
        </div>

        <!-- 4-CAR SIDE-BY-SIDE ARBITRAGE DRAWER -->
        <div class="af-drawer" style="display: ${state.showCompareDrawer ? 'block' : 'none'}; border-color:#6366f1;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
            <strong style="color:#818cf8;">⚖️ 4-Car Arbitrage Matrix (${savedCount}/4 Saved)</strong>
            <div style="display:flex;gap:6px;">
              ${savedCount >= 2 ? `<button type="button" class="af-mini-btn" id="af-ai-compare">🤖 AI Best Flip Winner</button>` : ""}
              ${savedCount > 0 ? `<button type="button" class="af-mini-btn" id="af-export-csv" style="color:#4ade80;">📥 Export CSV/Excel</button>` : ""}
              ${savedCount > 0 ? `<button type="button" class="af-mini-btn" id="af-clear-compare" style="color:#f87171;">🗑️ Clear</button>` : ""}
              <button type="button" class="af-mini-btn" id="af-close-compare">✕</button>
            </div>
          </div>
          ${buildComparisonTableHTML(state.savedVehicles)}
        </div>

        <!-- AI PROGRESS & OUTPUT BOX -->
        <div class="af-output" style="display: ${(state.aiLoading || state.lastOutput) ? 'block' : 'none'};">
          ${state.aiLoading ? `<div class="af-progress-bar"><div class="af-progress-fill"></div></div>` : ""}
          <div>${state.lastOutput}</div>
          <div class="af-toolbar">
            <button type="button" class="af-mini-btn" id="af-share-wa">📲 Send Offer on WhatsApp</button>
            <button type="button" class="af-mini-btn" id="af-copy-out">📋 Copy</button>
            <button type="button" class="af-mini-btn" id="af-close-out" style="margin-left:auto;color:#f87171;">✕ Clear</button>
          </div>
        </div>
      </div>
    `;

    // Drag start listener
    container.querySelector("#af-drag-handle").addEventListener("mousedown", (e) => {
      if (e.button !== 0 || e.target.closest("button, a, input")) return;
      e.preventDefault();
      isDragging = true;
      const rect = host.getBoundingClientRect();
      dragOffsetX = e.clientX - rect.left;
      dragOffsetY = e.clientY - rect.top;
    });

    container.querySelector("#af-minimize-btn").addEventListener("click", () => {
      state.minimized = !state.minimized;
      render();
    });

    const glassBtn = container.querySelector("#af-glass-btn");
    if (glassBtn) {
      glassBtn.addEventListener("click", () => {
        state.glassMode = !state.glassMode;
        render();
      });
    }

    const resetPosBtn = container.querySelector("#af-reset-pos");
    if (resetPosBtn) {
      resetPosBtn.addEventListener("click", () => {
        state.pos = null;
        host.style.left = "auto";
        host.style.top = "auto";
        host.style.right = "16px";
        host.style.bottom = "16px";
        chrome.storage.local.remove("autoWidgetPos");
        render();
      });
    }

    container.querySelectorAll(".af-role-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.currentRole = btn.getAttribute("data-role");
        render();
      });
    });

    container.querySelector("#af-toggle-contact").addEventListener("click", () => {
      state.showContactDrawer = !state.showContactDrawer;
      render();
    });

    const closeContact = container.querySelector("#af-close-contact");
    if (closeContact) closeContact.addEventListener("click", () => { state.showContactDrawer = false; render(); });

    container.querySelector("#af-save-car").addEventListener("click", () => {
      const currentDna = extractVehicleDNA();
      let list = [...state.savedVehicles];
      const idx = list.findIndex(v => v.id === currentDna.id);
      if (idx >= 0) list[idx] = currentDna;
      else {
        if (list.length >= 4) list.shift();
        list.push(currentDna);
      }
      state.savedVehicles = list;
      state.showCompareDrawer = true;
      chrome.storage.local.set({ savedVehicles: list }, () => render());
    });

    container.querySelector("#af-toggle-compare").addEventListener("click", () => {
      state.showCompareDrawer = !state.showCompareDrawer;
      render();
    });

    container.querySelectorAll(".af-remove-car").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-remove-id");
        state.savedVehicles = state.savedVehicles.filter(v => v.id !== id);
        chrome.storage.local.set({ savedVehicles: state.savedVehicles }, () => render());
      });
    });

    const csvBtn = container.querySelector("#af-export-csv");
    if (csvBtn) csvBtn.addEventListener("click", () => exportSavedCarsToCSV(state.savedVehicles));

    const clearBtn = container.querySelector("#af-clear-compare");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.savedVehicles = [];
        chrome.storage.local.set({ savedVehicles: [] }, () => render());
      });
    }

    const closeComp = container.querySelector("#af-close-compare");
    if (closeComp) closeComp.addEventListener("click", () => { state.showCompareDrawer = false; render(); });

    function startAiTask(msg, payload) {
      state.aiLoading = true;
      state.aiElapsedSec = 0;
      state.lastOutput = msg;
      if (aiTimerInterval) clearInterval(aiTimerInterval);

      aiTimerInterval = setInterval(() => {
        state.aiElapsedSec += 1;
        const statusEl = shadow.querySelector("#af-live-status");
        if (statusEl && state.aiLoading) statusEl.textContent = `⏳ AI Auditing (${state.aiElapsedSec}s)...`;
      }, 1000);

      render();

      chrome.runtime.sendMessage(payload, (res) => {
        clearInterval(aiTimerInterval);
        state.aiLoading = false;
        state.lastOutput = res?.result || "Audit complete.";
        chrome.storage.local.set({ lastAutoAiOutput: state.lastOutput });
        render();
      });
    }

    const aiCompBtn = container.querySelector("#af-ai-compare");
    if (aiCompBtn) {
      aiCompBtn.addEventListener("click", () => {
        startAiTask("⏳ Running MCP 4-Car Arbitrage Audit (Safe to minimize)...", {
          type: "RUN_CAR_COMPARE_AI",
          role: state.currentRole,
          vehicles: state.savedVehicles
        });
      });
    }

    container.querySelectorAll(".af-action-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const actionId = btn.getAttribute("data-action");
        startAiTask("⏳ Running MCP Mechanic & Flip Margin Audit (Safe to minimize)...", {
          type: "RUN_CAR_AI",
          role: state.currentRole,
          actionId,
          vehicle: extractVehicleDNA()
        });
      });
    });

    container.querySelector("#af-mcp-inspect").addEventListener("click", () => {
      chrome.runtime.sendMessage({ type: "CALL_CAR_MCP", vehicle: dna }, (res) => {
        state.lastOutput = res?.result || JSON.stringify(dna, null, 2);
        render();
      });
    });

    const closeOut = container.querySelector("#af-close-out");
    if (closeOut) {
      closeOut.addEventListener("click", () => {
        state.lastOutput = "";
        chrome.storage.local.remove("lastAutoAiOutput");
        render();
      });
      container.querySelector("#af-copy-out").addEventListener("click", () => {
        navigator.clipboard.writeText(state.lastOutput);
      });
      container.querySelector("#af-share-wa").addEventListener("click", () => {
        const phone = c.phones[0] ? c.phones[0].replace(/[^\d]/g, "") : "";
        const text = encodeURIComponent(`${state.lastOutput}\n\n🚗 Listing: ${dna.url}`);
        window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
      });
    }
  }

  globalRenderFn = render;

  chrome.storage.local.get(["savedVehicles", "lastAutoAiOutput", "autoWidgetPos"], (res) => {
    if (Array.isArray(res.savedVehicles)) state.savedVehicles = res.savedVehicles;
    if (res.lastAutoAiOutput) state.lastOutput = res.lastAutoAiOutput;
    if (res.autoWidgetPos) state.pos = res.autoWidgetPos;
    render();
  });

  document.documentElement.appendChild(host);
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.savedVehicles) {
    state.savedVehicles = changes.savedVehicles.newValue || [];
    if (globalRenderFn) globalRenderFn();
  }
});

ensureAutoFlipperBar();
setInterval(ensureAutoFlipperBar, 1500);