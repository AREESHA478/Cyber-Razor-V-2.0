export const DEMO_STORAGE_KEYS = {
  SOC_DATA: 'cyber_razor_demo_soc_data_v2',
  NOTIFICATIONS: 'cyber_razor_demo_notifications_v2',
};

export function loadFromStorage(key, fallbackValue) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallbackValue;
    const parsed = JSON.parse(raw);
    if (parsed === null || parsed === undefined) return fallbackValue;
    return parsed;
  } catch {
    // Corrupted JSON or storage unavailable: fall back safely
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
    return fallbackValue;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeFromStorage(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
