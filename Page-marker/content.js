(() => {
  if (window.__PAGE_MARKER_INSTANCE__) {
    window.__PAGE_MARKER_INSTANCE__.toggle();
    return;
  }

  const DEFAULT_SETTINGS = {
    defaultColor: "#ef4444",
    defaultSize: 4,
    defaultTool: "",
    enableShortcuts: true
  };

  const PRESET_COLORS = [
    "#ef4444",
    "#f97316",
    "#eab308",
    "#22c55e",
    "#3b82f6",
    "#a855f7",
    "#111827",
    "#ffffff"
  ];

  const PRESET_EMOJIS = [
    "👍", "👎", "❤️", "🔥", "⭐", "✅", "❌", "⚠️",
    "💡", "🎯", "👀", "📌", "🚀", "💯", "😂", "🤔"
  ];

  const ICONS = {
    grip: `<svg viewBox="0 0 16 16" fill="currentColor"><circle cx="5" cy="4" r="1.2"/><circle cx="11" cy="4" r="1.2"/><circle cx="5" cy="8" r="1.2"/><circle cx="11" cy="8" r="1.2"/><circle cx="5" cy="12" r="1.2"/><circle cx="11" cy="12" r="1.2"/></svg>`,
    pointer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3l14 9-6 1.5L9.5 20z"/></svg>`,
    marker: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    highlighter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>`,
    line: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="5" y1="19" x2="19" y2="5"/></svg>`,
    rect: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="1.5"/></svg>`,
    circle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="19" x2="19" y2="5"/><polyline points="9 5 19 5 19 15"/></svg>`,
    text: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`,
    eraser: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>`,
    undo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>`,
    redo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"/></svg>`,
    clear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    save: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    emoji: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`,
    callout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10.5 9.5L12 8v8"/></svg>`,
    fill: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z"/><path d="m5 2 5 5"/><path d="M2 13h15"/><path d="M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z"/></svg>`,
    diamond: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12 3 21 12 12 21 3 12"/></svg>`,
    dashedArrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="19" x2="18" y2="6" stroke-dasharray="3 3"/><polyline points="10 5 19 5 19 14"/></svg>`,
    sticky: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10l6-6V5a2 2 0 0 0-2-2Z"/><path d="M15 21v-6h6"/></svg>`,
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>`,
    crop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    minimize: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
  };

  class PageMarker {
    constructor() {
      this.active = false;
      this.settings = { ...DEFAULT_SETTINGS };
      this.tool = DEFAULT_SETTINGS.defaultTool;
      this.color = DEFAULT_SETTINGS.defaultColor;
      this.size = DEFAULT_SETTINGS.defaultSize;
      this.selectedEmoji = PRESET_EMOJIS[0];
      this.fillShapes = false;
      this.snapToGrid = false;
      this.darkMode = false;
      this.toolbarScale = 1;
      this.calloutCounter = 1;
      this.minimized = false;

      this.items = [];
      this.undoStack = [];
      this.redoStack = [];

      this.isDrawing = false;
      this.isErasing = false;
      this.isMovingItem = false;
      this.isResizingItem = false;
      this.selectedIndex = -1;
      this.dragStartPt = null;
      this.dragOriginalItem = null;
      this.dragOriginalBounds = null;
      this.currentItem = null;
      this.activeTextEditor = null;
      this.rafPending = false;

      this.canvas = null;
      this.ctx = null;
      this.host = null;
      this.shadow = null;
      this.toolbar = null;

      this.bindHandlers();
      this.loadSettings().then(() => {
        this.initDOM();
        this.show();
      });
    }

    bindHandlers() {
      this.onPointerDown = this.handlePointerDown.bind(this);
      this.onPointerMove = this.handlePointerMove.bind(this);
      this.onPointerUp = this.handlePointerUp.bind(this);
      this.onKeyDown = this.handleKeyDown.bind(this);
      this.onScrollOrResize = this.scheduleRender.bind(this);
    }

    async loadSettings() {
      try {
        let stored;
        try {
          stored = await chrome.storage.sync.get(DEFAULT_SETTINGS);
        } catch {
          stored = await chrome.storage.local.get(DEFAULT_SETTINGS);
        }
        this.settings = { ...DEFAULT_SETTINGS, ...stored };
        this.color = this.settings.defaultColor;
        this.size = Number(this.settings.defaultSize) || DEFAULT_SETTINGS.defaultSize;
        this.tool = null;
      } catch {
        // Fallback to defaults if storage is unavailable
      }

      chrome.storage.onChanged?.addListener((changes, area) => {
        if (area !== "sync" && area !== "local") return;
        for (const [key, { newValue }] of Object.entries(changes)) {
          if (key in DEFAULT_SETTINGS) this.settings[key] = newValue;
        }
      });
    }

    initDOM() {
      this.canvas = document.createElement("canvas");
      this.canvas.id = "page-marker-canvas";
      Object.assign(this.canvas.style, {
        position: "fixed",
        inset: "0",
        width: "100vw",
        height: "100vh",
        zIndex: "2147483645",
        pointerEvents: "auto",
        touchAction: "none",
        display: "none"
      });
      this.ctx = this.canvas.getContext("2d");

      this.host = document.createElement("div");
      this.host.id = "page-marker-host";
      Object.assign(this.host.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "0",
        height: "0",
        zIndex: "2147483647",
        display: "none"
      });

      this.shadow = this.host.attachShadow({ mode: "open" });
      this.shadow.innerHTML = this.buildToolbarHTML();
      this.toolbar = this.shadow.getElementById("pm-toolbar");
      this.textLayer = this.shadow.getElementById("pm-text-layer");

      document.documentElement.appendChild(this.canvas);
      document.documentElement.appendChild(this.host);

      this.setupToolbarEvents();
      this.resizeCanvas();
      this.setTool(this.tool);
    }

    buildToolbarHTML() {
      const swatchHtml = PRESET_COLORS.map(
        (c) =>
          `<button class="pm-swatch" data-color="${c}" title="${c}" style="background:${c};${
            c === "#ffffff" ? "border-color:#cbd5e1;" : ""
          }"></button>`
      ).join("");

      return `
        <style>
          * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
          #pm-toolbar {
            position: fixed;
            top: 16px;
            right: 16px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            padding: 12px;
            background: #1e293b;
            color: #f8fafc;
            border: 1px solid rgba(255,255,255,0.12);
            border-radius: 14px;
            box-shadow: 0 14px 36px rgba(0,0,0,0.4);
            user-select: none;
            width: 274px;
            z-index: 2147483647;
          }
          .pm-resize-handle {
            position: absolute;
            width: 12px;
            height: 12px;
            opacity: 0.55;
            z-index: 2;
          }
          .pm-resize-handle:hover { opacity: 1; border-color: #38bdf8 !important; }
          .pm-resize-nw { top: 3px; left: 3px; cursor: nwse-resize; border-top: 2px solid #94a3b8; border-left: 2px solid #94a3b8; border-top-left-radius: 5px; }
          .pm-resize-ne { top: 3px; right: 3px; cursor: nesw-resize; border-top: 2px solid #94a3b8; border-right: 2px solid #94a3b8; border-top-right-radius: 5px; }
          .pm-resize-sw { bottom: 3px; left: 3px; cursor: nesw-resize; border-bottom: 2px solid #94a3b8; border-left: 2px solid #94a3b8; border-bottom-left-radius: 5px; }
          .pm-resize-se { bottom: 3px; right: 3px; cursor: nwse-resize; border-bottom: 2px solid #94a3b8; border-right: 2px solid #94a3b8; border-bottom-right-radius: 5px; }
          .pm-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-bottom: 8px;
            margin-bottom: 2px;
            border-bottom: 1px solid rgba(255,255,255,0.1);
          }
          .pm-drag {
            display: flex;
            align-items: center;
            gap: 7px;
            cursor: grab;
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 0.02em;
            color: #cbd5e1;
            flex: 1;
          }
          .pm-drag:active { cursor: grabbing; }
          .pm-drag svg { width: 14px; height: 14px; opacity: 0.7; }
          .pm-header-actions { display: flex; gap: 6px; }
          .pm-grid {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 6px;
          }
          .pm-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            height: 34px;
            border: 1px solid transparent;
            border-radius: 8px;
            background: rgba(255,255,255,0.06);
            color: #e2e8f0;
            cursor: pointer;
            transition: background 0.15s, border-color 0.15s, transform 0.1s;
            padding: 0;
          }
          .pm-btn svg { width: 17px; height: 17px; }
          .pm-btn:hover { background: rgba(255,255,255,0.14); }
          .pm-btn:active { transform: scale(0.95); }
          .pm-btn.active {
            background: #ef4444;
            color: #ffffff;
            border-color: rgba(255,255,255,0.3);
          }
          .pm-btn:disabled {
            opacity: 0.35;
            cursor: not-allowed;
          }
          .pm-btn.sm { height: 26px; width: 26px; border-radius: 6px; }
          .pm-btn.sm svg { width: 14px; height: 14px; }
          .pm-section {
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding-top: 8px;
            margin-top: 2px;
            border-top: 1px solid rgba(255,255,255,0.08);
          }
          .pm-colors {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 4px;
          }
          .pm-swatch {
            width: 19px;
            height: 19px;
            border-radius: 50%;
            border: 2px solid transparent;
            cursor: pointer;
            padding: 0;
            transition: transform 0.12s;
          }
          .pm-swatch:hover { transform: scale(1.15); }
          .pm-swatch.active {
            border-color: #ffffff;
            box-shadow: 0 0 0 2px #ef4444;
          }
          .pm-color-input {
            width: 22px;
            height: 22px;
            border: none;
            border-radius: 50%;
            padding: 0;
            background: transparent;
            cursor: pointer;
          }
          .pm-size-row {
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .pm-size-slider {
            flex: 1;
            accent-color: #ef4444;
            cursor: pointer;
          }
          .pm-size-preview {
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .pm-size-dot {
            border-radius: 50%;
            background: currentColor;
          }
          .pm-size-val {
            font-size: 11px;
            color: #94a3b8;
            width: 26px;
            text-align: right;
          }
          .pm-actions {
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 6px;
            padding-top: 8px;
            margin-top: 2px;
            border-top: 1px solid rgba(255,255,255,0.08);
          }
          .pm-emoji-popover {
            display: none;
            grid-template-columns: repeat(8, 1fr);
            gap: 3px;
            padding: 6px;
            background: #0f172a;
            border: 1px solid rgba(255,255,255,0.12);
            border-radius: 8px;
          }
          .pm-emoji-popover.open { display: grid; }
          .pm-emoji-item {
            background: transparent;
            border: 1px solid transparent;
            border-radius: 6px;
            font-size: 16px;
            line-height: 1;
            padding: 4px 0;
            cursor: pointer;
          }
          .pm-emoji-item:hover { background: rgba(255,255,255,0.12); }
          .pm-emoji-item.active {
            background: rgba(239,68,68,0.28);
            border-color: #ef4444;
          }
          .pm-body.hidden { display: none; }
          .pm-tabs {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 4px;
            background: rgba(255,255,255,0.05);
            padding: 3px;
            border-radius: 8px;
          }
          .pm-tab-btn {
            border: none;
            background: transparent;
            color: #94a3b8;
            font-size: 11px;
            font-weight: 600;
            padding: 5px 4px;
            border-radius: 6px;
            cursor: pointer;
          }
          .pm-tab-btn.active {
            background: #ef4444;
            color: #ffffff;
          }
          .pm-tab-panel { display: none; flex-direction: column; gap: 10px; margin-top: 4px; }
          .pm-tab-panel.active { display: flex; }
          .pm-meet-badge {
            display: none;
            font-size: 10px;
            font-weight: 700;
            background: rgba(239,68,68,0.2);
            color: #fca5a5;
            border: 1px solid rgba(239,68,68,0.45);
            padding: 1px 6px;
            border-radius: 999px;
            margin-right: 4px;
          }
          .pm-meet-badge.active { display: inline-block; }
          .pm-meet-timer-box {
            background: #0f172a;
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 8px;
            padding: 10px;
            text-align: center;
          }
          .pm-meet-platform {
            font-size: 11px;
            color: #94a3b8;
            margin-bottom: 2px;
          }
          .pm-meet-clock {
            font-size: 24px;
            font-weight: 700;
            font-variant-numeric: tabular-nums;
            letter-spacing: 0.04em;
            color: #f8fafc;
            margin-bottom: 8px;
          }
          .pm-meet-controls {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 5px;
          }
          .pm-pill-btn {
            border: none;
            border-radius: 6px;
            padding: 6px 4px;
            font-size: 11px;
            font-weight: 600;
            cursor: pointer;
            background: rgba(255,255,255,0.1);
            color: #f8fafc;
          }
          .pm-pill-btn:hover { background: rgba(255,255,255,0.18); }
          .pm-pill-btn.primary { background: #22c55e; color: #052e16; }
          .pm-pill-btn.danger { background: #ef4444; color: #fff; }
          .pm-pill-btn.rec { background: #dc2626; color: #fff; animation: pm-pulse 1.2s infinite; }
          @keyframes pm-pulse { 0%,100%{opacity:1;} 50%{opacity:0.65;} }
          .pm-notes-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 11px;
            color: #cbd5e1;
          }
          .pm-notes-area {
            width: 100%;
            min-height: 68px;
            background: #0f172a;
            border: 1px solid rgba(255,255,255,0.14);
            border-radius: 7px;
            color: #f8fafc;
            font-size: 12px;
            padding: 6px 8px;
            resize: vertical;
            outline: none;
          }
          .pm-history-list {
            display: flex;
            flex-direction: column;
            gap: 5px;
            max-height: 125px;
            overflow-y: auto;
          }
          .pm-history-item {
            background: #0f172a;
            border: 1px solid rgba(255,255,255,0.08);
            border-radius: 6px;
            padding: 6px 8px;
            font-size: 11px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 6px;
          }
          .pm-history-meta { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .pm-history-meta strong { color: #f8fafc; display: block; }
          .pm-history-meta span { color: #94a3b8; font-size: 10px; }
          .pm-history-btns { display: flex; gap: 3px; flex-shrink: 0; }
          .pm-footer-credit {
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding-top: 8px;
            margin-top: 2px;
            border-top: 1px solid rgba(255,255,255,0.08);
            font-size: 10px;
            color: #94a3b8;
          }
          .pm-footer-credit strong { color: #e2e8f0; }
          #pm-toast {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%) translateY(12px);
            background: #0f172a;
            color: #f8fafc;
            border: 1px solid rgba(255,255,255,0.16);
            padding: 8px 14px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 500;
            box-shadow: 0 8px 24px rgba(0,0,0,0.35);
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.18s, transform 0.18s;
            z-index: 2147483647;
          }
          #pm-toast.show {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
          #pm-text-layer {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 2147483646;
          }
          .pm-text-input {
            position: fixed;
            pointer-events: auto;
            background: rgba(255,255,255,0.92);
            border: 2px dashed #3b82f6;
            border-radius: 4px;
            padding: 4px 6px;
            outline: none;
            min-width: 120px;
            min-height: 30px;
            resize: both;
            font-weight: 600;
            line-height: 1.25;
            box-shadow: 0 4px 12px rgba(0,0,0,0.18);
          }
        </style>
        <div id="pm-text-layer"></div>
        <div id="pm-toast"></div>
        <div id="pm-toolbar" role="toolbar" aria-label="Page Marker Tools">
          <div class="pm-header">
            <div class="pm-drag" id="pm-drag-handle" title="Drag toolbar">
              ${ICONS.grip}
              <span>Page Marker</span>
            </div>
            <span class="pm-meet-badge" id="pm-meet-badge">00:00</span>
            <div class="pm-header-actions">
              <button class="pm-btn sm" id="pm-dark-btn" title="Page Dark Mode (Shift+Z)">${ICONS.moon}</button>
              <button class="pm-btn sm" id="pm-min-btn" title="Minimize / Expand">${ICONS.minimize}</button>
              <button class="pm-btn sm" id="pm-options-btn" title="Options">${ICONS.settings}</button>
              <button class="pm-btn sm" id="pm-close-btn" title="Exit (Esc)">${ICONS.close}</button>
            </div>
          </div>

          <div class="pm-body" id="pm-body">
            <div class="pm-tabs">
              <button class="pm-tab-btn active" data-pm-tab="draw">Draw</button>
              <button class="pm-tab-btn" data-pm-tab="meet">Meet</button>
              <button class="pm-tab-btn" data-pm-tab="games">Games</button>
            </div>

            <div class="pm-tab-panel active" id="pm-panel-draw">
            <div class="pm-grid">
              <button class="pm-btn" data-tool="pointer" title="Pointer / Move (Shift+P)">${ICONS.pointer}</button>
              <button class="pm-btn" data-tool="marker" title="Marker (Shift+D)">${ICONS.marker}</button>
              <button class="pm-btn" data-tool="highlighter" title="Highlighter (Shift+H)">${ICONS.highlighter}</button>
              <button class="pm-btn" data-tool="eraser" title="Eraser (Shift+E)">${ICONS.eraser}</button>
              <button class="pm-btn" data-tool="text" title="Text (Shift+T)">${ICONS.text}</button>
              <button class="pm-btn" data-tool="line" title="Straight Line (Shift+L)">${ICONS.line}</button>
              <button class="pm-btn" data-tool="rect" title="Rectangle (Shift+B)">${ICONS.rect}</button>
              <button class="pm-btn" data-tool="circle" title="Circle (Shift+C)">${ICONS.circle}</button>
              <button class="pm-btn" data-tool="arrow" title="Arrow (Shift+A)">${ICONS.arrow}</button>
              <button class="pm-btn" data-tool="dashedArrow" title="UML Dashed Arrow (Shift+V)">${ICONS.dashedArrow}</button>
              <button class="pm-btn" data-tool="diamond" title="UML Diamond / Decision (Shift+Q)">${ICONS.diamond}</button>
              <button class="pm-btn" data-tool="sticky" title="Sticky Note (Shift+Y)">${ICONS.sticky}</button>
              <button class="pm-btn" data-tool="callout" title="Numbered Callout (Shift+N)">${ICONS.callout}</button>
              <button class="pm-btn" data-tool="emoji" title="Emoji Stamp (Shift+J)">${ICONS.emoji}</button>
              <button class="pm-btn" id="pm-fill-btn" title="Toggle Shape Fill">${ICONS.fill}</button>
              <button class="pm-btn" id="pm-snap-btn" title="Toggle Grid & Snap (Shift+G)">${ICONS.grid}</button>
            </div>

            <div class="pm-emoji-popover" id="pm-emoji-popover">
              ${PRESET_EMOJIS.map(
                (em) => `<button class="pm-emoji-item" data-emoji="${em}" title="${em}">${em}</button>`
              ).join("")}
            </div>

            <div class="pm-section">
              <div class="pm-colors">
                ${swatchHtml}
                <input type="color" id="pm-color-picker" class="pm-color-input" title="Custom color" value="${this.color}" />
              </div>
              <div class="pm-size-row">
                <div class="pm-size-preview"><div class="pm-size-dot" id="pm-size-dot"></div></div>
                <input type="range" id="pm-size-slider" class="pm-size-slider" min="1" max="32" value="${this.size}" title="Brush / Font / Stamp Size" />
                <span class="pm-size-val" id="pm-size-val">${this.size}px</span>
              </div>
            </div>

            <div class="pm-actions">
              <button class="pm-btn" id="pm-undo-btn" title="Undo (Shift+U / Ctrl+Z)">${ICONS.undo}</button>
              <button class="pm-btn" id="pm-redo-btn" title="Redo (Shift+R / Ctrl+Y)">${ICONS.redo}</button>
              <button class="pm-btn" id="pm-clear-btn" title="Clear All (Shift+X)">${ICONS.clear}</button>
              <button class="pm-btn" data-tool="cropSnap" title="Region Snap / Crop (Shift+W)">${ICONS.crop}</button>
              <button class="pm-btn" id="pm-copy-btn" title="Copy Screenshot (Shift+K)">${ICONS.copy}</button>
              <button class="pm-btn" id="pm-save-btn" title="Download PNG (Shift+S)">${ICONS.save}</button>
            </div>
            </div>

            <div class="pm-tab-panel" id="pm-panel-meet">
              <div class="pm-meet-timer-box">
                <div class="pm-meet-platform" id="pm-meet-platform">Web Meeting</div>
                <div class="pm-meet-clock" id="pm-meet-clock">00:00</div>
                <div class="pm-meet-controls">
                  <button class="pm-pill-btn primary" id="pm-meet-start">Start</button>
                  <button class="pm-pill-btn" id="pm-meet-stop">Save</button>
                  <button class="pm-pill-btn" id="pm-meet-rec">REC</button>
                </div>
              </div>
              <div class="pm-notes-header">
                <span>Meeting Notes</span>
                <button class="pm-pill-btn" id="pm-meet-ts" style="padding:2px 7px;font-size:10px;">+ Timestamp</button>
              </div>
              <textarea class="pm-notes-area" id="pm-meet-notes" placeholder="Jot down action items or timestamps..."></textarea>
              <div class="pm-notes-header">
                <span>Recent Meetings</span>
                <button class="pm-pill-btn" id="pm-meet-export" style="padding:2px 7px;font-size:10px;">Export .md</button>
              </div>
              <div class="pm-history-list" id="pm-meet-history"></div>
            </div>

            <div class="pm-tab-panel" id="pm-panel-games">
              <div id="pm-games-root"></div>
            </div>

            <div class="pm-footer-credit">
              <span>&copy; 2026 <strong>ParrotRakhy</strong> &middot; Developer &amp; Founder</span>
            </div>
          </div>
          <div class="pm-resize-handle pm-resize-nw" data-corner="nw" title="Drag to resize extension"></div>
          <div class="pm-resize-handle pm-resize-ne" data-corner="ne" title="Drag to resize extension"></div>
          <div class="pm-resize-handle pm-resize-sw" data-corner="sw" title="Drag to resize extension"></div>
          <div class="pm-resize-handle pm-resize-se" data-corner="se" title="Drag to resize extension"></div>
        </div>
      `;
    }

    setupToolbarEvents() {
      // Tool selection
      this.shadow.querySelectorAll("[data-tool]").forEach((btn) => {
        btn.addEventListener("click", () => this.setTool(btn.dataset.tool));
      });

      // Color swatches
      this.shadow.querySelectorAll(".pm-swatch").forEach((swatch) => {
        swatch.addEventListener("click", () => this.setColor(swatch.dataset.color));
      });

      const colorPicker = this.shadow.getElementById("pm-color-picker");
      colorPicker.addEventListener("input", (e) => this.setColor(e.target.value));

      // Size slider
      const sizeSlider = this.shadow.getElementById("pm-size-slider");
      sizeSlider.addEventListener("input", (e) => this.setSize(Number(e.target.value)));

      // Actions
      this.shadow.getElementById("pm-undo-btn").addEventListener("click", () => this.undo());
      this.shadow.getElementById("pm-redo-btn").addEventListener("click", () => this.redo());
      this.shadow.getElementById("pm-clear-btn").addEventListener("click", () => this.clearAll());
      this.shadow.getElementById("pm-copy-btn").addEventListener("click", () => this.copyScreenshot());
      this.shadow.getElementById("pm-save-btn").addEventListener("click", () => this.saveScreenshot());
      this.shadow.getElementById("pm-close-btn").addEventListener("click", () => this.hide());
      this.shadow.getElementById("pm-options-btn").addEventListener("click", () => {
        chrome.runtime.sendMessage({ type: "PAGE_MARKER_OPEN_OPTIONS" });
      });

      // Extension UI 4-corner resize (min 75%, max 150%)
      this.loadToolbarScale();

      this.shadow.querySelectorAll("[data-corner]").forEach((handle) => {
        let resizing = false;
        let startX = 0;
        let startY = 0;
        let startScale = 1;
        const corner = handle.dataset.corner;
        const signX = corner.includes("w") ? -1 : 1;
        const signY = corner.includes("n") ? -1 : 1;

        handle.addEventListener("pointerdown", (e) => {
          e.stopPropagation();
          resizing = true;
          startX = e.clientX;
          startY = e.clientY;
          startScale = this.toolbarScale;
          handle.setPointerCapture(e.pointerId);
        });
        handle.addEventListener("pointermove", (e) => {
          if (!resizing) return;
          const delta = ((e.clientX - startX) * signX + (e.clientY - startY) * signY) / 2;
          this.applyToolbarScale(startScale + delta / 240, false);
        });
        handle.addEventListener("pointerup", (e) => {
          if (!resizing) return;
          resizing = false;
          if (handle.hasPointerCapture?.(e.pointerId)) {
            handle.releasePointerCapture(e.pointerId);
          }
          this.applyToolbarScale(this.toolbarScale, true);
        });
      });

      // Dark Mode toggle
      this.shadow.getElementById("pm-dark-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        this.togglePageDarkMode();
      });
      this.loadDarkMode();

      // Minimize toggle
      this.shadow.getElementById("pm-min-btn").addEventListener("click", () => {
        this.minimized = !this.minimized;
        this.shadow.getElementById("pm-body").classList.toggle("hidden", this.minimized);
      });

      // Fill toggle
      const fillBtn = this.shadow.getElementById("pm-fill-btn");
      fillBtn.addEventListener("click", () => {
        this.fillShapes = !this.fillShapes;
        fillBtn.classList.toggle("active", this.fillShapes);
      });

      // Grid / Snap toggle
      const snapBtn = this.shadow.getElementById("pm-snap-btn");
      snapBtn.addEventListener("click", () => {
        this.snapToGrid = !this.snapToGrid;
        snapBtn.classList.toggle("active", this.snapToGrid);
        this.render();
      });

      // Emoji picker
      this.shadow.querySelectorAll(".pm-emoji-item").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.emoji === this.selectedEmoji);
        btn.addEventListener("click", () => {
          this.selectedEmoji = btn.dataset.emoji;
          this.shadow.querySelectorAll(".pm-emoji-item").forEach((b) => {
            b.classList.toggle("active", b.dataset.emoji === this.selectedEmoji);
          });
          this.setTool("emoji");
          this.shadow.getElementById("pm-emoji-popover").classList.remove("open");
        });
      });

      // Dragging toolbar
      const dragHandle = this.shadow.getElementById("pm-drag-handle");
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let startLeft = 0;
      let startTop = 0;

      dragHandle.addEventListener("pointerdown", (e) => {
        dragging = true;
        const rect = this.toolbar.getBoundingClientRect();
        this.toolbar.style.right = "auto";
        this.toolbar.style.left = `${rect.left}px`;
        this.toolbar.style.top = `${rect.top}px`;
        startX = e.clientX;
        startY = e.clientY;
        startLeft = rect.left;
        startTop = rect.top;
        dragHandle.setPointerCapture(e.pointerId);
      });

      dragHandle.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const maxLeft = window.innerWidth - this.toolbar.offsetWidth - 8;
        const maxTop = window.innerHeight - this.toolbar.offsetHeight - 8;
        const nextLeft = Math.max(8, Math.min(maxLeft, startLeft + (e.clientX - startX)));
        const nextTop = Math.max(8, Math.min(maxTop, startTop + (e.clientY - startY)));
        this.toolbar.style.left = `${nextLeft}px`;
        this.toolbar.style.top = `${nextTop}px`;
      });

      dragHandle.addEventListener("pointerup", (e) => {
        if (!dragging) return;
        dragging = false;
        if (dragHandle.hasPointerCapture?.(e.pointerId)) {
          dragHandle.releasePointerCapture(e.pointerId);
        }
      });

      this.setColor(this.color);
      this.setSize(this.size);
      this.updateHistoryButtons();
      this.setupTabsAndModules();
    }

    async loadToolbarScale() {
      try {
        const res = await chrome.storage.local.get({ pm_toolbar_scale: 1 });
        this.applyToolbarScale(Number(res.pm_toolbar_scale) || 1, false);
      } catch {
        // Ignore storage errors
      }
    }

    async applyToolbarScale(scale, persist = true) {
      const clamped = Math.max(0.75, Math.min(1.5, Math.round(scale * 100) / 100));
      this.toolbarScale = clamped;
      if (this.toolbar) {
        this.toolbar.style.zoom = String(clamped);
      }
      if (persist) {
        try {
          await chrome.storage.local.set({ pm_toolbar_scale: clamped });
        } catch {
          // Ignore storage errors
        }
        this.showToast(`Extension size: ${Math.round(clamped * 100)}%`);
      }
    }

    ensureDarkModeStyle() {
      if (document.getElementById("page-marker-dark-style")) return;
      const style = document.createElement("style");
      style.id = "page-marker-dark-style";
      style.textContent = `
        html.pm-dark-html {
          background-color: #111827 !important;
        }
        body.pm-dark-mode {
          filter: invert(1) hue-rotate(180deg) !important;
          background-color: #ffffff !important;
          min-height: 100vh !important;
        }
        body.pm-dark-mode img,
        body.pm-dark-mode video,
        body.pm-dark-mode picture,
        body.pm-dark-mode iframe {
          filter: invert(1) hue-rotate(180deg) !important;
        }
      `;
      (document.head || document.documentElement).appendChild(style);
    }

    async loadDarkMode() {
      try {
        const res = await chrome.storage.local.get({ pm_dark_hosts: {} });
        const hosts = res.pm_dark_hosts || {};
        if (hosts[location.hostname]) {
          this.applyPageDarkMode(true, false);
        }
      } catch {
        // Ignore storage errors
      }
    }

    async applyPageDarkMode(enable, persist = true) {
      this.darkMode = Boolean(enable);
      this.ensureDarkModeStyle();
      document.documentElement.classList.toggle("pm-dark-html", this.darkMode);
      if (document.body) {
        document.body.classList.toggle("pm-dark-mode", this.darkMode);
      }
      const btn = this.shadow?.getElementById("pm-dark-btn");
      if (btn) btn.classList.toggle("active", this.darkMode);

      if (persist) {
        try {
          const res = await chrome.storage.local.get({ pm_dark_hosts: {} });
          const hosts = res.pm_dark_hosts || {};
          if (this.darkMode) hosts[location.hostname] = true;
          else delete hosts[location.hostname];
          await chrome.storage.local.set({ pm_dark_hosts: hosts });
        } catch {
          // Ignore storage errors
        }
        this.showToast(this.darkMode ? "Page Dark Mode enabled" : "Page Dark Mode disabled");
      }
    }

    togglePageDarkMode() {
      this.applyPageDarkMode(!this.darkMode, true);
    }

    setupTabsAndModules() {
      const tabBtns = this.shadow.querySelectorAll("[data-pm-tab]");
      const panels = {
        draw: this.shadow.getElementById("pm-panel-draw"),
        meet: this.shadow.getElementById("pm-panel-meet"),
        games: this.shadow.getElementById("pm-panel-games")
      };

      tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.pmTab;
          tabBtns.forEach((b) => b.classList.toggle("active", b === btn));
          Object.entries(panels).forEach(([k, el]) => el?.classList.toggle("active", k === target));
        });
      });

      // Mount Games module
      const gamesRoot = this.shadow.getElementById("pm-games-root");
      if (window.__PM_GAMES__ && gamesRoot) {
        this.gamesInstance = window.__PM_GAMES__.mountGames(gamesRoot, this.shadow);
      }

      // Mount Meeting module
      if (window.__PM_MEETING__) {
        const mgr = new window.__PM_MEETING__.MeetingManager();
        this.meetingManager = mgr;

        const platformEl = this.shadow.getElementById("pm-meet-platform");
        const clockEl = this.shadow.getElementById("pm-meet-clock");
        const badgeEl = this.shadow.getElementById("pm-meet-badge");
        const startBtn = this.shadow.getElementById("pm-meet-start");
        const stopBtn = this.shadow.getElementById("pm-meet-stop");
        const recBtn = this.shadow.getElementById("pm-meet-rec");
        const tsBtn = this.shadow.getElementById("pm-meet-ts");
        const notesEl = this.shadow.getElementById("pm-meet-notes");
        const historyEl = this.shadow.getElementById("pm-meet-history");
        const exportBtn = this.shadow.getElementById("pm-meet-export");

        const renderHistory = async () => {
          const list = await mgr.getHistory();
          if (!list.length) {
            historyEl.innerHTML = `<div style="color:#64748b;font-size:11px;text-align:center;padding:8px;">No saved meetings yet.</div>`;
            return;
          }
          historyEl.innerHTML = list
            .slice(0, 8)
            .map(
              (item) => `
            <div class="pm-history-item">
              <div class="pm-history-meta" title="${item.title}">
                <strong>${item.platform} (${item.durationFormatted})</strong>
                <span>${new Date(item.date).toLocaleString()}</span>
              </div>
              <div class="pm-history-btns">
                <button class="pm-pill-btn" data-copy-id="${item.id}" title="Copy summary">Copy</button>
                <button class="pm-pill-btn danger" data-del-id="${item.id}" title="Delete">×</button>
              </div>
            </div>`
            )
            .join("");

          historyEl.querySelectorAll("[data-copy-id]").forEach((b) => {
            b.addEventListener("click", async () => {
              const found = list.find((x) => x.id === Number(b.dataset.copyId));
              if (!found) return;
              const summary = `## ${found.platform} (${found.durationFormatted})\nDate: ${new Date(found.date).toLocaleString()}\nURL: ${found.url}\n\n${found.notes || "_No notes_"}`;
              await navigator.clipboard.writeText(summary);
              this.showToast("Meeting summary copied!");
            });
          });

          historyEl.querySelectorAll("[data-del-id]").forEach((b) => {
            b.addEventListener("click", async () => {
              await mgr.deleteHistoryItem(Number(b.dataset.delId));
              renderHistory();
            });
          });
        };

        const syncUI = (st) => {
          platformEl.textContent = st.platform;
          clockEl.textContent = st.formatted;
          badgeEl.textContent = st.isRecording ? `REC ${st.formatted}` : st.formatted;
          badgeEl.classList.toggle("active", st.running || st.isRecording);
          startBtn.textContent = st.running && !st.paused ? "Pause" : "Start";
          recBtn.textContent = st.isRecording ? "Stop REC" : "REC";
          recBtn.classList.toggle("rec", st.isRecording);
        };

        mgr.subscribe(syncUI);
        syncUI(mgr.getState());
        renderHistory();

        startBtn.addEventListener("click", () => {
          const st = mgr.getState();
          if (st.running && !st.paused) mgr.pause();
          else mgr.start();
        });

        stopBtn.addEventListener("click", async () => {
          const saved = await mgr.stopAndSave(notesEl.value);
          if (saved) {
            notesEl.value = "";
            this.showToast(`Saved ${saved.platform} (${saved.durationFormatted})`);
            renderHistory();
          } else {
            this.showToast("Start timer or add notes first.");
          }
        });

        recBtn.addEventListener("click", () => {
          mgr.toggleRecording((msg) => this.showToast(msg));
        });

        tsBtn.addEventListener("click", () => {
          const stamp = `[${mgr.getState().formatted}] `;
          notesEl.value += (notesEl.value && !notesEl.value.endsWith("\n") ? "\n" : "") + stamp;
          notesEl.focus();
        });

        exportBtn.addEventListener("click", async () => {
          const list = await mgr.getHistory();
          if (!list.length) {
            this.showToast("No meetings to export.");
            return;
          }
          const md = list
            .map(
              (m) =>
                `# ${m.platform} — ${m.durationFormatted}\n- **Date:** ${new Date(m.date).toLocaleString()}\n- **Page:** ${m.title} (${m.url})\n\n${m.notes || "_No notes_"}\n`
            )
            .join("\n---\n\n");
          const blob = new Blob([md], { type: "text/markdown" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `meeting-notes-${new Date().toISOString().slice(0, 10)}.md`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 5000);
          this.showToast("Exported meeting-notes.md!");
        });
      }
    }

    setTool(tool) {
      this.commitActiveText();
      const popover = this.shadow?.getElementById("pm-emoji-popover");
      if (popover) {
        if (tool === "emoji" && this.tool === "emoji") {
          popover.classList.toggle("open");
        } else {
          popover.classList.toggle("open", tool === "emoji");
        }
      }
      this.tool = tool || null;
      if (this.tool !== "pointer") {
        this.selectedIndex = -1;
      }
      this.shadow.querySelectorAll("[data-tool]").forEach((btn) => {
        btn.classList.toggle("active", Boolean(this.tool) && btn.dataset.tool === this.tool);
      });

      if (this.canvas) {
        if (!this.tool || this.tool === "pointer") {
          this.canvas.style.pointerEvents = "none";
          this.canvas.style.cursor = "default";
        } else {
          this.canvas.style.pointerEvents = "auto";
          this.canvas.style.cursor = this.tool === "text" || this.tool === "sticky" ? "text" : "crosshair";
        }
      }
    }

    setColor(color) {
      this.color = color;
      const picker = this.shadow.getElementById("pm-color-picker");
      if (picker) picker.value = color;
      this.shadow.querySelectorAll(".pm-swatch").forEach((s) => {
        s.classList.toggle("active", s.dataset.color.toLowerCase() === color.toLowerCase());
      });
      this.updateSizePreview();
    }

    setSize(size) {
      this.size = Math.max(1, Math.min(32, size));
      const slider = this.shadow.getElementById("pm-size-slider");
      const val = this.shadow.getElementById("pm-size-val");
      if (slider) slider.value = this.size;
      if (val) val.textContent = `${this.size}px`;
      this.updateSizePreview();

      if (this.tool === "pointer" && this.selectedIndex >= 0 && this.items[this.selectedIndex]) {
        const it = this.items[this.selectedIndex];
        if (typeof it.size === "number") it.size = this.size;
        if (it.type === "text") it.fontSize = Math.max(12, Math.min(120, Math.round(this.size * 3.5)));
        if (it.type === "emoji") it.fontSize = Math.max(16, Math.min(140, Math.round(this.size * 4.5)));
        if (it.type === "callout") it.radius = Math.max(10, Math.min(64, Math.round(this.size * 2.2)));
        this.render();
      }
    }

    updateSizePreview() {
      const dot = this.shadow.getElementById("pm-size-dot");
      if (!dot) return;
      const d = Math.max(4, Math.min(22, this.size));
      dot.style.width = `${d}px`;
      dot.style.height = `${d}px`;
      dot.style.background = this.color;
    }

    updateHistoryButtons() {
      const undoBtn = this.shadow?.getElementById("pm-undo-btn");
      const redoBtn = this.shadow?.getElementById("pm-redo-btn");
      if (undoBtn) undoBtn.disabled = this.undoStack.length === 0;
      if (redoBtn) redoBtn.disabled = this.redoStack.length === 0;
    }

    pushUndoState() {
      this.undoStack.push(JSON.parse(JSON.stringify(this.items)));
      if (this.undoStack.length > 100) this.undoStack.shift();
      this.redoStack = [];
      this.updateHistoryButtons();
    }

    undo() {
      if (this.undoStack.length === 0) return;
      this.redoStack.push(JSON.parse(JSON.stringify(this.items)));
      this.items = this.undoStack.pop();
      this.selectedIndex = -1;
      this.updateHistoryButtons();
      this.render();
    }

    redo() {
      if (this.redoStack.length === 0) return;
      this.undoStack.push(JSON.parse(JSON.stringify(this.items)));
      this.items = this.redoStack.pop();
      this.selectedIndex = -1;
      this.updateHistoryButtons();
      this.render();
    }

    clearAll() {
      this.commitActiveText();
      if (this.items.length === 0) return;
      this.pushUndoState();
      this.items = [];
      this.calloutCounter = 1;
      this.selectedIndex = -1;
      this.render();
    }

    show() {
      if (this.active) return;
      this.active = true;
      this.canvas.style.display = "block";
      this.host.style.display = "block";
      this.resizeCanvas();

      this.canvas.addEventListener("pointerdown", this.onPointerDown);
      window.addEventListener("pointermove", this.onPointerMove);
      window.addEventListener("pointerup", this.onPointerUp);
      window.addEventListener("keydown", this.onKeyDown, true);
      window.addEventListener("scroll", this.onScrollOrResize, { passive: true });
      window.addEventListener("resize", this.onScrollOrResize, { passive: true });
    }

    hide() {
      if (!this.active) return;
      this.commitActiveText();
      this.active = false;
      this.isDrawing = false;
      this.isErasing = false;
      this.isMovingItem = false;
      this.isResizingItem = false;
      this.selectedIndex = -1;
      this.dragStartPt = null;
      this.dragOriginalItem = null;
      this.dragOriginalBounds = null;
      this.currentItem = null;
      this.canvas.style.display = "none";
      this.host.style.display = "none";

      this.canvas.removeEventListener("pointerdown", this.onPointerDown);
      window.removeEventListener("pointermove", this.onPointerMove);
      window.removeEventListener("pointerup", this.onPointerUp);
      window.removeEventListener("keydown", this.onKeyDown, true);
      window.removeEventListener("scroll", this.onScrollOrResize);
      window.removeEventListener("resize", this.onScrollOrResize);
    }

    toggle() {
      if (this.active) {
        this.hide();
      } else {
        this.show();
      }
    }

    resizeCanvas() {
      if (!this.canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.canvas.width = Math.floor(w * dpr);
      this.canvas.height = Math.floor(h * dpr);
      this.render();
    }

    scheduleRender() {
      if (this.rafPending) return;
      this.rafPending = true;
      requestAnimationFrame(() => {
        this.rafPending = false;
        if (
          this.canvas.width !== Math.floor(window.innerWidth * (window.devicePixelRatio || 1)) ||
          this.canvas.height !== Math.floor(window.innerHeight * (window.devicePixelRatio || 1))
        ) {
          this.resizeCanvas();
        } else {
          this.render();
        }
      });
    }

    toDocPoint(e, allowSnap = false) {
      let x = e.clientX + window.scrollX;
      let y = e.clientY + window.scrollY;
      if (allowSnap && this.snapToGrid) {
        x = Math.round(x / 20) * 20;
        y = Math.round(y / 20) * 20;
      }
      return { x, y };
    }

    handlePointerDown(e) {
      if (e.button !== 0 || !this.tool) return;

      if (this.tool === "pointer") {
        const pt = this.toDocPoint(e);
        if (this.selectedIndex >= 0 && this.items[this.selectedIndex] && this.isOverResizeHandle(pt, this.items[this.selectedIndex])) {
          e.preventDefault();
          this.isResizingItem = true;
          this.dragStartPt = pt;
          this.dragOriginalItem = JSON.parse(JSON.stringify(this.items[this.selectedIndex]));
          this.dragOriginalBounds = this.getItemBounds(this.dragOriginalItem);
          this.canvas.setPointerCapture?.(e.pointerId);
          return;
        }
        const hit = this.findHitItem(pt, 10);
        if (hit !== -1) {
          e.preventDefault();
          this.selectedIndex = hit;
          this.isMovingItem = true;
          this.dragStartPt = pt;
          this.dragOriginalItem = JSON.parse(JSON.stringify(this.items[hit]));
          this.canvas.setPointerCapture?.(e.pointerId);
          this.render();
        } else if (this.selectedIndex !== -1) {
          this.selectedIndex = -1;
          this.render();
        }
        return;
      }

      const snapTools = ["line", "rect", "circle", "arrow", "dashedArrow", "diamond"];
      const pt = this.toDocPoint(e, snapTools.includes(this.tool));

      if (this.tool === "text" || this.tool === "sticky") {
        e.preventDefault();
        this.openTextEditor(e.clientX, e.clientY, pt.x, pt.y, this.tool === "sticky");
        return;
      }

      if (this.tool === "emoji") {
        e.preventDefault();
        this.pushUndoState();
        this.items.push({
          type: "emoji",
          x: pt.x,
          y: pt.y,
          emoji: this.selectedEmoji,
          fontSize: Math.max(24, this.size * 4.5)
        });
        this.render();
        return;
      }

      if (this.tool === "callout") {
        e.preventDefault();
        this.pushUndoState();
        this.items.push({
          type: "callout",
          x: pt.x,
          y: pt.y,
          num: this.calloutCounter++,
          color: this.color,
          radius: Math.max(12, this.size * 2.2)
        });
        this.render();
        return;
      }

      if (this.tool === "eraser") {
        this.isErasing = true;
        this.eraseAt(pt, true);
        return;
      }

      this.isDrawing = true;
      this.canvas.setPointerCapture?.(e.pointerId);

      if (this.tool === "marker" || this.tool === "highlighter") {
        this.currentItem = {
          type: this.tool,
          color: this.color,
          size: this.size,
          points: [pt]
        };
      } else {
        this.currentItem = {
          type: this.tool,
          color: this.color,
          size: this.size,
          filled: this.fillShapes,
          x1: pt.x,
          y1: pt.y,
          x2: pt.x,
          y2: pt.y
        };
      }
      this.render();
    }

    handlePointerMove(e) {
      if (this.tool === "pointer") {
        if (this.isResizingItem && this.selectedIndex !== -1 && this.dragOriginalItem && this.dragOriginalBounds) {
          const pt = this.toDocPoint(e, this.snapToGrid);
          this.items[this.selectedIndex] = this.cloneResizedItem(this.dragOriginalItem, this.dragOriginalBounds, pt);
          this.render();
          return;
        }
        if (this.isMovingItem && this.selectedIndex !== -1 && this.dragOriginalItem) {
          const pt = this.toDocPoint(e, this.snapToGrid);
          const dx = pt.x - this.dragStartPt.x;
          const dy = pt.y - this.dragStartPt.y;
          this.items[this.selectedIndex] = this.cloneMovedItem(this.dragOriginalItem, dx, dy);
          this.render();
          return;
        }
        // Auto-switch between webpage interaction and object selection
        if (this.host && (e.target === this.host || this.host.contains(e.target))) return;
        const pt = this.toDocPoint(e);
        if (this.selectedIndex >= 0 && this.items[this.selectedIndex] && this.isOverResizeHandle(pt, this.items[this.selectedIndex])) {
          this.canvas.style.pointerEvents = "auto";
          this.canvas.style.cursor = "nwse-resize";
          return;
        }
        const hit = this.findHitItem(pt, 10);
        if (hit !== -1) {
          this.canvas.style.pointerEvents = "auto";
          this.canvas.style.cursor = "move";
        } else {
          this.canvas.style.pointerEvents = "none";
          this.canvas.style.cursor = "default";
        }
        return;
      }

      if (this.isErasing) {
        this.eraseAt(this.toDocPoint(e), false);
        return;
      }
      if (!this.isDrawing || !this.currentItem) return;

      const snapTools = ["line", "rect", "circle", "arrow", "dashedArrow", "diamond"];
      const pt = this.toDocPoint(e, snapTools.includes(this.currentItem.type));
      if (this.currentItem.type === "marker" || this.currentItem.type === "highlighter") {
        const pts = this.currentItem.points;
        const last = pts[pts.length - 1];
        if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) >= 1.5) {
          pts.push(pt);
        }
      } else {
        this.currentItem.x2 = pt.x;
        this.currentItem.y2 = pt.y;
      }
      this.render();
    }

    handlePointerUp(e) {
      if (this.isMovingItem || this.isResizingItem) {
        this.isMovingItem = false;
        this.isResizingItem = false;
        this.dragOriginalBounds = null;
        if (this.canvas.hasPointerCapture?.(e.pointerId)) {
          this.canvas.releasePointerCapture(e.pointerId);
        }
        if (this.dragOriginalItem) {
          this.undoStack.push(
            JSON.parse(
              JSON.stringify(
                this.items.map((it, idx) => (idx === this.selectedIndex ? this.dragOriginalItem : it))
              )
            )
          );
          if (this.undoStack.length > 100) this.undoStack.shift();
          this.redoStack = [];
          this.updateHistoryButtons();
          this.dragOriginalItem = null;
        }
        return;
      }

      if (this.isErasing) {
        this.isErasing = false;
        return;
      }
      if (!this.isDrawing || !this.currentItem) return;

      this.isDrawing = false;
      if (this.canvas.hasPointerCapture?.(e.pointerId)) {
        this.canvas.releasePointerCapture(e.pointerId);
      }

      const finished = this.currentItem;
      this.currentItem = null;

      if (finished.type === "cropSnap") {
        this.render();
        this.takeRegionSnap(finished);
        return;
      }

      this.pushUndoState();
      this.items.push(finished);
      this.render();
    }

    openTextEditor(clientX, clientY, docX, docY, isSticky = false) {
      this.commitActiveText();

      const input = document.createElement("textarea");
      input.className = "pm-text-input";
      const fontSize = isSticky ? 14 : Math.max(14, this.size * 3.5);
      input.style.left = `${Math.min(clientX, window.innerWidth - 170)}px`;
      input.style.top = `${Math.min(clientY, window.innerHeight - 90)}px`;
      input.style.color = isSticky ? "#1e293b" : (this.color === "#ffffff" ? "#111827" : this.color);
      if (isSticky) input.style.background = "#fef08a";
      input.style.fontSize = `${fontSize}px`;
      input.placeholder = isSticky ? "Sticky note..." : "Type text...";

      const state = {
        input,
        docX,
        docY,
        color: this.color,
        fontSize,
        isSticky
      };
      this.activeTextEditor = state;

      input.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" && !ev.shiftKey) {
          ev.preventDefault();
          this.commitActiveText();
        } else if (ev.key === "Escape") {
          ev.preventDefault();
          ev.stopPropagation();
          this.cancelActiveText();
        }
      });

      input.addEventListener("blur", () => {
        if (this.activeTextEditor === state) {
          this.commitActiveText();
        }
      });

      this.textLayer.appendChild(input);
      setTimeout(() => input.focus(), 0);
    }

    commitActiveText() {
      if (!this.activeTextEditor) return;
      const { input, docX, docY, color, fontSize, isSticky } = this.activeTextEditor;
      const text = input.value.trim();
      this.activeTextEditor = null;
      input.remove();

      if (text) {
        this.pushUndoState();
        this.items.push({
          type: isSticky ? "sticky" : "text",
          x: docX,
          y: docY,
          text,
          color,
          fontSize
        });
        this.render();
      }
    }

    cancelActiveText() {
      if (!this.activeTextEditor) return;
      this.activeTextEditor.input.remove();
      this.activeTextEditor = null;
    }

    eraseAt(pt, pushState) {
      const radius = Math.max(10, this.size * 2);
      const hitIndex = this.findHitItem(pt, radius);
      if (hitIndex === -1) return;

      if (pushState || !this._erasedInStroke) {
        this.pushUndoState();
        this._erasedInStroke = true;
      }
      this.items.splice(hitIndex, 1);
      this.selectedIndex = -1;
      this.render();

      if (!this.isErasing) {
        this._erasedInStroke = false;
      }
    }

    findHitItem(pt, radius) {
      for (let i = this.items.length - 1; i >= 0; i--) {
        const item = this.items[i];
        if (item.type === "marker" || item.type === "highlighter") {
          const hitRadius = radius + (item.type === "highlighter" ? item.size * 1.25 : item.size / 2);
          for (let j = 0; j < item.points.length; j++) {
            const p = item.points[j];
            if (Math.hypot(pt.x - p.x, pt.y - p.y) <= hitRadius) {
              return i;
            }
          }
        } else if (item.type === "line" || item.type === "arrow" || item.type === "dashedArrow") {
          if (this.distToSegment(pt, { x: item.x1, y: item.y1 }, { x: item.x2, y: item.y2 }) <= radius + item.size) {
            return i;
          }
        } else if (item.type === "rect" || item.type === "diamond") {
          const minX = Math.min(item.x1, item.x2) - radius;
          const maxX = Math.max(item.x1, item.x2) + radius;
          const minY = Math.min(item.y1, item.y2) - radius;
          const maxY = Math.max(item.y1, item.y2) + radius;
          if (pt.x >= minX && pt.x <= maxX && pt.y >= minY && pt.y <= maxY) {
            return i;
          }
        } else if (item.type === "circle") {
          const cx = (item.x1 + item.x2) / 2;
          const cy = (item.y1 + item.y2) / 2;
          const rx = Math.max(1, Math.abs(item.x2 - item.x1) / 2) + radius;
          const ry = Math.max(1, Math.abs(item.y2 - item.y1) / 2) + radius;
          const norm = ((pt.x - cx) ** 2) / (rx ** 2) + ((pt.y - cy) ** 2) / (ry ** 2);
          if (norm <= 1) return i;
        } else if (item.type === "text") {
          const lines = item.text.split("\n");
          const w = Math.max(...lines.map((l) => l.length)) * item.fontSize * 0.6;
          const h = lines.length * item.fontSize * 1.25;
          if (pt.x >= item.x - radius && pt.x <= item.x + w + radius && pt.y >= item.y - radius && pt.y <= item.y + h + radius) {
            return i;
          }
        } else if (item.type === "sticky") {
          if (pt.x >= item.x - radius && pt.x <= item.x + 170 + radius && pt.y >= item.y - radius && pt.y <= item.y + 110 + radius) {
            return i;
          }
        } else if (item.type === "emoji") {
          if (Math.hypot(pt.x - item.x, pt.y - item.y) <= item.fontSize * 0.6 + radius) {
            return i;
          }
        } else if (item.type === "callout") {
          if (Math.hypot(pt.x - item.x, pt.y - item.y) <= item.radius + radius) {
            return i;
          }
        }
      }
      return -1;
    }

    distToSegment(p, v, w) {
      const l2 = (w.x - v.x) ** 2 + (w.y - v.y) ** 2;
      if (l2 === 0) return Math.hypot(p.x - v.x, p.y - v.y);
      let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
      t = Math.max(0, Math.min(1, t));
      return Math.hypot(p.x - (v.x + t * (w.x - v.x)), p.y - (v.y + t * (w.y - v.y)));
    }

    render() {
      if (!this.ctx || !this.canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const ctx = this.ctx;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (this.snapToGrid) {
        ctx.save();
        ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
        ctx.lineWidth = 1;
        const step = 20;
        const offX = -(window.scrollX % step);
        const offY = -(window.scrollY % step);
        ctx.beginPath();
        for (let x = offX; x < window.innerWidth; x += step) {
          ctx.moveTo(x, 0);
          ctx.lineTo(x, window.innerHeight);
        }
        for (let y = offY; y < window.innerHeight; y += step) {
          ctx.moveTo(0, y);
          ctx.lineTo(window.innerWidth, y);
        }
        ctx.stroke();
        ctx.restore();
      }

      ctx.translate(-window.scrollX, -window.scrollY);

      for (const item of this.items) {
        this.drawItem(ctx, item);
      }
      if (this.tool === "pointer" && this.selectedIndex >= 0 && this.items[this.selectedIndex]) {
        this.drawSelectionBox(ctx, this.items[this.selectedIndex]);
      }
      if (this.currentItem) {
        this.drawItem(ctx, this.currentItem);
      }
      ctx.restore();
    }

    cloneMovedItem(item, dx, dy) {
      const copy = JSON.parse(JSON.stringify(item));
      if (copy.points) {
        copy.points = copy.points.map((p) => ({ x: p.x + dx, y: p.y + dy }));
      } else if (typeof copy.x1 === "number") {
        copy.x1 += dx;
        copy.y1 += dy;
        copy.x2 += dx;
        copy.y2 += dy;
      } else if (typeof copy.x === "number") {
        copy.x += dx;
        copy.y += dy;
      }
      return copy;
    }

    getItemBounds(item) {
      let minX = 0, minY = 0, maxX = 0, maxY = 0;
      if (item.points?.length) {
        minX = Math.min(...item.points.map((p) => p.x)) - 6;
        maxX = Math.max(...item.points.map((p) => p.x)) + 6;
        minY = Math.min(...item.points.map((p) => p.y)) - 6;
        maxY = Math.max(...item.points.map((p) => p.y)) + 6;
      } else if (typeof item.x1 === "number") {
        minX = Math.min(item.x1, item.x2) - 6;
        maxX = Math.max(item.x1, item.x2) + 6;
        minY = Math.min(item.y1, item.y2) - 6;
        maxY = Math.max(item.y1, item.y2) + 6;
      } else if (item.type === "sticky") {
        minX = item.x - 4;
        minY = item.y - 4;
        maxX = item.x + 180;
        maxY = item.y + Math.max(88, item.text.split("\n").length * 19 + 24) + 4;
      } else if (item.type === "text") {
        const lines = item.text.split("\n");
        minX = item.x - 4;
        minY = item.y - 4;
        maxX = item.x + Math.max(...lines.map((l) => l.length)) * item.fontSize * 0.6 + 6;
        maxY = item.y + lines.length * item.fontSize * 1.25 + 4;
      } else if (item.type === "emoji") {
        const r = item.fontSize * 0.65;
        minX = item.x - r; minY = item.y - r; maxX = item.x + r; maxY = item.y + r;
      } else if (item.type === "callout") {
        const r = item.radius + 5;
        minX = item.x - r; minY = item.y - r; maxX = item.x + r; maxY = item.y + r;
      }
      return { minX, minY, maxX, maxY };
    }

    isOverResizeHandle(pt, item) {
      const { maxX, maxY } = this.getItemBounds(item);
      return Math.abs(pt.x - maxX) <= 10 && Math.abs(pt.y - maxY) <= 10;
    }

    cloneResizedItem(item, origBounds, pt) {
      const copy = JSON.parse(JSON.stringify(item));
      const origW = Math.max(16, origBounds.maxX - origBounds.minX);
      const origH = Math.max(16, origBounds.maxY - origBounds.minY);
      const targetW = Math.max(20, Math.min(1200, pt.x - origBounds.minX));
      const targetH = Math.max(20, Math.min(1200, pt.y - origBounds.minY));
      const scaleX = targetW / origW;
      const scaleY = targetH / origH;
      const uniformScale = Math.max(0.25, Math.min(6, Math.max(scaleX, scaleY)));

      if (copy.points) {
        copy.points = copy.points.map((p) => ({
          x: origBounds.minX + (p.x - origBounds.minX) * scaleX,
          y: origBounds.minY + (p.y - origBounds.minY) * scaleY
        }));
      } else if (typeof copy.x1 === "number") {
        const anchorX = Math.min(item.x1, item.x2);
        const anchorY = Math.min(item.y1, item.y2);
        copy.x1 = anchorX + (item.x1 - anchorX) * scaleX;
        copy.y1 = anchorY + (item.y1 - anchorY) * scaleY;
        copy.x2 = anchorX + (item.x2 - anchorX) * scaleX;
        copy.y2 = anchorY + (item.y2 - anchorY) * scaleY;
      } else if (copy.type === "text" || copy.type === "emoji") {
        copy.fontSize = Math.max(12, Math.min(140, Math.round(item.fontSize * uniformScale)));
      } else if (copy.type === "callout") {
        copy.radius = Math.max(10, Math.min(64, Math.round(item.radius * uniformScale)));
      }
      return copy;
    }

    drawSelectionBox(ctx, item) {
      const { minX, minY, maxX, maxY } = this.getItemBounds(item);

      ctx.save();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      ctx.strokeRect(minX, minY, maxX - minX, maxY - minY);
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 2;
      ctx.fillRect(maxX - 5, maxY - 5, 10, 10);
      ctx.strokeRect(maxX - 5, maxY - 5, 10, 10);
      ctx.restore();
    }

    drawItem(ctx, item) {
      ctx.save();
      ctx.strokeStyle = item.color;
      ctx.fillStyle = item.color;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (item.type === "marker" || item.type === "highlighter") {
        const isHi = item.type === "highlighter";
        ctx.globalAlpha = isHi ? 0.35 : 1;
        ctx.lineWidth = isHi ? item.size * 2.5 : item.size;
        const pts = item.points;
        if (pts.length === 1) {
          ctx.beginPath();
          ctx.arc(pts[0].x, pts[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (pts.length > 1) {
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length - 1; i++) {
            const midX = (pts[i].x + pts[i + 1].x) / 2;
            const midY = (pts[i].y + pts[i + 1].y) / 2;
            ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
          }
          const last = pts[pts.length - 1];
          ctx.lineTo(last.x, last.y);
          ctx.stroke();
        }
      } else if (item.type === "line") {
        ctx.lineWidth = item.size;
        ctx.beginPath();
        ctx.moveTo(item.x1, item.y1);
        ctx.lineTo(item.x2, item.y2);
        ctx.stroke();
      } else if (item.type === "rect") {
        const rx = Math.min(item.x1, item.x2);
        const ry = Math.min(item.y1, item.y2);
        const rw = Math.abs(item.x2 - item.x1);
        const rh = Math.abs(item.y2 - item.y1);
        if (item.filled) {
          ctx.save();
          ctx.globalAlpha = 0.25;
          ctx.fillRect(rx, ry, rw, rh);
          ctx.restore();
        }
        ctx.lineWidth = item.size;
        ctx.strokeRect(rx, ry, rw, rh);
      } else if (item.type === "circle") {
        ctx.lineWidth = item.size;
        const cx = (item.x1 + item.x2) / 2;
        const cy = (item.y1 + item.y2) / 2;
        const rx = Math.abs(item.x2 - item.x1) / 2;
        const ry = Math.abs(item.y2 - item.y1) / 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        if (item.filled) {
          ctx.save();
          ctx.globalAlpha = 0.25;
          ctx.fill();
          ctx.restore();
        }
        ctx.stroke();
      } else if (item.type === "arrow" || item.type === "dashedArrow") {
        ctx.lineWidth = item.size;
        if (item.type === "dashedArrow") ctx.setLineDash([item.size * 2.5, item.size * 2]);
        const headLen = Math.max(10, item.size * 3.5);
        const angle = Math.atan2(item.y2 - item.y1, item.x2 - item.x1);
        ctx.beginPath();
        ctx.moveTo(item.x1, item.y1);
        ctx.lineTo(item.x2, item.y2);
        ctx.stroke();

        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(item.x2, item.y2);
        ctx.lineTo(
          item.x2 - headLen * Math.cos(angle - Math.PI / 6),
          item.y2 - headLen * Math.sin(angle - Math.PI / 6)
        );
        ctx.moveTo(item.x2, item.y2);
        ctx.lineTo(
          item.x2 - headLen * Math.cos(angle + Math.PI / 6),
          item.y2 - headLen * Math.sin(angle + Math.PI / 6)
        );
        ctx.stroke();
      } else if (item.type === "diamond") {
        const cx = (item.x1 + item.x2) / 2;
        const cy = (item.y1 + item.y2) / 2;
        ctx.lineWidth = item.size;
        ctx.beginPath();
        ctx.moveTo(cx, item.y1);
        ctx.lineTo(item.x2, cy);
        ctx.lineTo(cx, item.y2);
        ctx.lineTo(item.x1, cy);
        ctx.closePath();
        if (item.filled) {
          ctx.save();
          ctx.globalAlpha = 0.25;
          ctx.fill();
          ctx.restore();
        }
        ctx.stroke();
      } else if (item.type === "cropSnap") {
        const rx = Math.min(item.x1, item.x2);
        const ry = Math.min(item.y1, item.y2);
        const rw = Math.abs(item.x2 - item.x1);
        const rh = Math.abs(item.y2 - item.y1);
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.fillStyle = "rgba(56, 189, 248, 0.12)";
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeRect(rx, ry, rw, rh);
      } else if (item.type === "sticky") {
        const lines = item.text.split("\n");
        const w = 176;
        const h = Math.max(88, lines.length * 19 + 24);
        ctx.shadowColor = "rgba(0,0,0,0.22)";
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 4;
        ctx.fillStyle = "#fef08a";
        ctx.fillRect(item.x, item.y, w, h);
        ctx.shadowColor = "transparent";
        ctx.fillStyle = "#eab308";
        ctx.fillRect(item.x, item.y, w, 6);
        ctx.fillStyle = "#1e293b";
        ctx.font = `600 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
        ctx.textBaseline = "top";
        lines.forEach((line, idx) => {
          ctx.fillText(line.slice(0, 24), item.x + 10, item.y + 14 + idx * 19);
        });
      } else if (item.type === "text") {
        ctx.font = `600 ${item.fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
        ctx.textBaseline = "top";
        const lines = item.text.split("\n");
        lines.forEach((line, idx) => {
          ctx.fillText(line, item.x, item.y + idx * item.fontSize * 1.25);
        });
      } else if (item.type === "emoji") {
        ctx.font = `${item.fontSize}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", "Twemoji Mozilla", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(item.emoji, item.x, item.y);
      } else if (item.type === "callout") {
        ctx.beginPath();
        ctx.arc(item.x, item.y, item.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();

        ctx.fillStyle = item.color === "#ffffff" ? "#111827" : "#ffffff";
        ctx.font = `700 ${Math.round(item.radius * 1.1)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(item.num), item.x, item.y + 1);
      }

      ctx.restore();
    }

    showToast(msg) {
      const toast = this.shadow?.getElementById("pm-toast");
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
    }

    async captureVisibleDataUrl() {
      this.commitActiveText();
      this.toolbar.style.display = "none";
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      try {
        const res = await chrome.runtime.sendMessage({ type: "PAGE_MARKER_CAPTURE" });
        return res?.ok ? res.dataUrl : null;
      } finally {
        this.toolbar.style.display = "flex";
      }
    }

    async saveScreenshot() {
      const dataUrl = await this.captureVisibleDataUrl();
      if (!dataUrl) return;
      const a = document.createElement("a");
      const ts = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
      a.href = dataUrl;
      a.download = `page-marker-${ts}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      this.showToast("Screenshot saved!");
    }

    async takeRegionSnap(rectItem) {
      const vx = Math.min(rectItem.x1, rectItem.x2) - window.scrollX;
      const vy = Math.min(rectItem.y1, rectItem.y2) - window.scrollY;
      const vw = Math.abs(rectItem.x2 - rectItem.x1);
      const vh = Math.abs(rectItem.y2 - rectItem.y1);
      if (vw < 10 || vh < 10) return;

      const dataUrl = await this.captureVisibleDataUrl();
      if (!dataUrl) return;

      const img = new Image();
      img.onload = async () => {
        const dpr = img.width / window.innerWidth;
        const off = document.createElement("canvas");
        off.width = Math.round(vw * dpr);
        off.height = Math.round(vh * dpr);
        const octx = off.getContext("2d");
        octx.drawImage(
          img,
          Math.round(vx * dpr),
          Math.round(vy * dpr),
          off.width,
          off.height,
          0,
          0,
          off.width,
          off.height
        );

        const croppedUrl = off.toDataURL("image/png");
        const a = document.createElement("a");
        const ts = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
        a.href = croppedUrl;
        a.download = `page-snap-${ts}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();

        try {
          const blob = await (await fetch(croppedUrl)).blob();
          await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
          this.showToast("Region snap saved & copied!");
        } catch {
          this.showToast("Region snap saved!");
        }
      };
      img.src = dataUrl;
    }

    async copyScreenshot() {
      const dataUrl = await this.captureVisibleDataUrl();
      if (!dataUrl) return;
      try {
        const blob = await (await fetch(dataUrl)).blob();
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        this.showToast("Copied screenshot to clipboard!");
      } catch {
        this.showToast("Clipboard blocked on this page; use Download PNG.");
      }
    }

    handleKeyDown(e) {
      if (!this.active) return;

      const target = e.target;
      const isTyping =
        this.activeTextEditor ||
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (e.key === "Escape") {
        e.preventDefault();
        if (this.activeTextEditor) {
          this.cancelActiveText();
        } else if (this.selectedIndex !== -1) {
          this.selectedIndex = -1;
          this.render();
        } else {
          this.hide();
        }
        return;
      }

      if (isTyping || !this.settings.enableShortcuts) return;

      if ((e.key === "Delete" || e.key === "Backspace") && this.tool === "pointer" && this.selectedIndex !== -1) {
        e.preventDefault();
        this.pushUndoState();
        this.items.splice(this.selectedIndex, 1);
        this.selectedIndex = -1;
        this.render();
        return;
      }

      if ((e.key === "=" || e.key === "+" || e.key === "-") && this.tool === "pointer" && this.selectedIndex !== -1) {
        e.preventDefault();
        const delta = e.key === "-" ? -2 : 2;
        this.setSize(this.size + delta);
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) this.redo();
        else this.undo();
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        this.redo();
        return;
      }

      if (!e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toUpperCase();
      const map = {
        D: () => this.setTool("marker"),
        H: () => this.setTool("highlighter"),
        E: () => this.setTool("eraser"),
        T: () => this.setTool("text"),
        L: () => this.setTool("line"),
        B: () => this.setTool("rect"),
        C: () => this.setTool("circle"),
        A: () => this.setTool("arrow"),
        V: () => this.setTool("dashedArrow"),
        Q: () => this.setTool("diamond"),
        Y: () => this.setTool("sticky"),
        N: () => this.setTool("callout"),
        J: () => this.setTool("emoji"),
        W: () => this.setTool("cropSnap"),
        G: () => this.shadow.getElementById("pm-snap-btn")?.click(),
        Z: () => this.togglePageDarkMode(),
        P: () => this.setTool("pointer"),
        M: () => this.setTool("pointer"),
        U: () => this.undo(),
        R: () => this.redo(),
        X: () => this.clearAll(),
        K: () => this.copyScreenshot(),
        S: () => this.saveScreenshot()
      };

      if (map[key]) {
        e.preventDefault();
        map[key]();
      }
    }
  }

  window.__PAGE_MARKER_INSTANCE__ = new PageMarker();
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg?.type === "PAGE_MARKER_TOGGLE") {
      window.__PAGE_MARKER_INSTANCE__?.toggle();
    }
  });
})();
