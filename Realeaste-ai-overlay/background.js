// 1. Model Context Protocol (MCP) Tool Registry (Includes Direct Contact Details)
const MCP_TOOLS = {
    inspect_property_dna: {
        name: "inspect_property_dna",
        description: "Returns structured inner DOM + JSON-LD property metadata, deal signals, and seller contact info.",
        execute: (args) => ({
            mcp_protocol: "2026.11-chrome-ext",
            tool: "inspect_property_dna",
            inner_metrics: {
                title: args.title,
                listed_price: args.priceText,
                area_sqft: args.sqftText,
                true_price_per_sqft: args.pricePerSqft,
                negotiation_leverage: args.sellerLeverage,
                estimated_monthly_rent: args.estMonthlyRent,
                turnkey_rehab_reserve: args.estRehabCost,
                target_investor_mao: args.maxInvestorOffer
            },
            direct_contact: args.contacts || {}
        })
    },

    calculate_rehab_bom: {
        name: "calculate_rehab_bom",
        execute: (args) => {
            const c = args.currency || "₹";
            const isINR = c === "₹";
            const sqft = args.numericSqft || 1450;
            const paint = sqft * (isINR ? 38 : 3.5);
            const flooring = sqft * (isINR ? 115 : 6.5);
            const kitchenBath = isINR ? 190000 : 9800;
            const electricalPlumbing = sqft * (isINR ? 45 : 2.5);
            const total = paint + flooring + kitchenBath + electricalPlumbing;

            return {
                sqft,
                itemized_bom: {
                    interior_paint_primer: `${c}${Math.round(paint).toLocaleString()}`,
                    flooring_tile_lvp: `${c}${Math.round(flooring).toLocaleString()}`,
                    kitchen_bath_modernization: `${c}${Math.round(kitchenBath).toLocaleString()}`,
                    electrical_plumbing_fixtures: `${c}${Math.round(electricalPlumbing).toLocaleString()}`,
                    total_turnkey_estimate: `${c}${Math.round(total).toLocaleString()}`,
                    estimated_timeline: `${Math.max(10, Math.round(sqft / 95))} working days`
                }
            };
        }
    },

    compare_saved_properties: {
        name: "compare_saved_properties",
        execute: (properties = []) => {
            const sortedByValue = [...properties].sort(
                (a, b) => (a.numericPricePerSqft || 999999) - (b.numericPricePerSqft || 999999)
            );
            const winner = sortedByValue[0] || {};
            return {
                count: properties.length,
                best_value_winner: {
                    title: winner.title,
                    price: winner.priceText,
                    price_per_sqft: winner.pricePerSqft,
                    est_rent: winner.estMonthlyRent,
                    target_mao: winner.maxInvestorOffer,
                    contact: winner.contactSummary || "Direct Seller"
                },
                candidates: properties.map((p, i) => ({
                    slot: `#${i + 1}`,
                    title: p.title,
                    price: p.priceText,
                    sqft: p.sqftText,
                    rate: p.pricePerSqft,
                    rent: p.estMonthlyRent,
                    mao: p.maxInvestorOffer,
                    contact: p.contactSummary
                }))
            };
        }
    }
};

// 2. Fast Keyless Free AI Engine (POST + 6.5s Hard Timeout so it NEVER hangs)
async function runFreeAiWithMcp(promptText, fallbackText) {
    // Tier 1: Chrome Built-in Gemini Nano
    try {
        const aiNs = self.LanguageModel || (self.ai && self.ai.languageModel);
        if (aiNs && typeof aiNs.create === "function") {
            const session = await aiNs.create();
            const res = await session.prompt(promptText);
            if (res && res.trim().length > 10) return `⚡ [Gemini Nano + MCP]\n\n${res.trim()}`;
        }
    } catch (_) { }

    // Tier 2: Pollinations Keyless Cloud AI via POST (Handles large comparison payloads fast)
    try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 6500);

        const response = await fetch("https://text.pollinations.ai/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                messages: [
                    { role: "system", content: "You are a concise real estate deal & contractor analyst. Respond in 4 short bullet points." },
                    { role: "user", content: promptText }
                ],
                model: "openai"
            }),
            signal: controller.signal
        });
        clearTimeout(timer);

        if (response.ok) {
            const text = await response.text();
            if (text && text.trim().length > 10 && !text.includes("<!DOCTYPE")) {
                return `🤖 [Live Free AI + MCP Verdict]\n\n${text.trim()}`;
            }
        }
    } catch (_) { }

    // Tier 3: Instant Deterministic MCP Report (Guaranteed completion)
    return fallbackText;
}

// 3. Message Listener
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "CALL_MCP_TOOL") {
        const tool = MCP_TOOLS[message.toolName];
        const output = tool ? tool.execute(message.args) : { error: "Tool not found" };
        sendResponse({ result: `🛠️ [MCP Tool Output: ${message.toolName}]\n` + JSON.stringify(output, null, 2) });
        return true;
    }

    if (message.type === "RUN_AI_ACTION") {
        (async () => {
            const { role, actionId, listing } = message;
            const bom = MCP_TOOLS.calculate_rehab_bom.execute(listing).itemized_bom;
            const c = listing.contacts || {};

            const promptText = `Role: ${role} | Task: ${actionId} | Property: ${listing.title} | Price: ${listing.priceText} (${listing.pricePerSqft}) | Area: ${listing.sqftText} | Rent: ${listing.estMonthlyRent} | Target Offer: ${listing.maxInvestorOffer} | Rehab BOM: ${bom.total_turnkey_estimate} | Seller: ${c.sellerName} (${c.primaryPhone}). Give a practical 4-bullet response.`;

            const fallback = `⚡ [MCP Instant Deal & Contact Summary]\n• Property: ${listing.title} (${listing.priceText} @ ${listing.pricePerSqft})\n• Direct Seller: ${c.sellerName || "Advertiser"} (${c.sellerType || "Owner/Agent"}) — Phone: ${c.primaryPhone || "See Contact Tab"}\n• Financials: Est. Rent ${listing.estMonthlyRent} | Turnkey Rehab: ${bom.total_turnkey_estimate}\n• Recommended Opening Offer (MAO): ${listing.maxInvestorOffer} (${listing.sellerLeverage} leverage)`;

            const result = await runFreeAiWithMcp(promptText, fallback);
            sendResponse({ result });
        })();
        return true;
    }

    if (message.type === "RUN_COMPARE_AI") {
        (async () => {
            const mcpComp = MCP_TOOLS.compare_saved_properties.execute(message.properties);
            const w = mcpComp.best_value_winner;

            const promptText = `Compare these ${mcpComp.count} real estate listings for a ${message.role}: ${JSON.stringify(mcpComp.candidates)}. Declare the #1 Winner, compare Price/SqFt and Monthly Rent, and give the recommended opening offer.`;

            const fallback = `🏆 [MCP Head-to-Head Comparison Verdict (${mcpComp.count} Properties)]\n• #1 Best Value Winner: ${w.title}\n• Winning Rate: ${w.price_per_sqft} (Listed at ${w.price}) — Lowest cost per SqFt in your basket\n• Cashflow & Offer: Est. Rent ${w.est_rent} | Target Investor Offer (MAO): ${w.target_mao}\n• Direct Contact to Call First: ${w.contact}`;

            const result = await runFreeAiWithMcp(promptText, fallback);
            sendResponse({ result });
        })();
        return true;
    }
});