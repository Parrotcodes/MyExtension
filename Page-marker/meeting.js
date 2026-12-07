(() => {
  if (window.__PM_MEETING__) return;

  const STORAGE_KEY = "pm_meeting_history";

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  }

  function detectMeetingPlatform(url = location.href) {
    if (/meet\.google\.com/i.test(url)) return "Google Meet";
    if (/zoom\.us/i.test(url)) return "Zoom";
    if (/teams\.(microsoft|live)\.com/i.test(url)) return "MS Teams";
    return "Web Meeting";
  }

  class MeetingManager {
    constructor() {
      this.running = false;
      this.paused = false;
      this.startTime = 0;
      this.elapsedBeforePause = 0;
      this.intervalId = null;

      this.isRecording = false;
      this.mediaRecorder = null;
      this.recordedChunks = [];
      this.recordStream = null;

      this.listeners = new Set();
    }

    subscribe(fn) {
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    }

    notify() {
      for (const fn of this.listeners) fn(this.getState());
    }

    getElapsedMs() {
      if (!this.running) return this.elapsedBeforePause;
      if (this.paused) return this.elapsedBeforePause;
      return this.elapsedBeforePause + (Date.now() - this.startTime);
    }

    getState() {
      return {
        running: this.running,
        paused: this.paused,
        elapsedMs: this.getElapsedMs(),
        formatted: formatDuration(this.getElapsedMs()),
        platform: detectMeetingPlatform(),
        isRecording: this.isRecording
      };
    }

    start() {
      if (this.running && !this.paused) return;
      if (!this.running) {
        this.elapsedBeforePause = 0;
      }
      this.running = true;
      this.paused = false;
      this.startTime = Date.now();
      clearInterval(this.intervalId);
      this.intervalId = setInterval(() => this.notify(), 500);
      this.notify();
    }

    pause() {
      if (!this.running || this.paused) return;
      this.elapsedBeforePause += Date.now() - this.startTime;
      this.paused = true;
      clearInterval(this.intervalId);
      this.notify();
    }

    async stopAndSave(notesText = "") {
      const durationMs = this.getElapsedMs();
      clearInterval(this.intervalId);
      this.running = false;
      this.paused = false;
      this.elapsedBeforePause = 0;
      this.notify();

      if (durationMs < 1000 && !notesText.trim()) return null;

      const entry = {
        id: Date.now(),
        platform: detectMeetingPlatform(),
        title: document.title || location.hostname,
        url: location.href,
        date: new Date().toISOString(),
        durationMs,
        durationFormatted: formatDuration(durationMs),
        notes: notesText.trim()
      };

      const history = await this.getHistory();
      history.unshift(entry);
      if (history.length > 30) history.length = 30;
      await chrome.storage.local.set({ [STORAGE_KEY]: history });
      return entry;
    }

    async getHistory() {
      try {
        const res = await chrome.storage.local.get({ [STORAGE_KEY]: [] });
        return Array.isArray(res[STORAGE_KEY]) ? res[STORAGE_KEY] : [];
      } catch {
        return [];
      }
    }

    async deleteHistoryItem(id) {
      const history = await this.getHistory();
      const next = history.filter((item) => item.id !== id);
      await chrome.storage.local.set({ [STORAGE_KEY]: next });
      return next;
    }

    async clearHistory() {
      await chrome.storage.local.set({ [STORAGE_KEY]: [] });
    }

    async toggleRecording(onToast) {
      if (this.isRecording) {
        this.stopRecording();
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getDisplayMedia({
          video: { frameRate: 30 },
          audio: true
        });
        this.recordStream = stream;
        this.recordedChunks = [];

        const candidates = [
          "video/webm;codecs=vp9",
          "video/webm;codecs=vp8",
          "video/webm",
          "video/mp4"
        ];
        const mimeType = candidates.find((t) => MediaRecorder.isTypeSupported?.(t));
        const options = mimeType ? { mimeType } : undefined;
        const ext = mimeType?.includes("mp4") ? "mp4" : "webm";

        this.mediaRecorder = new MediaRecorder(stream, options);
        this.mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) this.recordedChunks.push(e.data);
        };
        this.mediaRecorder.onstop = () => {
          const blob = new Blob(this.recordedChunks, { type: mimeType || "video/webm" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          const ts = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
          a.href = url;
          a.download = `meeting-recording-${ts}.${ext}`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 5000);

          this.recordStream?.getTracks().forEach((t) => t.stop());
          this.recordStream = null;
          this.isRecording = false;
          this.notify();
          onToast?.(`Meeting recording saved (.${ext})!`);
        };

        stream.getVideoTracks()[0]?.addEventListener("ended", () => {
          if (this.isRecording) this.stopRecording();
        });

        this.mediaRecorder.start(1000);
        this.isRecording = true;
        if (!this.running) this.start();
        this.notify();
        onToast?.("Screen recording started!");
      } catch {
        onToast?.("Recording cancelled or blocked.");
      }
    }

    stopRecording() {
      if (this.mediaRecorder && this.mediaRecorder.state !== "inactive") {
        this.mediaRecorder.stop();
      }
    }
  }

  window.__PM_MEETING__ = {
    MeetingManager,
    formatDuration,
    detectMeetingPlatform
  };
})();
