/**
 * Background service worker for Page Marker - Draw on Web.
 * Handles toggling the annotation overlay on the active tab,
 * capturing visible tab screenshots, and opening the options page.
 */

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab?.id) return;

  try {
    await chrome.tabs.sendMessage(tab.id, { type: "PAGE_MARKER_TOGGLE" });
  } catch {
    // Content script not injected yet on this tab; inject it now.
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["meeting.js", "games.js", "content.js"]
      });
    } catch (err) {
      console.warn("Page Marker cannot run on this page:", err?.message || err);
      chrome.action.setBadgeText({ tabId: tab.id, text: "!" });
      chrome.action.setBadgeBackgroundColor({ tabId: tab.id, color: "#ef4444" });
      setTimeout(() => {
        chrome.action.setBadgeText({ tabId: tab.id, text: "" }).catch(() => {});
      }, 2000);
    }
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type === "PAGE_MARKER_CAPTURE") {
    const windowId = sender?.tab?.windowId;
    chrome.tabs
      .captureVisibleTab(windowId, { format: "png" })
      .then((dataUrl) => sendResponse({ ok: true, dataUrl }))
      .catch((err) => sendResponse({ ok: false, error: err?.message || String(err) }));
    return true;
  }

  if (message?.type === "PAGE_MARKER_OPEN_OPTIONS") {
    chrome.runtime.openOptionsPage();
    sendResponse({ ok: true });
    return false;
  }

  return false;
});
