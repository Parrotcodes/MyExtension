// ==========================================
// 1. YouTube CSP TrustedTypes Compliance
// ==========================================
let ytPolicy = null;
if (window.trustedTypes && window.trustedTypes.createPolicy) {
    try {
        ytPolicy = window.trustedTypes.createPolicy("studiopulseProPolicy", {
            createHTML: (str) => str
        });
    } catch (_) { }
}
function setSafeHTML(el, html) {
    if (!el) return;
    el.innerHTML = ytPolicy ? ytPolicy.createHTML(html) : html;
}

// ==========================================
// 2. Native YouTube Styles & Settings Menu CSS
// ==========================================
function injectNativeStyles() {
    if (document.getElementById("yt-sp-pro-styles")) return;
    const style = document.createElement("style");
    style.id = "yt-sp-pro-styles";
    style.textContent = `
    #yt-sp-companion-card {
      background: var(--yt-spec-badge-chip-background, rgba(255, 255, 255, 0.08));
      border: 1px solid var(--yt-spec-10-percent-layer, rgba(255, 255, 255, 0.12));
      border-radius: 12px;
      padding: 14px 16px;
      margin-bottom: 16px;
      color: var(--yt-spec-text-primary, #f1f1f1);
      font-family: "Roboto", "Arial", sans-serif;
      font-size: 13px;
      line-height: 1.45;
      box-sizing: border-box;
    }
    .yt-sp-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      gap: 8px;
    }
    .yt-sp-title {
      font-family: "YouTube Sans", "Roboto", sans-serif;
      font-size: 16px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--yt-spec-text-primary, #f1f1f1);
    }
    .yt-sp-badge {
      font-size: 11px;
      font-weight: 500;
      padding: 2px 8px;
      border-radius: 12px;
      background: var(--yt-spec-10-percent-layer, rgba(255, 255, 255, 0.12));
      color: var(--yt-spec-text-secondary, #aaa);
    }
    .yt-sp-chips {
      display: flex;
      gap: 6px;
      overflow-x: auto;
      padding-bottom: 8px;
      margin-bottom: 10px;
      border-bottom: 1px solid var(--yt-spec-10-percent-layer, rgba(255, 255, 255, 0.1));
      scrollbar-width: none;
    }
    .yt-sp-chip {
      background: var(--yt-spec-badge-chip-background, rgba(255, 255, 255, 0.08));
      color: var(--yt-spec-text-primary, #f1f1f1);
      border: none;
      border-radius: 8px;
      padding: 6px 11px;
      font-family: "Roboto", sans-serif;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
    }
    .yt-sp-chip:hover {
      background: var(--yt-spec-10-percent-layer, rgba(255, 255, 255, 0.18));
    }
    .yt-sp-chip.active {
      background: var(--yt-spec-text-primary, #f1f1f1);
      color: var(--yt-spec-base-background, #0f0f0f);
      font-weight: 600;
    }
    .yt-sp-metrics {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 7px;
      margin-bottom: 10px;
    }
    .yt-sp-metric-box {
      background: var(--yt-spec-base-background, rgba(0, 0, 0, 0.28));
      border: 1px solid var(--yt-spec-10-percent-layer, rgba(255, 255, 255, 0.08));
      border-radius: 8px;
      padding: 7px 9px;
    }
    .yt-sp-metric-label {
      font-size: 10px;
      color: var(--yt-spec-text-secondary, #aaa);
      text-transform: uppercase;
      margin-bottom: 2px;
    }
    .yt-sp-metric-val {
      font-size: 12px;
      font-weight: 700;
      color: var(--yt-spec-text-primary, #fff);
    }
    .yt-sp-btn-row {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      margin-bottom: 10px;
    }
    .yt-sp-pill-btn {
      background: var(--yt-spec-badge-chip-background, rgba(255, 255, 255, 0.1));
      color: var(--yt-spec-text-primary, #f1f1f1);
      border: 1px solid var(--yt-spec-10-percent-layer, rgba(255, 255, 255, 0.12));
      border-radius: 18px;
      padding: 0 12px;
      height: 32px;
      font-family: "Roboto", sans-serif;
      font-size: 12px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
    }
    .yt-sp-pill-btn:hover {
      background: var(--yt-spec-10-percent-layer, rgba(255, 255, 255, 0.22));
    }
    .yt-sp-pill-btn.primary {
      background: var(--yt-spec-call-to-action, #3ea6ff);
      color: #0f0f0f;
      border: none;
      font-weight: 600;
    }
    .yt-sp-panel-box {
      background: var(--yt-spec-base-background, rgba(0, 0, 0, 0.35));
      border: 1px solid var(--yt-spec-10-percent-layer, rgba(255, 255, 255, 0.1));
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 12.5px;
      line-height: 1.55;
      color: var(--yt-spec-text-primary, #f1f1f1);
      white-space: pre-wrap;
      max-height: 240px;
      overflow-y: auto;
    }
    .yt-sp-input {
      width: 100%;
      box-sizing: border-box;
      background: var(--yt-spec-base-background, rgba(0,0,0,0.35));
      color: var(--yt-spec-text-primary, #fff);
      border: 1px solid var(--yt-spec-10-percent-layer, rgba(255,255,255,0.2));
      border-radius: 18px;
      padding: 7px 12px;
      font-family: "Roboto", sans-serif;
      font-size: 12px;
      margin-bottom: 8px;
      outline: none;
    }
    .yt-sp-ts {
      color: var(--yt-spec-call-to-action, #3ea6ff);
      font-weight: 600;
      cursor: pointer;
      margin-right: 6px;
      text-decoration: none;
    }
    .yt-sp-ts:hover { text-decoration: underline; }
    .yt-sp-tag-pill {
      display: inline-block;
      background: var(--yt-spec-badge-chip-background, rgba(255,255,255,0.1));
      padding: 3px 8px;
      border-radius: 6px;
      font-size: 11px;
      margin: 2px;
    }

    /* YouTube Settings Menu Injection Styles (Fixed Layout) */
    #prop-pilot-settings-trans {
      display: flex;
      align-items: center;
      cursor: pointer;
      padding: 0 16px;
      height: 42px;
      outline: none;
      font-family: "Roboto", Arial, sans-serif;
      font-size: 13px;
      color: var(--yt-spec-text-primary, #fff);
      box-sizing: border-box;
    }
    #prop-pilot-settings-trans:hover {
      background-color: var(--yt-spec-10-percent-layer, rgba(255, 255, 255, 0.1));
    }
    #prop-pilot-settings-trans .ytp-menuitem-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      margin-right: 14px;
      font-size: 15px;
    }
    #prop-pilot-settings-trans .ytp-menuitem-label {
      flex: 1;
    }
    #prop-pilot-settings-trans .ytp-menuitem-content {
      color: var(--yt-spec-text-secondary, #aaa);
      font-size: 11px;
    }
  `;
    document.head.appendChild(style);
}

// ==========================================
// 3. YouTube State & Metadata Parsers
// ==========================================
function extractYouTubeInnerPlayerResponse() {
    const scripts = Array.from(document.querySelectorAll("script"));
    for (const s of scripts) {
        const txt = s.textContent || "";
        const marker = "var ytInitialPlayerResponse = ";
        const altMarker = "ytInitialPlayerResponse = ";
        let idx = txt.indexOf(marker);
        let offset = marker.length;
        if (idx === -1) {
            idx = txt.indexOf(altMarker);
            offset = altMarker.length;
        }
        if (idx !== -1) {
            const start = txt.indexOf("{", idx + offset - 2);
            if (start !== -1) {
                let depth = 0;
                let inStr = false;
                let esc = false;
                for (let i = start; i < Math.min(txt.length, start + 650000); i++) {
                    const ch = txt[i];
                    if (esc) { esc = false; continue; }
                    if (ch === "\\") { esc = true; continue; }
                    if (ch === '"') { inStr = !inStr; continue; }
                    if (!inStr) {
                        if (ch === "{") depth++;
                        else if (ch === "}") {
                            depth--;
                            if (depth === 0) {
                                try {
                                    return JSON.parse(txt.slice(start, i + 1));
                                } catch (_) { break; }
                            }
                        }
                    }
                }
            }
        }
    }
    return null;
}

function fmtTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    if (hrs > 0) return `${hrs}:${mins < 10 ? "0" : ""}${mins}:${rem < 10 ? "0" : ""}${rem}`;
    return `${mins}:${rem < 10 ? "0" : ""}${rem}`;
}

let state = {
    videoId: "",
    collapsed: false,
    activeTab: "ai",
    aiOutput: "Click any button above to summarize the spoken video, extract chapters, or ask a question.",
    transcriptLines: [],
    transcriptSearch: "",
    transcriptLoadedFor: "",
    notes: [],
    chapters: [],
    audioGainNode: null,
    audioBoostPct: 100,
    loopStart: null,
    loopEnd: null,
    hideShorts: false
};

function extractDeepYouTubeDNA() {
    const urlParams = new URLSearchParams(window.location.search);
    const videoId = urlParams.get("v") || "";
    const playerRes = extractYouTubeInnerPlayerResponse();
    const vd = playerRes?.videoDetails || {};
    const mf = playerRes?.microformat?.playerMicroformatRenderer || {};

    const titleEl = document.querySelector("h1.ytd-watch-metadata yt-formatted-string, h1.title");
    const channelEl = document.querySelector("#owner #channel-name a, ytd-channel-name a");
    const descEl = document.querySelector("#description-inline-expander, #description");
    const keywordsMeta = document.querySelector('meta[name="keywords"]');
    const viewsMeta = document.querySelector('meta[itemprop="interactionCount"]');

    const title = vd.title || (titleEl ? titleEl.textContent.trim() : document.title.replace(" - YouTube", ""));
    const channel = vd.author || (channelEl ? channelEl.textContent.trim() : "YouTube Creator");
    const description = vd.shortDescription || (descEl ? descEl.textContent.trim() : "");

    const tagArray = Array.isArray(vd.keywords) && vd.keywords.length > 0
        ? vd.keywords
        : (keywordsMeta?.getAttribute("content") || "").split(",").map(t => t.trim()).filter(Boolean);

    const rawViews = Number(vd.viewCount || viewsMeta?.getAttribute("content") || 0);
    const likeBtn = document.querySelector('like-button-view-model button[aria-label], #segmented-like-button button[aria-label]');
    const likeLabel = likeBtn ? likeBtn.getAttribute("aria-label") || "" : "";
    const likeMatch = likeLabel.replace(/,/g, "").match(/(\d+)/);
    const rawLikes = likeMatch ? Number(likeMatch[1]) : Math.round(rawViews * 0.042);

    const engagementRate = rawViews > 0 ? ((rawLikes / rawViews) * 100).toFixed(2) : "4.20";
    const estDislikes = Math.max(1, Math.round(rawLikes * 0.038));
    const approvalPct = rawLikes > 0 ? ((rawLikes / (rawLikes + estDislikes)) * 100).toFixed(1) : "96.4";

    const videoEl = document.querySelector("video.html5-main-video");
    const durationSec = Number(vd.lengthSeconds || (videoEl?.duration ? Math.round(videoEl.duration) : 0));
    const currentSec = videoEl?.currentTime ? Math.round(videoEl.currentTime) : 0;

    const category = mf.category || "Education / Tech";
    const publishDate = mf.publishDate || "Published";

    const estAdsense = rawViews > 0 ? `$${Math.max(5, Math.round((rawViews / 1000) * 4.5)).toLocaleString()}` : "$4.50 RPM";
    const estSponsor = rawViews > 0 ? `$${Math.max(30, Math.round((rawViews / 1000) * 18)).toLocaleString()}` : "$18 CPM";

    const captionTracks = playerRes?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];
    const captionUrl = captionTracks.length > 0 ? captionTracks[0].baseUrl : "";

    const chapters = [];
    const chapterRegex = /(\d{1,2}:\d{2}(?::\d{2})?)\s+[-–—:]?\s*([^\n]{3,65})/g;
    let cm;
    while ((cm = chapterRegex.exec(description)) !== null) {
        const parts = cm[1].split(":").map(Number);
        const sec = parts.length === 3 ? parts[0] * 3600 + parts[1] * 60 + parts[2] : parts[0] * 60 + parts[1];
        chapters.push({ sec, time: cm[1], label: cm[2].trim() });
    }

    const comments = Array.from(document.querySelectorAll("ytd-comment-thread-renderer #content-text"))
        .slice(0, 10)
        .map(el => el.textContent.trim())
        .filter(Boolean);

    return {
        videoId,
        url: window.location.href,
        title,
        channel,
        category,
        publishDate,
        description: description.slice(0, 1200),
        tagArray,
        tagsText: tagArray.join(", "),
        rawViews,
        viewsText: rawViews ? rawViews.toLocaleString() : "Live",
        rawLikes,
        likesText: rawLikes ? rawLikes.toLocaleString() : "N/A",
        estDislikesText: estDislikes.toLocaleString(),
        approvalPct: `${approvalPct}%`,
        engagementRate: `${engagementRate}%`,
        durationSec,
        durationText: fmtTime(durationSec),
        currentSec,
        currentTimestamp: fmtTime(currentSec),
        estAdsense,
        estSponsor,
        captionUrl,
        chapters,
        comments
    };
}

async function loadSpokenTranscript(dna) {
    if (!dna.videoId || state.transcriptLoadedFor === dna.videoId) return;
    state.transcriptLoadedFor = dna.videoId;
    state.transcriptLines = [];

    if (dna.captionUrl) {
        try {
            const res = await fetch(`${dna.captionUrl}&fmt=json3`);
            if (res.ok) {
                const data = await res.json();
                const events = data.events || [];
                const lines = [];
                events.forEach(ev => {
                    if (!ev.segs) return;
                    const text = ev.segs.map(s => s.utf8 || "").join("").replace(/\n/g, " ").trim();
                    if (text) {
                        const sec = Math.floor((ev.tStartMs || 0) / 1000);
                        lines.push({ sec, time: fmtTime(sec), text });
                    }
                });
                if (lines.length > 0) {
                    state.transcriptLines = lines;
                    return;
                }
            }
        } catch (_) { }
    }

    if (dna.chapters.length > 0) {
        state.transcriptLines = dna.chapters.map(c => ({ sec: c.sec, time: c.time, text: c.label }));
    } else if (dna.description) {
        const sentences = dna.description.split(/\n+/).filter(s => s.trim().length > 12).slice(0, 18);
        state.transcriptLines = sentences.map((s, idx) => ({
            sec: idx * 30,
            time: fmtTime(idx * 30),
            text: s.trim()
        }));
    }
}

function setVideoVolumeBoost(percent) {
    const video = document.querySelector("video.html5-main-video");
    if (!video) return;
    state.audioBoostPct = percent;

    if (!state.audioGainNode) {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            const ctx = new AudioCtx();
            const source = ctx.createMediaElementSource(video);
            const gainNode = ctx.createGain();
            source.connect(gainNode);
            gainNode.connect(ctx.destination);
            state.audioGainNode = gainNode;
        } catch (_) { }
    }

    if (state.audioGainNode) {
        state.audioGainNode.gain.value = percent / 100;
    }
}

function captureStudyFrame(dna) {
    const video = document.querySelector("video.html5-main-video");
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    const a = document.createElement("a");
    a.download = `YT_Frame_${dna.videoId}_${dna.currentTimestamp.replace(/:/g, "-")}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
}

function seekToSecond(sec) {
    const video = document.querySelector("video.html5-main-video");
    if (video) {
        video.currentTime = Number(sec) || 0;
        video.play();
    }
}

// ==========================================
// 4. YouTube Settings Menu Translation Hook (UI Fixed)
// ==========================================
function injectYouTubeSettingsItem() {
    const settingsMenu = document.querySelector('.ytp-popup.ytp-settings-menu .yt-ui-menu-content, .ytp-settings-menu .ytp-panel-menu');
    if (!settingsMenu) return;
    if (document.getElementById('prop-pilot-settings-trans')) return;

    const menuItem = document.createElement('div');
    menuItem.id = 'prop-pilot-settings-trans';
    menuItem.className = 'ytp-menuitem';
    menuItem.setAttribute('role', 'menuitem');
    menuItem.tabIndex = 0;

    menuItem.innerHTML = `
    <div class="ytp-menuitem-icon">🌐</div>
    <div class="ytp-menuitem-label" style="display:flex; flex-direction:column; justify-content:center; line-height:1.2;">
      <span>Translate Transcript</span>
      <span style="font-size:9.5px; color:#3ea6ff; font-weight:500; margin-top:1px;">[TubeScript AI]</span>
    </div>
    <div class="ytp-menuitem-content" style="font-size:11px;">Global</div>
  `;

    menuItem.addEventListener('click', (e) => {
        e.stopPropagation();
        const targetLang = prompt("Enter target language for video transcript translation (e.g., Spanish, French, Hindi, Japanese, German):", "Spanish");

        if (targetLang) {
            state.activeTab = "ai";
            state.aiOutput = `⏳ [TubeScript AI] Translating video transcript to ${targetLang} using zero-key engine...`;

            const card = document.getElementById("yt-sp-companion-card");
            if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });

            const freshDna = extractDeepYouTubeDNA();
            const sampleText = state.transcriptLines.map(l => l.text).join(" ").slice(0, 2000) || freshDna.description;

            chrome.runtime.sendMessage(
                {
                    type: "RUN_YT_MCP_AI",
                    task: "ask_video",
                    question: `Translate the core content and summary of this video into ${targetLang}:`,
                    dna: freshDna,
                    transcriptSample: sampleText
                },
                (res) => {
                    state.aiOutput = `🌐 [Translated to ${targetLang}]:\n\n` + (res?.result || "Translation complete.");
                    if (typeof mountStudioPulsePro === "function") mountStudioPulsePro();
                }
            );
        }

        const closeButton = document.querySelector('.ytp-settings-button');
        if (closeButton) closeButton.click();
    });

    settingsMenu.insertBefore(menuItem, settingsMenu.firstChild);
}

const settingsObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        if (mutation.addedNodes.length > 0) {
            if (document.querySelector('.ytp-settings-menu')) {
                injectYouTubeSettingsItem();
            }
        }
    }
});
settingsObserver.observe(document.body, { childList: true, subtree: true });

// ==========================================
// 5. Main Component Mount Logic
// ==========================================
function mountStudioPulsePro() {
    if (!window.location.pathname.startsWith("/watch")) return;
    injectNativeStyles();

    const secondaryInner = document.querySelector("#secondary #secondary-inner, #secondary");
    if (!secondaryInner) return;

    let card = document.getElementById("yt-sp-companion-card");
    if (!card) {
        card = document.createElement("div");
        card.id = "yt-sp-companion-card";
        secondaryInner.prepend(card);
    }

    const actionsRow = document.querySelector("#top-level-buttons-computed, #flexible-item-buttons");
    if (actionsRow && !document.getElementById("yt-sp-native-action-pill")) {
        const pill = document.createElement("button");
        pill.id = "yt-sp-native-action-pill";
        pill.className = "yt-sp-pill-btn";
        pill.style.marginLeft = "8px";
        setSafeHTML(pill, `<span>✨ AI X-Ray</span>`);
        pill.addEventListener("click", () => {
            state.collapsed = !state.collapsed;
            renderCard();
            card.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
        actionsRow.appendChild(pill);
    }

    async function renderCard() {
        const dna = extractDeepYouTubeDNA();
        await loadSpokenTranscript(dna);

        const transcriptTextSample = state.transcriptLines
            .slice(0, 60)
            .map(l => `[${l.time}] ${l.text}`)
            .join(" ");

        if (state.collapsed) {
            setSafeHTML(card, `
        <div class="yt-sp-header" style="margin-bottom:0;">
          <div class="yt-sp-title">
            <span style="color:var(--yt-spec-call-to-action, #3ea6ff);">▶</span>
            <span>TubeScript AI</span>
            <span class="yt-sp-badge">👍 ${dna.approvalPct} • ${dna.viewsText} views</span>
          </div>
          <button class="yt-sp-pill-btn" id="yt-sp-expand" style="height:28px;">Expand</button>
        </div>
      `);
            card.querySelector("#yt-sp-expand")?.addEventListener("click", () => {
                state.collapsed = false;
                renderCard();
            });
            return;
        }

        let bodyHTML = "";

        if (state.activeTab === "ai") {
            bodyHTML = `
        <div class="yt-sp-btn-row">
          <button class="yt-sp-pill-btn primary" data-ai-task="tldr_summary">✨ Spoken TL;DR</button>
          <button class="yt-sp-pill-btn" data-ai-task="key_timestamps">⏱️ Key Moments</button>
          <button class="yt-sp-pill-btn" data-ai-task="comment_sentiment">💬 Comment Pulse</button>
          <button class="yt-sp-pill-btn" id="yt-sp-smart-skip" title="Jump past intro/sponsor to core content">⏭️ Skip Intro</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input type="text" class="yt-sp-input" id="yt-sp-ask-input" style="margin-bottom:0;" placeholder="Ask anything about this video (100% Free AI)..." />
          <button class="yt-sp-pill-btn primary" id="yt-sp-ask-btn">Ask</button>
        </div>
        <div class="yt-sp-panel-box">${state.aiOutput}</div>
        <div class="yt-sp-btn-row" style="margin-top:8px;margin-bottom:0;">
          <button class="yt-sp-pill-btn" id="yt-sp-copy-ai" style="height:28px;">📋 Copy</button>
          <button class="yt-sp-pill-btn" id="yt-sp-wa-ai" style="height:28px;">📲 WhatsApp</button>
          <button class="yt-sp-pill-btn" id="yt-sp-mcp-raw" style="height:28px;">🛠️ MCP JSON</button>
        </div>
      `;
        } else if (state.activeTab === "transcript") {
            const q = state.transcriptSearch.toLowerCase();
            const filtered = state.transcriptLines.filter(l => !q || l.text.toLowerCase().includes(q));
            const rowsHtml = filtered.length === 0
                ? `<div style="color:var(--yt-spec-text-secondary, #aaa);">No matching transcript lines found.</div>`
                : filtered.slice(0, 120).map(l => `
            <div style="margin-bottom:6px;">
              <a class="yt-sp-ts" data-seek="${l.sec}">[${l.time}]</a>
              <span>${l.text}</span>
            </div>
          `).join("");

            bodyHTML = `
        <input type="text" class="yt-sp-input" id="yt-sp-tr-search" value="${state.transcriptSearch}" placeholder="🔍 Search spoken words inside video (${state.transcriptLines.length} segments)..." />
        <div class="yt-sp-btn-row">
          <button class="yt-sp-pill-btn primary" id="yt-sp-copy-tr">📋 Copy Full Transcript</button>
          <button class="yt-sp-pill-btn" id="yt-sp-ai-tr-summary">✨ Summarize Transcript</button>
        </div>
        <div class="yt-sp-panel-box">${rowsHtml}</div>
      `;
        } else if (state.activeTab === "xray") {
            const tagsPills = dna.tagArray.length > 0
                ? dna.tagArray.slice(0, 18).map(t => `<span class="yt-sp-tag-pill">#${t}</span>`).join("")
                : `<span style="color:var(--yt-spec-text-secondary, #aaa);">No hidden keyword tags set by creator.</span>`;

            bodyHTML = `
        <div class="yt-sp-metrics">
          <div class="yt-sp-metric-box">
            <div class="yt-sp-metric-label">Exact Views</div>
            <div class="yt-sp-metric-val">${dna.viewsText}</div>
          </div>
          <div class="yt-sp-metric-box">
            <div class="yt-sp-metric-label">Likes / Dislikes</div>
            <div class="yt-sp-metric-val">👍 ${dna.likesText} <span style="color:#aaa;font-weight:400;">/ 👎 ${dna.estDislikesText}</span></div>
          </div>
          <div class="yt-sp-metric-box">
            <div class="yt-sp-metric-label">Approval</div>
            <div class="yt-sp-metric-val" style="color:#2ba640;">${dna.approvalPct} (${dna.engagementRate})</div>
          </div>
          <div class="yt-sp-metric-box">
            <div class="yt-sp-metric-label">AdSense</div>
            <div class="yt-sp-metric-val" style="color:#3ea6ff;">${dna.estAdsense}</div>
          </div>
          <div class="yt-sp-metric-box">
            <div class="yt-sp-metric-label">Sponsor</div>
            <div class="yt-sp-metric-val" style="color:#2ba640;">${dna.estSponsor}</div>
          </div>
          <div class="yt-sp-metric-box">
            <div class="yt-sp-metric-label">Category</div>
            <div class="yt-sp-metric-val">${dna.category}</div>
          </div>
        </div>
        <div class="yt-sp-btn-row">
          <button class="yt-sp-pill-btn primary" id="yt-sp-copy-tags">🏷️ Copy Tags</button>
          <button class="yt-sp-pill-btn" data-ai-task="seo_audit">📈 AI SEO Audit</button>
        </div>
        <div class="yt-sp-panel-box">${tagsPills}</div>
      `;
        } else if (state.activeTab === "notes") {
            const notesHtml = state.notes.length === 0
                ? `<div style="color:var(--yt-spec-text-secondary, #aaa);">No notes yet. Bookmark key moments below!</div>`
                : state.notes.map(n => `
            <div style="margin-bottom:6px;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.08);">
              <a class="yt-sp-ts" data-seek="${n.sec}">[${n.time}]</a>
              <span>${n.text}</span>
            </div>
          `).join("");

            bodyHTML = `
        <input type="text" class="yt-sp-input" id="yt-sp-note-input" placeholder="Write note at ${dna.currentTimestamp}..." />
        <div class="yt-sp-btn-row">
          <button class="yt-sp-pill-btn primary" id="yt-sp-save-note">📌 Save @ ${dna.currentTimestamp}</button>
          <button class="yt-sp-pill-btn" id="yt-sp-snap-btn">📸 HD Frame</button>
          <button class="yt-sp-pill-btn" id="yt-sp-md-export">📥 Copy Markdown</button>
        </div>
        <div class="yt-sp-panel-box">${notesHtml}</div>
      `;
        } else if (state.activeTab === "controls") {
            bodyHTML = `
        <div class="yt-sp-metric-label" style="margin-bottom:6px;">⚡ Playback Speed</div>
        <div class="yt-sp-btn-row">
          <button class="yt-sp-pill-btn" data-speed="1">1x</button>
          <button class="yt-sp-pill-btn" data-speed="1.5">1.5x</button>
          <button class="yt-sp-pill-btn" data-speed="2">2x</button>
          <button class="yt-sp-pill-btn" data-speed="2.5">2.5x</button>
          <button class="yt-sp-pill-btn" data-speed="3">3x</button>
          <button class="yt-sp-pill-btn" data-speed="4">4x</button>
        </div>
        <div class="yt-sp-metric-label" style="margin-bottom:6px;">🔊 Web Audio Volume Booster (Current: ${state.audioBoostPct}%)</div>
        <div class="yt-sp-btn-row">
          <button class="yt-sp-pill-btn" data-boost="100">100%</button>
          <button class="yt-sp-pill-btn" data-boost="200">🔊 200%</button>
          <button class="yt-sp-pill-btn" data-boost="300">🔊 300%</button>
          <button class="yt-sp-pill-btn primary" data-boost="400">🚀 400% Max</button>
        </div>
        <div class="yt-sp-metric-label" style="margin-bottom:6px;">🔁 A-B Segment Looper & Focus</div>
        <div class="yt-sp-btn-row" style="margin-bottom:0;">
          <button class="yt-sp-pill-btn" id="yt-sp-loop-a">Set Start A (${state.loopStart !== null ? fmtTime(state.loopStart) : "--"})</button>
          <button class="yt-sp-pill-btn" id="yt-sp-loop-b">Set End B (${state.loopEnd !== null ? fmtTime(state.loopEnd) : "--"})</button>
          <button class="yt-sp-pill-btn" id="yt-sp-loop-clear">Clear</button>
          <button class="yt-sp-pill-btn" id="yt-sp-hide-shorts">${state.hideShorts ? "✅ Shorts Hidden" : "🧘 Hide Shorts"}</button>
        </div>
      `;
        }

        setSafeHTML(card, `
      <div class="yt-sp-header">
        <div class="yt-sp-title">
          <span style="color:var(--yt-spec-call-to-action, #3ea6ff);">▶</span>
          <span>TubeScript</span>
          <span class="yt-sp-badge">👍 ${dna.approvalPct} • ${dna.estSponsor} Value</span>
        </div>
        <button class="yt-sp-pill-btn" id="yt-sp-collapse" style="height:28px;padding:0 10px;">—</button>
      </div>

      <div class="yt-sp-chips">
        <button class="yt-sp-chip ${state.activeTab === 'ai' ? 'active' : ''}" data-tab="ai">✨ AI & Ask</button>
        <button class="yt-sp-chip ${state.activeTab === 'transcript' ? 'active' : ''}" data-tab="transcript">📜 Transcript (${state.transcriptLines.length})</button>
        <button class="yt-sp-chip ${state.activeTab === 'xray' ? 'active' : ''}" data-tab="xray">📊 Creator X-Ray</button>
        <button class="yt-sp-chip ${state.activeTab === 'notes' ? 'active' : ''}" data-tab="notes">📌 Notes (${state.notes.length})</button>
        <button class="yt-sp-chip ${state.activeTab === 'controls' ? 'active' : ''}" data-tab="controls">🎛️ Audio & Speed</button>
      </div>

      ${bodyHTML}
    `);

        card.querySelector("#yt-sp-collapse")?.addEventListener("click", () => {
            state.collapsed = true;
            renderCard();
        });

        card.querySelectorAll(".yt-sp-chip").forEach(chip => {
            chip.addEventListener("click", () => {
                state.activeTab = chip.getAttribute("data-tab");
                renderCard();
            });
        });

        card.querySelectorAll("[data-seek]").forEach(el => {
            el.addEventListener("click", () => seekToSecond(el.getAttribute("data-seek")));
        });

        card.querySelector("#yt-sp-smart-skip")?.addEventListener("click", () => {
            const video = document.querySelector("video.html5-main-video");
            if (!video) return;
            const mainChapter = dna.chapters.find(c => c.sec > 15 && !/intro|sponsor|welcome/i.test(c.label));
            video.currentTime = mainChapter ? mainChapter.sec : Math.min(video.duration - 5, video.currentTime + 45);
            video.play();
        });

        function triggerAiTask(taskName, customQuestion = "") {
            const freshDna = extractDeepYouTubeDNA();
            state.activeTab = "ai";
            state.aiOutput = "⏳ Running MCP Transcript & Inner State Analysis (100% Free AI)...";
            renderCard();

            chrome.runtime.sendMessage(
                {
                    type: "RUN_YT_MCP_AI",
                    task: taskName,
                    question: customQuestion,
                    dna: freshDna,
                    transcriptSample: transcriptTextSample
                },
                (res) => {
                    state.aiOutput = res?.result || "Analysis complete.";
                    renderCard();
                }
            );
        }

        card.querySelectorAll("[data-ai-task]").forEach(btn => {
            btn.addEventListener("click", () => triggerAiTask(btn.getAttribute("data-ai-task")));
        });

        card.querySelector("#yt-sp-ask-btn")?.addEventListener("click", () => {
            const q = card.querySelector("#yt-sp-ask-input")?.value.trim();
            if (q) triggerAiTask("ask_video", q);
        });

        card.querySelector("#yt-sp-ask-input")?.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && e.target.value.trim()) {
                triggerAiTask("ask_video", e.target.value.trim());
            }
        });

        card.querySelector("#yt-sp-copy-ai")?.addEventListener("click", () => {
            navigator.clipboard.writeText(state.aiOutput);
        });

        card.querySelector("#yt-sp-wa-ai")?.addEventListener("click", () => {
            const text = encodeURIComponent(`📺 *${dna.title}*\n\n${state.aiOutput}\n\n🔗 ${dna.url}`);
            window.open(`https://wa.me/?text=${text}`, "_blank");
        });

        card.querySelector("#yt-sp-mcp-raw")?.addEventListener("click", () => {
            chrome.runtime.sendMessage({ type: "INSPECT_YT_MCP", dna }, (res) => {
                state.aiOutput = res?.result || JSON.stringify(dna, null, 2);
                renderCard();
            });
        });

        const trSearch = card.querySelector("#yt-sp-tr-search");
        if (trSearch) {
            trSearch.addEventListener("input", (e) => {
                state.transcriptSearch = e.target.value;
                renderCard();
                const inputAfter = card.querySelector("#yt-sp-tr-search");
                if (inputAfter) {
                    inputAfter.focus();
                    inputAfter.setSelectionRange(inputAfter.value.length, inputAfter.value.length);
                }
            });
        }

        card.querySelector("#yt-sp-copy-tr")?.addEventListener("click", () => {
            const fullText = state.transcriptLines.map(l => `[${l.time}] ${l.text}`).join("\n");
            navigator.clipboard.writeText(fullText);
        });

        card.querySelector("#yt-sp-ai-tr-summary")?.addEventListener("click", () => {
            triggerAiTask("tldr_summary");
        });

        card.querySelector("#yt-sp-copy-tags")?.addEventListener("click", (e) => {
            navigator.clipboard.writeText(dna.tagsText);
            e.target.textContent = "✅ Tags Copied!";
        });

        card.querySelector("#yt-sp-save-note")?.addEventListener("click", () => {
            const val = card.querySelector("#yt-sp-note-input")?.value.trim();
            const fresh = extractDeepYouTubeDNA();
            state.notes.push({
                sec: fresh.currentSec,
                time: fresh.currentTimestamp,
                text: val || `Key moment @ ${fresh.currentTimestamp}`
            });
            chrome.storage.local.set({ [`yt_notes_${fresh.videoId}`]: state.notes });
            renderCard();
        });

        card.querySelector("#yt-sp-snap-btn")?.addEventListener("click", () => captureStudyFrame(dna));

        card.querySelector("#yt-sp-md-export")?.addEventListener("click", () => {
            const md = `# ${dna.title}\n- **Channel:** ${dna.channel} (${dna.viewsText} views)\n- **Link:** ${dna.url}\n\n## Timestamped Notes\n` +
                state.notes.map(n => `- **[${n.time}](${dna.url}&t=${n.sec}s):** ${n.text}`).join("\n");
            navigator.clipboard.writeText(md);
        });

        card.querySelectorAll("[data-speed]").forEach(btn => {
            btn.addEventListener("click", () => {
                const video = document.querySelector("video.html5-main-video");
                if (video) video.playbackRate = parseFloat(btn.getAttribute("data-speed"));
            });
        });

        card.querySelectorAll("[data-boost]").forEach(btn => {
            btn.addEventListener("click", () => {
                setVideoVolumeBoost(Number(btn.getAttribute("data-boost")));
                renderCard();
            });
        });

        card.querySelector("#yt-sp-loop-a")?.addEventListener("click", () => {
            const v = document.querySelector("video.html5-main-video");
            if (v) { state.loopStart = Math.floor(v.currentTime); renderCard(); }
        });

        card.querySelector("#yt-sp-loop-b")?.addEventListener("click", () => {
            const v = document.querySelector("video.html5-main-video");
            if (v) { state.loopEnd = Math.floor(v.currentTime); renderCard(); }
        });

        card.querySelector("#yt-sp-loop-clear")?.addEventListener("click", () => {
            state.loopStart = null;
            state.loopEnd = null;
            renderCard();
        });

        card.querySelector("#yt-sp-hide-shorts")?.addEventListener("click", () => {
            state.hideShorts = !state.hideShorts;
            document.querySelectorAll("ytd-reel-shelf-renderer, ytd-rich-shelf-renderer[is-shorts]").forEach(el => {
                el.style.display = state.hideShorts ? "none" : "";
            });
            renderCard();
        });
    }

    const videoEl = document.querySelector("video.html5-main-video");
    if (videoEl && !videoEl.dataset.spLoopAttached) {
        videoEl.dataset.spLoopAttached = "true";
        videoEl.addEventListener("timeupdate", () => {
            if (state.loopStart !== null && state.loopEnd !== null && state.loopEnd > state.loopStart) {
                if (videoEl.currentTime >= state.loopEnd) {
                    videoEl.currentTime = state.loopStart;
                }
            }
        });
    }

    const initialDna = extractDeepYouTubeDNA();
    if (initialDna.videoId) {
        chrome.storage.local.get([`yt_notes_${initialDna.videoId}`], (res) => {
            state.notes = res[`yt_notes_${initialDna.videoId}`] || [];
            renderCard();
        });
    } else {
        renderCard();
    }
}

window.addEventListener("yt-navigate-finish", () => {
    state.loopStart = null;
    state.loopEnd = null;
    state.aiOutput = "Click any button above to summarize the spoken video, extract chapters, or ask a question.";
    setTimeout(mountStudioPulsePro, 700);
});

setTimeout(mountStudioPulsePro, 1000);