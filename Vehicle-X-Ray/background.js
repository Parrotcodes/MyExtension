const CAR_MCP_TOOLS = {
    calculate_mechanic_bom: (v) => {
        const c = v.currency || "₹";
        const isINR = c === "₹";
        const km = v.numericKm || 48000;

        const paintDent = isINR ? 9500 : 350;
        const tiresBrakes = km > 45000 ? (isINR ? 16000 : 550) : (isINR ? 4000 : 120);
        const clutchSuspension = km > 60000 ? (isINR ? 18500 : 650) : (isINR ? 5500 : 180);
        const fluidDetailingRto = isINR ? 6500 : 220;
        const total = paintDent + tiresBrakes + clutchSuspension + fluidDetailingRto;

        return {
            mcp_tool: "calculate_mechanic_bom",
            vehicle: v.title,
            odometer: v.kmText,
            itemized_reconditioning: {
                bumper_touchup_polishing: `${c}${paintDent.toLocaleString()}`,
                tires_brake_pads_battery: `${c}${tiresBrakes.toLocaleString()}`,
                clutch_suspension_wear: `${c}${clutchSuspension.toLocaleString()}`,
                oil_filters_rto_transfer: `${c}${fluidDetailingRto.toLocaleString()}`,
                total_rehab_reserve: `${c}${total.toLocaleString()}`
            },
            arbitrage_summary: {
                listed_price: v.priceText,
                max_flipper_buy_offer: v.maxFlipperOfferText,
                projected_net_flip_profit: v.flipProfitText,
                rto_code: v.contacts?.rtoCode
            }
        };
    }
};

async function runKeylessAi(promptText, fallbackText) {
    try {
        const aiNs = self.LanguageModel || (self.ai && self.ai.languageModel);
        if (aiNs && typeof aiNs.create === "function") {
            const session = await aiNs.create();
            const res = await session.prompt(promptText);
            if (res && res.trim().length > 10) return `⚡ [Gemini Nano + AutoFlipper MCP]\n\n${res.trim()}`;
        }
    } catch (_) { }

    try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 6500);
        const response = await fetch("https://text.pollinations.ai/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                messages: [
                    { role: "system", content: "You are a sharp used-car dealer, mechanic, and arbitrage analyst. Respond in 4 punchy bullet points." },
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
                return `🤖 [Live AutoFlipper AI + MCP Audit]\n\n${text.trim()}`;
            }
        }
    } catch (_) { }

    return fallbackText;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "CALL_CAR_MCP") {
        const out = CAR_MCP_TOOLS.calculate_mechanic_bom(message.vehicle);
        sendResponse({ result: `🛠️ [MCP Tool Output: calculate_mechanic_bom]\n` + JSON.stringify(out, null, 2) });
        return true;
    }

    if (message.type === "RUN_CAR_AI") {
        (async () => {
            const { role, actionId, vehicle } = message;
            const mcp = CAR_MCP_TOOLS.calculate_mechanic_bom(vehicle);
            const bom = mcp.itemized_reconditioning;

            const promptText = `Role: ${role} | Task: ${actionId} | Car: ${vehicle.title} (${vehicle.specSummary}) | Odometer: ${vehicle.kmText} | Ask Price: ${vehicle.priceText} | Mechanic Rehab BOM: ${bom.total_rehab_reserve} | Max Flipper Buy Offer: ${vehicle.maxFlipperOfferText} | Est Flip Profit: ${vehicle.flipProfitText} | RTO: ${vehicle.contacts?.rtoCode}. Give 4 actionable bullet points.`;

            const fallback = `🏎️ [MCP Instant Vehicle Arbitrage & Mechanic Report]\n• Vehicle: ${vehicle.title} (${vehicle.specSummary} • ${vehicle.kmText})\n• Mechanic Rehab Reserve: ${bom.total_rehab_reserve} (Paint: ${bom.bumper_touchup_polishing}, Tires/Brakes: ${bom.tires_brake_pads_battery}, Clutch/Susp: ${bom.clutch_suspension_wear})\n• Max Flipper Buy Offer (MAO): ${vehicle.maxFlipperOfferText} (Cite ${vehicle.kmText} wear & insurance/RTO transfer)\n• Projected Net Flip Profit: ${vehicle.flipProfitText}`;

            const result = await runKeylessAi(promptText, fallback);
            sendResponse({ result });
        })();
        return true;
    }

    if (message.type === "RUN_CAR_COMPARE_AI") {
        (async () => {
            const cars = message.vehicles || [];
            const sorted = [...cars].sort((a, b) => (b.numericFlipProfit || 0) - (a.numericFlipProfit || 0));
            const winner = sorted[0] || {};

            const promptText = `Compare these ${cars.length} used cars for a ${message.role}: ${JSON.stringify(cars.map(c => ({ title: c.title, price: c.priceText, km: c.kmText, rehab: c.rehabText, offer: c.maxFlipperOfferText, profit: c.flipProfitText })))}. Name the #1 Highest Flip Margin Winner and give the opening cash offer.`;

            const fallback = `🏆 [MCP 4-Car Arbitrage Winner Verdict]\n• #1 Highest Margin Flip: ${winner.title}\n• Listed at ${winner.priceText} (${winner.kmText}) | Mechanic Rehab: ${winner.rehabText}\n• Recommended Opening Cash Offer: ${winner.maxFlipperOfferText}\n• Projected Net Flip Profit: ${winner.flipProfitText}`;

            const result = await runKeylessAi(promptText, fallback);
            sendResponse({ result });
        })();
        return true;
    }
});