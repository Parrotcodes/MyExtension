const DEFAULT_SETTINGS = {
  defaultColor: "#ef4444",
  defaultSize: 4,
  defaultTool: "marker",
  enableShortcuts: true
};

const toolEl = document.getElementById("defaultTool");
const colorEl = document.getElementById("defaultColor");
const sizeEl = document.getElementById("defaultSize");
const sizeValEl = document.getElementById("defaultSizeVal");
const shortcutsEl = document.getElementById("enableShortcuts");
const saveBtn = document.getElementById("saveBtn");
const statusEl = document.getElementById("status");

sizeEl.addEventListener("input", () => {
  sizeValEl.textContent = `${sizeEl.value}px`;
});

async function load() {
  let settings;
  try {
    settings = await chrome.storage.sync.get(DEFAULT_SETTINGS);
  } catch {
    settings = await chrome.storage.local.get(DEFAULT_SETTINGS);
  }
  toolEl.value = settings.defaultTool;
  colorEl.value = settings.defaultColor;
  sizeEl.value = settings.defaultSize;
  sizeValEl.textContent = `${settings.defaultSize}px`;
  shortcutsEl.checked = Boolean(settings.enableShortcuts);
}

saveBtn.addEventListener("click", async () => {
  const payload = {
    defaultTool: toolEl.value,
    defaultColor: colorEl.value,
    defaultSize: Number(sizeEl.value),
    enableShortcuts: shortcutsEl.checked
  };
  try {
    await chrome.storage.sync.set(payload);
  } catch {
    await chrome.storage.local.set(payload);
  }
  statusEl.textContent = "Settings saved!";
  setTimeout(() => {
    statusEl.textContent = "";
  }, 2000);
});

const clearMeetingDataBtn = document.getElementById("clearMeetingDataBtn");
const clearStatusEl = document.getElementById("clearStatus");
clearMeetingDataBtn?.addEventListener("click", async () => {
  await chrome.storage.local.remove("pm_meeting_history");
  clearStatusEl.textContent = "Local meeting history cleared!";
  setTimeout(() => {
    clearStatusEl.textContent = "";
  }, 2000);
});

load();
