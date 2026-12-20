const STORAGE_KEYS = {
  progress: "tutorialProgress",
  legacyDraft: "promptBuilderDraft",
  review: "training.album.review",
  testStatus: "training.album.testStatus"
};

export function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS[key]);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveState(key, value) {
  try { localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(value)); } catch { /* Session only. */ }
}

export function clearTrainingState() {
  try { Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key)); } catch { /* Storage unavailable. */ }
}
