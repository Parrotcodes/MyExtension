// 1. Model Context Protocol (MCP) Tool Registry for YouTube Inner State
const YT_MCP_TOOLS = {
    extract_yt_player_state: (dna) => ({
        mcp_protocol: "2026.11-youtube-mcp",
        tool: "extract_yt_player_state",
        video_metadata: {
            video_id: dna.videoId,
            title: dna.title,
            channel: dna.channel,
            category: dna.category,
            publish_date: dna.publishDate,
            duration: dna.durationText
        },
        engagement_xray: {
            exact_views: dna.viewsText,
            public_likes: dna.likesText,
            estimated_dislikes: dna.estDislikesText,
            approval_score: dna.approvalPct,
            like_to_view_ratio: dna.engagementRate
        },
        monetization_benchmarks: {
            estimated_adsense_earnings: dna.estAdsense,
            estimated_sponsor_rate: dna.estSponsor
        },
        hidden_seo_tags: dna.tagArray || []
    })
};

// 2. 100% Free Keyless AI Cascade (Gemini Nano -> Pollinations POST -> Local Transcript Extractor)
async function runFreeYouTubeAI(promptText, fallbackText) {
    // Tier 1: Chrome Built-in Gemini Nano (Local On-Device AI)
    try {
        const aiNs = self.LanguageModel || (self.ai && self.ai.languageModel);
        if (aiNs && typeof aiNs.create === "function") {
            const session = await aiNs.create();
            const res = await session.prompt(promptText);
            if (res && res.trim().length > 10) return `⚡ [Gemini Nano + TubeScript MCP]\n\n${res.trim()}`;
        }
    } catch (_) { }

    // Tier 2: Pollinations Keyless Cloud AI (Fast POST with 6.5s timeout)
    try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 6500);
        const response = await fetch("https://text.pollinations.ai/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                messages: [
                    {
                        role: "system",
                        content: "You are a YouTube video analyst. Summarize clearly using short bullet points and timestamps when available."
                    },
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
                return `🤖 [Free AI + Spoken Transcript MCP]\n\n${text.trim()}`;
            }
        }
    } catch (_) { }

    // Tier 3: Instant Local Extractive Transcript & Metadata Summary (0ms, Never Fails)
    return fallbackText;
}

// 3. Message Listener
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "INSPECT_YT_MCP") {
        const mcpData = YT_MCP_TOOLS.extract_yt_player_state(message.dna);
        sendResponse({
            result: `🛠️ [MCP Tool: extract_yt_player_state]\n` + JSON.stringify(mcpData, null, 2)
        });
        return true;
    }

    if (message.type === "RUN_YT_MCP_AI") {
        (async () => {
            const { task, question, dna, transcriptSample } = message;
            const context = `
Title: "${dna.title}" | Channel: ${dna.channel} (${dna.category})
Views: ${dna.viewsText} | Likes: ${dna.likesText} | Approval: ${dna.approvalPct}
Hidden Tags: ${(dna.tagsText || "").slice(0, 250)}
Spoken Transcript Sample: ${transcriptSample ? transcriptSample.slice(0, 1800) : (dna.description || "").slice(0, 800)}
Top Audience Comments: ${(dna.comments || []).slice(0, 5).join(" | ")}
`.trim();

            const prompts = {
                tldr_summary: `Based on this YouTube video's spoken transcript and metadata, provide a 4-bullet TL;DR summary of the core takeaways:\n${context}`,
                key_timestamps: `Identify the 4 most important timestamped highlights and action steps from this video:\n${context}`,
                comment_sentiment: `Analyze the audience comments and video reception (${dna.approvalPct} approval). Summarize viewer sentiment and top questions in 4 bullets:\n${context}`,
                seo_audit: `Audit this video's SEO title, hidden tags (${(dna.tagsText || "").slice(0, 200)}), and engagement rate (${dna.engagementRate}). Suggest 3 improvements:\n${context}`,
                ask_video: `Answer this user question about the video concisely: "${question}"\n\nVideo Context:\n${context}`
            };

            const fallback = `▶ [Instant MCP Video Brief — ${dna.channel}]\n• Title: ${dna.title} (${dna.durationText})\n• Reception: ${dna.viewsText} views • 👍 ${dna.likesText} likes (${dna.approvalPct} Approval)\n• Creator Value: Est. AdSense ${dna.estAdsense} | Est. Sponsor ${dna.estSponsor}\n• Spoken Highlights: ${transcriptSample ? transcriptSample.slice(0, 240) + "..." : (dna.description || "").slice(0, 220)}`;

            const result = await runFreeYouTubeAI(prompts[task] || prompts.tldr_summary, fallback);
            sendResponse({ result });
        })();
        return true;
    }
});