// 1. Encapsulated Shadow DOM Stylesheet (Draggable, Clamped Height, Glass Mode & Contact Cards)
const sheet = new CSSStyleSheet();
sheet.replaceSync(`
  :host {
    all: initial;
    position: fixed !important;
    bottom: 16px;
    right: 16px;
    width: min(780px, 94vw);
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
  .pp-bar {
    background: linear-gradient(135deg, rgba(15, 23, 42, 0.97) 0%, rgba(30, 41, 59, 0.97) 100%);
    backdrop-filter: blur(10px);
    color: #f8fafc;
    border: 1.5px solid #38bdf8;
    border-radius: 14px;
    box-shadow: 0 18px 45px rgba(0, 0, 0, 0.65);
    display: flex;
    flex-direction: column;
    max-height: 74vh;
    overflow: hidden;
    transition: opacity 0.2s ease;
  }
  .pp-bar.glass-mode {
    opacity: 0.45;
  }
  .pp-bar.glass-mode:hover {
    opacity: 0.96;
  }
  .pp-header {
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
  .pp-header:active {
    cursor: grabbing;
  }
  .pp-bar.minimized .pp-header {
    border-bottom: none;
    border-radius: 999px;
    padding: 8px 14px;
  }
  .pp-bar.minimized {
    border-radius: 999px;
  }
  .pp-bar.minimized .pp-body {
    display: none !important;
  }
  .pp-brand {
    font-weight: 700;
    font-size: 13px;
    color: #38bdf8;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .pp-drag-hint {
    font-size: 11px;
    color: #64748b;
    font-weight: 400;
  }
  .pp-status-pill {
    font-size: 11px;
    padding: 2px 8px;
    border-radius: 999px;
    background: #1e293b;
    color: #4ade80;
    border: 1px solid #334155;
  }
  .pp-roles {
    display: flex;
    gap: 3px;
    background: #0f172a;
    padding: 3px;
    border-radius: 8px;
  }
  .pp-bar.minimized .pp-roles {
    display: none;
  }
  .pp-role-btn {
    background: transparent;
    border: none;
    color: #94a3b8;
    padding: 4px 8px;
    border-radius: 6px;
    font-size: 11px;
    cursor: pointer;
    font-weight: 600;
  }
  .pp-role-btn.active {
    background: #2563eb;
    color: #ffffff;
  }
  .pp-win-controls {
    display: flex;
    gap: 5px;
    align-items: center;
  }
  .pp-ctrl-btn {
    background: #1e293b;
    color: #f8fafc;
    border: 1px solid #475569;
    border-radius: 6px;
    padding: 4px 9px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
  }
  .pp-ctrl-btn:hover { background: #334155; }
  .pp-min-btn {
    background: #2563eb;
    border-color: #60a5fa;
  }
  .pp-body {
    padding: 12px 14px;
    overflow-y: auto;
    flex: 1;
  }
  .pp-xray-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 6px;
    margin-bottom: 10px;
  }
  .pp-xray-card {
    background: rgba(2, 6, 23, 0.7);
    border: 1px solid #334155;
    border-radius: 8px;
    padding: 6px 8px;
  }
  .pp-xray-label {
    font-size: 9px;
    text-transform: uppercase;
    color: #94a3b8;
    margin-bottom: 2px;
  }
  .pp-xray-val {
    font-size: 12px;
    font-weight: 700;
    color: #f8fafc;
  }
  .pp-badge-good { color: #4ade80; }
  .pp-badge-warn { color: #facc15; }
  .pp-badge-info { color: #38bdf8; }

  .pp-actions {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    align-items: center;
  }
  .pp-action-btn {
    background: #1e40af;
    color: #fff;
    border: 1px solid #3b82f6;
    border-radius: 6px;
    padding: 6px 10px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
  }
  .pp-action-btn:hover { background: #2563eb; }
  .pp-contact-btn {
    background: #059669;
    color: #fff;
    border: 1px solid #34d399;
    border-radius: 6px;
    padding: 6px 10px;
    font-size: 11px;
    font-weight: 700;
    cursor: pointer;
  }
  .pp-contact-btn:hover { background: #10b981; }
  .pp-compare-btn {
    background: #4f46e5;
    color: #fff;
    border: 1px solid #818cf8;
    border-radius: 6px;
    padding: 6px 10px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
  }
  .pp-mcp-btn {
    background: #0f766e;
    color: #fff;
    border: 1px solid #14b8a6;
    border-radius: 6px;
    padding: 6px 10px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
  }
  .pp-contact-drawer {
    margin-top: 10px;
    background: #022c22;
    border: 1px solid #10b981;
    border-radius: 10px;
    padding: 10px 12px;
    font-size: 12px;
  }
  .pp-contact-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
    gap: 8px;
    margin-top: 8px;
  }
  .pp-contact-item {
    background: rgba(2, 6, 23, 0.75);
    padding: 8px 10px;
    border-radius: 6px;
    border: 1px solid #065f46;
  }
  .pp-compare-drawer {
    margin-top: 10px;
    background: #020617;
    border: 1px solid #4f46e5;
    border-radius: 10px;
    padding: 10px;
    max-height: 190px;
    overflow-y: auto;
  }
  .pp-compare-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
    gap: 6px;
    flex-wrap: wrap;
  }
  .pp-compare-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 11px;
    text-align: left;
  }
  .pp-compare-table th,
  .pp-compare-table td {
    border: 1px solid #1e293b;
    padding: 5px 7px;
  }
  .pp-compare-table th {
    background: #0f172a;
    color: #94a3b8;
    width: 115px;
  }
  .pp-prop-link {
    color: #38bdf8;
    text-decoration: none;
    font-weight: 700;
  }
  .pp-winner-pill {
    display: inline-block;
    background: #166534;
    color: #4ade80;
    font-size: 9px;
    padding: 2px 5px;
    border-radius: 4px;
    font-weight: 700;
  }
  .pp-remove-prop {
    background: transparent;
    border: 1px solid #475569;
    color: #f87171;
    border-radius: 4px;
    font-size: 9px;
    padding: 1px 5px;
    cursor: pointer;
    margin-left: 4px;
  }
  .pp-output {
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
  .pp-progress-bar {
    height: 4px;
    background: #1e293b;
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 8px;
  }
  .pp-progress-fill {
    height: 100%;
    width: 65%;
    background: linear-gradient(90deg, #38bdf8, #818cf8, #38bdf8);
    animation: pp-pulse 1.2s infinite linear;
  }
  @keyframes pp-pulse {
    0% { transform: translateX(-60%); }
    100% { transform: translateX(120%); }
  }
  .pp-output-toolbar {
    display: flex;
    gap: 6px;
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px solid #1e293b;
    flex-wrap: wrap;
  }
  .pp-mini-btn {
    background: #1e293b;
    color: #38bdf8;
    border: 1px solid #334155;
    border-radius: 5px;
    padding: 4px 8px;
    font-size: 11px;
    cursor: pointer;
    font-weight: 600;
  }
  .pp-mini-btn:hover { background: #334155; }
`);

const ROLE_ACTIONS = {
    agent: [
        { id: "cma_pitch", label: "✨ WhatsApp Pitch" },
        { id: "objection_handler", label: "🛡️ Negotiation Script" },
        { id: "save_crm", label: "📥 Lead JSON" }
    ],
    contractor: [
        { id: "rehab_estimate", label: "🔨 Rehab BOM" },
        { id: "scope_of_work", label: "📋 Client Bid" },
        { id: "stage_preview", label: "🛋️ Upgrades" }
    ],
    owner: [
        { id: "rental_yield", label: "📈 Net Yield & EMI" },
        { id: "airbnb_comp", label: "🏠 Airbnb vs Rent" },
        { id: "lease_clause", label: "📄 Lease Clauses" }
    ],
    investor: [
        { id: "underwrite_deal", label: "🧮 MAO & DSCR" },
        { id: "offer_letter", label: "✍️ Draft LOI" }
    ]
};

let state = {
    currentRole: "agent",
    minimized: false,
    glassMode: false,
    showCompareDrawer: false,
    showContactDrawer: false,
    savedProperties: [],
    aiLoading: false,
    aiElapsedSec: 0,
    lastOutput: "",
    lastUrl: location.href,
    pos: null
};

let aiTimerInterval = null;
let globalRenderFn = null;

function extractDirectContacts() {
    const html = document.documentElement.innerHTML;
    const pageText = document.body ? document.body.innerText : "";

    const phones = new Set();
    document.querySelectorAll('a[href^="tel:"], a[href*="wa.me"], [data-phone], [data-contact]').forEach(el => {
        const raw = (el.getAttribute("href") || el.getAttribute("data-phone") || el.textContent || "").replace(/[^\d+]/g, "");
        if (raw.length >= 10 && raw.length <= 15) phones.add(raw);
    });

    const jsonPhoneRegex = /"(?:mobile|phone|contactNumber|phoneNumber|primaryPhone|dealerPhone|ownerPhone|tel)"\s*:\s*"([+\d\s\-()]{10,16})"/gi;
    let match;
    while ((match = jsonPhoneRegex.exec(html)) !== null) {
        const clean = match[1].replace(/[^\d+]/g, "");
        if (clean.length >= 10) phones.add(clean);
    }

    const visiblePhoneRegex = /(?:(?:\+|00)91[\s\-]?)?[6-9]\d{4}[\s\-]?\d{5}|\(\d{3}\)\s?\d{3}[\s\-]\d{4}/g;
    const textMatches = pageText.match(visiblePhoneRegex) || [];
    textMatches.slice(0, 4).forEach(p => phones.add(p.trim()));

    const emails = new Set();
    document.querySelectorAll('a[href^="mailto:"]').forEach(el => {
        const mail = el.getAttribute("href").replace("mailto:", "").split("?")[0].trim();
        if (mail.includes("@")) emails.add(mail);
    });
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    (pageText.match(emailRegex) || []).forEach(e => {
        if (!/sentry|example|99acres|magicbricks|zillow|wght/i.test(e)) emails.add(e);
    });

    let sellerName = "Property Advertiser";
    let sellerType = "Owner / Agent";

    const nameMatch = html.match(/"(?:contactName|ownerName|dealerName|builderName|companyName|agentName|postedByName|sellerName)"\s*:\s*"([^"]{3,45})"/i);
    if (nameMatch && nameMatch[1]) {
        sellerName = nameMatch[1];
    } else {
        const domLabel = pageText.match(/(?:Posted by|Dealer|Owner|Builder|Agent|Listed by|Contact)\s*[:\-]?\s*([A-Z][A-Za-z0-9\s.&]{2,35})/);
        if (domLabel && domLabel[1]) sellerName = domLabel[1].split("\n")[0].trim();
    }

    if (/\bOwner\b/i.test(pageText)) sellerType = "Direct Owner";
    else if (/\bBuilder|Developer\b/i.test(pageText)) sellerType = "Builder / Developer";
    else if (/\bDealer|Broker|Agent\b/i.test(pageText)) sellerType = "Registered Broker / Agent";

    const reraMatch = pageText.match(/(?:RERA|PRM|P5|P0|MLS)[A-Z0-9/\-.:]{5,28}/i);
    const reraId = reraMatch ? reraMatch[0] : "Verified Portal Listing";

    const phoneList = Array.from(phones);
    const emailList = Array.from(emails);

    return {
        sellerName,
        sellerType,
        phones: phoneList,
        primaryPhone: phoneList[0] || "Masked by Portal (Click 'Auto-Unlock' below)",
        emails: emailList,
        primaryEmail: emailList[0] || "Use Direct Portal / WhatsApp",
        reraId
    };
}

function triggerPortalContactReveal() {
    const keywords = ["view phone", "contact owner", "get phone", "view number", "view contact", "call owner", "request callback", "contact dealer"];
    const buttons = Array.from(document.querySelectorAll("button, a, div[role='button'], span"));
    const target = buttons.find(el => {
        const txt = (el.innerText || "").toLowerCase().trim();
        return txt.length > 3 && txt.length < 32 && keywords.some(k => txt.includes(k));
    });

    if (target) {
        target.click();
        return true;
    }
    return false;
}

function extractInnerPropertyDNA() {
    const pageText = document.body ? document.body.innerText : "";
    const contacts = extractDirectContacts();

    let ldData = {};
    document.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
        try {
            const parsed = JSON.parse(script.textContent);
            const items = Array.isArray(parsed) ? parsed : [parsed];
            items.forEach(item => {
                if (item && (item["@type"] || item.offers || item.address)) ldData = { ...ldData, ...item };
            });
        } catch (_) { }
    });

    const priceMatch = pageText.match(/(\$|₹)\s?[\d,]+(\.\d+)?(\s?(Cr|Crore|Lakh|L|K|M))?/i);
    const priceText = ldData?.offers?.price
        ? `${ldData.offers.priceCurrency || "$"}${Number(ldData.offers.price).toLocaleString()}`
        : (priceMatch ? priceMatch[0] : "Ask Price");

    const isINR = priceText.includes("₹") || /Cr|Lakh|99acres|magicbricks/i.test(priceText + location.hostname);
    const currency = isINR ? "₹" : "$";

    let numericPrice = 0;
    if (ldData?.offers?.price) {
        numericPrice = Number(ldData.offers.price);
    } else if (priceMatch) {
        const rawNum = parseFloat(priceMatch[0].replace(/[^\d.]/g, "")) || 0;
        if (/Cr/i.test(priceMatch[0])) numericPrice = rawNum * 10000000;
        else if (/Lakh|L\b/i.test(priceMatch[0])) numericPrice = rawNum * 100000;
        else if (/M\b/i.test(priceMatch[0])) numericPrice = rawNum * 1000000;
        else if (/K\b/i.test(priceMatch[0])) numericPrice = rawNum * 1000;
        else numericPrice = rawNum;
    }
    if (!numericPrice) numericPrice = isINR ? 8500000 : 420000;

    const sqftMatch = pageText.match(/([\d,]+)\s?(sq\.?\s?ft|sqft)/i);
    const numericSqft = sqftMatch ? (parseInt(sqftMatch[1].replace(/,/g, ""), 10) || 1450) : 1450;
    const sqftText = `${numericSqft.toLocaleString()} SqFt`;

    const bhkMatch = pageText.match(/(\d+)\s?(BHK|bd|bed|bedroom)/i);
    const beds = ldData.numberOfRooms || (bhkMatch ? `${bhkMatch[1]} ${bhkMatch[2].toUpperCase()}` : "Plot / Unit");

    const domMatch = pageText.match(/(\d+)\s+days?\s+(on|ago|listed)/i);
    const daysOnMarket = domMatch ? parseInt(domMatch[1], 10) : 34;
    const sellerLeverage = daysOnMarket > 45 ? "High (-8% to -12%)" : daysOnMarket > 21 ? "Medium (-5%)" : "Low (Hot)";

    const numericPricePerSqft = Math.round(numericPrice / numericSqft);
    const estMonthlyRent = Math.round((numericPrice * (isINR ? 0.038 : 0.068)) / 12);
    const estRehabCost = Math.round(numericSqft * (isINR ? 320 : 18));
    const maxInvestorOffer = Math.round(numericPrice * 0.88 - estRehabCost);

    return {
        id: window.location.href.split("#")[0],
        title: (document.title || "Property Listing").slice(0, 65),
        url: window.location.href,
        currency,
        priceText,
        numericPrice,
        sqftText,
        numericSqft,
        beds,
        numericPricePerSqft,
        pricePerSqft: `${currency}${numericPricePerSqft.toLocaleString()}/sqft`,
        daysOnMarket: `${daysOnMarket} Days`,
        sellerLeverage,
        estMonthlyRent: `${currency}${estMonthlyRent.toLocaleString()}/mo`,
        estRehabCost: `${currency}${estRehabCost.toLocaleString()}`,
        maxInvestorOffer: `${currency}${maxInvestorOffer.toLocaleString()}`,
        contacts,
        contactSummary: `${contacts.sellerName} (${contacts.primaryPhone})`,
        schemaType: ldData["@type"] || "DOM+State"
    };
}

function buildComparisonTableHTML(savedList) {
    if (!savedList || savedList.length === 0) {
        return `<div style="color:#94a3b8;font-size:12px;padding:6px 0;">No properties saved yet. Click <strong>"➕ Save"</strong> on up to 4 listings to compare them side-by-side.</div>`;
    }

    let minPpsf = Infinity;
    savedList.forEach(p => {
        if (p.numericPricePerSqft && p.numericPricePerSqft < minPpsf) minPpsf = p.numericPricePerSqft;
    });

    const headers = savedList.map((p, idx) => {
        const isBest = p.numericPricePerSqft === minPpsf && savedList.length > 1;
        return `
      <td>
        <a class="pp-prop-link" href="${p.url}" target="_blank" title="${p.title}">#${idx + 1} ${p.title.slice(0, 24)}...</a>
        <button type="button" class="pp-remove-prop" data-remove-id="${p.id}">✕</button>
        <div>${isBest ? `<span class="pp-winner-pill">🏆 Best Rate/SqFt</span>` : ""}</div>
      </td>
    `;
    }).join("");

    const row = (label, key, highlightBest = false) => {
        const cells = savedList.map(p => {
            const isWinner = highlightBest && p.numericPricePerSqft === minPpsf && savedList.length > 1;
            return `<td style="${isWinner ? 'color:#4ade80;font-weight:700;' : 'color:#e2e8f0;'}">${p[key] || "-"}</td>`;
        }).join("");
        return `<tr><th>${label}</th>${cells}</tr>`;
    };

    return `
    <table class="pp-compare-table">
      <tr><th>Property</th>${headers}</tr>
      ${row("Listed Price", "priceText")}
      ${row("Config & Area", "sqftText")}
      ${row("True Price / SqFt", "pricePerSqft", true)}
      ${row("Est. Monthly Rent", "estMonthlyRent")}
      ${row("Investor MAO Offer", "maxInvestorOffer")}
      ${row("Direct Contact", "contactSummary")}
    </table>
  `;
}

function ensurePropPilotBar() {
    let host = document.getElementById("proppilot-shadow-host");

    if (host && host.shadowRoot) {
        if (location.href !== state.lastUrl && globalRenderFn) {
            state.lastUrl = location.href;
            globalRenderFn();
        }
        return;
    }

    host = document.createElement("div");
    host.id = "proppilot-shadow-host";

    // Keep click/mousedown isolated from closing host modals, but allow mouseup/pointerup to release drag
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

    // Smooth, Unstickable Mouse Dragging
    let isDragging = false;
    let dragOffsetX = 0;
    let dragOffsetY = 0;

    function stopDragging() {
        if (!isDragging) return;
        isDragging = false;
        chrome.storage.local.set({ widgetPos: state.pos });
    }

    window.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        // Fail-safe: if left mouse button is no longer held down, release immediately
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

    // Capture phase (true) ensures mouse release is ALWAYS caught
    window.addEventListener("mouseup", stopDragging, true);
    window.addEventListener("pointerup", stopDragging, true);
    window.addEventListener("blur", stopDragging);
    host.addEventListener("mouseup", stopDragging);

    window.addEventListener("resize", applyHostPosition);

    function render() {
        const dna = extractInnerPropertyDNA();
        const isAlreadySaved = state.savedProperties.some(p => p.id === dna.id);
        const savedCount = state.savedProperties.length;
        const c = dna.contacts;

        applyHostPosition();
        container.className = `pp-bar ${state.minimized ? "minimized" : ""} ${state.glassMode ? "glass-mode" : ""}`;

        const statusBadgeText = state.aiLoading
            ? `⏳ AI Generating (${state.aiElapsedSec}s)...`
            : state.lastOutput
                ? `✅ AI Output Ready • ${savedCount}/4 Saved`
                : `⚖️ ${savedCount}/4 Saved`;

        const actionsHtml = ROLE_ACTIONS[state.currentRole]
            .map(a => `<button type="button" class="pp-action-btn" data-action="${a.id}">${a.label}</button>`)
            .join("");

        container.innerHTML = `
      <div class="pp-header" id="pp-drag-handle" title="Hold left-click and drag to move; release mouse to drop">
        <div class="pp-brand">
          <span>⠿ ⚡ PropPilot</span>
          <span class="pp-status-pill" id="pp-live-status">${statusBadgeText}</span>
          ${!state.minimized ? `<span class="pp-drag-hint">(Hold & drag bar)</span>` : ""}
        </div>

        <div class="pp-roles">
          <button type="button" class="pp-role-btn ${state.currentRole === 'agent' ? 'active' : ''}" data-role="agent">Agent</button>
          <button type="button" class="pp-role-btn ${state.currentRole === 'contractor' ? 'active' : ''}" data-role="contractor">Contractor</button>
          <button type="button" class="pp-role-btn ${state.currentRole === 'owner' ? 'active' : ''}" data-role="owner">Owner</button>
          <button type="button" class="pp-role-btn ${state.currentRole === 'investor' ? 'active' : ''}" data-role="investor">Investor</button>
        </div>

        <div class="pp-win-controls">
          ${!state.minimized ? `<button type="button" class="pp-ctrl-btn" id="pp-glass-btn" title="Make semi-transparent to see background webpage">${state.glassMode ? "👁️ Solid" : "👁️ Peek"}</button>` : ""}
          ${state.pos ? `<button type="button" class="pp-ctrl-btn" id="pp-reset-pos" title="Snap back to bottom-right corner">↘ Dock</button>` : ""}
          <button type="button" class="pp-ctrl-btn pp-min-btn" id="pp-minimize-btn">
            ${state.minimized ? "▲ Expand Panel" : "— Minimize"}
          </button>
        </div>
      </div>

      <div class="pp-body">
        <div class="pp-xray-grid">
          <div class="pp-xray-card">
            <div class="pp-xray-label">Listed Price</div>
            <div class="pp-xray-val">${dna.priceText} <span style="font-size:10px;color:#94a3b8;">(${dna.beds})</span></div>
          </div>
          <div class="pp-xray-card">
            <div class="pp-xray-label">True Price / SqFt</div>
            <div class="pp-xray-val pp-badge-info">${dna.pricePerSqft}</div>
          </div>
          <div class="pp-xray-card">
            <div class="pp-xray-label">Est. Rent / Mo</div>
            <div class="pp-xray-val pp-badge-good">${dna.estMonthlyRent}</div>
          </div>
          <div class="pp-xray-card">
            <div class="pp-xray-label">Target MAO Offer</div>
            <div class="pp-xray-val pp-badge-good">${dna.maxInvestorOffer}</div>
          </div>
          <div class="pp-xray-card">
            <div class="pp-xray-label">Poster / Contact</div>
            <div class="pp-xray-val pp-badge-warn" style="font-size:11px;">${c.sellerName.slice(0, 18)}</div>
          </div>
        </div>

        <div class="pp-actions">
          ${actionsHtml}
          <button type="button" class="pp-contact-btn" id="pp-toggle-contact">
            📞 Owner / Agent Contact (${c.phones.length || "Scan"})
          </button>
          <button type="button" class="pp-compare-btn" id="pp-save-compare">
            ${isAlreadySaved ? "✅ Saved" : "➕ Save"}
          </button>
          <button type="button" class="pp-compare-btn" id="pp-toggle-compare">
            ⚖️ Compare (${savedCount}/4)
          </button>
          <button type="button" class="pp-mcp-btn" id="pp-mcp-inspect">🛠️ MCP</button>
        </div>

        <div class="pp-contact-drawer" style="display: ${state.showContactDrawer ? 'block' : 'none'};">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <strong style="color:#34d399;">📞 Direct Owner / Builder / Agent Contact Details</strong>
            <div style="display:flex;gap:6px;">
              <button type="button" class="pp-mini-btn" id="pp-unlock-portal-contact" style="border-color:#10b981;color:#4ade80;">
                🔓 Auto-Unlock Portal Number
              </button>
              <button type="button" class="pp-mini-btn" id="pp-copy-contact">📋 Copy Info</button>
              <button type="button" class="pp-mini-btn" id="pp-close-contact" style="color:#f87171;">✕</button>
            </div>
          </div>
          <div class="pp-contact-grid">
            <div class="pp-contact-item">
              <div class="pp-xray-label">Name & Role</div>
              <div style="font-weight:700;color:#fff;">${c.sellerName}</div>
              <div style="font-size:11px;color:#34d399;">${c.sellerType}</div>
            </div>
            <div class="pp-contact-item">
              <div class="pp-xray-label">Direct Phone / Mobile</div>
              <div style="font-weight:700;color:#4ade80;">${c.primaryPhone}</div>
              ${c.phones.length > 0 ? `
                <div style="margin-top:4px;display:flex;gap:6px;">
                  <a href="tel:${c.phones[0]}" style="color:#38bdf8;font-size:11px;text-decoration:none;font-weight:700;">📞 Call</a>
                  <a href="https://wa.me/${c.phones[0].replace(/[^\d]/g, '')}?text=${encodeURIComponent('Hi ' + c.sellerName + ', I saw your property listing (' + dna.title + ' at ' + dna.priceText + ') and would like to connect directly.')}" target="_blank" style="color:#4ade80;font-size:11px;text-decoration:none;font-weight:700;">💬 WhatsApp Direct</a>
                </div>
              ` : ""}
            </div>
            <div class="pp-contact-item">
              <div class="pp-xray-label">Email & RERA / ID</div>
              <div style="font-weight:600;color:#e2e8f0;font-size:11px;">${c.primaryEmail}</div>
              <div style="font-size:10px;color:#94a3b8;margin-top:2px;">ID: ${c.reraId}</div>
            </div>
          </div>
        </div>

        <div class="pp-compare-drawer" style="display: ${state.showCompareDrawer ? 'block' : 'none'};">
          <div class="pp-compare-header">
            <strong style="font-size:12px;color:#818cf8;">⚖️ Side-by-Side Comparison (${savedCount}/4 Saved)</strong>
            <div style="display:flex;gap:6px;">
              ${savedCount >= 2 ? `<button type="button" class="pp-mini-btn" id="pp-ai-compare-verdict">🤖 AI Head-to-Head Verdict</button>` : ""}
              ${savedCount > 0 ? `<button type="button" class="pp-mini-btn" id="pp-clear-compare" style="color:#f87171;">🗑️ Clear</button>` : ""}
              <button type="button" class="pp-mini-btn" id="pp-close-compare">✕ Hide</button>
            </div>
          </div>
          ${buildComparisonTableHTML(state.savedProperties)}
        </div>

        <div class="pp-output" id="pp-output-box" style="display: ${(state.aiLoading || state.lastOutput) ? 'block' : 'none'};">
          ${state.aiLoading ? `<div class="pp-progress-bar"><div class="pp-progress-fill"></div></div>` : ""}
          <div id="pp-output-text">${state.lastOutput}</div>
          <div class="pp-output-toolbar">
            <button type="button" class="pp-mini-btn" id="pp-share-wa">📲 Send to WhatsApp</button>
            <button type="button" class="pp-mini-btn" id="pp-print-pdf">📄 Printable PDF / Bid</button>
            <button type="button" class="pp-mini-btn" id="pp-copy-out">📋 Copy Output</button>
            <button type="button" class="pp-mini-btn" id="pp-close-out" style="margin-left:auto;color:#f87171;">✕ Clear</button>
          </div>
        </div>
      </div>
    `;

        // Start dragging ONLY on left-mouse hold on the header background (not buttons)
        const dragHandle = container.querySelector("#pp-drag-handle");
        dragHandle.addEventListener("mousedown", (e) => {
            if (e.button !== 0 || e.target.closest("button, a, input")) return;
            e.preventDefault();
            isDragging = true;
            const rect = host.getBoundingClientRect();
            dragOffsetX = e.clientX - rect.left;
            dragOffsetY = e.clientY - rect.top;
        });

        container.querySelector("#pp-minimize-btn").addEventListener("click", () => {
            state.minimized = !state.minimized;
            render();
        });

        const glassBtn = container.querySelector("#pp-glass-btn");
        if (glassBtn) {
            glassBtn.addEventListener("click", () => {
                state.glassMode = !state.glassMode;
                render();
            });
        }

        const resetPosBtn = container.querySelector("#pp-reset-pos");
        if (resetPosBtn) {
            resetPosBtn.addEventListener("click", () => {
                state.pos = null;
                host.style.left = "auto";
                host.style.top = "auto";
                host.style.right = "16px";
                host.style.bottom = "16px";
                chrome.storage.local.remove("widgetPos");
                render();
            });
        }

        container.querySelectorAll(".pp-role-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                state.currentRole = btn.getAttribute("data-role");
                render();
            });
        });

        container.querySelector("#pp-toggle-contact").addEventListener("click", () => {
            state.showContactDrawer = !state.showContactDrawer;
            render();
        });

        const closeContactBtn = container.querySelector("#pp-close-contact");
        if (closeContactBtn) {
            closeContactBtn.addEventListener("click", () => {
                state.showContactDrawer = false;
                render();
            });
        }

        const copyContactBtn = container.querySelector("#pp-copy-contact");
        if (copyContactBtn) {
            copyContactBtn.addEventListener("click", () => {
                const summary = `Contact: ${c.sellerName} (${c.sellerType})\nPhone: ${c.primaryPhone}\nEmail: ${c.primaryEmail}\nID: ${c.reraId}\nListing: ${dna.url}`;
                navigator.clipboard.writeText(summary);
                copyContactBtn.textContent = "✅ Copied!";
            });
        }

        const unlockBtn = container.querySelector("#pp-unlock-portal-contact");
        if (unlockBtn) {
            unlockBtn.addEventListener("click", () => {
                const clicked = triggerPortalContactReveal();
                unlockBtn.textContent = clicked ? "⏳ Portal Modal Opened — Rescanning..." : "ℹ️ Click Portal's View Number Button Once";
                setTimeout(() => render(), 1200);
            });
        }

        container.querySelector("#pp-save-compare").addEventListener("click", () => {
            const currentDna = extractInnerPropertyDNA();
            let list = [...state.savedProperties];
            const existingIdx = list.findIndex(p => p.id === currentDna.id);

            if (existingIdx >= 0) list[existingIdx] = currentDna;
            else {
                if (list.length >= 4) list.shift();
                list.push(currentDna);
            }

            state.savedProperties = list;
            state.showCompareDrawer = true;
            chrome.storage.local.set({ savedProperties: list }, () => render());
        });

        container.querySelector("#pp-toggle-compare").addEventListener("click", () => {
            state.showCompareDrawer = !state.showCompareDrawer;
            render();
        });

        container.querySelectorAll(".pp-remove-prop").forEach(btn => {
            btn.addEventListener("click", () => {
                const removeId = btn.getAttribute("data-remove-id");
                const updated = state.savedProperties.filter(p => p.id !== removeId);
                state.savedProperties = updated;
                chrome.storage.local.set({ savedProperties: updated }, () => render());
            });
        });

        const clearBtn = container.querySelector("#pp-clear-compare");
        if (clearBtn) {
            clearBtn.addEventListener("click", () => {
                state.savedProperties = [];
                chrome.storage.local.set({ savedProperties: [] }, () => render());
            });
        }

        const closeCompareBtn = container.querySelector("#pp-close-compare");
        if (closeCompareBtn) {
            closeCompareBtn.addEventListener("click", () => {
                state.showCompareDrawer = false;
                render();
            });
        }

        function startAiTask(statusMessage, payload) {
            state.aiLoading = true;
            state.aiElapsedSec = 0;
            state.lastOutput = statusMessage;
            if (aiTimerInterval) clearInterval(aiTimerInterval);

            aiTimerInterval = setInterval(() => {
                state.aiElapsedSec += 1;
                const statusEl = shadow.querySelector("#pp-live-status");
                if (statusEl && state.aiLoading) {
                    statusEl.textContent = `⏳ AI Generating (${state.aiElapsedSec}s)...`;
                }
            }, 1000);

            render();

            chrome.runtime.sendMessage(payload, (res) => {
                clearInterval(aiTimerInterval);
                state.aiLoading = false;
                state.lastOutput = res?.result || "Analysis complete.";
                chrome.storage.local.set({ lastAiOutput: state.lastOutput });
                render();
            });
        }

        const aiVerdictBtn = container.querySelector("#pp-ai-compare-verdict");
        if (aiVerdictBtn) {
            aiVerdictBtn.addEventListener("click", () => {
                startAiTask("⏳ Running MCP Multi-Property Comparison + Free AI Verdict (Safe to minimize)...", {
                    type: "RUN_COMPARE_AI",
                    role: state.currentRole,
                    properties: state.savedProperties
                });
            });
        }

        container.querySelectorAll(".pp-action-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const actionId = btn.getAttribute("data-action");
                const freshDna = extractInnerPropertyDNA();
                startAiTask("⏳ Running MCP Tool + Free AI on property & contact data (Safe to minimize)...", {
                    type: "RUN_AI_ACTION",
                    role: state.currentRole,
                    actionId,
                    listing: freshDna
                });
            });
        });

        container.querySelector("#pp-mcp-inspect").addEventListener("click", () => {
            chrome.runtime.sendMessage(
                { type: "CALL_MCP_TOOL", toolName: "inspect_property_dna", args: dna },
                (res) => {
                    state.lastOutput = res?.result || JSON.stringify(dna, null, 2);
                    render();
                }
            );
        });

        const closeOutBtn = container.querySelector("#pp-close-out");
        if (closeOutBtn) {
            closeOutBtn.addEventListener("click", () => {
                state.lastOutput = "";
                chrome.storage.local.remove("lastAiOutput");
                render();
            });

            container.querySelector("#pp-copy-out").addEventListener("click", () => {
                navigator.clipboard.writeText(state.lastOutput);
            });

            container.querySelector("#pp-share-wa").addEventListener("click", () => {
                const targetPhone = c.phones[0] ? c.phones[0].replace(/[^\d]/g, "") : "";
                const waText = encodeURIComponent(`${state.lastOutput}\n\n📞 Contact: ${c.sellerName} (${c.primaryPhone})\n🔗 Link: ${dna.url}`);
                window.open(`https://wa.me/${targetPhone}?text=${waText}`, "_blank");
            });

            container.querySelector("#pp-print-pdf").addEventListener("click", () => {
                const compareTableHtml = state.savedProperties.length > 1
                    ? `<h3>⚖️ Side-by-Side Comparison Matrix</h3>${buildComparisonTableHTML(state.savedProperties)}`
                    : "";
                const win = window.open("", "_blank", "width=850,height=720");
                win.document.write(`
          <html><head><title>PropPilot Deal & Contact Report</title>
          <style>
            body{font-family:system-ui,sans-serif;padding:28px;color:#0f172a;}
            pre{white-space:pre-wrap;background:#f8fafc;padding:14px;border:1px solid #cbd5e1;border-radius:8px;}
            table{width:100%;border-collapse:collapse;margin:12px 0;font-size:12px;}
            th,td{border:1px solid #cbd5e1;padding:8px;text-align:left;}
            th{background:#f1f5f9;}
            .pp-remove-prop{display:none;}
          </style>
          </head><body>
          <h2>⚡ PropPilot Property, Contact & AI Report</h2>
          <p><strong>Listing:</strong> ${dna.title}<br>
          <strong>Price:</strong> ${dna.priceText} (${dna.pricePerSqft}) | <strong>Est. Rent:</strong> ${dna.estMonthlyRent}<br>
          <strong>Direct Contact:</strong> ${c.sellerName} (${c.sellerType}) | <strong>Phone:</strong> ${c.primaryPhone} | <strong>ID:</strong> ${c.reraId}</p>
          ${compareTableHtml}
          <h3>🤖 AI & MCP Analysis</h3>
          <pre>${state.lastOutput}</pre>
          <script>window.print();</script>
          </body></html>
        `);
                win.document.close();
            });
        }
    }

    globalRenderFn = render;

    chrome.storage.local.get(["savedProperties", "lastAiOutput", "widgetPos"], (res) => {
        if (Array.isArray(res.savedProperties)) state.savedProperties = res.savedProperties;
        if (res.lastAiOutput) state.lastOutput = res.lastAiOutput;
        if (res.widgetPos) state.pos = res.widgetPos;
        render();
    });

    document.documentElement.appendChild(host);
}

chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.savedProperties) {
        state.savedProperties = changes.savedProperties.newValue || [];
        if (globalRenderFn) globalRenderFn();
    }
});

ensurePropPilotBar();
setInterval(ensurePropPilotBar, 1500);